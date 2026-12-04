#!/usr/bin/env node
//
// Reads the version a vendored font declares about itself.
//
//   npm run fontversion                  every font in the theme's assets
//   npm run fontversion -- <file>...     named files instead
//
// The dependency declaration wants a `version` for every component, and a font
// arrives without one: there is no manifest beside it, the file name carries
// nothing, and the distributor's own numbering describes their packaging
// rather than the font - Google Fonts serves Roboto Flex from a `v30` path
// while the font inside says 3.200. The number is in the file, in `head` and
// in the `name` table, and both survive subsetting and conversion. So this
// reads it out rather than leaving the component declared without one.
//
// Both fields are printed, because neither is reliably the answer: Roboto Flex
// agrees with itself, while Font Awesome's `head` reads 899.012 and only its
// name string mentions the 7.3.1 everyone calls it.
//
// The tables are read by `read.js`, without a font library.

import fs from 'fs';
import path from 'path';
import { resolveThemeDir } from '../../runner/paths.js';
import { Unreadable, tablesOf, fontRevision, nameVersion } from './read.js';

/** Where a theme keeps fonts, searched when no file is named. */
const FONT_ROOT = path.posix.join('assets', 'fonts');

const EXTENSIONS = ['.woff2', '.ttf', '.otf'];

/** Every font below a directory, as paths relative to the theme. */
function fontsUnder(themeDir, dir) {
  const full = path.join(themeDir, dir);
  if (!fs.existsSync(full)) {
    return [];
  }
  const out = [];
  for (const entry of fs.readdirSync(full, { withFileTypes: true })) {
    const child = path.posix.join(dir, entry.name);
    if (entry.isDirectory()) {
      out.push(...fontsUnder(themeDir, child));
    } else if (EXTENSIONS.includes(path.extname(entry.name).toLowerCase())) {
      out.push(child);
    }
  }
  return out.sort();
}

const named = process.argv.slice(2).filter((a) => !a.startsWith('--'));
const themeDir = resolveThemeDir();
const files = named.length ? named : fontsUnder(themeDir, FONT_ROOT);

if (!files.length) {
  console.error(`no fonts found under ${FONT_ROOT}`);
  process.exitCode = 1;
}

/** Slashes whichever way the platform handed them over. */
const posix = (p) => p.split(path.sep).join('/');

// Grouped by directory, because that is the unit a component declares. The
// question this answers is "what single version does this component get", and
// it only has an answer while every file under the directory agrees.
const byDirectory = new Map();
let failed = false;

for (const file of files) {
  const where = named.length ? file : path.join(themeDir, file);
  const shown = posix(file);
  let reading;

  try {
    const at = tablesOf(fs.readFileSync(where));
    reading = { shown, head: fontRevision(at.head), name: nameVersion(at.name) };
  } catch (err) {
    if (!(err instanceof Unreadable)) {
      throw err;
    }
    reading = { shown, error: err.message };
    failed = true;
  }

  const dir = path.posix.dirname(shown);
  byDirectory.set(dir, [...(byDirectory.get(dir) || []), reading]);
}

// Both fields, never one presented as the answer. `head.fontRevision` is a
// fixed-point number a foundry may use however it likes - Font Awesome's reads
// 899.012 while the version it means, and the one the declaration carries, is
// the 7.3.1 inside its name string. Deciding between them is a person's job;
// this only puts them side by side.
for (const [dir, readings] of byDirectory) {
  const distinct = new Set(readings.map((r) => `${r.error ?? ''}\u0000${r.head ?? ''}\u0000${r.name ?? ''}`));
  const [first] = readings;

  if (distinct.size === 1 && !first.error) {
    console.log(`${dir}  (${readings.length} file(s), agreeing)`);
    console.log(`  head  ${first.head ?? '<none>'}`);
    console.log(`  name  ${first.name ?? '<none>'}`);
  } else {
    console.log(`${dir}  no single version`);
    for (const r of readings) {
      console.log(`  ${r.shown}`);
      console.log(`    ${r.error ?? `head ${r.head ?? '<none>'} | name ${r.name ?? '<none>'}`}`);
    }
    failed = true;
  }
  console.log('');
}

if (failed) {
  process.exitCode = 1;
}
