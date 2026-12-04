// Asks GitHub which releases a `pkg:github` component has, and finds the page
// that tells what a release of any component changed.
//
// That is the release page on GitHub where the project tags its releases, and
// the version's page on npm where it does not or cannot be asked. Projects
// name their tags differently - `v12.4.1`, `mermaid@12.4.1`, `5.36.0` - so the
// usual spellings are tried in turn, each by asking for that one tag rather
// than by listing them all: a monorepo like Mermaid carries thousands.
//
// `/releases/tag/<tag>` is used for a tag without a release too. GitHub shows
// the tag there, so one URL scheme covers both.
//
// The GitHub API allows sixty requests an hour without a token, fewer than the
// links of one check need. Without `GH_TOKEN` or `GITHUB_TOKEN`, every link of
// an npm component goes to npm rather than failing halfway through; the few
// requests listing the releases of a `pkg:github` component are made anyway.

import { Refusal } from '../sbom/declaration.js';

const API = 'https://api.github.com';

const token = () => process.env.GH_TOKEN || process.env.GITHUB_TOKEN;

function headers() {
  return token() ? { accept: 'application/vnd.github+json', authorization: `Bearer ${token()}` } : { accept: 'application/vnd.github+json' };
}

async function api(url) {
  const response = await fetch(`${API}${url}`, { headers: headers() });
  if (!response.ok) {
    throw new Refusal(`GitHub answered ${response.status} for ${url}`);
  }
  return response.json();
}

export function githubRepo(vcs) {
  return /^https:\/\/github\.com\/([^/]+\/[^/]+?)(?:\.git)?\/?$/.exec(vcs || '')?.[1] ?? null;
}

function tagExists(repo, tag) {
  const ref = tag.split('/').map(encodeURIComponent).join('/');
  return fetch(`${API}/repos/${repo}/git/ref/tags/${ref}`, { headers: headers() }).then((response) => {
    if (response.ok) {
      return true;
    }
    if (response.status === 404) {
      return false;
    }
    throw new Refusal(`GitHub answered ${response.status} for tag ${tag} of ${repo}`);
  });
}

/** The release page of one tag. */
export function tagLink(repo, tag) {
  return `https://github.com/${repo}/releases/tag/${encodeURIComponent(tag)}`;
}

/**
 * Every stable release of a repository, as `{ version, tag }`, the version
 * being the tag without a leading `v`. A repository that tags without
 * publishing releases is read by its tags instead.
 */
export async function githubReleases(repo) {
  const releases = await api(`/repos/${repo}/releases?per_page=100`);
  const tags = releases.length ? releases.filter((r) => !r.draft && !r.prerelease).map((r) => r.tag_name) : (await api(`/repos/${repo}/tags?per_page=100`)).map((t) => t.name);
  return tags.map((tag) => ({ version: tag.replace(/^v/, ''), tag }));
}

/** The URL describing release `version` of npm package `pkg`. */
export async function releaseLink(vcs, pkg, version) {
  const repo = githubRepo(vcs);
  if (repo && token()) {
    const base = pkg.split('/').pop();
    for (const tag of new Set([`${pkg}@${version}`, `${base}@${version}`, `v${version}`, version])) {
      if (await tagExists(repo, tag)) {
        return tagLink(repo, tag);
      }
    }
  }
  return `https://www.npmjs.com/package/${pkg}/v/${version}`;
}
