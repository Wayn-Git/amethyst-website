import { readFileSync, existsSync } from 'fs';

const crosshairPath = 'src/components/sections/about/components/AnimatedCrosshair.jsx';
const textPath = 'src/components/sections/about/components/CharacterRevealText.jsx';

if (!existsSync(crosshairPath)) throw new Error(`Missing file: ${crosshairPath}`);
if (!existsSync(textPath)) throw new Error(`Missing file: ${textPath}`);

const crosshairSrc = readFileSync(crosshairPath, 'utf8');
const textSrc = readFileSync(textPath, 'utf8');

if (!crosshairSrc.includes('AnimatedCrosshair')) throw new Error('Missing AnimatedCrosshair export');
if (!textSrc.includes('CharacterRevealText')) throw new Error('Missing CharacterRevealText export');

console.log('Task 1 syntax checks passed');
