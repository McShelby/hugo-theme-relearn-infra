#!/usr/bin/env node
//
// Regenerates the `featured.png` preview images for the shortcode pages in the
// theme's docs, and the example images some pages of the docs show.
//
//   npm run screenshots                      serve the docs, then capture
//   npm run screenshots -- --base=http://…   capture against a running server
//   npm run screenshots -- --port=3132       serve on a different port
//   npm run screenshots -- --page=tabs,tree  capture the named pages only; a
//                                            page that is no shortcode page is
//                                            named by its path, like
//                                            configuration/sidebar/menus
//
// Writes into <theme>/docs/content/<page>/featured.png. The theme checkout is
// resolved the same way the tests resolve it, so this always targets the same
// theme the tests just verified.

import fs from 'fs';
import path from 'path';
import puppeteer from 'puppeteer';
import { serve } from '../../runner/hugo.js';
import { resolveThemeDir } from '../../runner/paths.js';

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
const only = flag('page', null);

// Every directory below the shortcodes section is a shortcode's page, so a new
// shortcode gets its preview without being added here.
const shortcodesDir = path.join(docsDir, 'content', 'shortcodes');
const relativeUrls = fs.existsSync(shortcodesDir)
  ? fs
      .readdirSync(shortcodesDir, { withFileTypes: true })
      .filter((e) => e.isDirectory())
      .map((e) => `/shortcodes/${e.name}`)
      .sort()
  : [];

// The example images of a page, by the page's path below `docs/content`, in
// groups; each group is one element, captured at a given width and, if given, cut to a height, once for
// each image in the variant it names; an image may add effects the variant does
// not import itself, taken from the theme's `assets/css/effect-<name>.css`, and
// a `style` of its own. The element is taken from the page itself, or from the
// page `url` names, after the element `scroll` names is scrolled down by `top`;
// a lower `viewportHeight` gives an element something to scroll; a negative
// `top` starts the cut above the element
const examples = {
  '/shortcodes/callout': [
    {
      selector: '#R-main .box.callout',
      width: 300,
      images: [
        { file: 'effect-callout-default.png', variant: 'relearn-light' },
        { file: 'effect-callout-light.png', variant: 'relearn-light', effects: ['callout-light'] },
      ],
    },
  ],
  '/configuration/sidebar/menus': [
    {
      url: '/introduction/',
      selector: '#R-content-wrapper .R-sidebarmenu',
      width: 300,
      height: 92,
      images: [
        { file: 'effect-menu-default.png', variant: 'relearn-light' },
        { file: 'effect-menu-marked.png', variant: 'relearn-light', effects: ['menu-marked'] },
        { file: 'effect-menu-expander-start.png', variant: 'relearn-light', effects: ['menu-expander-start'] },
      ],
    },
    {
      url: '/introduction/',
      selector: '#R-content-wrapper',
      viewportHeight: 500,
      scroll: { selector: '#R-content-wrapper', top: 96 },
      width: 300,
      top: -24,
      height: 92,
      images: [
        { file: 'menu-header-default.png', variant: 'relearn-light' },
        { file: 'menu-header-fade.png', variant: 'relearn-light', style: ':root { --MENU-HEADER-FADE-height: 2rem; }' },
      ],
    },
  ],
};

// A page is named by its path below `docs/content`, a shortcode page by the
// name of its shortcode
const pages = [...new Set([...relativeUrls, ...Object.keys(examples)])].sort();
const nameOf = (rel) => (rel.startsWith('/shortcodes/') ? rel.slice('/shortcodes/'.length) : rel.slice(1));

// `--page` takes the names of pages, separated by commas. A name that matches no
// page is a mistake worth stopping for, rather than a run that quietly captures
// less than was asked.
const wanted = only
  ? only
      .split(',')
      .map((n) => n.trim())
      .filter(Boolean)
  : null;
const unknown = wanted ? wanted.filter((n) => !pages.some((rel) => nameOf(rel) === n)) : [];
const targets = wanted ? pages.filter((rel) => wanted.includes(nameOf(rel))) : pages;

// iPhone-like viewport and user agent (emulate iPhone X dimensions)
const iPhoneViewport = { width: 375, height: 812, deviceScaleFactor: 3, isMobile: true };
const iPhoneUA = 'Mozilla/5.0 (iPhone; CPU iPhone OS 13_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/13.0 Mobile/15E148 Safari/604.1';
const ZOOM = 1.5; // zoom final image by 33%

async function capture(browser, base, rel) {
  const targetUrl = base + rel;
  console.log('Processing', targetUrl);

  let screenshotBase64;

  try {
    // open a fresh page for each target and emulate iPhone
    const p = await browser.newPage();
    await p.setViewport(iPhoneViewport);
    await p.setUserAgent(iPhoneUA);

    try {
      await p.goto(targetUrl, { waitUntil: 'networkidle2', timeout: 10_000 });
      // move window down 100px so the capture focuses lower on the page
      await p.evaluate(() => window.scrollTo(0, 100));
      // allow layout to settle after scroll
      await new Promise((res) => setTimeout(res, 150));
    } catch (err) {
      console.error(`Failed to navigate to ${targetUrl}:`, err.message);
      await p.close();
      return false;
    }

    // capture upper half of the iPhone viewport
    const clip = { x: 0, y: 0, width: iPhoneViewport.width, height: Math.floor(iPhoneViewport.height / 2) };
    screenshotBase64 = await p.screenshot({ clip, encoding: 'base64' });
    await p.close();
  } catch (err) {
    console.error('Error while taking screenshot for', targetUrl, err.message);
    return false;
  }

  // Create a preview page to apply CSS perspective and save
  try {
    const preview = await browser.newPage();
    const vw2 = Math.max(Math.ceil(iPhoneViewport.width * 2 * ZOOM), 800);
    const vh2 = Math.max(Math.ceil(Math.floor(iPhoneViewport.height / 2) * 2 * ZOOM), 600);
    await preview.setViewport({ width: vw2, height: vh2 });

    const html = `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8" />
          <style>
            html,body{height:100%;margin:0}
            body{display:flex;align-items:center;justify-content:center;background:#111}
            .frame{display:inline-block;width:${iPhoneViewport.width}px;height:${Math.floor(iPhoneViewport.height / 2)}px;perspective:1200px}
              .card{width:100%;height:100%;position:relative;overflow:hidden;border-radius:6px;transform-origin:top center;transform: scale(${ZOOM}) translateY(-100px) translateX(55px) rotateY(-22deg) rotateX(6deg) skewX(-6deg) translateZ(0);box-shadow: 0 20px 40px rgba(0,0,0,0.6);will-change: transform}
            img{width:100%;height:100%;display:block;border-radius:6px}
              /* stronger subtle gradient: darker in lower-left, fading to transparent in upper-right */
              .overlay{position:absolute;inset:0;pointer-events:none;border-radius:6px;background: linear-gradient(to top left, rgba(0,0,0,0.08) 0%, rgba(0,0,0,0.05) 35%, rgba(0,0,0,0.01) 60%, rgba(0,0,0,0) 100%)}
          </style>
        </head>
        <body>
          <div class="frame"><div class="card"><img id="s" src="data:image/png;base64,${screenshotBase64}" /><div class="overlay"></div></div></div>
        </body>
      </html>
    `;

    await preview.setContent(html, { waitUntil: 'networkidle0' });
    await preview.waitForSelector('img#s');
    await preview.evaluate(async () => {
      const img = document.getElementById('s');
      if (!img.complete) await new Promise((res) => (img.onload = res));
    });

    const el = await preview.$('.frame');
    if (!el) {
      console.error('Element not found for', rel);
      await preview.close();
      return false;
    }

    // Write into the docs of the resolved theme checkout, never a path derived
    // from __dirname - this script does not live in the repository it writes to.
    const targetDir = path.join(docsDir, 'content', rel.replace(/^\//, ''));
    fs.mkdirSync(targetDir, { recursive: true });
    const outPath = path.join(targetDir, 'featured.png');

    await el.screenshot({ path: outPath });
    console.log('Saved', outPath);

    await preview.close();
    return true;
  } catch (err) {
    console.error('Error while creating preview for', rel, err.message);
    return false;
  }
}

async function captureExample(browser, base, rel, example, image) {
  const targetUrl = `${base}${example.url ?? `${rel}/`}?variant=${image.variant}`;
  console.log('Processing', targetUrl, image.effects ? `with ${image.effects.join(', ')}` : '');

  try {
    const p = await browser.newPage();
    // twice the pixels, so the image stays sharp on high density screens
    await p.setViewport({ width: 1280, height: example.viewportHeight ?? 900, deviceScaleFactor: 2 });

    try {
      await p.goto(targetUrl, { waitUntil: 'networkidle2', timeout: 10_000 });
    } catch (err) {
      console.error(`Failed to navigate to ${targetUrl}:`, err.message);
      await p.close();
      return false;
    }

    for (const effect of image.effects ?? []) {
      const file = path.join(themeDir, 'assets', 'css', `effect-${effect}.css`);
      await p.addStyleTag({ content: fs.readFileSync(file, 'utf8') });
    }
    if (image.style) {
      await p.addStyleTag({ content: image.style });
    }
    await p.evaluate(() => document.fonts.ready);

    const el = await p.$(example.selector);
    if (!el) {
      console.error('Element not found for', rel, example.selector);
      await p.close();
      return false;
    }
    await p.evaluate(
      (el, width) => {
        el.style.width = `${width}px`;
        el.scrollIntoView({ block: 'center' });
      },
      el,
      example.width
    );
    if (example.scroll) {
      await p.evaluate(({ selector, top }) => {
        document.querySelector(selector).scrollTop = top;
      }, example.scroll);
    }
    // allow layout to settle after scroll
    await new Promise((res) => setTimeout(res, 150));

    const outPath = path.join(docsDir, 'content', rel.replace(/^\//, ''), image.file);
    const box = await el.boundingBox();
    const clip = example.height ? { x: 0, y: example.top ?? 0, width: box.width, height: example.height } : undefined;
    await el.screenshot({ path: outPath, clip });
    console.log('Saved', outPath);

    await p.close();
    return true;
  } catch (err) {
    console.error('Error while taking example for', targetUrl, err.message);
    return false;
  }
}

async function run() {
  if (!fs.existsSync(docsDir)) {
    console.error(`No docs directory at ${docsDir}`);
    process.exit(1);
  }

  if (unknown.length || !targets.length) {
    console.error(unknown.length ? `No such page: ${unknown.join(', ')}\n` : 'No pages found.\n');
    if (pages.length) {
      console.error('Available:');
      for (const rel of pages) {
        console.error(`  ${nameOf(rel)}`);
      }
    }
    process.exit(1);
  }

  let server = null;
  let base = explicitBase;

  if (!base) {
    console.log(`Serving ${docsDir} on port ${port}`);
    server = serve({ siteDir: docsDir, themeDir, port, injectTheme: false });
    await server.ready;
    base = server.url;
  }

  const browser = await puppeteer.launch();
  let ok = 0;
  let total = 0;

  try {
    for (const rel of targets) {
      if (relativeUrls.includes(rel)) {
        total++;
        if (await capture(browser, base, rel)) {
          ok++;
        }
      }
      for (const example of examples[rel] ?? []) {
        for (const image of example.images) {
          total++;
          if (await captureExample(browser, base, rel, example, image)) {
            ok++;
          }
        }
      }
    }
  } finally {
    await browser.close();
    server?.stop();
  }

  console.log(`\n${ok}/${total} screenshots written`);
  process.exit(ok === total ? 0 : 1);
}

run();
