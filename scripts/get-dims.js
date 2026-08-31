const fs = require('fs');
const path = require('path');

const files = [
  'spritepack - Grimmchild.png',
  'spritepack - Elderbug.png',
  'spritepack - Old Stag.png'
];

const dir = 'C:/Users/dell/OneDrive/Documents/AI/portfolio/public/hollow-knight';

for (const file of files) {
  const filePath = path.join(dir, file);
  try {
    const buf = fs.readFileSync(filePath);
    // PNG width at bytes 16-19, height at bytes 20-23
    const w = (buf[16] << 24) | (buf[17] << 16) | (buf[18] << 8) | buf[19];
    const h = (buf[20] << 24) | (buf[21] << 16) | (buf[22] << 8) | buf[23];
    console.log(`${file}: ${w}x${h}`);
  } catch (e) {
    console.log(`${file}: ERROR - ${e.message}`);
  }
}
