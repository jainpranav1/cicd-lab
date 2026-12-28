# Implementation Plan: Causal Graph Explanation Page

**Branch**: `001-causal-graph-page` | **Date**: 2026-12-26 | **Spec**: [spec.md](./spec.md)

## Summary

Add one static causal-graph page to the existing Express website. The browser UI will use
plain HTML, CSS, and JavaScript, with Cytoscape.js rendering the fixed five-node graph from
a shared graph-data module. The page will show the three specified explanatory items below
the graph, with no answer, node coloring, or graph interaction. Add exactly one
feature-specific automated test for the graph's nodes and directed edges.

## Technical Context

**Language/Version**: HTML5, CSS, and browser JavaScript; existing Node.js 24 and TypeScript server

**Primary Dependencies**: Express 5 (existing); Cytoscape.js (new runtime dependency)

**Storage**: N/A; the graph and page copy are static

**Testing**: Existing Node.js built-in test runner; add one feature test that passes the shared graph elements into Cytoscape headless mode and verifies the specified node IDs and directed source-target pairs; browser rendering is manually checked

**Target Platform**: Desktop and mobile browsers served by the existing Express application

**Project Type**: Web application with a plain JavaScript frontend and existing TypeScript server

**Performance Goals**: Render the fixed five-node, five-edge graph during initial page load; no separate latency target is required for this small static page

**Constraints**: Exactly three text items below the graph; no graph-specific answer, node color coding, node click behavior, adjustment-set input, or correctness checking; responsive on desktop and phone; add no feature tests beyond the one graph correctness test; serve Cytoscape locally rather than relying on a runtime CDN

**Scale/Scope**: One page, five nodes, five directed edges, one shared graph-data module, and one new automated test

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

- **Causal Concepts Drive Gameplay**: PASS. The mathematical and English rule state the back-door criterion accurately and the page does not reveal a graph-specific solution.
- **Audience-Appropriate Learning**: PASS. The page presents the same general rule in probability notation and plain English.
- **Responsive Play**: PASS. The page and graph must remain readable on desktop and phone screens.
- **Major-Feature Testing**: PASS. Add one focused graph-correctness test as requested; do not add further tests for this feature.
- **Simple, Readable Implementation**: PASS. Use static browser files, one fixed graph-data module, the existing server, and no component framework or layout extension.
- **Learning and Product Constraints**: PASS. The page teaches a causal-inference concept through a fixed graph and concise explanation.
- **Development Workflow and Quality Gates**: PASS. Validate the graph structure with the focused test and manually inspect the page at desktop and phone widths.

**Pre-design gate**: PASS. No constitution violations or unresolved product decisions block planning.

## Project Structure

### Documentation (this feature)

```text
specs/001-causal-graph-page/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/
│   └── page-contract.md
└── tasks.md              # Generated later by /speckit-tasks
```

### Source Code (repository root)

```text
public/
├── index.html
├── styles.css
├── main.js
└── graph-data.js

src/
├── app.ts
└── server.ts

test/
└── app.test.ts
```

**Structure Decision**: Keep the existing Express application and TypeScript server. Serve
the new plain HTML/CSS/JavaScript frontend from `public/`; serve the installed Cytoscape.js
browser distribution from a narrow local asset route. The browser renderer and the single
Node test will consume the same graph-data module. No Web Awesome components are needed for
this static page.

**Post-design gate**: PASS. The design preserves the learning, responsive-play, focused
testing, and simplicity principles without introducing unjustified complexity.
