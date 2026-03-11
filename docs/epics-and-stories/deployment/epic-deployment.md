# Epic: Deployment

**Module:** Deployment
**Epic ID:** E-6
**Source:** PRD Epic 4 (Story 4.5)

## Goal

Deploy the application to production with proper configuration, managed database/Redis services, HTTPS enforcement, and health monitoring -- making BrainStorm Collaboration publicly accessible.

## Scope

- Frontend deployment (Vercel or similar)
- Backend deployment with WebSocket support (Railway, Render, or Fly.io)
- Managed PostgreSQL and Redis provisioning
- Environment-specific configuration
- Health monitoring and room cleanup

## Stories

| ID | Story | Priority |
|----|-------|----------|
| S-6.1 | [Deployment & Production Configuration](story-deployment-production-config.md) | High |

## Dependencies

- All previous epics (application must be feature-complete for production deployment)

## Acceptance Criteria Summary

- Frontend and backend are deployed and accessible on the public internet
- HTTPS enforced for all connections
- Environment variables properly configured for production
- Health endpoint accessible for monitoring
- Stale room cleanup mechanism in place
