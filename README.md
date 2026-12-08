# Mulu Girmay — Portfolio

Personal portfolio website for **Mulu Girmay Gebru**, a fourth-year software engineering student at Addis Ababa University (AI Stream) and full-stack web & cross-platform mobile developer specializing in the MERN stack and Flutter.

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **UI & Language:** React 19, TypeScript 5
- **Styling:** Tailwind CSS 4 with custom CSS variables (`Instrument Sans` & `Instrument Serif` typography, light/dark theme support)
- **Analytics:** `@vercel/analytics` (enabled in production)
- **Utilities:** `clsx`, `tailwind-merge`

## Features

- **Interactive Hero Section:** Responsive HTML5 `<canvas>` dot-grid background (`DotGrid`) that reacts to pointer movement and respects `prefers-reduced-motion`, paired with a grayscale portrait (`Portrait`) and navigation header (`Header`).
- **Light / Dark Theme Toggle:** System-preference-aware theme (`prefers-color-scheme`) with manual toggle via `ThemeToggle` (`data-theme` on `<html>`).
- **Structured Portfolio Sections:**
  - **About Me:** Summary of background, engineering focus, and core strengths.
  - **Experience:** Paid Software Engineering Internship at SWENETX Technology (Kebu Restaurant Management System).
  - **Work:** Selected projects (`worldGram`, `QuickReach`, `Kebu RMS`, `Legal Blog`, `CryptoMobileApp`, `Dr. Sol Portfolio`) with expandable details and live/source links.
  - **Skills:** Categorized technical skills across Languages, Frontend, Backend, Mobile, Databases, Tools & Practices, and AI Integration.
  - **Contact:** Direct email, phone, location, and GitHub/LinkedIn links.
- **Dedicated Projects Catalog (`/projects`):** Filterable project listing by category (`All`, `Frontend`, `Full stack`, `Mobile`, `AI integrated`) synced with URL hash fragments.
- **Mobile Section Transitions:** IntersectionObserver-powered reveal animations on mobile viewports (`MobileSectionTransition`).

## Project Structure

```text
├── app/
│   ├── globals.css          # Global styles, theme variables, and responsive layout
│   ├── icon.svg             # Site favicon
│   ├── layout.tsx           # Root layout, metadata, viewport, and Vercel Analytics
│   ├── page.tsx             # Home page assembling hero and portfolio sections
│   └── projects/
│       └── page.tsx         # Full filterable project catalog page
├── components/
│   ├── MobileSectionTransition.tsx
│   ├── ProjectRow.tsx
│   ├── Section.tsx
│   ├── ThemeToggle.tsx
│   ├── hero/
│   │   ├── DotGrid.tsx      # Interactive canvas background
│   │   ├── Hero.tsx
│   │   └── Portrait.tsx
│   ├── layout/
│   │   ├── Footer.tsx
│   │   └── Header.tsx
│   └── sections/
│       ├── About.tsx
│       ├── Contact.tsx
│       ├── Experience.tsx
│       ├── ProjectCatalog.tsx
│       ├── Skills.tsx
│       └── Work.tsx
├── data/
│   ├── experience.ts        # Work experience entries
│   ├── profile.ts           # Personal info, bio, and social/contact links
│   ├── projects.ts          # Project metadata, stacks, categories, and links
│   └── skills.ts            # Grouped skill lists
├── lib/
│   └── utils.ts             # Class name helper (`cn`)
├── public/
│   └── me.jpg               # Portrait image
├── next.config.mjs
├── package.json
├── postcss.config.mjs
└── tsconfig.json
```

## Getting Started

Install dependencies and start the development server using `npm` or `pnpm`:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view the site.

## Available Scripts

- `npm run dev` / `pnpm dev` — Start the Next.js development server
- `npm run build` / `pnpm build` — Create an optimized production build
- `npm run start` / `pnpm start` — Serve the production build locally
- `npm run lint` / `pnpm lint` — Run ESLint across the repository
