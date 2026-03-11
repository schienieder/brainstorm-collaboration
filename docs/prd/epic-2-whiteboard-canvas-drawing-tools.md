# Epic 2: Whiteboard Canvas & Drawing Tools

**Expanded Goal:** This epic integrates Fabric.js into the room view and builds out all the drawing tools that make the whiteboard functional. Users will be able to draw freehand with a pencil tool, add and edit text, place and manipulate basic shapes, select/move/resize/delete objects, choose colors, and undo/redo actions. By the end of this epic, a single user has a fully functional whiteboard experience within a room.

### Story 2.1: Fabric.js Canvas Integration

**As a** user,
**I want** to see a working whiteboard canvas when I enter a room,
**so that** I have a blank space to start drawing and collaborating.

#### Acceptance Criteria

1. Fabric.js canvas is rendered in the room view, occupying the full available space below/beside the room header
2. The canvas is client-side rendered only (no SSR) using dynamic imports in Next.js
3. The canvas resizes responsively when the browser window is resized
4. The canvas has a white background and subtle border/shadow to distinguish it from the page background
5. Basic mouse interactions work on the canvas (click, drag) confirming Fabric.js is properly initialized
6. The canvas instance is accessible via React state/ref for subsequent tool integration

### Story 2.2: Freehand Drawing (Pencil Tool)

**As a** user,
**I want** to draw freehand on the whiteboard with a pencil tool,
**so that** I can sketch ideas, annotate, and express thoughts visually.

#### Acceptance Criteria

1. A floating toolbar is displayed alongside the canvas with a pencil/pen tool button
2. When the pencil tool is active, mouse drag creates freehand drawing paths on the canvas
3. Users can adjust stroke color via a color picker (minimum 8 preset colors + custom color option)
4. Users can adjust stroke width (thin, medium, thick -- at least 3 options)
5. Drawing paths are rendered smoothly without visible lag or jagged edges
6. The active tool is visually indicated in the toolbar (highlighted/selected state)
7. An eraser tool allows users to click on and remove individual drawn paths

### Story 2.3: Text Input Tool

**As a** user,
**I want** to add text labels and annotations to the whiteboard,
**so that** I can communicate written ideas alongside drawings.

#### Acceptance Criteria

1. A text tool button is added to the floating toolbar
2. When the text tool is active, clicking on the canvas creates an editable text element at that position
3. Users can type, edit, and finish editing text elements (click outside or press Escape to deselect)
4. Text color is controlled by the same color picker used for drawing tools
5. Text elements can be selected, moved, and resized using the selection tool
6. Text font size adjusts proportionally when the text element is resized
7. Double-clicking an existing text element re-enters edit mode

### Story 2.4: Basic Shapes Tool

**As a** user,
**I want** to add basic shapes (rectangle, circle, line, arrow, triangle) to the whiteboard,
**so that** I can create diagrams, flowcharts, and structured visual content.

#### Acceptance Criteria

1. A shapes dropdown/submenu is added to the toolbar with options: rectangle, circle, line, arrow, triangle
2. When a shape tool is active, click-and-drag on the canvas creates the selected shape
3. Shapes have configurable stroke color (from the shared color picker) and fill color (including transparent/no fill)
4. Shapes have a visible stroke by default and can be toggled between filled and outlined
5. All shapes can be selected, moved, resized, and deleted using the selection tool
6. Arrow shape renders with a directional arrowhead at one end
7. Shapes maintain their proportions when resized (with option to free-resize by holding Shift or similar modifier)

### Story 2.5: Selection, Manipulation & Deletion

**As a** user,
**I want** to select, move, resize, and delete any object on the canvas,
**so that** I can rearrange and refine my whiteboard content.

#### Acceptance Criteria

1. A selection/pointer tool is the default active tool in the toolbar
2. Clicking an object selects it, showing resize handles and a bounding box
3. Selected objects can be dragged to a new position on the canvas
4. Selected objects can be resized via corner/edge handles
5. Pressing the Delete/Backspace key removes the selected object from the canvas
6. A delete button in the toolbar also removes the selected object (for users without keyboard)
7. Clicking on empty canvas area deselects any selected object
8. Multi-select via click+drag marquee or Shift+click to select multiple objects and move/delete them together

### Story 2.6: Undo/Redo & Canvas Clear

**As a** user,
**I want** to undo and redo my recent actions on the canvas,
**so that** I can correct mistakes without manually finding and deleting objects.

#### Acceptance Criteria

1. Undo (Ctrl/Cmd+Z) reverts the most recent canvas action (draw, add text, add shape, move, resize, delete)
2. Redo (Ctrl/Cmd+Shift+Z or Ctrl/Cmd+Y) re-applies the most recently undone action
3. Undo/redo buttons are available in the toolbar for discoverability
4. The undo stack maintains at least the last 30 actions
5. The canvas clear button (visible to room creator only) removes all objects after a confirmation prompt
6. Undo/redo applies only to the current user's actions (does not undo other users' work -- relevant for Epic 3)

---
