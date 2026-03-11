# Story: Room View Shell & User Presence Display

**Module:** Room Management
**Story ID:** S-2.3
**Epic:** [Room Management](epic-room-management.md)
**Priority:** High

## User Story

**As a** user,
**I want** to see a room page with the room name, connected users count, and a placeholder canvas area,
**so that** I know I'm in the right room and can see who else is present.

## Acceptance Criteria

1. The room page (`/room/[id]`) displays the room name, visibility badge (public/private), and a placeholder canvas area
2. A user count indicator shows the number of currently connected users in the room
3. The room share info (link, passkey for private rooms) is accessible via a share button/panel
4. A "Copy Link" button copies the room URL to clipboard with confirmation feedback
5. The page layout reserves the majority of screen space for the canvas area (to be implemented in the Whiteboard Canvas module)
6. If the room does not exist or the user has not validated access, they are redirected appropriately

## Technical Notes

- Canvas area is a placeholder div at this stage; Fabric.js integration comes in the Whiteboard Canvas module
- User presence count will be driven by Socket.io in the Real-Time Collaboration module; use static placeholder initially

## Dependencies

- S-2.2: Room Joining & Access Validation
