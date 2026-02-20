# DevOS Portfolio

An interactive macOS-inspired developer portfolio built with Next.js, React, TypeScript, Tailwind CSS, and Framer Motion.

## Features

- Boot sequence with animated startup log
- Desktop with menu bar, dock, and context menu
- Draggable/resizable app windows
- Window controls: open, focus, minimize, maximize/restore, close
- Built-in apps:
  - About
  - Projects
  - Terminal (with command history + `exit` support)
  - Skills
  - Finder
  - Mail
  - Music

## Tech Stack

- Next.js 16 (App Router)
- React 19
- TypeScript
- Tailwind CSS v4
- Framer Motion
- react-rnd

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

```bash
npm run dev      # start local dev server
npm run lint     # run ESLint
npm run build    # production build
npm run start    # run production server
```

Note: in restricted/sandboxed environments, Turbopack can fail during `npm run build`. If that happens, use:

```bash
npx next build --webpack
```

## Customization

- Update app content in `/components/apps/*`
- Edit desktop/dock behavior in `/components/Desktop.tsx`, `/components/Dock.tsx`, `/components/WindowManager.tsx`
- Tweak visual theme in `/app/globals.css`

## Environment

Copy `.env.example` to `.env.local` only if you add integrations (email, AI features, etc.).

```bash
cp .env.example .env.local
```

Do not commit real credentials.
