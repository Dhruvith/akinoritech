# Akinori Technologies (`AKINORITECH`)

Redesigned marketing and careers website for **Akinori Technologies** ([akinoritech.com](https://akinoritech.com/)), preserving the company's complete original information with a refined editorial design system and tactile interaction components.

## Highlights
- **Faithful Content:** Includes every page (`Home`, `Who We Are`, `What We Do`, `Careers`, `Let’s Connect`), all 6 Core Technology Solutions, all 3 Digital Transformation Practices, all 5 Focus Industries, Vision/Mission/Core Values, the PLM Engineer (Part-Time PLM Practice Lead) opening, and official Sanford, FL contact details.
- **Bug Fixes vs. Original Site:**
  - Replaces the careers page's misdirected external Apply link with a dedicated in-app application flow pre-addressed to `hr@akinoritech.com`.
  - Replaces the broken contact form with full client-side validation, pre-filled service inquiry support from the Capabilities Data Table, and direct email dispatch.
  - Removes dead `#` social link placeholders.
- **Interaction Craft (`xevrion/ui-lab`, MIT):** Integrates adapted standalone components from [lab.xevrion.dev](https://lab.xevrion.dev/) (`DataTable`, `SlidingTabs`, `CopyEmail`, `DirectionalUnderline`, `MagneticButton`, `Accordion`, and `SendButton`).
- **Cohesive Photography:** Bespoke editorial photography bundled locally in `src/assets/` for instant load and zero external hotlink risk.
- **Accessible & Motion-Safe:** Semantic HTML, skip-to-content link, ARIA roles/live regions, keyboard navigation, and full `prefers-reduced-motion` support.

## Tech Stack
- React 19 + TypeScript
- Vite 7
- Tailwind CSS v4
- Motion (`motion/react`)
- React Router v7 (`HashRouter` for seamless static hosting)
- Lucide React

## Development
```bash
npm install
npm run dev
```

## Production Build
```bash
npm run build
npm run preview
```

## Credits
- Interaction components adapted from [`xevrion/ui-lab`](https://github.com/xevrion/ui-lab) (MIT License) by Yash Bavadiya.
- Built for Akinori Technologies (`784 Summer Palm Ct, Sanford, Florida, 32771`).
