/* prototype-canvas 0.1.0 | MIT | the rules are in README.md beside this file */
(() => {
  'use strict';

  // ==========================================================================
  // 1. Contract
  // ==========================================================================
  const VERSION = '0.1.0';
  const P = 'data-proto-';
  const BOARD_ATTRS = ['paths', 'section', 'frame', 'name', 'status', 'states', 'below', 'note', 'when',
    'question', 'to', 'kind', 'action', 'label', 'requires', 'needs-choice', 'option', 'needs-input',
    'off-when', 'tab', 'panel', 'scroll', 'shot', 'hotspot'];
  const KIT_ATTRS = ['state', 'chosen', 'theme'];
  const SIZES = { phone: [360, 800], desktop: [1366, 768] };
  const STATUSES = ['design', 'approved', 'built'];
  const KINDS = ['back', 'branch'];

  function parseSize(value) {
    if (SIZES[value]) return SIZES[value];
    const m = /^(\d{2,5})x(\d{2,5})$/.exec(value || '');
    return m ? [+m[1], +m[2]] : null;
  }

  function parseDestinations(value, ownId) {
    return (value || '').split(/\s+/).filter(Boolean).map(part => {
      const at = part.indexOf('@');
      if (at < 0) return { frame: part, state: null };
      return { frame: part.slice(0, at) || ownId, state: part.slice(at + 1) || null };
    });
  }

  const prefs = (() => {
    const KEY = 'proto-canvas:ui';
    let memory = {};
    try { memory = JSON.parse(localStorage.getItem(KEY)); } catch { memory = null; }
    if (!memory || typeof memory !== 'object' || Array.isArray(memory)) memory = {};
    return {
      get: (name, fallback) => (name in memory ? memory[name] : fallback),
      set(name, value) { memory[name] = value; try { localStorage.setItem(KEY, JSON.stringify(memory)); } catch { /* kept for this visit only */ } },
    };
  })();


  // ==========================================================================
  // 2. Check
  // ==========================================================================
  // The page's elements with the frames' sections last. The canvas moves the sections into its host
  // at the end of <body>; ordering by "inside a section or not" keeps the list the same either way.
  function boardOrder() {
    const all = [...document.querySelectorAll('*')];
    const inSection = el => !!el.closest('[' + P + 'section]');
    return all.filter(el => !inSection(el)).concat(all.filter(inSection));
  }

  let outsideAtFirstCheck = null;   // taken on the first call, which runs before the canvas moves the sections

  function check() {
    const faults = [];
    const add = (level, frame, message) => faults.push({ level, frame: frame || null, message });
    const words = (el, name) => (el.getAttribute(P + name) || '').split(/\s+/).filter(Boolean);
    const short = text => { text = (text || '').replace(/\s+/g, ' ').trim(); return text.length > 40 ? text.slice(0, 39) + '…' : text; };
    const name = el => short(el.getAttribute(P + 'name'));
    const describe = (el, what) => {
      const text = el === document.documentElement || el === document.body ? '' : short(el.getAttribute(P + 'label') || el.textContent);
      return (what || el.tagName.toLowerCase()) + (text ? ' "' + text + '"' : '');
    };
    const frameName = el => (name(el) || el.id ? 'frame "' + (name(el) || el.id) + '"' : 'a frame with no id');

    const elements = boardOrder();
    const frames = elements.filter(el => el.hasAttribute(P + 'frame'));
    const states = new Map();   // frame id -> its states, from the first frame with that id
    const counts = new Map();
    frames.forEach(el => {
      if (!el.id) return;
      counts.set(el.id, (counts.get(el.id) || 0) + 1);
      if (!states.has(el.id)) states.set(el.id, words(el, 'states'));
    });
    const reached = new Set();

    frames.forEach(el => {
      const id = el.id || null;
      if (!id) add('error', null, (name(el) ? frameName(el) : 'a frame') + ' has no id');
      else if (counts.get(id) > 1 && frames.find(f => f.id === id) === el) add('error', id, counts.get(id) + ' frames have the id "' + id + '"');
      if (!name(el)) add('error', id, frameName(el) + ' has no data-proto-name');
      if (!el.closest('[' + P + 'section]')) add('error', id, frameName(el) + ' is outside every section');
      const size = el.getAttribute(P + 'frame');
      if (!parseSize(size)) add('error', id, frameName(el) + ' has the size "' + size + '"; use phone, desktop or WIDTHxHEIGHT');
      if (el.hasAttribute(P + 'status') && !STATUSES.includes(el.getAttribute(P + 'status')))
        add('error', id, frameName(el) + ' has the status "' + el.getAttribute(P + 'status') + '"; use ' + STATUSES.join(', '));
      if (el.hasAttribute(P + 'below') && !counts.has(el.getAttribute(P + 'below')))
        add('error', id, frameName(el) + ' is placed below "' + el.getAttribute(P + 'below') + '", which is not a frame');
    });

    elements.forEach(el => {
      const frameEl = el.closest('[' + P + 'frame]');
      const frame = frameEl && frameEl.id ? frameEl.id : null;
      const listed = frameEl ? words(frameEl, 'states') : [];
      [['when', 'is shown'], ['off-when', 'is disabled']].forEach(([attr, verb]) => words(el, attr).forEach(state => {
        if (!listed.includes(state)) add('error', frame, describe(el) + ' ' + verb + ' in the state "' + state + '", which this frame does not list');
      }));
      [['to', null], ['option', 'option']].forEach(([attr, what]) => {
        parseDestinations(el.getAttribute(P + attr), frame).forEach(dest => {
          if (!dest.frame && frameEl && dest.state) {   // '@state' in a frame that has no id: the missing id is reported once, above
            if (!listed.includes(dest.state)) add('error', frame, describe(el, what) + ' opens this frame in the state "' + dest.state + '", which it does not list');
            return;
          }
          if (!dest.frame || !counts.has(dest.frame)) {
            add('error', frame, describe(el, what) + ' goes to "' + (dest.frame || '@' + (dest.state || '')) + '", which is not a frame');
            return;
          }
          if (dest.frame !== frame) reached.add(dest.frame);
          if (dest.state && !(dest.frame === frame ? listed : states.get(dest.frame)).includes(dest.state))
            add('error', frame, describe(el, what) + ' opens "' + dest.frame + '" in the state "' + dest.state + '", which that frame does not list');
        });
      });
      if (el.hasAttribute(P + 'kind') && !KINDS.includes(el.getAttribute(P + 'kind')))
        add('error', frame, describe(el) + ' has the kind "' + el.getAttribute(P + 'kind') + '"; use ' + KINDS.join(' or '));
      [...el.attributes].forEach(a => {
        const rest = a.name.startsWith(P) ? a.name.slice(P.length) : null;
        if (rest !== null && !BOARD_ATTRS.includes(rest) && !KIT_ATTRS.includes(rest))
          add('error', frame, (el.hasAttribute(P + 'frame') ? frameName(el) : describe(el)) + ' has ' + a.name + ', which is not in the contract');
      });
    });

    const links = elements.filter(el => el.matches('[' + P + 'paths] a'));
    if (!links.length) add('error', null, 'the board has no play path: add <a href="#frame-id">Role</a> inside <nav data-proto-paths>');
    links.forEach(a => {
      const start = (a.getAttribute('href') || '').replace(/^#/, '');
      if (counts.has(start)) reached.add(start);
      else add('error', null, 'path "' + short(a.textContent) + '" starts on "' + start + '", which is not a frame');
    });

    counts.forEach((n, id) => {
      if (!reached.has(id)) add('warning', id, frameName(frames.find(f => f.id === id)) + ' is reached by no arrow and starts no path');
    });

    if (!outsideAtFirstCheck) outsideAtFirstCheck = [...document.body.children].filter(el =>
      !el.matches('script, style, link, template, [' + P + 'paths], [' + P + 'section], [' + P + 'frame]') &&
      !el.shadowRoot && !el.querySelector('[' + P + 'frame]')).map(el => describe(el));
    outsideAtFirstCheck.forEach(what => add('warning', null, what + ' is outside every frame, so it is not shown'));
    return faults;
  }


  // ==========================================================================
  // 3. Review
  // ==========================================================================
  // Pages opened from files share one storage, so the key carries the board's own path.
  const reviewStore = (() => {
    const KEY = 'proto-canvas:review:' + location.pathname;
    const listeners = [];
    let memory = {};
    try { memory = JSON.parse(localStorage.getItem(KEY)); } catch { memory = null; }
    if (!memory || typeof memory !== 'object' || Array.isArray(memory)) memory = {};
    const save = () => {
      try { localStorage.setItem(KEY, JSON.stringify(memory)); } catch { /* kept for this visit only */ }
      listeners.forEach(fn => fn());
    };
    return {
      get: id => ({ comment: '', approved: false, ...memory[id] }),
      set(id, patch) {
        const entry = { comment: '', approved: false, ...memory[id], ...patch };
        if (entry.comment.trim() || entry.approved) memory[id] = { comment: entry.comment, approved: !!entry.approved };
        else delete memory[id];
        save();
      },
      all: () => JSON.parse(JSON.stringify(memory)),
      clear() { memory = {}; save(); },
      onChange(fn) { listeners.push(fn); },
    };
  })();

  function reviewText() {
    let file = location.pathname.split('/').pop();
    try { file = decodeURIComponent(file); } catch { /* keep it as written */ }
    const entries = reviewStore.all();
    const line = (head, entry) => {
      const comment = (entry.comment || '').replace(/\r?\n/g, ' ').trim();
      return '- ' + head + ': ' + (entry.approved ? 'approved' : 'change') + (comment ? '. ' + comment : '');
    };
    const lines = ['Review of "' + document.title + '" (' + file + ')'];
    const named = new Set();
    boardOrder().forEach(el => {
      const id = el.hasAttribute(P + 'frame') && el.id;
      if (!id || named.has(id)) return;
      named.add(id);
      if (entries[id]) lines.push(line(id + ' "' + (el.getAttribute(P + 'name') || '') + '"', entries[id]));
    });
    const gone = Object.keys(entries).filter(id => !named.has(id));
    if (gone.length) lines.push('Screens no longer on the board:', ...gone.map(id => line(id, entries[id])));
    if (lines.length === 1) lines.push('No comments yet.');
    return lines.join('\n');
  }


  // ==========================================================================
  // 4. Behaviour inside frames
  // ==========================================================================
  const behaviour = (() => {
    const FRAME = '[' + P + 'frame]', SCROLL = '[' + P + 'scroll]', OPTION = '[' + P + 'option]';
    const listeners = [];
    const all = (sel, root) => [...root.querySelectorAll(sel)];
    const emit = frameEl => listeners.forEach(fn => fn(frameEl));
    const listOf = (el, name) => (el.getAttribute(P + name) || '').split(/\s+/).filter(Boolean);

    // A control is disabled while its state, its unanswered choice or its empty field says so.
    function refresh(frameEl) {
      const state = frameEl.getAttribute(P + 'state');
      // Only choices in the part of the screen now shown count: a screen can hold several states.
      const answered = new Set(all('[' + P + 'chosen]', frameEl).filter(o => !o.closest('[hidden]')).map(o => o.parentElement)).size;
      all('[' + P + 'needs-choice],[' + P + 'needs-input],[' + P + 'off-when]', frameEl).forEach(el => {
        let off = false;
        if (el.hasAttribute(P + 'needs-choice') && answered < (parseInt(el.getAttribute(P + 'needs-choice'), 10) || 1)) off = true;
        const field = el.getAttribute(P + 'needs-input');
        if (field) {
          try { if (all(field, frameEl).some(f => !(f.value || '').trim())) off = true; } catch { /* a bad selector is the check's to report */ }
        }
        if (listOf(el, 'off-when').includes(state)) off = true;
        el.disabled = off;
      });
    }

    function apply(frameEl, name) {
      frameEl.setAttribute(P + 'state', name);
      all('[' + P + 'when]', frameEl).forEach(el => { el.hidden = !listOf(el, 'when').includes(name); });
      all(SCROLL, frameEl).forEach(el => { el.scrollTop = 0; });
      refresh(frameEl);
    }

    function wireScroll(area) {
      let drag = null, swallow = null;
      area.addEventListener('pointerdown', e => {
        if (swallow) { window.removeEventListener('click', swallow, true); swallow = null; }
        if (e.pointerType !== 'mouse' || e.button !== 0 || e.target.closest('input, textarea, select')) return;
        if (e.target.closest(SCROLL) !== area) return;
        drag = { y: e.clientY, top: area.scrollTop, scale: area.getBoundingClientRect().height / area.offsetHeight || 1, moved: false };
      });
      area.addEventListener('pointermove', e => {
        if (!drag) return;
        const dy = e.clientY - drag.y;
        if (!drag.moved && Math.abs(dy) > 5) { drag.moved = true; area.setPointerCapture(e.pointerId); }
        if (drag.moved) area.scrollTop = drag.top - dy / drag.scale;
      });
      area.addEventListener('pointerup', () => {
        if (drag && drag.moved) {   // the click that follows a drag must not press the control under the pointer
          swallow = ev => { ev.stopPropagation(); ev.preventDefault(); window.removeEventListener('click', swallow, true); swallow = null; };
          window.addEventListener('click', swallow, true);
        }
        drag = null;
      });
      area.addEventListener('pointercancel', () => { drag = null; });
    }

    function wire(frameEl) {
      frameEl.addEventListener('click', e => {
        const option = e.target.closest(OPTION);
        if (option && frameEl.contains(option)) {
          all(OPTION, option.parentElement).forEach(o => { if (o.parentElement === option.parentElement) o.removeAttribute(P + 'chosen'); });
          option.setAttribute(P + 'chosen', '');
          refresh(frameEl); emit(frameEl);
          return;
        }
        const tab = e.target.closest('[' + P + 'tab]');
        if (tab && frameEl.contains(tab)) {
          const name = tab.getAttribute(P + 'tab');
          all('[' + P + 'tab]', frameEl).forEach(t => t.setAttribute('aria-selected', t === tab ? 'true' : 'false'));
          all('[' + P + 'panel]', frameEl).forEach(p => { p.hidden = p.getAttribute(P + 'panel') !== name; });
          refresh(frameEl); emit(frameEl);
        }
      });
      frameEl.addEventListener('input', () => { refresh(frameEl); emit(frameEl); });
      all(SCROLL, frameEl).forEach(wireScroll);
    }

    return {
      init(frameEls) {
        frameEls.forEach(frameEl => {
          const first = listOf(frameEl, 'states')[0];
          if (first) apply(frameEl, first); else refresh(frameEl);
          wire(frameEl);
        });
      },
      state: frameEl => frameEl.getAttribute(P + 'state'),
      setState(frameEl, name) { apply(frameEl, name); emit(frameEl); },
      outcomes(control) {
        const frameEl = control.closest(FRAME), id = frameEl && frameEl.id;
        if (frameEl && control.hasAttribute(P + 'needs-choice')) {
          const chosen = all('[' + P + 'chosen]', frameEl).find(o => (o.getAttribute(P + 'option') || '').trim());
          if (chosen) return parseDestinations(chosen.getAttribute(P + 'option'), id);
        }
        return parseDestinations(control.getAttribute(P + 'to'), id);
      },
      onChange(fn) { listeners.push(fn); },
    };
  })();


  // ==========================================================================
  // 5. Canvas
  // ==========================================================================
  // Read while the script itself is running: document.currentScript is null once start() is called.
  const STYLESHEET = document.currentScript && document.currentScript.src
    ? new URL('canvas.css', document.currentScript.src).href : 'canvas.css';
  const SVG = 'http://www.w3.org/2000/svg';
  const sel = name => '[' + P + name + ']';
  const attr = (el, name) => el.getAttribute(P + name);
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  function make(tag, className, text) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (text != null) el.textContent = text;
    return el;
  }

  // The board as its markup states it. Nothing here throws on bad markup: a frame without an id (or
  // with one already taken) is left out, and a destination that names no frame stays in the model
  // for the check to report.
  function readBoard() {
    const frames = {}, controls = {}, sections = [];
    const text = el => el.textContent.trim().replace(/\s+/g, ' ');
    document.querySelectorAll(sel('section')).forEach(sectionEl => {
      const section = { name: attr(sectionEl, 'section') || '', frames: [] };
      sectionEl.querySelectorAll(sel('frame')).forEach(el => {
        if (!el.id || frames[el.id] || el.closest(sel('section')) !== sectionEl) return;
        const id = el.id, status = attr(el, 'status');
        const note = el.querySelector(':scope > template' + sel('note'));
        frames[id] = {
          id, el, name: attr(el, 'name') || id,
          status: STATUSES.includes(status) ? status : 'design',
          size: parseSize(attr(el, 'frame')) || [el.offsetWidth, el.offsetHeight],
          states: (attr(el, 'states') || '').split(/\s+/).filter(Boolean),
          below: attr(el, 'below') || null,
          note: note ? note.innerHTML.trim() : '',
          section: section.name,
          questions: [el, ...el.querySelectorAll(sel('question'))].filter(q => attr(q, 'question'))
            .map(q => ({ text: attr(q, 'question'), el: q })),
        };
        section.frames.push(id);

        // What a chosen option can lead to belongs to every button of the frame that waits for a choice.
        const fromOptions = [];
        el.querySelectorAll(sel('option')).forEach(option => parseDestinations(attr(option, 'option'), id)
          .forEach(d => fromOptions.push({ ...d, kind: 'branch', from: 'option' })));
        let number = 0;
        controls[id] = [...el.querySelectorAll([sel('to'), sel('action'), sel('needs-choice')].join(','))].map(control => {
          const kind = attr(control, 'kind');
          const outcomes = parseDestinations(attr(control, 'to'), id).map((d, i) =>
            ({ ...d, kind: i ? 'branch' : KINDS.includes(kind) ? kind : 'main', from: 'control' }));
          if (control.hasAttribute(P + 'needs-choice')) fromOptions.forEach(o => outcomes.push({ ...o }));
          return {
            el: control, number: control.hasAttribute(P + 'action') ? ++number : null,
            label: attr(control, 'label') || text(control),
            action: attr(control, 'action') || '', requires: attr(control, 'requires') || '', outcomes,
          };
        });
      });
      if (section.frames.length) sections.push(section);
    });
    const paths = [...document.querySelectorAll(sel('paths') + ' a')].map(a => ({
      role: text(a), start: (a.getAttribute('href') || '').replace(/^#/, ''), caption: a.getAttribute('title') || '',
    }));
    // The controls that lead to a frame, one line per frame and label. A back control is a way out
    // of its own screen, not a way into the flow, so it is not listed.
    function incoming(id) {
      const seen = new Set(), list = [];
      sections.forEach(s => s.frames.forEach(from => {
        if (from !== id) controls[from].forEach(c => c.outcomes.forEach(o => {
          const key = from + '\n' + c.label;
          if (o.frame !== id || o.kind === 'back' || seen.has(key)) return;
          seen.add(key);
          list.push({ from, label: c.label });
        }));
      }));
      return list;
    }
    return { title: document.title, sections, frames, controls, paths, incoming };
  }

  function startCanvas() { return null; }


  // ==========================================================================
  // 6. Top bar
  // ==========================================================================
  function renderTopBar(ui) {}


  // ==========================================================================
  // 7. Left panel
  // ==========================================================================
  function renderLayers(ui) {}


  // ==========================================================================
  // 8. Inspector
  // ==========================================================================
  function renderInspector(ui) {}


  // ==========================================================================
  // 9. Start
  // ==========================================================================
  function start() {
    window.protoCanvas = { version: VERSION, check, review: reviewText };
    check().forEach(f => console[f.level === 'error' ? 'error' : 'warn'](
      'prototype-canvas: ' + (f.frame ? f.frame + ': ' : '') + f.message));
    const frames = [...document.querySelectorAll('[' + P + 'frame]')];
    frames.forEach(el => {   // a size given as WIDTHxHEIGHT has no rule in the stylesheet
      const name = el.getAttribute(P + 'frame'), size = parseSize(name);
      if (size && !SIZES[name]) { el.style.width = size[0] + 'px'; el.style.height = size[1] + 'px'; }
    });
    behaviour.init(frames);
    const ui = startCanvas();
    if (!ui) return;
    renderTopBar(ui); renderLayers(ui); renderInspector(ui);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
