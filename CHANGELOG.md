# Changelog

Versions follow [Semantic Versioning](https://semver.org/). The public interface is the attribute
contract in [`kit/README.md`](kit/README.md); every change to it gets a line here.

## 0.7.0 (2026-12-13)

- Arrows, Markers and the side panels' text size open from one View button; each setting applies
  at once, and the box stays open while you change several. The theme is one button beside it,
  its sun or moon showing what a press gives.
- The legend has left the left panel, which now holds only Play as and the screens. With no screen
  selected, the inspector gives each status its meaning beside its count, and "Moving around"
  opens with the three kinds of arrow.
- Zoom out, the zoom figure and zoom in share one track; a press on the figure fits the board to
  the window, so the separate Fit button is gone. Each step is dimmed at its limit (3 % and 400 %).
- Clear review is a bin, in the error colour while there is a review to clear; it asks first, as
  before.
- Tab out of a box the bar opens goes on to the control after the one that opened it.
- A line under "Comment for the agent" says the comment goes to the agent when you press Copy
  review.
- A board's author may write `data-proto-chosen` on one option of a group: it is chosen as the
  board opens, so a button waiting for that choice opens enabled and leads where the option says.
  The check reports a group with more than one option marked chosen. The build spec gains a line
  per screen that has one: `Chosen as the screen opens, until the viewer chooses another: "1 week".`
  An option in a part shown per state gets a line that names the state: `Chosen in the state
  "late", until the viewer chooses another: "Pay now".`
- A link can name a screen's state, in the form `data-proto-to` has: `board.html#m-ask@check`
  selects the frame in that state, and `#play:m-ask@check` plays from it. The address carries
  `@state` while the frame shown is in a state other than its first, and follows every change of
  state. A link without one shows the frame in its first state, as does one that names a state the
  frame does not list.
- A field can hold a text per state: `data-proto-value='{"wrong": "1234"}'` on a text input, a
  textarea or a select in a frame with states. In a state it does not name, the field holds its own
  default; a change of state overwrites what the viewer typed, and a button that waits for the
  field follows. The build spec lists each such field under "Fields with a text per state", and the
  check reports a value that is not a JSON object of texts, one that names a state the frame does
  not list, a text the field cannot hold (no such option in a select, no number for a number
  field), and one on anything but such a field.
- An element's quote, in a review line, the build spec, the check and the right panel, has a space
  between a row's words: at a `<br>` and between boxes that are not inline, such as table cells or
  the items of a flex row. A row reads "Hedge trimmer Shelf E2 Free", no longer
  "Hedge trimmerShelf E2Free"; `<b>Hed</b>ge` still reads "Hedge". A stored comment is confirmed by
  its quote's letters, so one stored before keeps its element, and takes the spaced quote once the
  element is drawn.
- In the build spec and the right panel, a control or an option inside two nested parts shown per
  state is listed under the states both parts share, not under the inner part's alone.
- The contract keeps every name and gains one, `data-proto-value`, and two forms:
  `data-proto-chosen` written by the author on one option of a group, and `@state` in a link.

## 0.6.0 (2026-12-13)

- Canvas and Play stand in the middle of the top bar, or as near it as the tools leave room for;
  "Playing as" now follows the board's name, so nothing in the bar moves when play starts.
- Zoom out and zoom in buttons sit either side of the zoom figure, before Fit; each is dimmed at
  its limit (3 % and 400 %).
- Play shows one screen also when the board's own stylesheet gives its frames a display, such as
  `.tl-screen.is-phone.is-open { display: flex }`. The rules that place a frame and seal it (its
  position, margin, size, least and greatest size, overflow, containment, container size and a
  phone's corners in Play) also hold against the board's own rules, so a reset such as
  `* { max-width: 100% }` no longer squeezes every frame to nothing.
- A frame whose id is a name every object has, such as `constructor` or `toString`, no longer gets
  a `change` line in the review with nothing written about it.
- An open question on the same corner as a control's number stands just left of the number, on
  the element's top edge, instead of over it, at every zoom and with the screen selected or not. A
  question with no number near it keeps its place.
- A button that waits for a field counts only the fields the screen is showing: a field hidden by
  a state or a tab no longer keeps it disabled, so a field drawn once per state needs one button.
  The build spec says "any shown field that ... matches" when the selector matches several.
- An inline icon sprite, an `<svg>` that holds only `<symbol>`, `<defs>`, `<title>` and `<desc>`,
  is no longer reported as outside every frame: the frames' `<use>` icons draw from it. Any other
  element outside the frames, an `<svg>` that draws something included, is still reported.
- In Play the state buttons above a screen are no longer cut by the top bar when they take more
  than one row: the screen is fitted below them. Above a phone they may run past its right edge
  into the free space, so seven long state names take two rows, not four.
- Arrows no longer run over a screen or its state buttons: they leave and enter by a screen's
  side and keep to the space between screens, which widens to hold its lines. A screen's name is
  kept clear at 40 % zoom and above; further out the name, drawn at a fixed size, may still
  cover the end of a line.
- Arrows are gathered and ordered: a screen's controls that lead to one screen share one line,
  each line has a track of its own and keeps it when a state, a scroll or a selection changes, and
  a head keeps off a screen's corner.
- An arrow on the canvas can be pointed at and clicked: pointed at, it lights up, the others step
  back and a label names its two screens; clicked, the canvas moves to the screen it leads to. After
  that move, or after following a screen's own button, the arrow taken stays lit for a moment.
  A drag that starts on an arrow still pans.
- The contract keeps every name. `kit/README.md` now states what `data-proto-needs-input` already
  took: a CSS selector inside the frame, for one field or several, of which every shown one must
  hold text. "Outside the frames" gains a row for an icon sprite.

## 0.5.1 (2026-12-11)

- While you choose an element to comment on, a drag on a screen's scrolling list scrolls it, as it
  does outside the pick, and a still press still picks; the arrow keys scroll the list to the
  element they reach. The outline stays on its element and covers only what the list shows of it.
- An arrow to a screen straight below leaves a control in the middle of its screen by the right in
  every browser. The boards and the review were also run in Firefox.
- The contract is unchanged.

## 0.5.0 (2026-12-11)

Two additions. A board written for 0.4 works unchanged.

**Removing and moving an element**

- A comment on an element can now remove the element, or move it earlier or later among its own
  siblings, from the inspector. While Markers is on the screen shows the result at once, on every
  screen and in play: a removed element is taken out of the page (no attribute is written; a
  removed button draws no arrow), a moved one stands at its new place. The file is never changed.
- The review text gains two lines under an element line: `    remove`, and
  `` move before: <tag> "<quote>" at `<selector>` `` (or `move after:`), naming the sibling the
  element ends beside once every removal and move is done. Remove wins: a removed element gets no
  move or `new text:` line, and an element inside a removed one is left out. A move that ends where
  the file has it writes no line. The first line and the screen lines are unchanged.
- The rules in `kit/README.md` tell the agent to find every named element and sibling before any
  edit, to delete only the removed element, to place a moved one beside the named sibling in the
  same parent, to change nothing and say so when an element or sibling is not found, and to run
  the check afterwards.
- Stored pins gain two optional fields: `remove: true`, and `place`, the element's index among its
  parent's element children in the final order. They are written only when set, so entries stored
  by 0.3 and 0.4 load and save unchanged.
- Every selector the kit computes or resolves, every quote, `check()`, `review()` and `spec()` read
  the file: the preview's nodes are put back for the read and shown again in the same step.

**The build spec**

- One Markdown text that hands the approved screens to the agent that builds the real app, copied
  with "Copy build spec" in the panel shown when no screen is selected. `protoCanvas.spec()`
  returns it. It lists what to build, what is already built and what is not agreed yet, the play
  paths, and every screen with its note, states, controls and open questions; each control's
  outcomes read as given / when / then. Its headings are part of the contract, written in
  `kit/README.md` with the rules for building from it.
- Status in the spec comes from the file. "Before you build" names the check's errors and each
  screen where the owner's review in the browser disagrees with the file; a held-back entry does
  not count. Every screen text in it is the file's, never a preview.

The attribute names and the shape of a fault are unchanged.

## 0.4.1 (2026-12-10)

- A board opened at a folder address (a web server showing `index.html` for `demo/`) now names the
  folder in the first line of the review text, `(demo/)`, where it left the brackets empty. A board
  opened from a file, or at an address that ends in its file name, reads as before.

## 0.4.0 (2026-12-10)

- A new text the owner types for an element shows on the screen in place of the element's own
  text, at once, on every screen of the board and in play, so the owner sees whether it fits or
  wraps. It follows the Markers switch: with Markers off the screens are exactly as the file has
  them, and the comment block says why a new text does not show. An entry held back after its
  screen changed shows none.
- The file is never changed: the agent still makes a new text real from its `new text:` line. The
  element's own nodes are kept and put back, so the frame's markup returns as it was, and every
  quote the kit stores and every fault the check reports reads the file's text, not the preview.
- The attribute names, `window.protoCanvas`, the shape of a fault, the stored entry and the format
  of the review text are unchanged.

## 0.3.0 (2026-12-10)

- The owner can comment on one element of a screen: "Comment on an element" in the inspector picks
  it (pointer or arrow keys; a pick never fires the screen's own behaviour), and an element that
  holds only text can also be given the text it should read. The screen itself is never edited.
- The review text lists these under their screen's line: `` - <tag> "<quote>" at `<selector>` ``,
  then `: <comment>`, and `    new text: <wording>` on its own line. The selector is a CSS selector
  rooted at the frame that matches that one element; the quote confirms it. A screen with element
  lines only reads `change`. The first line and the screen lines are unchanged.
- The rules in `kit/README.md` tell the agent to find every named element before it changes
  anything, to act on an element line for that element alone, to set its text to exactly the
  `new text:` wording, and to change nothing and say so when the selector or the quote does not
  find it.
- Stored review entries gain a `pins` field (`selector`, `tag`, `quote`, `comment`, `wording`).
  Entries stored by 0.1 and 0.2 keep working. Element comments are held back with the rest of the
  entry when the screen changes.
- The attribute names, `window.protoCanvas` and the shape of a fault are unchanged.

## 0.2.0 (2026-12-10)

- The check reports three more warnings: a frame with no control that leads to another screen, a
  frame that cannot be reached from the start of any path, and a frame whose status is `approved`
  or `built` while it still holds an open question. A board that listed no fault under 0.1 may
  list these.
- A comment or approval written before a screen's markup changed is held back: it is left out of
  the review text and of the "Copy review" count until the owner confirms or clears it on the
  board. A change to `data-proto-status` alone, to whitespace or to a stylesheet does not count.
  Stored review entries carry a `mark` field for this; entries stored by 0.1 stay current.
- The attribute names, the shape of a fault and the format of the review text are unchanged.

## 0.1.1 (2026-12-10)

- The top bar and the two side panels are docked to the window's edges, parted from the canvas by
  a hairline, instead of floating over it. The board is fitted to the space between them.
- The attribute contract is unchanged.

## 0.1.0 (2026-12-10)

The first release.

- The contract, first published: the `data-proto-*` attributes, the `<nav data-proto-paths>` and
  `data-proto-section` markup, and `window.protoCanvas` (`version`, `check()`, `review()`).
- Inside a frame the kit writes `data-proto-state`, `data-proto-chosen`, `hidden`, `disabled` and,
  on tabs, `aria-selected`; on `<html>` it writes `data-proto-theme`. Nothing else.
- The check: every error and warning names the frame it belongs to, in the console, in the top
  bar's badge and from `check()`; `demo/faults.html` holds one of each kind.
- The review text: one line per reviewed screen (`approved` or `change`, with the comment), and the
  screens no longer on the board in a block of their own.
