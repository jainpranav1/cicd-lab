# Research: Causal Graph Explanation Page

## Decisions

### Use Cytoscape.js as a locally served browser dependency

- **Decision**: Add Cytoscape.js as an npm runtime dependency and serve only its browser
  distribution at a dedicated Express asset path. The page loads that local script and
  initializes the graph from the shared JavaScript graph-data module.
- **Rationale**: This uses the requested library without introducing a frontend bundler or
  a runtime dependency on a third-party CDN. The fixed graph data can also be imported by
  the Node test.
- **Alternatives considered**:
  - Load Cytoscape.js from a CDN: fewer server changes, but page rendering depends on an
    external network request.
  - Add a frontend bundler: makes npm imports straightforward, but adds tooling and build
    steps not justified by a single static page.
- **Sources**:
  - [Cytoscape.js documentation](https://js.cytoscape.org/)
  - [Cytoscape.js on npm](https://www.npmjs.com/package/cytoscape)

### Use a fixed Cytoscape preset layout

- **Decision**: Provide explicit node positions in a built-in `preset` layout, ordered so
  every causal edge points generally left to right. Fit the layout to the graph container.
- **Rationale**: The DAG is fixed and small. Explicit positions preserve a readable
  topological arrangement even though the direct C→Y edge bypasses the longer C→B→X→A→Y
  path. A preset layout avoids adding a DAG-layout extension.
- **Alternatives considered**:
  - Use Cytoscape's built-in breadth-first layout: it may place Y by its shorter direct
    path from C, which can conflict with the left-to-right X→A→Y causal chain.
  - Add a DAG layout extension: unnecessary dependency for one fixed five-node graph.
- **Source**: [Cytoscape.js layouts](https://js.cytoscape.org/#layouts)

### Add one focused graph-structure test

- **Decision**: Add one test using the existing Node.js test runner. Instantiate Cytoscape
  in headless mode from the same graph elements used by the browser, then assert the exact
  node IDs and directed source-target pairs.
- **Rationale**: This checks the actual model supplied to the renderer and ensures node
  identity and arrow direction are correct without requiring a browser automation stack.
  It respects the requirement to add no other feature tests.
- **Alternatives considered**:
  - Add a browser automation suite: it introduces additional tooling and tests beyond the
    requested single graph-correctness test.
  - Duplicate graph expectations in a separate fixture: it risks testing data that the
    browser does not actually use.
- **Source**: [Cytoscape.js documentation](https://js.cytoscape.org/)

### Do not add Web Awesome

- **Decision**: Use semantic HTML and CSS without Web Awesome components.
- **Rationale**: The page has no controls or complex component needs; adding a component
  library would not improve the graph or its three text items.

## Clarifications

No unresolved technical or product decisions remain for this plan.
