# Arrow routing: room for every line, and the order of the lines

Fetched 2026-12-12, for the rule that an arrow never runs over a screen, its name or its state
buttons, and for keeping many arrows readable.

- **Answer**: route the arrows the way layered orthogonal routing does (Eclipse Layout Kernel,
  "ELK Layered"). Lines run only in the space between screens; every vertical stretch between
  two neighbouring screens and every horizontal stretch between two rows gets its own track,
  and the space is made as wide as its tracks need, never narrower than the kit's spacing.
  ELK computes it as `(slots - 1) * edgeEdgeSpacing + 2 * edgeNodeSpacing`, at least
  `nodeNodeSpacing`: the kit's `LANE`, its clearance from a screen, and `GAP` / `ROW_GAP`.
- **Order of the tracks**: for each pair of segments in one space, count the crossings each order
  makes and keep the cheaper; when a line leaving one side and a line leaving the other side
  would meet at the same place, the order that makes them overlap is forbidden ("critical
  conflict"). Cycles are broken by a heuristic, and each segment takes the first track after
  everything it must follow (topological numbering), so segments that never meet share a track.
  This is Sander's method as ELK implements it; channel routing calls the count of tracks the
  density, and the left-edge algorithm reaches it when no order is forced.
- **Trunks**: all edges leaving one port are one hyperedge, drawn as one "trunk" whose segment
  carries a connection for each edge. The kit treats the controls of one screen that lead to the
  same screen, in the same kind of arrow, as one trunk.
- **Ports face the routing space**: in a left-to-right layout ELK's edges leave and enter the sides
  of a node, where the routing space is. The kit enters a screen at its side for the same reason:
  a top or bottom entry crosses the screen's name or its state buttons.
- **Where the kit deviates, and why**: (1) a vertical track next to a screen never shares its
  place with another, because a control's line starts wherever the control is now, and a state
  change or a scroll must not make two lines meet; (2) back arrows, shown one screen at a time,
  share tracks with the back arrows of other screens; (3) a line that must cross a whole row runs
  past the end of that row, not between its screens, so no screen moves for it; (4) a screen's
  name is drawn at a fixed size on screen, so it grows in board units as the view zooms out: the
  room kept above a screen holds it down to a zoom of 0.4 (where the kit starts stepping detail
  back), and below that a name may cover the end of a line; (5) when a screen's own controls fill
  one side (a long list), the lines entering it that find no free place there enter by its other
  side, the port-side form of counting capacity; (6) a skip along a row passes on the side its
  controls stand. Routing every skip in one direction (forward above, back below) was tried and
  dropped: a skip above the first row ran behind the names when the whole board was in view.
- **Thin**: ELK's own spacing defaults (10 px) are for small diagrams; the kit keeps its own
  constants as the floor. The NP-hardness of ordering hyperedge segments (Eschbach et al.) is
  cited by the Kiel report, not read here.

| URL | Fetched | HTTP, bytes | Quoted | Used for | Verdict |
|---|---|---|---|---|---|
| <https://raw.githubusercontent.com/eclipse-elk/elk/7da82fb13080b4a597967e320cb841dc3b1bfd9d/plugins/org.eclipse.elk.alg.layered/src/org/eclipse/elk/alg/layered/p5edges/OrthogonalEdgeRouter.java> | 2026-12-12 | 200, 14177 | "double routingWidth = (slotsCount - 1) * edgeEdgeSpacing;" ... "routingWidth += edgeNodeSpacing;" ... "If we are between two layers, make sure their minimal spacing is preserved" | The width of a gap from its number of tracks, with the kit's constant as the floor | SAYS IT |
| <https://raw.githubusercontent.com/eclipse-elk/elk/7da82fb13080b4a597967e320cb841dc3b1bfd9d/plugins/org.eclipse.elk.alg.layered/src/org/eclipse/elk/alg/layered/p5edges/orthogonal/OrthogonalRoutingGenerator.java> | 2026-12-12 | 200, 25218 | "A critical conflict will cause the involved hyperedges to be assigned to different routing slots"; "crossings are deemed worse than (non-critical) conflicts"; "edges that are just straight lines don't take up a slot"; topological numbering assigns `target.getRoutingSlot() + 1` | Ordering tracks by crossing counts, forbidden orders, slots by topological numbering | SAYS IT |
| <https://raw.githubusercontent.com/eclipse-elk/elk/7da82fb13080b4a597967e320cb841dc3b1bfd9d/plugins/org.eclipse.elk.alg.layered/src/org/eclipse/elk/alg/layered/p5edges/orthogonal/HyperEdgeSegment.java> | 2026-12-12 | 200, 17708 | "Instances of this class represent the \"trunk\" of a hyper edge ... a list of coordinates for each of its two sides that specifies where incoming or outgoing connections enter and leave the segment" | One trunk per screen and destination, a connection per control | SAYS IT |
| <https://eclipse.dev/elk/reference/options/org-eclipse-elk-layered-spacing-edgeEdgeBetweenLayers.html> | 2026-12-12 | 200, 66547 | "Spacing to be preserved between pairs of edges that are routed between the same pair of layers." Default 10 | What `LANE` stands for | SAYS IT |
| <https://eclipse.dev/elk/reference/options/org-eclipse-elk-layered-spacing-edgeNodeBetweenLayers.html> | 2026-12-12 | 200, 66554 | "The spacing to be preserved between nodes and edges that are routed next to the node's layer." | The clearance between a line and a screen | SAYS IT |
| <https://eclipse.dev/elk/documentation/tooldevelopers/graphdatastructure/spacingdocumentation.html> | 2026-12-12 | 200, 15313 | "To control spacing between layers (horizontal spacing), ELK Layered adds the following pairs: Edge-Edge-BetweenLayers, Edge-Node-BetweenLayers, Node-Node-BetweenLayers"; "spacing from a node to an edge is always between the node bounding box and the center of the edge" | Clearance measured to the line's centre, so the kit adds the casing | SAYS IT |
| <https://eclipse.dev/elk/blog/posts/2025/25-08-21-layered.html> | 2026-12-12 | 200, 17963 | "ELK layered's edge routing phases ... finally determines the x coordinates of nodes and the routes for edges" | Positions follow from the routing, not the other way round | SAYS IT |
| <https://rtsys.informatik.uni-kiel.de/~biblio/downloads/papers/report-1404.pdf> (Spönemann, Schulze, Rüegg, von Hanxleden, "Drawing Layered Hypergraphs", Kiel report 1404, 2014) | 2026-12-12 | 200, 1447938 | "Orthogonal edge routing with layers requires the vertical line segments of edges between each pair of layers to be ordered to obtain a minimal number of crossings"; "All edges that are connected to the same port are regarded as representing the same hyperedge" | Ordering segments; trunks | SAYS IT |
| <https://site.uottawa.ca/ordal/papers/sander/node16.html> (Sander, VCG layout phases, 1996) | 2026-12-12 | 200, 6136 | "Edges with the same orientation or style of arrowhead may share the same edge port"; "horizontal and vertical edges should not share segments, because otherwise the flow of the edges is not well visible"; "The final result is a routing of edges such that edges never cross nodes." | Trunks share by kind; separate entry ports per source | SAYS IT |
| <https://www.eecs.northwestern.edu/~haizhou/357/lec7.pdf> (lecture on channel routing, citing Hashimoto and Stevens, DAC 1971) | 2026-12-12 | 200, 235155 | "Channel density: maximum local density; # of horizontal tracks required [≥, lost in the text layer] channel density"; left-edge "produces a routing solution with the minimum # of tracks (if no vertical constraint)" | Tracks shared by segments that never meet; the lower bound on tracks | SAYS IT |
