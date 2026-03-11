# BrainStorm Collaboration - Product Requirements Document (PRD)

## Goals and Background Context

### Goals

- Deliver a lightweight, web-based visual collaboration platform for remote/WFH workers
- Enable users to create and join whiteboard rooms (public or private) with zero friction
- Provide essential drawing tools (freehand pencil, text input, basic shapes) for visual communication
- Support real-time multi-user collaboration on shared whiteboard canvases
- Implement simple but effective room access control (public open-access, private via passkey/code/email invite)
- Keep the platform simple, fast, and free of unnecessary complexity (no chat, no accounts for MVP)

### Background Context

Remote and WFH teams frequently struggle to convey ideas that are inherently visual. Current tools are either text-heavy (Slack, Teams) forcing users to describe visual concepts with words, or overly complex (Miro, FigJam) requiring onboarding and paid subscriptions for simple tasks. BrainStorm Collaboration fills this gap as a simple, room-based whiteboard platform where users can quickly sketch ideas, add text annotations, and use basic shapes to communicate visually -- all in real time with teammates, without any setup overhead.

### Change Log

| Date | Version | Description | Author |
|------|---------|-------------|--------|
| 2026-03-05 | 1.0 | Initial PRD draft | Sarah (PO) |

---

## Requirements

### Functional

- **FR1**: Users can create a new whiteboard room and choose its visibility (public or private)
- **FR2**: Public rooms are accessible to anyone with the room link -- no authentication required
- **FR3**: Private rooms require a passkey/code or an invited email address to gain access
- **FR4**: Users can draw freehand on the whiteboard canvas using a pencil/pen tool with adjustable color and stroke width
- **FR5**: Users can add text elements to the whiteboard canvas, position them freely, and edit their content
- **FR6**: Users can place basic shapes on the canvas (rectangle, circle, line, arrow, triangle) with adjustable color, fill, and stroke
- **FR7**: All canvas changes (drawing, text, shapes) are broadcast to all connected users in real time via WebSockets
- **FR8**: Users can select, move, resize, and delete objects they or others have placed on the canvas
- **FR9**: Room creators receive a shareable link (and passkey for private rooms) to invite others
- **FR10**: The system displays a count or list of currently connected users in a room
- **FR11**: Users can choose from a color palette for drawing tools, text, and shapes
- **FR12**: Users can undo and redo their own most recent actions on the canvas
- **FR13**: The whiteboard canvas supports pan and zoom for navigating larger drawings
- **FR14**: When a user joins a room, they receive the current canvas state so they see existing content
- **FR15**: Users can clear/reset the entire canvas (room creator/owner only)

### Non Functional

- **NFR1**: Real-time collaboration latency must be under 200ms for drawing synchronization between connected users
- **NFR2**: The platform must support at least 10 concurrent users per room without degraded performance
- **NFR3**: The application must work on the latest 2 versions of Chrome, Firefox, Safari, and Edge
- **NFR4**: Page load time (time to interactive whiteboard) must be under 3 seconds on standard broadband connections
- **NFR5**: The frontend bundle size should be optimized to minimize initial load time (code splitting, lazy loading of Fabric.js)
- **NFR6**: All WebSocket and HTTP connections must use HTTPS/WSS encryption
- **NFR7**: Private room passkeys must be validated server-side; no client-side bypass possible
- **NFR8**: The system should gracefully handle user disconnections and reconnections without data loss
- **NFR9**: Infrastructure costs must remain within free-tier or minimal-cost hosting limits
- **NFR10**: The codebase must follow consistent coding standards and be maintainable by a solo developer

---

## User Interface Design Goals

### Overall UX Vision

A clean, minimal interface that puts the whiteboard canvas front and center. The UI should feel like opening a blank piece of paper -- immediate, uncluttered, and inviting. Tool controls should be discoverable but non-intrusive, staying out of the way until needed. The experience should feel fast: creating a room, joining a room, and starting to draw should each take seconds, not minutes.

### Key Interaction Paradigms

- **Canvas-first layout**: The whiteboard occupies the vast majority of the screen; toolbars are compact and positioned at edges
- **Direct manipulation**: Users interact with canvas objects directly (click to select, drag to move, handles to resize)
- **Toolbar-driven tools**: A minimal floating toolbar for switching between pencil, text, shapes, selection, and eraser
- **Modal-light**: Room creation and joining use simple inline forms or lightweight modals, not full-page flows
- **Cursor presence**: Show other users' cursors on the canvas in real time with name labels to create a sense of co-presence

### Core Screens and Views

- **Landing/Home Page**: Simple page with two primary actions -- "Create a Room" and "Join a Room" (via code/link)
- **Room Creation Flow**: Inline form or modal to set room name, visibility (public/private), and generate a passkey if private
- **Join Room Flow**: Input field for room code/link, passkey prompt if the room is private
- **Whiteboard Canvas View**: The main collaboration screen -- full canvas with floating toolbar, user presence indicator, and room info
- **Room Share Panel**: Lightweight panel/popover showing room link, passkey (if private), and copy-to-clipboard actions

### Accessibility: WCAG AA

Basic WCAG AA compliance: keyboard navigable toolbar, sufficient color contrast, screen reader labels for controls, focus indicators on interactive elements.

### Branding

- Clean, modern aesthetic with a neutral color scheme (white canvas, subtle gray/dark UI chrome)
- Accent color for branding and interactive elements (e.g., a vibrant blue or teal)
- Friendly, approachable tone -- this is a collaboration tool, not an enterprise product
- No specific style guide yet; keep it minimal and professional

### Target Device and Platforms: Web Responsive

Primary target is desktop web browsers (where most WFH work happens). The layout should be responsive enough to function on tablets, but mobile phone optimization is not required for MVP.

---

## Technical Assumptions

### Repository Structure: Monorepo

A single repository containing both the Next.js frontend and the Express.js backend. This simplifies development for a solo developer, keeps shared types/interfaces in one place, and streamlines deployment.

Suggested structure:
```
brainstorm-collaboration/
  packages/
    client/        # Next.js frontend
    server/        # Express.js + Socket.io backend
    shared/        # Shared types, constants, utilities
  package.json     # Root workspace config
```

### Service Architecture

**Monolith with WebSocket layer:**

- **Next.js Frontend**: Serves the UI, handles routing, renders pages (SSR/SSG for landing, CSR for whiteboard canvas)
- **Express.js Backend**: REST API for room CRUD operations (create, join, validate access); serves as the HTTP server
- **Socket.io Server**: Integrated with Express.js; handles real-time canvas state synchronization, user presence, and cursor broadcasting
- **Redis**: Used for Socket.io adapter (enables horizontal scaling later), room state caching, and pub/sub for real-time events
- **PostgreSQL**: Persistent storage for room metadata (room ID, name, visibility, passkey hash, created timestamp, creator info)

The backend is a single deployable unit (Express.js process) that handles both REST and WebSocket traffic.

### Testing Requirements

- **Unit Tests**: Core business logic (room creation, access validation, passkey hashing), utility functions, and shared modules
- **Integration Tests**: API endpoint testing (room CRUD, join flow), WebSocket event handling
- **E2E Tests**: Critical user journeys (create room, join room, draw on canvas, real-time sync between two clients) -- can be deferred post-MVP but should be planned for
- **Testing Framework**: Jest for unit/integration tests; Playwright or Cypress for E2E when added
- **Manual Testing**: Multi-browser testing for canvas rendering consistency

### Additional Technical Assumptions and Requests

- Fabric.js will be loaded client-side only (no SSR for canvas components) due to its dependency on the browser Canvas API
- Socket.io rooms will map 1:1 to whiteboard rooms for efficient event broadcasting
- Canvas state will be serialized as Fabric.js JSON and broadcast to new joiners
- Private room passkeys will be hashed (bcrypt) before storage; raw passkeys are never stored
- Room data is ephemeral for MVP -- rooms are destroyed when all users disconnect (with a short grace period)
- No user authentication system for MVP; users provide a display name when joining a room
- CORS must be configured to allow the frontend origin to connect to the backend API and WebSocket server
- Environment-based configuration for development/production (API URLs, WebSocket endpoints, database credentials)

---

## Epic List

### Epic 1: Project Foundation & Room Management

**Goal:** Establish the monorepo project structure, core infrastructure (Express.js API, database, basic Next.js app), and implement room creation and joining flows -- delivering a functional room system where users can create public/private rooms and join them.

### Epic 2: Whiteboard Canvas & Drawing Tools

**Goal:** Integrate Fabric.js into the room view and implement the core drawing tools (freehand pencil, text input, basic shapes, selection/move/resize/delete, color picker, undo/redo) -- delivering a fully functional single-user whiteboard experience within a room.

### Epic 3: Real-Time Collaboration

**Goal:** Implement Socket.io-based real-time synchronization so that multiple users in the same room see each other's canvas changes live, including cursor presence, canvas state sync for late joiners, and graceful disconnect/reconnect handling -- delivering the core collaborative experience.

### Epic 4: Polish, Access Control Hardening & Deployment

**Goal:** Harden private room access control, add room sharing UX, implement canvas pan/zoom, optimize performance (bundle size, WebSocket efficiency), and deploy the application to production -- delivering a polished, deployable MVP.

---

## Epic 1: Project Foundation & Room Management

**Expanded Goal:** This epic establishes the entire project from scratch -- monorepo setup, Express.js API server, PostgreSQL database, Redis connection, and the Next.js frontend shell. It then builds the room management system: creating rooms (public/private), generating shareable links and passkeys, joining rooms with access validation, and displaying a basic room view. By the end of this epic, users can create and join rooms through the web UI, with proper access control for private rooms.

### Story 1.1: Monorepo Setup & Project Scaffolding

**As a** developer,
**I want** a properly structured monorepo with Next.js client, Express.js server, and shared packages configured,
**so that** I have a solid foundation to build features on with a consistent development workflow.

#### Acceptance Criteria

1. Monorepo is initialized with npm/yarn/pnpm workspaces containing `packages/client`, `packages/server`, and `packages/shared`
2. Next.js app is scaffolded in `packages/client` with TypeScript configured
3. Express.js app is scaffolded in `packages/server` with TypeScript configured
4. Shared package is set up for common types and constants, importable by both client and server
5. ESLint and Prettier are configured at the root level with consistent rules across all packages
6. A root-level `dev` script starts both client and server concurrently
7. A basic health-check endpoint (`GET /api/health`) returns `{ status: "ok" }` from the Express server
8. The Next.js app renders a placeholder landing page that confirms the frontend is running
9. `.gitignore`, `.env.example`, and `README.md` are in place

### Story 1.2: Database & Redis Setup

**As a** developer,
**I want** PostgreSQL and Redis connections configured in the Express.js server,
**so that** the backend can persist room data and support real-time features.

#### Acceptance Criteria

1. PostgreSQL connection is established using a connection pool (e.g., `pg` or Prisma/Drizzle ORM)
2. A `rooms` table/schema is created with fields: `id` (UUID), `name`, `visibility` (public/private), `passkey_hash` (nullable), `created_at`, `creator_name`
3. Redis client is connected and a basic ping/pong test confirms connectivity
4. Database connection errors are handled gracefully with meaningful error logs
5. Environment variables for database URL and Redis URL are documented in `.env.example`
6. A database migration or schema sync mechanism is in place

### Story 1.3: Room Creation API & UI

**As a** user,
**I want** to create a new whiteboard room by providing a room name and choosing public or private visibility,
**so that** I can set up a collaboration space for myself and others.

#### Acceptance Criteria

1. `POST /api/rooms` endpoint accepts `{ name, visibility, passkey? }` and creates a room in the database
2. For private rooms, the passkey is hashed (bcrypt) before storage; the raw passkey is returned only in the creation response
3. The API returns the room object including `id`, `name`, `visibility`, `shareLink`, and `passkey` (if private)
4. The landing page displays a "Create Room" form with fields for room name, visibility toggle (public/private), and conditional passkey input
5. On successful creation, the user is redirected to the room page (`/room/[id]`)
6. Input validation: room name is required (3-50 chars); passkey is required when visibility is private (min 4 chars)
7. Error states are displayed for validation failures and API errors

### Story 1.4: Room Joining & Access Validation

**As a** user,
**I want** to join an existing whiteboard room via a link or room code, with passkey verification for private rooms,
**so that** I can collaborate with others on the shared whiteboard.

#### Acceptance Criteria

1. `GET /api/rooms/:id` endpoint returns room metadata (name, visibility) -- does not expose passkey hash
2. `POST /api/rooms/:id/join` endpoint validates access: public rooms allow immediate entry; private rooms require a matching passkey
3. The landing page displays a "Join Room" input where users can paste a room link or enter a room code
4. When navigating to a private room URL, a passkey prompt is displayed before granting canvas access
5. Users provide a display name before entering the room (simple text input, stored in session/memory only)
6. On successful join, the user is directed to the whiteboard canvas view for that room
7. Invalid room IDs return a 404 with a user-friendly "Room not found" message
8. Incorrect passkeys return a 401 with a "Invalid passkey" message; no information leakage about the room

### Story 1.5: Room View Shell & User Presence Display

**As a** user,
**I want** to see a room page with the room name, connected users count, and a placeholder canvas area,
**so that** I know I'm in the right room and can see who else is present.

#### Acceptance Criteria

1. The room page (`/room/[id]`) displays the room name, visibility badge (public/private), and a placeholder canvas area
2. A user count indicator shows the number of currently connected users in the room
3. The room share info (link, passkey for private rooms) is accessible via a share button/panel
4. A "Copy Link" button copies the room URL to clipboard with confirmation feedback
5. The page layout reserves the majority of screen space for the canvas area (to be implemented in Epic 2)
6. If the room does not exist or the user has not validated access, they are redirected appropriately

---

## Epic 2: Whiteboard Canvas & Drawing Tools

**Expanded Goal:** This epic integrates Fabric.js into the room view and builds out all the drawing tools that make the whiteboard functional. Users will be able to draw freehand with a pencil tool, add and edit text, place and manipulate basic shapes, select/move/resize/delete objects, choose colors, and undo/redo actions. By the end of this epic, a single user has a fully functional whiteboard experience within a room.

### Story 2.1: Fabric.js Canvas Integration

**As a** user,
**I want** to see a working whiteboard canvas when I enter a room,
**so that** I have a blank space to start drawing and collaborating.

#### Acceptance Criteria

1. Fabric.js canvas is rendered in the room view, occupying the full available space below/beside the room header
2. The canvas is client-side rendered only (no SSR) using dynamic imports in Next.js
3. The canvas resizes responsively when the browser window is resized
4. The canvas has a white background and subtle border/shadow to distinguish it from the page background
5. Basic mouse interactions work on the canvas (click, drag) confirming Fabric.js is properly initialized
6. The canvas instance is accessible via React state/ref for subsequent tool integration

### Story 2.2: Freehand Drawing (Pencil Tool)

**As a** user,
**I want** to draw freehand on the whiteboard with a pencil tool,
**so that** I can sketch ideas, annotate, and express thoughts visually.

#### Acceptance Criteria

1. A floating toolbar is displayed alongside the canvas with a pencil/pen tool button
2. When the pencil tool is active, mouse drag creates freehand drawing paths on the canvas
3. Users can adjust stroke color via a color picker (minimum 8 preset colors + custom color option)
4. Users can adjust stroke width (thin, medium, thick -- at least 3 options)
5. Drawing paths are rendered smoothly without visible lag or jagged edges
6. The active tool is visually indicated in the toolbar (highlighted/selected state)
7. An eraser tool allows users to click on and remove individual drawn paths

### Story 2.3: Text Input Tool

**As a** user,
**I want** to add text labels and annotations to the whiteboard,
**so that** I can communicate written ideas alongside drawings.

#### Acceptance Criteria

1. A text tool button is added to the floating toolbar
2. When the text tool is active, clicking on the canvas creates an editable text element at that position
3. Users can type, edit, and finish editing text elements (click outside or press Escape to deselect)
4. Text color is controlled by the same color picker used for drawing tools
5. Text elements can be selected, moved, and resized using the selection tool
6. Text font size adjusts proportionally when the text element is resized
7. Double-clicking an existing text element re-enters edit mode

### Story 2.4: Basic Shapes Tool

**As a** user,
**I want** to add basic shapes (rectangle, circle, line, arrow, triangle) to the whiteboard,
**so that** I can create diagrams, flowcharts, and structured visual content.

#### Acceptance Criteria

1. A shapes dropdown/submenu is added to the toolbar with options: rectangle, circle, line, arrow, triangle
2. When a shape tool is active, click-and-drag on the canvas creates the selected shape
3. Shapes have configurable stroke color (from the shared color picker) and fill color (including transparent/no fill)
4. Shapes have a visible stroke by default and can be toggled between filled and outlined
5. All shapes can be selected, moved, resized, and deleted using the selection tool
6. Arrow shape renders with a directional arrowhead at one end
7. Shapes maintain their proportions when resized (with option to free-resize by holding Shift or similar modifier)

### Story 2.5: Selection, Manipulation & Deletion

**As a** user,
**I want** to select, move, resize, and delete any object on the canvas,
**so that** I can rearrange and refine my whiteboard content.

#### Acceptance Criteria

1. A selection/pointer tool is the default active tool in the toolbar
2. Clicking an object selects it, showing resize handles and a bounding box
3. Selected objects can be dragged to a new position on the canvas
4. Selected objects can be resized via corner/edge handles
5. Pressing the Delete/Backspace key removes the selected object from the canvas
6. A delete button in the toolbar also removes the selected object (for users without keyboard)
7. Clicking on empty canvas area deselects any selected object
8. Multi-select via click+drag marquee or Shift+click to select multiple objects and move/delete them together

### Story 2.6: Undo/Redo & Canvas Clear

**As a** user,
**I want** to undo and redo my recent actions on the canvas,
**so that** I can correct mistakes without manually finding and deleting objects.

#### Acceptance Criteria

1. Undo (Ctrl/Cmd+Z) reverts the most recent canvas action (draw, add text, add shape, move, resize, delete)
2. Redo (Ctrl/Cmd+Shift+Z or Ctrl/Cmd+Y) re-applies the most recently undone action
3. Undo/redo buttons are available in the toolbar for discoverability
4. The undo stack maintains at least the last 30 actions
5. The canvas clear button (visible to room creator only) removes all objects after a confirmation prompt
6. Undo/redo applies only to the current user's actions (does not undo other users' work -- relevant for Epic 3)

---

## Epic 3: Real-Time Collaboration

**Expanded Goal:** This epic adds the core multiplayer experience. Socket.io integration enables real-time canvas synchronization -- when one user draws, adds text, or manipulates shapes, all other users in the same room see the changes instantly. It also includes cursor presence (seeing where others are pointing), canvas state sync for users who join mid-session, and graceful handling of disconnections. By the end of this epic, BrainStorm Collaboration is a truly collaborative whiteboard.

### Story 3.1: Socket.io Integration & Room Channels

**As a** developer,
**I want** Socket.io set up on both server and client with room-based channels,
**so that** real-time events can be broadcast to all users within a specific whiteboard room.

#### Acceptance Criteria

1. Socket.io server is integrated with the Express.js server, sharing the same HTTP server instance
2. Socket.io client is initialized in the Next.js room view, connecting when a user enters a room
3. Users join a Socket.io room matching their whiteboard room ID upon connection
4. The server tracks connected users per room (display name, socket ID) and broadcasts user join/leave events
5. The user presence count in the room header updates in real time as users connect and disconnect
6. Redis adapter is configured for Socket.io to support future horizontal scaling
7. WebSocket connection uses WSS (secure WebSocket) in production
8. Connection errors and reconnection attempts are handled gracefully on the client

### Story 3.2: Real-Time Canvas Synchronization

**As a** user,
**I want** to see other users' drawings, text, and shapes appear on my canvas in real time,
**so that** we can collaborate visually as if we were in the same room.

#### Acceptance Criteria

1. When a user completes a drawing action (finishes a pencil stroke, places text, adds a shape), the new/modified object is serialized and emitted to the server
2. The server broadcasts the canvas event to all other users in the same room
3. Receiving clients deserialize the object and add/update it on their local Fabric.js canvas
4. Object movements, resizes, and deletions are also synchronized in real time
5. Synchronization latency is under 200ms on standard connections
6. Canvas objects include a unique ID to enable accurate updates and deletions across clients
7. Concurrent edits to different objects do not conflict or cause visual glitches

### Story 3.3: Canvas State Sync for Late Joiners

**As a** user joining a room that already has content,
**I want** to see the current state of the whiteboard when I join,
**so that** I can immediately see what others have been working on.

#### Acceptance Criteria

1. The server maintains a current canvas state snapshot for each active room (stored in Redis or in-memory)
2. When a new user connects to a room, the server sends the full canvas state as a Fabric.js JSON payload
3. The joining client loads the received canvas state, rendering all existing objects
4. The state sync happens before the user can start interacting, ensuring a consistent starting point
5. Canvas state is updated on the server after each modification event (debounced for performance)
6. If the canvas state is large, loading is handled gracefully with a brief loading indicator

### Story 3.4: Cursor Presence & User Awareness

**As a** user,
**I want** to see other users' cursors moving on the canvas with their display names,
**so that** I know where others are looking and working, creating a sense of co-presence.

#### Acceptance Criteria

1. Each user's mouse position on the canvas is broadcast to other users in the room (throttled to ~20-30 updates/second)
2. Other users' cursors are rendered as small colored indicators with the user's display name label
3. Each user is assigned a distinct cursor color (from a predefined palette) upon joining
4. Cursors of disconnected users are removed from the display
5. Cursor rendering does not interfere with the Fabric.js canvas objects (rendered as an overlay)
6. Cursor updates are lightweight and do not degrade canvas performance

### Story 3.5: Disconnect/Reconnect Handling

**As a** user,
**I want** my session to recover gracefully if my connection drops temporarily,
**so that** I don't lose my work or have to rejoin the room manually.

#### Acceptance Criteria

1. When a WebSocket connection drops, the client shows a subtle "Reconnecting..." indicator
2. Socket.io automatic reconnection attempts are configured (exponential backoff)
3. Upon successful reconnection, the client re-joins the room and receives the latest canvas state
4. The user's display name and cursor color are preserved across reconnections
5. Other users see the disconnected user's presence temporarily removed and restored upon reconnection
6. If the room no longer exists (all users left during disconnection), the user is shown a "Room ended" message with an option to create a new room

---

## Epic 4: Polish, Access Control Hardening & Deployment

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

## Next Steps

### UX Expert Prompt

Review the BrainStorm Collaboration PRD (`docs/prd.md`) and create a detailed UI/UX design specification. Focus on the whiteboard canvas layout, floating toolbar design, room creation/joining flows, and the real-time collaboration experience (cursor presence, user indicators). The platform targets WFH/remote workers and emphasizes simplicity and speed.

### Architect Prompt

Review the BrainStorm Collaboration PRD (`docs/prd.md`) and project brief (`docs/brief.md`) and create the technical architecture document. The stack is Next.js + Fabric.js (frontend), Express.js + Socket.io (backend), PostgreSQL + Redis (data). Focus on the monorepo structure, real-time synchronization architecture, canvas state management, room lifecycle, and deployment topology. Address how Fabric.js canvas state is serialized and synchronized via Socket.io, and how the system handles concurrent edits.
