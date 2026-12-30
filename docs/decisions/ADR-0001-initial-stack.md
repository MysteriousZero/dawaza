# ADR-0001: Two-Repository Architecture and Initial Technology Stack

- **Status:** Accepted
- **Scope:** Cross-Repository
- **Date:** 2026-12-30

## Context

Dawaza requires a multi-pharmacy online marketplace with a customer storefront experience, pharmacy owner portal, platform administration, and future Android client support.

## Decision

- **Repository Split:** Dawaza uses two independent repositories:
  - **Frontend (`MysteriousZero/dawaza`):** SvelteKit + Svelte 5 + TypeScript, using Bun as the package manager/runtime, Tailwind CSS v4, Bits UI, `lucide-svelte`, and Biome.
  - **Backend (Separate repository — name TBD):** Java + Spring Boot structured initially as a modular monolith, backed by PostgreSQL.
- **Communication:** Independent frontend and backend applications communicating exclusively via REST APIs.
- **Future Evolution:** Performance-sensitive backend modules may be extracted into Go later if justified by measured bottlenecks.

## Consequences

- Frontend and backend have independent CI/CD pipelines, release cadences, and repository conventions.
- Shared REST API contracts (`/api/v1`) and error formats serve both `MysteriousZero/dawaza` and the future Android application.
- Backend-only implementation decisions (Java tooling, database migrations, Spring module internals) will be owned by the separate backend repository.
