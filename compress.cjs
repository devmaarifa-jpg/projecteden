const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

function walk(dir) {
  let files = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) files = files.concat(walk(full));
    else if (/\.(jpe?g|png)$/i.test(entry.name)) files.push(full);
  }
  return files;
}

const images = walk('public/portfolio');
console.log(`Compressing ${images.length} images...`);
let totalSaved = 0;

Promise.all(images.map(async (file) => {
  const before = fs.statSync(file).size;
  const ext = path.extname(file).toLowerCase();
  try {
    const input = fs.readFileSync(file);
    const buf = ext === '.png'
      ? await sharp(input).png({ compressionLevel: 9, quality: 85 }).toBuffer()
      : await sharp(input).jpeg({ quality: 78, mozjpeg: true }).toBuffer();
    if (buf.length < before) {
      fs.writeFileSync(file, buf);
      const saved = before - buf.length;
      totalSaved += saved;
      console.log(`  ${path.basename(file)}: ${Math.round(before/1024)}KB -> ${Math.round(buf.length/1024)}KB (saved ${Math.round(saved/1024)}KB)`);
    } else {
      console.log(`  ${path.basename(file)}: already optimal, skipped`);
    }
  } catch(e) {
    console.error(`  ERROR ${path.basename(file)}: ${e.message}`);
  }
})).then(() => {
  console.log(`\nTotal saved: ${(totalSaved/1024/1024).toFixed(1)} MB`);
});
