# Epic: Project Foundation

**Module:** Project Foundation
**Epic ID:** E-1
**Source:** PRD Epic 1 (partial)

## Goal

Establish the monorepo project structure, core infrastructure (Express.js API server, PostgreSQL database, Redis connection, and Next.js frontend shell) -- delivering a solid, consistent development foundation for all subsequent features.

## Scope

- Monorepo initialization with workspace packages (client, server, shared)
- TypeScript configuration across all packages
- Linting and formatting standards
- Database and caching layer setup (PostgreSQL + Redis)
- Schema/migration for room data persistence
- Health-check endpoint and dev workflow tooling

## Stories

| ID | Story | Priority |
|----|-------|----------|
| S-1.1 | [Monorepo Setup & Project Scaffolding](story-monorepo-setup.md) | High |
| S-1.2 | [Database & Redis Setup](story-database-redis-setup.md) | High |

## Dependencies

- None (this is the foundational epic)

## Acceptance Criteria Summary

- Monorepo with `packages/client`, `packages/server`, `packages/shared` is functional
- `dev` script starts both client and server concurrently
- PostgreSQL and Redis connections are established and verified
- Database schema for rooms table is in place
- Health-check endpoint returns `{ status: "ok" }`
