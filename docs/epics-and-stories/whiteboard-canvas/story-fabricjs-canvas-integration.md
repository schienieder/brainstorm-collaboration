# Story: Fabric.js Canvas Integration

**Module:** Whiteboard Canvas
**Story ID:** S-3.1
**Epic:** [Whiteboard Canvas & Drawing Tools](epic-whiteboard-canvas.md)
**Priority:** High

## User Story

**As a** user,
**I want** to see a working whiteboard canvas when I enter a room,
**so that** I have a blank space to start drawing and collaborating.

## Acceptance Criteria

1. Fabric.js canvas is rendered in the room view, occupying the full available space below/beside the room header
2. The canvas is client-side rendered only (no SSR) using dynamic imports in Next.js
3. The canvas resizes responsively when the browser window is resized
4. The canvas has a white background and subtle border/shadow to distinguish it from the page background
5. Basic mouse interactions work on the canvas (click, drag) confirming Fabric.js is properly initialized
6. The canvas instance is accessible via React state/ref for subsequent tool integration

## Technical Notes

- Use `next/dynamic` with `ssr: false` for Fabric.js components
- Canvas resize should debounce window resize events
- Store canvas ref in React context or zustand for cross-component access

## Dependencies

- S-2.3: Room View Shell & User Presence Display
