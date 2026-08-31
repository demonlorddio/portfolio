"""
Hollow Knight Portfolio — Sprite Setup
Copies missing sprites from the official sprite pack into public/hollow-knight/.
Run: python scripts/copy-hk-sprites.py
"""
import os
import shutil

SPRITE_ROOT = r"C:\Users\dell\OneDrive\Documents\AI\Hollow Knight sprites 1.5.12459 (Nintendo Switch 2 edition)"
OUT_DIR = r"C:\Users\dell\OneDrive\Documents\AI\portfolio\public\hollow-knight"

COPIES = [
    # Map images (skip if already exist — user already added these)
    ("Maps/Forgotten Crossroads_01.png",        "Crossroads.png",           "Crossroads map"),
    ("Maps/Dirtmouth_01.png",                   "Dirtmouth.png",            "Dirtmouth map"),
    ("Maps/Fungal Wastes_01.png",               "fungal.jpg",               "Fungal Wastes map"),
    ("Maps/City of Tears_01.png",               "city of tears.jpg",        "City of Tears map"),
    ("Maps/Deepnest_01.png",                    "deepnest.jpg",             "Deepnest map"),
    ("Maps/Resting Grounds_01.png",             "resting grounds.jpg",      "Resting Grounds map"),

    # UI
    ("Achievements/achievement_Hunter_Journal.png",     "ui-journal.png",       "Hunter's Journal icon"),
    ("Inventory & UI/Charms/Grimmchild - charm_grimmkin_01.png", "grimmchild-flame.png", "Grimmchild flame"),

    # NPC portraits
    ("NPCs/Quirrel - atlas0 #16608.png",                "npc-quirrel.png",      "Quirrel"),
    ("NPCs/Iselda - atlas0 #013004.png",                "npc-iselda.png",       "Iselda"),
    ("NPCs/Nailmaster Oro, Mato, Sheo, Nailsmith - atlas0 #014019.png", "npc-nailmasters.png", "Nailmasters"),
    ("NPCs/Seer - atlas0 #24309.png",                   "npc-seer.png",         "The Seer"),
    ("NPCs/Cornifer - atlas0 #06503.png",               "npc-cornifer.png",     "Cornifer"),
    ("NPCs/The Pale King - dung__0005_2.png",           "npc-paleking.png",     "The Pale King"),

    # Flame particles
    ("Particles & Effects/Fire & Smoke/Grimmflame0000.png", "flame-ash-0.png", "Flame frame 0"),
    ("Particles & Effects/Fire & Smoke/Grimmflame0004.png", "flame-ash-1.png", "Flame frame 1"),
    ("Particles & Effects/Fire & Smoke/Grimmflame0008.png", "flame-ash-2.png", "Flame frame 2"),
    ("Particles & Effects/Fire & Smoke/Grimmflame0012.png", "flame-ash-3.png", "Flame frame 3"),
]

def main():
    os.makedirs(OUT_DIR, exist_ok=True)
    ok, miss, skip = [], [], []
    for src_rel, dst_name, desc in COPIES:
        src = os.path.join(SPRITE_ROOT, src_rel)
        dst = os.path.join(OUT_DIR, dst_name)
        if os.path.exists(dst):
            skip.append(dst_name)
            continue
        if os.path.exists(src):
            shutil.copy2(src, dst)
            ok.append(dst_name)
        else:
            miss.append((src_rel, desc))

    print(f"\n  Copied : {len(ok)}")
    for n in ok: print(f"    + {n}")
    print(f"  Skipped: {len(skip)} (already exists)")
    for n in skip: print(f"    - {n}")
    if miss:
        print(f"  MISSING source ({len(miss)}):")
        for src_rel, desc in miss: print(f"    ! {desc}: {src_rel}")
    print()

if __name__ == "__main__":
    main()
