# Story: Canvas State Sync for Late Joiners

**Module:** Real-Time Collaboration
**Story ID:** S-4.3
**Epic:** [Real-Time Collaboration](epic-real-time-collaboration.md)
**Priority:** High

## User Story

**As a** user joining a room that already has content,
**I want** to see the current state of the whiteboard when I join,
**so that** I can immediately see what others have been working on.

## Acceptance Criteria

1. The server maintains a current canvas state snapshot for each active room (stored in Redis or in-memory)
2. When a new user connects to a room, the server sends the full canvas state as a Fabric.js JSON payload
3. The joining client loads the received canvas state, rendering all existing objects
4. The state sync happens before the user can start interacting, ensuring a consistent starting point
5. Canvas state is updated on the server after each modification event (debounced for performance)
6. If the canvas state is large, loading is handled gracefully with a brief loading indicator

## Technical Notes

- Store serialized canvas JSON in Redis with room ID as key
- Debounce state updates on server (e.g., 500ms after last change)
- Use Fabric.js `loadFromJSON()` to restore canvas state on client

## Dependencies

- S-4.2: Real-Time Canvas Synchronization
