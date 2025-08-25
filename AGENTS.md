# Agent Guidelines for gql-next

## Build/Lint/Test Commands

- **Development**: `bun run dev` (Next.js with Turbopack) - DO NOT RUN UNLESS PROMPTED
- **Build**: `bun run build` (Next.js with Turbopack)
- **Start**: `bun run start` (Production server)
- **Type check & Lint**: `bun run check` (TypeScript + ESLint) - Run after changes
- **Format**: `bun run format` (Prettier) - Run after `bun run check` passes
- **Single test**: No test framework configured yet

## Code Style Guidelines

### Formatting

- Prettier config: `.prettierrc.json` (no semicolons, double quotes, 2-space indent, 80 char width)
- Arrow functions without parentheses when possible
- Trailing commas disabled

### Imports

- Sort with `@trivago/prettier-plugin-sort-imports`
- Order: `@core/*`, third-party, `@server/*`, `@ui/*`, relative imports
- Path mapping: `@/*` → `./src/*`

### TypeScript

- Strict mode enabled, target ES2017, module resolution: bundler
- Explicit types, avoid `any`
- Interfaces: PascalCase with `I` prefix (e.g., `IProps`)
- Types: PascalCase with `Type` suffix when needed
- Functions: camelCase

### React/Next.js

- App Router structure (`src/app/`)
- Server components by default, client components with `"use client"`
- Metadata API for SEO, font optimization with `next/font`

### Naming Conventions

- Components: PascalCase (e.g., `HomePage`)
- Functions/Variables: camelCase
- Files: kebab-case for components, camelCase for utilities
- CSS: Tailwind utility classes preferred

### Error Handling

- TypeScript strict mode for compile-time safety
- ESLint warns on unused variables (prefix with `_` to ignore)
- Handle async operations with proper error boundaries

### Dependencies

- Package manager: Bun (check `bun.lock`)
- UI: Tailwind CSS v4
- GraphQL: Apollo Client, GraphQL Yoga
