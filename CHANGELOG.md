# Changelog

Versions follow [Semantic Versioning](https://semver.org/). The public interface is the attribute
contract in [`kit/README.md`](kit/README.md); every change to it gets a line here.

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
