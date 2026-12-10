# The contract: attribute prefix, versioning, how a project takes the kit

Fetched 2026-12-09, while re-checking the design before it was written.

- **Attribute prefix**: every attribute the kit reads starts with `data-proto-`. A bare name such as
  `data-state` or `data-to` shares a namespace with whatever a screen's own markup already uses;
  Bootstrap renamed all of its attributes for that reason.
- **Which prefix**: `data-proto-`. `data-pc-` belongs to a component library in wide use;
  `data-flow-` is common in application code. `data-proto-` had the fewest public uses of the three
  and does not depend on the repository's name.
- **Versioning**: Semantic Versioning 2.0.0, with the attribute contract declared as the public API.
  Tags start at `0.1.0`; `1.0.0` is cut once a real project's board has been moved to the kit and
  the contract held.
- **How a project takes the kit**: it copies the kit folder at a tag. A git submodule is rejected:
  a plain clone leaves the folder empty until two more commands are run, and a board must open the
  moment the project is cloned. A link to a hosted copy is rejected for real boards because a board
  must open offline.
- **Naming one element in a review** (added 2026-12-10, for comments on a single element): a
  line carries a CSS selector for the element and a quote of its text, the two selector kinds the
  W3C Web Annotation Data Model defines for exactly this (a path to the element, and the text
  copied out to tell copies apart). The selector starts at the frame's id, which is the standard's
  "selection of a selection". Deviation: the standard's JSON-LD wrapper is not used, because the
  review is plain text that the owner pastes to an agent. The closest open tool, Local Design
  Canvas, also hands its agent "the file, the exact element and your message".
- **Thin**: the code-search counts are GitHub's approximate totals for one attribute name each, not
  a survey. No evidence was sought on how other kits ship their rules to a coding agent.

| URL | Fetched | HTTP | Quoted line(s) | Used for | Verdict |
|---|---|---|---|---|---|
| https://getbootstrap.com/docs/5.3/migration/ | 2026-12-09 | 200, 146.846 B | "Data attributes for all JavaScript plugins are now namespaced to help distinguish Bootstrap functionality from third parties and your own code. For example, we use data-bs-toggle instead of data-toggle." | Prefixing every attribute the kit reads | SAYS IT |
| GitHub code search (`api.github.com/search/code`), one quoted attribute per query | 2026-12-09 | 200 | total counts: `data-pc-section` 5.704 · `data-flow-state` 649 · `data-proto-state` 142 · `data-proto-to` 72 · `data-proto-frame` 17 · `data-proto-name` 11 | Choosing the prefix with the fewest existing uses | PARTLY (approximate counts; the uses of `data-proto-*` were not read) |
| https://semver.org/ | 2026-12-09 | 200, 31.102 B | "Software using Semantic Versioning MUST declare a public API." · "MAJOR version when you make incompatible API changes" · "Major version zero (0.y.z) is for initial development. Anything MAY change at any time." · "Version 1.0.0 defines the public API." | Version numbers for the kit and what counts as a breaking change | SAYS IT |
| https://git-scm.com/book/en/v2/Git-Tools-Submodules | 2026-12-09 | 200, 173.934 B | "You must run two commands from the main project: git submodule init to initialize your local configuration file, and git submodule update to fetch all the data from that project" | Why a submodule does not fit a board that must open after a plain clone | SAYS IT |
| https://www.w3.org/TR/annotation-model/ (Web Annotation Data Model, W3C Recommendation 23 February 2017) | 2026-12-10 | 200, 284.185 B | 4.2.2: "CSS Selectors allow for a wide variety of well supported ways to describe the path to an element in a web page, and thus cover many of the basic use cases for Web Annotation." · 4.2.4: "This Selector describes a range of text by copying it, and including some of the text immediately before (a prefix) and after (a suffix) it to distinguish between multiple copies of the same sequence of characters." · 4.2.9: "It may be easier, more reliable or more accurate to specify the segment of interest of a resource as a selection of a selection" | How a review line names one element: a CSS selector scoped to the frame, plus a quote of the element's text | SAYS IT |
| https://api.github.com/repos/fogelman/local-design-canvas/readme (README of Local Design Canvas) | 2026-12-10 | 200, 12.857 B | "Press **C** and click any element of a screen. Write your comment" · "Claude runs `canvas comments` and gets a few lines per thread: the file, the exact element and your message." | What the closest open tool hands its agent for a comment on one element | SAYS IT (not run; the README does not show the line's format) |
