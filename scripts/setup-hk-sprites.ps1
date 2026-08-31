# Hollow Knight Portfolio - Sprite Setup Script
# Run this from PowerShell to copy missing sprites to public/hollow-knight/
#
# Usage: .\scripts\setup-hk-sprites.ps1

$SpriteRoot = "C:\Users\dell\OneDrive\Documents\AI\Hollow Knight sprites 1.5.12459 (Nintendo Switch 2 edition)"
$OutDir     = "C:\Users\dell\OneDrive\Documents\AI\portfolio\public\hollow-knight"

function Copy-Sprite($src, $dst, $desc) {
  if (Test-Path $src) {
    Copy-Item $src (Join-Path $OutDir $dst) -Force
    Write-Host "  OK   $dst  ($desc)" -ForegroundColor Green
  } else {
    Write-Host "  MISS $src" -ForegroundColor Red
  }
}

Write-Host "`n=== Hollow Knight Sprite Setup ===`n" -ForegroundColor Cyan

# --- Map images (user already placed some, skip if exist) ---
Write-Host "Checking map images..." -ForegroundColor Yellow
$maps = @(
  @{ src = "$SpriteRoot\Maps\Forgotten Crossroads_01.png"; dst = "Crossroads.png";        desc = "Crossroads" },
  @{ src = "$SpriteRoot\Maps\Dirtmouth_01.png";           dst = "Dirtmouth.png";           desc = "Dirtmouth"  },
  @{ src = "$SpriteRoot\Maps\Fungal Wastes_01.png";       dst = "fungal.jpg";              desc = "Fungal"     },
  @{ src = "$SpriteRoot\Maps\City of Tears_01.png";       dst = "city of tears.jpg";       desc = "City of Tears" },
  @{ src = "$SpriteRoot\Maps\Deepnest_01.png";            dst = "deepnest.jpg";            desc = "Deepnest"   },
  @{ src = "$SpriteRoot\Maps\Resting Grounds_01.png";     dst = "resting grounds.jpg";     desc = "Resting Grounds" }
)
foreach ($m in $maps) {
  $target = Join-Path $OutDir $m.dst
  if (Test-Path $target) {
    Write-Host "  SKIP $m.dst  (already exists)" -ForegroundColor Gray
  } else {
    Copy-Sprite $m.src $m.dst $m.desc
  }
}

# --- UI sprites ---
Write-Host "`nCopying UI sprites..." -ForegroundColor Yellow
Copy-Sprite "$SpriteRoot\Achievements\achievement_Hunter_Journal.png" "ui-journal.png"       "Hunter's Journal icon"
Copy-Sprite "$SpriteRoot\Inventory & UI\Charms\Grimmchild - charm_grimmkin_01.png" "grimmchild-flame.png" "Grimmchild flame"

# --- NPC portraits ---
Write-Host "`nCopying NPC portraits..." -ForegroundColor Yellow
Copy-Sprite "$SpriteRoot\NPCs\Quirrel - atlas0 #16608.png"       "npc-quirrel.png"        "Quirrel"
Copy-Sprite "$SpriteRoot\NPCs\Iselda - atlas0 #013004.png"       "npc-iselda.png"         "Iselda"
Copy-Sprite "$SpriteRoot\NPCs\Nailmaster Oro, Mato, Sheo, Nailsmith - atlas0 #014019.png" "npc-nailmasters.png" "Nailmasters"
Copy-Sprite "$SpriteRoot\NPCs\Seer - atlas0 #24309.png"          "npc-seer.png"           "The Seer"
Copy-Sprite "$SpriteRoot\NPCs\Cornifer - atlas0 #06503.png"      "npc-cornifer.png"       "Cornifer"
Copy-Sprite "$SpriteRoot\NPCs\The Pale King - dung__0005_2.png"  "npc-paleking.png"       "The Pale King"

# --- Flame/ash particles ---
Write-Host "`nCopying particles..." -ForegroundColor Yellow
Copy-Sprite "$SpriteRoot\Particles & Effects\Fire & Smoke\Grimmflame0000.png" "flame-ash-0.png" "Flame frame 0"
Copy-Sprite "$SpriteRoot\Particles & Effects\Fire & Smoke\Grimmflame0004.png" "flame-ash-1.png" "Flame frame 1"
Copy-Sprite "$SpriteRoot\Particles & Effects\Fire & Smoke\Grimmflame0008.png" "flame-ash-2.png" "Flame frame 2"
Copy-Sprite "$SpriteRoot\Particles & Effects\Fire & Smoke\Grimmflame0012.png" "flame-ash-3.png" "Flame frame 3"

Write-Host "`n=== Done! ===" -ForegroundColor Green
Write-Host "Folder contents:" -ForegroundColor Cyan
Get-ChildItem $OutDir | Select-Object Name, @{N='Size(KB)';E={[math]::Round($_.Length/1KB,1)}} | Format-Table -AutoSize
