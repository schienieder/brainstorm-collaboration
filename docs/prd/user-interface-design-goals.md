# User Interface Design Goals

### Overall UX Vision

A clean, minimal interface that puts the whiteboard canvas front and center. The UI should feel like opening a blank piece of paper -- immediate, uncluttered, and inviting. Tool controls should be discoverable but non-intrusive, staying out of the way until needed. The experience should feel fast: creating a room, joining a room, and starting to draw should each take seconds, not minutes.

### Key Interaction Paradigms

- **Canvas-first layout**: The whiteboard occupies the vast majority of the screen; toolbars are compact and positioned at edges
- **Direct manipulation**: Users interact with canvas objects directly (click to select, drag to move, handles to resize)
- **Toolbar-driven tools**: A minimal floating toolbar for switching between pencil, text, shapes, selection, and eraser
- **Modal-light**: Room creation and joining use simple inline forms or lightweight modals, not full-page flows
- **Cursor presence**: Show other users' cursors on the canvas in real time with name labels to create a sense of co-presence

### Core Screens and Views

- **Landing/Home Page**: Simple page with two primary actions -- "Create a Room" and "Join a Room" (via code/link)
- **Room Creation Flow**: Inline form or modal to set room name, visibility (public/private), and generate a passkey if private
- **Join Room Flow**: Input field for room code/link, passkey prompt if the room is private
- **Whiteboard Canvas View**: The main collaboration screen -- full canvas with floating toolbar, user presence indicator, and room info
- **Room Share Panel**: Lightweight panel/popover showing room link, passkey (if private), and copy-to-clipboard actions

### Accessibility: WCAG AA

Basic WCAG AA compliance: keyboard navigable toolbar, sufficient color contrast, screen reader labels for controls, focus indicators on interactive elements.

### Branding

- Clean, modern aesthetic with a neutral color scheme (white canvas, subtle gray/dark UI chrome)
- Accent color for branding and interactive elements (e.g., a vibrant blue or teal)
- Friendly, approachable tone -- this is a collaboration tool, not an enterprise product
- No specific style guide yet; keep it minimal and professional

### Target Device and Platforms: Web Responsive

Primary target is desktop web browsers (where most WFH work happens). The layout should be responsive enough to function on tablets, but mobile phone optimization is not required for MVP.

---
