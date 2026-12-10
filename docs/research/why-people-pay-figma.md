# Why people pay Figma, and what of it the kit can take

Fetched 2026-12-10, for the owner's request "check the depth editing on figma like how customizable
does a design can do. the question is why does people willingly pay figma for? for what feature? then
check if it can be implemented for this project". It builds on `famous-apps.md` (the comparison with
the famous apps) and does not repeat its Figma rows.

- **Answer**: people do not pay Figma for the depth of its editing. Almost all of that depth is on
  the free plan. They pay for the team around the design: a team's files past the free limits, one
  shared library of building blocks, the handoff to developers, company control (sign-on,
  ownership, branches), and since 2026 the allowance for AI and for coding agents.
- **How deep the editing goes** (from Figma's own plan table, each feature with the plan that
  unlocks it). Free on Starter: the editor (layers, grids, vectors, shapes, text, constraints), auto
  layout (frames that resize with their content, in vertical, horizontal and grid flows),
  components with five kinds of property (boolean, instance swap, text, slot, variant; slots are on
  all plans), styles, variables, advanced drawing, effects, interactive prototypes with Smart Animate
  and overlays, comments, live multi-user editing, unlimited viewers who can inspect and copy CSS,
  30 days of version history, community plugins. From Professional: unlimited files, team
  libraries, variable modes ("10 modes"; a mode is one set of values, such as a dark theme),
  prototypes with variables, conditions, expressions and multiple actions, Dev Mode (annotations,
  measurements, code snippets, ready-for-dev status, compare changes), private folders, full
  version history. From Organization: branching and merging, libraries across teams, library
  analytics, "Check designs", single sign-on, link access controls, central administration,
  private plugins. Only on Enterprise: unlimited modes for several brands, workspaces, guest
  controls, the REST API for variables.
- **The free plan's exact limits**: one folder holding 3 Figma Design or Sites files, 3 FigJam files
  and 3 Slides files; three pages per file; unlimited drafts, but a draft can be shared with view
  access only; no team libraries; no Dev Mode; 30 days of version history; 20 MCP tool calls a
  month; 150 AI credits a day up to 500 a month.
- **The reasons that carry the payment, ranked** (the gate decides: a feature that is free cannot
  be what is paid for):
  1. A team's work past the free limits. Live editing together is itself free; what is paid is
     more than three team files, more than three pages, and letting someone else edit a draft.
     Figma says: Professional is for those who "need unlimited files and projects for a single
     team", and adoption comes from "the product virality inherent to Figma's collaborative and
     browser-based platform"; two-thirds of monthly users are not designers. Independent:
     real-time collaboration is the second most named theme on G2 (116 mentions) and a top theme
     on Capterra and TrustRadius.
  2. One shared library of building blocks (a design system). The gate climbs with it: team
     libraries at Professional, across teams at Organization, several brands at Enterprise. Figma
     says: "teams are motivated to invest deeply in design systems". Independent: reviewers name
     components and libraries; 40.2 percent of surveyed designers will invest in design systems
     next year, the only item in the top three that is not AI; a survey of 300 software executives
     reports teams staying for "real-time collaboration, component libraries, and plugin ecosystem".
  3. The handoff to developers (Dev Mode and the cheaper Dev seat). Basic inspecting and copying
     CSS are free for viewers; the paid part is annotations, statuses, compare changes and the
     link from components to code. Independent: G2 names "developer handoff" among the reasons
     teams switch from desktop tools.
  4. Company control: single sign-on, central ownership of files, branches, activity logs. The
     largest price step: a Full seat goes from $16 (Professional) to $55 (Organization) and $90
     (Enterprise). No reviewer names it; the buyer here is the company. Figma reports 1,717
     customers above $100,000 a year, which is consistent with these plans but is not broken down
     by plan.
  5. AI credits and agent access, the newest reason. Figma says, for the third quarter of 2026:
     over 80 percent of customers above $10,000 a year consume AI credits each week, and the MCP
     server is its fastest-growing product. No independent source on paying for it was found; the
     designer survey shows the demand (64.0 percent name AI-assisted coding as their top
     investment).
- **Plausible reasons that are present but do not carry the payment**:
  - Ease of use: the most named theme on G2 (181 mentions). It is free, so it explains choosing
    Figma, not paying.
  - Everything in one tool: reviewers value design, prototype and feedback in one place; Figma
    reported 76 percent of customers on two or more products. The products come bundled in a seat.
  - It is the standard: 82.6 percent of surveyed designers use it weekly; Figma states that 95
    percent of the Fortune 500 used it. A reason to be on Figma, not a feature.
  - Prototypes with conditions and variables: gated at Professional, but no source names them as a
    reason.
  - Deep vector and layout editing, plugins, the community library, sharing by link, free
    viewers: all free. They bring people in; they do not bill them.
- **Can the kit do it** (one verdict per reason; sizes are rough guesses, in lines of script):
  - Files and pages without a limit: ALREADY. A board is a file in the project; nothing counts.
  - Live editing by several people: NO. It needs a server, and here the agent is the editor.
  - Several reviewers: FITS IN A DIFFERENT FORM. Each reviewer copies a review as text; a name on
    the review's first line is the whole feature (about 20 lines, plus a line in the review format
    the kit documents for the agent). Not worth building before a second reviewer exists.
  - Shared building blocks, themes: ALREADY, in code. The screens use the project's own stylesheet;
    a token is a CSS custom property; the kit writes the theme on the page for the stylesheet to
    read. A component panel on the canvas would be a design tool: NO.
  - "Check designs" (find what strays from the system): FITS, as one more warning of the built-in
    check, for example a colour or font size written inline on an element instead of in the
    stylesheet (about 30 lines; a hotspot's position is inline by contract and must be exempt).
  - Developer handoff: ALREADY. The screen is the code, so nothing is inspected or translated; the
    status (design, approved, built) is on the frame; "changed since approval" is being built.
    A build brief copied as text FITS (about 60 lines), but the board file already is that brief.
  - Sign-on, ownership, access: ALREADY, by the repository that holds the board. Building it: NO.
  - Branches, version history, compare changes: ALREADY, by git, because a board is a text file.
  - AI and agent access without a meter: ALREADY. It is the reason the kit exists.
  - Prototypes with conditions: ALREADY in part (states, choices that pick the destination, a
    button that waits for input). Variables and expressions: NO; the build writes the real logic.
  - Ease of use: ALREADY, differently. The owner operates no editor; the agent writes.
  - Everything in one tool, being the standard: NO. Neither is a feature that can be built.
  - A comment pinned to one element: FITS (about 120 lines). Click an element, type; a marker is
    drawn over the frame, outside its markup, and the review names the element by its label. It adds a rule to the documented review format and a changelog line.
  - Editing on the canvas: FITS IN A DIFFERENT FORM, for words only, as an addition to the pinned
    comment (about 40 lines more). The new wording is typed in the side panel beside the old one
    and written into the review text ("Sign in" becomes "Log in"). The frame's own markup is not
    changed: the contract says the kit sets only `hidden`, `disabled` and `aria-selected` inside a
    frame, and a screen that looked edited while the file was not would mislead. Sound for text,
    because a wording change is exact. Not sound for layout, size or colour: describing those as
    text needs an inspector panel and a selector language, which is the design tool the kit
    decided not to be.
  - Writing the review to a file: NEEDS A RULE LIFTED ("a page opened from a file cannot write
    files"). According to the browser documentation, a page from a file is a secure context and
    Chromium offers a save-file picker to secure contexts after a click; this was read, not tried.
    The gain would be one paste saved; the cost a picker each session and Chromium only. Not worth
    lifting.
- **Shortlist, ranked, each with what would make it not worth building**:
  1. A comment pinned to an element. Not worth it if comments already name the element well
     enough in words; it is parity with the open rivals, not a difference; an element with no
     label is hard to name reliably.
  2. A suggested wording on that comment. Not worth it if "change X to Y" typed in the comment
     proves quick enough.
  3. One consistency warning in the check. Not worth it if it is noisy on real boards; the agent
     can lint its own stylesheet.
  4. A reviewer's name on the review. Build only when a second person reviews.
  5. A build brief as text. Probably do not build: the board is already the brief.
- **Do not build**: layout or style editing on the canvas, live co-editing, a component or variable
  system, expressions, plugins, accounts, writing files.
- **What the research changed**: the assumption "people pay for powerful editing" is wrong; the
  plan table gives the editing away, and even live co-editing is free. The kit already holds, in
  its own form, four of the five paid reasons (unlimited files, handoff, control, agent access)
  because a board is plain text in a repository. What it cannot take is people working live in the
  same file, and being the tool everyone already has.
- **What would change the ranking**: a breakdown of Figma's revenue by plan or by seat type (not
  published; reason 4's place rests on the price step, not on a stated share), or a survey that
  asks buyers, not users, why they pay (none was found).
- **Thin**: no product was run. Review themes are the review sites' own summaries of their
  reviews, read from archived copies because all three sites refuse a direct fetch. The designer
  survey measures use, not payment. The quarterly figures were read from a republished copy of the
  press release. Whether Chromium's file picker works on a page opened from a file was read from
  the documentation, not tried.

How it was searched: one web search per question to find the current page, then each page fetched
with `curl` under a browser User-Agent and its tags stripped; the annual report was read from the
PDF. The plan table was read from the data embedded in the pricing page, which holds a yes or no
per feature and plan. Sizes are the bytes downloaded.

| URL | Fetched | HTTP | Quoted line(s) | Used for | Verdict |
|---|---|---|---|---|---|
| https://www.figma.com/pricing/ (the copy fetched for `famous-apps.md`; the feature table read from the page's embedded data) | 2026-12-10 | 200, 2.816.151 B | Included on Starter: "Components", "Auto layout", "Advanced drawing tools", "Styles", "Interactive prototypes", "Advanced animations", "Variables", "Inspect in design files", "Multiplayer", "Comments", "Unlimited viewers" · "Version history": Starter "30 days" · From Professional: "Team libraries", "Annotations", "Multiple actions", "Advanced prototyping", "Conditional logic", "Expressions", "Prototype sharing permissions", "Private folders", "Compare changes" · "Variable modes": none, "10 modes", "20 modes", "Unlimited modes (via extended collections)" · From Organization: "Branching and merging", "Organization-wide design systems", "Check designs", "Single sign-on (SSO)", "Centralized administration", "Private plugins and widgets" · "Figma MCP server": "20 tool calls / month", "200 tool calls / day and 10 calls / min", "200 tool calls / day and 15 calls / min", "600 tool calls / day and 20 calls / min" · "Choose Professional if you: ... Need unlimited files and projects for a single team" · "Choose Organization if you: ... Need basic security" | Which plan unlocks each feature; what Figma says each plan is for | SAYS IT |
| https://help.figma.com/hc/en-us/articles/13838684089751-Starter-plan-overview | 2026-12-10 | 200, 72.260 B | "Dev Mode is not available on the Starter plan." · "No team libraries" · "Only 30 days version history" · "Only one folder for file organization" · "3 total Figma Design and Figma Sites files" · "3 FigJam files" · "3 Figma Slides files" · "On the Starter plan, you can have an unlimited number of drafts." · "you can only invite collaborators to drafts with can view access" | The free plan's exact limits (the page limit is in the next row) | SAYS IT |
| https://help.figma.com/hc/en-us/articles/360038511293-Create-and-manage-pages | 2026-12-10 | 200, 70.428 B | "In Starter team files, you're limited to a maximum of three pages per file." · "In Professional, Education, and Organization teams, you can create as many pages as you need in your team files and drafts." | The free plan's page limit | SAYS IT |
| https://help.figma.com/hc/en-us/articles/38231200344599 (Use slots to build flexible components) | 2026-12-10 | 200, 91.008 B | "Who can use this feature: All plans" · "Removing a slot property from a main component is a destructive action." | Slots exist now, on every plan | SAYS IT |
| https://help.figma.com/hc/en-us/articles/39636407507735 (Component property fundamentals) | 2026-12-10 | 200, 73.336 B | "There are five different types of component properties: Boolean properties ... Instance swap properties ... Text properties ... Slot properties ... Variant properties" · "Boolean properties use true/false values to control layer visibility within instances" | How far a component can be customised | SAYS IT |
| https://help.figma.com/hc/en-us/sections/13165750874519-Auto-layout | 2026-12-10 | 200, 59.392 B | Article titles: "Guide to auto layout in Figma" · "Use the grid auto layout flow" · "Combine vertical, horizontal, and grid auto layout flows" · "Use auto layout with CSS Flexbox in mind" | Auto layout has vertical, horizontal and grid flows | PARTLY (titles only; the articles were not read) |
| https://help.figma.com/hc/en-us/sections/15023066873239 (Dev Mode section) | 2026-12-10 | 200, 61.859 B | Article titles: "Guide to inspecting" · "Compare changes in Dev Mode" · "Add measurements and annotate designs" · "Variables in Dev Mode" · "Code Connect" · "Use code snippets in Dev Mode" · "Dev Mode statuses and notifications" · "Figma for VS Code" | What Dev Mode holds | PARTLY (titles only) |
| https://www.figma.com/best-practices/branching-in-figma/ | 2026-12-10 | 200, 1.872.691 B | "Branches are exploratory spaces that enable designers to safely try new ideas without making changes to the main, or existing, file." · "much like a pull request in code" | What branching is for; Figma compares it with a pull request | SAYS IT |
| https://s206.q4cdn.com/973901332/files/doc_financials/2025/q4/fig-20251231.pdf (Form 10-K, fiscal year 2025) | 2026-12-10 | 200, 4.311.848 B | "non-designers who, in the three months ended December 31, 2025, made up approximately two-thirds of our monthly active users" · "access to Figma is sold as an annual or monthly subscription, per seat" · "Our Professional plan ... provides access to unlimited files and projects, as well as design libraries for a single team." · "Our Organization plan ... centralized admin and security features." · "the product virality inherent to Figma's collaborative and browser-based platform" · "We've found that teams are motivated to invest deeply in design systems, as their primary benefit is creating efficiency and consistency at scale." · "Dev Mode ... built to streamline the back and forth between design and engineering" · Paid Customers with more than $10,000 in ARR: 13,861 (2025), 10,517 (2024), 7,233 (2023) · Net Dollar Retention Rate 136 %, 134 %, 122 % | What Figma itself states as the reasons, and its customer counts | SAYS IT (the company's own claims) |
| https://investor.figma.com/news-events/news/news-details/2026/Figma-Announces-Fourth-Quarter-and-Fiscal-Year-2025-Financial-Results/default.aspx | 2026-12-10 | 200, 522.049 B | "Net Dollar Retention Rate was 136% as of December 31, 2025." · "1,405 Paid Customers with more than $100,000 in ARR" · "67 Paid Customers with more than $1,000,000 in ARR" · "platform-led adoption across our customer base" | Large accounts; growth attributed to the platform | SAYS IT (the company's own claims) |
| https://investingnews.com/figma-announces-third-quarter-2026-financial-results/ (the press release, "News Provided by Business Wire via QuoteMedia") | 2026-12-10 | 200, 701.013 B | "Net Dollar Retention Rate was 131% as of September 30, 2026." · "16,566 Paid Customers with more than $10,000 in ARR" · "1,717 Paid Customers with more than $100,000 in ARR" · "65% of Paid Customers with more than $10,000 in ARR were using the" (Figma) "agent and over 80% were consuming AI credits" · "Total MCP usage grew 3x quarter-over-quarter, and write-back usage grew 4x quarter-over-quarter." | The newest reason: AI credits and agent access | PARTLY (a republished copy; the release on Figma's investor site was not located) |
| https://www.sec.gov/Archives/edgar/data/1579878/000162828025037014/figma424b4.htm (the IPO prospectus) | 2026-12-10 | 403, 4.819 B with a browser User-Agent; 403 with a declared client; 200, 469.361 B from the Wayback `id_` copy of 2025-09-10 | "made up two-thirds of our more than 13 million monthly active users" · "all on a single, connected, AI-powered platform that collaborators around the world can access with a URL" · "95% of the Fortune 500 and 78% of the Forbes Global 2000 used Figma in March 2025" · "We had a Net Dollar Retention Rate of 134% and 132% as of December 31, 2024 and as of March 31, 2025" · "with 76% of our customers using two or more products during the three months ended March 31, 2025" | The earlier statement of the same reasons; superseded by the 10-K for figures | SAYS IT (archived copy) |
| https://www.uxtools.co/survey/2026/state-of-prototyping and https://survey.uxtools.co/ | 2026-12-10 | 200, 484.873 B and 631.473 B | "The State of Prototyping Spring 2026 survey ran from March 14 to April 6, 2026 and collected 1,478 responses" · "What designers use every week ... Figma 82.6%" · "Claude is the #2 weekly tool in design, after Figma. 50.8% of designers use it every week" · "64.0% say AI-assisted coding is their top investment. Agent workflows at 46.3%. Design systems at 40.2%." · "43.8% spend more than half their time vibe coding" | Independent: how much Figma is used, and what designers invest in. It asks about use, not about paying | PARTLY (use, not willingness to pay) |
| https://analyticsindiamag.com/ai-news-updates/figma-remains-go-to-ui-ux-platform-despite-vibe-coding-tools-survey/ | 2026-12-10 | 200, 212.234 B | "ICONIQ Capital ... has surveyed 300 executives from software companies" · "The survey revealed an 87% adoption rate for Figma, and teams overwhelmingly stick with its real-time collaboration, component libraries, and plugin ecosystem rather than seeking out AI-specific design tools." | Independent, second hand: the three things teams stay for | PARTLY (a news report of the survey; the report itself was not fetched) |
| https://www.g2.com/products/figma/reviews | 2026-12-10 | 403, 1.880 B (also 403 on `/reviews_and_filters`); 200, 116.967 B from the Wayback `id_` copy of 2026-11-11 | "4.7 ... 1,595 reviews" · "Users consistently praise real-time collaboration and the intuitive interface" · Pros: "Ease of Use (181) Real-time Collaboration (116) Team Collaboration (115) Features (109) Collaboration (97)" · Cons: "Slow Performance (71) Performance Issues (63) Slow Loading (57) Large File Handling (40) Internet Dependency (39)" · "The shift from tools such as Adobe XD, Sketch, and other desktop design applications brings real-time co-editing, link-based sharing, reusable design systems, and developer handoff into a common workspace" · a reviewer: "Sharing a file for comment is frictionless ... Being browser-based means nothing to install for a quick review" | Independent: the features users name, and what they complain of | SAYS IT (archived copy; the summaries are G2's own, generated from its reviews) |
| https://www.capterra.com/p/175027/Figma/ | 2026-12-10 | 403, 52.238 B; 200, 111.312 B from the Wayback `id_` copy of 2026-12-08 | "Based on 891 user reviews ... 4.7" · Pros and cons: "Comprehensive diGital design platform" (spelled so on the page), "Real-time collaborative workflow", "Sluggish performance with large files", "Recurring bugs and account issues" | Independent: a second review site names the same top feature | SAYS IT (archived copy) |
| https://www.trustradius.com/products/figma/reviews | 2026-12-10 | 403, 5.435 B; 200, 416.838 B from the Wayback `id_` copy of 2026-10-15 | "Synthesised from 9 reviews" · Pros: "Facilitates real-time collaborative design workflows and feedback." · "Enables efficient creation of both simple and high-fidelity prototypes." · "Supports comprehensive design systems and content reusability." | Independent: a third review site names collaboration and design systems | SAYS IT (archived copy; a summary of 9 reviews) |
| https://developer.mozilla.org/docs/Web/API/Window/showSaveFilePicker | 2026-12-10 | 200, 179.165 B | "Limited availability. This feature is not Baseline because it does not work in some of the most widely-used browsers." · "Secure context: This feature is available only in secure contexts (HTTPS)" · "Transient user activation" (is required) | Whether a page can write a file at all | SAYS IT |
| https://developer.mozilla.org/en-US/docs/Web/Security/Defenses/Secure_Contexts | 2026-12-10 | 200, 155.815 B | In the table of examples: "file:///path/to/resource.html ... Secure" | A page opened from a file counts as a secure context | SAYS IT (the file picker on such a page was not tried) |
| https://developer.chrome.com/articles/file-system-access/ | 2026-12-10 | 200, 263.434 B | "must be called from within a user gesture" · "permissions are not always persisted between sessions" | The cost of writing a file from a board: a click and a picker, again each session | SAYS IT |
