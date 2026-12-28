#!/usr/bin/env node
//
// Makes a book of the files the `epub` output format of the theme writes, which
// Hugo can't do by itself:
//
//   npm run epub -- public/story/epub story.epub
//   npm run epub -- http://localhost:1313/story/epub/ story.epub
//
// The files are taken from the directory they were built into, or from the
// address of a running server. Paths are relative to the directory the command
// is called from.
//
// Everything in the book is decided by the theme. The only thing changed here
// are diagrams, which need a browser to be drawn and become pictures.

import fs from 'fs';
import path from 'path';
import { drawDiagrams } from './diagrams.js';
import { zip } from './zip.js';

const [source, target] = process.argv.slice(2);
if (!source || !target) {
  console.error('Usage: npm run epub -- <directory or url of an epub output format> <file.epub>');
  process.exit(1);
}
// npm runs a script from the package root; the paths belong where it was called from
const from = (name) => path.resolve(process.env.INIT_CWD ?? '.', name);

async function read(name) {
  if (!/^https?:/.test(source)) {
    return fs.readFileSync(path.join(from(source), name));
  }
  const url = new URL(name, source.replace(/\/*$/, '/'));
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`${response.status} ${url}`);
  }
  return Buffer.from(await response.arrayBuffer());
}

try {
  const book = (await read('content.opf')).toString();
  // what the book lists, not everything, as a directory may still hold files of an
  // earlier build
  const names = [...book.matchAll(/<item\b[^>]*?\shref="([^"]*)"/g)].map((m) => m[1]);
  const files = {};
  for (const name of ['mimetype', 'META-INF/container.xml', 'content.opf', ...names]) {
    files[name] = await read(name);
  }
  // the pages for the site, which are zipped by hand, too; each is linked by another
  const pages = ['index.html'];
  for (const name of pages) {
    files[name] = await read(name);
    const links = [...files[name].toString().matchAll(/\shref="([\w-]+\.html)"/g)].map((m) => m[1]);
    pages.push(...links.filter((link, i) => !pages.includes(link) && links.indexOf(link) === i));
  }

  const failed = await drawDiagrams(files);
  // readers tell the type of the file by its first entry, so that one isn't compressed
  const data = zip(Object.entries(files).map(([name, data]) => ({ name, data, stored: name === 'mimetype' })));
  fs.writeFileSync(from(target), data);

  console.log(`${from(target)}: ${names.length} files, ${Math.round(data.length / 1024)} KB`);
  failed.forEach((what) => console.log(`not drawn: ${what}`));
} catch (err) {
  console.error(err.message);
  process.exitCode = 1;
}
