# PRODUCT_FRAMEWORK.md
## Freedeon — Design Discipline

---

### Scope

This framework governs product evolution.
It does not define ontology, Engine behavior, or implementation details.
It defines how decisions across those layers are evaluated.

---

### Prologue

A design philosophy becomes a design discipline when it can be proven wrong.

The fifth question of this framework closes the loop. Every product decision remains incomplete until there is a way to verify whether it produced the intended effect.

This document does not exist to inspire. It exists to discipline.

---

### North Star

**Increase the probability of self-discovery.**

Describes the effect the system intends to favour.
Independent of technology, interface, or implementation.

---

### Product Goal

**Enable self-discovery through interaction.**

Answers a different question than the North Star.
The North Star asks: what effect do we want to favour?
The Product Goal asks: what does the product do?

---

### Principles

**Product Principle**
Every feature should increase the probability of self-discovery.

This converts a vision into a decision filter.
It does not say what to build. It says how to evaluate what to build.

**Design Principle**
Small improvements create evidence. Large redesigns create uncertainty.

This is not an inspirational phrase. It is the methodology that validated Phase 16.
Reachability and Discoverability were not sealed because they sounded right.
They were sealed after observable behaviour confirmed the separation.

**Architecture Principle**
Each layer has a single responsibility. No layer should assume the responsibility of another.

- The ontology defines.
- The Engine implements.
- The Environment exposes.
- Interaction occurs.
- Discovery belongs to the visitor.

---

### Design Constraint

The system may expose evidence.
The Engine may enforce consistency.
The Environment may improve exploration.
Discovery belongs to the visitor.

This section does not say what to build.
It says what no layer is permitted to do.
Constraints tend to outlast solutions.

---

### Working Method

The unit of work is a hypothesis.
Everything else organises itself around it.

```
Hypothesis
    ↓
Experiment
    ↓
Intervention
    ↓
Observation
    ↓
Evidence
    ↓
Decision
    ↓
Log
```

The Decision is not the starting point. It is the knowledge the experiment produced.
The next hypothesis emerges from that knowledge — not from a roadmap.

We are not looking for missing features.
We are looking for surviving misconceptions.

Each session begins with two questions:
- What hypothesis are we testing today?
- What is the smallest intervention that could invalidate it?

Each session ends with one question:
- What uncertainty is smaller now than it was this morning?

If that question has a clear answer, the session produced value.
If it doesn't, the hypothesis was probably too broad or the experiment too diffuse.

Features are outputs. Reduced uncertainty is progress.

---

### Decision Framework

Apply in order before any feature becomes code:

1. Is it coherent with the ontology?
2. Can the Engine implement it consistently?
3. Does it improve the exploration environment?
4. Does it increase the probability of self-discovery?
5. Can the effect be verified?
6. *(optional)* Which incorrect hypothesis does this feature eliminate?

No decision is complete until question 5 has an answer.
Question 6 is not required — but it forces thinking from the visitor's perspective, not the system's.

---

### Architecture

```
Ontology
    ↓
Knowledge Space
    ↓
Engine
    ↓
Environment
    ↓
Interaction
    ↓
Discovery Space
    ↓
Self-Discovery
```

Each transition changes responsibility.
The final discovery belongs exclusively to the visitor — not to the system.

---

### Distinction States *(Working Model — validated by practice, not declared)*

Two orthogonal axes describe the same system from different angles.

**Structural axis** — who is responsible for each transformation:
```
Ontology → Engine → Product → Visitor
```

**Dynamic axis** — what state has a distinction reached:
```
Designed → Operational → Perceivable → Discovered
```

These axes cross over the same object: the distinction.
Each layer adds exactly one property to a distinction that already existed.

| Layer | Action | Distinction acquires |
|---|---|---|
| Ontology | Defines | Explicit existence |
| Engine | Enforces | Behavioural preservation |
| Product | Creates interactions through which operational distinctions *may* become perceivable | Experiential accessibility |
| Visitor | Discovers | Personal integration |

The "may" matters. Product never completes the transition. It creates conditions for the transition to become possible. Discovery belongs to the visitor.

A discovered distinction is knowledge.
An operationalized distinction is architecture.
A perceivable distinction is experience.

**Capability definition**
A capability is a behaviour that becomes possible because the system now operationalizes a distinction it previously collapsed.

**Evaluation criterion for experiments**
Not: *was the hypothesis correct?*
But: *what distinction became operationalized after this experiment?*
If the answer is "none," no new capability emerged.

*This model gains authority only if it continues to naturally organise H002, H006, H014 and beyond — not because it is convincing today.*

---

### Coevolution Cycle

Two cycles couple at exactly two points: the Product (where design meets the visitor) and the Team (where learning returns to intention).

**Design cycle** — knowledge flows from intention toward implementation:
```
Team → Ontology → Engine → Product
```

**Discovery cycle** — knowledge flows from experience toward the designer:
```
Product → Visitor → Experiment → Evidence → Learning → Discovery Patterns → Emergent Principles → Team
```

**Three states of knowledge**

| State | Source | Example |
|---|---|---|
| Designed | Team intention | Ontology, Product Framework |
| Emergent | Observed experience | Discovery Patterns, Emergent Principles |
| Integrated | Explicit team decision | Emergent principle accepted into Ontology |

Designed knowledge and emergent knowledge must never be mixed prematurely — but must feed each other continuously.

**Integration rule**
An Emergent Design Principle never modifies the Ontology or Product Framework automatically.
Integration is an explicit design act, not a consequence of learning.
Some patterns will be local. Some temporary. Some context-dependent.
The team decides which ones have survived enough evidence to return to the design cycle.

---

### Note

This document does not define the world.
It defines how we evolve the world.

It does not compete with the ontology. It protects it.

---

### Epilogue

The purpose of this framework is not to guarantee that every decision is correct.
Its purpose is to ensure that every decision can be questioned, tested, and improved.

A product evolves through evidence.
Not certainty.
