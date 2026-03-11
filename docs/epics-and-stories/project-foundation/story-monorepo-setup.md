# Story: Monorepo Setup & Project Scaffolding

**Module:** Project Foundation
**Story ID:** S-1.1
**Epic:** [Project Foundation](epic-project-foundation.md)
**Priority:** High

## User Story

**As a** developer,
**I want** a properly structured monorepo with Next.js client, Express.js server, and shared packages configured,
**so that** I have a solid foundation to build features on with a consistent development workflow.

## Acceptance Criteria

1. Monorepo is initialized with npm/yarn/pnpm workspaces containing `packages/client`, `packages/server`, and `packages/shared`
2. Next.js app is scaffolded in `packages/client` with TypeScript configured
3. Express.js app is scaffolded in `packages/server` with TypeScript configured
4. Shared package is set up for common types and constants, importable by both client and server
5. ESLint and Prettier are configured at the root level with consistent rules across all packages
6. A root-level `dev` script starts both client and server concurrently
7. A basic health-check endpoint (`GET /api/health`) returns `{ status: "ok" }` from the Express server
8. The Next.js app renders a placeholder landing page that confirms the frontend is running
9. `.gitignore`, `.env.example`, and `README.md` are in place

## Technical Notes

- Use pnpm or npm workspaces for monorepo management
- TypeScript strict mode recommended across all packages
- Concurrently or turborepo for parallel dev script execution

## Dependencies

- None
