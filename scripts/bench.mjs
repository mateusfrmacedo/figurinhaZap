import { readFile } from 'node:fs/promises';
import { loadConfig } from '../src/config.js';
import { convertMedia } from '../src/media.js';
const file = process.argv[2];
if (!file) throw new Error('Uso: npm run benchmark -- caminho/video.mp4');
const buffer = await readFile(file);
const start = performance.now();
const result = await convertMedia(buffer, 'video', loadConfig());
console.log(JSON.stringify({ milliseconds: Math.round(performance.now() - start), stickerBytes: result.sticker.length, audioBytes: result.audio?.length || 0, duration: result.duration }, null, 2));
