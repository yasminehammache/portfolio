# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Portfolio Artifact

Located in `artifacts/portfolio/`. A developer portfolio web app built with React + Vite.

### Design System
- Dark glassmorphism theme matching `attached_assets/preview_1775409831180.html`
- CSS variables: `--bg: #0b1020`, `--primary: #8b5cf6`, `--secondary: #22d3ee`, `--accent: #f59e0b`
- Glass utility class, floating background shapes, scroll-reveal animations, 3D tilt effects

### Architecture
- **Routing**: `wouter` - routes: `/` (Home), `/admin/login`, `/admin` (protected)
- **Content**: `ContentContext` in `src/context/ContentContext.tsx` — all content stored in localStorage
- **Sections**: Navbar, Hero (3D scene), About, Projects (tilt-card), Skills, Process, Contact, Footer
- **Admin**: Login (admin/portfolio2024), Dashboard with full CRUD for all sections

### Admin Dashboard
- Login: `admin` / `portfolio2024`
- Sidebar-based navigation for all content sections
- Full CRUD for Projects (modal), Skills (categories + chips), Process (steps)
- Section visibility toggles
- JSON export/import
- Color pickers for theme overrides

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.
