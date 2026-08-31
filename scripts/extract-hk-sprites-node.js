/**
 * Extract Hollow Knight sprite frames using Node.js + canvas
 * Run: node scripts/extract-hk-sprites-node.js
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..', 'public', 'hollow-knight');
const OUT_DIR = path.join(ROOT, 'frames');

fs.mkdirSync(OUT_DIR, { recursive: true });

// Try canvas first, fall back to jimp
let extractFn;
try {
  const { createCanvas, loadImage } = require('canvas');
  extractFn = async (sheetPath, row, colIndices, frameW, frameH, prefix) => {
    const img = await loadImage(sheetPath);
    for (const col of colIndices) {
      const x = col * frameW;
      const y = row * frameH;
      const frame = createCanvas(frameW, frameH);
      const ctx = frame.getContext('2d');
      ctx.drawImage(img, x, y, frameW, frameH, 0, 0, frameW, frameH);
      const buf = frame.toBuffer('image/png');
      const outPath = path.join(OUT_DIR, `${prefix}-${col}.png`);
      fs.writeFileSync(outPath, buf);
      console.log(`  extracted ${prefix}-${col}.png`);
    }
  };
} catch (_) {
  try {
    const jimp = require('jimp');
    extractFn = async (sheetPath, row, colIndices, frameW, frameH, prefix) => {
      const img = await jimp.read(sheetPath);
      for (const col of colIndices) {
        const crop = img.clone().crop(col * frameW, row * frameH, frameW, frameH);
        const buf = await crop.getBufferAsync(jimp.MIME_PNG);
        const outPath = path.join(OUT_DIR, `${prefix}-${col}.png`);
        fs.writeFileSync(outPath, buf);
        console.log(`  extracted ${prefix}-${col}.png`);
      }
    };
  } catch (_) {
    console.error('No image library available (canvas or jimp)');
    process.exit(1);
  }
}

async function main() {
  console.log('=== Hollow Knight Sprite Frame Extractor (Node.js) ===\n');

  // Elderbug: 6 cols x 8 rows, 32x32 frames, row 0 = idle
  const ebPath = path.join(ROOT, 'spritepack - Elderbug.png');
  if (fs.existsSync(ebPath)) {
    console.log('Extracting Elderbug idle frames...');
    await extractFn(ebPath, 0, [0,1,2,3,4,5], 32, 32, 'elderbug-idle');
  } else {
    console.log('  MISSING: spritepack - Elderbug.png');
  }

  // Grimmchild: 6 cols x 14 rows, 32x32 frames, row 12 = phase4 idle
  const gcPath = path.join(ROOT, 'spritepack - Grimmchild.png');
  if (fs.existsSync(gcPath)) {
    console.log('Extracting Grimmchild phase4 idle frames...');
    await extractFn(gcPath, 12, [0,1,2,3,4,5], 32, 32, 'grimmchild-phase4-idle');
  } else {
    console.log('  MISSING: spritepack - Grimmchild.png');
  }

  // Old Stag: 6 cols x 4 rows, 48x48 frames, row 0 = portrait
  const osPath = path.join(ROOT, 'spritepack - Old Stag.png');
  if (fs.existsSync(osPath)) {
    console.log('Extracting Old Stag portrait frames...');
    await extractFn(osPath, 0, [0,1,2,3,4,5], 48, 48, 'oldstag-portrait');
  } else {
    console.log('  MISSING: spritepack - Old Stag.png');
  }

  console.log(`\n=== Done! Frames saved to ${OUT_DIR} ===`);
  const files = fs.readdirSync(OUT_DIR);
  console.log(`Files: ${files.join(', ')}`);
}

main().catch(err => { console.error(err); process.exit(1); });
