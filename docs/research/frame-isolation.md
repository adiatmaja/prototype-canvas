# Frame isolation: one document, iframes or shadow roots

Fetched and probed 2026-12-09, for the owner's question "is it better to use iframe?" and the
re-check that followed.

- **Answer**: no, not for this tool. Screens stay live HTML in ONE document. An iframe that loads
  its own file cannot be read by a board opened from a file, so the arrow could no longer be drawn
  from the button. That is consistent with the iframe tools running a server and a bridge script,
  though none of their READMEs gives it as the reason. An iframe the kit builds from `srcdoc` does
  work from a file; it costs the pan and zoom over the frame and a conversion of every position.
- **What iframes do better**: each screen gets its own viewport and its own stylesheet. Media
  queries, `vh` units and fixed overlays behave as in the real app, and two screens cannot clash.
- **How one document covers the same ground**: a frame with `contain: layout` and
  `container-type: size` keeps a fixed overlay inside itself and gives its screen `cqh`, `cqw` and
  `@container` in place of `vh`, `vw` and `@media` (probes 2 and 3).
- **Ranked options for the screens**: (1) one document, plain frames, the default; (2) `@scope` in
  the board's own stylesheet when two groups of screens need different rules, no change to the kit;
  (3) a shadow root on one frame, later and only when a real board needs it; (4) an iframe built
  from `srcdoc`, later and only for a screen that must have its own viewport; (5) an iframe per
  file: rejected.
- **Why plain frames rank above a shadow root per frame**: one app's screens are meant to share one
  stylesheet, and no board so far has needed a sealed screen. A shadow root passes the deciding
  test, so it stays available as an addition that breaks no board.
- **The kit's own interface is the part that gets a shadow root.** A board may link an app's real
  stylesheet, and a rule such as `button { ... }` in it would restyle the kit's top bar and panels;
  probe 1 shows a shadow root keeps such a rule out. This is the use the platform intends (MDN row).
- **Deciding test**: opened from a plain file, can the board read a button inside the frame, place
  an arrow on it, and still pan and zoom when the pointer is over the frame?
- **What would change the pick**: wanting the board to show the real running app instead of screens
  written for the board. That needs a server either way, and is what Flowstage already does.
- **Also found**: pages opened from a file share one `localStorage` in Chromium, also across
  folders (probe 2), so anything the board keeps in the browser must carry the board's own path in
  its key.
- **Thin**: the probes ran in Chromium only (147.0.7727.15, headless, driven by Playwright 1.59.1).
  Firefox and Safari were not run. Speed with many frames or many iframes was not measured.

## Probe 1: what the board can reach

One page opened from `file://` at 1366x768. Its world is scaled to 50 % and holds four frames
390 px wide, each with a button that carries a destination attribute and a line shown only under
`@media (max-width: 500px)`. The page has a rule `button { background: red }` and counts wheel
events on `window`.

| Frame | Board reads the button | Board's style leaks in | Narrow rule applies | Wheel reaches the board |
|---|---|---|---|---|
| Plain section in the document | yes, by `document.querySelector` | yes | no (it sees the 1366 window) | yes |
| Shadow root (`<template shadowrootmode="open">`) | yes, only through `shadowRoot` | no | no | yes |
| iframe with `srcdoc` | yes, through `contentDocument`; positions are in the frame's own unscaled coordinates | no | yes (it sees its own 390) | no |
| iframe with `src` to a file beside it | no: `contentDocument` is `null` | no | not readable | no |

## Probe 2: a fixed overlay, and storage shared between local files

Two frames 390x400 in a world scaled to 50 %, each holding `position: fixed; inset: 0`.

| Frame | Overlay on screen |
|---|---|
| No containment | 0 x 0: it is placed against the scaled world, not the frame |
| `contain: layout` | 195 x 200: it fills the frame |

A second local file in another folder read back the `localStorage` value the first file wrote.

## Probe 3: units inside a frame

One frame 390x400 with `contain: layout; container-type: size`, window 1366x768.

| Rule inside the frame | Resolves to |
|---|---|
| `height: 100vh` | 768 px (the window) |
| `height: 100cqh`, `width: 100cqw` | 400 px, 390 px (the frame) |
| `@container (max-width: 500px)` | applies |
| `position: fixed; inset: 0` | fills the frame |

## Sources

| URL | Fetched | HTTP | Quoted line(s) | Used for | Verdict |
|---|---|---|---|---|---|
| https://textslashplain.com/2019/10/09/navigating-to-file-urls/ (Eric Lawrence, browser engineer) | 2026-12-09 | 200, 129.961 B | "modern browsers treat file origins as unique, blocking simple read of other files via fetch(), DOM interactions between frames containing different local files" · "The Same Origin Policy for file URLs is poorly defined and inconsistent across browsers" · "any HTML file loaded from an file:/// can read or overwrite the localStorage data from any other file:///-loaded page" | Why a board opened from a file cannot read an iframe that loads another file; shared `localStorage` | SAYS IT (2019 page; both lines match the probes in Chromium 147) |
| https://html.spec.whatwg.org/multipage/browsers.html | 2026-12-09 | 200, 208.938 B | "If responseURL is about:srcdoc: Assert: parentPolicyContainer is not null. Return a clone of parentPolicyContainer." | Whether a `srcdoc` frame belongs to its parent | PARTLY (this page gives the policy rule; that the parent can read the frame comes from the probe) |
| https://developer.mozilla.org/en-US/docs/Web/API/Web_components/Using_shadow_DOM | 2026-12-09 | 200, 177.911 B | "it might be dropped into any web page and be expected to work. So it's important that code running in the page should not be able to accidentally break a custom element by modifying its internal implementation." · "none of the code inside a shadow DOM can affect anything outside it" | A shadow root for the kit's own top bar and panels | SAYS IT |
| https://web-platform-dx.github.io/web-features-explorer/features/declarative-shadow-dom/ | 2026-12-09 | 200, 51.088 B | "Widely Available (since 2026-08-20)" · Chrome 111, Firefox 123, Safari 16.4 | Shadow root written in HTML, no script | SAYS IT |
| https://web-platform-dx.github.io/web-features-explorer/features/scope/ | 2026-12-09 | 200, 46.905 B | "Newly Available (since 2026-03-24)" · "Expected to be Widely Available on 2028-09-24" · Firefox 146 | `@scope` to keep one group's rules off another | SAYS IT |
| https://web-platform-dx.github.io/web-features-explorer/features/container-queries/ | 2026-12-09 | 200, 50.443 B | "Widely Available (since 2025-08-14)" | `@container`, `cqh` and `cqw` for a screen that must respond to its frame | SAYS IT |
