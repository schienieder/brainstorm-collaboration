# Story: Text Input Tool

**Module:** Whiteboard Canvas
**Story ID:** S-3.3
**Epic:** [Whiteboard Canvas & Drawing Tools](epic-whiteboard-canvas.md)
**Priority:** High

## User Story

**As a** user,
**I want** to add text labels and annotations to the whiteboard,
**so that** I can communicate written ideas alongside drawings.

## Acceptance Criteria

1. A text tool button is added to the floating toolbar
2. When the text tool is active, clicking on the canvas creates an editable text element at that position
3. Users can type, edit, and finish editing text elements (click outside or press Escape to deselect)
4. Text color is controlled by the same color picker used for drawing tools
5. Text elements can be selected, moved, and resized using the selection tool
6. Text font size adjusts proportionally when the text element is resized
7. Double-clicking an existing text element re-enters edit mode

## Technical Notes

- Use Fabric.js `IText` or `Textbox` for interactive text editing
- Share the color picker state with the pencil and shapes tools

## Dependencies

- S-3.2: Freehand Drawing (Pencil Tool) -- toolbar and color picker established
