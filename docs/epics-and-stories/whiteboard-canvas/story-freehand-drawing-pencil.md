# Story: Freehand Drawing (Pencil Tool)

**Module:** Whiteboard Canvas
**Story ID:** S-3.2
**Epic:** [Whiteboard Canvas & Drawing Tools](epic-whiteboard-canvas.md)
**Priority:** High

## User Story

**As a** user,
**I want** to draw freehand on the whiteboard with a pencil tool,
**so that** I can sketch ideas, annotate, and express thoughts visually.

## Acceptance Criteria

1. A floating toolbar is displayed alongside the canvas with a pencil/pen tool button
2. When the pencil tool is active, mouse drag creates freehand drawing paths on the canvas
3. Users can adjust stroke color via a color picker (minimum 8 preset colors + custom color option)
4. Users can adjust stroke width (thin, medium, thick -- at least 3 options)
5. Drawing paths are rendered smoothly without visible lag or jagged edges
6. The active tool is visually indicated in the toolbar (highlighted/selected state)
7. An eraser tool allows users to click on and remove individual drawn paths

## Technical Notes

- Use Fabric.js `PencilBrush` for freehand drawing mode
- Color picker component should be shared across all tools (pencil, text, shapes)
- Eraser can be implemented by selecting and deleting path objects

## Dependencies

- S-3.1: Fabric.js Canvas Integration
