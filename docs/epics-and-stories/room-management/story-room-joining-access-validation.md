# Story: Room Joining & Access Validation

**Module:** Room Management
**Story ID:** S-2.2
**Epic:** [Room Management](epic-room-management.md)
**Priority:** High

## User Story

**As a** user,
**I want** to join an existing whiteboard room via a link or room code, with passkey verification for private rooms,
**so that** I can collaborate with others on the shared whiteboard.

## Acceptance Criteria

1. `GET /api/rooms/:id` endpoint returns room metadata (name, visibility) -- does not expose passkey hash
2. `POST /api/rooms/:id/join` endpoint validates access: public rooms allow immediate entry; private rooms require a matching passkey
3. The landing page displays a "Join Room" input where users can paste a room link or enter a room code
4. When navigating to a private room URL, a passkey prompt is displayed before granting canvas access
5. Users provide a display name before entering the room (simple text input, stored in session/memory only)
6. On successful join, the user is directed to the whiteboard canvas view for that room
7. Invalid room IDs return a 404 with a user-friendly "Room not found" message
8. Incorrect passkeys return a 401 with a "Invalid passkey" message; no information leakage about the room

## Technical Notes

- Passkey comparison must be done server-side only
- Display name is ephemeral (no user accounts for MVP)
- Consider storing join session in a cookie or sessionStorage for reconnection

## Dependencies

- S-2.1: Room Creation API & UI
