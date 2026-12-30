# Frontend Development Conventions (`MysteriousZero/dawaza`)

> **Repository Scope:** These conventions apply to the SvelteKit frontend repository. Java/Spring Boot formatting, static analysis, and database migration conventions belong to the **separate backend repository (name TBD)**.

## SvelteKit & TypeScript

- **Formatting & Linting:** Biome (`biome.json`) via `bun run format` and `bun run lint`.
- **Typechecking:** `svelte-check` via `bun run check`.
- **Runes:** Svelte 5 runes mode is enforced across project files (`vite.config.ts`).
- **Component Separation:** Generic UI primitives live in `src/lib/components/ui/`; business-specific components live in `src/lib/domains/`.
- **Imports & Routing:** Use `#lib/...` subpath imports and `$app/paths` `resolve(...)` for internal links.

## Naming Conventions

- **Svelte components:** `PascalCase.svelte`
- **TypeScript modules & tests:** `camelCase.ts` or `kebab-case.ts` (`*.test.ts` for unit tests)
- **ADRs:** `ADR-XXXX-short-kebab-title.md`

## API Integration & Error Handling

- All REST calls go through `src/lib/api/client.ts` and normalize errors into `ApiError` (`src/lib/api/errors.ts`).
- See [API Conventions](./api-conventions.md) for the shared `/api/v1` contract and RFC 7807 `ProblemDetail` expectations.

## Testing

- **Frontend unit tests:** Vitest (`bun run test`).
- **End-to-end tests:** Pending (to be evaluated once backend APIs are connected).

## Environment Configuration

- Use `.env.example` as the template for local `.env` files.
- Never commit `.env` files or real credentials.
