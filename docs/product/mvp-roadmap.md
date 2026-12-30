# Initial MVP Roadmap

> **Note:** Phases below are proposed for planning and require stakeholder confirmation before scheduling. Backend milestones are implemented in the separate Java + Spring Boot repository (name TBD) and integrated with `MysteriousZero/dawaza` via `/api/v1` REST contracts.

## Phase 1: Frontend Foundation _(Completed in `MysteriousZero/dawaza`)_

- SvelteKit + Svelte 5 + TypeScript + Bun setup, Tailwind v4 + Bits UI design system, independent route groups (`(marketplace)`, `(portal)`, `(admin)`), shared config-driven storefront shell with mandatory disclosures, and typed API client boundary with mocks.

## Phase 2: Backend Foundation, Auth & Discovery _(Proposed MVP Core)_

- **Backend Repo:** Initialize Java + Spring Boot modular monolith, PostgreSQL, auth/RBAC (`CUSTOMER`, `PHARMACY_OWNER`, `PHARMACIST`, `PLATFORM_ADMIN`), pharmacy onboarding/verification, and public read APIs.
- **Frontend Repo:** Connect auth/session flows, route guards for `/portal` and `/admin`, and replace mock marketplace/storefront reads with live `/api/v1` calls.

## Phase 3: Storefront Customisation & Component Catalogue _(Proposed MVP Differentiator)_

- **Backend Repo:** Component catalogue, availability/pricing rules, and draft/published storefront config APIs.
- **Frontend Repo:** Pharmacy Portal homepage builder (add, remove, reorder, configure, preview, draft/publish).

## Phase 4: Catalogue, Cart, Rx Verification & Orders _(Proposed MVP Commerce)_

- **Backend Repo:** Inventory/batch/MRP management, single-pharmacy cart & order state machine, prescription upload pre-signed URLs, pharmacist Rx review, Schedule H1 register, payment gateway, and notifications.
- **Frontend Repo:** Cart, checkout, prescription upload UI, order tracking, and pharmacist Rx review queue in `/portal`.

## Post-MVP Enhancements (Deferred)

- Schedule X support (pending legal review).
- Multi-pharmacy split-cart checkout.
- 3PL hyperlocal delivery partner integrations.
- Dedicated Android application consuming the same REST APIs.
- Extraction of high-throughput backend modules into Go if measured load justifies it.
