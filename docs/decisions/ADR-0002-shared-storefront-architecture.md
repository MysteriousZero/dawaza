# ADR-0002: Shared Config-Driven Storefront Architecture

- **Status:** Accepted
- **Scope:** Cross-Repository (Frontend Renderer + Backend Config Contract)
- **Date:** 2026-12-30

## Context

Each licensed pharmacy on Dawaza requires a branded, customisable homepage (`/pharmacy/[slug]`) without building or deploying separate frontend applications per pharmacy, while ensuring regulatory disclosures can never be hidden.

## Decision

- All pharmacy storefronts are rendered by a single shared SvelteKit storefront shell (`StorefrontShell.svelte` + `StorefrontRenderer.svelte`) in `MysteriousZero/dawaza`, driven by a typed `StorefrontConfig` payload from the backend API.
- Theme customisation is restricted to validated presets or 6-digit hex colors mapped to controlled CSS custom properties (`--storefront-*`).
- Mandatory pharmacy identity (`PharmacyIdentityBar`) and regulatory disclosures (`RegulatoryDisclosureFooter`) are rendered outside the customisable `sections` array and cannot be removed or treated as paid components.

## Consequences

- Adding new storefront section types requires coordinating the shared `StorefrontConfig` contract between the backend component catalogue and the frontend renderer.
- Regulatory compliance is enforced structurally rather than relying on pharmacy owner configuration.
