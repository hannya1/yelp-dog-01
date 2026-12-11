import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const line = "3/5 stars. Beth's sourdough starter gets fed twice a day and never has to sit. I stay for the toast crumbs.";
const characterCount = [...line].length;

if (
  characterCount < 1 ||
  characterCount > 199 ||
  line !== line.trim() ||
  /[\p{Cc}\p{Zl}\p{Zp}]/u.test(line)
) {
  throw new Error('Review must be 1-199 characters, trimmed, on one line, with no control characters.');
}

const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDirectory, { recursive: true });
writeFileSync(join(outputDirectory, 'entry.txt'), line, 'utf8');
console.log(`Characters: ${characterCount}`);
console.log(line);
