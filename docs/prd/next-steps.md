# Next Steps

### UX Expert Prompt

Review the BrainStorm Collaboration PRD (`docs/prd.md`) and create a detailed UI/UX design specification. Focus on the whiteboard canvas layout, floating toolbar design, room creation/joining flows, and the real-time collaboration experience (cursor presence, user indicators). The platform targets WFH/remote workers and emphasizes simplicity and speed.

### Architect Prompt

Review the BrainStorm Collaboration PRD (`docs/prd.md`) and project brief (`docs/brief.md`) and create the technical architecture document. The stack is Next.js + Fabric.js (frontend), Express.js + Socket.io (backend), PostgreSQL + Redis (data). Focus on the monorepo structure, real-time synchronization architecture, canvas state management, room lifecycle, and deployment topology. Address how Fabric.js canvas state is serialized and synchronized via Socket.io, and how the system handles concurrent edits.
