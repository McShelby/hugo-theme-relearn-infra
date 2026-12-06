// The recipes behind `follows`: where a component that embeds its own copy of
// a library pins the version, so the vendored part of that library can match.
//
// Keyed by the name of the followed component in the declaration. Each recipe
// is given the npm package of the following component and answers with the
// range of versions it may take, as the followed component writes it.

import { Refusal } from '../sbom/declaration.js';

/**
 * The tag of Hugo's latest release.
 *
 * Asked of the release page rather than the API: its redirect names the tag,
 * and it needs no token. The latest release because the suite and the
 * published documentation are built with it.
 */
async function latestHugo() {
  const response = await fetch('https://github.com/gohugoio/hugo/releases/latest', { redirect: 'manual' });
  const tag = /\/releases\/tag\/([^/]+)$/.exec(response.headers.get('location') || '')?.[1];
  if (!tag) {
    throw new Refusal(`could not tell Hugo's latest release from GitHub (answered ${response.status})`);
  }
  return decodeURIComponent(tag);
}

export const FOLLOWS = {
  // Hugo bundles the JavaScript it runs for `transform.ToMath` from the
  // package manifest below, and pins every package in it exactly.
  async Hugo(pkg) {
    const tag = await latestHugo();
    const url = `https://raw.githubusercontent.com/gohugoio/hugo/${tag}/internal/warpc/js/package.json`;
    const response = await fetch(url);
    if (!response.ok) {
      throw new Refusal(`${url} answered ${response.status}`);
    }
    const manifest = await response.json();
    const pinned = { ...manifest.dependencies, ...manifest.devDependencies }[pkg];
    if (!pinned) {
      throw new Refusal(`Hugo ${tag} embeds no ${pkg}`);
    }
    if (!/^\d+\.\d+\.\d+$/.test(pinned)) {
      throw new Refusal(`Hugo ${tag} asks for ${pkg} ${pinned}, which is not one version`);
    }
    return pinned;
  },
};
