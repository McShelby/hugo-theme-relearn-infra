// The diagrams of a book as pictures. The theme leaves them to the browser, but
// a reading app runs no scripts, so the book only holds their source.

import fs from 'fs';
import path from 'path';
import puppeteer from 'puppeteer';
import { resolveThemeDir } from '../../runner/paths.js';

const diagram = /<pre class="(mermaid\b[^"]*)"[^>]*>([\s\S]*?)<\/pre>/g;

/** The Mermaid theme diagrams are printed with, if they don't choose their own. */
function printTheme() {
  const css = fs.readFileSync(path.join(resolveThemeDir(), 'assets/css/theme-print/variables.css'), 'utf8');
  return css.match(/--MERMAID-theme:\s*([\w-]+)/)?.[1] ?? 'default';
}

/** Draws a diagram in the browser and tells its description, or fails with the message of Mermaid. */
async function draw(source) {
  const text = new DOMParser().parseFromString(source, 'text/html').body.textContent;
  document.body.innerHTML = '<div id="diagram" style="display: inline-block"></div>';
  const { svg } = await window.mermaid.render('drawing', text);
  document.querySelector('#diagram').innerHTML = svg;
  return document.querySelector('#drawing > title')?.textContent ?? '';
}

/**
 * Replaces the diagrams in the files of a book by pictures.
 *
 * Returns what couldn't be drawn, which keeps its source.
 */
export async function drawDiagrams(files) {
  const chapters = Object.keys(files).filter((name) => name.endsWith('.xhtml') && files[name].toString().search(diagram) >= 0);
  const failed = [];
  if (!chapters.length) {
    return failed;
  }

  const escape = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
  const items = [];
  let isDescribed = true;
  const browser = await puppeteer.launch();
  try {
    const page = await browser.newPage();
    // sharp enough for the dense screens books are read on
    await page.setViewport({ width: 800, height: 600, deviceScaleFactor: 2 });
    await page.addScriptTag({ path: path.join(resolveThemeDir(), 'assets/js/mermaid/mermaid.min.js') });
    await page.evaluate((theme) => window.mermaid.initialize({ securityLevel: 'antiscript', startOnLoad: false, theme }), printTheme());

    for (const name of chapters) {
      let chapter = files[name].toString();
      for (const [pre, classes, source] of chapter.matchAll(diagram)) {
        try {
          const text = await page.evaluate(draw, source);
          const element = await page.$('#diagram');
          const { width } = await element.boundingBox();
          const file = `images/diagram-${items.length + 1}.png`;
          files[file] = Buffer.from(await element.screenshot());
          items.push(`<item id="diagram-${items.length + 1}" href="${file}" media-type="image/png"/>`);
          isDescribed &&= !!text;
          const align = classes.match(/\balign-\w+/)?.[0] ?? 'align-center';
          chapter = chapter.replace(pre, () => `<div class="${align}"><img src="${file}" alt="${escape(text)}" style="width: ${Math.round((width / 16) * 10) / 10}em"/></div>`);
        } catch (err) {
          failed.push(`${name}: ${err.message.split('\n')[0]}`);
        }
      }
      files[name] = chapter;
    }
  } finally {
    await browser.close();
  }

  let book = files['content.opf'].toString();
  if (items.length) {
    book = book.replace('</manifest>', () => `  ${items.join('\n    ')}\n  </manifest>`);
    const mode = '<meta property="schema:accessMode">visual</meta>';
    if (!book.includes(mode)) {
      book = book.replace('</metadata>', () => `  ${mode}\n  </metadata>`);
    }
    if (!isDescribed) {
      // the text alone doesn't tell what is in the pictures
      book = book.replace(/\s*<meta property="schema:(accessModeSufficient">textual|accessibilityFeature">alternativeText)<\/meta>/g, '');
    }
  }
  files['content.opf'] = book;
  return failed;
}
