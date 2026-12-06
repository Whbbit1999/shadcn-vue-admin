# AGENTS.md

Run `pnpm check` (`pnpm lint && pnpm test:run && pnpm build`) before finishing non-trivial changes.

- Core logic changes (`src/lib/`, `src/utils/`, `src/composables/`, `src/services/`, `src/router/`, `src/stores/`) must include automated tests.
- Prefer reusing existing components in `src/components/` over creating duplicates.
