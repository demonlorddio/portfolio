# Yakuza — Portfolio Theme

**Status:** Brainstorming → Concept Locked
**Inspiration:** *Yakuza / Like a Dragon* series (SEGA)
**Core Metaphor:** Four fighting styles = four portfolio modes. Each style transforms the entire experience.

---

## The Four Styles

### 🐺 PROWLER (Stealth Mode) — `P`
- **Vibe:** Low-key, mysterious, underground. You don't see the data — you hunt for it.
- **Palette:** `#0a0510` deep void, `#c84bf5` neon purple, `#ff2d75` hot-pink accent, `rgba(200,160,230,0.5)` dim text
- **Background:** Rain streaks (vertical lines at 30% opacity), deep purple gradient
- **Cards:** Frosted glass (`backdrop-filter: blur(10px)`), soft rounded corners (4px), purple border glow on hover
- **Typography:** Orbitron for headings (techy/cyber), Noto Sans JP for accent Japanese
- **Animations:** Sections fade in from darkness as you scroll (`opacity: 0 → 1, translateY: 20px → 0`). Fast on scroll, slow on hover — intentional contrast
- **Hover states:** Cards lift 2px with purple glow bloom; skill tags pulse once
- **Cursor:** Small purple ring with pink dot center (`mix-blend-mode: difference`)
- **HUD:** Resolve bar starts at 30%. Style name "PROWLER" + Japanese "潜" (stealth) in corner
- **Scroll behavior:** Smooth, quiet. No momentum, no bounce
- **Hero kanji:** "影" (shadow) — faint at 8% opacity behind the title

### ⚡ RUSH (Speed Mode) — `R`
- **Vibe:** Adrenaline, impact, no brakes. Every interaction is a combo starter.
- **Palette:** `#0d0000` black-red, `#ff2d2d` scarlet, `#ff6644` orange flame, `#1a0000` deep crimson
- **Background:** Horizontal speed lines sweeping left→right continuously; subtle red gradient at edges
- **Cards:** Zero border-radius (sharp). Red left-border accent (6px solid bar). Skewed -2deg via `transform: skewX(-2deg)`. Shadow is a solid red offset (not blur).
- **Typography:** Orbitron everywhere. All-caps. Tight letter-spacing (0.05em). It reads like a fight announcer.
- **Animations:** Sections slide in hard from the left (`translateX(-60px) → 0` in 0.3s). Cards snap into place with a slight overshoot bounce (`cubic-bezier(0.34, 1.56, 0.64, 1)`).
- **Hover states:** Cards lunge right 8px with a red energy trail. Buttons press down (translateY 2px + shadow collapse).
- **Cursor:** Elongated red rectangle (30px × 12px) with trailing afterimage lines
- **HUD:** Resolve bar at 75%. "RUSH" + "速" (speed) in HUD
- **Scroll behavior:** Snappy. Momentum-based. Fast scroll = more speed-line intensity
- **Sound feel:** Heavy hits on every interaction (visual only — impacts, shakes, flashes)
- **Special:** `box-shadow: 6px 0 0 #ff2d2d` on cards gives a solid "motion trail" look
- **Hero kanji:** "雷" (thunder)

### 🐉 DRAGON (Power Mode) — `D`
- **Vibe:** Monumental, legendary, cinematic. This is the boss-theme.
- **Palette:** `#0a0000` void black, `#8b0000` deep red, `#ffd700` imperial gold, `#ff8c00` orange flame
- **Background:** Floating gold particles rising slowly (25 particles, randomized). Subtle red-to-black radial gradient
- **Cards:** Ornate gold corner brackets (30px L-shapes via `::before`/`::after`). Gold border at 20% opacity. Inner glow (`inset 0 0 30px rgba(255,215,0,0.02)`). Zero border-radius.
- **Typography:** Orbitron for structure, Noto Sans JP for decorative kanji. Gold for section numbers.
- **Animations:** Cards zoom in with scale-bounce entrance (`scale(0.8) → 1` with spring easing, blur-clearing). Staggered delays per card (0.1s, 0.2s, 0.3s). Parallax-like depth feel.
- **Hover states:** Cards lift 4px with massive gold glow bloom. Corner brackets intensify to full opacity gold.
- **Cursor:** Gold ring (26px) with golden particle trail
- **HUD:** Resolve bar at 60%. "DRAGON" + "龍" in HUD. Gold glow on all interactive elements
- **Scroll behavior:** Weighty, cinematic. Each section "lands" with a slow dramatic reveal
- **Special:** Every section title gets a gold underline. Project status badges are gold-bordered
- **Hero kanji:** "龍" (dragon) — largest, most dramatic
- **Quote feel:** "The dragon does not beg for alliances."

### 🐻 BEAST (Gravity Mode) — `B`
- **Vibe:** Chaotic, physical, destructive. The website is no longer a page — it's a room full of objects.
- **Palette:** `#0a0000` void, `#8b0000` dried blood, `#ff0000` fresh blood, `#ff6600` ember
- **Background:** Cracked stone texture overlay (CSS linear-gradient crosshatch). Blood drips from viewport top (15 animated divs). No rain, no particles — just destruction.
- **Cards:** Zero border-radius. Red border at 40% opacity. Solid black offset shadow (4px). Aggressive, heavy look
- **Typography:** All-caps. Bold. Slight jitter animation on the hero title (beast mode signature)
- **Animations:** None traditional. Everything is physics-based.
- **Hover states:** Cards scale up 2%, borders intensify to pure red
- **Cursor:** Red claw-shaped (custom clip-path)
- **HUD:** Resolve bar at 90%, pulsing red. "BEAST" + "獣" (beast) in HUD

#### Beast Mode — Google Gravity Physics (Custom Engine, Zero Libraries)
When Beast is active (`body.beast`), a custom `PhysicsEngine` class takes over:

1. **Elements become draggable rigid bodies** — all `[data-physics="true"]` elements (cards, skill items, project rows, contact links) switch from document flow to `position: fixed` with stored home positions
2. **Gravity + bounce** — 1200px/s² gravity, 0.45 bounce coefficient, floor/wall collisions. Elements fall and settle
3. **Fling on release** — velocity is tracked during drag; releasing gives the element a fling. Horizontal velocity also imparts rotation (spin)
4. **Shatter on impact** — when a resting element is clicked hard (impact velocity > 300px/s), it explodes into 6-12 red fragment polygons with independent physics, then fades over ~2s
5. **Regeneration** — shattered elements respawn after 1.5-3s with a flash-bright snap-back animation (scale 0.3→1, blur-clear, opacity fade-in). Original position is restored
6. **Screen shake** — hard impacts (velocity > 300) trigger a 120ms CSS shake animation on the content container
7. **Blood drips** — 15 CSS-animated vertical red drips from the top of the viewport (varied lengths, speeds, delays)

**Tech:** Pure vanilla JS, no Matter.js or similar. Custom delta-time rigid-body loop at 60fps via `requestAnimationFrame`. `will-change: transform` for GPU compositing. Max 50ms dt cap to prevent physics explosions on tab-switch.

**Hero kanji:** "獣" (beast) — with red glitch/jitter animation

---

## Style Switching

### Keyboard: P / R / D / B
- Instant switch with a 500ms flash transition (color-matched to the target style)
- Style name flashes center-screen at 60px Orbitron (BLUR-IN from 1.5× scale)
- HUD updates immediately

### Visual Switcher (Fixed Top Bar)
- Minimal pill-style button group
- Active button glows in the style color
- Beast button pulses red when active
- Dragon button glows gold

---

## UI Transformation Reference

| Element | Prowler | Rush | Dragon | Beast |
|---------|---------|------|--------|-------|
| Background | Purple rain | Red speed lines | Gold particles | Blood drips + cracks |
| Card bg | Frosted glass, purple | Black + red left-bar | Black + gold inner glow | Black + red border |
| Card corners | 4px rounded | 0, sharp | 0, ornate brackets | 0, jagged |
| Card hover | Lift 2px, purple glow | Lunge 8px, red trail | Lift 4px, gold bloom | Scale 1.02, red intensify |
| Section entrance | Fade from darkness | Slide from left (snappy) | Zoom + scale bounce | N/A (physics) |
| Section number | 20% purple opacity | 50% red, bold | 60% gold, large | 80% red, jittery |
| Buttons/tags | Soft glow | Solid red offset shadow | Gold border | Blood-red, heavy shadow |
| Cursor | Purple ring + pink dot | Red speed streak | Gold ring + particles | Red claw |
| Scroll feel | Smooth, quiet | Snappy, momentum | Weighty, dramatic | Bumpy, violent |
| Resolve bar | 30%, static | 75%, solid | 60%, golden | 90%, pulsing red |

---

## Implementation Complexity

| Style | Complexity | Notes |
|-------|-----------|-------|
| Prowler | Low | Dark theme + IntersectionObserver fade-in |
| Rush | Medium | Skew transforms + fast transitions + speed lines |
| Dragon | Medium-High | Parallax particles + spring animations + gold theming |
| Beast | **High** | Custom physics engine, shatter effects, screen shake, blood drips |

---

## Design Ideas Summary

### Prowler — "The Shadow Walks"
- Every card is a "target" in the darkness
- Hover = reveal: frosted glass clears, content becomes visible
- The rain isn't just decoration — it's data streams
- Japanese text appears faintly, only readable when you lean in
- The philosophy: *you don't need to be seen to be dangerous*

### Rush — "All-Out Attack"
- No element sits still — everything has forward momentum
- Skewed geometry creates a sense of velocity even at rest
- The red left-border on cards acts like a speed trail
- Buttons don't just highlight — they lunge toward you
- The philosophy: *hesitation is defeat*

### Dragon — "The Emperor's gaze"
- Everything feels expensive: gold, scale, dramatic timing
- Corner brackets make cards feel like ancient scrolls or imperial edicts
- Particles aren't random — they rise like incense smoke
- Hover states are lavish: big glow, big lift, slow easing
- The philosophy: *power doesn't rush. It arrives.*

### Beast — "Gravity Has No Mercy"
- The website is no longer UI — it's a physical space
- Drag a project card, throw it, watch it shatter against the floor
- It regrows, but the moment is violent
- Screen shakes on impact. Blood drips. The resolve bar pulses.
- The philosophy: *the rules don't apply here*

---

## Integration Path (Next.js)

1. **Phase 1 — CSS Variables + Theme Class**
   - Add `yakuza-prowler`, `yakuza-rush`, `yakuza-dragon`, `yakuza-beast` to existing theme system
   - Each theme sets CSS custom properties on `:root`
   - Style switcher in navbar (4 buttons)

2. **Phase 2 — Per-Section Styles**
   - Wrap sections with style-aware wrappers
   - Prowler: IntersectionObserver fade-in
   - Rush: skew transforms + fast slide-in
   - Dragon: spring animations + gold particles
   - Beast: physics activation on mode switch

3. **Phase 3 — Beast Physics (Standalone)**
   - Implement custom `PhysicsEngine` class (vanilla JS, no dependencies)
   - Activate only when Beast mode is active
   - Shatter + regenerate pipeline

4. **Phase 4 — Polish**
   - Custom cursors per style
   - Sound effects (optional, user-toggle)
   - Transition animations between styles

---

## Decisions Needed

- [ ] Which switching mechanism? (Keyboard / Visual / Section-driven hybrid)
- [ ] Should all 4 styles be fully implementable, or pick 2-3 for v1?
- [ ] Beast mode: how far do we go with destruction? (subtle physics vs. full shatter)
- [ ] Sound design: include audio cues per style, or keep it silent?
- [ ] Integration: standalone route (`/yakuza`) or theme toggle in existing system?
- [ ] Performance: Beast physics on mobile — disable or throttle?

---

## References
- Yakuza / Like a Dragon series (SEGA) — fighting style UI
- Judgement series — style selection screens
- Google Gravity (elgoog.im/gravity) — physics-based web experiment
- Concept: style as a lens that transforms the entire UI experience
