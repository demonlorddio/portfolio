# DDLC osu! Skin Theme Design Specification

**Date:** 2026-08-29  
**Status:** **Implemented** — Matches GamblaH's "DDLC Skin v1.0 [DokiDoki_OsuClub1_0]"  
**Game Source:** DDLC osu! skin assets (`osu skin/` folder), converted from the `.osk` file the user supplied. Colors extracted from `skin.ini`.

---

## 1. Visual Identity — Doki Doki Literature Club osu! Skin

The osu! theme now reproduces the **DDLC osu! skin** (GamblaH, v1.0) visual language instead of the generic osu!lazer theme:

1. **DDLC Classroom Artwork Background** — The skin's `menu-background.jpg` (warm red/brown classroom with Monika) fills the viewport, with:
   - Slow drift/ken-burns (soft scale + subtle pan)
   - Warm red/brown scrims for readability
   - Combo-color radial blooms (yellow/green/blue/red) drifting slowly
   - Sayori comboburst (`comboburst-0.png`) as a right-side decoration that stays clear of content
   - `menu-button-background.png` as a low-opacity texture strip along the bottom
   - Vignette + readability wash so all portfolio copy stays legible

2. **Angled Ribbon Navigation** — Kept the slanted tabs, recolored to the **DDLC skin.ini combo colors**:
   - **Play** → Combo1 Yellow `#FFC000`
   - **Edit** → Combo2 Green `#00CA00`
   - **Browse** → Combo3 Blue `#127CFF` (white text)
   - **Exit** → Combo4 Red `#F21839` (white text)
   - `clip-path: polygon(15% 0, 100% 0, 85% 100%, 0% 100%)` for the slanted shape
   - Tabs carry a subtle `menu-button-background.png` texture overlay
   - Hover: scale + translateY(-3px) + saturate/brighten

3. **Custom osu! Cursor** (from actual skin assets, not CSS rings):
   - **Cursor**: `cursor.png` (white flower-like with red/pink heart center)
   - **Follower**: `approachcircle.png` (thin white ring, lags behind)
   - **Trail**: `cursortrail.png` (tiny red/pink sprite, up to 8 fading points)
   - **Click ripple**: `cursormiddle.png` (red/pink circular "click" effect)
   - Uses `next/image` for retina-quality, `cursor: none` via global style, hidden on `pointer: coarse` devices

4. **Top/Bottom Bars** — Recolored to warm DDLC tones:
   - `rgba(59,16,27,0.94)` → deep cherry, with `menu-button-background.png` texture blended in
   - Pink-ish borders (`rgba(255,221,231,0.22)`), blur(22px)

5. **Vertical Section Navigator** (right side):
   - Glass pill container in warm dark rose
   - Active: DDLC red `#F21839` + white ring + combo-yellow halo
   - Hover: combo-yellow `#FFC000` fill

---

## 2. Color System (Implemented)

### CSS Custom Properties (from `src/data/themes.ts`)
```css
--color-background: #16070B        /* Dark DDLC classroom overlay */
--color-foreground: #FFF7FA        /* Warm white — readable text */
--color-primary: #F21839           /* skin.ini Combo4 red */
--color-primary-foreground: #FFFFFF
--color-secondary: #3B101B         /* Deep cherry UI panels */
--color-secondary-foreground: #FFDDE7
--color-accent: #FFC000            /* skin.ini Combo1 yellow */
--color-accent-foreground: #1B070B
--color-muted: #2A0B14             /* Muted rose-brown panels */
--color-muted-foreground: #FFD0DC
--color-border: #F07A96            /* Soft DDLC pink borders */
--color-card: #250A12              /* Readable dark card over artwork */
--color-card-foreground: #FFF7FA
```

### DDLC skin.ini combo colors (source of truth)
```css
--osu-tab-play:   #FFC000   /* Combo1 Yellow */
--osu-tab-edit:   #00CA00   /* Combo2 Green */
--osu-tab-browse: #127CFF   /* Combo3 Blue */
--osu-tab-exit:   #F21839   /* Combo4 Red */
```

### Particle / Effect Colors
```css
--particle-colors: #FFC000, #00CA00, #127CFF, #F21839, #FF8DB0
--cursor-color: #F21839
--cursor-glow: #FFC0CB
--glow-intensity: 0.85
--background-pattern: none    /* Image-backed DDLC artwork, no patterns */
```

---

## 3. Typography System

### Font Stack (from themes.ts)
```css
/* Display/Headers — Bold, geometric */
--font-display: "Montserrat", "Poppins", system-ui, sans-serif;

--font-sans: "Inter", system-ui, sans-serif;

--font-mono: "JetBrains Mono", "Roboto Mono", monospace;
```

### Type Scale (osu! theme specific)
- **Hero name**: `clamp(3rem, 8vw, 6rem)` — display font, weight 900, DDLC-red text-shadow
- **Hero title**: `clamp(1.125rem, 2.5vw, 1.5rem)` — sans, light weight
- **Hero tagline**: `clamp(1rem, 2vw, 1.25rem)` — sans, light weight
- **Ribbon tabs**: `0.875rem` — display, weight 900, uppercase, letter-spacing 0.04em
- **CTA button**: `1.125rem` — display, weight 800, rounded-full
- **Section dots**: 13px circles (no text)

---

## 4. Visual Effects & Animations (Implemented)

### Background Animations
```css
/* Combo-color blooms — 28s cycle, staggered delays */
@keyframes ddlc-glow-drift {
  0%, 100% { transform: translate(0, 0) scale(1); }
  35%      { transform: translate(2vw, -1.5vw) scale(1.07); }
  70%      { transform: translate(-1.5vw, 2vw) scale(0.95); }
}
```

### Interaction Animations
- **Ribbon tab hover**: `scale(1.045) translateY(-3px)` + saturate/brighten + texture opacity (0.18s)
- **Section dot hover**: `scale(1.28)` + combo-yellow fill (0.22s)
- **CTA button hover**: `scale(1.05)` + DDLC-red glow intensify (0.2s)
- **Beat pulse** (music player): `scale(1) → scale(1.05)` + red/yellow glow pulse

### Reduced Motion Support
- `.osu-combo-glow` animations disabled via `@media (prefers-reduced-motion: reduce)`
- Global Tailwind reduced-motion block also applies

---

## 5. Component Patterns (Implemented)

### Glass Morphism Cards
```css
[data-theme="osu"] .osu-section-card,
[data-theme="osu"] .card,
[data-theme="osu"] .glass {
  background: linear-gradient(135deg, rgba(37, 10, 18, 0.9), rgba(22, 7, 11, 0.78));
  backdrop-filter: blur(22px);
  border: 1px solid rgba(255, 221, 231, 0.2);
  border-radius: 22px;
  box-shadow: 0 12px 38px rgba(0, 0, 0, 0.42), inset 0 1px rgba(255, 255, 255, 0.1);
}
```

### Hero Content Panel
The hero content sits inside a dark glass panel (`.hero-content`) with hit-circle ring corners (`hitcircleoverlay.png`), blur backdrop, DDLC-red glow — designed so portfolio copy is always readable over the artwork.

### Circular Hit-Circle Buttons
```css
.osu-circle::before {
  content: '';
  position: absolute;
  inset: -10%;
  background: url('/osu-skin/hitcircleoverlay.png') center / contain no-repeat;
  opacity: 0.35;
}
.osu-circle:hover { transform: scale(1.12); box-shadow: 0 0 30px rgba(242,24,57,0.72)...; }
.osu-circle:active { transform: scale(0.92); }
```

### Glow Utility
```css
.glow-osu {
  box-shadow:
    0 0 20px rgba(242, 24, 57, 0.62),
    0 0 40px rgba(255, 192, 0, 0.26),
    0 0 60px rgba(255, 141, 176, 0.22);
}
```

---

## 6. Layout & Spacing

### Z-Index Hierarchy
| Layer | Element | z-index |
|-------|---------|---------|
| -2 | `.osu-artwork` (background) | -2 |
| 20 | `.osu-section-nav` (vertical dots) | 20 |
| 25 | `.osu-ribbon` (horizontal tabs) | 25 |
| 30 | `.osu-top-bar`, `.osu-bottom-bar` | 30 |
| 60+ | Modal/dropdown overlays | 60+ |
| 9996–9999 | Custom cursor layers (trail → follower → ripple → cursor) | 9996+ |

### Section Structure (osu! theme)
```tsx
// Hero section gets special treatment
[data-theme="osu"] #hero {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding-top: 9rem;
  padding-bottom: 8rem;
}

// All section content lifted above background
[data-theme="osu"] section > div.max-w-6xl,
[data-theme="osu"] section > div.container {
  position: relative;
  z-index: 5;
}
```

### Responsive Breakpoints
- **Desktop (1200px+)**: Full ribbon tabs, full top/bottom bars, comboburst decor at full opacity
- **Tablet (768px-1199px)**: Ribbon tabs shrink (`min-width: 112px`), bars `padding-inline: 14px`
- **Mobile (< 768px)**: Ribbon becomes horizontally scrollable, comboburst decor faded + pushed off-screen

---

## 7. File Implementation Map

| File | Purpose | Key Exports |
|------|---------|-------------|
| `src/data/themes.ts` | Theme definition (DDLC colors, fonts, effects) | `themes.osu`, `getTheme('osu')` |
| `src/components/ui/OsuBackground.tsx` | DDLC artwork background (`menu-background.jpg` + combo glows + comboburst + overlays) | `<OsuBackground />` |
| `src/components/ui/OsuChrome.tsx` | Top/bottom bars + angled ribbon navigation ("Doki Doki Osu Club" title) | `<OsuChrome />` |
| `src/components/ui/CustomCursor.tsx` | osu! cursor from skin images (cursor/approach/trail/middle) | `<CustomCursor />` |
| `src/app/globals.css` | All osu!-specific styles (`[data-theme="osu"]`) | `.osu-*` classes, keyframes |
| `src/components/sections/Hero.tsx` | Hero (content panel over background, no central logo) | `<Hero />` |
| `src/components/ui/SectionNavigator.tsx` | Vertical section navigator (right side dots) | `<SectionNavigator />` |
| `src/components/ui/AudioVisualizer.tsx` | Frequency bars in DDLC combo colors | `<AudioVisualizer />` |
| `src/components/ui/GameSelector.tsx` | Theme switcher dropdown | `<GameSelector />` |
| `public/osu-skin/` | Copied assets: `cursor.png`, `cursortrail.png`, `cursormiddle.png`, `approachcircle.png`, `hitcircle.png`, `hitcircleoverlay.png`, `menu-background.jpg`, `menu-button-background.png`, `comboburst-0.png` | — |

---

## 8. Integration Points

### ThemeProvider (`src/components/providers/ThemeProvider.tsx`)
- Applies CSS custom properties to `:root` on theme change
- Adds `data-theme="osu"` to `<html>` element
- No osu!-specific logic needed — purely data-driven

### GameSelector (`src/components/ui/GameSelector.tsx`)
- Shows "osu!" option with Gamepad2 icon
- Switching to osu! triggers full CSS variable swap + background mount

### OsuChrome (`src/components/ui/OsuChrome.tsx`)
- Renders top bar ("Doki Doki Osu Club"), angled ribbon navigation, bottom bar
- Ribbon tabs mapped to sections: Play→Hero, Edit→About, Browse→Projects, Exit→Contact
- IntersectionObserver syncs active tab with scroll position

### MusicPlayer (`src/components/ui/MusicPlayer.tsx`)
- Conditionally renders `AudioVisualizer` only for osu! theme
- Circular play/pause button uses `.osu-circle` styles

### Section Components (About, Skills, Projects, etc.)
- Use theme-aware CSS variables → automatically adapt
- Can opt into `.osu-section-card` for glass panels

---

## 9. Performance & Accessibility

### Performance
- **Skin assets served locally** from `public/osu-skin/` — no external image hosts
- **`next/image`** used for artwork/cursor assets (automatic AVIF/WebP, lazy loading, retry-safe)
- **CSS animations only** for background blooms; RAF loop only for cursor follower
- **`prefers-reduced-motion` respected** — glows stop, cursor still works

### Accessibility
- Semantic `<nav role="navigation">` for ribbon + vertical dots
- `aria-label` on both navigators
- `aria-current` on active tab/dot
- Focus-visible outlines on ribbon tabs (3px warm-white ring + red ring)
- Color contrast: warm-white text on dark warm panels meets WCAG AA
- **Custom cursor hidden on touch devices** (`@media (pointer: coarse)`), native cursor restored
- Custom cursor elements are `pointer-events: none` and `aria-hidden`

---

## 10. What Changed (Previous osu!lazer → DDLC Skin)

| Old Element | Replaced By |
|-------------|-------------|
| CSS aurora/nebula/starfield gradients | `menu-background.jpg` DDLC classroom artwork + combo-color blooms |
| `#FF66AA` osu!lazer pink accents | `#F21839` DDLC red (Combo4), `#FFC000` yellow (Combo1) accents |
| Ribbon tabs green/yellow/lime/pink | Combo1-4 yellow/green/blue/red from `skin.ini` |
| CSS circular cursor + follower ring | Real skin images: `cursor.png`, `approachcircle.png`, `cursortrail.png`, `cursormiddle.png` |
| Character silhouette gradient | `comboburst-0.png` (Sayori) as right-side decoration |
| Bottom bar plain dark | `menu-button-background.png` texture blend |
| osu!lazer title | "Doki Doki Osu Club" + "DDLC Skin v1.0" + "GamblaH's DDLC osu! skin" credits |
| Audio visualizer single pink gradient | DDLC combo-color cycling gradient (#FFC000→#00CA00→#127CFF→#F21839) |

---

## 11. Verification Checklist

### Build & Runtime
- [x] `npm run build` — TypeScript/Next.js compilation passes (verified 2026-08-29)
- [x] `npm run dev` — Dev server starts on port 3000
- [x] Theme switch via GameSelector works instantly
- [x] No console errors in browser

### Visual Verification (at http://localhost:3000, osu! theme selected)
- [ ] DDLC classroom artwork background visible (`menu-background.jpg`)
- [ ] Combo-color blooms drifting (28s cycle): yellow/green/blue/red
- [ ] Sayori comboburst visible right side, fading on mobile
- [ ] Bottom texture strip from `menu-button-background.png`
- [ ] Content readable over artwork (readability wash + vignette)
- [ ] Top bar "Doki Doki Osu Club", deep cherry + texture
- [ ] Ribbon tabs (Play/Edit/Browse/Exit) angled, combo yellow/green/blue/red
- [ ] Tab hover: scale up + saturate
- [ ] Custom cursor: `cursor.png` white flower + red heart center
- [ ] Follower: `approachcircle.png` thin white ring lagging behind
- [ ] Trail: `cursortrail.png` fading points on movement
- [ ] Click ripple: `cursormiddle.png` red/pink expanding ring on click
- [ ] Hero content in dark glass panel with hit-circle corner rings, DDLC-red glow
- [ ] Vertical section dots on right, glass pill container, combo-color states
- [ ] Audio visualizer bars in cycling DDLC combo colors
- [ ] All sections scroll correctly via keyboard (↑/↓) and dot clicks
- [ ] Cursor hidden (native cursor shown) on touch devices

---

## 12. Future Enhancement Ideas

1. **Custom cursor variants per element** — e.g. different cursor when hovering links/buttons
2. **Beatmap-style project cards** — Horizontal cards with difficulty stars, BPM, mapper info
3. **Rhythm-synced animations** — Tie background bloom speed to music player BPM
4. **Song select carousel** — Projects section as horizontal beatmap cards with cover art
5. **More skin assets** — If more DDLC skin elements are supplied (e.g. `selection`, `ranking-panel`, spinner), integrate them

---

## 13. Notes for Maintainers

1. **Skin assets are local** — They live in `public/osu-skin/` and were copied from `osu skin/` (the project-local copy of the `.osk`). Don't reach into the user's AppData `.osk`; always use `osu skin/` as the source.

2. **Ribbon tab colors are hardcoded in globals.css** — They match `skin.ini` combo colors (game-specific constants), kept out of CSS variables intentionally.

3. **The central osu! logo stays removed** — It covered hero content. The hero now uses a dark glass panel with the `hitcircleoverlay.png` corner accents instead.

4. **Two navigators coexist** — Horizontal ribbon (game-style) + vertical dots (portfolio-style). Both control the same section scrolling.

5. **Font loading** — Montserrat/Poppins loaded via Google Fonts in `layout.tsx`. Fallback chain ensures no layout shift.

6. **Theme switching is instant** — CSS variables swap, background mounts/unmounts, no page reload.

7. **Custom cursor layers** — All cursor elements carry `.custom-cursor-layer` and are hidden under `@media (pointer: coarse)` where the native cursor takes over.

---

**Implementation Complete:** 2026-08-29  
**Next Review:** After user testing on http://localhost:3000