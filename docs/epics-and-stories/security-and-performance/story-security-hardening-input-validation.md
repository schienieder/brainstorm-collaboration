# Story: Security Hardening & Input Validation

**Module:** Security & Performance
**Story ID:** S-5.1
**Epic:** [Security & Performance](epic-security-and-performance.md)
**Priority:** High

## User Story

**As a** developer,
**I want** all user inputs validated and access controls hardened,
**so that** the application is secure against common attack vectors.

## Acceptance Criteria

1. All API inputs are validated and sanitized on the server (room name, passkey, display name, email addresses)
2. Rate limiting is applied to room creation and join endpoints to prevent abuse
3. Socket.io connections validate that the user has passed room access checks before allowing event broadcasting
4. XSS prevention: user-provided text rendered on the canvas and in the UI is properly sanitized
5. Private room passkey comparison uses constant-time comparison to prevent timing attacks
6. CORS is configured to allow only the frontend origin
7. Room IDs use UUIDs (not sequential integers) to prevent enumeration
8. Helmet.js is configured on Express for security headers

## Technical Notes

- Use `express-rate-limit` for API rate limiting
- Use `helmet` middleware for security headers
- Use `crypto.timingSafeEqual` for passkey comparison
- Validate inputs with a schema library (zod, joi, or express-validator)

## Dependencies

- S-2.1: Room Creation API & UI
- S-4.1: Socket.io Integration & Room Channels
