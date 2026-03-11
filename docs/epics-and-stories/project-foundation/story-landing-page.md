# Story: Landing Page

**Module:** Project Foundation
**Story ID:** S-1.3
**Epic:** [Project Foundation](epic-project-foundation.md)
**Priority:** High

## User Story

**As a** visitor,
**I want** to see a clean, inviting landing page when I open the app,
**so that** I immediately understand what BrainStorm Collaboration is and can create or join a room with zero friction.

## Acceptance Criteria

1. The page fills the full viewport (100vh, 100% width) with no scrollbar on desktop
2. App name "BrainStorm" and a short tagline are prominently displayed
3. Two primary CTAs are visible: "Create a Room" and "Join a Room"
4. The design uses a clean, minimal aesthetic with a teal/blue accent color
5. Dark mode is supported via `prefers-color-scheme`
6. The layout is responsive — works well on desktop and tablet
7. CTAs are non-functional placeholders for now (no routing or backend)
8. Page metadata (title, description) reflects the product name

## Technical Notes

- Replace the default Next.js boilerplate `page.tsx`
- Use Tailwind CSS for all styling
- Keep it a single server component — no client-side JS needed yet
- Use Geist font already configured in layout.tsx

## Dependencies

- None
