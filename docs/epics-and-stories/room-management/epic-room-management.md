# Epic: Room Management

**Module:** Room Management
**Epic ID:** E-2
**Source:** PRD Epic 1 (partial) + Epic 4 (Story 4.2)

## Goal

Implement the complete room lifecycle -- creating rooms (public/private), generating shareable links and passkeys, joining rooms with access validation, displaying the room view shell with user presence, and providing a polished sharing/invite experience.

## Scope

- Room creation API and frontend UI
- Room joining with passkey validation for private rooms
- Room view shell with header, presence indicator, and canvas placeholder
- Share panel with copy-to-clipboard, passkey reveal, and email invite flow

## Stories

| ID | Story | Priority |
|----|-------|----------|
| S-2.1 | [Room Creation API & UI](story-room-creation-api-ui.md) | High |
| S-2.2 | [Room Joining & Access Validation](story-room-joining-access-validation.md) | High |
| S-2.3 | [Room View Shell & User Presence Display](story-room-view-shell-user-presence.md) | High |
| S-2.4 | [Room Sharing & Invite Flow Polish](story-room-sharing-invite-flow.md) | Medium |

## Dependencies

- Epic: Project Foundation (monorepo, database, and Redis must be in place)

## Acceptance Criteria Summary

- Users can create public and private rooms through the UI
- Users can join rooms via link/code with passkey validation for private rooms
- Room view displays room info, user count, and canvas placeholder
- Share panel provides easy room link/passkey sharing and email invites
