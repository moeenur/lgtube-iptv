import { copyFile, mkdir, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = dirname(fileURLToPath(import.meta.url));
const projectRoot = resolve(root, '..');
const distDir = resolve(projectRoot, 'dist');

const transparentPng = Buffer.from(
  'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGOSHzRgAAAAABJRU5ErkJggg==',
  'base64',
);

await mkdir(distDir, { recursive: true });
await copyFile(resolve(projectRoot, 'webos-meta/appinfo.json'), resolve(distDir, 'appinfo.json'));
await Promise.all(
  ['icon.png', 'largeIcon.png', 'splash.png'].map((asset) =>
    writeFile(resolve(distDir, asset), transparentPng),
  ),
);
