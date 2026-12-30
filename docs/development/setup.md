# Local Development Setup (`MysteriousZero/dawaza`)

This repository contains the **SvelteKit + Svelte 5 + TypeScript** frontend only. The Java + Spring Boot backend lives in a separate repository (name TBD).

## Prerequisites

- [Bun](https://bun.sh/) (`1.5.0` or compatible)

## Frontend Setup

```bash
bun install
cp .env.example .env
bun run dev
```

## Connecting to the Backend vs. Mock Mode

Configure `.env` (using placeholders from `.env.example`):

- `PUBLIC_USE_MOCKS=true` — runs the frontend with isolated Phase 1 mock data (no backend required).
- `PUBLIC_USE_MOCKS=false` + `PUBLIC_API_BASE_URL=http://localhost:8080/api/v1` — connects to a locally running Spring Boot backend instance from the separate backend repository.

## Verification Commands

Always use `bun run <script>` for `package.json` scripts:

```bash
bun run format
bun run lint
bun run check
bun run test
bun run build
```
