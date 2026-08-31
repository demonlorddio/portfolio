from PIL import Image
import os

OUT_DIR = r"C:\Users\dell\OneDrive\Documents\AI\portfolio\public\hollow-knight"

def analyze(name, path):
    img = Image.open(path)
    w, h = img.size
    print(f"{name}: {w}x{h}")

    # Try common grid sizes
    for cols in range(1, 20):
        for rows in range(1, 30):
            if w % cols == 0 and h % rows == 0:
                fw, fh = w // cols, h // rows
                if 16 <= fw <= 128 and 16 <= fh <= 128:
                    print(f"  Grid {cols}x{rows} -> frame {fw}x{fh}")
    img.close()

analyze("Grimmchild", os.path.join(OUT_DIR, "spritepack - Grimmchild.png"))
analyze("Elderbug", os.path.join(OUT_DIR, "spritepack - Elderbug.png"))
analyze("OldStag", os.path.join(OUT_DIR, "spritepack - Old Stag.png"))
