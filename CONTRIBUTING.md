# Contributing to Dawaza

Thank you for contributing to the **Dawaza** multi-pharmacy marketplace frontend!

## Tech Stack

- **Framework:** SvelteKit + Svelte 5 (runes mode)
- **Language:** TypeScript
- **Styling & UI:** Tailwind CSS v4 + Bits UI + `lucide-svelte`
- **Package Manager & Runtime:** Bun
- **Linting & Formatting:** Biome
- **Testing:** Vitest

## Local Setup

```bash
bun install
cp .env.example .env
bun run dev
```

## Before Opening a Pull Request

Run the full verification suite locally using `bun run`:

```bash
bun run format
bun run lint
bun run check
bun run test
bun run build
```

## Architectural Guidelines

- Keep generic UI primitives (`src/lib/components/ui/`) separate from business-specific components (`src/lib/domains/`).
- Keep the API integration layer (`src/lib/api/`) typed and isolated from UI components.
- Never place mandatory pharmacy identity or regulatory disclosures inside the optional storefront component system.
- Always use `bun run <script>` (not `bun <script>`) for `package.json` scripts.
