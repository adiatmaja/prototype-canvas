# prototype-canvas: design of the first version

Status: approved by the owner on 2026-12-09. The light and dark theme was added by the owner after
approval, the same day. The plan is `docs/superpowers/plans/2026-12-09-prototype-canvas-v1.md`.

## Intent

The owner prototypes every new project before building it: an interactive HTML prototype on a flow
canvas, where every screen is a frame, arrows are drawn from the buttons, and a play mode walks one
role's path screen by screen. A coding agent writes the board; the owner reviews and approves it.

A working draft of the canvas exists inside one private project, with Indonesian names and a page
that copies about forty lines of the canvas's own markup. This repository turns it into a tool any
project can take, and that a public reader can try in a minute.

**The position**: the file the agent writes is the file you open. A board is one HTML page; each
button names its destination; the canvas draws the map, plays it and reports its own mistakes.
Nothing is installed and nothing is generated.

## Goals

1. A board is one HTML file plus the kit folder. It opens from a plain file, offline.
2. An arrow can never disagree with a click: both are read from the same attribute.
3. **Agent-friendly (owner's requirement)**: an agent that has only the kit folder can write a
   board, check it and correct it. The rules travel with the kit.
4. Nothing has to be kept in step by hand: sections, notes and play paths are read from the markup.
5. The owner can review on the board and hand the result back to the agent as text.
6. **Light and dark theme with a switch (owner's requirement)**, for the canvas's own interface.
7. The repository works as a public showcase: a demo board of an invented app, and a README that
   names the similar tools and says how this one differs.

## Non-goals for this version

- Editing on the canvas, live collaboration, a server, tools an agent calls over a protocol.
- Showing a real running app inside a frame.
- Changing a screen from the canvas: the kit saves nothing to the file, and the agent applies the
  review. The one thing previewed on a screen is a new text for an element that holds only text
  (see "The review"); a comment is never written into a frame.
- A back button that returns to whichever screen the viewer came from. A back control names one
  frame; a reserved value can be added later without breaking a board.
- A sealed frame (a shadow root or an iframe for one screen). It can be added later without
  breaking a board; see `docs/research/frame-isolation.md`.
- Exporting a frame as a picture. A command-line checker. A hosted copy of the kit to link to.
- A feature for "built screen beside its redesign": two frames side by side already show it.

## Anti-goals

- A board that needs anything installed or generated before it opens.
- A second place (a data block, a manifest) that repeats what the markup already says.
- The kit's interface restyled by a screen's stylesheet, or a screen restyled by the kit.
- Any project's name, screen, screenshot or data in this repository.

## Constraints

- Plain HTML, CSS and JavaScript. No framework, build step, dependency or network request.
- The smallest thing that meets the goals. No test for the interface; the evidence is the board,
  opened from a file in a browser at 1366x768 and 2560x1440, driven and looked at critically.
- Everything committed is written for public readers.
- The repository becomes public, and a live demo is switched on, only on the owner's word.

## Approaches

| Approach | What it is | Verdict |
|---|---|---|
| **A. Port the draft's engine onto a new interface** | Keep the camera, the frame layout, the arrow routing and the play mode, which were tuned on two real boards. Translate them to English. Replace the interface: prefixed attributes, data read from the markup, the kit building its own top bar and panels | **Chosen.** The parts that are hard to get right are kept; the parts that made the draft a one-project tool are replaced |
| B. Write the kit again from the contract | Same result, new code throughout | Rejected: it throws away routing rules that were corrected against real boards, for no gain in the result |
| C. Adopt a similar open tool | Flowstage, Flow Review and others (`docs/research/similar-tools.md`) | Rejected: each needs Node or Python, loads screens in iframes or as pictures, and keeps the wires in a separate file |

Every existing board has to be rewritten once for the English names anyway, so this is the one
moment the interface can change at no extra cost to them.

## Decisions

Decided by the owner on 2026-12-09 ("go with your recommendation"):

| Decision | Outcome |
|---|---|
| Name | `prototype-canvas`, English. The attribute prefix does not depend on it, so a later rename touches no board |
| What the showcase is | The tool itself, shown through a demo board of an invented app |
| Screens | Live HTML in one document, not an iframe per screen |
| Language | English for the whole surface: attributes, labels, code, documents |
| Review on the board | Comments and approval typed on the board, kept in the browser, copied out as text |
| Licence | MIT |
| Going public | After this version is built and reviewed, on the owner's word |
| Boards made with the draft | Moved to the kit by their own project after the first tag |

Calls made while re-checking the design; the owner has not seen these in a built form:

| Call | Reason |
|---|---|
| Every attribute starts with `data-proto-` | A bare `data-state` or `data-to` collides with what a screen's markup may already carry (`docs/research/contract-and-versioning.md`) |
| No data block; the markup is the only source | A list of frame ids kept beside the frames is a second thing to keep in step. One whole class of mistake (a frame missing from the list) cannot happen |
| The kit's top bar and panels live in a shadow root | A board may link an app's real stylesheet; a rule such as `button { ... }` would restyle the kit. Measured in a probe (`docs/research/frame-isolation.md`) |
| Each frame gets `contain: layout` and `container-type: size` | Without them a full-screen overlay collapses and a screen cannot size against its frame. Measured in probes |
| One status per frame: `design`, `approved`, `built` | It is the owner's workflow in one attribute; a separate approval feature is not needed |
| The rules travel with the kit | `kit/README.md` is the contract, copied with the kit at the same version, so an agent in the project has them |
| What is copied is the `kit/` folder | Two files became four (script, stylesheet, rules, starter board) |
| First tag `0.1.0`; `1.0.0` after a real project's board has moved to the kit | Semantic Versioning: `1.0.0` declares the contract stable |
| A control with several outcomes offers them as a short list when clicked | In the draft only the first outcome could be reached by clicking; the others were arrows the viewer could not follow |
| No test framework; a faults board instead | The check is what an agent relies on, so it is proven by a board that holds one of every fault and must list each. A test runner would be the repository's first dependency |

## What a board looks like

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Tool Library: prototype</title>
  <link rel="stylesheet" href="kit/canvas.css">
  <link rel="stylesheet" href="app.css">          <!-- the screens' own look -->
  <script src="kit/canvas.js" defer></script>
</head>
<body>
  <nav data-proto-paths>
    <a href="#m-signin" title="Borrows a drill from the phone">Member</a>
    <a href="#d-queue" title="Hands tools over at the desk">Desk staff</a>
  </nav>

  <div data-proto-section="Member: phone">
    <section id="m-signin" data-proto-frame="phone" data-proto-name="Sign in"
             data-proto-status="approved" data-proto-states="empty wrong">
      <template data-proto-note>Members sign in with the number printed on their card.</template>
      <p data-proto-when="wrong">That number is not on our list.</p>
      <button data-proto-to="m-browse @wrong" data-proto-action="Checks the card number">Sign in</button>
    </section>
  </div>
</body>
</html>
```

The page still reads as a plain document if the script does not run: the frames follow each other
down the page.

## The contract

These names are the public interface. Renaming one is a breaking change with a new version and a
line in `CHANGELOG.md`.

**Outside the frames**

| Markup | Meaning |
|---|---|
| `<title>` | The board's name in the top bar |
| `<nav data-proto-paths>` holding `<a href="#frame-id" title="caption">Role</a>` | One play path per link, in this order. A path is a role and the frame it starts on; from there Play follows the viewer's clicks. Two roles may start on the same frame. The caption is optional |
| `<div data-proto-section="Name">` | A section of the canvas; it holds frames, in canvas order |

**On a frame**

| Attribute | Meaning |
|---|---|
| `data-proto-frame="phone"`, `"desktop"` or `"WIDTHxHEIGHT"` | Marks the frame and sets its size: phone 360x800, desktop 1366x768, or the size given |
| `id` | The frame's id: unique, used in links and in reviews |
| `data-proto-name` | The name above the frame |
| `data-proto-status="design"`, `"approved"` or `"built"` | Where the screen stands. Missing means `design` |
| `data-proto-states="empty filled wrong"` | The screen's states; the first is shown first. The kit writes the current one as `data-proto-state` on the frame, for the board's own stylesheet to use |
| `data-proto-below="frame-id"` | A side screen: placed in a second row under that frame |
| `<template data-proto-note>` as a child | The note shown when the frame is selected. It may hold HTML |

**On any element inside a frame**

| Attribute | Meaning |
|---|---|
| `data-proto-when="wrong"` | Shown only in those states |
| `data-proto-question="..."` | An open question: a marker on the element, and a line in the notes. Also allowed on the frame |

**On a button, link or hotspot**

| Attribute | Meaning |
|---|---|
| `data-proto-to="frame-id"` | Where a click goes, and where the arrow goes. `frame-id@state` opens it in that state; `@state` stays on this frame and changes its state. Several values, space-separated, are the control's outcomes: the first is the main one, the rest are drawn as branches. A click on a control with one outcome goes there; with several it offers them as a short list. An outcome that stays on the same frame draws no arrow and is named in the notes |
| `data-proto-kind="back"` or `"branch"` | For the first outcome: a dashed arrow, drawn only while its frame is selected; or a red arrow for a path that leaves the main line |
| `data-proto-action="..."` | What the control does, in words. A control with this gets a number on the frame and a line in the notes |
| `data-proto-label="..."` | Its short name in the notes. Missing means its own text |
| `data-proto-requires="..."` | When it is disabled, in words, for the notes |
| `data-proto-needs-choice` | Disabled until an option is chosen; a number as the value asks for that many groups to be answered |
| `data-proto-option` | An option the viewer can choose. Options that share a parent are one group, with one chosen at a time; the kit writes `data-proto-chosen` on it. An option may carry a destination as its value, in the same forms as `data-proto-to`. Every button in the frame that waits for a choice then goes to the destination of the first chosen option that has one, and otherwise to its own. The kit draws that arrow from the waiting button, as a branch; the author does not repeat it on the button |
| `data-proto-needs-input="#field-id"` | Disabled until that field holds text |
| `data-proto-off-when="wrong"` | Disabled in those states |

**Helpers inside a frame**

| Markup | Meaning |
|---|---|
| `data-proto-tab="x"` and `data-proto-panel="x"` | A tab and the panel it shows |
| `data-proto-scroll` | The scrolling area of a phone screen: dragged with the pointer, with a marker when a numbered control is out of view |
| `<img data-proto-shot>` with `<a data-proto-hotspot style="left:6%;top:59%;width:88%;height:6%">` | A screen shown as a picture, with a hotspot per control placed in percent of the picture |

**Written by the kit on `<html>`**

`data-proto-theme="light"` or `"dark"`: the theme in use. A board's stylesheet may read it; the kit
itself never restyles a screen.

**In the page's script**

`window.protoCanvas` has `version`, `check()` (the list of faults, each with its level, frame id and
message), `review()` (the review as text) and `spec()` (the build spec as text). Nothing else is
public.

**Rules for a screen's own stylesheet**, stated in the kit's rules: size against the frame with
`cqh`, `cqw` and `@container`, never `vh`, `vw` or `@media`; a fixed overlay fills its frame.

What the draft had and this drops, each because the contract already says it another way: the data
block (the markup says it), a group name on each frame (its section says it), a second destination
list (several values in `data-proto-to`), a field value per state (two fields with
`data-proto-when`), and every class name the draft read (each became an attribute).

## The canvas

Built by the kit around the board's frames; the board page holds none of it.

- **Top bar**: the board's name, Canvas and Play, switches for arrows and markers, text size, the
  theme switch, the zoom value with "fit", the check badge, and "Copy review".
- **Theme**: light and dark, switched in the top bar. The first visit follows the system's
  setting; the choice is then remembered. Both themes fill the same colour roles (ground, recessed
  ground, three inks, hairline, control edge, one mark for selection and arrows, one for
  branches), so nothing but the roles' values changes. The bar is docked to the top edge of the
  window and the two panels to its sides, each parted from the canvas by a hairline, and the board
  is fitted to the space between them. The owner's own flow-canvas board sets the floor for how current it must feel; the
  controls, tooltip, popovers and their motion draw on the component entries of the owner's design
  reference (tab bar, tooltip group, floating nav, account menu, colour select) and its guides on
  avoiding generic design and on UX theory. The first look drew on the reference's print-document
  templates; the owner called it too stiff, and those templates have since been removed from the
  reference. Every pair of text and ground is measured with the WCAG formula in both themes, and
  the ratio is written beside the value. Type is the system's own, because nothing is fetched.
- **Left panel**: the sections and their frames, each with its status mark, and the play paths.
  Clicking a frame goes to it.
- **Right panel**, for the selected frame: name, section, size and status; its note; its states;
  its numbered controls with what each does, where it goes and when it is disabled; the frames that
  lead here; open questions; the comments on single elements; then the review box. With no frame
  selected: the board's name, its screens by status, and "Copy build spec".
- **The board**: drag or scroll to pan, Control and scroll to zoom, `+` and `-`, Shift+1 to fit
  everything, Shift+2 to fit the selection, Escape to deselect. Both panels can be resized.
- **Layout and arrows**: as the draft does. A section is a row of frames in document order; a
  frame with `data-proto-below` sits in a second row. Arrows leave from the control and are routed
  in lanes between frames.
- **Play**: one screen at a time, a phone screen inside a phone body, starting on the chosen
  role's frame. A click follows `data-proto-to`, on the canvas and in Play alike. Escape returns
  to the canvas.
- **Links**: `board.html#frame-id` opens the canvas with that frame selected and in view;
  `board.html#play:frame-id` opens Play on it.

Three faults of the draft, seen on a real board, are fixed here:

1. At 1366 wide a large board fitted at 13 % zoom: names were cut off and the status tag vanished.
   The board now opens fitted to the whole board only when that leaves it at 25 % or more;
   otherwise it opens fitted to the first section. The status is a mark that survives any zoom,
   and a name too wide for its frame shows in full when the frame is pointed at or selected.
2. Arrows into a second-row frame ran long and met at one point on its top edge. They now enter
   spread along that edge.
3. The legend mixed two languages. Everything is English.

The status mark never relies on colour alone: an open ring for `design`, a ring with a tick for
`approved`, a filled disc for `built`, each named in the left panel.

The interface is usable from the keyboard, shows where focus is, and keeps text contrast at
WCAG 2.2 level AA.

## The check

The board checks itself each time it opens. The badge in the top bar shows the count; clicking it
lists the faults and goes to each one. The same list is what `protoCanvas.check()` returns and what
the console prints, so an agent that opens the board in a browser reads it without looking at
the screen.

Errors:
- a destination, on a control or on an option, that names no frame or a state its frame does not
  have
- two frames with one id; a frame with no id or no name
- a frame outside every section
- a play path that points at no frame; a board with no play path
- `data-proto-when`, `data-proto-off-when` or `data-proto-below` naming something that is not there
- an attribute that starts with `data-proto-` and is not in the contract (a typing mistake)
- a status or a frame size that is not in the contract

Warnings:
- a frame that no arrow reaches and no path starts on
- a frame that arrows reach, but no path can get to from its start (for example two frames that
  lead only to each other)
- a frame with no control that leads to another frame (a control that only changes its own state
  does not count)
- an `approved` or `built` frame that still holds a `data-proto-question`
- content in the page that is outside every frame (it is not shown)

The check owes no automated test and the repository takes no test runner. Instead
`demo/faults.html` is a board that holds one of every fault above; opened, it must list each one,
and the demo board must list none. Both are part of the review of every version.

## The review

For the selected frame the right panel has a comment box and an "Approve this screen" tick, and
"Comment on an element": the owner picks one element of the screen (pointer or arrow keys; a pick
never fires the screen's own behaviour) and writes a comment on it, and for an element that holds
only text, the text it should read; a pin can also remove its element, or move it earlier or later
among its own siblings. Each such pin is numbered on the screen. While Markers is on, a new text, a
removal and a move show on the screen as they are made, on every screen and in play; the nodes
taken out or moved are kept and put back themselves, so the frame returns exactly as the file has
it, and every selector, quote and fault is read with the file's own nodes in place.
Markers off shows the screens as the file has them; an entry held back shows no preview. What is typed stays in
the browser, under a key that carries the board's own path, because pages opened from files share
one storage. "Copy review" puts this on the clipboard:

```text
Review of "Tool Library: prototype" (board.html)
- m-signin "Sign in": approved
- m-browse "Browse tools": change. The filter should stay in view when the list scrolls.
- m-ask "Ask to borrow": change
  - button "Check the request" at `#m-ask > footer > button`: Make it as tall as the day buttons.
```

An element line names the element by a CSS selector rooted at the frame and a quote of its text,
as the W3C Web Annotation Data Model does (`docs/research/contract-and-versioning.md`); a
`new text:` line under it carries a new wording, `remove` deletes the element, and
`move before:` / `move after:` names the sibling it ends beside (the RFC 6902 operation words and
the RFC 5261 positions). The agent applies it: it sets
`data-proto-status="approved"` on the approved frames and changes the others, and an element line
only on the element it names, changing nothing when the selector and quote do not find it. A comment on a frame that is no longer on the board is listed at the end, marked as such.
A comment or approval written before its frame's markup changed, element comments included, is held back from the text until
the owner confirms or clears it (a change of status or of whitespace alone does not count).
"Clear review" empties it, held-back notes included. The kit's rules tell the agent what to do with a pasted review.

## The build spec

Once screens are approved, the board hands them to the agent that builds the real app as one
Markdown text: "Copy build spec" in the board overview (the right panel with no screen selected),
or `protoCanvas.spec()`. Markdown because it is the format agents are given their instructions in;
each control's outcomes read as given / when / then, with `Given` only where the markup states a
condition (`docs/research/contract-and-versioning.md`). Its headings are part of the contract:
`# Build spec:`, `## Before you build` (only when there is something to resolve), `## Scope` with
three groups (to build, already built, not agreed yet), `## Paths` and `## Screens`, one
`### <id> "<name>"` per screen in board order, whatever its status.

It says only what the markup says. Status comes from the file; the review in the browser only adds
a "Before you build" line for each screen where it disagrees with the file (approved there while the
file says design, or a comment or an element line asking for a change), held-back entries left out, beside the check's
error count. Every screen text is the file's, never a previewed new text. The board's file stays the
reference for layout, wording and look.

## What the repository holds

| Path | Holds |
|---|---|
| `kit/canvas.js`, `kit/canvas.css` | The canvas. The first line of each carries the version |
| `kit/README.md` | The rules: every attribute, a worked example, the stylesheet rules, how to read the check, what to do with a review or a build spec. Written for an agent first |
| `kit/starter.html` | A blank board with one section, two frames and one path, to copy |
| `demo/` | The demo board and its stylesheet, and `faults.html`, the board that shows the check at work |
| `README.md` | What the tool is, the demo, how a project takes it, the similar tools and the difference, the limits |
| `CHANGELOG.md` | One entry per version; every change to the contract |
| `LICENSE` | MIT |
| `docs/research/`, `docs/superpowers/` | The research behind each decision; this design and the plan |

**How a project takes it**: copy the `kit/` folder at a tag into the project, copy
`kit/starter.html` to where the board will live, and correct the two paths at its top. To update,
replace the folder with a newer tag and read `CHANGELOG.md`.

## The demo board

An invented neighbourhood tool library, with invented people and tools.

- **Member, on the phone**: sign in, browse tools, a tool's page (free, or out on loan), ask to
  borrow, the request sent, my loans.
- **Desk staff, on the desktop**: the queue of requests, one request (approve, or decline with a
  reason: a branch), the handover, returns.

About twelve frames. Between them they use every part of the contract at least once: states, a
branch, a back arrow, a second-row frame, an open question, a choice that enables a button, tabs,
a scrolling phone screen, all three statuses, and one screen shown as a drawn picture with
hotspots. The demo doubles as the place the review is driven.

Its look draws on the owner's design reference: the `form` world for both roles (a form filled in
on the phone, checked at the desk), and its guides on avoiding generic design and on UX theory.
The values are copied into `demo/app.css`; nothing is linked, so the demo keeps its look now that
the `form` template has been removed from the reference.

## Left to the builder

- How the engine is split inside `canvas.js`, and every name that is not in the contract.
- How the stylesheet reaches the shadow root. One constraint: a page opened from a file cannot
  `fetch` a file beside it, so the stylesheet cannot be read as text.
- The exact look of the top bar and panels, within the two themes above.
- The wording of each fault message, and the demo's screens and copy.
- Which other browsers the review covers. Chromium is required; Firefox and WebKit are driven too
  if their engines are installed, and the README says which were not.

## After approval

The plan, then the build. The owner's design-reference entries above are named in every interface
brief. The repository's `README.md` and `CLAUDE.md`, which still describe the draft's names and a
private repository, are rewritten as part of the build.
