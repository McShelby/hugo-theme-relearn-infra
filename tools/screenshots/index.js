#!/usr/bin/env node
//
// Makes the images of the theme's repository and docs: the hero image, the
// demo screenshot and thumbnail, the `featured.png` preview of every shortcode
// page, the screenshots and example images other pages show, and the pictures
// of the sites in the showcase. What to capture is declared in `shots.js`.
//
//   npm run screenshots                      serve the docs, then capture
//   npm run screenshots -- --base=http://…   capture against a running server;
//                                            a shot that changes the site's
//                                            configuration or data still gets
//                                            a server of its own
//   npm run screenshots -- --port=3132       serve on a different port, and
//                                            the ones after it for shots that
//                                            change the configuration or data
//   npm run screenshots -- --only=hero,shortcodes/tabs
//                                            capture the named shots only; a
//                                            shot of a docs page is named by
//                                            its path, like shortcodes/tabs
//   npm run screenshots -- --help            list the names of the shots and
//                                            the files each one writes
//
// Writes into the theme checkout, resolved the same way the tests resolve it,
// so this always targets the same theme the tests just verified.

import fs from 'fs';
import os from 'os';
import path from 'path';
import { fileURLToPath } from 'url';
import * as YAML from 'js-yaml';
import puppeteer from 'puppeteer';
import { serve } from '../../runner/hugo.js';
import { resolveThemeDir } from '../../runner/paths.js';
import { shots } from './shots.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const args = process.argv.slice(2);
const flag = (name, fallback) => {
  const hit = args.find((a) => a.startsWith(`--${name}=`));
  return hit ? hit.slice(name.length + 3) : fallback;
};

const themeDir = resolveThemeDir();
const docsDir = path.join(themeDir, 'docs');

// Never default to 1313 - that is the port a human's own dev server uses.
const port = Number(flag('port', 3132));
const explicitBase = flag('base', null);
const only = flag('only', null);

const all = shots(docsDir);
const names = [...new Set(all.map((s) => s.name))].sort();

// `--only` takes names, separated by commas. A name that matches no shot is a
// mistake worth stopping for, rather than a run that quietly captures less
// than was asked.
const wanted = only
  ? only
      .split(',')
      .map((n) => n.trim())
      .filter(Boolean)
  : null;
const unknown = wanted ? wanted.filter((n) => !names.includes(n)) : [];
const targets = wanted ? all.filter((s) => wanted.includes(s.name)) : all;

const phoneUA = 'Mozilla/5.0 (iPhone; CPU iPhone OS 13_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/13.0 Mobile/15E148 Safari/604.1';

// The scrollers of the theme by a short name; any other key of `scroll` is a
// selector of its own
const scrollers = {
  menu: '#R-content-wrapper',
  content: '#R-main',
  toc: '.topbar-button-toc .topbar-content-wrapper',
  more: '.topbar-button-more .topbar-content-wrapper',
};

const ZOOM = 1.5; // zoom of the tilted card

const external = (shot) => /^https?:/.test(shot.url);

async function prepare(page, base, shot) {
  const vp = shot.viewport;
  await page.setViewport({ width: vp.width, height: vp.height, deviceScaleFactor: vp.dpr ?? 1, isMobile: !!vp.mobile });
  if (vp.mobile) {
    await page.setUserAgent(phoneUA);
  }

  // a page of another site is taken as it comes; one of the docs names its
  // variant, as their default depends on the reader's color scheme and the date
  const url = new URL(shot.url, base ?? undefined);
  if (!external(shot)) {
    if (!shot.variant) {
      throw new Error('no variant given');
    }
    url.searchParams.set('variant', shot.variant);
  }
  await page.goto(url.href, { waitUntil: 'networkidle2', timeout: 30_000 });

  for (const effect of shot.effects ?? []) {
    const file = path.join(themeDir, 'assets', 'css', `effect-${effect}.css`);
    await page.addStyleTag({ content: fs.readFileSync(file, 'utf8') });
  }
  if (shot.style) {
    await page.addStyleTag({ content: shot.style });
  }
  await page.evaluate(() => document.fonts.ready);

  // open what is asked for with the theme's own functions, so the state is
  // the one a click would give, including its aria attributes
  for (const what of shot.open ?? []) {
    const problem = await page.evaluate((what) => {
      if (what == 'sidebar') {
        if (!document.documentElement.classList.contains('menu-s-width')) {
          return 'the sidebar only opens as a flyout in the small layout';
        }
        openNav();
        return document.body.classList.contains('sidebar-flyout') ? null : 'the sidebar did not open';
      }
      const button = document.querySelector(`.topbar-button-${what}`);
      if (!button) {
        return `no topbar button "${what}"`;
      }
      openTopbarButtonFlyout(button);
      return null;
    }, what);
    if (problem) {
      throw new Error(`can not open ${what}: ${problem}`);
    }
  }

  const section = shot.section;
  let el = null;
  if (section?.selector) {
    el = await page.$(section.selector);
    if (!el) {
      throw new Error(`element not found: ${section.selector}`);
    }
    await page.evaluate(
      (el, width) => {
        if (width) {
          el.style.width = `${width}px`;
        }
        el.scrollIntoView({ block: 'center' });
      },
      el,
      section.width
    );
  }

  for (const [key, top] of Object.entries(shot.scroll ?? {})) {
    const problem = await page.evaluate(
      (key, selector, top) => {
        if (key == 'window') {
          window.scrollTo(0, top);
          return null;
        }
        const scroller = document.querySelector(selector);
        if (!scroller) {
          return `scroller not found: ${selector}`;
        }
        scroller.scrollTop = top;
        return null;
      },
      key,
      scrollers[key] ?? key,
      top
    );
    if (problem) {
      throw new Error(problem);
    }
  }

  // frame the elements to point out, each with its label below it
  if (shot.marks) {
    const problem = await page.evaluate((marks) => {
      for (const { selector, label, align = 'center' } of marks) {
        const target = document.querySelector(selector);
        if (!target) {
          return `element to mark not found: ${selector}`;
        }
        const box = target.getBoundingClientRect();
        const frame = document.createElement('div');
        frame.style.cssText = `position:fixed;z-index:2147483647;pointer-events:none;box-sizing:border-box;left:${box.left - 3}px;top:${box.top - 3}px;width:${box.width + 6}px;height:${box.height + 6}px;border:3px solid #e8333a;border-radius:5px`;
        const tag = document.createElement('div');
        tag.textContent = label;
        tag.style.cssText = `position:fixed;z-index:2147483647;pointer-events:none;left:${{ start: box.left, center: box.left + box.width / 2, end: box.right }[align]}px;top:${box.bottom + 6}px;transform:translateX(${{ start: '0', center: '-50%', end: '-100%' }[align]});background:#e8333a;color:#fff;font:500 16px/1.4 system-ui,sans-serif;padding:4px 10px;border-radius:3px;white-space:nowrap`;
        document.body.append(frame, tag);
      }
      return null;
    }, shot.marks);
    if (problem) {
      throw new Error(problem);
    }
  }

  // end every transition the opening started, then let layout settle
  await page.evaluate(() => document.getAnimations().forEach((a) => a.finish()));
  await new Promise((res) => setTimeout(res, 150));

  if (el) {
    const box = await el.boundingBox();
    const clip = section.height ? { x: 0, y: section.top ?? 0, width: box.width, height: section.height } : undefined;
    return el.screenshot({ clip });
  }
  if (section) {
    return page.screenshot({ clip: { x: section.x ?? 0, y: section.y ?? 0, width: section.width, height: section.height } });
  }
  return page.screenshot();
}

// A context of its own gives every capture fresh storage, so no visited marks,
// search term or variant choice of an earlier capture leak into it
async function capture(browser, base, shot) {
  console.log('Processing', shot.url, [shot.variant, ...(shot.effects ?? []), ...(shot.open ?? []).map((o) => `open ${o}`)].filter(Boolean).join(', '));
  const context = await browser.createBrowserContext();
  try {
    return await prepare(await context.newPage(), base, shot);
  } finally {
    await context.close();
  }
}

// Renders an image on a page of its own and captures the element `selector`
async function render(browser, viewport, html, selector) {
  const page = await browser.newPage();
  try {
    await page.setViewport(viewport);
    await page.setContent(html, { waitUntil: 'load' });
    await page.evaluate(() => Promise.all([...document.images].map((img) => img.decode())));
    return await (await page.$(selector)).screenshot();
  } finally {
    await page.close();
  }
}

const dataUrl = (png) => `data:image/png;base64,${Buffer.from(png).toString('base64')}`;

const page = (style, body) => `<!DOCTYPE html>
<html>
  <head>
    <meta charset="utf-8" />
    <style>
      html,body{margin:0}
      ${style}
    </style>
  </head>
  <body>
    ${body}
  </body>
</html>`;

function perspective(browser, png, width, height) {
  const style = `
      html,body{height:100%}
      body{display:flex;align-items:center;justify-content:center;background:#111}
      .frame{display:inline-block;width:${width}px;height:${height}px;perspective:1200px}
      .card{width:100%;height:100%;position:relative;overflow:hidden;border-radius:6px;transform-origin:top center;transform: scale(${ZOOM}) translateY(-100px) translateX(55px) rotateY(-22deg) rotateX(6deg) skewX(-6deg) translateZ(0);box-shadow: 0 20px 40px rgba(0,0,0,0.6);will-change: transform}
      img{width:100%;height:100%;display:block;border-radius:6px}
      /* stronger subtle gradient: darker in lower-left, fading to transparent in upper-right */
      .overlay{position:absolute;inset:0;pointer-events:none;border-radius:6px;background: linear-gradient(to top left, rgba(0,0,0,0.08) 0%, rgba(0,0,0,0.05) 35%, rgba(0,0,0,0.01) 60%, rgba(0,0,0,0) 100%)}`;
  const body = `<div class="frame"><div class="card"><img src="${dataUrl(png)}" /><div class="overlay"></div></div></div>`;
  const viewport = { width: Math.max(Math.ceil(width * 2 * ZOOM), 800), height: Math.max(Math.ceil(height * 2 * ZOOM), 600) };
  return render(browser, viewport, page(style, body), '.frame');
}

// Puts the captures of the screens on the devices of `showcase/`. The scene is
// captured at twice its size and then scaled down, which smoothes its edges.
// All scaling is done at once on a canvas, as an image the browser scales while
// painting may be captured half done
async function showcase(browser, base, shot) {
  const screens = {};
  for (const [name, screen] of Object.entries(shot.screens)) {
    screens[name] = dataUrl(await capture(browser, base, { ...shot, ...screen }));
  }

  const { width, height } = shot.size;
  const page = await browser.newPage();
  try {
    console.log('Rendering the showcase');
    await page.setViewport({ width, height, deviceScaleFactor: 2 });
    await page.setContent(fs.readFileSync(path.join(__dirname, 'showcase', 'index.html'), 'utf8'));
    await page.evaluate(async (screens) => {
      for (const img of document.querySelectorAll('[data-screen]')) {
        const blob = await (await fetch(screens[img.dataset.screen])).blob();
        const canvas = document.createElement('canvas');
        canvas.dataset.screen = img.dataset.screen;
        canvas.width = img.clientWidth * 2;
        canvas.height = img.clientHeight * 2;
        const bitmap = await createImageBitmap(blob, { resizeWidth: canvas.width, resizeHeight: canvas.height, resizeQuality: 'high' });
        canvas.getContext('2d').drawImage(bitmap, 0, 0);
        img.replaceWith(canvas);
      }
    }, screens);
    const png = await (await page.$('.scene')).screenshot({ omitBackground: true });
    const scaled = await page.evaluate(
      async (png, width, height) => {
        const blob = await (await fetch(png)).blob();
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const bitmap = await createImageBitmap(blob, { resizeWidth: width, resizeHeight: height, resizeQuality: 'high' });
        canvas.getContext('2d').drawImage(bitmap, 0, 0);
        return canvas.toDataURL('image/png').split(',')[1];
      },
      dataUrl(png),
      width,
      height
    );
    return Buffer.from(scaled, 'base64');
  } finally {
    await page.close();
  }
}

// A configuration directory for the docs whose data files are changed, never
// touching the docs themselves: a copy of their configuration in a temporary
// directory, whose first mount for `data` holds the changed files, so these
// win over the docs' own. Returns the configuration directory; the temporary
// directory goes into `temps`, to be removed at the end
function changedData(data, temps) {
  const temp = fs.mkdtempSync(path.join(os.tmpdir(), 'relearn-screenshots-'));
  temps.push(temp);
  const configDir = path.join(temp, 'config');
  fs.cpSync(path.join(docsDir, 'config'), configDir, { recursive: true });

  // the docs list their mounts, which replace Hugo's default ones; without
  // that list, a mount added here would hide all of the docs but the data
  const moduleFile = path.join(configDir, '_default', 'module.yaml');
  const module = fs.existsSync(moduleFile) ? YAML.load(fs.readFileSync(moduleFile, 'utf8')) : null;
  if (!module?.mounts) {
    throw new Error(`changing data needs the mounts listed in ${path.join(docsDir, 'config', '_default', 'module.yaml')}`);
  }
  const dataDir = path.join(temp, 'data');
  module.mounts.unshift({ source: dataDir.replaceAll(path.sep, '/'), target: 'data' });
  fs.writeFileSync(moduleFile, YAML.dump(module));

  for (const [file, change] of Object.entries(data)) {
    if (path.extname(file) != '.json') {
      throw new Error(`only JSON data can be changed: ${file}`);
    }
    const json = JSON.parse(fs.readFileSync(path.join(docsDir, 'data', file), 'utf8'));
    fs.mkdirSync(path.dirname(path.join(dataDir, file)), { recursive: true });
    fs.writeFileSync(path.join(dataDir, file), JSON.stringify(change(json), null, 2));
  }
  return configDir;
}

function resize(browser, png, { width, height }) {
  const style = `img{display:block;width:${width}px;height:${height}px;object-fit:cover}`;
  return render(browser, { width, height }, page(style, `<img src="${dataUrl(png)}" />`), 'img');
}

async function take(browser, base, shot) {
  let png = shot.screens ? await showcase(browser, base, shot) : await capture(browser, base, shot);

  if (shot.frame == 'perspective') {
    const { width, height } = shot.section ?? shot.viewport;
    png = await perspective(browser, png, width, height);
  }

  // write into the resolved theme checkout, never a path derived from
  // __dirname - this script does not live in the repository it writes to
  for (const out of [shot.out].flat()) {
    const { file, resize: size } = typeof out == 'string' ? { file: out } : out;
    const outPath = path.join(themeDir, file);
    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, size ? await resize(browser, png, size) : png);
    console.log('Saved', outPath);
  }
}

// The names of the shots, each with the files it writes, relative to the theme
// checkout; a scaled copy of a capture is listed with its size
function listShots(write) {
  write('Shots, by the name --only takes, with the files they write:');
  for (const name of names) {
    write('');
    write(`  ${name}`);
    for (const shot of all.filter((s) => s.name == name)) {
      for (const out of [shot.out].flat()) {
        const { file, resize: size } = typeof out == 'string' ? { file: out } : out;
        write(`    ${file}${size ? ` (scaled to ${size.width} x ${size.height})` : ''}`);
      }
    }
  }
}

function usage() {
  console.log(`Makes the images of the theme's repository and docs, as declared in shots.js.

  npm run screenshots                         serve the docs, then capture all
  npm run screenshots -- --only=<name>,...    capture the named shots only
  npm run screenshots -- --base=http://...    capture against a running server
  npm run screenshots -- --port=<port>        serve on another port than 3132
  npm run screenshots -- --help               show this

Theme checkout: ${themeDir}
`);
  listShots(console.log);
}

async function run() {
  if (args.includes('--help') || args.includes('-h')) {
    usage();
    process.exit(0);
  }

  // an argument not understood would otherwise be ignored, and the run would
  // capture all shots instead of what was asked for
  const strange = args.filter((a) => !/^--(only|base|port)=/.test(a));
  if (strange.length) {
    console.error(`Unknown argument: ${strange.join(' ')}\nSee npm run screenshots -- --help`);
    process.exit(1);
  }

  if (!fs.existsSync(docsDir)) {
    console.error(`No docs directory at ${docsDir}`);
    process.exit(1);
  }

  if (unknown.length || !targets.length) {
    console.error(unknown.length ? `No such shot: ${unknown.join(', ')}\n` : 'No shots found.\n');
    if (names.length) {
      listShots(console.error);
    }
    process.exit(1);
  }

  // a server for the docs as they are, and one for each change of their
  // configuration a shot asks for, through Hugo's `HUGO_…` environment
  // variables; each started when the first shot needs it
  const servers = [];
  const bases = new Map();
  const temps = [];
  const baseFor = async (shot) => {
    const config = shot.config ?? {};
    const data = shot.data ?? {};
    const key = JSON.stringify([
      Object.entries(config).sort(),
      Object.entries(data)
        .map(([file, change]) => [file, String(change)])
        .sort(),
    ]);
    if (!Object.keys(config).length && !Object.keys(data).length && explicitBase) {
      return explicitBase;
    }
    if (!bases.has(key)) {
      const env = Object.fromEntries(Object.entries(config).map(([name, value]) => [`HUGO_${name.toUpperCase().replaceAll('.', '_')}`, String(value)]));
      // the shots are written into the docs being served; a server watching them
      // would rebuild while the next shot is taken, and hand out half-built pages
      const extraArgs = ['--watch=false', ...(Object.keys(data).length ? ['--configDir', changedData(data, temps)] : [])];
      const at = port + servers.length;
      const changes = [...Object.entries(env).map(([k, v]) => `${k}=${v}`), ...Object.keys(data).map((file) => `data/${file} changed`)];
      console.log(`Serving ${docsDir} on port ${at}`, changes.length ? `with ${changes.join(', ')}` : '');
      const server = serve({ siteDir: docsDir, themeDir, port: at, injectTheme: false, env, extraArgs });
      servers.push(server);
      await server.ready;
      bases.set(key, server.url);
    }
    return bases.get(key);
  };

  // everything is drawn by the software renderer, never by a GPU: a GPU varies
  // the tilted previews by a pixel here and there from machine to machine, which
  // shows up as a changed image nobody can see a change in
  const browser = await puppeteer.launch({ args: ['--enable-unsafe-swiftshader', '--use-angle=swiftshader'] });

  // a shot that fails does not stop the run, as the others do not depend on
  // it; the failures are listed at the end, and make the run fail
  const failed = [];
  try {
    for (const shot of targets) {
      try {
        await take(browser, external(shot) ? null : await baseFor(shot), shot);
      } catch (err) {
        console.error('Failed', shot.name, '-', err.message);
        failed.push(`${shot.name}: ${[shot.out].flat().map((out) => (typeof out == 'string' ? out : out.file))[0]} - ${err.message}`);
      }
    }
  } finally {
    await browser.close();
    servers.forEach((server) => server.stop());
    temps.forEach((dir) => fs.rmSync(dir, { recursive: true, force: true }));
  }

  console.log(`\n${targets.length - failed.length}/${targets.length} shots written`);
  if (failed.length) {
    console.error(`\nFailed:\n${failed.map((f) => `  ${f}`).join('\n')}`);
  }
  process.exit(failed.length ? 1 : 0);
}

run();
