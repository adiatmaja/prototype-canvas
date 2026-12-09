# CLAUDE.md — prototype-canvas

> `AGENTS.md` is a symlink to this file. Edit `CLAUDE.md` only.

A reusable flow-canvas page for HTML prototypes. Plain HTML/CSS/JS: no framework, no build step,
no dependency, no network request (a board must open offline).

- **This repository holds the tool only.** No project's screens, names, data or screenshots are
  committed here; boards live in the project that owns them.
- **A board hands its data to the kit**; the kit holds nothing that belongs to one project.
- **Attribute names are the contract** (`data-proto-to`, `data-proto-states`, `data-proto-name`, …).
  Renaming one breaks every board that uses the kit: a rename is a versioned, announced change.
  The contract is written in `kit/README.md`, and `CHANGELOG.md` gets a line for every change to it.
- **The repository takes no dependency and no test runner.**
- UI owes no test. Evidence is the board, opened in a browser and looked at: `demo/index.html` must
  list no fault, and `demo/faults.html` must list every fault.
