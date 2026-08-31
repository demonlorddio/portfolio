# Sprite Sheet Animation Guide

Complete guide for turning a sprite sheet PNG into an animated cursor follower, decorative element, or interactive character.

---

## 1. Sprite Sheet Anatomy

A sprite sheet is a single PNG with multiple animation frames in a grid.

Rows = animation states (idle, walk, attack, turn)
Columns = frames within that state (played in sequence)
Each cell = one frame

---

## 2. Measuring Frame Boundaries

**Never guess the grid.** Always measure pixel-perfect from the PNG.

### Python Method

```python
from PIL import Image
img = Image.open("spritepack.png").convert("RGBA")
pixels = img.load()
BORDER = (0, 115, 147)  # border color

# Find horizontal grid lines
border_rows = []
for y in range(img.height):
    count = sum(1 for x in range(0, img.width, 5)
                if pixels[x, y][:3] == BORDER)
    if count >= img.width / 5 * 0.6:
        border_rows.append(y)
```

Record for each row: y-start, height, column x-positions

---

## 3. Grid Definition

```typescript
const ROW_GRIDS = [
  { y: 19, h: 226, cols: [0, 222, 443, 664, 885, 1107] },  // idle
  { y: 267, h: 226, cols: [0, 225, 449, 673, 897, 1122] }, // walk
  { y: 503, h: 235, cols: [0, 220] },                        // turn (2 frames)
];
```

Each row may have DIFFERENT column positions!

---

## 4. Rendering a Frame

```typescript
function getFrameStyle(row, frame, displayW, displayH) {
  const grid = ROW_GRIDS[row];
  const BORDER_PAD = 5;
  const cellX = grid.cols[frame] + BORDER_PAD;
  const cellY = grid.y + BORDER_PAD;
  const cellW = (grid.cols[1] - grid.cols[0]) - BORDER_PAD * 2;
  const cellH = grid.h - BORDER_PAD * 2;
  const sx = displayW / cellW;
  const sy = displayH / cellH;
  return {
    backgroundImage: url("sheet.png"),
    backgroundSize: (SHEET_W * sx)px (SHEET_H * sy)px,
    backgroundPosition: -(cellX * sx)px -(cellY * sy)px,
  };
}
```

---

## 5. Animation State Machine

```typescript
type AnimState = "idle" | "walk" | "turn";

function getNextState(current, speed, dirChanged) {
  if (current === "turn") return speed > 1.5 ? "walk" : "idle";
  if (dirChanged && speed > 3) return "turn";
  return speed > 1.5 ? "walk" : "idle";
}

const speedMap = { idle: 150, walk: 100, turn: 120 };
```

---

## 6. Cursor Follower

Architecture: Mouse -> Main Cursor (exact) -> Follower (eased/lagged)

```typescript
// Easing: lower = more lag
f.x += (t.x - f.x) * 0.055;
f.y += (t.y - f.y) * 0.055;

// Direction flip
transform: scaleX(-1)  // when moving left
```

Cursor hotspot: use translate(-4px, -2px) for top-left tip

---

## 7. Common Pitfalls

1. **URL spaces**: Encode as %20 or wrap in quotes
2. **Border lines**: Use BORDER_PAD to inset past them
3. **Uniform grid**: Use per-row cols[], not frame * width
4. **Z-index**: Add z-index:20 to content sections
5. **Easing**: 0.055 = slow, 0.12 = fast

---

## 8. Grimmchild Reference

| Row | State | y | Height | Cols | Frames |
|-----|-------|---|--------|------|--------|
| 0 | Idle | 19 | 226 | 0,222,443,664,885,1107 | 6 |
| 1 | Flying | 267 | 226 | 0,225,449,673,897,1122 | 6 |
| 2 | Turning | 503 | 235 | 0,220 | 2 |

Config: EASING=0.055, BORDER_PAD=5, FOLLOWER=96x92, CURSOR=40x40