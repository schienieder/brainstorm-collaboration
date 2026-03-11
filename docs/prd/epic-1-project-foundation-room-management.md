# Epic 1: Project Foundation & Room Management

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
