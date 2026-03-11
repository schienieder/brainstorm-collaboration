# Story: Database & Redis Setup

**Module:** Project Foundation
**Story ID:** S-1.2
**Epic:** [Project Foundation](epic-project-foundation.md)
**Priority:** High

## User Story

**As a** developer,
**I want** PostgreSQL and Redis connections configured in the Express.js server,
**so that** the backend can persist room data and support real-time features.

## Acceptance Criteria

1. PostgreSQL connection is established using a connection pool (e.g., `pg` or Prisma/Drizzle ORM)
2. A `rooms` table/schema is created with fields: `id` (UUID), `name`, `visibility` (public/private), `passkey_hash` (nullable), `created_at`, `creator_name`
3. Redis client is connected and a basic ping/pong test confirms connectivity
4. Database connection errors are handled gracefully with meaningful error logs
5. Environment variables for database URL and Redis URL are documented in `.env.example`
6. A database migration or schema sync mechanism is in place

## Technical Notes

- Consider Prisma or Drizzle ORM for type-safe database access
- Redis will later be used for Socket.io adapter and room state caching
- Use `ioredis` or `redis` npm package for Redis client

## Dependencies

- S-1.1: Monorepo Setup & Project Scaffolding
