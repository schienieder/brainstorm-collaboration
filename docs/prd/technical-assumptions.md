# Technical Assumptions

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
