# Data Model: Causal Graph Explanation Page

## Causal Graph

The page uses one fixed directed acyclic graph. It has no user-editable state and is not
persisted.

### Nodes

| ID | Display label |
|---|---|
| `x` | X |
| `a` | A |
| `y` | Y |
| `b` | B |
| `c` | C |

Each node has a unique ID and a label matching the uppercase graph variable. Nodes do not
carry role or adjustment-set classes.

### Directed Edges

| Edge ID | Source | Target | Display direction |
|---|---|---|---|
| `x-a` | `x` | `a` | X→A |
| `a-y` | `a` | `y` | A→Y |
| `b-x` | `b` | `x` | B→X |
| `c-b` | `c` | `b` | C→B |
| `c-y` | `c` | `y` | C→Y |

Edge IDs are unique. Every source and target must refer to a node in the graph.

## Page Content

The visible content below the graph consists of exactly these three items, in order:

1. **General mathematical rule**: For a valid adjustment set S,
   `P(Y | do(X=x)) = ∫ P(Y | X=x, S=s) dP(s)`. S contains no descendants of X and blocks
   every path from X to Y whose first edge points into X.
2. **General English rule**: To estimate the effect of setting X to x on Y, adjust for a
   set S that includes no descendants of X and blocks every path from X to Y that begins
   with an arrow into X; average outcomes across S using its natural distribution.
3. **Specific problem**: Ask the learner to find an adjustment set for estimating the
   causal effect of intervening on X on Y in the displayed graph.

The two rule items remain general and do not identify or hint at a graph-specific valid
adjustment set.

## Lifecycle and State

- The graph is initialized from the fixed data when the page loads.
- There are no graph-editing, adjustment-selection, or answer-checking state transitions.
- No graph data or learner response is saved.
