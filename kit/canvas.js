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
    try { memory = JSON.parse(localStorage.getItem(KEY)) || {}; } catch { memory = {}; }
    return {
      get: (name, fallback) => (name in memory ? memory[name] : fallback),
      set(name, value) { memory[name] = value; try { localStorage.setItem(KEY, JSON.stringify(memory)); } catch { /* kept for this visit only */ } },
    };
  })();


  // ==========================================================================
  // 2. Check
  // ==========================================================================
  function check() { return []; }


  // ==========================================================================
  // 3. Review
  // ==========================================================================
  const reviewStore = { get: () => ({ comment: '', approved: false }), set() {}, all: () => ({}), clear() {}, onChange() {} };
  function reviewText() { return ''; }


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
  function readBoard() { return null; }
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
