# Agent Guidelines for gql-next

## Build/Lint/Test Commands

- **Development**: `bun run dev` (Next.js with Turbopack) ( DO NOT RUN THIS COMMAND UNLESS YOU ARE PROMPTED TO DO SO)
- **Build**: `bun run build` (Next.js with Turbopack)
- **Start**: `bun run start` (Production server)
- **Type check & Lint**: `bun run check` (TypeScript + ESLint) (Use this command to validate generated codes, do not start dev server or run build command unless it is specified in the prompt)
- **Single test**: No test framework configured yet

## Code Style Guidelines

### Formatting

- Use Prettier with config from `.prettierrc.json`
- No semicolons, double quotes, 2-space indentation
- 80 character line width, trailing commas disabled
- Arrow functions without parentheses when possible
- Run `bun run format` to format code after making changes and `bun run check` has been run and passed

### Imports

- Sort with `@trivago/prettier-plugin-sort-imports`
- Order: `@core/*`, third-party, `@server/*`, `@ui/*`, relative imports
- Use TypeScript path mapping: `@/*` maps to `./src/*`

### TypeScript

- Strict mode enabled (`tsconfig.json`)
- Target ES2017, module resolution: bundler
- Use explicit types, avoid `any`
- Interface naming: PascalCase with prefix `I` (e.g., `IProps`)
- Type naming: PascalCase with `Type` suffix when needed
- Function naming: snake_case

### React/Next.js

- Use App Router structure (`src/app/`)
- Server components by default, client components with `"use client"`
- Metadata API for SEO
- Font optimization with `next/font`

### Naming Conventions

- Components: PascalCase (e.g., `HomePage`)
- Functions: camelCase (e.g., `handleSubmit`)
- Variables: camelCase (e.g., `userData`)
- Files: kebab-case for components, camelCase for utilities
- CSS classes: Tailwind utility classes preferred

### Error Handling

- Use TypeScript strict mode for compile-time safety
- ESLint warns on unused variables (prefix with `_` to ignore)
- Handle async operations with proper error boundaries

### Dependencies

- Package manager: Bun (check `bun.lock`)
- UI: Tailwind CSS v4
- Font: Geist Sans & Geist Mono via `next/font`
