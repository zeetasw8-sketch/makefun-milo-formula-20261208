// Milo animation formula entry, scene locked.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
const entry = 'SCENE-LOCK: fix the camera, background, and character marks before animating. One readable action per beat, anticipation 4 frames, ease-out settle, blink on the cut. If a gesture needs explaining, delete it — clarity is the style.';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry, revised.txt'), entry + '\n');
