// Compares built trees as if their vendored third-party files were not there.
//
// The expected output is there to assert what the theme makes of a site. A
// vendored file is not made by the theme: it is published as it came, and its
// bytes are pinned already, by the SBOM - in `hashes` for a component vendored
// as one file, in `relearn:treehash` for one vendored as a directory or under
// several paths. Both are taken over the same files this looks past, and
// `npm test` fails on a stale SBOM before it gets to the expected output.
// Compared here as well, every update of a component would break the expected
// output of every case, though nothing the theme does has changed - and the
// update could no longer be told apart from a regression without reading the
// diff by hand.
//
// So both sides of a comparison are masked, each by its own vendored files,
// while what is stored stays the build as it was, to be diffed against any
// other. A vendored file keeps its place in the tree, so one that stops being
// published still fails, but its bytes count as equal to any other. Hugo
// derives two things from those bytes that end up elsewhere: the hash asset
// busting puts into the file's name, and the digest of an `integrity`
// attribute. Both read `vendored`, in the file's name and, at the content
// layer, wherever another file names them.

import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import { loadDeclaration, reconcile } from '../tools/sbom/declaration.js';

const PLACEHOLDER = 'vendored';

/** The extensions another file can name a vendored one in. */
const TEXT = new Set(['.html', '.xml', '.json', '.css', '.js', '.txt', '.md', '.svg']);

/** The digests `integrity` attributes are written with. */
const INTEGRITY = ['sha256', 'sha384', 'sha512'];

/** Anything that could be one of those digests, or the hash of asset busting. */
const DIGEST = /\b[0-9a-f]{64}\b|\bsha(?:256|384|512)-[A-Za-z0-9+/]+={0,2}/g;

/** The hash of asset busting in a published file's name: its SHA-256. */
const BUSTED = /\.[0-9a-f]{64}(?=\.[^./]+$)/;

/**
 * Where the theme's vendored files are published, relative to a site's root.
 *
 * A file below a site's `assets/` is published at the same path without it;
 * the docs and the exampleSite vendor some of their own.
 */
export function vendoredOutputs(themeDir) {
  const { byComponent } = reconcile(themeDir, loadDeclaration(themeDir));
  return new Set([...byComponent.values()].flat().map((file) => file.replace(/^(?:[^/]+\/)?assets\//, '')));
}

/**
 * Whether a published file is a vendored one.
 *
 * A file built into a subdirectory - a second site of a sequence - is matched
 * by its trailing path, and the hash of asset busting is taken out of its name
 * first.
 */
function isVendored(rel, vendored) {
  const segments = rel.replace(BUSTED, '').split('/');
  for (let i = 0; i < segments.length; i++) {
    if (vendored.has(segments.slice(i).join('/'))) {
      return true;
    }
  }
  return false;
}

/** A published file's path as compared: a vendored file's hash reads `vendored`. */
export function maskedName(rel, vendored) {
  return isVendored(rel, vendored) ? rel.replace(BUSTED, `.${PLACEHOLDER}`) : rel;
}

/** Every file below `root`, as relative paths with forward slashes. */
function walk(root) {
  return fs
    .readdirSync(root, { withFileTypes: true, recursive: true })
    .filter((entry) => entry.isFile())
    .map((entry) => path.relative(root, path.join(entry.parentPath, entry.name)).split(path.sep).join('/'));
}

const md5 = (data) => crypto.createHash('md5').update(data).digest('hex');

/**
 * Map of masked path -> digest of the masked content, for the tree at `root`.
 *
 * A vendored file's content is the same for all of them. Another file is
 * digested as it lies unless it names a vendored file of this tree by one of
 * the digests of its bytes, which then read `vendored`.
 */
export function maskedFingerprint(root, vendored) {
  const files = walk(root);
  const map = new Map();
  const tokens = new Map();

  for (const rel of files.filter((f) => isVendored(f, vendored))) {
    const bytes = fs.readFileSync(path.join(root, ...rel.split('/')));
    tokens.set(crypto.createHash('sha256').update(bytes).digest('hex'), PLACEHOLDER);
    for (const algorithm of INTEGRITY) {
      tokens.set(`${algorithm}-${crypto.createHash(algorithm).update(bytes).digest('base64')}`, `${algorithm}-${PLACEHOLDER}`);
    }
    map.set(maskedName(rel, vendored), PLACEHOLDER);
  }

  for (const rel of files.filter((f) => !isVendored(f, vendored))) {
    const bytes = fs.readFileSync(path.join(root, ...rel.split('/')));
    let digest = null;
    if (tokens.size && TEXT.has(path.extname(rel).toLowerCase())) {
      const text = bytes.toString('utf8');
      const masked = text.replace(DIGEST, (t) => tokens.get(t) ?? t);
      if (masked !== text) {
        digest = md5(masked);
      }
    }
    map.set(rel, digest ?? md5(bytes));
  }
  return map;
}
