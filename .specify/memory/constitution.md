<!--
Sync Impact Report
Version change: unversioned scaffold → 1.0.0
Modified principles: unfilled scaffold → Causal Concepts Drive Gameplay; Audience-Appropriate Learning; Responsive Play; Major-Feature Testing; Simple, Readable Implementation
Added sections: Learning and Product Constraints; Development Workflow and Quality Gates
Removed sections: none
-->

# Causal Inference Game Constitution

## Core Principles

### I. Causal Concepts Drive Gameplay

Gameplay MUST teach causal inference, including the back-door criterion and do-calculus,
through meaningful player decisions. Rules and feedback MUST represent causal reasoning
accurately, including the distinction between observation and intervention. Fun mechanics
MUST reinforce rather than distort the concepts.

### II. Audience-Appropriate Learning

The game MUST assume basic probability knowledge, not prior expertise in causal inference.
New causal concepts and terminology MUST be introduced in context and explained sufficiently
for the player to use them. This keeps the game approachable without sacrificing accuracy.

### III. Responsive Play

The complete core game experience MUST be playable on both computer and phone screens.
Layouts, text, and controls MUST adapt to each screen size so that no core action depends on
a desktop-only interaction.

### IV. Major-Feature Testing

Tests MUST cover major features and critical player-facing behavior, especially where changes
could break core gameplay or learning outcomes. Tests are not required for every individual
function; test scope MUST remain focused on meaningful behavior and regressions.

### V. Simple, Readable Implementation

Code MUST favor clear, direct solutions that a human maintainer can understand and update.
Abstractions and dependencies MUST be introduced only when they materially improve the
design. This reduces the cost and risk of evolving the game.

## Learning and Product Constraints

The product is an educational game about causal inference. It MUST make core causal concepts
learnable through play, with examples and explanations suitable for a player who understands
basic probability. The game MUST support play on computer and phone screens; neither form
factor may be treated as an optional afterthought.

## Development Workflow and Quality Gates

Changes to major gameplay features MUST include focused tests for the affected player-facing
behavior. Changes affecting layout or interaction MUST be checked at computer and phone
screen sizes. Reviews MUST verify that educational explanations remain causally accurate,
the core experience remains playable on both screen sizes, and the implementation remains
clear enough to maintain.

## Governance

This constitution governs product and development decisions. Amendments MUST be reviewed,
documented in this file, and reflected in its version and last-amended date. Versioning
follows Semantic Versioning: MAJOR for incompatible changes to principles, MINOR for new or
materially expanded principles or sections, and PATCH for clarifications that do not change
requirements. Every change review MUST assess compliance with the principles and quality
gates above; any intentional exception MUST be documented and justified in the change review.

**Version**: 1.0.0 | **Ratified**: 2026-12-26 | **Last Amended**: 2026-12-26
