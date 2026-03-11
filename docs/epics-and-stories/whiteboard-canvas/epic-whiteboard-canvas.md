# Epic: Whiteboard Canvas & Drawing Tools

**Module:** Whiteboard Canvas
**Epic ID:** E-3
**Source:** PRD Epic 2 + Epic 4 (Story 4.1)

## Goal

Integrate Fabric.js into the room view and implement all drawing tools -- freehand pencil, text input, basic shapes, selection/manipulation, color picker, undo/redo, and canvas pan/zoom -- delivering a fully functional single-user whiteboard experience.

## Scope

- Fabric.js canvas integration with client-side rendering
- Floating toolbar with tool switching
- Freehand drawing with color and stroke width options
- Text input, editing, and positioning
- Basic shapes (rectangle, circle, line, arrow, triangle) with fill/stroke options
- Object selection, move, resize, delete, and multi-select
- Undo/redo action stack and canvas clear (owner only)
- Canvas pan and zoom navigation

## Stories

| ID | Story | Priority |
|----|-------|----------|
| S-3.1 | [Fabric.js Canvas Integration](story-fabricjs-canvas-integration.md) | High |
| S-3.2 | [Freehand Drawing (Pencil Tool)](story-freehand-drawing-pencil.md) | High |
| S-3.3 | [Text Input Tool](story-text-input-tool.md) | High |
| S-3.4 | [Basic Shapes Tool](story-basic-shapes-tool.md) | High |
| S-3.5 | [Selection, Manipulation & Deletion](story-selection-manipulation-deletion.md) | High |
| S-3.6 | [Undo/Redo & Canvas Clear](story-undo-redo-canvas-clear.md) | Medium |
| S-3.7 | [Canvas Pan & Zoom](story-canvas-pan-zoom.md) | Medium |

## Dependencies

- Epic: Room Management (room view shell must exist to host the canvas)

## Acceptance Criteria Summary

- Fabric.js canvas renders responsively in the room view
- All drawing tools (pencil, text, shapes) are functional via floating toolbar
- Objects can be selected, moved, resized, and deleted
- Undo/redo supports at least 30 actions
- Canvas supports pan and zoom navigation
