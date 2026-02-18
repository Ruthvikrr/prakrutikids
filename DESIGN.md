# DESIGN.md — Prakruti Kids Design System

## 1. Brand Identity
**Project:** Prakruti Kids — Official Preschool/Kindergarten Website
**Tagline:** "Enriching Knowledge & Creativity"
**Mood:** Organic Playfulness — safe, warm, nature-inspired digital playground

## 2. Color Palette
| Token | Hex | Usage |
|-------|-----|-------|
| `brand-indigo` | `#3A2A80` | Headlines, footer, main borders |
| `brand-green` | `#7CC623` | Primary CTAs, icons, accents |
| `brand-yellow` | `#FFD700` | Stars, sparkle highlights (sparingly) |
| `brand-sky-start` | `#E0F7FA` | Background gradient start |
| `white` | `#FFFFFF` | Cards, clean backgrounds |

## 3. Typography
- **Headers:** Nunito, weight 700/800
- **Body:** Inter, weight 400/500
- **Scale:** text-5xl (hero h1), text-3xl (section h2), text-xl (card h3), text-base (body)

## 4. Shape Language
- **Radius:** rounded-3xl (cards), rounded-full (buttons, pills, avatars)
- **No sharp corners anywhere** — everything must be rounded
- **Blob shapes** for image masks (CSS clip-path or SVG)

## 5. Animation Principles
- **Framer Motion** for all animations
- Scroll reveals: `initial={{ opacity: 0, y: 40 }}` → `animate={{ opacity: 1, y: 0 }}`
- Hover lift: `whileHover={{ y: -8, scale: 1.02 }}`
- Button squish: `whileTap={{ scale: 0.95 }}`
- Stagger children: 0.1s delay between items

## 6. Design System Notes for Stitch Generation
```
VISUAL STYLE: Organic playfulness for a preschool website.
COLORS: Primary #3A2A80 (Royal Indigo), Accent #7CC623 (Growth Green), Highlight #FFD700 (Sun Yellow), Background gradient from #E0F7FA to white.
TYPOGRAPHY: Nunito for headings (700/800 weight), Inter for body (400/500 weight).
SHAPES: All elements must use rounded-3xl or rounded-full. No sharp corners.
SHADOWS: Soft colorful diffuse shadows (shadow-indigo-100, shadow-green-100).
DIVIDERS: SVG waves or cloud shapes between sections, never straight lines.
BUTTONS: Pill-shaped, Growth Green (#7CC623) background, white text, squishy tap animation.
CARDS: White background, rounded-3xl, soft shadow, hover lift effect.
IMAGES: Blob-shaped masks for photos, polaroid-style white borders for gallery.
NAVBAR: Glassmorphism effect, sticky, pill-shaped nav links.
```

## 7. Component Inventory
- `Navbar` — Sticky glassmorphism nav with logo + pill links + CTA
- `HeroSection` — Split layout with blob image + typography + CTA
- `WavesDivider` — SVG wave transition between sections
- `WhyUsSection` — 3-card grid (Safety, Nature, Creativity)
- `GallerySection` — Masonry polaroid grid
- `EnrollModal` — Contact form modal triggered by CTA
- `Footer` — Curved top SVG wave + contact details
