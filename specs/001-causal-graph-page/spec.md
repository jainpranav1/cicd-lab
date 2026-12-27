# Feature Specification: Causal Graph Explanation Page

**Feature Branch**: `feature/addInitialPage`

**Created**: 2026-12-26

**Status**: Draft

**Input**: User requested a static causal graph page and specified the graph X→A, A→Y, B→X, C→B, C→Y. The content below the graph is limited to a general mathematical back-door adjustment rule, its English explanation, and a prompt to find an adjustment set for X and Y; it must not reveal a valid set.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Understand a Back-Door Adjustment (Priority: P1)

A learner opens the page, reviews a causal graph and the general back-door adjustment rule, then considers the stated problem of finding an adjustment set for X and Y.

**Why this priority**: The graph and concise explanatory text present the causal-inference problem the page is intended to teach.

**Independent Test**: Open the page and confirm it shows the specified graph, exactly three requested text items, and no answer or interaction for selecting or checking an adjustment set.

**Acceptance Scenarios**:

1. **Given** the learner opens the page, **When** the graph is displayed, **Then** it shows exactly the nodes X, A, Y, B, and C, with directed edges X→A, A→Y, B→X, C→B, and C→Y.
2. **Given** the graph is displayed, **When** the learner reads the content below it, **Then** it consists of exactly three items: the general mathematical back-door adjustment rule, the same rule in English, and the specific problem of finding an adjustment set for X and Y.
3. **Given** the learner reads the general-rule items, **When** they consider the graph, **Then** neither item identifies or implies a specific sufficient adjustment set for this graph.
4. **Given** the learner reads the problem statement, **When** they consider the graph, **Then** it asks them to find a set for estimating the effect of intervening on X on Y without providing or checking an answer.
5. **Given** the learner views the graph, **When** they use the page, **Then** nodes have no special coloring and the graph provides no node-click interaction, adjustment-set entry, or correctness checking.
6. **Given** the learner views the page on a computer or phone screen, **When** the graph and the three text items are displayed, **Then** all five nodes, their directed edges, and all three items remain readable and available.

### Edge Cases

- At narrow screen widths, all five node labels, arrows, and the mathematical rule remain legible without requiring horizontal scrolling.
- If the graph cannot be rendered visually, the causal relationships and labels remain available in an accessible textual description.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: The website MUST provide one page displaying the specified causal graph and its back-door adjustment problem.
- **FR-002**: The graph MUST show exactly five labeled nodes: X, A, Y, B, and C.
- **FR-003**: The graph MUST show exactly the directed edges X→A, A→Y, B→X, C→B, and C→Y.
- **FR-004**: Below the graph, the page MUST contain exactly three explanatory items, in this order: the general mathematical back-door adjustment rule, its English explanation, and the specific problem statement for X and Y.
- **FR-005**: The mathematical rule MUST express adjustment of the interventional distribution using a set S that contains no descendants of X and blocks every path between X and Y that starts with an arrow into X. For example: P(Y | do(X=x)) = ∫ P(Y | X=x, S=s) dP(s), for a valid back-door adjustment set S.
- **FR-006**: The English rule MUST explain that a valid adjustment set contains no descendants of X and blocks every path from X to Y that begins with an arrow into X; it MUST NOT identify a sufficient set for the displayed graph.
- **FR-007**: The specific problem statement MUST ask the learner to find an adjustment set for estimating the causal effect of intervening on X on Y, without stating or hinting at a valid set.
- **FR-008**: The page MUST NOT add explanatory text, a legend, or a caption below the graph beyond the three specified items.
- **FR-009**: The graph MUST use no special node coloring and MUST NOT make nodes clickable.
- **FR-010**: The page MUST NOT provide controls to enter or select an adjustment set or check its correctness.
- **FR-011**: The graph and three text items MUST remain readable on computer and phone screens.
- **FR-012**: The graph's node labels and directed relationships MUST also be available in an accessible textual description that does not add a fourth visible text item below the graph.

### Key Entities

- **Causal graph**: The fixed directed acyclic graph with nodes X, A, Y, B, and C and the relationships X→A, A→Y, B→X, C→B, and C→Y.
- **Intervention variable (X)**: The variable whose causal effect on Y is the subject of the problem.
- **Outcome (Y)**: The outcome variable in the problem.
- **Candidate adjustment set (S)**: A general set of variables evaluated against the back-door criterion; the page asks the learner to find a valid set but does not provide or check one.
- **Back-door adjustment rule**: The general criterion and probability expression for identifying a valid adjustment set and estimating an interventional distribution.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: A reader can identify all five node labels and all five directed edges from the page's graph or its accessible text description.
- **SC-002**: The content below the graph contains exactly three items in the specified order and no additional legend, caption, or explanation.
- **SC-003**: The mathematical and English rule items describe the back-door criterion generally and do not identify a valid set for the displayed graph.
- **SC-004**: The specific problem item asks for an adjustment set for X and Y without giving or checking an answer.
- **SC-005**: At common computer and phone screen sizes, the graph and all three complete text items are available without horizontal scrolling.
- **SC-006**: No node coloring, graph interaction, adjustment-set input, or correctness-checking control is present.

## Assumptions

- The graph uses exactly the directed edges supplied by the user; no additional causal relationships are implied.
- The probability formula uses a generic set S and is stated for a set satisfying the back-door criterion; the explanation does not solve the graph-specific problem.
- The graph is illustrative and fixed; users do not edit it or supply data.
- “Phone screen” and “computer screen” require responsive, readable presentation; no specific device dimensions are mandated.
