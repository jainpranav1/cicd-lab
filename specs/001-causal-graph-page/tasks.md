# Tasks: Causal Graph Explanation Page

**Input**: Design documents from `specs/001-causal-graph-page/`

**Prerequisites**: `plan.md`, `spec.md`, `research.md`, `data-model.md`, `contracts/page-contract.md`, `quickstart.md`

**Tests**: Exactly one feature-specific automated test is requested: verify the rendered graph model contains the specified nodes and directed edges. Do not add other feature-specific tests.

**Organization**: Tasks are grouped by user story so the static learning page can be implemented and validated as one independently testable increment.

## Phase 1: Setup

**Purpose**: Add the graph library required by the planned browser page.

- [X] T001 Add Cytoscape.js as a runtime dependency in `package.json` and update `package-lock.json`.

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Make the public page and locally installed browser graph library available from the existing server.

- [X] T002 Configure `src/app.ts` so `GET /` serves `public/index.html`, serve the remaining files from `public/`, and expose Cytoscape.js's browser UMD build from `node_modules/cytoscape/dist/` at a same-origin vendor path, without changing unrelated API routes.

**Checkpoint**: The app can serve the page's static assets and the local Cytoscape browser build.

---

## Phase 3: User Story 1 - Understand a Back-Door Adjustment (Priority: P1) 🎯 MVP

**Goal**: Show the specified fixed causal graph with exactly three general/problem text items below it, without revealing a graph-specific adjustment answer or adding graph interaction.

**Independent Test**: Run the single graph-input test to verify the exact nodes and directed edges passed to Cytoscape. Separately open the page and visually confirm rendering, the three-item text, neutral non-clickable graph, and readable desktop/phone layouts.

### Tests for User Story 1

- [X] T003 [US1] Add exactly one graph-input test in `test/app.test.ts` that imports the shared graph data, passes those elements to Cytoscape in headless mode, and asserts that Cytoscape receives exactly the node IDs and directed source-target pairs specified in `data-model.md`; do not test browser rendering or add any other feature-specific tests.

### Implementation for User Story 1

- [X] T004 [US1] Create `public/graph-data.js` exporting the fixed Cytoscape elements; implement `Causal Graph.Node.id`, `Causal Graph.Node.label`, `Causal Graph.Edge.id`, `Causal Graph.Edge.source`, and `Causal Graph.Edge.target` according to `data-model.md`.
- [X] T005 [P] [US1] Create `public/index.html` with a graph container whose ID is `causal-graph`, a screen-reader-only graph description, stylesheet and script references, and exactly three visible text items below the graph in the order and content required by `contracts/page-contract.md`; do not add a legend or extra caption below the graph.
- [X] T006 [P] [US1] Create `public/styles.css` with neutral node styling and responsive desktop/phone layout so the graph and three text items remain readable without horizontal scrolling.
- [X] T007 [P] [US1] Create `public/main.js` to initialize Cytoscape in the `#causal-graph` container from `public/graph-data.js` and the same-origin library build, apply the fixed preset positions, and disable node selection, dragging, panning, zooming, and click behavior.

**Checkpoint**: The page is independently usable; the graph, three requested text items, and responsive presentation are present, and the graph-input test passes.

---

## Phase 4: Polish & Cross-Cutting Concerns

**Purpose**: Perform the requested end-to-end validation without expanding automated test scope.

- [ ] T008 Run the single graph-input test and follow `specs/001-causal-graph-page/quickstart.md` to inspect `GET /` at desktop and phone widths, confirming the exact five edges, exactly three items below the graph, no graph-specific answer, and no graph controls.

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies; T001 provides Cytoscape.js for later tasks.
- **Foundational (Phase 2)**: T002 depends on T001 and enables same-origin delivery of the static UI and Cytoscape browser build.
- **User Story 1 (Phase 3)**: Depends on T001 and T002. Within the story, write T003 before T004 so the graph-input test initially fails; implement T004 before T007 because the browser renderer imports the shared graph data. T005, T006, and T007 can proceed in parallel after T004 because they modify different files and the container selector is fixed as `#causal-graph` in the page contract.
- **Polish (Phase 4)**: T008 depends on all User Story 1 tasks.

### User Story Dependencies

- **User Story 1 (P1)**: Depends on setup and foundational asset serving. There are no other user stories.

### Parallel Opportunities

- After T004 is complete, T005 (`public/index.html`), T006 (`public/styles.css`), and T007 (`public/main.js`) can be implemented in parallel; each owns a different file.
- No other phase has parallel tasks marked `[P]`.

## Parallel Example: User Story 1

After T004 is complete, these independent file tasks can run concurrently:

```text
T005 — Create public/index.html
T006 — Create public/styles.css
T007 — Create public/main.js
```

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete T001-T002 to make Cytoscape and same-origin assets available.
2. Add the one graph-model test (T003), then define the shared graph model (T004).
3. Implement the page, styling, and graph rendering (T005-T007).
4. Run the graph test and perform the desktop/phone validation in T008.

### Incremental Delivery

The feature contains one user story, so the MVP is the complete static graph page. Do not add adjustment-set selection, answer validation, extra content, or additional feature-specific tests.

## Notes

- Every implementation task has an explicit repository path.
- `[P]` marks only independent tasks that edit different files.
- The task list intentionally contains one feature-specific automated test, matching the user's requested scope.
