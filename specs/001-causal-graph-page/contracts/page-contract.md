# Page Contract: Causal Graph Explanation Page

## Route

- `GET /` serves the causal graph page as HTML.
- The page's Cytoscape container has the ID `causal-graph`; the browser initializer targets it using `#causal-graph`.
- The page loads its stylesheet, plain JavaScript, shared graph data, and Cytoscape.js
  from same-origin static asset paths.
- No new JSON endpoint or external service is introduced.

## Graph

- The graph contains nodes X, A, Y, B, and C.
- It contains directed edges X→A, A→Y, B→X, C→B, and C→Y.
- Node labels are visible and available to assistive technology together with a textual
  description of the relationships.
- Nodes use a uniform, neutral style; no role or adjustment-set coloring is applied.
- The graph has no click handlers, selection, dragging, panning, or zoom controls.

## Content

Immediately below the graph, exactly three visible content items appear in this order:

1. The general back-door adjustment rule in probability notation.
2. The same general rule in English.
3. A prompt to find an adjustment set for X and Y.

The text does not supply or hint at a valid set for this graph. There are no extra graph
legends, captions, explanatory blocks, inputs, or answer-checking controls below the graph.

## Responsive Behavior

The graph and all three content items remain readable at desktop and phone widths without
horizontal scrolling.
