# Story: Canvas Pan & Zoom

**Module:** Whiteboard Canvas
**Story ID:** S-3.7
**Epic:** [Whiteboard Canvas & Drawing Tools](epic-whiteboard-canvas.md)
**Priority:** Medium

## User Story

**As a** user,
**I want** to pan and zoom the whiteboard canvas,
**so that** I can navigate large drawings and focus on specific areas.

## Acceptance Criteria

1. Mouse wheel/trackpad scroll zooms the canvas in and out (configurable min/max zoom levels)
2. Middle-click drag or Space+drag pans the canvas viewport
3. Zoom level is displayed as a percentage indicator on the canvas
4. A "Reset view" or "Fit to content" button returns the canvas to default zoom and position
5. Pan and zoom state is local to each user (not synchronized across users)
6. Zoom and pan interactions are smooth (60fps) and do not interfere with drawing tools

## Technical Notes

- Use Fabric.js viewport transform for zoom and pan
- Space key held = temporary pan mode (release returns to previous tool)
- Min zoom ~25%, max zoom ~400%

## Dependencies

- S-3.1: Fabric.js Canvas Integration
