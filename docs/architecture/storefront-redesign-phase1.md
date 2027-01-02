# Storefront Redesign — Phase 1: Shared Data Contracts & Implementation Foundation

## 1. Verified Current Architecture Assessment

- **Frontend (`MysteriousZero/dawaza`):** SvelteKit + Svelte 5 (runes) + TypeScript (`strict: true`) + Tailwind CSS v4 + Bits UI + `lucide-svelte`, managed with Bun.
  - Design tokens live in `src/lib/styles/tokens.css` (`--color-brand-*`, `--color-surface-*`, `--storefront-accent*`).
  - Reusable primitives live in `src/lib/components/ui/` (`Badge`, `Button`, `Card`, `Dialog`, `Input`, `StateFeedback`).
  - API client (`src/lib/api/client.ts`) sends `credentials: 'include'`, attaches `X-XSRF-TOKEN` on unsafe methods, and normalizes `application/problem+json` into `ApiError`.
  - Dynamic storefront header (`feat/dynamic-pharmacy-storefront`, PR #7) switches header branding on `/pharmacy/[slug]` using `GET /api/v1/storefronts/{slug}/identity`.
- **Backend (`MysteriousZero/dawaza-backend`):** Java 25 + Spring Boot 4.2.1 + Spring Modulith 2.2.0 + PostgreSQL + Flyway (`ddl-auto=validate`) + OAuth2 Resource Server JWT.
  - Domain modules: `identity`, `pharmacy`, `storefront`, `catalog`, `order`, `payment`, `notification`, `audit`, plus open `platform` module.
  - `GET /api/v1/storefronts/{slug}/identity` and `PUT /api/v1/portal/storefront` are implemented in PR #10 (`feat/pharmacy-storefront-identity`) with `V2__pharmacy_storefront_identity.sql` (`pharmacies` and `storefront_configs`).
  - The `catalog` module currently contains only package boundaries (`api/`, `internal/`).

## 2. Canonical Proposed Data Contracts

All new fields are nullable or optional so the UI never fabricates missing regulatory, pharmacist, stock, or pricing data.

### Pharmacy Identity & Licence (`StorefrontIdentityV2`)

```ts
export type PharmacyType = 'RETAIL' | 'HOSPITAL' | 'IN_PATIENT';
export type SundayStatus = 'OPEN' | 'CLOSED' | 'BY_APPOINTMENT';

export interface PharmacyLicense {
	formType: string; // e.g., "Form 20", "Form 21", "Form 20B"
	licenseNumber: string;
}

export interface PharmacistInfo {
	name: string | null;
	qualification: string | null;
	registrationNumber: string | null;
	photoUrl: string | null;
}
```

- **Pharmacy fields:** `pharmacyId`, `slug`, `displayName`, `tagline`, `logoUrl`, `phone`, `address`, `stateCode`, `district`, `pharmacyType`, `operatingHours`, `sundayStatus`, `status`, `isVerified`, `stockLastUpdatedAt`.
- **Licence fields:** `licenseHolderName`, `licenses: PharmacyLicense[]`, `licensingAuthority`, `isVerified`, `verifiedAt`.
- **Pharmacist fields:** `pharmacist: PharmacistInfo | null`.

### Medicine Stock (`StorefrontStockResponse`)

```ts
export type StockAvailabilityStatus = 'IN_STOCK' | 'LOW_STOCK' | 'OUT_OF_STOCK';

export interface StorefrontStockItem {
	productId: string;
	name: string;
	brand: string | null;
	genericName: string | null;
	manufacturer: string | null;
	packSize: string;
	approvedImageUrl: string | null;
	availabilityStatus: StockAvailabilityStatus;
	stockQuantity: number | null;
	sellingPriceInr: number;
	mrpInr: number | null;
	requiresPrescription: boolean;
	ptrInr: number | null;
	ptcInr: number | null;
}
```

## 3. API Contract Boundaries

- `GET /api/v1/storefronts/{slug}/identity` remains the lightweight public identity, branding, and regulatory endpoint (extended in Phase 2 with phone, Sunday status, location/classification, multi-licence list, and pharmacist info).
- `GET /api/v1/storefronts/{slug}/stock` is introduced as a separate paginated, filterable resource (`?q=&availability=&page=&size=`) returning `lastUpdatedAt` and `StorefrontStockItem[]`.
- Separating `/identity` from `/stock` allows the header and `#licence` panel to cache independently (`max-age=60`) from frequently updated stock availability.

## 4. Backend Data-Model & Migration Plan

- **Extend `pharmacies` (`pharmacy` module):** Add `phone`, `state_code`, `district`, `pharmacy_type`, `sunday_status`, `license_holder_name`, `verified_at`, and `stock_last_updated_at`.
- **New `pharmacy_licenses` (`pharmacy` module):** `(id, pharmacy_id FK, form_type, license_number, created_at)` supporting multiple licences per pharmacy.
- **New `pharmacy_pharmacists` (`pharmacy` module):** `(id, pharmacy_id FK, full_name, qualification, registration_number, photo_url, is_primary, updated_at)`.
- **New `catalog_products` & `pharmacy_stock` (`catalog` module):**
  - `catalog_products`: `(id, name, brand, generic_name, manufacturer, pack_size, approved_image_url, requires_prescription)`
  - `pharmacy_stock`: `(id, pharmacy_id FK, product_id FK, availability_status, stock_quantity, selling_price_inr, mrp_inr, ptr_inr, ptc_inr, updated_at)`
  - `stock_update_logs`: `(id, pharmacy_id FK, updated_by_subject, updated_at)` for weekly stock-update tracking.
- Avoid unconditional database `CHECK` constraints for state-specific rules until legal review confirms exact UP enforcement rules.

## 5. Frontend Component Implementation Plan

Decompose `/pharmacy/[slug]` into focused, testable modules under `src/lib/domains/storefront/`:

1. **`StorefrontHeader` (in `(marketplace)/+layout.svelte`):** Single pharmacy name, `tel:` call link, Cart, and compact inline Mock badge.
2. **`StoreInfoBar.svelte`:** Compact 1-line store info (tagline, address, opening hours + Sunday status) and `Licensed Pharmacy` anchor badge (`href="#licence"`).
3. **`LicencePanel.svelte` (`id="licence"`):** Pharmacist photo (neutral fallback if missing), name, qualification, registration number, all licence numbers, licence holder, licensing authority, and verified date — rendering explicit `"Not provided"` states for missing fields.
4. **`MedicineStockSection.svelte` + `stockFilter.ts`:** Pure TypeScript filter/sort helpers (`filterStockItems(items, query, availability)`, `isStockStale(lastUpdatedAt, now)`) paired with `StockToolbar` (search `Input`, Filter button with active filter badge, Grid/List toggle), `MedicineGrid` (using `Card`), `MedicineList` (plain rows with thin dividers, no cards), and `StateFeedback` empty state.
5. **`RegulatoryDisclosureFooter.svelte`:** Kept outside customisable storefront sections.
6. **Deferred Admin UI (`StaleStockBanner.svelte`, `UpCounterPoster.svelte`):** Implemented only once auth/role context is available in `locals.session` / backend auth.

## 6. Dependencies & Unresolved Product Decisions

1. **PTR / PTC Visibility:** Confirm whether hospital/in-patient `ptrInr` and `ptcInr` are public on `/api/v1/storefronts/{slug}/stock` or restricted to authenticated/admin views.
2. **UP Legal Sign-Off:** Confirm exact Uttar Pradesh regulatory text and whether missing UP fields block storefront activation or display a compliance warning.
3. **QR Code Generation:** Decide between a minimal client-side SVG QR dependency (e.g., `qrcode`) vs backend-generated SVG for the printable counter poster.
4. **Monetary Representation:** Confirm whether `ProductSummary` continues with decimal `Inr` fields or migrates to integer `paise` across both repositories.
5. **Admin Role Detection:** Requires Phase 2 authentication/session wiring (`PHARMACY_OWNER` / `PLATFORM_ADMIN` role from backend JWT/cookie session).

## 7. Test Strategy

- **Frontend (Vitest):**
  - Pure unit tests for `filterStockItems` (combined name search + `ALL`/`IN_STOCK`/`LOW_STOCK`/`OUT_OF_STOCK`), `isStockStale` (>7 days), and UP/hospital conditional helpers.
  - Component/rendering tests for Grid/List switching, missing product images, missing licence/pharmacist fields, missing `lastUpdatedAt`, and keyboard/ARIA attributes (`aria-pressed`, `aria-expanded`, `tel:` href).
- **Backend (JUnit 5 + MockMvc + Testcontainers + Spring Modulith):**
  - `ModularityTests` verifying `pharmacy` ↔ `catalog` ↔ `storefront` boundaries.
  - `@WebMvcTest` for `/identity` and `/stock` query params, filtering, pagination, and RFC 9457 error responses.
  - Testcontainers PostgreSQL integration tests for Flyway migrations and multi-licence/stock persistence.

## 8. Recommended Implementation Sequence

1. **Resolve Decisions 1–4** (PTR/PTC policy, UP legal rules, QR approach, monetary units).
2. **Phase 2 (Backend):** Add Flyway migrations (`V3`), `catalog` stock model, extend `GET /api/v1/storefronts/{slug}/identity`, and implement `GET /api/v1/storefronts/{slug}/stock`.
3. **Phase 3 (Frontend):** Update TypeScript contracts and mocks, refactor header/store-info/licence-panel, and build the medicine stock search/filter/Grid-List UI.
4. **Phase 4 (Auth & Admin):** Wire authenticated session roles and add the >7-day stale-stock warning and printable UP counter poster.
5. **Phase 5 (E2E):** Verify live SvelteKit ↔ Spring Boot ↔ PostgreSQL flows.
