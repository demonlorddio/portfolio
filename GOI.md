# Getting Over It — Portfolio Theme

**Status:** Concept Phase
**Inspiration:** *Getting Over It with Bennett Foddy*
**Core Metaphor:** Scrolling = climbing. About (the pit) → Skills → Projects → Contact (the summit).

---

## Vision

A portfolio where the user **climbs** through sections instead of scrolling through a normal page. The protagonist (a pixel-art character in a cauldron) is fixed on screen while the world scrolls past. Obstacles from the game — trees, rocks, barrel stacks, log bridges, ladders, window frames, chimneys, fences — serve as visual climbing aids between content sections. Campfires act as checkpoints. Each zone has a distinct biome and color palette.

---

## Game World Map

| Altitude | Zone | Portfolio Section | Color Palette | Key Obstacles |
|----------|------|-------------------|---------------|---------------|
| 0m | THE PIT | About | Warm browns (#3d2a15, #c87533) | Mud puddles, broken fence, small rocks |
| 200m | THE ASPEN | Skills | Deep greens (#1a3a1a, #4a7b3c) | Tall trees with branches, barrel stacks, log bridges, ladders |
| 400m | THE ROCK FACE | Projects | Cool grays (#2a2a3a, #6a6ab0) | Massive boulders, window frames (classic!), log handholds, barrel stacks |
| 600m | THE SUMMIT | Contact | Night blue (#1a2540, #8ab4f8) | Ice rocks, chimney, final ladder, sparkles |

---

## Core Mechanics

### 1. Fixed Climber
- Character is **fixed at ~left:100px, top:55% of viewport**
- Scrolling the page moves the **world upward** around the character
- Character bobbing animation when climbing
- Shadow underneath the cauldron

### 2. Hammer Cursor
- Custom 🔨 hammer cursor replaces the default mouse
- Click / Spacebar triggers a **hammer swing animation**
- Dirt/rock particles burst on each swing
- Hammer tilts based on scroll direction (gripping vs. swinging)

### 3. Height System
- HUD shows: **Altitude (m)**, **Current Zone**, **Grip Meter** (fills as you climb)
- Right sidebar: progress bar with zone flags and altitude markers
- Zone transitions play a subtle flag animation

### 4. Checkpoints
- **Campfires** at each zone boundary (flame animation, warm glow)
- "CHECKPOINT" flags mark zone transitions
- If you "fall" (scroll back down fast), a warning flashes: ⚠ YOU FELL ⚠

### 5. Atmosphere
- Night sky with twinkling stars
- Headlamp flashlight follows the mouse (subtle radial glow)
- Vignette overlay for depth
- CRT-style HUD borders

---

## Obstacle Catalog (Reusable Components)

Each obstacle is a React component that can be placed anywhere on the terrain:

| Component | Description | Visual |
|-----------|-------------|--------|
| `Rock` | Irregular boulder, varies in size | Pixel-art rock with highlight |
| `Tree` | Tall tree with branches (hammer hook points) | Trunk + canopy + branch elements |
| `Barrel` | Classic barrel obstacle, stackable | Wooden barrel with metal bands |
| `LogBridge` | Horizontal log, serves as handhold | Rounded log with wood grain |
| `Ladder` | Vertical climbing aid with rungs | Wooden ladder rails + rungs |
| `WindowFrame` | Classic GOI hook point | Stone/brick window with crossbars |
| `Chimney` | Tall brick structure, hook on top | Brick chimney with cap |
| `Fence` | Wooden fence posts (partial, for hooking) | Posts with rails |
| `Campfire` | Checkpoint marker | Flickering flame + stone pit |
| `CheckpointFlag` | Zone boundary marker | Waving flag on pole |

---

## Tech Implementation Plan

### File Structure
```
src/components/
  themes/
    getting-over-it/
      GOIClimber.tsx          # Fixed character + cauldron + hammer
      GOIWorld.tsx            # Main world container (scrollable terrain)
      GOIObstacles/
        Rock.tsx
        Tree.tsx
        Barrel.tsx
        LogBridge.tsx
        Ladder.tsx
        WindowFrame.tsx
        Chimney.tsx
        Fence.tsx
      GOICheckpoint/
        Campfire.tsx
        CheckpointFlag.tsx
      GOIHUD.tsx              # Altitude, zone, grip meter
      GOIHeightBar.tsx        # Right sidebar progress bar
      GOIZone.tsx             # Reusable zone wrapper (terrain + content)
  sections/
    GOIAbout.tsx              # About section (THE PIT)
    GOISkills.tsx             # Skills section (THE ASPEN)
    GOIProjects.tsx           # Projects section (THE ROCK FACE)
    GOIContact.tsx            # Contact section (THE SUMMIT)
```

### Key Implementation Details
- **Scroll-driven climbing:** Use `useScroll` from framer-motion or a simple scroll listener to drive the climber's visual position and altitude HUD
- **Hammer swing:** CSS animation + particle system ( spawned divs with CSS custom properties for trajectory)
- **Zone detection:** Compute zone from `scrollY / totalPages`
- **Flashlight:** Track mouse position, apply to a fixed radial-gradient div
- **Theming:** Add `getting-over-it` to the existing theme system in `ThemeProvider`

### Integration with Existing Codebase
- Add theme to `portfolioData.themes`
- Add custom cursor for GOI theme (hammer emoji or sprite)
- Wrap each section with GOI zone wrapper
- Modify `CustomCursor.tsx` to support GOI theme
- Add `GOIHUD.tsx` as a persistent overlay (like the existing HK quest log)

---

## State Machine (Future: Interactive Climbing)

If we want to go beyond scroll-driven and add actual mini-game mechanics:

```
idle → swinging → gripping → climbing → falling → checkpoint
   ↓        ↓          ↓          ↓          ↓          ↓
 hammer   aim hammer hook onto    move up    lose grip   respawn
 swing    at obstacle  obstacle            at obstacle  at campfire
```

For v1, this is **scroll-only** (no mini-game). The climbing metaphor is purely visual/narrative.

---

## Decisions Needed

- [ ] Confirm: scroll-only (v1) or add hammer mini-game (v2)?
- [ ] Confirm: custom pixel-art character or emoji-based?
- [ ] Should the hammer cursor be the default GOI cursor, or only in the game view?
- [ ] Integration: standalone route (`/goi`) or theme toggle (like current multi-theme system)?
- [ ] Sound: add subtle hammer impacts and ambient wind?

---

## References
- Game: *Getting Over It with Bennett Foddy* (2017) — Bennett Foddy / Obscuous
- Steam: `C:\Program Files (x86)\Steam\steamapps\common\Getting Over It`
- Concept HTML: `portfolio/getting-over-it-concept.html`
