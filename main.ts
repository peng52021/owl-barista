// Brewed to Perfection: A Sleepy Owl Barista's First Latte Art.
// The entry picture ships beside this file as entry.jpg (1024x1024); the program
// hands it in by copying it to /output/entry.png.
import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
copyFileSync(join(here, 'entry.jpg'), join(out, 'entry.png'));
console.log('The sleepy owl presents its crooked heart: entry.png written to', out);
