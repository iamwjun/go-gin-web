# Repository Guidelines

## Project Structure & Module Organization

This repository is a Umi Max application built with React 18, TypeScript, and Ant Design.

- `src/pages/` contains route-level screens. Keep feature pages in kebab-case directories, such as `security/user-management/`.
- `src/components/` contains reusable UI components; component directories and exported components use PascalCase.
- `src/services/` holds API clients grouped by domain, while `src/models/` contains application models.
- `src/utils/`, `src/constants/`, and `src/theme/` contain shared helpers, values, and styling configuration.
- `mock/` provides local mock API handlers, and `public/` stores static assets.
- `routes.ts` defines navigation and route-to-page mappings; `.umirc.ts` configures the application.

## Build, Test, and Development Commands

Use pnpm, as configured by the project and lockfile.

- `pnpm install` installs dependencies and runs Umi setup.
- `pnpm start` launches the local development server.
- `pnpm build` creates the production bundle in `dist/`.
- `pnpm setup` regenerates Umi temporary files and type definitions.
- `pnpm format` formats the repository with Prettier and organizes imports.
- `pnpm exec eslint src mock routes.ts` checks TypeScript and React code.
- `pnpm exec stylelint "src/**/*.{css,less,scss}"` checks stylesheet files when present.

## Coding Style & Naming Conventions

Follow `.editorconfig`: two-space indentation, LF line endings, UTF-8, and a final newline. Prettier enforces single quotes, trailing commas, and an 80-column print width. ESLint and Stylelint extend the Umi Max presets.

Use PascalCase for React components, camelCase for functions and variables, and kebab-case for page feature directories. Prefix intentionally unused function parameters with `_`. Prefer domain-specific service modules over API calls embedded in page components.

## Testing Guidelines

No automated test framework or `test` script is currently configured. Before opening a pull request, run the build, lint, and formatting checks, then manually verify affected routes against the local development server. If tests are introduced, colocate them as `*.test.ts` or `*.test.tsx` and add the corresponding pnpm script to `package.json`.

## Commit & Pull Request Guidelines

The short history uses concise imperative subjects, including Conventional Commit style (`chore: initial project`). Continue with scoped prefixes such as `feat:`, `fix:`, `refactor:`, or `chore:`.

Pull requests should explain the change and verification performed, link relevant issues, and include screenshots for visible UI changes. Keep changes focused and call out updates to routes, API configuration, or dependencies.

## Configuration & Security

Do not commit credentials or environment-specific secrets. Review the API base URL in `.umirc.ts` before deployment and prefer environment-driven configuration for shared or production environments.
