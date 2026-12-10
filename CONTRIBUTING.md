# Contributing

Issues and pull requests are welcome. The project is small on purpose, so a change is easier to
accept when it keeps these rules.

## The rules of the repository

- **Plain HTML, CSS and JavaScript.** No framework, build step, dependency, test runner or network
  request: a board must open offline, from a file.
- **The tool only.** No screen, name, data or screenshot of a real project. The demo is an invented
  tool library and stays invented.
- **The attribute names are the contract.** Every board that uses the kit depends on
  `data-proto-*`, on `window.protoCanvas` and on the text of a copied review. A change to any of
  them is versioned ([Semantic Versioning](https://semver.org/)) and gets a line in
  [`CHANGELOG.md`](CHANGELOG.md); the contract itself is written in [`kit/README.md`](kit/README.md).

## Checking a change

There is nothing to install. Open the boards in a browser and look:

1. [`demo/index.html`](demo/index.html) must list no fault ("No faults" in the top bar), in the
   light and the dark theme.
2. [`demo/faults.html`](demo/faults.html) must still list every fault: it is the deliberately broken
   board that shows each message the check can give.
3. Walk both play paths of the demo, and use what you changed: select a screen, comment on it,
   copy the review.

A change to how the canvas looks is judged by looking at it, at a laptop size (1366 × 768) and a
large one (2560 × 1440). Say in the pull request what you opened and what you saw.

## Commits

[Conventional Commits](https://www.conventionalcommits.org/): `feat:`, `fix:`, `docs:`,
`refactor:`, `chore:`. One change per commit, the subject in the imperative and at most 72
characters, the reason in the body.
