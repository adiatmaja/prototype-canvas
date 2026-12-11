# Project name, licence and template setting

Fetched 2026-12-09 (name, licence) and 2026-12-11 (template), for three decisions that follow from
making the repository public: what it is called, whether it carries a licence, and whether it is
marked as a GitHub template.

- **Template**: no. "Use this template" makes a NEW repository holding every file of the default
  branch in one commit. This tool is taken as one folder, `kit/`, into a project that already
  exists, at a release tag. A generated repository would also carry the demo, the research, the
  changelog and the agent instructions of the tool itself, and its history is unrelated to the
  tags, so it has no update path. What would change it: a separate small starter repository (the
  kit and an empty board, nothing else) for people who want a new repository only for prototypes;
  that one would be a template. Not built: nobody has asked for it.

- **Licence**: a public repository with no licence file can be viewed and forked on GitHub, but
  nobody may use, modify or share the code. A tool meant to be copied into other projects needs a
  licence; MIT is the short permissive one.
- **Name**: the owner wants an English name (2026-12-09). `prototype-canvas` already names two
  small repositories with the same purpose (5 and 0 stars), and `flowcanvas` one. Free as an exact
  name: `screenwire`, `wired-screens`. Taken by a same-purpose or well-known project: `frameboard`,
  `screenmap`, `plainboard`, `flowframes`, `flowboard`, `tapflow`. The Indonesian candidates
  (`papan` and compounds) were dropped.
- **Thin**: the name search read the first 30 results by stars for each term, not every result.
  No package registry was checked, because the tool is copied as files and is not published as a
  package.

| URL | Fetched | HTTP | Quoted line(s) | Used for | Verdict |
|---|---|---|---|---|---|
| https://choosealicense.com/no-permission/ | 2026-12-09 | 200, 13.199 B | "Unless you include a license that specifies otherwise, nobody else can copy, distribute, or modify your work without being at risk of take-downs, shake-downs, or litigation." · "if you publish your source code in a public repository on GitHub, you have accepted the Terms of Service, by which you allow others to view and fork your repository" · "this does not imply that you are permitted to use, modify, or share the software for any purpose" | What a public repository without a licence allows | SAYS IT |
| https://api.github.com/licenses/mit | 2026-12-09 | 200 | "A short and simple permissive license with conditions only requiring preservation of copyright and license notices." | What MIT requires of someone who copies the files | SAYS IT |
| GitHub repository search, name match, sorted by stars (`gh search repos <term> --match name`), terms `prototype-canvas`, `flowcanvas`, `flowboard`, `papan`, `alur`, `screenboard`, `protoboard`, `storyboard-canvas`, `frameflow`, `alurkanvas`, `flowpapan`, `clickflow`, `papan-alur`, `tapflow` | 2026-12-09 | 200 | `lin96008-maxlin/prototype-canvas`, 5 stars, MIT, pushed 2026-09-17: a navigable prototype canvas generated from single-file HTML prototypes · `MakingCG/flowcanvas`, 2 stars, MIT, pushed 2026-11-30: "Review your app's user journeys screen by screen on one infinite canvas" · `crisng95/flowboard`, 513 stars · `jo-duchan/tapflow`, 2.403 stars · exact name `papan`: four repositories of 1 to 2 stars, none a prototype tool · `alurkanvas`, `flowpapan`, `papan-alur`: no repository · second pass, English terms `screenwire`, `wireboard`, `frameboard`, `pathboard`, `screenpath`, `buttonflow`, `flowframes`, `plainboard`, `walkboard`, `screenmap`, `tapboard`, `linkboard`, `flowsheet`, `clickpath`, `screenboard-canvas`, `wired-screens`: `screenwire`, `screenboard-canvas`, `wired-screens` have no exact match; `Coding-jpg/prototype-canvas`, 0 stars: "Interactive HTML prototype canvas with annotations and shareable board state"; `erclx/frameboard`, 2 stars; `aleqsio/screenmap`, 253 stars; `hthoene/plainboard`, 169 stars; `n00mkrad/flowframes`, 2.110 stars; `buttonflow`: two repositories of 0 stars | Which candidate names are already in use, and by what | SAYS IT (first 30 results per term) |
| https://docs.github.com/en/repositories/creating-and-managing-repositories/creating-a-repository-from-a-template | 2026-12-11 | 200, 202.380 B | "Anyone with access to the template repository can create a new repository based on the template with the same directory structure, branches, and files." · "a repository created from a template starts with a single commit" · "Branches created from a template have unrelated histories, which means you cannot create pull requests or merge between the branches." | What a user receives from "Use this template" | SAYS IT |
| https://docs.github.com/en/repositories/creating-and-managing-repositories/creating-a-template-repository | 2026-12-11 | 200, 196.474 B | "anyone with access to the repository can generate a new repository with the same directory structure and files as your default branch" · "Anyone with admin permissions to a repository can make the repository a template." | What marking the repository as a template turns on, and that it is a setting an admin can switch at any time | SAYS IT |
