// Talks to the npm registry: which releases a package has, and what files a
// given one holds.
//
// No npm client and no tar library. The registry answers plain JSON over HTTPS,
// which Node fetches on its own, and a package tarball is a gzipped ustar
// archive that Node gunzips on its own and whose headers take a few lines to
// read. Running `npm pack` instead would make the result depend on the npm
// configuration of whoever runs it - a registry mirror, a cache - and the
// vendored files must not.

import crypto from 'crypto';
import zlib from 'zlib';
import semver from 'semver';
import { Refusal } from '../sbom/declaration.js';

const REGISTRY = 'https://registry.npmjs.org';

/**
 * The registry's abbreviated document of a package: its dist-tags, and every
 * version with where its tarball is and what it must hash to. One request
 * answers both questions this module asks, and the full document - every
 * README of every version - is many times its size.
 */
const packuments = new Map();
function packument(pkg) {
  if (!packuments.has(pkg)) {
    // The slash of a scoped name is encoded, as the registry documents it; a
    // literal one is read as a path below the package.
    const url = `${REGISTRY}/${pkg.replace('/', '%2f')}`;
    packuments.set(
      pkg,
      fetch(url, { headers: { accept: 'application/vnd.npm.install-v1+json' } }).then((response) => {
        if (!response.ok) {
          throw new Refusal(`${url} answered ${response.status}`);
        }
        return response.json();
      })
    );
  }
  return packuments.get(pkg);
}

/**
 * Every stable release, as `{ version }`. A pre-release is left out: it is
 * never vendored, and its notes are repeated by the release that follows it.
 */
export async function npmReleases(pkg) {
  return Object.keys((await packument(pkg)).versions)
    .filter((version) => semver.valid(version) && !semver.prerelease(version))
    .map((version) => ({ version }));
}

/**
 * The files of one release, as a Map from package-relative path to contents.
 *
 * The tarball is checked against the integrity the registry publishes for it
 * before anything is read out of it. That catches a corrupted download, which
 * is the realistic failure; it proves nothing about a registry that is itself
 * compromised, which no check here could.
 */
export async function packageFiles(pkg, version) {
  const release = (await packument(pkg)).versions[version];
  if (!release) {
    throw new Refusal(`${pkg} has no release ${version}`);
  }
  const { dist } = release;
  const response = await fetch(dist.tarball);
  if (!response.ok) {
    throw new Refusal(`${dist.tarball} answered ${response.status}`);
  }
  const tarball = Buffer.from(await response.arrayBuffer());

  const [algorithm, expected] = (dist.integrity || '').split('-');
  if (algorithm !== 'sha512' || crypto.createHash('sha512').update(tarball).digest('base64') !== expected) {
    throw new Refusal(`${pkg}@${version}: the tarball does not match the integrity the registry publishes`);
  }

  return untar(zlib.gunzipSync(tarball));
}

function field(header, start, length) {
  const raw = header.subarray(start, start + length);
  const end = raw.indexOf(0);
  return raw.subarray(0, end < 0 ? length : end).toString('utf8');
}

/**
 * The regular files of a ustar archive.
 *
 * npm packs every file below one top directory - `package/` by convention, but
 * not always - so the first segment is dropped and paths come out relative to
 * the package root. A long path arrives either in the ustar prefix field or in
 * a preceding pax (`x`) or GNU (`L`) record; all three are honoured.
 */
function untar(archive) {
  const files = new Map();
  let longName = null;
  for (let pos = 0; pos + 512 <= archive.length;) {
    const header = archive.subarray(pos, pos + 512);
    if (header.every((b) => b === 0)) {
      break;
    }
    const size = parseInt(field(header, 124, 12).trim() || '0', 8);
    const type = String.fromCharCode(header[156] || 0x30);
    const body = archive.subarray(pos + 512, pos + 512 + size);
    pos += 512 + Math.ceil(size / 512) * 512;

    if (type === 'x') {
      const record = /(?:^|\n)\d+ path=([^\n]*)\n/.exec(body.toString('utf8'));
      longName = record ? record[1] : longName;
      continue;
    }
    if (type === 'L') {
      longName = body.toString('utf8').replace(/\0+$/, '');
      continue;
    }

    const prefix = field(header, 345, 155);
    const name = longName ?? (prefix ? `${prefix}/${field(header, 0, 100)}` : field(header, 0, 100));
    longName = null;
    if (type === '0') {
      files.set(name.split('/').slice(1).join('/'), Buffer.from(body));
    }
  }
  return files;
}
