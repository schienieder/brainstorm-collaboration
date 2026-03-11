# Epic 4: Polish, Access Control Hardening & Deployment

**Expanded Goal:** This epic hardens the security of private room access, adds the remaining UX polish (canvas pan/zoom, responsive toolbar, share panel refinement), optimizes performance (bundle splitting, WebSocket efficiency), and deploys the application to production. By the end of this epic, BrainStorm Collaboration is a polished, secure, and publicly accessible MVP.

### Story 4.1: Canvas Pan & Zoom

**As a** user,
**I want** to pan and zoom the whiteboard canvas,
**so that** I can navigate large drawings and focus on specific areas.

#### Acceptance Criteria

1. Mouse wheel/trackpad scroll zooms the canvas in and out (configurable min/max zoom levels)
2. Middle-click drag or Space+drag pans the canvas viewport
3. Zoom level is displayed as a percentage indicator on the canvas
4. A "Reset view" or "Fit to content" button returns the canvas to default zoom and position
5. Pan and zoom state is local to each user (not synchronized across users)
6. Zoom and pan interactions are smooth (60fps) and do not interfere with drawing tools

### Story 4.2: Room Sharing & Invite Flow Polish

**As a** room creator,
**I want** a polished share panel that makes it easy to invite others to my whiteboard room,
**so that** I can quickly get collaborators into the room.

#### Acceptance Criteria

1. A "Share" button in the room header opens a share panel/popover
2. The share panel displays the room link with a one-click "Copy" button and copy-confirmation feedback
3. For private rooms, the passkey is displayed (masked by default, with a reveal toggle) and has its own copy button
4. For private rooms, an "Invite by Email" option allows entering email addresses that are granted access (stored server-side as allowed emails for the room)
5. Invited email validation: when joining a private room, users can enter their email as an alternative to the passkey
6. The share panel is styled consistently with the overall UI design

### Story 4.3: Security Hardening & Input Validation

**As a** developer,
**I want** all user inputs validated and access controls hardened,
**so that** the application is secure against common attack vectors.

#### Acceptance Criteria

1. All API inputs are validated and sanitized on the server (room name, passkey, display name, email addresses)
2. Rate limiting is applied to room creation and join endpoints to prevent abuse
3. Socket.io connections validate that the user has passed room access checks before allowing event broadcasting
4. XSS prevention: user-provided text rendered on the canvas and in the UI is properly sanitized
5. Private room passkey comparison uses constant-time comparison to prevent timing attacks
6. CORS is configured to allow only the frontend origin
7. Room IDs use UUIDs (not sequential integers) to prevent enumeration
8. Helmet.js is configured on Express for security headers

### Story 4.4: Performance Optimization

**As a** user,
**I want** the application to load fast and remain responsive during collaboration,
**so that** the tool feels snappy and doesn't hinder my workflow.

#### Acceptance Criteria

1. Fabric.js is dynamically imported (code-split) so it doesn't block the initial page load
2. Socket.io events are debounced/throttled appropriately (drawing path updates batched, cursor updates throttled)
3. Canvas state serialization is optimized (only changed objects are broadcast, not the entire canvas)
4. Next.js pages use appropriate rendering strategies (SSG for landing page, CSR for room canvas)
5. Images and assets are optimized; no unnecessary dependencies in the production bundle
6. Lighthouse performance score is above 80 for the landing page

### Story 4.5: Deployment & Production Configuration

**As a** developer,
**I want** the application deployed to production with proper configuration,
**so that** users can access BrainStorm Collaboration on the public internet.

#### Acceptance Criteria

1. The Next.js frontend is deployed to a hosting platform (Vercel or similar)
2. The Express.js backend (with Socket.io) is deployed to a platform supporting WebSockets (Railway, Render, or Fly.io)
3. PostgreSQL and Redis are provisioned as managed services with connection strings configured via environment variables
4. Environment-specific configuration is in place (development vs production API URLs, WebSocket endpoints)
5. HTTPS is enforced for all HTTP and WebSocket connections in production
6. A production `README.md` documents the deployment setup, environment variables, and local development instructions
7. Basic health monitoring: the `/api/health` endpoint is accessible and can be used for uptime checks
8. Room cleanup: a scheduled task or TTL mechanism removes stale room records from the database

---
