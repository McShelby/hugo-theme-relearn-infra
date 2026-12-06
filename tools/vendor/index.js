#!/usr/bin/env node
//
// Checks the theme's vendored components for updates, and vendors them.
//
//   npm run vendor                         every component with a purl, and its state
//   npm run vendor -- --outdated           the updates to propose, as JSON
//   npm run vendor -- <name>               vendor the update of the component's group
//   npm run vendor -- <name> <version>     vendor one component at a named release
//
// Everything it does is read from the declaration in the theme: the `purl`
// says where releases are listed, and the keys documented at the top of that
// file - `scope`, `range`, `follows`, `source`, `postprocess` - say the rest.
//
// Vendoring refreshes the files a component already has and writes the new
// `version` and `purl` into the declaration, the one moment the version is
// known. Which files a component ships stays a choice made by hand: a file new
// upstream is not picked up, and an update to a release that no longer holds
// one is announced to be vendored by hand. The SBOM is left to
// `npm run sbom:update`.
//
// The `--outdated` output drives the `vendor-update` workflow in the theme
// repository: one issue per entry, as the release notes are generated from
// issues, and a pull request closing it for every entry that can be vendored.

import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import { spawnSync } from 'child_process';
import semver from 'semver';
import { resolveThemeDir, infraRoot } from '../../runner/paths.js';
import { loadDeclaration, reconcile, Refusal, DECLARATION } from '../sbom/declaration.js';
import { npmReleases, packageFiles } from './npm.js';
import { githubRepo, githubReleases, releaseLink, changesLink } from './github.js';
import { FOLLOWS } from './follows.js';
import { subsetOf, servedVersion, servedFiles } from './googlefonts.js';
import { tablesOf, fontRevision } from '../fontversion/read.js';

const themeDir = resolveThemeDir();
const SCRIPTS = JSON.parse(fs.readFileSync(path.join(infraRoot, 'package.json'), 'utf8')).scripts;
const SOURCES = ['google-fonts'];

/** The parts of a purl this tool reads releases from, or null. */
function parsePurl(purl) {
  const match = /^pkg:(npm|github)\/(.+)@([^@]+)$/.exec(purl || '');
  return match ? { type: match[1], name: decodeURIComponent(match[2]) } : null;
}

const withVersion = (purl, version) => purl.replace(/@[^@]+$/, `@${version}`);

/** A version as semver sees it; fonts number themselves `1.103`. */
const coerced = (version) => semver.coerce(version)?.version ?? '0.0.0';
const byVersion = (a, b) => semver.compare(coerced(a.version), coerced(b.version));

/**
 * Why a component cannot be vendored by this tool, or null.
 *
 * `lasting` tells a refusal that holds for as long as the declaration does
 * from one that goes away on its own. Only a lasting one is written into the
 * issue, whose text is never rewritten.
 */
function refusalFor(c, purl, files) {
  if (c.source !== undefined && !SOURCES.includes(c.source)) {
    throw new Refusal(`${DECLARATION}: "${c.name}" has source "${c.source}", expected one of ${SOURCES.join(', ')}`);
  }
  if (c.postprocess !== undefined && !SCRIPTS[c.postprocess]) {
    throw new Refusal(`${DECLARATION}: "${c.name}" has postprocess "${c.postprocess}", which is no npm script of the infra repository`);
  }
  if (c.patched && !c.postprocess) {
    return { text: 'carries patches', lasting: true };
  }
  if (c.source === 'google-fonts') {
    const others = files.filter((f) => !subsetOf(f));
    if (others.length) {
      return { text: `holds files Google Fonts does not serve: ${others.map((f) => `\`${f.split('/').pop()}\``).join(', ')}`, lasting: true };
    }
  } else if (purl.type !== 'npm') {
    return { text: 'has no files in its releases', lasting: true };
  }
  return null;
}

/** A component's releases, its current one and the one to update to. */
async function assess(c, byComponent) {
  const purl = parsePurl(c.purl);
  const releases = (purl.type === 'npm' ? await npmReleases(purl.name) : await githubReleases(purl.name)).sort(byVersion);
  const newest = releases.at(-1);

  let target;
  let held = null;
  if (c.follows !== undefined) {
    if (!FOLLOWS[c.follows] || purl.type !== 'npm') {
      throw new Refusal(`${DECLARATION}: "${c.name}" follows "${c.follows}", for which no recipe reads an npm version`);
    }
    const range = await FOLLOWS[c.follows](purl.name);
    target = releases.filter((r) => semver.satisfies(coerced(r.version), range)).at(-1);
    if (!target) {
      throw new Refusal(`${c.follows} pins ${purl.name} ${range}, which the registry does not list`);
    }
    held = `held by ${c.follows} at ${range}`;
  } else if (c.range !== undefined) {
    target = releases.filter((r) => semver.satisfies(coerced(r.version), c.range)).at(-1);
    held = `held by theme at ${c.range}`;
  } else {
    target = newest;
  }

  const outdated = Boolean(target) && byVersion(target, { version: c.version }) > 0;
  let refusal = outdated ? refusalFor(c, purl, byComponent.get(c.name) || []) : null;
  if (outdated && !refusal && purl.type === 'npm' && c.source === undefined) {
    refusal = await layoutRefusal(c, purl, target, byComponent.get(c.name) || []);
  }
  if (outdated && !refusal && c.source === 'google-fonts') {
    const served = await servedVersion(c.name);
    if (served !== target.version) {
      refusal = { text: `is served by Google Fonts at ${served}, not yet at ${target.version}`, lasting: false };
    }
  }
  return { c, purl, releases, newest, target, held, outdated, refusal };
}

/**
 * Why a release cannot refresh the vendored files of a component, or null:
 * the release moved or dropped one of them. That holds until the files are
 * vendored by hand, so it is written into the issue.
 */
async function layoutRefusal(c, purl, target, files) {
  const available = await packageFiles(purl.name, target.version);
  const problems = files.map((file) => sourceIn(c, file, available).problem).filter(Boolean);
  return problems.length ? { text: `has files moved or dropped by ${target.version}: ${problems.join(', ')}`, lasting: true } : null;
}

/** Components joined by `requires` or `extends`, as a lookup of each to its group's first. */
function grouping(components) {
  const parent = new Map(components.map((c) => [c.name, c.name]));
  const find = (n) => (parent.get(n) === n ? n : find(parent.get(n)));
  const join = (a, b) => parent.has(a) && parent.has(b) && parent.set(find(a), find(b));
  for (const c of components) {
    for (const r of c.requires || []) {
      join(c.name, r);
    }
    if (c.extends) {
      join(c.name, c.extends);
    }
  }
  return find;
}

/**
 * The page telling what each release after the current one up to the target
 * changed, each measured against the one before it.
 */
async function links({ c, purl, releases, target }) {
  const out = [];
  let previous = releases.find((r) => r.version === c.version) ?? { version: c.version, tag: null };
  for (const r of releases.filter((r) => byVersion(r, { version: c.version }) > 0 && byVersion(r, target) <= 0)) {
    const url = purl.type === 'npm' ? await releaseLink(c.vcs, purl.name, r.version, previous.version) : await changesLink(githubRepo(c.vcs) ?? purl.name, r.tag, previous.tag);
    out.push(`- [${c.name} ${r.version}](${url})`);
    previous = r;
  }
  return out;
}

/**
 * The update a group would get, as the workflow announces it.
 *
 * Named after its root, the member no other member requires or extends. The
 * title is written the way this repository titles its issues, the commit
 * message as a conventional commit with the same words; the workflow appends
 * the issue number to it. `prefix` finds an open issue announcing an older
 * release of the same thing, which is renamed rather than joined by a second.
 *
 * `links` holds one line per release since the vendored one, each release
 * page once. The workflow appends the lines an open issue does not hold yet,
 * so its body grows with every release and is never rewritten.
 *
 * The branch carries the version, so a pull request superseded by a newer
 * release keeps its own; `branchPrefix` finds those. A group of several
 * carries a digest of its members' versions instead.
 */
async function describe(members) {
  const names = new Set(members.map((m) => m.c.name));
  const nested = new Set(members.flatMap((m) => [...(m.c.requires || []), m.c.extends].filter((n) => names.has(n))));
  const root = members.find((m) => !nested.has(m.c.name)) ?? members[0];
  const { scope, name } = root.c;
  if (!scope) {
    throw new Refusal(`${DECLARATION}: "${name}" has no scope to announce its update under`);
  }

  const summary = `update ${name} to ${root.target.version}`;
  const lasting = [...new Set(members.filter((m) => m.refusal?.lasting).map((m) => `${m.c.name} ${m.refusal.text}`))];
  const seen = new Map();
  for (const m of members) {
    for (const line of await links(m)) {
      const url = line.slice(line.indexOf(']('));
      if (!seen.has(url)) {
        seen.set(url, line);
      }
    }
  }
  const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  const stamp =
    members.length === 1
      ? root.target.version
      : crypto
          .createHash('sha1')
          .update(members.map((m) => `${m.c.name}@${m.target.version}`).join(','))
          .digest('hex')
          .slice(0, 8);

  return {
    key: name,
    vendor: members.every((m) => !m.refusal),
    title: `${scope}: ${summary}`,
    prefix: `${scope}: update ${name} to `,
    message: `chore(${scope}): ${summary}`,
    intro: lasting.length ? `Released since the vendored version. To be vendored by hand, as ${lasting.join(' and ')}:` : 'Released since the vendored version:',
    links: [...seen.values()],
    branch: `vendor/${slug}@${stamp}`,
    branchPrefix: `vendor/${slug}@`,
  };
}

/** Every checked component assessed, and the outdated ones by group. */
async function survey() {
  const declaration = loadDeclaration(themeDir);
  const { byComponent } = reconcile(themeDir, declaration);
  const listed = declaration.components.filter((c) => c.usage === 'theme' || c.usage === 'docs');
  const assessed = [];
  for (const c of listed) {
    assessed.push(parsePurl(c.purl) ? await assess(c, byComponent) : { c, unchecked: true });
  }
  const groupOf = grouping(declaration.components);
  const groups = new Map();
  for (const a of assessed.filter((a) => a.outdated)) {
    const g = groupOf(a.c.name);
    groups.set(g, [...(groups.get(g) || []), a]);
  }
  return { declaration, byComponent, assessed, groups, groupOf };
}

async function check(asJson) {
  const { assessed, groups } = await survey();
  if (asJson) {
    const out = [];
    for (const members of groups.values()) {
      out.push(await describe(members));
    }
    console.log(JSON.stringify(out));
    return;
  }

  const rows = assessed.map((a) => {
    if (a.unchecked) {
      return [a.c.name, a.c.version || '-', '-', 'skipped (no purl)'];
    }
    let status = a.outdated ? `update to ${a.target.version}` : 'current';
    if (a.refusal) {
      status += ` (${a.refusal.text})`;
    }
    if (a.held && a.newest !== a.target) {
      status += ` (${a.held})`;
    }
    return [a.c.name, a.c.version, a.newest?.version ?? '-', status];
  });
  const widths = [0, 1, 2].map((i) => Math.max(...rows.map((r) => r[i].length)));
  for (const r of rows) {
    console.log(`${r[0].padEnd(widths[0])}  ${r[1].padEnd(widths[1])}  ${r[2].padEnd(widths[2])}  ${r[3]}`);
  }
}

/**
 * The file of a release a vendored file is refreshed from.
 *
 * Its path below the component's claim - or its name, where the claim is the
 * file itself - names it: the file of the release at that path, else the one
 * file whose path ends that way. Several such files are refused rather than
 * guessed between.
 */
function sourceIn(c, file, available) {
  const claim = (c.paths || []).filter((p) => file === p || file.startsWith(`${p}/`)).sort((a, b) => b.length - a.length)[0];
  const rel = file === claim ? file.split('/').pop() : file.slice(claim.length + 1);
  if (available.has(rel)) {
    return { source: rel };
  }
  const hits = [...available.keys()].filter((k) => k.endsWith(`/${rel}`));
  return hits.length === 1 ? { source: hits[0] } : { problem: hits.length ? `${rel} is ambiguous: ${hits.join(', ')}` : `${rel} is not in the release` };
}

/**
 * Git's own test for text, as `* text=auto` in the theme applies it: no NUL in
 * the first 8000 bytes. Text is written with LF, which the theme's checkout
 * holds and a commit sent through the API would otherwise not get.
 */
function normalized(content) {
  if (content.subarray(0, 8000).includes(0)) {
    return content;
  }
  return Buffer.from(content.toString('utf8').replace(/\r\n/g, '\n'), 'utf8');
}

/** The declaration's text with one component's version and purl replaced. */
function redeclare(text, c, version, purl) {
  const blocks = text.split(/(?=^\[\[)/m);
  const name = c.name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const at = blocks.findIndex((b) => b.startsWith('[[components]]') && new RegExp(`^\\s*name = '${name}'$`, 'm').test(b));
  blocks[at] = blocks[at].replace(/^(\s*version = ')[^']*(')$/m, `$1${version}$2`).replace(/^(\s*purl = ')[^']*(')$/m, `$1${purl}$2`);
  return blocks.join('');
}

async function vendor(name, requested) {
  const { declaration, byComponent, assessed, groups, groupOf } = await survey();
  const named = assessed.find((a) => a.c.name === name);
  if (!named || named.unchecked) {
    throw new Refusal(`"${name}" is no component with a purl in ${DECLARATION}`);
  }

  let members;
  if (requested) {
    const target = named.releases.find((r) => r.version === requested);
    if (!target) {
      throw new Refusal(`${name} has no release ${requested}`);
    }
    members = [{ ...named, target, refusal: refusalFor(named.c, named.purl, byComponent.get(name) || []) }];
  } else {
    members = groups.get(groupOf(name)) || [];
  }
  if (!members.length) {
    console.log(`current  ${name} ${named.c.version}`);
    return;
  }

  const writes = new Map();
  let text = fs.readFileSync(path.join(themeDir, DECLARATION), 'utf8');
  for (const m of members) {
    if (m.refusal) {
      throw new Refusal(`${m.c.name} ${m.refusal.text} - vendor it by hand`);
    }
    const files = byComponent.get(m.c.name) || [];
    const problems = [];
    if (m.c.source === 'google-fonts') {
      // Checked file by file, because a version named by hand never passed
      // the check `assess` makes of what Google Fonts serves.
      const served = await servedFiles(m.c.name, files);
      problems.push(...served.missing.map((f) => `${f} is not served`));
      for (const [file, content] of served.files) {
        const version = fontRevision(tablesOf(content).head);
        if (version !== m.target.version) {
          problems.push(`${file} is served at ${version}`);
        }
        writes.set(file, content);
      }
    } else {
      const available = await packageFiles(m.purl.name, m.target.version);
      for (const file of files) {
        const { source, problem } = sourceIn(m.c, file, available);
        if (problem) {
          problems.push(problem);
        } else {
          writes.set(file, normalized(available.get(source)));
        }
      }
    }
    if (problems.length) {
      throw new Refusal(`${m.c.name} ${m.target.version}: nothing written, as\n  ${problems.join('\n  ')}\nThe release moved or dropped files; vendor it by hand.`);
    }
    text = redeclare(text, m.c, m.target.version, withVersion(m.c.purl, m.purl.type === 'github' ? m.target.tag : m.target.version));
    console.log(`vendored ${m.c.name} ${m.c.version} -> ${m.target.version}`);
  }

  for (const [file, content] of writes) {
    fs.writeFileSync(path.join(themeDir, file), content);
  }
  fs.writeFileSync(path.join(themeDir, DECLARATION), text, 'utf8');

  for (const script of new Set(members.map((m) => m.c.postprocess).filter(Boolean))) {
    const run = spawnSync(`npm run --silent ${script}`, { cwd: infraRoot, stdio: 'inherit', shell: true, env: { ...process.env, RELEARN_THEME_DIR: themeDir } });
    if (run.status !== 0) {
      throw new Refusal(`postprocess ${script} failed; the vendored files are written but not processed`);
    }
  }
  console.log('Now run `npm run sbom:update`.');
}

const args = process.argv.slice(2);
const [name, version] = args.filter((a) => !a.startsWith('--'));

try {
  if (name) {
    await vendor(name, version);
  } else {
    await check(args.includes('--outdated'));
  }
} catch (e) {
  if (!(e instanceof Refusal)) {
    throw e;
  }
  console.error(`FAIL     ${e.message}`);
  process.exitCode = 1;
}
