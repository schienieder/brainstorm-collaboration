# Epic 3: Real-Time Collaboration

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
