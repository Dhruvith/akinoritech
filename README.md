# Akinori Technologies (`AKINORITECH`)

Redesigned marketing and careers website for **Akinori Technologies** ([akinoritech.com](https://akinoritech.com/)), preserving the company's complete original information with an editorial design system, tactile `xevrion/ui-lab` interactions, real Unsplash stock photography (optimized to WebP), and responsive accessibility compliance across mobile, tablet, and desktop.

## Highlights
- **Faithful Content & Redirects:** Includes every page (`Home`, `Who We Are`, `What We Do`, `Careers`, `Let’s Connect`), all 6 Core Technology Solutions, all 3 Digital Transformation Practices, all 5 Focus Industries, Vision/Mission/Core Values, the **PLM Engineer (Part-Time PLM Practice Lead)** opening with its direct external Apply redirect matching `akinoritech.com/careers/` (plus a direct `Email HR` modal to `hr@akinoritech.com`), and official Sanford, FL contact details.
- **Interactive Craft (`xevrion/ui-lab`, MIT):** Adapted standalone components from [lab.xevrion.dev](https://lab.xevrion.dev/):
  - `CapabilitiesDataTable` — sortable, multi-selectable capabilities & practices matrix with zero-bounce row reordering, mobile-safe layout, and floating bulk action bar (`Copy brief`, `Inquire selected`).
  - `Sheet` — native iOS-curve flick-to-dismiss detail drawer for inspecting any capability inline.
  - `SlidingTabs` — dual-spring clipped underline tabs for Focus Industries (wraps cleanly on mobile/tablet).
  - `Marquee` — WAAPI optical-lens marquee pausing smoothly on hover with real focus sectors & PLM platforms.
  - `FocusParagraph` — interactive sentence-by-sentence focus paragraph on Home.
  - `HoverPreviewRow` — velocity-tilted pointer-following photo preview across Digital Transformation Practices.
  - `CopyEmail` — 3D split-flap wave copy interaction for phone and email.
  - `DirectionalUnderline` — pointer-entry-aware `clip-path` underlines.
  - `MagneticButton`, `Accordion`, and `SendButton` (quadratic-bezier paper-plane flight).
- **Real Stock Photography:** All photography is real, license-free Unsplash stock imagery bundled locally as optimized WebP (`1.23 MB` total across 11 photos).
- **Performance & Accessibility:** Route-level code splitting (`React.lazy` + `Suspense`), explicit image dimensions (`width`/`height`, `loading="lazy"`, `fetchPriority="high"` on hero), `robots.txt` + `sitemap.xml`, keyboard navigation, `16px` mobile form inputs (no iOS auto-zoom), focus-visible states, and full `prefers-reduced-motion` support.

## Tech Stack
- React 19 + TypeScript
- Vite 7
- Tailwind CSS v4
- Motion (`motion/react`)
- React Router v7 (`HashRouter`)
- Lucide React

## Development
```bash
npm install
npm run dev
npm run build
```

## Credits
- Interaction components adapted from [`xevrion/ui-lab`](https://github.com/xevrion/ui-lab) (MIT License) by Yash Bavadiya.
- Photography via [Unsplash](https://unsplash.com/).
- Audited against [`pbakaus/impeccable`](https://github.com/pbakaus/impeccable) and [`vercel-labs/web-interface-guidelines`](https://github.com/vercel-labs/web-interface-guidelines).
