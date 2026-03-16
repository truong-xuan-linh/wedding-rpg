# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # Start dev server at http://localhost:3000
npm run build    # Production build (also validates TypeScript)
npm run lint     # ESLint via next lint
npm start        # Serve production build
```

There are no tests in this project.

## Architecture

Single-page Next.js app with a vertical scroll layout. The entry point is `src/app/page.tsx`, which assembles fixed overlays and all page sections.

### Rendering split

- **Server components**: `layout.tsx`, `page.tsx` (metadata lives here)
- **Client components**: every feature component (`"use client"`)
- **Dynamic imports (SSR disabled)**: `PhotoAlbum`, `GuestBook`, `MiniGame` — lazy-loaded via `next/dynamic` inside `ClientDynamicSections.tsx`
- **`useSearchParams` isolation**: `PageContent.tsx` wraps anything that reads URL params; it must live inside a `<Suspense>` boundary in `page.tsx`

### Guest personalization

The `?to=GuestName` URL parameter flows: `PageContent.tsx` (reads via `useSearchParams`) → `WeddingInvitationCard` (full-screen onboarding overlay). Default name when param is absent: `"Bạn"`.

### Onboarding overlay

`WeddingInvitationCard.tsx` renders as a `position: fixed; z-index: 9999` overlay on top of the entire site. It has four phases: `sealed → breaking → opening → open → exiting`. After the user clicks "Bước vào Lễ Cưới →", the overlay fades out and unmounts, revealing the website beneath (which is already rendered in the DOM).

### All wedding data

Every piece of content (couple info, venue, timeline milestones, photo captions, initial guest book wishes) lives in `src/data/mockData.ts`. Edit this file to change any factual information about the wedding.

### Styling conventions

- **No CSS modules or styled-components** — styling is done via inline `style` props and utility classes from `globals.css`
- `globals.css` defines CSS custom properties (colors), reusable pixel-art classes (`.pixel-btn`, `.pixel-card`, `.pixel-border-*`, `.pixel-glow-*`, `.hp-bar-*`), and all `@keyframes` animations
- Tailwind v4 is imported but used minimally; prefer the pixel-art utility classes for consistency
- Font: **Press Start 2P** (Google Fonts), applied globally via `body` in `globals.css`
- Adding a new animation: define the `@keyframes` block in `globals.css`, then reference the animation name in an inline `style` or add a utility class

### Fixed overlays

`MusicPlayer` and `FloatingElements` are mounted once in `ClientSections.tsx` and persist above all scroll content. The invitation card (`z-index: 9999`) sits above these.
