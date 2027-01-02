# API Conventions

All REST endpoints are served by the Spring Boot backend under `/api/v1` and consumed by both the SvelteKit frontend and the future Android application.

## General Conventions

- **URLs & Versioning:** `/api/v1/<resource>` using plural kebab-case nouns (e.g., `/api/v1/storefronts/{slug}/identity`, `/api/v1/storefronts/{slug}/stock`).
- **JSON Field Naming:** `camelCase` consistently across request and response payloads; ISO-8601 UTC timestamps (`2027-01-02T17:30:00Z`).
- **Currency:** Existing frontend types (`ProductSummary`) use INR decimal numbers (`priceInr`, `mrpInr`). Standardizing on integer minor units (`paise`) vs decimal INR is tracked for finalization before Phase 4 checkout/payments.
- **Pagination:** Offset pagination (`?page=0&size=20`) with `page`, `size`, `totalElements`, `totalPages` metadata.
- **Idempotency:** `Idempotency-Key` header required on future order creation and payment initiation endpoints.

## Storefront Identity Contract

### `GET /api/v1/storefronts/{slug}/identity`

- **Status:** Base contract implemented in `dawaza-backend` PR #10 (`feat/pharmacy-storefront-identity`) and consumed by `dawaza` PR #7 (`feat/dynamic-pharmacy-storefront`).
- **Parameters:** `slug` (path, case-insensitive lookup).
- **Caching:** `Cache-Control: public, max-age=60, stale-while-revalidate=300`.
- **Current Response Fields (PR #10):**
  - `pharmacyId` (`UUID`), `slug`, `displayName`, `tagline`, `logoUrl` (nullable), `status` (`ACTIVE | INACTIVE | SUSPENDED`), `isVerified`
  - `branding`: `{ preset, accentHex, navLinks }`
  - `regulatory`: `{ licenseNumber, licensingAuthority, supervisingPharmacist, address, operatingHours }`
- **Planned Phase 2 Extensions (Storefront Redesign):**
  - Pharmacy: `phone`, `stateCode`, `district`, `pharmacyType` (`RETAIL | HOSPITAL | IN_PATIENT`), `sundayStatus` (`OPEN | CLOSED | BY_APPOINTMENT`), `stockLastUpdatedAt` (ISO-8601, nullable)
  - Licence: `licenseHolderName`, `licenses` (`[{ formType, licenseNumber }]`), `verifiedAt` (ISO-8601, nullable)
  - Pharmacist: `pharmacist: { name, qualification, registrationNumber, photoUrl }` (all nullable when unverified/missing)
- **Error Responses (RFC 9457):**
  - `404 Not Found` (`urn:dawaza:problem:storefront-not-found`) — unknown `slug`
  - `503 Service Unavailable` (`urn:dawaza:problem:storefront-unavailable`) — `INACTIVE` or `SUSPENDED` pharmacy

### `PUT /api/v1/portal/storefront`

- **Status:** Implemented in `dawaza-backend` PR #10.
- **Authorization:** Requires `PHARMACY_OWNER` role; ownership derived from JWT `sub` + `pharmacy_id` claim (never from request body).
- **Validation:** `logoUrl` (`http(s)://`), `preset` (`teal | emerald | indigo | amber | slate`), `accentHex` (`#RRGGBB`), `navLinks` (max 4, `#anchor` or `/pharmacy/{slug}` paths only).

## Storefront Medicine Stock Contract (Planned — Phase 2)

### `GET /api/v1/storefronts/{slug}/stock`

- **Query Parameters:**
  - `q` (optional string) — case-insensitive medicine name search
  - `availability` (optional enum: `ALL | IN_STOCK | LOW_STOCK | OUT_OF_STOCK`, default `ALL`)
  - `page` (optional int, default `0`), `size` (optional int, default `24`, max `100`)
- **Response (`StorefrontStockResponse`):**
  - `pharmacyId`, `slug`, `lastUpdatedAt` (ISO-8601, nullable)
  - `items`: `[{ productId, name, brand, genericName, manufacturer, packSize, approvedImageUrl, availabilityStatus, stockQuantity, sellingPriceInr, mrpInr, requiresPrescription, ptrInr, ptcInr }]`
  - `page`, `size`, `totalElements`, `totalPages`
- **Public vs Restricted Fields:**
  - `ptrInr` / `ptcInr` (hospital / in-patient pricing) are nullable and omitted unless explicitly enabled by product/access policy.
- **Error Responses:** `404 storefront-not-found`, `503 storefront-unavailable`, `400 validation-failed` (invalid `availability` or `size`).

## Error Handling (RFC 9457 `ProblemDetail`)

Spring Boot emits **RFC 9457** (`application/problem+json`) natively via `ProblemDetail`:

```json
{
	"type": "urn:dawaza:problem:storefront-not-found",
	"title": "Storefront Not Found",
	"status": 404,
	"detail": "No pharmacy storefront was found for slug 'unknown-pharmacy'.",
	"timestamp": "2027-01-02T17:30:00Z"
}
```

The frontend `apiRequest` client (`src/lib/api/client.ts`) parses both `application/json` and `application/problem+json` responses, sends `credentials: 'include'` plus `X-XSRF-TOKEN` on unsafe HTTP methods, and normalizes error responses into `ApiError` (`src/lib/api/errors.ts`).
