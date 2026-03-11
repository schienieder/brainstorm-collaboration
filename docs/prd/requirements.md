# Requirements

### Functional

- **FR1**: Users can create a new whiteboard room and choose its visibility (public or private)
- **FR2**: Public rooms are accessible to anyone with the room link -- no authentication required
- **FR3**: Private rooms require a passkey/code or an invited email address to gain access
- **FR4**: Users can draw freehand on the whiteboard canvas using a pencil/pen tool with adjustable color and stroke width
- **FR5**: Users can add text elements to the whiteboard canvas, position them freely, and edit their content
- **FR6**: Users can place basic shapes on the canvas (rectangle, circle, line, arrow, triangle) with adjustable color, fill, and stroke
- **FR7**: All canvas changes (drawing, text, shapes) are broadcast to all connected users in real time via WebSockets
- **FR8**: Users can select, move, resize, and delete objects they or others have placed on the canvas
- **FR9**: Room creators receive a shareable link (and passkey for private rooms) to invite others
- **FR10**: The system displays a count or list of currently connected users in a room
- **FR11**: Users can choose from a color palette for drawing tools, text, and shapes
- **FR12**: Users can undo and redo their own most recent actions on the canvas
- **FR13**: The whiteboard canvas supports pan and zoom for navigating larger drawings
- **FR14**: When a user joins a room, they receive the current canvas state so they see existing content
- **FR15**: Users can clear/reset the entire canvas (room creator/owner only)

### Non Functional

- **NFR1**: Real-time collaboration latency must be under 200ms for drawing synchronization between connected users
- **NFR2**: The platform must support at least 10 concurrent users per room without degraded performance
- **NFR3**: The application must work on the latest 2 versions of Chrome, Firefox, Safari, and Edge
- **NFR4**: Page load time (time to interactive whiteboard) must be under 3 seconds on standard broadband connections
- **NFR5**: The frontend bundle size should be optimized to minimize initial load time (code splitting, lazy loading of Fabric.js)
- **NFR6**: All WebSocket and HTTP connections must use HTTPS/WSS encryption
- **NFR7**: Private room passkeys must be validated server-side; no client-side bypass possible
- **NFR8**: The system should gracefully handle user disconnections and reconnections without data loss
- **NFR9**: Infrastructure costs must remain within free-tier or minimal-cost hosting limits
- **NFR10**: The codebase must follow consistent coding standards and be maintainable by a solo developer

---
