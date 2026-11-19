#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';

function walk(dir) {
  let results = [];
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (!['node_modules', '.git', 'dist'].includes(entry.name)) {
        results = results.concat(walk(fullPath));
      }
    } else if (/\.(jsx?|tsx?|html|css)$/.test(entry.name)) {
      results.push(fullPath);
    }
  }
  return results;
}

const files = walk('./src').concat(fs.existsSync('./index.html') ? ['./index.html'] : []);

const fontFamilies = new Map();
const fontSizes = new Map();
const arbitraryFontSizes = new Map();
const hexColors = new Map();
const radii = new Map();
const arbitraryRadii = new Map();
const roundedFullUsages = [];

// Regexes
const fontClassRegex = /\bfont-(heading|body|mono|sans|serif|montserrat|inter)\b/g;
const standardSizeRegex = /\btext-(xs|sm|base|lg|xl|2xl|3xl|4xl|5xl|6xl|7xl|8xl|9xl)\b/g;
const arbitrarySizeRegex = /\btext-\[([^\]]+)\]/g;
const hexRegex = /#([0-9a-fA-F]{3,8})\b/g;
const radiusRegex = /\brounded(?:-[a-z0-9_.\-]+|-(?:[a-z]+-)?\[[^\]]+\])?/g;

for (const file of files) {
  const content = fs.readFileSync(file, 'utf8');
  const rel = path.relative('.', file);

  // Font families
  let m;
  while ((m = fontClassRegex.exec(content)) !== null) {
    fontFamilies.set(m[0], (fontFamilies.get(m[0]) || 0) + 1);
  }

  // Standard font sizes
  while ((m = standardSizeRegex.exec(content)) !== null) {
    fontSizes.set(m[0], (fontSizes.get(m[0]) || 0) + 1);
  }

  // Arbitrary font sizes
  while ((m = arbitrarySizeRegex.exec(content)) !== null) {
    const val = m[1];
    // Filter out color classes like text-[#873FFF] or text-var-token
    if (!val.startsWith('#') && !val.startsWith('var(--organic-') && !val.startsWith('rgb')) {
      arbitraryFontSizes.set(m[0], (arbitraryFontSizes.get(m[0]) || 0) + 1);
    }
  }

  // Hex colors
  while ((m = hexRegex.exec(content)) !== null) {
    const hex = ('#' + m[1]).toUpperCase();
    hexColors.set(hex, (hexColors.get(hex) || 0) + 1);
  }

  // Radii
  while ((m = radiusRegex.exec(content)) !== null) {
    const r = m[0];
    radii.set(r, (radii.get(r) || 0) + 1);
    if (r === 'rounded-full') {
      roundedFullUsages.push(rel);
    } else if (r === 'rounded-[inherit]') {
      // Standard CSS property inheritance
    } else if (r.startsWith('rounded-[') || r.startsWith('rounded-t-[') || r.startsWith('rounded-b-[') || r.startsWith('rounded-l-[') || r.startsWith('rounded-r-[')) {
      arbitraryRadii.set(r, (arbitraryRadii.get(r) || 0) + 1);
    }
  }
}

const isJson = process.argv.includes('--json');
const isCheck = process.argv.includes('--check');

const summary = {
  distinctFontFamilies: fontFamilies.size,
  distinctFontSizes: fontSizes.size,
  distinctArbitraryFontSizes: arbitraryFontSizes.size,
  distinctHexColors: hexColors.size,
  distinctRadii: radii.size,
  distinctArbitraryRadii: arbitraryRadii.size,
  totalHexOccurrences: Array.from(hexColors.values()).reduce((a, b) => a + b, 0),
  totalArbitrarySizeOccurrences: Array.from(arbitraryFontSizes.values()).reduce((a, b) => a + b, 0),
  totalArbitraryRadiiOccurrences: Array.from(arbitraryRadii.values()).reduce((a, b) => a + b, 0),
  totalRoundedFull: roundedFullUsages.length,
};

if (isJson) {
  console.log(JSON.stringify({ summary, fontFamilies: Object.fromEntries(fontFamilies), fontSizes: Object.fromEntries(fontSizes), arbitraryFontSizes: Object.fromEntries(arbitraryFontSizes), hexColors: Object.fromEntries(hexColors), radii: Object.fromEntries(radii) }, null, 2));
} else {
  console.log('================ DESIGN AUDIT SUMMARY ================');
  console.log(`Distinct Font Families:       ${summary.distinctFontFamilies}`);
  console.log(`Distinct Standard Font Sizes: ${summary.distinctFontSizes}`);
  console.log(`Distinct Arbitrary Sizes:     ${summary.distinctArbitraryFontSizes} (${summary.totalArbitrarySizeOccurrences} occurrences)`);
  console.log(`Distinct Hex Colors:          ${summary.distinctHexColors} (${summary.totalHexOccurrences} occurrences)`);
  console.log(`Distinct Radii:               ${summary.distinctRadii}`);
  console.log(`Distinct Arbitrary Radii:     ${summary.distinctArbitraryRadii} (${summary.totalArbitraryRadiiOccurrences} occurrences)`);
  console.log(`Total rounded-full:           ${summary.totalRoundedFull} occurrences`);
  console.log('======================================================');

  if (process.argv.includes('--verbose')) {
    console.log('\n--- Font Families ---');
    console.log(Array.from(fontFamilies.entries()).sort((a,b)=>b[1]-a[1]));
    console.log('\n--- Top 20 Hex Colors ---');
    console.log(Array.from(hexColors.entries()).sort((a,b)=>b[1]-a[1]).slice(0, 20));
    console.log('\n--- Arbitrary Font Sizes ---');
    console.log(Array.from(arbitraryFontSizes.entries()).sort((a,b)=>b[1]-a[1]));
    console.log('\n--- Arbitrary Radii ---');
    console.log(Array.from(arbitraryRadii.entries()).sort((a,b)=>b[1]-a[1]));
  }
}

if (isCheck) {
  const maxHex = 0;
  const maxArbitrarySizes = 5;
  if (summary.totalHexOccurrences > maxHex || summary.totalArbitrarySizeOccurrences > maxArbitrarySizes) {
    console.error(`\n❌ CI Check Failed: found un-tokenized values (hex: ${summary.totalHexOccurrences}, arbitrary sizes: ${summary.totalArbitrarySizeOccurrences})`);
    process.exit(1);
  } else {
    console.log('\n✅ CI Check Passed: tokens conform to design system.');
  }
}
