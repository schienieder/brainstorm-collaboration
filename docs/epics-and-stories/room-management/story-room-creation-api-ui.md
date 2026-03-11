# Story: Room Creation API & UI

**Module:** Room Management
**Story ID:** S-2.1
**Epic:** [Room Management](epic-room-management.md)
**Priority:** High

## User Story

**As a** user,
**I want** to create a new whiteboard room by providing a room name and choosing public or private visibility,
**so that** I can set up a collaboration space for myself and others.

## Acceptance Criteria

1. `POST /api/rooms` endpoint accepts `{ name, visibility, passkey? }` and creates a room in the database
2. For private rooms, the passkey is hashed (bcrypt) before storage; the raw passkey is returned only in the creation response
3. The API returns the room object including `id`, `name`, `visibility`, `shareLink`, and `passkey` (if private)
4. The landing page displays a "Create Room" form with fields for room name, visibility toggle (public/private), and conditional passkey input
5. On successful creation, the user is redirected to the room page (`/room/[id]`)
6. Input validation: room name is required (3-50 chars); passkey is required when visibility is private (min 4 chars)
7. Error states are displayed for validation failures and API errors

## Technical Notes

- Use bcrypt for passkey hashing; never store raw passkeys
- Room IDs should be UUIDs to prevent enumeration
- Frontend form should conditionally show passkey input based on visibility toggle

## Dependencies

- S-1.1: Monorepo Setup & Project Scaffolding
- S-1.2: Database & Redis Setup
