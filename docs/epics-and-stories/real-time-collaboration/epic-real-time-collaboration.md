# Epic: Real-Time Collaboration

**Module:** Real-Time Collaboration
**Epic ID:** E-4
**Source:** PRD Epic 3

## Goal

Implement Socket.io-based real-time synchronization so that multiple users in the same room see each other's canvas changes live, including cursor presence, canvas state sync for late joiners, and graceful disconnect/reconnect handling -- delivering the core collaborative experience.

## Scope

- Socket.io server and client integration with room-based channels
- Real-time broadcasting of canvas object changes (add, modify, move, delete)
- Full canvas state sync for users joining mid-session
- Live cursor presence with display name labels
- Graceful disconnect/reconnect with state recovery

## Stories

| ID | Story | Priority |
|----|-------|----------|
| S-4.1 | [Socket.io Integration & Room Channels](story-socketio-integration-room-channels.md) | High |
| S-4.2 | [Real-Time Canvas Synchronization](story-real-time-canvas-sync.md) | High |
| S-4.3 | [Canvas State Sync for Late Joiners](story-canvas-state-sync-late-joiners.md) | High |
| S-4.4 | [Cursor Presence & User Awareness](story-cursor-presence-user-awareness.md) | Medium |
| S-4.5 | [Disconnect/Reconnect Handling](story-disconnect-reconnect-handling.md) | Medium |

## Dependencies

- Epic: Project Foundation (Redis for Socket.io adapter)
- Epic: Room Management (room system must exist)
- Epic: Whiteboard Canvas (canvas must be functional for sync)

## Acceptance Criteria Summary

- Socket.io connects users to room-based channels
- Canvas changes are broadcast and rendered in real time (< 200ms latency)
- Late joiners receive the full current canvas state
- User cursors are visible to other participants
- Disconnections are handled gracefully with automatic reconnection
