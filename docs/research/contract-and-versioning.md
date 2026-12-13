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
- **Asking for an element to be removed or moved** (added 2026-12-10, for the two edits the owner
  can try on a screen): the words come from the two IETF patch standards. RFC 6902 names the
  operations `remove` and `move`, and defines a move as a remove followed by an add of the same
  value. RFC 5261 gives a place as `before` or `after` a located sibling node. Deviations: neither
  wrapper (JSON, XML) is used, because the review is plain text; a move stays among the element's
  own siblings; there is no `add`, because the canvas creates nothing. The DOM's own names for a
  place (`beforebegin`, `afterend`) were weighed and left: they read worse in a sentence.
- **The build spec** (added 2026-12-10, for the text that hands approved screens to the agent that
  builds the app): Markdown, the format AGENTS.md settled on for instructions to coding agents,
  with what each control does written as given, when, then, the form Gherkin defines and GitHub
  Spec Kit's specification template uses for acceptance scenarios. Deviations: no feature file and
  no Spec Kit folder layout; the text is copied, not written to disk, and it states only what the
  board's markup says.
- **An option chosen as the board opens** (added 2026-12-13): the author writes
  `data-proto-chosen` on the option, the same attribute the kit keeps afterwards. HTML does this
  for its own controls: `checked` and `selected` in the markup give the default, and the browser
  holds the current choice from then on. The ARIA states were weighed and left: `aria-checked` and
  `aria-selected` are defined only on the roles the standard lists (radio, option, tab and a few
  more), and an option on a screen may be any element. A tab is on that list, so a tab keeps
  `aria-selected="true"`.
- **A field's value per state** (added 2026-12-13): one attribute on the field,
  `data-proto-value='{"wrong": "1234"}'`, a JSON object from a state's name to the text the field
  holds in it. In a state it does not name, the field holds its own default, which HTML already
  defines (an input's `value`, a textarea's content, a select's `selected` option). A name-to-text
  map in one attribute is written as JSON by htmx (`hx-vals`) and Stimulus (an Object value).
  Weighed and left: one attribute per state (`data-proto-value-wrong`), because HTML lower-cases
  attribute names and a state's name may hold capitals; a list such as `wrong: 1234; ok: 5678`,
  as `style` has, because a value that holds the separator would need an escape rule of the kit's
  own, where JSON's is a standard.
- **A screen's state in a link** (added 2026-12-13): `#frame-id@state`, and
  `#play:frame-id@state`, the form `data-proto-to` already has. A fragment may hold `@` and `:`
  as written (RFC 3986), and a browser's URL parser leaves both alone, so the address reads as the
  attribute does.
- **Words of a row in a quote** (added 2026-12-13): an element's quote gets a space where the
  browser's own `innerText` would put a tab or a line break: between table cells, and at the edge
  of any box that is not inline. `innerText` itself is not used, because for an element that is not
  rendered it returns the text run together, and a frame may be hidden when its quote is read; the
  kit reads the computed `display` and does the same. Deviations: every such break becomes one
  space, since a quote is one line; a box that is hidden or an inline block is parted as well, and
  so is an element the kit shows per state or per tab, in every state, so the quote does not change
  with what is shown. A board's own styles can still change a box with a state, so a stored
  comment is confirmed by the quote's letters, not its spaces.
- **Thin**: the code-search counts are GitHub's approximate totals for one attribute name each, not
  a survey. No evidence was sought on how other kits ship their rules to a coding agent. For the
  build spec, state-chart formats (SCXML, diagram languages) were not looked up: the board is
  already the machine-readable flow. Whether an agent builds better from given, when, then lines
  than from prose was not measured. For a field's value per state, how other prototyping tools
  write it was not surveyed; the two libraries cited show the syntax in use, not the feature.

| URL | Fetched | HTTP | Quoted line(s) | Used for | Verdict |
|---|---|---|---|---|---|
| https://getbootstrap.com/docs/5.3/migration/ | 2026-12-09 | 200, 146.846 B | "Data attributes for all JavaScript plugins are now namespaced to help distinguish Bootstrap functionality from third parties and your own code. For example, we use data-bs-toggle instead of data-toggle." | Prefixing every attribute the kit reads | SAYS IT |
| GitHub code search (`api.github.com/search/code`), one quoted attribute per query | 2026-12-09 | 200 | total counts: `data-pc-section` 5.704 · `data-flow-state` 649 · `data-proto-state` 142 · `data-proto-to` 72 · `data-proto-frame` 17 · `data-proto-name` 11 | Choosing the prefix with the fewest existing uses | PARTLY (approximate counts; the uses of `data-proto-*` were not read) |
| https://semver.org/ | 2026-12-09 | 200, 31.102 B | "Software using Semantic Versioning MUST declare a public API." · "MAJOR version when you make incompatible API changes" · "Major version zero (0.y.z) is for initial development. Anything MAY change at any time." · "Version 1.0.0 defines the public API." | Version numbers for the kit and what counts as a breaking change | SAYS IT |
| https://git-scm.com/book/en/v2/Git-Tools-Submodules | 2026-12-09 | 200, 173.934 B | "You must run two commands from the main project: git submodule init to initialize your local configuration file, and git submodule update to fetch all the data from that project" | Why a submodule does not fit a board that must open after a plain clone | SAYS IT |
| https://www.w3.org/TR/annotation-model/ (Web Annotation Data Model, W3C Recommendation 23 February 2017) | 2026-12-10 | 200, 284.185 B | 4.2.2: "CSS Selectors allow for a wide variety of well supported ways to describe the path to an element in a web page, and thus cover many of the basic use cases for Web Annotation." · 4.2.4: "This Selector describes a range of text by copying it, and including some of the text immediately before (a prefix) and after (a suffix) it to distinguish between multiple copies of the same sequence of characters." · 4.2.9: "It may be easier, more reliable or more accurate to specify the segment of interest of a resource as a selection of a selection" | How a review line names one element: a CSS selector scoped to the frame, plus a quote of the element's text | SAYS IT |
| https://api.github.com/repos/fogelman/local-design-canvas/readme (README of Local Design Canvas) | 2026-12-10 | 200, 12.857 B | "Press **C** and click any element of a screen. Write your comment" · "Claude runs `canvas comments` and gets a few lines per thread: the file, the exact element and your message." | What the closest open tool hands its agent for a comment on one element | SAYS IT (not run; the README does not show the line's format) |
| https://www.rfc-editor.org/rfc/rfc6902.txt (JSON Patch, Proposed Standard, April 2013) | 2026-12-10 | 200, 26.405 B | 4.2: "The "remove" operation removes the value at the target location. The target location MUST exist for the operation to be successful." · 4.4: "The "move" operation removes the value at a specified location and adds it to the target location." · "This operation is functionally identical to a "remove" operation on the "from" location, followed immediately by an "add" operation at the target location with the value that was just removed." | The words `remove` and `move` in a review line, and that an element named in one must exist | SAYS IT |
| https://www.rfc-editor.org/rfc/rfc5261.txt (XML Patch Operations Framework, Proposed Standard, September 2008) | 2026-12-10 | 200, 78.036 B | 4.3: "With the value of "before", the added new node(s) MUST be the immediate preceding sibling node(s), and with "after", the immediate following sibling node(s) of the located target node." · 4.5: "The <remove> element represents a removal operation of, for example, an existing element or an attribute." | Giving the place of a moved element as before or after a sibling found by a selector | SAYS IT |
| https://dom.spec.whatwg.org/ (DOM Living Standard) | 2026-12-10 | 200, 2.721.349 B | "Element ? insertAdjacentElement ( DOMString where , Element element ); // legacy" · the place value "beforebegin" | The DOM's own names for a place, weighed and not used | SAYS IT (the method is marked legacy) |
| https://agents.md/ | 2026-12-10 | 200, 81.690 B | "A simple, open format for guiding coding agents, used by over 60k open-source projects." · "AGENTS.md is just standard Markdown. Use any headings you like; the agent simply parses the text you provide." | Markdown as the format of a text an agent is given to work from | SAYS IT (the count is the page's own) |
| https://raw.githubusercontent.com/github/spec-kit/main/templates/spec-template.md (GitHub Spec Kit, specification template) | 2026-12-10 | 200, 4.556 B | "## User Scenarios & Testing *(mandatory)*" · "1. **Given** [initial state], **When** [action], **Then** [expected outcome]" | Writing what a control does as given, when, then | SAYS IT |
| https://cucumber.io/docs/gherkin/reference/ | 2026-12-10 | 200, 86.203 B | "Given steps are used to describe the initial context of the system - the scene of the scenario." · "When steps are used to describe an event, or an action." · "Then steps are used to describe an expected outcome, or result." | What each of the three words means in a control's line | SAYS IT |
| https://html.spec.whatwg.org/multipage/input.html (HTML Living Standard) | 2026-12-13 | 200, 697.935 B | "The value content attribute gives the default value of the input element." · "The checked content attribute is a boolean attribute that gives the default checkedness of the input element." | The markup gives a control's default and the browser keeps the current value: the model for a chosen option and for a field outside the states it names | SAYS IT |
| https://html.spec.whatwg.org/multipage/form-elements.html (HTML Living Standard) | 2026-12-13 | 200, 458.846 B | "The selected attribute is a boolean attribute. It represents the default selectedness of the element." · "The reset algorithm for textarea elements is to set the user validity to false, the dirty value flag back to false, and the raw value to its child text content." | The default of a select's option and of a textarea | SAYS IT |
| https://w3c.github.io/aria/ (WAI-ARIA, Editor's Draft; https://www.w3.org/TR/wai-aria-1.2/ answered 403 to curl with a browser User-Agent and its Wayback copy 429) | 2026-12-13 | 200, 1.938.301 B | "Use of a given state or property is not defined when used on roles other than those listed." · aria-checked "Used in Roles: checkbox menuitemcheckbox menuitemradio option radio switch" · aria-selected "Used in Roles: gridcell option row tab" | Why an ARIA state is not the mark of a chosen option on any element, and why a tab keeps `aria-selected` | SAYS IT (the draft, not the Recommendation) |
| https://htmx.org/attributes/hx-vals/ | 2026-12-13 | 200, 12.335 B | "By default, the value of this attribute is a list of name-expression values in JSON (JavaScript Object Notation) format." · "The hx-vals attribute requires valid JSON syntax." | A name-to-value map in one attribute, written as JSON | SAYS IT |
| https://stimulus.hotwired.dev/reference/values | 2026-12-13 | 200, 28.049 B | the type table: "Object JSON.stringify(object) JSON.parse(value)" | The same, in a second library in wide use | SAYS IT |
| https://www.rfc-editor.org/rfc/rfc8259.txt (JSON, Internet Standard, December 2017) | 2026-12-13 | 200, 28.360 B | 7: "All Unicode characters may be placed within the quotation marks, except for the characters that MUST be escaped: quotation mark, reverse solidus, and the control characters (U+0000 through U+001F)." | Any text a field can hold can be written, by a rule that is a standard | SAYS IT |
| https://html.spec.whatwg.org/multipage/dom.html (HTML Living Standard) | 2026-12-13 | 200, 441.065 B | "All attribute names on HTML elements in HTML documents get ASCII-lowercased automatically" · "If element is not being rendered or if the user agent is a non-CSS user agent, then return element's descendant text content." · "If node's computed value of 'display' is 'table-cell', and node's CSS box is not the last 'table-cell' box of its enclosing 'table-row' box, then append a string containing a single U+0009 TAB code point to items." · "If node's used value of 'display' is block-level or 'table-caption', then append 1 (a required line break count) at the beginning and end of items." | Why a state's name cannot be part of an attribute's name; where a quote gets a space, and why `innerText` itself is not read | SAYS IT |
| https://www.rfc-editor.org/rfc/rfc3986.txt (URI Generic Syntax, Internet Standard, January 2005) | 2026-12-13 | 200, 141.811 B | 3.5: `fragment = *( pchar / "/" / "?" )` · 3.3: `pchar = unreserved / pct-encoded / sub-delims / ":" / "@"` | `@` and `:` may stand in a link's fragment as written | SAYS IT |
| https://url.spec.whatwg.org/ (URL Living Standard) | 2026-12-13 | 200, 749.589 B | "The fragment percent-encode set is a percent-encode set consisting of the C0 control percent-encode set and U+0020 SPACE, U+0022 […], U+003C […], U+003E […], and U+0060 […]." | A browser does not rewrite `@` or `:` in a fragment | SAYS IT |
