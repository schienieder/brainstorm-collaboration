# Story: Basic Shapes Tool

**Module:** Whiteboard Canvas
**Story ID:** S-3.4
**Epic:** [Whiteboard Canvas & Drawing Tools](epic-whiteboard-canvas.md)
**Priority:** High

## User Story

**As a** user,
**I want** to add basic shapes (rectangle, circle, line, arrow, triangle) to the whiteboard,
**so that** I can create diagrams, flowcharts, and structured visual content.

## Acceptance Criteria

1. A shapes dropdown/submenu is added to the toolbar with options: rectangle, circle, line, arrow, triangle
2. When a shape tool is active, click-and-drag on the canvas creates the selected shape
3. Shapes have configurable stroke color (from the shared color picker) and fill color (including transparent/no fill)
4. Shapes have a visible stroke by default and can be toggled between filled and outlined
5. All shapes can be selected, moved, resized, and deleted using the selection tool
6. Arrow shape renders with a directional arrowhead at one end
7. Shapes maintain their proportions when resized (with option to free-resize by holding Shift or similar modifier)

## Technical Notes

- Use Fabric.js `Rect`, `Circle`, `Line`, `Triangle`, and `Polygon`/`Path` for arrow
- Arrow requires custom rendering with arrowhead (Fabric.js line + triangle group or custom path)
- Fill toggle can default to transparent fill with colored stroke

## Dependencies

- S-3.2: Freehand Drawing (Pencil Tool) -- toolbar and color picker established
