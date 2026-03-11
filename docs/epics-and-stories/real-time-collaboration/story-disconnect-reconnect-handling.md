# Story: Disconnect/Reconnect Handling

**Module:** Real-Time Collaboration
**Story ID:** S-4.5
**Epic:** [Real-Time Collaboration](epic-real-time-collaboration.md)
**Priority:** Medium

## User Story

**As a** user,
**I want** my session to recover gracefully if my connection drops temporarily,
**so that** I don't lose my work or have to rejoin the room manually.

## Acceptance Criteria

1. When a WebSocket connection drops, the client shows a subtle "Reconnecting..." indicator
2. Socket.io automatic reconnection attempts are configured (exponential backoff)
3. Upon successful reconnection, the client re-joins the room and receives the latest canvas state
4. The user's display name and cursor color are preserved across reconnections
5. Other users see the disconnected user's presence temporarily removed and restored upon reconnection
6. If the room no longer exists (all users left during disconnection), the user is shown a "Room ended" message with an option to create a new room

## Technical Notes

- Socket.io has built-in reconnection; configure `reconnectionAttempts` and `reconnectionDelay`
- Store user identity (display name, color) in client memory for re-join payload
- Server should have a grace period before removing room state after last user disconnects

## Dependencies

- S-4.3: Canvas State Sync for Late Joiners
