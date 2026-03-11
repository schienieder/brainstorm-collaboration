# Story: Cursor Presence & User Awareness

**Module:** Real-Time Collaboration
**Story ID:** S-4.4
**Epic:** [Real-Time Collaboration](epic-real-time-collaboration.md)
**Priority:** Medium

## User Story

**As a** user,
**I want** to see other users' cursors moving on the canvas with their display names,
**so that** I know where others are looking and working, creating a sense of co-presence.

## Acceptance Criteria

1. Each user's mouse position on the canvas is broadcast to other users in the room (throttled to ~20-30 updates/second)
2. Other users' cursors are rendered as small colored indicators with the user's display name label
3. Each user is assigned a distinct cursor color (from a predefined palette) upon joining
4. Cursors of disconnected users are removed from the display
5. Cursor rendering does not interfere with the Fabric.js canvas objects (rendered as an overlay)
6. Cursor updates are lightweight and do not degrade canvas performance

## Technical Notes

- Render cursors as an HTML overlay layer above the canvas (not as Fabric.js objects)
- Throttle mouse move events to 30-50ms intervals
- Use CSS transforms for cursor positioning (GPU-accelerated)

## Dependencies

- S-4.1: Socket.io Integration & Room Channels
