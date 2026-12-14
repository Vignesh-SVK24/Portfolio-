# DESIGN SYSTEM — ANIME GOLDEN HOUR / SUNSET PORTFOLIO

A cohesive, warm, anime-inspired evening / golden-hour sunset visual design system built for Vignesh's developer portfolio (`https://vignesh24portfolio.netlify.app/`). Combines Japanese anime sunset lighting, cel-shaded crispness, and warm espresso frosted-glass surfaces with professional typography and accessibility.

---

## 1. Colour Palette & Design Tokens

### Primary Dark Canvas & Surfaces
| Token | Hex | Role |
|---|---|---|
| `--color-midnight` | `#241713` | Dark espresso primary canvas & dark section backgrounds |
| `--color-slate` | `#38231E` | Deep evening brown elevated panels, alternating surfaces & nav drawer |
| `--color-royal` | `#8F302B` | Deep crimson horizon depth & interactive hover surfaces |

### Sunset & Accent Palette
| Token | Hex | Role |
|---|---|---|
| `--color-electric-cyan` | `#FFD65A` | Warm sunset yellow highlights & top-tier golden accents |
| `--color-amber` | `#F5A623` | Golden amber primary accent, active indicators & CTA gradients |
| `--color-lavender` | `#E87932` | Burnt orange secondary category accents & warm transitions |
| `--color-coral` | `#C94B35` | Sunset red highlights, quote emphasis & validation states |
| `--color-cream` | `#FFF1D6` | Warm cream high-contrast headings & body text |
| `--color-light` | `#E8D5BA` | Warm muted sand secondary text |

### Gradients & Surfaces
- `--gradient-cta`: `linear-gradient(135deg, #FFD65A 0%, #F5A623 100%)`
- `--gradient-cta-hover`: `linear-gradient(135deg, #E87932 0%, #C94B35 100%)`
- `--surface-glass`: `rgba(56, 35, 30, 0.62)` with `backdrop-filter: blur(18px)`
- `--surface-glass-hover`: `rgba(143, 48, 43, 0.36)`
- `--shadow-cel`: `4px 6px 0 rgba(36, 23, 19, 0.85)` (subtle cel-shaded offset depth)
- `--shadow-elevated`: `0 18px 42px rgba(18, 10, 8, 0.65)`

---

## 2. Typography

- **Display & Headings (`--font-display`)**: `'Outfit', sans-serif` (`700`–`900`)
- **Editorial Serif (`--font-serif`)**: `'Playfair Display', serif` (`700` italic for section titles & quote break)
- **Body & UI (`--font-body`)**: `'Inter', system-ui, sans-serif` (`400`, `500`, `600`, `700`)

---

## 3. Component & Visual Language Rules

- **Navigation**: Collapsible `"V"` monogram toggle opening a translucent Dark Espresso drawer (`#241713` + `backdrop-filter: blur(20px)`) with Golden Amber active indicator lines.
- **Sections**: Alternating Dark Espresso (`#241713`) and Deep Evening Brown (`#38231E`) surfaces separated by subtle amber borders and faint warm halftone dot textures.
- **Cards**: Crisp `1.5px` borders (`--border-subtle` / `--border-accent`), rounded corners (`--radius-card: 18px`), and sunset-tinted category accents (Sunset Yellow, Golden Amber, Burnt Orange, Sunset Red).
- **Buttons**: Pill-shaped primary CTAs (`--radius-pill`) with `--gradient-cta` fill, dark espresso label for high contrast, and smooth `--gradient-cta-hover` transition.
- **Accessibility**: Visible `:focus-visible` outline (`2px solid var(--color-amber)`), `44×44px` minimum touch targets on mobile, and full `prefers-reduced-motion: reduce` support.

---

## 4. Slider & Animation Preservation

- All existing 3D Radial Carousel (`#projects`) and 2-Row Liquid Glass Carousel (`#more-work`) geometry, JavaScript logic, timing, easing, drag/swipe, and responsive mechanics are preserved intact.
