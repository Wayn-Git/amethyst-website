// Test script for 5x7 Dot Matrix character coverage
import { GLYPH_MAP } from '../src/components/ui/glyphMap.js';

const requiredChars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789.%- ';
let missing = [];
let invalidDims = [];

for (const char of requiredChars) {
  const glyph = GLYPH_MAP[char];
  if (!glyph) {
    missing.push(char);
    continue;
  }
  // Check that glyph is 7 rows of 5 columns
  if (!Array.isArray(glyph) || glyph.length !== 7) {
    invalidDims.push(`${char}: rows=${glyph?.length}`);
  } else {
    for (let r = 0; r < 7; r++) {
      if (!Array.isArray(glyph[r]) || glyph[r].length !== 5) {
        invalidDims.push(`${char} row ${r}: cols=${glyph[r]?.length}`);
        break;
      }
    }
  }
}

if (missing.length > 0 || invalidDims.length > 0) {
  console.error('FAIL: Missing characters:', missing);
  console.error('FAIL: Invalid dimensions:', invalidDims);
  process.exit(1);
} else {
  console.log(`PASS: All ${requiredChars.length} required glyphs valid 5x7 grids.`);
  process.exit(0);
}
