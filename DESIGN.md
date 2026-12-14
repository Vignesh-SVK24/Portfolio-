# DESIGN SYSTEM — COLOURFUL ANIME-INSPIRED CREATIVE DEVELOPER PORTFOLIO

A cohesive, vibrant, anime-inspired visual design system built for Vignesh's developer portfolio (`https://vignesh24portfolio.netlify.app/`). Combines modern Japanese anime atmospheric lighting, cel-shaded crispness, and pastel-accented surfaces with professional typography and accessibility.

---

## 1. Colour Palette & Design Tokens

### Primary Palette
| Token | Hex | Role |
|---|---|---|
| `--color-midnight` | `#101B3A` | Primary deep canvas & dark section backgrounds |
| `--color-royal` | `#3159A5` | Rich royal blue gradients & interactive hover depth |
| `--color-slate` | `#26314B` | Elevated panels, alternating section surfaces & nav drawer |

### Secondary & Accent Palette
| Token | Hex | Role |
|---|---|---|
| `--color-amber` | `#E8B568` | Primary warm accent, active indicators, eyebrows & CTA gradients |
| `--color-cream` | `#FFF0D2` | High-contrast primary headings & body text |
| `--color-coral` | `#F18488` | Sunset coral highlights, quote emphasis & validation states |
| `--color-lavender` | `#A99BEB` | Secondary pastel category accents & subtle badges |
| `--color-sky` | `#7BC8E5` | Sky blue interactive links, focus rings & technical tags |

### Gradients & Surfaces
- `--gradient-cta`: `linear-gradient(135deg, #E8B568 0%, #F18488 100%)`
- `--gradient-cta-hover`: `linear-gradient(135deg, #7BC8E5 0%, #A99BEB 100%)`
- `--surface-glass`: `rgba(38, 49, 75, 0.62)` with `backdrop-filter: blur(14px)`
- `--surface-glass-hover`: `rgba(49, 89, 165, 0.36)`
- `--shadow-cel`: `4px 6px 0 rgba(16, 27, 58, 0.85)` (subtle cel-shaded offset depth)
- `--shadow-elevated`: `0 18px 42px rgba(7, 12, 28, 0.65)`

---

## 2. Typography

- **Display & Headings (`--font-display`)**: `'Outfit', sans-serif` (`700`–`900`)
- **Editorial Serif (`--font-serif`)**: `'Playfair Display', serif` (`700` italic for section titles & quote break)
- **Body & UI (`--font-body`)**: `'Inter', system-ui, sans-serif` (`400`, `500`, `600`, `700`)

---

## 3. Component & Visual Language Rules

- **Navigation**: Collapsible `"V"` monogram toggle opening a translucent Midnight Indigo drawer (`--color-midnight` + `backdrop-filter: blur(20px)`) with Sky Blue / Amber active indicator lines.
- **Sections**: Alternating Midnight Indigo (`#101B3A`) and Deep Slate (`#26314B`) surfaces separated by subtle gradient borders and faint manga halftone dot textures.
- **Cards**: Crisp `1.5px` borders (`--border-subtle` / `--border-accent`), rounded corners (`--radius-card: 18px`), and pastel-tinted category accents (Sky Blue, Lavender, Coral, Amber).
- **Buttons**: Pill-shaped primary CTAs (`--radius-pill`) with `--gradient-cta` fill, dark Midnight Indigo label for WCAG AAA contrast, and smooth `--gradient-cta-hover` transition.
- **Accessibility**: Visible `:focus-visible` outline (`2px solid var(--color-amber)`), `44×44px` minimum touch targets on mobile, and full `prefers-reduced-motion: reduce` support.

---

## 4. Slider & Animation Preservation

- All existing 3D Radial Carousel (`#projects`) and 2-Row Liquid Glass Carousel (`#more-work`) geometry, JavaScript logic, timing, easing, drag/swipe, and responsive mechanics are preserved intact.
