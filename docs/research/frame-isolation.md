# Frame isolation: one document, iframes or shadow roots

Fetched and probed 2026-12-09, for the owner's question "is it better to use iframe?".

- **Answer**: no, not for this tool. Screens stay live HTML in ONE document. An iframe that loads
  its own file cannot be read by a board opened from a file, so the arrow could no longer be drawn
  from the button. That is consistent with the iframe tools running a server and a bridge script,
  though none of their READMEs gives it as the reason. An iframe the kit builds from `srcdoc` does
  work from a file; it costs the pan and zoom over the frame and a conversion of every position.
- **Why plain frames rank above a shadow root**: the kit acts inside the frame (it shows and hides
  parts by state, marks the chosen option, switches tabs) and one app's screens are meant to share
  one stylesheet. A shadow root would need that stylesheet linked in every frame and the kit's own
  frame rules injected into each root.
- **Real cost of one document**: the kit's class names and the board's styles share one namespace
  with every screen (the probe's leak ran from the board into the screen). The kit's hooks inside a
  frame must be attributes or carry a prefix, never bare words such as `back` or `option`.
- **What iframes do better**: each screen gets its own viewport and its own stylesheet. Media
  queries, `vh` units and fixed overlays behave as in the real app, and two screens cannot clash.
- **Ranked options**: (1) one document, plain frames, the default; (2) `@scope` in the board's own
  stylesheet when two groups of screens need different rules, no change to the kit; (3) a shadow
  root on one frame, later and only when a real board needs it; (4) an iframe built from `srcdoc`,
  later and only for a screen that must have its own viewport; (5) an iframe per file: rejected.
- **Deciding test**: opened from a plain file, can the board read a button inside the frame, place
  an arrow on it, and still pan and zoom when the pointer is over the frame?
- **What would change the pick**: wanting the board to show the real running app instead of screens
  written for the board. That needs a server either way, and is what Flowstage already does.
- **Also found**: pages opened from a file share one `localStorage` in Chromium, so anything the
  board keeps in the browser must carry the board's own path in its key.
- **Thin**: the probe ran in Chromium only (147.0.7727.15, headless, driven by Playwright 1.59.1).
  Firefox and Safari were not run. Speed with many iframes was not measured. Whether
  `contain: layout` keeps a fixed overlay inside its frame was not probed.

## The probe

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

## Sources

| URL | Fetched | HTTP | Quoted line(s) | Used for | Verdict |
|---|---|---|---|---|---|
| https://textslashplain.com/2019/10/09/navigating-to-file-urls/ (Eric Lawrence, browser engineer) | 2026-12-09 | 200, 129.961 B | "modern browsers treat file origins as unique, blocking simple read of other files via fetch(), DOM interactions between frames containing different local files" · "The Same Origin Policy for file URLs is poorly defined and inconsistent across browsers" · "any HTML file loaded from an file:/// can read or overwrite the localStorage data from any other file:///-loaded page" | Why a board opened from a file cannot read an iframe that loads another file; shared `localStorage` | SAYS IT (2019 page; the frame rule matches the probe, the `localStorage` line was not re-probed) |
| https://html.spec.whatwg.org/multipage/browsers.html | 2026-12-09 | 200, 208.938 B | "If responseURL is about:srcdoc: Assert: parentPolicyContainer is not null. Return a clone of parentPolicyContainer." | Whether a `srcdoc` frame belongs to its parent | PARTLY (this page gives the policy rule; that the parent can read the frame comes from the probe) |
| https://web-platform-dx.github.io/web-features-explorer/features/declarative-shadow-dom/ | 2026-12-09 | 200, 51.088 B | "Widely Available (since 2026-08-20)" · Chrome 111, Firefox 123, Safari 16.4 | Shadow root written in HTML, no script | SAYS IT |
| https://web-platform-dx.github.io/web-features-explorer/features/scope/ | 2026-12-09 | 200, 46.905 B | "Newly Available (since 2026-03-24)" · "Expected to be Widely Available on 2028-09-24" · Firefox 146 | `@scope` to keep one group's rules off another | SAYS IT |
| https://web-platform-dx.github.io/web-features-explorer/features/container-queries/ | 2026-12-09 | 200, 50.443 B | "Widely Available (since 2025-08-14)" | A screen that must respond to its frame's width rather than the window's | SAYS IT |
