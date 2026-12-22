// Duplicate element IDs the theme generates.
//
// The theme names the interactive parts it writes - tabs, boxes, enlarged
// images and graphs - with an ID starting in `R-`, and a script or an
// ARIA reference finds the part by it. Two parts sharing one ID in the same
// document make the second unreachable: its tab switches the first, its label
// names the first. A print page puts the content of a whole chapter into one
// document, so an ID has to be unique beyond the page that made it.
//
// Only these IDs are checked. The ones an author writes, like the anchors of
// headings, are the author's business, and a print page legitimately repeats
// a heading of one page in the next.

import fs from 'fs';
import fsp from 'fs/promises';
import path from 'path';

const ID = /\bid="(R-[^"]*)"/g;

// This is the first step to read a build's output. On Windows a virus scanner
// checks each new file when it is first read, which takes far longer than the
// check itself; reading several files at once lets those scans overlap. More
// readers than this bring nothing once the scanner is the limit.
const READERS = 8;

/**
 * Every generated ID that occurs more than once in an HTML file below `root`,
 * as `<file>: <id> (<count>x)`, sorted.
 */
export async function duplicateIds(root) {
  const found = [];
  const files = fs
    .readdirSync(root, { withFileTypes: true, recursive: true })
    .filter((entry) => entry.isFile() && entry.name.endsWith('.html'))
    .map((entry) => path.join(entry.parentPath, entry.name));
  let next = 0;
  const reader = async () => {
    while (next < files.length) {
      const file = files[next++];
      const counts = new Map();
      for (const [, id] of (await fsp.readFile(file, 'utf8')).matchAll(ID)) {
        counts.set(id, (counts.get(id) || 0) + 1);
      }
      const rel = path.relative(root, file).split(path.sep).join('/');
      for (const [id, count] of counts) {
        if (count > 1) {
          found.push(`${rel}: ${id} (${count}x)`);
        }
      }
    }
  };
  await Promise.all(Array.from({ length: READERS }, reader));
  return found.sort();
}
