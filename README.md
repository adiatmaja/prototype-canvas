# prototype-canvas

Prototype an app before it is built. Every screen is real HTML inside a frame on a pan-and-zoom
canvas, the arrows between frames are drawn from the buttons themselves, and a play mode walks one
role's path screen by screen. A coding agent writes the board, you review it, and the review goes
back to the agent as text. The file the agent writes is the file you open: a board is one HTML page,
each button names its destination, and the canvas draws the map, plays it and reports its own
mistakes. Nothing is installed and nothing is generated.

It is free and nothing is metered: no account, seat, credit or call quota, so the agent can rewrite
a board as many times as the work needs.

![The demo board: two rows of screens joined by arrows, a list of screens on the left, and one screen's notes, controls and comment box on the right](docs/demo.png)

Plain HTML, CSS and JavaScript. No framework, no build step, no dependency, no network request.

## Try it

Open the [live demo](https://adiatmaja.github.io/prototype-canvas/demo/), or open
[`demo/index.html`](demo/index.html) from a file in a browser. It is a board for an invented
neighbourhood tool library: a member on the phone, desk staff on the desktop. Click a frame to read
its notes, press Play to walk a path, and use "Copy review" to see what the agent would receive.
The canvas has a light and a dark theme and follows the system's on a first visit.
[`demo/faults.html`](demo/faults.html) is a deliberately broken board that shows the built-in check
listing every kind of mistake.

## What a board looks like

```html
<link rel="stylesheet" href="kit/canvas.css">
<script src="kit/canvas.js" defer></script>

<nav data-proto-paths>
  <a href="#m-signin" title="Borrows a drill from the phone">Member</a>
</nav>

<div data-proto-section="Member: phone">
  <section id="m-signin" data-proto-frame="phone" data-proto-name="Sign in"
           data-proto-status="approved" data-proto-states="empty wrong">
    <p data-proto-when="wrong">That number is not on our list.</p>
    <button data-proto-to="m-browse @wrong" data-proto-action="Checks the card number">Sign in</button>
  </section>
  <!-- more frames -->
</div>
```

The button's `data-proto-to` is both what a click does and where the arrow goes, so the two cannot
disagree. Without the script the page still reads as a plain document, with the frames one after
another.

## Take it into a project

1. Copy the [`kit/`](kit/) folder, at a release tag, into the project.
2. Copy [`kit/starter.html`](kit/starter.html) to where the board will live and correct the two
   paths at its top.
3. Read [`kit/README.md`](kit/README.md): it holds every attribute, a worked example and the rules.

To update, replace the folder with a newer tag and read [`CHANGELOG.md`](CHANGELOG.md).

## Working with a coding agent

Point the agent at `kit/README.md`; the rules travel with the kit, so an agent that has only that
folder can write a board.

```text
  ┌───────────────────┐     ┌───────────────────┐     ┌───────────────────┐
  │  The agent writes │     │  You open it      │     │  You review it    │
  │  the board        │────▶│  in a browser     │────▶│  and press        │
  │  (one HTML page)  │     │  (map, play,      │     │  "Copy review"    │
  │                   │     │   check)          │     │                   │
  └───────────────────┘     └───────────────────┘     └─────────┬─────────┘
            ▲                                                   │
            │                                          the review, as text
            │                                                   │
            │               ┌───────────────────┐               │
            │               │  The agent        │               │
            └───────────────│  applies it to    │◀──────────────┘
                            │  the same file    │
                            └───────────────────┘
```

- **The check.** Each time a board opens it checks itself. The badge in the top bar shows the count
  and lists each fault. `window.protoCanvas.check()` returns the same list, so an agent that opens
  the board in a browser can read it without looking at the screen.
- **The review.** Select a screen, type a comment or approve it, or comment on one element of it,
  then press "Copy review". The text names each screen as approved or as needing a change, with a
  line per element under it; paste it to the agent, which applies it. A new text, a removed
  element or an element moved among its siblings shows on the screen at once, so you see the
  result; the file stays as it is until the agent applies the review.
- **The build spec.** Once screens are approved, press "Copy build spec" in the panel shown when no
  screen is selected, and paste it to the agent that builds the real app. It is Markdown: what to
  build, what is already built and what is not agreed yet, and how the screens connect. The
  board's file stays the reference for layout, wording and look. `window.protoCanvas.spec()`
  returns the same text.

## What is in the repository

```text
kit/              the tool: copy this folder into a project
  canvas.js       the canvas, the check, the review and the build spec
  canvas.css      its look, in a light and a dark theme
  README.md       every attribute and rule, written for the agent
  starter.html    an empty board to start from
demo/             an invented tool library, and a broken board that shows every fault
docs/             the design, the plan and the research behind the decisions
CHANGELOG.md      every change to the contract, by version
```

## Similar tools

Several open tools put screens on a canvas for review with a coding agent; most appeared in 2026.
This table lists the five closest. None of them was run: each line is read from the tool's own
README on 2026-12-09, and the full notes are in [`docs/research/similar-tools.md`](docs/research/similar-tools.md).

| Tool | How this one differs |
|---|---|
| [Flowstage](https://github.com/AlejandroCaimares/flowstage) | The closest: a canvas with arrows, a play mode and comments. It loads the app in iframes and describes the flow in `flowstage.json`, on Node 22 or later. Here the screens are plain HTML in one page and the arrows come from the buttons. Flowstage shows a real running app; this does not |
| [Flow Review](https://github.com/mgalpert/flow-review) | A standalone HTML review board with feedback export. A Python script builds it from a JSON model that holds the wires. Here nothing is built and the wires are attributes of the buttons |
| [Wireflow Review](https://github.com/JeongK7998/wireflow-review) | Numbered arrows between simple mock screens, generated by Node from a `*.flow.json`. Here the screens are your own markup and styles, not generated mocks |
| [Local Design Canvas](https://github.com/fogelman/local-design-canvas) | Every HTML file in a folder becomes a live screen, with comments pinned to elements; a Node server runs it, and its README describes no arrows. Here the board opens from a plain file and draws the flow |
| [Easel](https://github.com/nemodleo/easel) | HTML screens as boards, with agent tools, served by Node. Here there is no server and no tools to call: the agent edits one file |

## Limits

- **One document.** All screens share one page, so two screens that need different stylesheets can
  clash. Size a screen with container units (`cqw`, `cqh`, `@container`), never `vh`, `vw` or
  `@media`. The reasoning is in [`docs/research/frame-isolation.md`](docs/research/frame-isolation.md).
- **Reviewed in Chromium, WebKit and Firefox**, the engines of Chrome, Edge, Safari and Firefox,
  on a desktop. Phones and tablets have not been tried.
- **The review lives in the browser** until it is copied.
- **The canvas never changes the file.** A new text, a removed element or a moved one is only
  shown in place; every change to the board is made by the agent, in the file.

## Licence

[MIT](LICENSE).
