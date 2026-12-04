// The `google-fonts` source: the unicode-range subsets the Google Fonts CSS API
// serves for a family.
//
// The family is the component's `name`. Each vendored file names its subset
// as the segment before `.woff2` - `GreatVibes.latin-ext.woff2` - and takes
// the file the stylesheet lists under the comment of that name.
//
// The API picks the format by the browser asking, so the request carries a
// current browser's User-Agent; anything older is served TTF without subsets.

import { Refusal } from '../sbom/declaration.js';
import { tablesOf, fontRevision } from '../fontversion/read.js';

const BROWSER = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Safari/537.36';

/** The subset a vendored file is cut to, or null if it is not one. */
export function subsetOf(file) {
  return /^[^.]+\.([a-z0-9-]+)\.woff2$/.exec(file.split('/').pop())?.[1] ?? null;
}

/** The URL of every subset of a family, by subset name. */
async function subsets(family) {
  const url = `https://fonts.googleapis.com/css2?family=${encodeURIComponent(family).replace(/%20/g, '+')}`;
  const response = await fetch(url, { headers: { 'user-agent': BROWSER } });
  if (!response.ok) {
    throw new Refusal(`${url} answered ${response.status}`);
  }
  const css = await response.text();
  const out = new Map();
  for (const [, name, src] of css.matchAll(/\/\*\s*([a-z0-9-]+)\s*\*\/\s*@font-face\s*\{[^}]*?src:\s*url\(([^)]+)\)\s*format\('woff2'\)/g)) {
    out.set(name, src);
  }
  if (!out.size) {
    throw new Refusal(`${url} lists no woff2 subsets`);
  }
  return out;
}

async function download(url) {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Refusal(`${url} answered ${response.status}`);
  }
  return Buffer.from(await response.arrayBuffer());
}

/** The version of the font Google Fonts serves, as `head` declares it. */
export async function servedVersion(family) {
  const [url] = (await subsets(family)).values();
  return fontRevision(tablesOf(await download(url)).head);
}

/**
 * The served file for each vendored one, as a Map from theme path to contents,
 * and the vendored files nothing was served for.
 */
export async function servedFiles(family, files) {
  const urls = await subsets(family);
  const out = new Map();
  const missing = [];
  for (const file of files) {
    const url = urls.get(subsetOf(file));
    if (url) {
      out.set(file, await download(url));
    } else {
      missing.push(file);
    }
  }
  return { files: out, missing };
}
