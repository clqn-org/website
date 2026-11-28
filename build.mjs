// Assemble the static site using the same artwork as the repository README.
import { copyFile, mkdir, rm } from 'node:fs/promises';
import { resolve, sep } from 'node:path';
import { pathToFileURL } from 'node:url';
import { buildDocs } from './build-docs.mjs';

const site = new URL('./', import.meta.url);
const output = new URL('dist/', site);
const docsDirectory = process.argv[2];
if (!docsDirectory) throw new Error('Pass the clqn docs directory, for example npm run build -- ../clqn/docs');
const docs = pathToFileURL(resolve(docsDirectory) + sep);
await rm(output, { recursive: true, force: true });
await mkdir(new URL('assets/', output), { recursive: true });
for (const file of [
  'index.html',
  'download.html',
  'site.css',
  'groundhogs.svg',
  'groundhogs-still.svg',
  'vercel.json',
]) {
  await copyFile(new URL(file, site), new URL(file, output));
}
for (const file of ['logo.svg', 'wordmark.svg', 'demo.gif']) {
  await copyFile(new URL(`assets/${file}`, docs), new URL(`assets/${file}`, output));
}
await buildDocs(docs, new URL('docs/', output));
