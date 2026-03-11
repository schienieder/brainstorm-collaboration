# Story: Undo/Redo & Canvas Clear

**Module:** Whiteboard Canvas
**Story ID:** S-3.6
**Epic:** [Whiteboard Canvas & Drawing Tools](epic-whiteboard-canvas.md)
**Priority:** Medium

## User Story

**As a** user,
**I want** to undo and redo my recent actions on the canvas,
**so that** I can correct mistakes without manually finding and deleting objects.

## Acceptance Criteria

1. Undo (Ctrl/Cmd+Z) reverts the most recent canvas action (draw, add text, add shape, move, resize, delete)
2. Redo (Ctrl/Cmd+Shift+Z or Ctrl/Cmd+Y) re-applies the most recently undone action
3. Undo/redo buttons are available in the toolbar for discoverability
4. The undo stack maintains at least the last 30 actions
5. The canvas clear button (visible to room creator only) removes all objects after a confirmation prompt
6. Undo/redo applies only to the current user's actions (does not undo other users' work -- relevant for real-time collaboration)

## Technical Notes

- Implement a custom action stack since Fabric.js does not have built-in undo/redo
- Each action should capture before/after state for reversal
- Canvas clear should emit a socket event when real-time collaboration is integrated

## Dependencies

- S-3.5: Selection, Manipulation & Deletion
