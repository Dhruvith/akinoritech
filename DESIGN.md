# AKINORITECH — Design System

Design tokens and craft rules for the Akinori Technologies website redesign.

## Direction
Architectural editorial precision rooted in the real Akinori mark: deep ink navy, crisp paper white, quiet stone canvas, razor hairline borders, and restrained cobalt accents.

## Palette
- `--background`: `#ffffff` (paper canvas)
- `--foreground`: `#061224` (deep ink navy, primary typography & hero)
- `--muted`: `#f2f5f9` (subtle stone surfaces)
- `--muted-foreground`: `#526277` (body copy, secondary metadata)
- `--border`: `#e1e7f0` (hairline dividers)
- `--accent-cobalt`: `#0a4da2` (active indicators, focused actions)
- `--accent-sky`: `#1b96e8` (subtle brand highlight derived from logo swoosh)

## Typography
- Display: `Plus Jakarta Sans` (`-0.028em` to `-0.036em` tight tracking, `text-wrap: balance`)
- Body: `Inter` (`text-wrap: pretty`, generous `1.7` line-height)
- Mono: `JetBrains Mono` (strictly for indices, ZIP, compensation, copy interactions)

## Interaction Components (`xevrion/ui-lab`, MIT)
- `CapabilitiesDataTable` — sortable, multi-selectable capabilities & practices matrix with zero-bounce `layout="position"` row reordering, indeterminate master checkbox, and floating bulk action toolbar (`Copy brief`, `Inquire selected`).
- `SlidingTabs` — dual-spring clipped stretched underline with directional panel crossfade and arrow-key navigation.
- `CopyEmail` — 3D split-flap letter-wave copy interaction with live-region feedback.
- `DirectionalLink` / `DirectionalRouterLink` — pointer-entry-aware `clip-path` underlines.
- `MagneticButton` — inverse-scale elastic magnetic pull on the hero primary CTA.
- `Accordion` — CSS grid-row + perspective hinge-flap disclosure panel with keyboard navigation.
- `SendButton` — quadratic-bezier paper-plane flight confirmation button.

## Anti-Slop Guardrails
- No pulsing status dots or decorative glowing orbs.
- No rainbow or cyan gradient hero headlines.
- No invented metrics, fake testimonials, or placeholder social `#` links.
- All copy, capabilities, industries, values, role details, and contact information come strictly from `akinoritech.com`.
- Full `prefers-reduced-motion` support and keyboard focus states throughout.
