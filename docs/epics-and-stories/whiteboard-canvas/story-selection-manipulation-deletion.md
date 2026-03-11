# Story: Selection, Manipulation & Deletion

**Module:** Whiteboard Canvas
**Story ID:** S-3.5
**Epic:** [Whiteboard Canvas & Drawing Tools](epic-whiteboard-canvas.md)
**Priority:** High

## User Story

**As a** user,
**I want** to select, move, resize, and delete any object on the canvas,
**so that** I can rearrange and refine my whiteboard content.

## Acceptance Criteria

1. A selection/pointer tool is the default active tool in the toolbar
2. Clicking an object selects it, showing resize handles and a bounding box
3. Selected objects can be dragged to a new position on the canvas
4. Selected objects can be resized via corner/edge handles
5. Pressing the Delete/Backspace key removes the selected object from the canvas
6. A delete button in the toolbar also removes the selected object (for users without keyboard)
7. Clicking on empty canvas area deselects any selected object
8. Multi-select via click+drag marquee or Shift+click to select multiple objects and move/delete them together

## Technical Notes

- Fabric.js provides built-in selection, move, and resize functionality
- Keyboard event listeners for Delete/Backspace key handling
- Multi-select uses Fabric.js `ActiveSelection` group

## Dependencies

- S-3.1: Fabric.js Canvas Integration
