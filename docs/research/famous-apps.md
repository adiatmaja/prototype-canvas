# Famous apps: how the kit compares with the tools people would name instead

Fetched 2026-12-10, for the owner's request "compare it with other famous app directly like figma or
any other else and give pros and cons, then give feedback what can be improved for this app to be
unique and better". It builds on `similar-tools.md` (the open tools of the agent era) and does not
repeat it.

- **Answer**: the kit does not compete with Figma as a design tool and should not try. Figma, Penpot,
  Axure, ProtoPie and UXPin win on editing on the canvas, working live with others, components,
  motion and sharing by link. The kit wins on a narrower job: a coding agent writes the screens as
  real HTML, the owner signs each one off, and the result goes back as text, with no account, seat,
  server or quota.
- **What the research changed**: "an agent can reach it" is no longer a difference, but "an agent
  can use it freely" still is. As of this fetch, Figma, Penpot, Miro, ProtoPie, Framer, Storybook,
  Stitch and Paper each list an MCP server that lets a coding agent work on their canvas, and the
  big ones meter it: Figma's Starter plan and View or Collab seats get "up to 20 tool calls per
  month", writing to the canvas needs a paid plan and a Full seat and "will eventually be a
  usage-based paid feature", and Miro allows 500 MCP calls a day. The owner's own finding: that
  allowance is not enough to prototype even one project, which is why the kit exists. The kit has
  no seat, credit or call count, so the agent can rewrite a board as often as the work needs. Two
  more of the kit's ideas turned out to be parity, not difference: Figma's Dev Mode already marks an
  approved design as changed when it is modified, and Figma and Claude Design already hand a design
  to a coding agent.
- **What no fetched page describes**: a prototype that checks its own flow. The downloaded pages
  were searched for "lint", "validate", "broken", "dead end" and "unreachable"; the only hits were
  unrelated (a host check in Storybook, a feedback form in Figma's help centre).
- **Not unique against Figma**: Figma shows a connection's details under "Properties >
  Interactions", so there too the arrow and the click are one thing. The kit's "an arrow cannot
  disagree with a click" holds against the flow-diagram tools (Overflow, Whimsical, Miro) and the
  manifest-driven open tools, not against Figma.
- **Closest in idea**: Paper (a canvas that renders real HTML and CSS, agents write through MCP) and
  Claude Design (a canvas with comments on any element and a handoff to a coding agent). Paper is a
  desktop product; Claude Design is hosted and needs a paid subscription.
- **Dropped from the field**: InVision (its shutdown notice now redirects to another vendor's home
  page) and Framer as a prototyping tool (it describes itself as a website builder). Adobe XD could
  not be verified either way.
- **Recommended direction**: first deepen the check, the one thing the field is silent on (dead
  ends, states nothing reaches, a role that cannot finish). Then two parity items that matter in an
  agent loop and that the incumbents sell behind a seat or a subscription: an approval that goes
  stale when the agent changes the screen, and a build handoff as text.
- **Deciding test for any new feature**: does it still open from a plain file with nothing
  installed, and does it make the loop "agent writes, owner signs off, agent builds" shorter or
  safer? A feature that only narrows the gap to a design tool fails it.
- **Thin**: no product was run; every verdict is read from the vendor's own page. "Does not describe
  it" means the terms named above had no hit in the pages fetched, not that the product lacks it.
  Pricing pages change often. Several marketing pages render their body with script, so only the
  lines quoted here were read. Lovable's prices and the body of the Stitch MCP page could not be
  read. Axure's, Penpot's and Overflow's own documentation pages were not fetched, only their
  pricing and product pages.

How it was searched: one web search per vendor to find the current pricing page and the page on
prototyping or agents, then each page fetched with `curl` under a browser User-Agent and its tags
stripped. Sizes are the bytes downloaded.

| URL | Fetched | HTTP | Quoted line(s) | Used for | Verdict |
|---|---|---|---|---|---|
| https://www.figma.com/pricing/ | 2026-12-10 | 200, 2.816.151 B | "Professional Monthly Annual Full seat $16 /mo + 3,000 AI credits/mo Dev seat $12 /mo + 500 AI credits/mo Collab seat $3 /mo" · "Organization Billed annually Full seat $55 /mo" · "Enterprise Billed annually Full seat $90 /mo" · "The Full seat includes full access to all Figma products, including Figma Design, Figma Make, Figma Draw, Figma Motion, Figma Sites, Dev Mode, FigJam" · "you can let others view and comment on your files without purchasing extra seats" | What Figma costs; what a seat includes | SAYS IT |
| https://help.figma.com/hc/en-us/articles/32132100833559 (Guide to the Figma MCP server) | 2026-12-10 | 200, 83.338 B | "Figma offers a remote and a desktop version of the MCP server." · Write to canvas: "Remote server; Professional, Education, Organization, or Enterprise plan; edit access to the file. A Full seat is required to edit Figma Design files outside your drafts." · "Starter plans and View or Collab seats include up to 20 tool calls per month." | What Figma gives a coding agent, and on which plan | SAYS IT |
| https://developers.figma.com/docs/figma-mcp-server/write-to-canvas | 2026-12-10 | 200, 38.599 B | "Your agent writes to the canvas with the use_figma tool. The tool lets your agent run code in your Figma file through the Figma Plugin API, so it can create and update real design structure rather than a screenshot or static export." | An agent can build a Figma file | SAYS IT |
| https://www.figma.com/blog/the-figma-canvas-is-now-open-to-agents/ | 2026-12-10 | 200, 1.975.118 B | "Starting today, you can use AI agents to design directly on the Figma canvas." · "This will eventually be a usage-based paid feature, but is currently available for free during the beta period." · "Our existing generate_figma_design tool translates HTML from live apps and websites into editable Figma layers." | Agent writing is metered later; HTML is translated into layers | SAYS IT |
| https://help.figma.com/hc/en-us/articles/360040314193 (Guide to prototyping in Figma) | 2026-12-10 | 200, 80.475 B | "A flow is the network of frames and connections in a single page." · "Figma creates a flow starting point when you add your first connection between two frames." · "you can share the entire prototype or copy the link to a flow starting point" | Figma's flows and starting points match the kit's paths; sharing by link | SAYS IT |
| https://help.figma.com/hc/en-us/articles/4411431245335 (View prototype connections) | 2026-12-10 | 200, 71.298 B | "Anyone with can view or can edit access to the file can view prototype flows and connections." · "There isn't currently a way to share a file with prototype connections turned on by default for viewers." | Figma shows arrows on the canvas too; a viewer must switch them on | SAYS IT |
| https://www.figma.com/blog/figjam-your-coding-agents-whiteboard/ | 2026-12-10 | 200, 1.951.096 B | "April 28, 2026 FigJam is now your coding agent's whiteboard too" · "Now you can close that gap with new MCP skills, architecture layouts, and more in FigJam." | FigJam takes diagrams from an agent; it holds boxes, not screens | SAYS IT |
| https://www.figma.com/solutions/ai-prototyping-agent/ | 2026-12-10 | 200, 1.986.279 B | "Figma's agent helps you turn static designs into interactive prototypes" (the page goes on: connecting screens, building flows) · "Build interactive flows from a prompt" · "Generate real, interactive prototypes using your design system" | Figma's own agent wires a prototype from a prompt | SAYS IT |
| https://claude.com/product/claude-design | 2026-12-10 | 200, 637.586 B | "Describe a visual and Claude builds a first version, on brand. Refine, share, or hand off to the tools you use." · "Comment on any element, edit text directly, or use the adjustment sliders Claude creates to tune spacing and color." · "Pull in your design system from Claude Code using /design-sync or work directly in Claude Code with /design." · "Download into common file types, including PowerPoint, PDF, or HTML." | The hosted agent canvas closest to the kit's loop: comments on an element, handoff to a coding agent | SAYS IT |
| https://www.anthropic.com/news/claude-design-anthropic-labs | 2026-12-10 | 200, 161.393 B | "Published Apr 17, 2026" · "available in research preview for Claude Pro, Max, Team, and Enterprise subscribers" · "Product Managers can sketch out feature flows and hand them off to Claude Code for implementation" · "you refine through conversation, inline comments, direct edits, or custom sliders" | Claude Design needs a paid subscription; no flow map with arrows is described | PARTLY (silence on a flow map is the finding) |
| https://blog.google/innovation-and-ai/models-and-research/google-labs/stitch-ai-ui-design/ | 2026-12-10 | 200, 450.372 B | "It now features a new AI-native, infinite canvas that gives your ideas room to grow from early ideations to working prototypes." · "use the new DESIGN.md" (described as an agent-friendly markdown file) "to export or import your design rules to or from other design and coding tools" | Stitch is a hosted AI canvas with a rules file for agents | SAYS IT |
| https://stitch.withgoogle.com/docs/mcp/setup | 2026-12-10 | 200, 33.989 B | Title: "Stitch via MCP - Stitch Docs". The body is drawn by script and was not read | Stitch has an official MCP page | PARTLY (title only) |
| https://paper.design/llms.txt | 2026-12-10 | 200, 6.405 B | "Paper is a modern design tool built on HTML & CSS standards. Design on a canvas, export as React code, and connect AI agents that can read and write to your designs via MCP." · "Pricing: Free and Pro tiers" · "Download Paper Desktop for macOS" | The famous tool closest to "screens are real HTML"; a desktop product, not a file | SAYS IT |
| https://penpot.app/pricing and https://penpot.app/llms.txt | 2026-12-10 | 200, 2.111.657 B and 3.284 B | "Professional $0 user/month ... Free and fully featured." · "Unlimited $7 editor/month Capped at $175 per month" · "Enterprise $25 member/month" · "Penpot is a Digital Public Good, free to use, and self-hostable." · "Self-host: Deploy anywhere with Docker" | The open-source design tool: free, but a cloud account or a Docker server | SAYS IT |
| https://penpot.app/ai/mcp-server | 2026-12-10 | 200, 1.690.358 B | "Any agent can design in Penpot. Try our open MCP Server" · "Connect Penpot with any AI agent, any LLM." | Penpot is open to agents too | SAYS IT |
| https://axure.com/buy | 2026-12-10 | 200, 42.801 B | "Axure RP Pro $29 month/per user ... Build realistic, functional prototypes with no code Unlimited prototypes Unlimited reviewers" · "Axure RP Team $49 month/per user ... Co-authoring Revision history" · "Wireframes, diagrams & documentation" | Axure's price and what it is for | SAYS IT |
| https://protopie.io/plans | 2026-12-10 | 200, 2.753.966 B | "Free $0 2 prototypes, saved in Cloud 8 scenes per prototype" · "Basic $25 /mo 1 seat only" · "Pro Popular $47 /editor/mo All Basic features, plus: MCP Core ... Unlimited prototypes" · feature rows "Arduino integration", "Native hardware integrations", "Studio MCP", "Code MCP" | ProtoPie's price; its hardware reach; it has MCP too | SAYS IT |
| https://www.protopie.io/plans/basic | 2026-12-10 | 200, 883.731 B | "Next-level prototyping for freelancers" (the search result for this page names sensors, variables and conditions; those words were not found in the fetched text) | ProtoPie's advanced interactions | PARTLY |
| https://release-docs.protopie.io/plans | 2026-12-10 | 404, 548 B | none | A stale address from search; replaced by protopie.io/plans | DEAD |
| https://uxpin.com/pricing and https://www.uxpin.com/llms.txt | 2026-12-10 | 200, 114.951 B and 7.186 B | "$49" · "Save $240 when billed yearly" · "Merge connects a real React component library (via Git or Storybook) to the UXPin editor so the canvas renders production components." · "Wire: Turns a UXPin design into a working, interactive, publishable product and exports a Vite and React codebase" | UXPin puts production React components on the canvas | SAYS IT |
| https://overflow.io/pricing/ and https://overflow.io/ | 2026-12-10 | 200, 40.356 B and 61.517 B | "Pro $ 19 .95 per user/month" · "Try Overflow for free for 14 days." · "macOS / Windows Desktop App" · "Design Tools Integrations Figma Sketch Adobe XD Adobe Photoshop User Flow Diagraming ... Static images to screens Hotspots" · "Create interactive user flows, stunning design presentations, and step-by-step walkthroughs" | Overflow is alive; its flows are diagrams over static screens from a design tool | SAYS IT |
| https://whimsical.com/pricing | 2026-12-10 | 200, 274.751 B | "The Free plan is $0. Pro is $10 per editor per month with annual billing, or $12 per editor per month with monthly billing. Business is $20 per editor per month with annual billing" · "Viewers are always free." · "Wireframes Explore new product ideas and iterate quickly to ship fast." | Whimsical's price; wireframes and flowcharts, not live screens | SAYS IT |
| https://miro.com/pricing | 2026-12-10 | 200, 617.031 B | "Prototypes & Wireframes" (in the product list) · "connect tools like Claude, Cursor, or Copilot via MCP" · "500 MCP calls per day" | Miro has prototypes and an MCP server with a daily call limit | SAYS IT |
| https://miro.com/it/newsroom/miro-launches-mcp-server-to-connect-visual-collaboration-with-ai-coding | 2026-12-10 | 404, 178.608 B | none | The MCP launch notice; the pricing page row covers the fact | DEAD |
| https://storybook.js.org/docs/ai/mcp/overview | 2026-12-10 | 200, 516.869 B (the `.md` copy returned 404) | "Version 11" · "The Storybook MCP server gives your agent the same capabilities as the skills through the Model Context Protocol." · "The MCP server runs as part of the Storybook dev server, so Storybook must be running for your agent to use it." | Storybook shows real components to an agent, through a running dev server; no flow between screens is described | SAYS IT |
| https://v0.app/pricing and https://v0.app/docs/design-mode | 2026-12-10 | 200, 275.091 B and 212.031 B | "Free $0 /month ... 7 message/day limit" · "Plus ... $30 ... /user/month ... $30 of included monthly credits per user" · "Business $100 /user/month" · "It lets you select any element in the live preview, tweak its styles with a visual panel (and/or natural-language instructions)" | v0 builds the running app and edits it by element; metered by credits | SAYS IT |
| https://docs.lovable.dev/introduction/plans-and-credits.md and https://lovable.dev/pricing | 2026-12-10 | 200, 59.002 B and 214.990 B | "Lovable uses one credit balance for building your app, chatting with Lovable, running your app's built-in backend (Cloud)" · "Plan Mode: 1 credit per message" · "monthly plan credits expire two (2) months after they're issued" | Lovable builds the running app; metered by credits. Plan prices were not found in the fetched text | PARTLY (prices not read) |
| https://www.framer.com/ and https://www.framer.com/pricing | 2026-12-10 | 200, 1.836.444 B and 1.281.821 B | Title: "Framer: Free website builder and AI design agent" · "Framer is the pro website builder with a world-class design agent" · "Free ... $0 500 AI credits / month Free Framer domain Design pages MCP server" · "Basic Creative personal sites $10 per month" | Framer is now a website builder, not a prototyping tool: dropped from the direct comparison | SAYS IT |
| https://invisionapp.com/inside-design/invision-design-collaboration-services-shutdown | 2026-12-10 | 200, 1.555.199 B | The address of InVision's shutdown notice now answers with another vendor's home page, title "AI Innovation Workspace \| Miro". The notice itself was not read; a Wayback `id_` copy returned 429 | InVision is gone: dropped | PARTLY (the redirect is the evidence; the notice's own words are UNVERIFIED) |
| https://helpx.adobe.com/support/xd.html | 2026-12-10 | 403, 392 B | none. Tried: the address with a browser User-Agent (403), the `/ie/` copy (403), a Wayback `id_` copy (429). A search result says the page states that Adobe XD is in maintenance mode | Whether Adobe XD is still developed | UNVERIFIED (three attempts refused) |
| https://help.figma.com/hc/en-us/articles/26781702258583 (Dev Mode statuses and notifications) | 2026-12-10 | 200, 78.520 B | "Both the Ready for dev status and the Completed status also have a Changed state. The Changed state is set when a design that's been marked ready for dev or completed is modified. It cannot be set manually." · "When a developer encounters a design that's changed, they can compare changes to see why the state has changed and the differences from the previous version." (a search result for this page adds: the Ready for dev status is on all paid plans) | Figma already marks an approved design that changed: a stale approval in the kit would be parity, not a first | SAYS IT |
