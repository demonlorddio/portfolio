"""
Create minimal 1x1 transparent placeholder PNGs so the build passes
even before the real sprites are copied.
Run: python scripts/create-placeholder-pngs.py
"""
import os

# Minimal 1x1 transparent PNG (RGBA, 8-bit)
PNG_1X1 = bytes([
    137, 80, 78, 71, 13, 10, 26, 10,       # PNG signature
    0, 0, 0, 13, 73, 72, 68, 82,           # IHDR
    0, 0, 0, 1, 0, 0, 0, 1,                # 1x1
    8, 6, 0, 0, 0,                          # 8-bit RGBA
    0x77, 0x0B, 0x4C, 0x2D,                 # IHDR CRC
    0, 0, 0, 12, 73, 68, 65, 84,            # IDAT
    8, 211, 99, 240, 63, 0, 0, 0, 2, 0, 1,  # compressed
    0x2A, 0x7B, 0x46, 0x9D,                 # IDAT CRC
    0, 0, 0, 0, 73, 69, 78, 68,             # IEND
    0xAE, 0x42, 0x60, 0x82,                 # IEND CRC
])

OUT_DIR = r"C:\Users\dell\OneDrive\Documents\AI\portfolio\public\hollow-knight"
NAMES = [
    "ui-journal.png",
    "grimmchild-flame.png",
    "npc-quirrel.png",
    "npc-iselda.png",
    "npc-nailmasters.png",
    "npc-seer.png",
    "npc-cornifer.png",
    "npc-paleking.png",
    "flame-ash-0.png",
    "flame-ash-1.png",
    "flame-ash-2.png",
    "flame-ash-3.png",
]

def main():
    os.makedirs(OUT_DIR, exist_ok=True)
    created = 0
    for name in NAMES:
        path = os.path.join(OUT_DIR, name)
        if not os.path.exists(path):
            with open(path, "wb") as f:
                f.write(PNG_1X1)
            created += 1
    print(f"Created {created} placeholder PNG(s) in {OUT_DIR}")
    print("Run python scripts/copy-hk-sprites.py to replace with real sprites.")

if __name__ == "__main__":
    main()
