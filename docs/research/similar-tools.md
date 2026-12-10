# Similar tools: who already built a flow canvas for HTML prototypes

Fetched 2026-12-09, for the owner's question "search on the internet if there are any other project
that already made one like this".

- **Answer**: yes. At least a dozen open tools put app screens on a pan-and-zoom canvas for review
  with a coding agent; most appeared in 2026. The closest, Flowstage, has a canvas with arrows from
  the tapped element, a play mode, device bodies and comments.
- **What none of them does** (as far as their documentation says): keep every screen as live HTML in
  ONE page that opens with no server and no Node, and draw each arrow from the destination attribute
  on the button itself. The others load screens in iframes or as pictures, need a Node or Python
  step, and keep the wires in a separate manifest (`flowstage.json`, a model JSON, `flow.json`,
  `flow.yaml`) or draw them by hand.
- **What most of them do, and this kit does too since 0.3.0**: comments pinned on an element of a
  screen and handed back to the agent as text (Flowstage, Flow Review, Local Design Canvas, Easel,
  Wireflow Review, dsh-design). On 2026-12-09, when this was fetched, the kit took one comment per
  screen only.
- **Deciding test**: does the board open from a plain file with nothing installed, with screens that
  are real HTML in the project's own look, and can an arrow never disagree with what the button
  does? Only a single-document kit with arrows derived from the buttons passes all three.
- **What would change the pick**: wanting to edit on the canvas, review with other people at once,
  or show a real running app rather than drawn screens. Then Flowstage is the first tool to trial.
- **Weak point of the single-document approach**: all frames share one page, so two screens that
  need different stylesheets can clash; iframes, which the others use, isolate them. Weighed in
  `frame-isolation.md`.
- **Thin**: nothing was run; every verdict is read from a README. Claude Design and Google Stitch
  (hosted products) and Paper were seen only in search results and were not fetched. `erclx/frameboard`
  and `aleqsio/screenmap` were read by their one-line description only. The search covered GitHub
  and the open web in English; package registries and non-English forums were not searched.

How it was searched: GitHub repository search by keyword and by name (`gh search repos`), and six web
searches on "HTML prototype screens on a canvas with flow arrows", "design canvas for coding agents",
"user flow generated from prototype links" and close variants. Each candidate's README was then read
from `api.github.com/repos/<owner>/<repo>/readme`.

| URL | Fetched | HTTP | Quoted line(s) | Used for | Verdict |
|---|---|---|---|---|---|
| https://github.com/AlejandroCaimares/flowstage (README, repository facts) | 2026-12-09 | 200, 21.099 B | MIT, 3 stars, created 2026-12-02 · "**Canvas**: every state of the app as a frozen live screen on a pan/zoom board, with notes under each and arrows from the exact element you tap, like a Figma board." · "**Flow**: press play and watch a finger drive the real app step by step" · "Flowstage loads it in iframes and talks to it through a small bridge script. All of it is described in one file, `flowstage.json`." · "Every state reachable from a URL." · "Needs Node ≥ 22, nothing else" · "`flowstage export` writes a shared copy as plain files for any static host" | Closest tool: canvas, arrows, play, comments; how it runs | SAYS IT (not run) |
| https://github.com/mgalpert/flow-review (README, `references/model.md`) | 2026-12-09 | 200, 15.329 B and 4.415 B | MIT, 40 stars, created 2026-10-20 · "The agent creates one standalone HTML file. Open it in a browser, move things around, and review it together. No account, backend, or canvas subscription required." · "Wired flows: Follow sequences, optional branches, recovery, and returns" · "Feedback export: Copy JSON to your clipboard, or download JSON or readable Markdown" · "Python 3.10+ to build a board" · "Native buttons are visual mockups, not product actions." · "`edges` conta…" (wires are entries of the board JSON) | Standalone-file review board; wires and screens come from a JSON model built by a script | SAYS IT (not run) |
| https://github.com/JeongK7998/wireflow-review (README, `release/APPLY.md`, file tree) | 2026-12-09 | 200, 2.650 B and 6.193 B | no licence, 33 stars, created 2026-11-21 · "It turns your notes or existing screens into a clickable wireflow of simple mock screens connected by arrows." · "The numbered arrows show which button leads to the next screen." · "create an editable `*.flow.json` and a standalone HTML file" · "Generating HTML and running the basic checks requires Node.js 18 or later." | Low-fidelity wireflow from a flow JSON; arrows numbered per path | SAYS IT (not run) |
| https://github.com/fogelman/local-design-canvas (README) | 2026-12-09 | 200, 8.710 B | MIT, 1 star, created 2026-11-02 · "Every HTML file in a folder becomes a live screen on a pan-and-zoom canvas. You pin comments on any element, tick **Send to Claude**" · "Screens are plain HTML in your repo. No account, no cloud, no build step, no dependencies." · "You need Node 20 or newer." · "P: Present full screen. ← → steps through screens and follows links between them" | HTML screens plus comments for the agent; a server serves the canvas; no arrows described | SAYS IT (not run) |
| https://github.com/nemodleo/easel (README, repository facts) | 2026-12-09 | 200 | MIT, 8 stars, created 2026-10-10 · "**HTML is the source of truth.** Each `screens/*.html` file is one board." · `npx easel-canvas@latest`, Node ≥ 20 | HTML boards on a canvas with agent tools; runs from a Node server | SAYS IT (not run) |
| https://github.com/MakingCG/flowcanvas (README) | 2026-12-09 | 200, 5.963 B | MIT, 2 stars, created 2026-11-30 · "the main flow left to right, branches below the screen they start from, arrows saying what the user tapped" · "It knows nothing about your app: it shows PNG screenshots and a map written in `flow.yaml`." · "You need Node.js 20.19+ or 22.12+." | Journey review on a canvas from screenshots and a YAML map | SAYS IT (not run) |
| https://github.com/lin96008-maxlin/prototype-canvas (README, Chinese) | 2026-12-09 | 200, 18.596 B | MIT, 5 stars, created 2026-09-17 · description: generates a navigable canvas from an existing single-HTML prototype, with a mind map and page snapshots; double-click opens the page · requires Node.js 18+ and Chrome or Edge; Playwright drives the browser; the prototype replays in a sandboxed iframe | Same name; a map generated from an existing prototype | SAYS IT (not run) |
| https://github.com/Coding-jpg/prototype-canvas (README) | 2026-12-09 | 200, 2.475 B | no licence, 0 stars, created 2026-08-07 · "A static infinite canvas for arranging interactive HTML prototypes, annotations, text, and arrows." · "The component must be a complete native HTML document." · `node scripts/generate-components.mjs`, `python3 -m http.server 8765` | Same name; a board for arranging separate HTML components, arrows placed as annotations | SAYS IT (not run) |
| https://github.com/basta/frameground (README) | 2026-12-09 | 200, 7.872 B | MIT, 36 stars, created 2026-04-20 · "Each frame is a self-contained HTML file" · "Built on React, `@xyflow/react`, and Vite." · "The canvas renders them via iframes." | HTML frames on a React canvas with a dev server | SAYS IT (not run) |
| https://github.com/AntidrawHQ/antidraw (README) | 2026-12-09 | 200, 7.668 B | MIT, 45 stars, created 2025-12-18 · "every frame is real React code" · "**Real flows you can click through.** Screens that link up" · "Early alpha. macOS only." · "launches the Electron shell" | Desktop design canvas for React components | SAYS IT (not run) |
| https://github.com/xbyzzZ/dsh_design (README) | 2026-12-09 | 200, 4.241 B | MIT, 0 stars · "Clickable HTML prototypes inside DeepSeek Harness." · "`design_comments`: Read canvas pins" · Node.js 22+ | Prototype canvas tied to one agent harness | SAYS IT (not run) |
| https://github.com/nexu-io/open-design (README) | 2026-12-09 | 200, 56.010 B | Apache-2.0, 111.629 stars, created 2026-04-28 · "The 1st Collaborative AI Design Agent Workspace. Local-first and open source." · "Single-page HTML artifacts that read your `DESIGN.md` and render in a sandboxed iframe." · "Mobile app prototype: a three-screen gamified flow" · Node `~24`, pnpm | The large open design workspace: it produces prototypes; its README describes no flow canvas with arrows | PARTLY (silence on a flow canvas is the finding) |
| https://github.com/superdesigndev/superdesign (README) | 2026-12-09 | 200, 4.332 B | 7.675 stars · "This repo is the original open-source Superdesign IDE extension (2025). It's kept here for history and is **no longer actively maintained**." · "The Superdesign product is now a web app" | Earlier open design agent; moved to a hosted product | SAYS IT |
| GitHub repository search (`gh search repos`), keyword and name queries | 2026-12-09 | 200 | `erclx/frameboard`, 2 stars: "Local design board that coding agents draw on as plain HTML files" · `aleqsio/screenmap`, 253 stars: "Visual navigation maps for Expo/React Native apps: agent-explored scre…" · `vanila-io/wireflow`, 4.186 stars: "user flow chart real-time collaborative tool" | Further neighbours, by description only | PARTLY (descriptions, READMEs not read) |
