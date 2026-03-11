# Story: Room Sharing & Invite Flow Polish

**Module:** Room Management
**Story ID:** S-2.4
**Epic:** [Room Management](epic-room-management.md)
**Priority:** Medium

## User Story

**As a** room creator,
**I want** a polished share panel that makes it easy to invite others to my whiteboard room,
**so that** I can quickly get collaborators into the room.

## Acceptance Criteria

1. A "Share" button in the room header opens a share panel/popover
2. The share panel displays the room link with a one-click "Copy" button and copy-confirmation feedback
3. For private rooms, the passkey is displayed (masked by default, with a reveal toggle) and has its own copy button
4. For private rooms, an "Invite by Email" option allows entering email addresses that are granted access (stored server-side as allowed emails for the room)
5. Invited email validation: when joining a private room, users can enter their email as an alternative to the passkey
6. The share panel is styled consistently with the overall UI design

## Technical Notes

- Email invite requires a new `room_invites` table or an `allowed_emails` JSON column on the rooms table
- No actual email sending for MVP; just whitelist-based access
- Clipboard API for copy functionality with fallback

## Dependencies

- S-2.3: Room View Shell & User Presence Display
