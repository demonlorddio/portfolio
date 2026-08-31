"""
Standalone Hollow Knight sprite frame extractor.
No dependencies — uses only Python stdlib (requires PIL/Pillow to be installed).
Run: python extract_hk_frames.py
"""
import os
import sys

SPRITE_ROOT = os.path.normpath(r"C:\Users\dell\OneDrive\Documents\AI\portfolio\public\hollow-knight")
OUT_DIR = os.path.join(SPRITE_ROOT, "frames")

# Check for Pillow
try:
    from PIL import Image
except ImportError:
    print("ERROR: Pillow is required. Install with: pip install Pillow")
    sys.exit(1)


def extract_frame(sheet_name, row, col, frame_w, frame_h, output_prefix, frame_idx):
    path = os.path.join(SPRITE_ROOT, sheet_name)
    if not os.path.exists(path):
        print(f"  MISSING: {sheet_name}")
        return False
    img = Image.open(path)
    w, h = img.size
    x = col * frame_w
    y = row * frame_h
    if x + frame_w > w or y + frame_h > h:
        print(f"  SKIP [{row},{col}] — out of bounds ({x},{y})+({frame_w},{frame_h}) > ({w},{h})")
        img.close()
        return False
    frame = img.crop((x, y, x + frame_w, y + frame_h))
    out_path = os.path.join(OUT_DIR, f"{output_prefix}-{frame_idx}.png")
    frame.save(out_path, "PNG")
    print(f"  OK {output_prefix}-{frame_idx}.png  [{row},{col}]")
    img.close()
    return True


def main():
    os.makedirs(OUT_DIR, exist_ok=True)
    print(f"Output: {OUT_DIR}\n")

    # Elderbug: 6 cols, row 0 (idle), 32x32 frames
    print("=== Elderbug idle (6 frames) ===")
    for i in range(6):
        extract_frame("spritepack - Elderbug.png", 0, i, 32, 32, "elderbug-idle", i)

    # Grimmchild phase 4: 6 cols, row 12, 32x32 frames
    print("\n=== Grimmchild phase4 idle (6 frames) ===")
    for i in range(6):
        extract_frame("spritepack - Grimmchild.png", 12, i, 32, 32, "grimmchild-phase4-idle", i)

    # Old Stag portrait: 6 cols, row 0, 48x48 frames
    print("\n=== Old Stag portrait (6 frames) ===")
    for i in range(6):
        extract_frame("spritepack - Old Stag.png", 0, i, 48, 48, "oldstag-portrait", i)

    # Count
    files = sorted(os.listdir(OUT_DIR))
    print(f"\n=== Done! {len(files)} frames extracted ===")
    for f in files:
        size = os.path.getsize(os.path.join(OUT_DIR, f))
        print(f"  {f} ({size} bytes)")


if __name__ == "__main__":
    main()
