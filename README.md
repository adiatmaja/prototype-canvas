# prototype-canvas

> A flow canvas for HTML prototypes: real screens, arrows drawn from the buttons, a play mode per
> role, and a review that goes back to a coding agent as text.

![The demo board: two rows of screens joined by arrows, a list of screens on the left, and one screen's notes, controls and comment box on the right](docs/demo.png)

[Live demo](https://adiatmaja.github.io/prototype-canvas/demo/) ·
[A broken board, showing every fault](https://adiatmaja.github.io/prototype-canvas/demo/faults.html) ·
[Attribute reference](kit/README.md) · [Changelog](CHANGELOG.md)

| | |
|---|---|
| **Cost** | Free. No account, seat, credit or call quota |
| **Stack** | Plain HTML, CSS and JavaScript. No framework, build step, dependency or network request |
| **A board** | One HTML page, opened from a file. Without the script it still reads as a plain document |

## What it does

| Part | What you get |
|---|---|
| Canvas | Every screen is real HTML in a frame on a pan-and-zoom canvas, in a light and a dark theme |
| Arrows | Drawn from each button's `data-proto-to`, so the map and the click cannot disagree |
| Play | One role's path, walked screen by screen |
| Check | The board lists its own faults each time it opens |
| Review | A comment or an approval per screen, or a comment on one element, copied as text |
| Build spec | The approved screens as Markdown, for the agent that builds the real app |

## Workflow

A coding agent writes the board, you review it, and the review goes back to the agent as text.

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

| Hand-off | In the browser | From a script |
|---|---|---|
| Check | The badge in the top bar counts the faults and lists each one | `window.protoCanvas.check()` |
| Review | Select a screen, comment or approve, then press "Copy review" and paste it to the agent | `window.protoCanvas.review()` |
| Build spec | Once screens are approved, press "Copy build spec" in the panel shown when no screen is selected | `window.protoCanvas.spec()` |

A new text, a removed element or a moved one shows on the screen at once. The file stays as it is
until the agent applies the review.

## Quick start

1. Copy the [`kit/`](kit/) folder, at a release tag, into the project.
2. Copy [`kit/starter.html`](kit/starter.html) to where the board will live and correct the two
   paths at its top.
3. Point the agent at [`kit/README.md`](kit/README.md). It holds every attribute, a worked example
   and the rules, so an agent that has only that folder can write a board.

To update, replace the folder with a newer tag and read [`CHANGELOG.md`](CHANGELOG.md).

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

## Project structure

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

The five closest open tools. None was run: each row is read from the tool's own README on
2026-12-09, and the full notes are in [`docs/research/similar-tools.md`](docs/research/similar-tools.md).

| Tool | What it does | Runs on | Here instead |
|---|---|---|---|
| [Flowstage](https://github.com/AlejandroCaimares/flowstage) | The closest: arrows, a play mode and comments over a running app in iframes; the flow is in `flowstage.json` | Node 22+ | Plain HTML screens in one page; the arrows come from the buttons. Flowstage shows a real running app; this does not |
| [Flow Review](https://github.com/mgalpert/flow-review) | A standalone HTML review board with feedback export, built from a JSON model that holds the wires | Python 3.10+ | Nothing is built; the wires are attributes of the buttons |
| [Wireflow Review](https://github.com/JeongK7998/wireflow-review) | Numbered arrows between simple mock screens, generated from a `*.flow.json` | Node 18+ | The screens are your own markup and styles |
| [Local Design Canvas](https://github.com/fogelman/local-design-canvas) | Every HTML file in a folder becomes a live screen, with comments pinned to elements; its README describes no arrows | Node 20+, a server | Opens from a plain file and draws the flow |
| [Easel](https://github.com/nemodleo/easel) | HTML screens as boards, with agent tools | Node 20+, a server | No server and no tools to call: the agent edits one file |

## Limits

| Limit | What it means |
|---|---|
| One document | All screens share one page, so two screens that need different stylesheets can clash. Size a screen with container units (`cqw`, `cqh`, `@container`), never `vh`, `vw` or `@media`. [Why](docs/research/frame-isolation.md) |
| Browsers | Reviewed in Chromium, WebKit and Firefox, the engines of Chrome, Edge, Safari and Firefox, on a desktop. Phones and tablets have not been tried |
| The review | It lives in the browser until it is copied |
| The file | The canvas never changes it. Every change to the board is made by the agent, in the file |

## Licence

[MIT](LICENSE).
