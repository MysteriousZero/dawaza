# Dawaza — Multi-Pharmacy Marketplace Frontend

Frontend application for **Dawaza**, built with **SvelteKit**, **Svelte 5**, **TypeScript**, **Tailwind CSS v4**, **Bits UI**, and **lucide-svelte**, managed with **Bun**.

It communicates with a separate **Java + Spring Boot** REST backend (backed by PostgreSQL) and never accesses the database directly.

## Architecture Overview

- **`src/routes/(marketplace)/`** — Customer-facing marketplace (`/`) and shared config-driven pharmacy storefronts (`/pharmacy/[slug]`).
- **`src/routes/(portal)/`** — Logically independent Pharmacy Owner Portal (`/portal`).
- **`src/routes/(admin)/`** — Logically independent Platform Administration shell (`/admin`).
- **`src/lib/components/ui/`** — Generic, reusable design-system primitives (`Button`, `Badge`, `Card`, `Dialog`, `Input`, `StateFeedback`).
- **`src/lib/domains/`** — Business-specific components (`marketplace/`, `storefront/`). Mandatory pharmacy identity and regulatory disclosures are rendered outside the customisable section system.
- **`src/lib/api/`** — Minimal typed REST client boundary (`client.ts`, `errors.ts`, `config.ts`, `marketplace.ts`) with isolated temporary mocks (`mocks/`).

## Prerequisites

- [Bun](https://bun.sh/) (`1.5.0` or compatible)

## Installation

```bash
bun install
```

## Environment Variables

Copy `.env.example` to `.env` and adjust as needed:

```bash
cp .env.example .env
```

| Variable              | Default                        | Description                                 |
| --------------------- | ------------------------------ | ------------------------------------------- |
| `PUBLIC_API_BASE_URL` | `http://localhost:8080/api/v1` | Base URL for the Spring Boot REST API       |
| `PUBLIC_USE_MOCKS`    | `true`                         | Uses isolated Phase 1 mock data when `true` |

## Development Commands

```bash
# Start local development server
bun run dev

# Format code with Biome
bun run format

# Check formatting and lint rules with Biome
bun run lint

# Run SvelteKit sync + TypeScript/Svelte typechecking
bun run check

# Run unit tests (Vitest)
bun run test

# Create production build
bun run build
```
