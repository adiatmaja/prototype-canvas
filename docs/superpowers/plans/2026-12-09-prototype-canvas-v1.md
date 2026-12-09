# prototype-canvas 0.1.0 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build the first version of the flow canvas: a kit folder a project copies, a demo board of an invented app, and the public documents.

**Architecture:** One classic script and one stylesheet. The board's frames stay in the page; everything the kit draws (top bar, panels, frame labels, arrows, phone body) lives in one shadow root. `canvas.js` is one closure in numbered sections, each owned by one task, joined by the interfaces below. The engine is ported from an earlier draft kit, translated to English and moved onto the new contract.

**Tech Stack:** Plain HTML, CSS and JavaScript. No framework, build step, dependency or network request.

**Spec:** `docs/superpowers/specs/2026-12-09-prototype-canvas-v1-design.md`. Every task's implementer reads it in full before writing; the contract tables in it are binding.

## Global Constraints

- Plain HTML, CSS, JavaScript only. No dependency, no `package.json`, no build step, no network request (no web font, no CDN, no `fetch`).
- A board must work opened from `file://`. A page opened from a file cannot `fetch` a file beside it and cannot read `cssRules` of a linked stylesheet.
- Every attribute a board writes starts with `data-proto-` and is in the spec's contract. Everything the kit names for itself (classes, ids) starts with `proto-`. No bare class names.
- The kit adds nothing inside a frame except the attributes the spec lists (`data-proto-state`, `data-proto-chosen`) and `hidden` or `disabled`. Everything the kit draws is inside the shadow root. In the page's own DOM the kit writes no `data-proto-*` attribute outside `KIT_ATTRS` (the check would report it); for its own hooks there it uses `proto-` classes.
- English throughout: identifiers, comments, labels, documents. Nothing from any real project: no project or client name, no real screen, screenshot or data, no path into another repository. Demo content is invented.
- Everything committed is written for public readers.
- No test runner and no automated test. Evidence is the board opened from `file://` in a browser at 1366x768 and 2560x1440, driven, with the screenshots looked at and zero console errors.
- Text contrast meets WCAG 2.2 AA (4.5:1 for text, 3:1 for marks and control edges) in both themes.
- Commits: Conventional Commits, subject at most 72 characters, staged by explicit path, never `git add .`.

## Supplied at dispatch (not written here)

Three locations on the build machine are given to each implementer in its brief and are never committed: `<DRAFT_KIT>` (the earlier draft's `canvas.js` and `canvas.css`, read-only), `<PLAYWRIGHT>` (an installed Playwright module to import in a scratch script), `<DESIGN_REFERENCE>` (the owner's design reference, read-only). Scratch scripts and screenshots go in the session scratchpad, never in the repository.

## How to drive a board (every task's evidence)

A scratch script (not committed) that imports `chromium` from `<PLAYWRIGHT>`, opens the board's `file:///` URL at viewport 1366x768 and again at 2560x1440, collects `console` messages of type `error` and `pageerror` events, performs the task's actions, and saves a PNG after each. The implementer reads every PNG. A task whose code is private to the closure and not yet reachable through the interface (Tasks 2 and 3, while the canvas is a stub) drives a scratch copy of `canvas.js` with one added line that exposes what it needs on `window`; the copy is never committed. Pass = the task's listed observations hold and no error was collected (the faults board's own check lines, printed with `console.error`, are expected there and only there).

## Review Focus

Conditions the spec implies that are most likely to bite a person, each pinned to the task that owns the code:

1. **A board that links a hostile app stylesheet** (`* { box-sizing: content-box }`, `button { background: red; border-radius: 0 }`, `body { font: 30px serif }`): the kit's top bar and panels look the same as without it. Owner: Task 1 (shell), re-driven in Tasks 7 to 9.
2. **Broken markup**: a frame with no id, two frames with one id, a destination that names nothing, a path to nowhere: the canvas still opens, nothing throws, and each is listed by the check. Owner: Task 2 (`demo/faults.html`), and Task 1 must render that board.
3. **Storage that throws or is absent** (private window, blocked storage): preferences and the review silently stay in memory for the visit; nothing throws. Owner: Task 0 (`prefs`), Task 2 (`reviewStore`).
4. **Clipboard refused on `file://`**: "Copy review" still delivers the text (falls back to a selected text box the viewer can copy). Owner: Task 7.
5. **A link to a frame that does not exist** (`#nope`, `#play:nope`): the board opens in its normal first view. Owner: Task 1.
6. **A large board at a small window**: 40 frames at 1366x768 open fitted to the first section, names readable, pan and zoom responsive by feel. Owner: Task 1, driven once with a generated 40-frame page in the scratchpad.

---

## File structure

| File | Responsibility | Tasks |
|---|---|---|
| `kit/canvas.js` | The whole kit script, one closure, sections 1 to 9 | 0, 1, 2, 3, 7, 8, 9 |
| `kit/canvas.css` | Sections A (frames in the page), B (shell and theme roles), C (overlay and arrows), D (top bar), E (left panel), F (inspector), G (play) | 0, 1, 7, 8, 9 |
| `kit/starter.html` | Blank board to copy | 0 |
| `kit/README.md` | The rules, for an agent first | 5 |
| `demo/index.html`, `demo/app.css` | Demo board | 4 |
| `demo/faults.html` | One of every fault | 2 |
| `README.md`, `CLAUDE.md`, `CHANGELOG.md`, `LICENSE` | Public documents | 6 |

`canvas.js` sections and their owners. Each section starts with a three-line banner comment; a task edits only inside its own section, so parallel branches merge without conflict.

| # | Section | Owner |
|---|---|---|
| 1 | Contract: constants, `parseSize`, `parseDestinations`, `prefs` | Task 0 |
| 2 | Check: `check()` | Task 2 |
| 3 | Review: `reviewStore`, `reviewText()` | Task 2 |
| 4 | Behaviour inside frames: `behaviour` | Task 3 |
| 5 | Canvas: `readBoard()`, `startCanvas()` | Task 1 |
| 6 | Top bar: `renderTopBar(ui)` | Task 7 |
| 7 | Left panel: `renderLayers(ui)` | Task 8 |
| 8 | Inspector: `renderInspector(ui)` | Task 9 |
| 9 | Start | Task 0 |

## Shared interfaces

All inside the one closure; nothing is global except `window.protoCanvas`.

```js
// Section 1 (Task 0)
VERSION                       // '0.1.0'
P                             // 'data-proto-'
BOARD_ATTRS, KIT_ATTRS        // attribute names without the prefix
SIZES                         // { phone: [360, 800], desktop: [1366, 768] }
STATUSES                      // ['design', 'approved', 'built']
KINDS                         // ['back', 'branch']
parseSize(value)              // 'phone' | 'desktop' | '1024x600' -> [w, h]; anything else -> null
parseDestinations(value, ownId) // 'a b@x @y' -> [{frame:'a',state:null},{frame:'b',state:'x'},{frame:ownId,state:'y'}]
prefs.get(name, fallback), prefs.set(name, value)   // names: left, right, text, theme, arrows, markers

// Section 2 (Task 2)
check()                       // -> [{ level: 'error'|'warning', frame: id|null, message: string }], reads document, never throws

// Section 3 (Task 2)
reviewStore.get(id)           // -> { comment: string, approved: boolean }
reviewStore.set(id, patch)    // merges, saves, notifies
reviewStore.all()             // -> { [id]: { comment, approved } }, only entries that hold something
reviewStore.clear()
reviewStore.onChange(fn)
reviewText()                  // -> the review as text, format below

// Section 4 (Task 3)
behaviour.init(frameEls)      // set first state, hide by state, compute disabled, wire options, tabs, fields, scroll areas
behaviour.state(frameEl)      // -> current state name or null
behaviour.setState(frameEl, name)
behaviour.outcomes(controlEl) // -> [{frame, state}] a click would offer now: the chosen option's destination first if it has one, else the control's own list
behaviour.onChange(fn)        // fn(frameEl) after anything that can move or hide a control

// Section 5 (Task 1)
readBoard()                   // -> board, below
startCanvas()                 // -> ui, below; null when the page holds no frame

statusMark(status)            // -> an SVG element: open ring (design), ring with a tick (approved), filled disc (built)
popover(anchorEl, contentEl)  // -> { close() }; placed in the shadow root beside the anchor, closed by Escape or a click outside
// and, in canvas.css section B, the shared parts every region uses:
//   .proto-button  .proto-switch  .proto-row (a list row, with [aria-current])  .proto-popover
//   .proto-heading (a block's heading)  .proto-quiet (secondary text)

// Sections 6 to 8 (Tasks 7 to 9): each fills one region and keeps it current through ui.on
renderTopBar(ui), renderLayers(ui), renderInspector(ui)
```

```js
board = {
  title,                                   // document.title
  sections: [{ name, frames: [id] }],
  frames: { [id]: { id, el, name, status, size: [w, h], states: [name], below: id|null, note: htmlString, section: name, questions: [{ text, el }] } },
  controls: { [frameId]: [{ el, number: n|null, label, action, requires,
                            outcomes: [{ frame, state, kind: 'main'|'branch'|'back', from: 'control'|'option' }] }] },
  paths: [{ role, start, caption }],
  incoming(id)                             // -> [{ from: frameId, label }]
}

ui = {
  root,                    // the ShadowRoot
  top, left, right,        // empty elements inside root, one per region
  board,
  mode(),                  // 'canvas' | 'play'
  selected(),              // frame id | null
  role(),                  // role name while playing, else null
  select(id),              // id or null; no camera move
  focus(id),               // select and bring into view
  play(id, role), stop(),
  state(id), setState(id, name),
  zoom(), zoomBy(factor), fit(), fitSelection(),
  arrows(on), markers(on), // call with no argument to read
  theme(name),             // 'light'|'dark'; no argument reads. Sets data-proto-theme on <html> and on the host, saves to prefs
  textSize(n),             // 0, 1, 2; no argument reads
  highlight(id, number),   // light up one numbered control on the canvas; highlight(null) clears
  on(type, fn)             // 'select' | 'state' | 'mode' | 'zoom' | 'theme'
}
```

Review text, exact:

```text
Review of "<title>" (<file name of the board>)
- <id> "<name>": approved
- <id> "<name>": change. <comment>
- <id> "<name>": approved. <comment>
Screens no longer on the board:
- <id>: change. <comment>
```

With nothing to report the second line is `No comments yet.` The last block appears only when it has entries. Frames follow canvas order.

---

### Task 0: Skeleton and starter board

**Agent:** `impl-sonnet-low` (sonnet, low) - mechanical: the code is given here in full
**Worktree:** own - `t0-skeleton`, base = main at dispatch (`isolation: "worktree"`)
**Review:** plan-level
**Parallel:** wave 0 - alone; every other kit task needs its OUTPUT (the section banners and section 1)

**Files:**
- Create: `kit/canvas.js`, `kit/canvas.css`, `kit/starter.html`

**Interfaces:**
- Produces: section 1 and section 9 as in "Shared interfaces"; stub bodies for sections 2 to 8.

- [ ] **Step 1: Write `kit/canvas.js`** with first line `/* prototype-canvas 0.1.0 | MIT | the rules are in README.md beside this file */`, one arrow-function closure with `'use strict'`, and nine sections. Every section opens with this banner shape (three lines, the middle one naming it), and two blank lines close it:

```js
  // ==========================================================================
  // 2. Check
  // ==========================================================================
```

Section 1 in full:

```js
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
```

Stubs for sections 2 to 8, one per section: `function check() { return []; }`; `const reviewStore = { get: () => ({ comment: '', approved: false }), set() {}, all: () => ({}), clear() {}, onChange() {} };` and `function reviewText() { return ''; }`; `const behaviour = { init() {}, state: () => null, setState() {}, outcomes: el => parseDestinations(el.getAttribute(P + 'to'), el.closest('[' + P + 'frame]')?.id), onChange() {} };`; `function readBoard() { return null; }` and `function startCanvas() { return null; }`; `function renderTopBar(ui) {}`; `function renderLayers(ui) {}`; `function renderInspector(ui) {}`.

Section 9 in full:

```js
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
```

- [ ] **Step 2: Write `kit/canvas.css`** with first line `/* prototype-canvas 0.1.0 | MIT */` and seven banner comments in the same three-line shape, lettered `A. Frames in the page` to `G. Play`, two blank lines after each. Section A holds these rules and nothing else; B to G stay empty:

```css
:where([data-proto-frame]) { position: relative; margin: 24px auto; background: #fff; color: #111; }
[data-proto-frame] { overflow: hidden; contain: layout; container-type: size; }
[data-proto-frame="phone"] { width: 360px; height: 800px; }
[data-proto-frame="desktop"] { width: 1366px; height: 768px; }
[data-proto-frame] > template { display: none; }
```

- [ ] **Step 3: Write `kit/starter.html`**: first line after the doctype is the comment `<!-- prototype-canvas 0.1.0. The rules for this board: kit/README.md -->`; `<title>Starter board</title>`; `<link rel="stylesheet" href="canvas.css">` and `<script src="canvas.js" defer></script>` (paths as they are while the file sits in `kit/`, with a comment saying to correct both after copying); a `<nav data-proto-paths>` with one link `Visitor` to `#welcome`; one `<div data-proto-section="Start">` with two frames, `welcome` (`phone`, name "Welcome", a `<template data-proto-note>` and a button `data-proto-to="done"`) and `done` (`phone`, name "Done", a button `data-proto-to="welcome" data-proto-kind="back"`). Frame content carries a few inline styles only.

- [ ] **Step 4: Verify.** Run `node --check kit/canvas.js` (exit 0). Drive `kit/starter.html`: the two frames show one under the other as a plain page, `window.protoCanvas.version` is `'0.1.0'`, `protoCanvas.check()` is `[]`, no console error.

- [ ] **Step 5: Commit** the three files: `feat: add the kit skeleton and the starter board`.

### Task 1: The canvas

**Agent:** `impl-opus-high` (opus, high) - the one task whose error invalidates everything after it: the model, the shell and the interface every panel task builds on, with interface design in it
**Worktree:** own - `t1-canvas`, base = main at dispatch
**Review:** per-task `review-first`
**Parallel:** wave 1 - alongside Tasks 2, 3, 4, 5, 6; after Task 0 (needs its OUTPUT: section banners, section 1, the `behaviour` stub)

**Files:**
- Modify: `kit/canvas.js` section 5 only; `kit/canvas.css` sections A, B, C, G only
- Read: `<DRAFT_KIT>/canvas.js`, `<DRAFT_KIT>/canvas.css` (the engine to port); `<DESIGN_REFERENCE>/guide/anti-ai-design.md`, `guide/ux-theory.md`, `templates/datasheet/kit/tokens.css` and `DESIGN.md`, `templates/board/kit/tokens.css` and `DESIGN.md` (both templates were removed from design-reference on 2026-12-09, after the owner called this chrome too stiff; the restyle that replaced them is described in the spec)

**Interfaces:**
- Consumes: section 1; `behaviour` (the stub is enough to build and verify; Task 3 replaces it).
- Produces: `readBoard()` and `startCanvas()` returning exactly `board` and `ui` above; `statusMark`, `popover` and the six shared classes of section B, designed as one family in both themes (Tasks 7 to 9 build their regions from these and define no button, switch, list row or popover of their own). `ui.top`, `ui.left`, `ui.right` exist, are laid out (top bar across, panels left and right of the viewport, both resizable with widths kept in `prefs`), and are empty.

What to port from the draft, translated to English and moved to the new contract (the draft's Indonesian section headings mark them): the camera and its zoom clamp; the placing of sections and frames; the arrow routing with its lanes; the numbered markers and hotspot outlines; selection; play mode with the phone body; pointer and keyboard input. What is new is listed in the steps.

- [ ] **Step 1: `readBoard()`.** Sections are `[data-proto-section]` in document order; frames are `[data-proto-frame]` inside them; paths are the `<a>` inside `[data-proto-paths]` (role = its text, start = its `href` without `#`, caption = `title`). A frame's note is the `innerHTML` of its `template[data-proto-note]`. Controls are the elements in a frame that carry `data-proto-to`, `data-proto-action` or `data-proto-needs-choice` (a button that waits for a choice may have no destination of its own); those with `data-proto-action` are numbered from 1 in document order. A control's label is `data-proto-label`, else its own trimmed text. Outcomes: the first value of `data-proto-to` has kind `data-proto-kind` or `'main'`; later values are `'branch'`; then one `'branch'` outcome with `from: 'option'` for each `data-proto-option` value in the frame, added to every control in that frame that has `data-proto-needs-choice`. Unknown frames are kept in the model (the check reports them) and skipped when drawing. Never throws on bad markup: a frame without an id is skipped.

- [ ] **Step 2: The shell.** Create one host element as the last child of `<body>`, attach an open shadow root, and move every `[data-proto-section]` into a world element in the page that the shadow root shows through a `<slot>`. The kit's styles reach the shadow root through a `<link rel="stylesheet">` to the same `canvas.css` (its URL taken from `document.currentScript` at load); the regions stay hidden until that link's `load`. Section B holds the theme roles on `:host` for `[data-proto-theme="light"]` and `"dark"`: ground, recessed ground, three inks, hairline, control edge, one mark (selection, arrows), one branch colour. Light values start from the `datasheet` tokens and dark from the `board` tokens; each text or mark value carries its measured ratio in a comment. System font stack only. `ui.theme()` defaults to `prefs`, else `matchMedia('(prefers-color-scheme: dark)')`.

- [ ] **Step 3: Frames.** Task 0's rules in section A stay as they are (they give a frame its size and make it a container even as a plain page). Add below them the rules for a running canvas, all under a `proto-on` class the script sets on `<html>`: frames absolutely placed in the world with no margin. When the script has not run, no rule in A hides or moves anything, so the page reads top to bottom. `[data-proto-paths]` is hidden once the canvas is up. `img[data-proto-shot]` fills its frame; `[data-proto-hotspot]` is absolutely placed over it by its own inline percentages.

- [ ] **Step 4: Overlay.** Frame names, status marks, state switches under a frame, control numbers, hotspot outlines, question markers and arrows are drawn in the shadow root in a layer that shares the world's transform, and are recomputed on `behaviour.onChange`, on scroll inside a `[data-proto-scroll]`, and on resize. Status marks: open ring for `design`, ring with a tick for `approved`, filled disc for `built`; they keep a constant size on screen. A name wider than its frame on screen is cut with an ellipsis and shown in full while the frame is hovered or selected.

- [ ] **Step 5: Arrows.** One arrow per outcome whose frame exists and differs from the control's own frame; `main` in the mark colour, `branch` in the branch colour, `back` dashed and only while its frame is selected. Arrows into a frame in a second row enter spread along its top edge, never at one point.

- [ ] **Step 6: First view and links.** Fit the whole board when that gives a zoom of 0.25 or more; otherwise fit the first section. `#frame-id` selects that frame and brings it into view; `#play:frame-id` starts play there; an unknown id is ignored. Selecting a frame writes `#frame-id` with `history.replaceState`.

- [ ] **Step 7: Clicks and play.** A click on a control asks `behaviour.outcomes(el)`: one outcome is followed (state set, then `focus` or, in play, shown); several open a short list at the control, in the shadow root, naming each outcome (frame name, and state if any; "stays on this screen" for the control's own frame); Escape closes it. Play shows one frame at a time, a `phone` frame inside a phone body. Keys: Space-drag and scroll pan, Control+scroll zooms, `+`, `-`, Shift+1 fit all, Shift+2 fit selection, Escape leaves play or deselects.

- [ ] **Step 8: Verify** by driving, at both sizes, `kit/starter.html` and a scratch board that links a hostile stylesheet (Review Focus 1) and has two sections, a second-row frame, three states, a control with three outcomes, a `back` control and a 40-frame variant (Review Focus 6). Observe: frames placed, names and status marks readable at the first view, arrows as in Step 5, the outcome list, play and Escape, both links, an unknown link (Review Focus 5), both themes via `ui.theme()` from the console, panels resizable, hostile rules not visible in the shell, no console error. Also drive `demo/faults.html` if it exists by then; otherwise a scratch board with a frame that has no id and a destination to nowhere: the canvas opens and nothing throws (Review Focus 2).

- [ ] **Step 9: Commit** after every step, by path, so a run that is cut off can be picked up, for example `feat: read the board from its markup`, `feat: draw the canvas shell, frames and arrows`, `feat: add play mode and links`.

### Task 2: The check, the review data and the faults board

**Agent:** `impl-opus-medium` (opus, medium) - an agent relies on this output and no automated test guards it
**Worktree:** own - `t2-check`, base = main at dispatch
**Review:** per-task `review-first`
**Parallel:** wave 1 - alongside Tasks 1, 3, 4, 5, 6; after Task 0 (needs its OUTPUT: sections 2 and 3, section 1's constants)

**Files:**
- Modify: `kit/canvas.js` sections 2 and 3 only
- Create: `demo/faults.html`

**Interfaces:**
- Consumes: `P`, `BOARD_ATTRS`, `KIT_ATTRS`, `STATUSES`, `KINDS`, `parseSize`, `parseDestinations`.
- Produces: `check()`, `reviewStore`, `reviewText()` as in "Shared interfaces".

- [ ] **Step 1: `check()`**, reading `document` directly so it works on markup the canvas would skip. Errors: a destination on a control (`data-proto-to`) or on an option (`data-proto-option` with a value) that names no frame, or a state its frame does not list; two frames with one id; a frame with no id; a frame with no `data-proto-name`; a frame outside every `[data-proto-section]`; a path link whose target is not a frame; no path link at all; `data-proto-when` or `data-proto-off-when` naming a state the frame does not list; `data-proto-below` naming no frame; any attribute starting with `data-proto-` whose rest is in neither `BOARD_ATTRS` nor `KIT_ATTRS`; a `data-proto-status` not in `STATUSES`; a `data-proto-kind` not in `KINDS`; a `data-proto-frame` value `parseSize` rejects. Warnings: a frame that no outcome reaches and no path starts on; an element child of `<body>` that is neither a section, the paths nav, a script, nor the kit's host. Each message names what is wrong and the value, for example `button "Sign in" goes to "m-brwse", which is not a frame`.

- [ ] **Step 2: `reviewStore` and `reviewText()`.** The storage key is `'proto-canvas:review:' + location.pathname`. Storage that throws leaves the review in memory for the visit (Review Focus 3). `reviewText()` follows the exact format above; the file name is the last segment of `location.pathname`.

- [ ] **Step 3: `demo/faults.html`**: a small board, styled inline, titled "Faults: one of each", that holds exactly one instance of every error and warning in Step 1 except "no path at all" (a board whose only path points nowhere still has a path; that one fault is verified on a scratch board with no paths nav), each inside or beside a frame whose name says which fault it shows. A comment at the top says what the board is for.

- [ ] **Step 4: Verify.** Drive `demo/faults.html`: `protoCanvas.check()` returns at least one entry for every fault in Step 1 (list them against the step, one by one) and nothing throws; drive `kit/starter.html`: `check()` is `[]`. `reviewStore` is exercised through a scratch page, with the scratch copy of the script described under "How to drive a board", that sets two comments and one approval and prints `protoCanvas.review()`, compared with the format character by character, including a comment for an id that is not on the board.

- [ ] **Step 5: Commit**: `feat: check a board and list its faults`, `feat: keep the review and write it as text`, `feat: add the faults board`.

### Task 3: Behaviour inside frames

**Agent:** `impl-sonnet-medium` (sonnet, medium) - a well-scoped port of existing logic with no visual design
**Worktree:** own - `t3-behaviour`, base = main at dispatch
**Review:** plan-level
**Parallel:** wave 1 - alongside Tasks 1, 2, 4, 5, 6; after Task 0 (needs its OUTPUT: section 4's stub and `parseDestinations`)

**Files:**
- Modify: `kit/canvas.js` section 4 only
- Read: `<DRAFT_KIT>/canvas.js` (its parts on states and disabled buttons, options, tabs, and the phone scroll area)

**Interfaces:**
- Consumes: `P`, `parseDestinations`.
- Produces: `behaviour` as in "Shared interfaces". It must not touch anything outside `[data-proto-frame]` elements and must not add elements or classes to them.

- [ ] **Step 1: States.** `init` sets each frame's first listed state as `data-proto-state`; `setState` changes it, sets `hidden` on every `[data-proto-when]` in the frame whose list lacks the state, and scrolls its `[data-proto-scroll]` areas to the top.
- [ ] **Step 2: Disabled.** A control is `disabled` when its `data-proto-off-when` lists the current state, or it has `data-proto-needs-choice` and fewer groups are answered than its value (missing or empty value means 1), or its `data-proto-needs-input` names a field in the frame that is empty. Recomputed on state change, option click and `input`.
- [ ] **Step 3: Options and tabs.** Clicking a `[data-proto-option]` sets `data-proto-chosen` on it and removes it from the other options with the same parent. Clicking a `[data-proto-tab]` sets `aria-selected` on the tabs of the frame and `hidden` on every `[data-proto-panel]` whose value differs.
- [ ] **Step 4: `outcomes(el)`.** For a control with `data-proto-needs-choice`: if any chosen option in the frame has a value, the destinations of the first such option in document order; otherwise the control's own `data-proto-to`. For any other control: its own `data-proto-to`.
- [ ] **Step 5: Scroll areas.** A `[data-proto-scroll]` scrolls by pointer drag as a finger would; a drag of more than 5 px is not a click.
- [ ] **Step 6: `onChange`** fires after each of the above.
- [ ] **Step 7: Verify** on a scratch board opened as a plain page (the canvas is still the stub, so use the scratch copy of the script described under "How to drive a board" to reach `behaviour`): through `page.evaluate` and real clicks, observe each rule in Steps 1 to 5 once, with screenshots, and no console error.
- [ ] **Step 8: Commit**: `feat: add states, options, tabs and scrolling inside frames`.

### Task 4: The demo board

**Agent:** `impl-opus-high` (opus, high) - interface design whose quality is the point: this board is the showcase
**Worktree:** own - `t4-demo`, base = main at dispatch
**Review:** per-task `review-first`
**Parallel:** wave 1 - alongside Tasks 1, 2, 3, 5, 6; after Task 0 (needs its OUTPUT: `kit/starter.html` as the pattern). It is written from the spec's contract alone, which is itself the test that the contract is enough.

**Files:**
- Create: `demo/index.html`, `demo/app.css`, and one drawn picture under `demo/shots/` (an SVG)
- Read: `<DESIGN_REFERENCE>/templates/form/DESIGN.md` and `kit/tokens.css`, `guide/anti-ai-design.md`, `guide/ux-theory.md`

**Interfaces:**
- Consumes: the spec's contract; `../kit/canvas.css`, `../kit/canvas.js` by relative path.
- Produces: frame ids later documents may cite: member frames start `m-`, desk frames `d-`.

- [ ] **Step 1: Write the board** the spec describes under "The demo board": an invented neighbourhood tool library, two paths (Member on `phone` frames, Desk staff on `desktop` frames), about twelve frames in two sections. It uses every row of the contract at least once: states, several outcomes on one control, a `branch`, a `back`, a `data-proto-below` frame, a question, `needs-choice` with options one of which carries its own destination, `needs-input`, `off-when`, tabs, a `data-proto-scroll` area, all three statuses, a note on every frame, and one frame that is `<img data-proto-shot>` with hotspots over the drawn SVG.
- [ ] **Step 2: Write `demo/app.css`** in the `form` world, values copied in, nothing linked, system fonts only. Screens size with `cqh`, `cqw` and `@container`, never `vh`, `vw` or `@media`. Every selector is scoped under `[data-proto-frame]` so nothing leaks to the page.
- [ ] **Step 3: Verify without the canvas**: opened as a plain page at 1366x768, every frame reads as a finished screen at its own size, copy is plausible and invented, no console error. List each contract row and the frame that uses it in the report.
- [ ] **Step 4: Commit**: `feat: add the demo board of a tool library`.

### Task 5: The kit's rules

**Agent:** `impl-sonnet-medium` (sonnet, medium) - documents only, but the page is the contract an agent follows, so it needs more care than an index edit
**Worktree:** own - `t5-rules`, base = main at dispatch
**Review:** plan-level
**Parallel:** wave 1 - alongside Tasks 1, 2, 3, 4, 6; after Task 0 (needs its OUTPUT: `kit/starter.html` to quote)

**Files:**
- Create: `kit/README.md`

- [ ] **Step 1: Write `kit/README.md`**, first line `<!-- prototype-canvas 0.1.0 -->`, for a coding agent that has only this folder. In this order: what a board is, in three sentences; how to start (copy `starter.html`, correct two paths); the complete board example from the spec; every contract table from the spec, word for word in meaning, none left out; the stylesheet rules (`cqh`, `cqw`, `@container`; scope selectors under `[data-proto-frame]`); how to check a board (`protoCanvas.check()` in a browser, the console lines, what each level means, "a board is not done while it lists an error"); what to do with a pasted review (set `data-proto-status="approved"` on approved frames, change the others, never approve a frame the review did not); the links (`#frame-id`, `#play:frame-id`); what the kit does not do. No section on how the kit works inside.
- [ ] **Step 2: Verify**: every name in `BOARD_ATTRS` and `KIT_ATTRS` of `kit/canvas.js` appears in the page; `grep -o 'data-proto-[a-z-]*' kit/README.md | sort -u` shows no name outside those lists.
- [ ] **Step 3: Commit**: `docs: write the kit's rules for agents`.

### Task 6: The public documents

**Agent:** `impl-sonnet-medium` (sonnet, medium) - documents only, but they are the showcase's front page and must match the research
**Worktree:** own - `t6-docs`, base = main at dispatch
**Review:** plan-level
**Parallel:** wave 1 - alongside Tasks 1, 2, 3, 4, 5; needs no other task's output

**Files:**
- Modify: `README.md`, `CLAUDE.md`
- Create: `CHANGELOG.md`, `LICENSE`
- Read: `docs/research/similar-tools.md`, `docs/research/frame-isolation.md`, `docs/research/contract-and-versioning.md`

- [ ] **Step 1: Rewrite `README.md`** in place: one paragraph on what it is, ending on the position sentence from the spec; "Try it" (open `demo/index.html` from a file); what a board looks like (the spec's example, shortened); "Take it into a project" (copy `kit/` at a tag, copy the starter, read `kit/README.md`); "Working with a coding agent" (point the agent at `kit/README.md`; the check; the review); "Similar tools" as a table of the five closest with one honest line each on how this differs, saying none of them was run; "Limits" (one document: screens share a page; Chromium is the browser reviewed; comments are per screen; no editing on the canvas); licence. No status table of unfinished parts, no badge, no claim to be first.
- [ ] **Step 2: Update `CLAUDE.md`** in place: the attribute examples become `data-proto-to`, `data-proto-states`, `data-proto-name`; add that the contract is `kit/README.md`, that `CHANGELOG.md` gets a line for every contract change, that the repository takes no dependency and no test runner, and that evidence is `demo/index.html` listing no fault and `demo/faults.html` listing every fault.
- [ ] **Step 3: `CHANGELOG.md`** with one entry, `0.1.0`, listing the contract as first published. **`LICENSE`**: the MIT text, year 2026, the copyright holder exactly as `git config user.name` prints it.
- [ ] **Step 4: Verify**: no line in the four files names a real project, a path outside this repository, or says the repository is private; every link target exists or is created by another task of this plan (`demo/index.html`, `kit/README.md`, `kit/starter.html`).
- [ ] **Step 5: Commit**: `docs: rewrite the readme for the first version`, `docs: add the changelog and the licence`.

### Task 7: The top bar

**Agent:** `impl-fable-medium` (fable, medium) - interface work; the owner allowed Fable for this build on 2026-12-09
**Worktree:** own - `t7-topbar`, base = main at dispatch
**Review:** plan-level
**Parallel:** wave 2 - alongside Tasks 8, 9; after Tasks 1 and 2 (needs their OUTPUT: `ui`, `check()`, `reviewStore`, `reviewText()`)

**Files:**
- Modify: `kit/canvas.js` section 6 only; `kit/canvas.css` section D only
- Read: `<DRAFT_KIT>` (its top bar), `<DESIGN_REFERENCE>/guide/anti-ai-design.md`

- [ ] **Step 1: `renderTopBar(ui)`** fills `ui.top`, left to right: the board's title; Canvas and Play (Play starts the first path; shows the role while playing); switches for arrows and markers; text size (three steps); the theme switch (a button that names the theme it switches to); the zoom value with a "Fit" button; the check badge; "Copy review" with the count of frames that hold a review, and "Clear review". Colours come only from the theme roles, and every button, switch and popover is one of the shared parts of section B. Every control is a real `<button>` or `<input>`, reachable by Tab, with a visible focus ring and an accessible name.
- [ ] **Step 2: The check badge** shows the number of errors (and of warnings, apart) from `protoCanvas.check()`; with none it reads "No faults". Clicking it opens a list in the shadow root; clicking a line calls `ui.focus(frame)` when the fault has a frame.
- [ ] **Step 3: "Copy review"** writes `reviewText()` with `navigator.clipboard.writeText`; when that is missing or rejects, it shows the text in a selected read-only text box with the line "Press Control+C to copy" (Review Focus 4). "Clear review" asks once before clearing.
- [ ] **Step 4: Verify** at both sizes on `demo/index.html` and `demo/faults.html`, in both themes, with the hostile stylesheet from Review Focus 1 linked into a scratch copy: every control used once, the badge counts match `check()`, the copied text equals `protoCanvas.review()`, Tab reaches everything, no console error beyond the faults board's own check lines.
- [ ] **Step 5: Commit**: `feat: add the top bar with the check badge and the review`.

### Task 8: The left panel

**Agent:** `impl-fable-medium` (fable, medium) - interface work; the owner allowed Fable for this build on 2026-12-09
**Worktree:** own - `t8-layers`, base = main at dispatch
**Review:** plan-level
**Parallel:** wave 2 - alongside Tasks 7, 9; after Task 1 (needs its OUTPUT: `ui`, `board`)

**Files:**
- Modify: `kit/canvas.js` section 7 only; `kit/canvas.css` section E only
- Read: `<DRAFT_KIT>` (its layers panel and play-path list), `<DESIGN_REFERENCE>/guide/anti-ai-design.md`

- [ ] **Step 1: `renderLayers(ui)`** fills `ui.left`: the play paths first (role, caption, a button that calls `ui.play(start, role)`); then each section with its frames in order, each row a `.proto-row` button with `statusMark(status)` and the frame's name that calls `ui.focus(id)`, the selected one marked with `aria-current`; then a legend naming the three status marks and the three arrow kinds. It follows `ui.on('select')` and `ui.on('mode')`.
- [ ] **Step 2: Verify** at both sizes on `demo/index.html`, in both themes: clicking a row brings the frame into view and marks the row; selecting a frame on the canvas marks its row and scrolls it into view in the panel; a path button starts play on its frame; the panel at its narrowest still shows names cut with an ellipsis, never wrapped over the mark; no console error.
- [ ] **Step 3: Commit**: `feat: add the left panel with sections, frames and paths`.

### Task 9: The inspector

**Agent:** `impl-fable-medium` (fable, medium) - interface work; the owner allowed Fable for this build on 2026-12-09
**Worktree:** own - `t9-inspector`, base = main at dispatch
**Review:** plan-level
**Parallel:** wave 2 - alongside Tasks 7, 8; after Tasks 1 and 2 (needs their OUTPUT: `ui`, `board`, `reviewStore`)

**Files:**
- Modify: `kit/canvas.js` section 8 only; `kit/canvas.css` section F only
- Read: `<DRAFT_KIT>` (its inspector), `<DESIGN_REFERENCE>/guide/anti-ai-design.md`

- [ ] **Step 1: `renderInspector(ui)`** fills `ui.right`, built from the shared parts of section B. With nothing selected: the board's title, counts of frames by status, and three lines on how to move around. With a frame selected, in this order: name; section, size and status in words; the note (its HTML); the states as a row of buttons calling `ui.setState`; the numbered controls, each with its label, its action, each outcome as a button that calls `ui.focus` (or the words "stays on this screen"), and its `requires` text; "Leads here", from `board.incoming(id)`; open questions; then the review box: a labelled `<textarea>` "Comment for the agent" and a checkbox "Approve this screen", both read from and written to `reviewStore` as the viewer types. Hovering or focusing a control's line calls `ui.highlight(id, number)`; leaving it calls `ui.highlight(null)`.
- [ ] **Step 2: Verify** at both sizes on `demo/index.html`, in both themes: each block shows for a frame that has it and is absent, not empty, for one that has not; a state button changes the frame; an outcome button moves the view; typing a comment and ticking approval survive a reload and appear in `protoCanvas.review()`; no console error.
- [ ] **Step 3: Commit**: `feat: add the inspector with notes, controls and the review box`.

### Task 10: Review of the whole and the fixes

**Agent:** inline (the session), with `review-first` (sonnet, high) over the whole diff and `audit-visual` (sonnet, medium) on the rendered demo
**Worktree:** none
**Review:** this is the plan-level review
**Parallel:** wave 3 - after every other task is merged

- [ ] **Step 1:** On merged main, drive `demo/index.html` and `demo/faults.html` from `file://` at 1366x768 and 2560x1440, in both themes: every Review Focus line, every feature in the spec's "The canvas", "The check" and "The review" once, zoom at 400 %, each keyboard shortcut, the two links. `demo/index.html` lists no fault; `demo/faults.html` lists every fault. Read every screenshot as a first-time viewer would.
- [ ] **Step 2:** Drive the demo once in WebKit if that engine is installed, and record in `README.md` under "Limits" which browsers were and were not driven.
- [ ] **Step 3:** Dispatch `review-first` over `git diff <base>..main` with the spec and the Global Constraints pasted; dispatch `audit-visual` on the demo. Fix findings: small and exactly located inline; otherwise the task's own agent type, fresh.
- [ ] **Step 4:** Correct `kit/README.md` and `README.md` wherever the built kit differs from what they say. Add one screenshot of the demo to `README.md` (`docs/demo.png`).
- [ ] **Step 5:** Report to the owner with the screenshots. The tag `v0.1.0`, the switch to public and the live demo wait for the owner's word.

## Execution schedule

| Wave | Tasks | Agents | Worktrees | Waits for |
|---|---|---|---|---|
| 0 | 0 | `impl-sonnet-low` | `t0-skeleton` | nothing |
| 1 | 1, 2, 3, 4, 5, 6 | `impl-opus-high`, `impl-opus-medium`, `impl-sonnet-medium`, `impl-opus-high`, `impl-sonnet-medium`, `impl-sonnet-medium` | `t1-canvas`, `t2-check`, `t3-behaviour`, `t4-demo`, `t5-rules`, `t6-docs` | Task 0 merged |
| 2 | 7, 8, 9 | `impl-fable-medium` x3 | `t7-topbar`, `t8-layers`, `t9-inspector` | Tasks 1 and 2 merged (Task 8 needs only Task 1) |
| 3 | 10 | inline, `review-first`, `audit-visual` | none | everything merged |

Six tasks run at once in wave 1 and three in wave 2; only Task 0 and Task 10 run alone. The longest chain is 0, 1, one of 7 to 9, 10.

Integration, one branch at a time, each rebased on main and re-driven on the merged tree (`node --check kit/canvas.js`, then the starter and whichever of the demo and faults boards exist) before main is fast-forwarded:

- Wave 1 order: 6, 5, 3, 2, 4, 1. Task 1 last, so it is re-driven against the real `behaviour`, `check()` and both boards.
- Wave 2 order: 8, 9, 7. Task 7 last, so the badge and the review count are re-driven against the finished inspector.

After each merge the worktree is reclaimed with the machine's reclaim script.
