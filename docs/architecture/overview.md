# System Architecture Overview

## Two-Repository Architecture (Confirmed)

Dawaza is built as **two independent repositories** communicating exclusively over REST APIs:

| Repository                                   | Stack                                            | Responsibilities                                                                                                                                                                    |
| -------------------------------------------- | ------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Frontend (`MysteriousZero/dawaza`)**       | SvelteKit, Svelte 5, TypeScript, Bun             | Customer marketplace, shared config-driven pharmacy storefronts (`/pharmacy/[slug]`), Pharmacy Portal UI (`/portal`), Platform Admin UI (`/admin`), and typed REST client boundary. |
| **Backend (Separate repository — name TBD)** | Java, Spring Boot (modular monolith), PostgreSQL | Domain business logic, PostgreSQL persistence & migrations, authentication/RBAC, prescription & regulatory compliance, and REST APIs (also consumed by the future Android app).     |

- **No Direct DB Access:** The SvelteKit frontend never connects to PostgreSQL directly.
- **Storefront Model:** All pharmacy storefronts share a single config-driven renderer in `MysteriousZero/dawaza` backed by `StorefrontConfig` payloads from the backend. Mandatory pharmacy identity and regulatory disclosures remain outside the customisable section catalogue.
- **Future Evolution:** Performance-sensitive backend modules may be extracted into Go later based on measured production bottlenecks.

## Documentation Ownership Across Repositories

- **Retained in `MysteriousZero/dawaza`:** Product requirements, MVP roadmap, cross-repo ADRs, shared API contracts & error conventions, and frontend architecture/setup/conventions.
- **Intended for the Future Backend Repository (retained here only as initial reference):** Backend module boundaries, PostgreSQL schema & Flyway migrations, backend auth/RBAC implementation, tenant isolation queries, backend security model, and Java/Spring Boot testing & development conventions.
