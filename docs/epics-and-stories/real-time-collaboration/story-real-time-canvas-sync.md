# Story: Real-Time Canvas Synchronization

**Module:** Real-Time Collaboration
**Story ID:** S-4.2
**Epic:** [Real-Time Collaboration](epic-real-time-collaboration.md)
**Priority:** High

## User Story

**As a** user,
**I want** to see other users' drawings, text, and shapes appear on my canvas in real time,
**so that** we can collaborate visually as if we were in the same room.

## Acceptance Criteria

1. When a user completes a drawing action (finishes a pencil stroke, places text, adds a shape), the new/modified object is serialized and emitted to the server
2. The server broadcasts the canvas event to all other users in the same room
3. Receiving clients deserialize the object and add/update it on their local Fabric.js canvas
4. Object movements, resizes, and deletions are also synchronized in real time
5. Synchronization latency is under 200ms on standard connections
6. Canvas objects include a unique ID to enable accurate updates and deletions across clients
7. Concurrent edits to different objects do not conflict or cause visual glitches

## Technical Notes

- Serialize objects using Fabric.js `toJSON()` with custom properties (unique ID)
- Event types: `object:added`, `object:modified`, `object:removed`
- Use object UUID to match local and remote objects for updates/deletions

## Dependencies

- S-4.1: Socket.io Integration & Room Channels
- S-3.1: Fabric.js Canvas Integration
