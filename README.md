# Dark Knight Photography

> A cinematic, luxury photography studio website built for **Dark Knight Photography** — Chennai's premium fine art and commercial photography studio.

Live site: [darkknightphotography.vercel.app](https://dark-knight-photography.vercel.app)

---

## Overview

This is a bespoke, single-page website designed to feel like a **film, not a portfolio**. Every section transition is earned, typography is the hero, and red is used with surgical precision. Built with a strict three-color palette and three-font system to achieve a $100,000 brand experience.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | [Next.js 16](https://nextjs.org) (App Router) |
| Language | TypeScript |
| Styling | Vanilla CSS + Tailwind CSS v4 (CSS-first config) |
| Animations | [GSAP](https://gsap.com) + ScrollTrigger + `@gsap/react` |
| 3D / Canvas | [Three.js](https://threejs.org) (particle field + bokeh) |
| Fonts | `next/font/google` — Bebas Neue, Cormorant Garamond, Space Mono |
| Form Backend | [Web3Forms](https://web3forms.com) |
| Deployment | [Vercel](https://vercel.com) |

---

## Features

### Cinematic UI
- **Fullscreen hero** with live 24fps timecode, letterbox bars (top & bottom), and four corner frame marks
- **Three.js particle canvas** — 180 white + 100 red drifting particles, 60-point bokeh layer, mouse parallax rotation
- **Film grain overlay** — SVG fractal noise at 4.8% opacity, animating globally across every page
- **GSAP master timeline** — red sweep wipe → letterbox bars → nav → eyebrow → titles → underline → CTAs → corners, all sequenced precisely
- **Custom cursor** — SVG-based with RAF lerp and `mix-blend-mode: difference`

### Typography System (3 fonts only)
- `Bebas Neue` → All display titles (`--font-display`)
- `Cormorant Garamond italic 300` → Pullquotes and subtitles (`--font-serif`)
- `Space Mono` → All UI text: nav, labels, body, forms, buttons (`--font-mono`)

### Color Palette (3 colors only)
| Token | Hex | Usage |
|---|---|---|
| `--bg` | `#080808` | Background everywhere |
| `--text` | `#f0ebe2` | Primary text |
| `--accent` | `#c0160f` | Red — max 4 elements visible at once |

### Sections
1. **Hero** — "DARK KNIGHT" (solid) + "PHOTOGRAPHY" (ghost outline), cinematic eyebrow, stacked CTAs on mobile
2. **Our Ethos** — Full-bleed serif pullquotes, sticky left label, GSAP scroll reveals
3. **Services** — Numbered list of 6 specialties with hover arrow animations
4. **About** — Two-column editorial layout, stat counters, image with overlay
5. **Gallery** — Two auto-scrolling horizontal strips (opposite directions), pause-on-hover
6. **Contact** — Working booking form (Web3Forms), sticky info panel on desktop
7. **Footer** — Minimal, Space Mono, Instagram link

### Contact Form
- Full Web3Forms integration — submissions delivered to email instantly
- Fields: Full Name, Phone, Email, Event Date, Guest Count, Occasion (dropdown), Notes
- States: Idle → Sending → Success screen / Error message
- Honeypot bot protection built in

### Responsive Design
- Mobile-first media queries via CSS class hooks
- Hero nav collapses on `≤768px`, CTAs stack full-width
- All two-column grids collapse to single column on mobile
- Gallery strip card sizes scale down at `≤480px`

---

## Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Fonts, metadata, JSON-LD, Grain overlay
│   ├── page.tsx            # Page assembly
│   └── globals.css         # Design tokens, keyframes, mobile media queries
└── components/
    ├── HeroSection.tsx     # Hero + top/bottom letterbox bars + nav (GSAP timeline)
    ├── HeroCanvas.tsx      # Three.js particle field
    ├── StorytellingSection.tsx
    ├── ExploreSection.tsx  # Services
    ├── AboutSection.tsx
    ├── GallerySection.tsx
    ├── ContactSection.tsx  # Web3Forms booking form
    ├── Footer.tsx
    ├── CustomCursor.tsx    # SVG cursor with RAF lerp
    ├── Grain.tsx           # Global film grain overlay
    └── PageTransition.tsx  # Red sweep wipe
```

---

## Getting Started

### Prerequisites
- Node.js 18+
- A free [Web3Forms](https://web3forms.com) access key

### Installation

```bash
git clone https://github.com/Allen022007/Dark-Knight-Photography.git
cd dark-knight-photography
npm install
```

### Environment Variables

Create a `.env.local` file in the project root:

```env
NEXT_PUBLIC_WEB3FORMS_KEY=your_web3forms_key_here
```

Get your free key at [web3forms.com](https://web3forms.com) — enter your email and copy the key.

### Run Locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## Deployment (Vercel)

1. Push to GitHub
2. Import the repo on [vercel.com](https://vercel.com)
3. Add `NEXT_PUBLIC_WEB3FORMS_KEY` in **Settings → Environment Variables**
4. Deploy — Vercel handles everything automatically

> **Important:** After adding the env variable, go to **Deployments → Redeploy** so the live site picks it up.

---

## Design Principles

- **No rounded corners** — anywhere, enforced via `border-radius: 0 !important` globally
- **No box shadows** — ever
- **No card UIs** — sections are raw, typographic, spatial
- **Red is a scalpel** — maximum 4 red elements visible per viewport at any time
- **Every transition is earned** — GSAP only, no CSS `transition-all`

---

## Contact

**Dark Knight Photography**
Chennai, Tamil Nadu, India

- 📞 [97908 45221](tel:9790845221)
- 📧 [darkknightphotography24@gmail.com](mailto:darkknightphotography24@gmail.com)
- 📸 [@dark__knight__photography__](https://www.instagram.com/dark__knight__photography__)
