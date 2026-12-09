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
  const behaviour = { init() {}, state: () => null, setState() {}, outcomes: el => parseDestinations(el.getAttribute(P + 'to'), el.closest('[' + P + 'frame]')?.id), onChange() {} };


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
