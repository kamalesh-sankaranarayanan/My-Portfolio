import { readdir, readFile, mkdir, writeFile } from 'node:fs/promises';
import { resolve, join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { createRequire } from 'node:module';

// Render source PDFs once at development time; no PDF engine ships to visitors.
const modules = resolve(process.argv[2]);
const require = createRequire(join(modules, 'package.json'));
const { createCanvas } = require('@napi-rs/canvas');
const { getDocument } = await import(pathToFileURL(join(modules, 'pdfjs-dist/legacy/build/pdf.mjs')).href);
const directory = resolve('public/certificates');
await mkdir(join(directory, 'previews'), { recursive: true });
for (const name of await readdir(directory)) {
  if (!name.toLowerCase().endsWith('.pdf')) continue;
  const loadingTask = getDocument({
    data: new Uint8Array(await readFile(join(directory, name))),
    standardFontDataUrl: join(modules, 'pdfjs-dist/standard_fonts').replaceAll('\\', '/') + '/',
    useSystemFonts: true,
  });
  const document = await loadingTask.promise;
  try {
    const page = await document.getPage(1);
    const original = page.getViewport({ scale: 1 });
    const viewport = page.getViewport({ scale: 1000 / original.width });
    const canvas = createCanvas(Math.ceil(viewport.width), Math.ceil(viewport.height));
    await page.render({ canvasContext: canvas.getContext('2d'), viewport }).promise;
    await writeFile(join(directory, 'previews', name.replace(/\.pdf$/i, '.png')), canvas.toBuffer('image/png'));
    console.log(`Rendered ${name}`);
  } finally {
    await loadingTask.destroy();
  }
}
