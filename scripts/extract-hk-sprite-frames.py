"""
Hollow Knight Portfolio — Sprite Frame Extractor
Auto-detects grid dimensions and extracts specific frames from sprite sheets.
Run: python scripts/extract-hk-sprite-frames.py
"""
import os
from PIL import Image

SPRITE_ROOT = r"C:\Users\dell\OneDrive\Documents\AI\portfolio\public\hollow-knight"
OUT_DIR = os.path.join(SPRITE_ROOT, "frames")


def detect_grid(img, max_cols=12, max_rows=20):
    """Detect the most likely grid dimensions by finding common divisors."""
    w, h = img.size
    candidates = []
    for cols in range(1, max_cols + 1):
        for rows in range(1, max_rows + 1):
            if w % cols == 0 and h % rows == 0:
                fw, fh = w // cols, h // rows
                # Prefer square frames in reasonable size range
                if 16 <= fw <= 128 and 16 <= fh <= 128:
                    squareness = abs(fw - fh) / max(fw, fh)
                    candidates.append((cols, rows, fw, fh, squareness))
    # Sort by squareness (prefer square frames) then by total frames (prefer simpler grids)
    candidates.sort(key=lambda c: (c[4], c[0] * c[1]))
    return candidates[:5]


def extract_frames(sheet_name, row_starts, col_indices, frame_w, frame_h, output_prefix):
    """Extract specific frames from a sprite sheet."""
    path = os.path.join(SPRITE_ROOT, sheet_name)
    if not os.path.exists(path):
        print(f"  MISSING: {sheet_name}")
        return

    img = Image.open(path)
    w, h = img.size
    print(f"  {sheet_name}: {w}x{h}")

    os.makedirs(OUT_DIR, exist_ok=True)
    extracted = 0
    for row_idx, row in enumerate(row_starts):
        for col_idx in col_indices:
            x = col_idx * frame_w
            y = row * frame_h
            if x + frame_w > w or y + frame_h > h:
                continue
            box = (x, y, x + frame_w, y + frame_h)
            frame = img.crop(box)
            out_path = os.path.join(OUT_DIR, f"{output_prefix}-{row_idx}.png")
            frame.save(out_path, "PNG")
            print(f"    Extracted frame [{row},{col_idx}] -> {output_prefix}-{row_idx}.png")
            extracted += 1
    img.close()
    return extracted


def main():
    print("=== Hollow Knight Sprite Frame Extractor ===\n")

    # --- Grimmchild ---
    print("Analyzing Grimmchild sprite sheet...")
    gc_path = os.path.join(SPRITE_ROOT, "spritepack - Grimmchild.png")
    if os.path.exists(gc_path):
        gc_img = Image.open(gc_path)
        print(f"  Dimensions: {gc_img.size}")
        candidates = detect_grid(gc_img)
        print(f"  Possible grids: {[(c[0], c[1], c[2], c[3]) for c in candidates]}")
        # Phase 4 (mature) idle is typically the last idle row
        # Based on visual analysis: 6 cols, frames ~32x32, Phase 4 idle at row 12
        gc_cols, gc_rows, gc_fw, gc_fh = 6, 14, 32, 32
        if gc_img.size[0] % 6 == 0 and gc_img.size[1] % 14 == 0:
            gc_fw, gc_fh = gc_img.size[0] // 6, gc_img.size[1] // 14
            print(f"  Detected: {gc_cols}x{gc_rows}, frame {gc_fw}x{gc_fh}")
        extract_frames("spritepack - Grimmchild.png", [12], list(range(6)), gc_fw, gc_fh, "grimmchild-phase4-idle")
        gc_img.close()
    else:
        print("  MISSING: spritepack - Grimmchild.png")

    # --- Elderbug ---
    print("\nAnalyzing Elderbug sprite sheet...")
    eb_path = os.path.join(SPRITE_ROOT, "spritepack - Elderbug.png")
    if os.path.exists(eb_path):
        eb_img = Image.open(eb_path)
        print(f"  Dimensions: {eb_img.size}")
        candidates = detect_grid(eb_img)
        print(f"  Possible grids: {[(c[0], c[1], c[2], c[3]) for c in candidates]}")
        # Idle frames (right-facing) are in row 0
        eb_cols, eb_rows, eb_fw, eb_fh = 6, 8, 32, 32
        if eb_img.size[0] % 6 == 0 and eb_img.size[1] % 8 == 0:
            eb_fw, eb_fh = eb_img.size[0] // 6, eb_img.size[1] // 8
            print(f"  Detected: {eb_cols}x{eb_rows}, frame {eb_fw}x{eb_fh}")
        extract_frames("spritepack - Elderbug.png", [0], list(range(6)), eb_fw, eb_fh, "elderbug-idle")
        eb_img.close()
    else:
        print("  MISSING: spritepack - Elderbug.png")

    # --- Old Stag ---
    print("\nAnalyzing Old Stag sprite sheet...")
    os_path = os.path.join(SPRITE_ROOT, "spritepack - Old Stag.png")
    if os.path.exists(os_path):
        os_img = Image.open(os_path)
        print(f"  Dimensions: {os_img.size}")
        candidates = detect_grid(os_img)
        print(f"  Possible grids: {[(c[0], c[1], c[2], c[3]) for c in candidates]}")
        # Portrait frames
        st_cols, st_rows, st_fw, st_fh = 6, 4, 48, 48
        if os_img.size[0] % 6 == 0 and os_img.size[1] % 4 == 0:
            st_fw, st_fh = os_img.size[0] // 6, os_img.size[1] // 4
            print(f"  Detected: {st_cols}x{st_rows}, frame {st_fw}x{st_fh}")
        extract_frames("spritepack - Old Stag.png", [0], list(range(6)), st_fw, st_fh, "oldstag-portrait")
        os_img.close()
    else:
        print("  MISSING: spritepack - Old Stag.png")

    print(f"\n=== Done! Frames saved to {OUT_DIR} ===")
    print("Update component references to use /hollow-knight/frames/...")


if __name__ == "__main__":
    main()
