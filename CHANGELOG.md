# Changelog

Versions follow [Semantic Versioning](https://semver.org/). The public interface is the attribute
contract in [`kit/README.md`](kit/README.md); every change to it gets a line here.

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
