# Story: Socket.io Integration & Room Channels

**Module:** Real-Time Collaboration
**Story ID:** S-4.1
**Epic:** [Real-Time Collaboration](epic-real-time-collaboration.md)
**Priority:** High

## User Story

**As a** developer,
**I want** Socket.io set up on both server and client with room-based channels,
**so that** real-time events can be broadcast to all users within a specific whiteboard room.

## Acceptance Criteria

1. Socket.io server is integrated with the Express.js server, sharing the same HTTP server instance
2. Socket.io client is initialized in the Next.js room view, connecting when a user enters a room
3. Users join a Socket.io room matching their whiteboard room ID upon connection
4. The server tracks connected users per room (display name, socket ID) and broadcasts user join/leave events
5. The user presence count in the room header updates in real time as users connect and disconnect
6. Redis adapter is configured for Socket.io to support future horizontal scaling
7. WebSocket connection uses WSS (secure WebSocket) in production
8. Connection errors and reconnection attempts are handled gracefully on the client

## Technical Notes

- Use `@socket.io/redis-adapter` for Redis integration
- Socket.io rooms map 1:1 to whiteboard rooms
- Client should store socket instance in React context for access across components

## Dependencies

- S-1.2: Database & Redis Setup
- S-2.3: Room View Shell & User Presence Display
