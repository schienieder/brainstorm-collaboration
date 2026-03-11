# Story: Deployment & Production Configuration

**Module:** Deployment
**Story ID:** S-6.1
**Epic:** [Deployment](epic-deployment.md)
**Priority:** High

## User Story

**As a** developer,
**I want** the application deployed to production with proper configuration,
**so that** users can access BrainStorm Collaboration on the public internet.

## Acceptance Criteria

1. The Next.js frontend is deployed to a hosting platform (Vercel or similar)
2. The Express.js backend (with Socket.io) is deployed to a platform supporting WebSockets (Railway, Render, or Fly.io)
3. PostgreSQL and Redis are provisioned as managed services with connection strings configured via environment variables
4. Environment-specific configuration is in place (development vs production API URLs, WebSocket endpoints)
5. HTTPS is enforced for all HTTP and WebSocket connections in production
6. A production `README.md` documents the deployment setup, environment variables, and local development instructions
7. Basic health monitoring: the `/api/health` endpoint is accessible and can be used for uptime checks
8. Room cleanup: a scheduled task or TTL mechanism removes stale room records from the database

## Technical Notes

- Vercel for Next.js frontend (automatic CI/CD from git)
- Railway or Fly.io for Express.js + Socket.io (must support persistent WebSocket connections)
- Use Supabase, Neon, or Railway for managed PostgreSQL
- Use Upstash or Railway for managed Redis
- Room TTL can be implemented via PostgreSQL `pg_cron` or application-level scheduled task

## Dependencies

- All previous stories must be complete
