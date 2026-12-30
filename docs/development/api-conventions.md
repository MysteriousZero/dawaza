# API Conventions

All REST endpoints are served by the Spring Boot backend under `/api/v1` and consumed by both the SvelteKit frontend and the future Android application.

## General Conventions (Recommended Defaults — Pending Confirmation)

- **URLs & Versioning:** `/api/v1/<resource>` using plural kebab-case nouns (e.g., `/api/v1/storefronts/{slug}`, `/api/v1/portal/orders`).
- **JSON Field Naming:** `camelCase` consistently across request and response payloads; ISO-8601 UTC timestamps (`2026-12-30T15:30:00Z`).
- **Currency:** Minor units or explicit decimal/currency fields (e.g., `priceInr` / `amountPaise` — _exact representation to be finalized before Phase 4_).
- **Pagination:** Offset pagination (`?page=0&size=20`) for admin/portal tables; cursor pagination option later for high-volume feeds.
- **Idempotency:** `Idempotency-Key` header required on order creation and payment initiation endpoints.

## Error Handling (RFC 9457 / RFC 7807 `ProblemDetail`)

Spring Boot supports **RFC 9457** (`application/problem+json`) natively via `ProblemDetail`:

```json
{
	"type": "urn:dawaza:problem:pharmacy-not-found",
	"title": "Pharmacy Not Found",
	"status": 404,
	"detail": "No active pharmacy storefront exists for slug 'unknown-pharmacy'.",
	"timestamp": "2026-12-30T15:30:00Z"
}
```

The frontend `apiRequest` client (`src/lib/api/client.ts`) parses both `application/json` and `application/problem+json` responses, sends `credentials: 'include'` plus `X-XSRF-TOKEN` on unsafe HTTP methods, and normalizes error responses into `ApiError` (`src/lib/api/errors.ts`).
