// News-image 27 November 2026 — program penyerahan (main.ts).
// Menyalin entry.png dari repositori ke direktori keluaran.
// Hanya pustaka standar Node; berjalan dua kali dengan hasil yang sama.
// Keluaran diambil dari MAKEFUN_OUTPUT_DIR (atau /output bila kosong).
import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const repoDir = fileURLToPath(new URL('.', import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outDir, { recursive: true });
copyFileSync(join(repoDir, 'entry.png'), join(outDir, 'entry.png'));
console.log('wrote ' + join(outDir, 'entry.png'));
