# Quickstart: Causal Graph Explanation Page

## Prerequisites

- Node.js 24 and npm
- Dependencies installed from the repository lockfile
- A Linux-compatible shell, such as Ubuntu under WSL on Windows or Terminal on macOS

## Run the automated tests

```bash
npm ci
npm test
```

The suite retains the existing health-endpoint test and adds exactly one feature-specific
test. The new test verifies that the graph input passed to Cytoscape contains exactly the
five specified nodes and five directed edges; it does not test browser rendering. No other
automated tests are added for this feature. Verify actual rendering manually below.

## Run the website

```bash
npm run dev
```

Open `http://localhost:3000`.

## Validate the page

1. Confirm the graph shows X→A, A→Y, B→X, C→B, and C→Y.
2. Confirm exactly three text items appear below the graph: the general mathematical rule,
   its English explanation, and the prompt to find an adjustment set for X and Y.
3. Confirm no graph-specific adjustment answer, special node coloring, clickable nodes,
   adjustment input, or correctness checker is shown.
4. Inspect the page at desktop and narrow phone widths; confirm the graph and all three
   text items remain readable without horizontal scrolling.
