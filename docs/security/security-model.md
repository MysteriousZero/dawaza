# Security & Authorization Design

## 1. Frontend Security Boundaries (`MysteriousZero/dawaza`)

- **Database Isolation:** The SvelteKit frontend never accesses PostgreSQL directly; all data flows through REST APIs exposed by the separate Spring Boot backend.
- **Storefront Theming Safety:** Pharmacy storefront themes are restricted to validated presets or 6-digit hex colors mapped to controlled CSS custom properties (`src/lib/domains/storefront/theme.ts`), preventing arbitrary CSS injection.
- **Regulatory Integrity:** Mandatory pharmacy identity and regulatory disclosures are rendered outside the optional storefront component system.
- **Repository Security:** `main-protection` ruleset active on `main`, minimal CI `contents: read` permissions, `.env` gitignored, `.env.example` contains placeholders only.

## 2. Backend Security & Auth _(Reference — Separate Backend Repository)_

> **Repository Scope:** Authentication issuance, RBAC enforcement, tenant-scoped queries, prescription object-storage access control, and audit logging are implemented and owned by the **separate Java + Spring Boot backend repository (`MysteriousZero/dawaza-backend`)**.

### Confirmed Cross-Repo Auth & Access Contract

- **Authentication Transport:** Short-lived JWT access tokens + refresh tokens, delivered via **HTTP-only, Secure, SameSite=Lax cookies** (with `CookieCsrfTokenRepository` / `X-XSRF-TOKEN` CSRF protection on unsafe methods) for SvelteKit web sessions (`credentials: 'include'`) and **Bearer headers** (`Authorization: Bearer <jwt>`) for the future Android client.
- **RBAC Roles:** `CUSTOMER`, `PHARMACY_OWNER` (scoped to assigned `pharmacy_id`), `PHARMACIST` (scoped to assigned `pharmacy_id`), `PLATFORM_ADMIN`.
- **Prescription & PII Protection (DPDP Act, 2023):**
  - Store prescription images in a private object-storage bucket; serve only via short-lived pre-signed URLs to authorized `CUSTOMER` or assigned `PHARMACIST`.
  - Mask or omit prescription images from delivery-rider views.
  - Capture explicit, granular consent before prescription upload and retain statutory records (e.g., Schedule H1 for ≥ 3 years).
