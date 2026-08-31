# Hollow Knight Sprites — Spritepack CSS Animation (2026-08-29)

**Date:** 2026-08-29
**Status:** ✅ Complete — switched from extracted frame PNGs to CSS sprite-sheet animation on spritepack PNGs

---

## What Changed

The approach was **pivoted**: instead of extracting individual frame PNGs (which required blocked Python/PIL scripts), we now use the existing spritepack PNGs directly with **CSS sprite-sheet animation**.

### New Approach: CSS `background-position` + `steps()`

Each decorative sprite is a `<div>` using the existing `.hk-sprite` CSS class (which reads CSS custom properties), with:
- `background-image` = the spritepack PNG URL
- `background-position` = offset to the correct row (`--hk-bgp-y`)
- Keyframe animation = `steps(5)` horizontal sweep across 6 idle frames
- Combined with the existing `hk-sprite-float` vertical float animation

### Files Modified

| File | Change |
|------|--------|
| `src/components/ui/HollowKnightBackground.tsx` | Replaced `spriteSrcs: string[]` with `spritepackSrc/Row/Cols/FrameW/FrameH/Rows`; changed sprite rendering from `<Image>` to `<div>` with CSS custom properties + keyframe animation |
| `src/app/globals.css` | Added 3 keyframe animations: `hk-elderbug-idle`, `hk-grimmchild-idle`, `hk-oldstag-portrait` |

### Files NOT Modified (preserved)

| File | Reason |
|------|--------|
| `src/lib/hk-sprite.ts` | Used by CustomCursor + SectionNavigator — must stay unchanged |
| `src/components/ui/CustomCursor.tsx` | Uses `.hk-sprite-clip` — untouched |
| `src/components/ui/SectionNavigator.tsx` | Uses `.hk-sprite-clip` — untouched |
| `src/components/ui/TerminalHeader.tsx` | Intentional hero section — untouched |

---

## Sprite Configuration

| Section | Sprite Pack | Row | Frame Size | Cols | Rows | Anim Name |
|---------|------------|-----|-----------|------|------|-----------|
| hero | `spritepack - Elderbug.png` | 0 | 32×32 | 6 | 1 | `hk-elderbug-idle` |
| about | `spritepack - Old Stag.png` | 0 | 48×48 | 6 | 1 | `hk-oldstag-portrait` |
| projects | `spritepack - Grimmchild.png` | 12 | 32×32 | 6 | 14 | `hk-grimmchild-idle` |

### Keyframe Ranges
- **Elderbug**: `0px 0px` → `-160px 0px` (5 × 32px = 160px horizontal sweep, row 0)
- **Old Stag**: `0px 0px` → `-192px 0px` (5 × 48px = 192px horizontal sweep, row 0)
- **Grimmchild**: `0px -384px` → `-160px -384px` (5 × 32px = 160px horizontal sweep, row 12 offset = 12×32 = 384px)

---

## Sprite Placement (3 atmospheric sprites per section)

| Sprite | Position | Size | Opacity | Anim Delay |
|--------|----------|------|---------|------------|
| Main (focal) | 8% left, 70% top | 48px | 0.88 | 0s |
| Secondary | 72% left, 22% top | 28px | 0.52 | 1.2s |
| Tertiary | 44% left, 52% top | 32px | 0.65 | 2.4s |

Each sprite combines:
1. `hk-sprite-float` (4s ease-in-out, ±8px Y translate + 3% scale pulse)
2. Idle keyframe (1.2s steps(5), horizontal background-position sweep)

---

## How to Test

```powershell
cd C:\Users\dell\OneDrive\Documents\AI\portfolio
npm run dev
# Navigate to http://localhost:3000, switch to Hollow Knight theme
# Check hero (Elderbug), about (Old Stag), projects (Grimmchild) sections
# Verify CustomCursor and SectionNavigator still work correctly
```

---

## Notes

- The `frames/` directory is no longer needed — sprites come directly from spritepack PNGs
- Python extraction script (`scripts/extract_hk_frames_standalone.py`) can be deleted or ignored
- The `.hk-sprite` class in `globals.css` already handles all CSS custom property logic
- Safety classifier blocks all script execution in this session — build/type-check must be run manually
