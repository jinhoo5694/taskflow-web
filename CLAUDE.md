# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

- `npm run dev` - Start development server (http://localhost:3000)
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## Architecture

This is a Next.js 16 project using the App Router with TypeScript and Tailwind CSS v4.

### Key Technologies
- **Next.js 16** with App Router (all routes in `app/` directory)
- **React 19** with Server Components by default
- **Tailwind CSS v4** using the new `@import "tailwindcss"` syntax
- **TypeScript** with strict mode enabled

### Path Alias
`@/*` maps to the project root (configured in tsconfig.json)

### Styling
- Tailwind CSS v4 with PostCSS integration
- CSS variables for theming defined in `app/globals.css`
- Geist font family (sans and mono) loaded via `next/font/google`
- Dark mode via `prefers-color-scheme` media query
