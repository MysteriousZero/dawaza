# Architecture Decision Records (ADRs)

Architecture decisions are recorded sequentially using the naming convention:

```text
ADR-0001-short-title.md
```

Each ADR explicitly states its **Scope**:

- **Cross-Repository** — Affects both `MysteriousZero/dawaza` (frontend) and the separate backend repository (name TBD).
- **Frontend** — Specific to `MysteriousZero/dawaza`.
- **Backend (Separate Repo)** — Specific to the Java + Spring Boot backend repository (authored and owned there).

## Status Values

- **Proposed** — Under discussion.
- **Accepted** — Confirmed and active.
- **Deprecated / Superseded** — Replaced by a newer ADR.

## Template

```markdown
# ADR-XXXX: Title

- **Status:** Proposed | Accepted | Superseded
- **Scope:** Cross-Repository | Frontend | Backend (Separate Repo)
- **Date:** YYYY-MM-DD

## Context

What problem or decision is being addressed?

## Decision

What was decided?

## Consequences

What trade-offs or follow-up work result from this decision?
```
