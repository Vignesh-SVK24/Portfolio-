# DESIGN SYSTEM — COSMIC LATTE & ANIME GOLDEN HOUR PORTFOLIO

A cohesive, warm **Cosmic Latte (`#FFF8E7`)** and **anime golden-hour sunset** visual design system built for Vignesh's developer portfolio (`https://vignesh24portfolio.netlify.app/`). Combines a bright Cosmic Latte editorial canvas with Japanese anime sunset lighting, cel-shaded crispness, and warm espresso typography.

---

## 1. Colour Palette & Design Tokens

### Primary Canvas & Surfaces
| Token | Hex | Role |
|---|---|---|
| `--bg-primary` | `#FFF8E7` | **Cosmic Latte** primary canvas & section backgrounds |
| `--bg-secondary` | `#F4EAD2` | Warm Latte Cream alternating section surfaces & footer |
| `--color-panel-bg` | `#FFFBF0` | Soft Latte Card & panel surface |
| `--text-primary` | `#241713` | Dark Espresso high-contrast headings & body text |
| `--text-muted` | `#5C3D31` | Warm Umber secondary text & captions |

### Golden-Hour Sunset Accents
| Token | Hex | Role |
|---|---|---|
| `--color-electric-cyan` | `#FFD65A` | Warm sunset yellow highlights & primary CTA start |
| `--color-amber` | `#F5A623` | Golden amber primary accent, active indicators & borders |
| `--color-lavender` | `#E87932` | Burnt orange secondary category accents & hover states |
| `--color-coral` | `#C94B35` | Sunset red highlights, quote emphasis & validation states |
| `--color-royal` | `#8F302B` | Deep crimson horizon depth inside the hero sunset card |

### Gradients & Surfaces
- `--gradient-cta`: `linear-gradient(135deg, #FFD65A 0%, #F5A623 100%)`
- `--gradient-cta-hover`: `linear-gradient(135deg, #E87932 0%, #C94B35 100%)`
- `--surface-glass`: `rgba(255, 251, 240, 0.88)` with `backdrop-filter: blur(18px)`
- `--surface-glass-hover`: `rgba(245, 166, 35, 0.14)`
- `--shadow-cel`: `4px 6px 0 rgba(232, 121, 50, 0.16)` (subtle warm cel-shaded offset depth)
- `--shadow-elevated`: `0 18px 42px rgba(74, 48, 38, 0.1)`

---

## 2. Typography

- **Display & Headings (`--font-display`)**: `'Outfit', sans-serif` (`700`–`900`)
- **Editorial Serif (`--font-serif`)**: `'Playfair Display', serif` (`700` italic for section titles & quote break)
- **Body & UI (`--font-body`)**: `'Inter', system-ui, sans-serif` (`400`, `500`, `600`, `700`)

---

## 3. Component & Visual Language Rules

- **Navigation**: Collapsible `"V"` monogram toggle opening a translucent Cosmic Latte drawer (`#FFF8E7` + `backdrop-filter: blur(22px)`) with Golden Amber / Sunset Red active indicator lines.
- **Sections**: Alternating Cosmic Latte (`#FFF8E7`) and Warm Latte Cream (`#F4EAD2`) surfaces separated by subtle warm borders and faint golden dot textures.
- **Hero Frame**: The rounded anime golden-hour sunset hero card (`.hero-bg-card`) sits framed on the Cosmic Latte canvas with `#FFF8E7` `PortFolio` typography and foreground portrait.
- **Cards**: Crisp `1.5px` borders (`--border-subtle` / `--border-accent`), rounded corners (`--radius-card: 18px`), and sunset-tinted category accents.
- **Buttons**: Pill-shaped primary CTAs (`--radius-pill`) with `--gradient-cta` fill, dark espresso label (`#241713`), and smooth `--gradient-cta-hover` transition.
- **Accessibility**: Visible `:focus-visible` outline (`2px solid var(--color-amber)`), `44×44px` minimum touch targets on mobile, and full `prefers-reduced-motion: reduce` support.

---

## 4. Slider & Animation Preservation

- All existing 3D Radial Carousel (`#projects`) and 2-Row Liquid Glass Carousel (`#more-work`) geometry, JavaScript logic, timing, easing, drag/swipe, and responsive mechanics are preserved intact.
