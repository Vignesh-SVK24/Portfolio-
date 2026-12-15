# DESIGN SYSTEM — IVORY × BURNT AMBER × FOREST GREEN

A cohesive editorial brand system built for Vignesh's developer portfolio (`https://vignesh24portfolio.netlify.app/`). Grounded in **Major Ivory (`#F4EFE6`)**, **Burnt Amber (`#C8792C`)**, and **Forest Green (`#1F3A2E`)** with restrained surfaces, crisp typography, and zero decorative clutter.

---

## 1. Colour Palette & Design Tokens

| Token | Hex | Role |
|---|---|---|
| `--color-ivory` | `#F4EFE6` | Primary website background & breathing room |
| `--color-ivory-light` | `#FBF8F2` | Elevated cards, panels & form surfaces |
| `--color-sand` | `#E9DFCE` | Subtle borders, dividers & alternating section tone |
| `--color-amber` | `#C8792C` | Primary accent, CTAs, active indicators & focus highlights |
| `--color-amber-soft` | `#D99A59` | Soft gradient highlight transitions |
| `--color-forest` | `#1F3A2E` | Primary headings, structural dark contrast & footer |
| `--color-forest-deep` | `#14291F` | High-contrast dark ink on amber buttons & dark cards |
| `--color-forest-muted` | `#526B5C` | Secondary body text & subtle captions |
| `--color-brown` | `#382A20` | Optional warm text contrast |

---

## 2. Landing Page Gradient & Composition

- **Hero Canvas**: Smooth `Ivory (#F4EFE6) → Warm Sand (#E9DFCE) → Soft Amber (#D99A59) → Burnt Amber (#C8792C)` gradient with restrained Forest Green (`rgba(31, 58, 46, 0.16)`) atmospheric depth.
- **Layering**: Oversized Forest Green `PortFolio` typography sits behind the centered foreground portrait cutout (`hero-cutout.png`), with multi-plane 3D parallax (`initHero3DParallax()`) and a soft bottom Ivory fade.

---

## 3. Preservation & Restraint

- No unrelated color families, neon glows, dot grids, or decorative corner brackets.
- All existing 3D Radial Carousel (`#projects`), 2-Row Liquid Glass Carousel (`#more-work`), and Collaboration form (`collaborate.html`) functionality remain intact.
