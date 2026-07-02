# PRODUCT_FRAMEWORK_LOG.md
## Freedeon — Hypothesis Log

The unit of work is a hypothesis.
This log records hypotheses, the experiments that tested them, and the decisions that emerged from the evidence.

Sealing the framework requires evidence, not elapsed time.

---

### Template

```
Hypothesis #NNN
Date:
Statement: [what we believe to be true about how the interface is perceived]
Experiment: [the smallest intervention that could invalidate the hypothesis]
Observation: [what actually happened]
Evidence: [does the hypothesis survive?]
Decision: [what we now know]
Next hypothesis unlocked:
```

---

<!-- Hypotheses begin below this line -->

---

### Hypothesis 001 — Invariant Territory

**Date:** 2026-06-29
**Status:** In progress

**Distinction state**
```
Distinction:          Territory ↔ Observer
Designed:             ✓
Operational:          ✓
Perceivable:          ✗
Discovered:           ?
Current bottleneck:   Operational → Perceivable
```

**Statement**
The current interface provides enough visual evidence for a reasonable visitor to believe the territory changed when the Explorer changed.

**Product Goal**
Make the "the territory changed" hypothesis visually unsustainable.
Not "show invariance." Eliminate the evidence that lets the wrong explanation persist.

**Question 6 — unjustified inference eliminated**
*"The map changed when I changed the Explorer."*
While that inference is compatible with the interface, the deeper discovery cannot emerge.
The experiment succeeds when the interface contradicts that inference without saying a word.

**Framework questions**
1. Coherent with ontology? Yes. The territory is a property of the State Space, not of the Explorer. Invariance is structural.
2. Engine implements consistently? Yes. `transitions` and `states` do not depend on which EON is selected.
3. Improves exploration environment? Yes. Removing visual evidence that contradicts invariance reduces cognitive load before discovery.
4. Increases probability of self-discovery? Yes. If the interface stops sustaining the wrong hypothesis, the visitor must construct a new one.
5. Can the effect be verified? Yes — two stages.

**Internal Verification — TIV (Territory Invariance Visibility)**
Property of the product. Evaluable without users.

- [ ] Layout invariant when Explorer changes
- [ ] Topology invariant when Explorer changes
- [ ] Only observable states change (node colours, result panel)
- [ ] No misleading motion that suggests the territory changed

TIV = PASS when all four hold. The interface is then ready to test with visitors.

**External Verification — TSR (Territory Stability Recognition)**
Evaluable only after TIV passes.

Question: *Did the territory change?*
Expected: majority answers No.

TSR = PASS when majority answers No.

**Validation chain**
```
Product → TIV → Visitor → TSR → North Star → Self-discovery
```

**Evidence**
Pending. To be recorded after TIV and TSR are run.

**Decision**
Pending.

**Next hypothesis unlocked**
→ Hypothesis 002

---

### Hypothesis 002 — Different Observer

**Status:** Pending H001 evidence

**Statement**
Once the visitor has confirmed the territory did not change, the interface does not yet make it obvious that the Observer changed.

*If the territory didn't change… what did?*
That question is not answered here. It is the entry point to H002.

---

### Hypothesis 003 — Why?

**Status:** Pending H002 evidence

**Statement**
The interface does not yet create conditions for the visitor to ask why different Observers produce different results.

---

### Hypothesis 004 — Reachability vs Discoverability

**Status:** Pending H003 evidence

**Statement**
The result panel does not yet make the distinction between Reachability and Discoverability legible without explanation.

---

### Hypothesis 005 — Observable States Direct Attention

**Status:** Pending H004 evidence

**Statement**
Observable state changes do not yet direct visitor attention toward the property that actually changed (the Observer, not the territory).

---

<!-- Each hypothesis emerges from the evidence of the previous one, not from a roadmap. -->
