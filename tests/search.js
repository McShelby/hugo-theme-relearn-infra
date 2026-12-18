#!/usr/bin/env node
//
// Checks on what the theme's search finds.
//
// The cases compare the files of the search, not what it does with them, so a
// change to the ranking, to the treatment of a language's words or to the choice of the
// section a result leads to would pass them unnoticed. Here the search of a
// built site runs as a reader's browser would run it - its own script, its own
// index - against a stand-in for the few parts of a page it touches. That
// keeps a headless browser out of the tests.
//
//   npm run search
//   node tests/search.js --hugo=min

import assert from 'assert';
import fs from 'fs';
import os from 'os';
import path from 'path';
import vm from 'vm';
import { build } from '../runner/hugo.js';
import { resolveThemeDir } from '../runner/paths.js';

const themeDir = resolveThemeDir();
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'relearn-search-'));
// also if a build fails
process.on('exit', () => fs.rmSync(tmp, { recursive: true, force: true }));
const hugo = process.argv.find((a) => a.startsWith('--hugo='))?.slice('--hugo='.length) ?? 'path';

let failed = 0;
async function check(name, fn) {
  try {
    await fn();
    console.log(`ok       ${name}`);
  } catch (err) {
    failed += 1;
    console.log(`FAIL     ${name}`);
    console.log(`         ${err.message.split('\n').join('\n         ')}`);
  }
}

// ------------------------------------------------------------- the stand-in

/** As much of an element as the search reads from or writes to. */
function element() {
  return {
    attributes: {},
    children: [],
    listeners: {},
    innerText: '',
    textContent: '',
    value: '',
    setAttribute(name, value) {
      this.attributes[name] = value;
    },
    appendChild(child) {
      this.children.push(child);
    },
    addEventListener(name, fn) {
      this.listeners[name] = fn;
    },
    focus() {},
  };
}

/** The file of a built site, whose name carries a fingerprint or not. */
function built(dir, pattern) {
  const found = fs.readdirSync(dir).filter((file) => pattern.test(file));
  assert.strictEqual(found.length, 1, `expected one file like ${pattern} in ${dir}, got ${found.length}`);
  return path.join(dir, found[0]);
}

/**
 * The home page of one language of a built site, as far as the search reads it:
 * the language of the page, the bundle of the search and what its script tells.
 * The sites of several languages may share the bundle.
 */
function homePage(siteDir, lang) {
  for (const file of [`${lang}/index.html`, 'index.html']) {
    const html = path.join(siteDir, file);
    if (!fs.existsSync(html)) {
      continue;
    }
    const text = fs.readFileSync(html, 'utf8');
    const script = text.match(/<script [^>]*id="R-search-page-config"[^>]*>/)?.[0] ?? '';
    const attr = (name) => script.match(new RegExp(` ${name}="([^"]*)"`))?.[1];
    if (attr('data-language-name') == lang) {
      return {
        lang: text.match(/<html [^>]*lang="([^"]*)"/)[1],
        // outside the search page the script only gets its source once a box has the focus
        script: path.join(siteDir, 'js', path.basename(attr('src') ?? attr('data-src'))),
        dataset: { home: attr('data-home'), languageName: lang, relBasePath: '.', relBaseUri: '' },
      };
    }
  }
  throw new Error(`no home page of ${lang} in ${siteDir}`);
}

/**
 * The search page of one language of a built site.
 *
 * Returns a function that searches for a term and returns the hint and the
 * results as they are shown: where each leads to and its excerpt. Several terms
 * are searched for without waiting for the answers in between.
 */
function searchPage(siteDir, lang) {
  const home = homePage(siteDir, lang);
  const input = element();
  input.form = element();
  const hint = element();
  const list = element();
  const siteConfig = element();
  siteConfig.textContent = '{ "indexFile": "index" }';
  const pageConfig = element();
  pageConfig.dataset = home.dataset;
  const elements = { '#R-searchresults': list, '.searchform input.search-by': input, '.searchhint': hint, '#R-search-site-config': siteConfig, '#R-search-page-config': pageConfig };
  const logged = [];
  const log = (...args) => logged.push(args.join(' '));
  let context;
  const window = {
    console: { log, info: log, warn: log, error: log, assert: (ok, ...args) => ok || log(...args) },
    sessionStorage: { getItem: () => null, setItem() {}, removeItem() {} },
    history: { state: null, replaceState() {}, pushState() {} },
    location: new URL('http://localhost/search/'),
    addEventListener() {},
    setTimeout,
    clearTimeout,
    queueMicrotask,
    TextEncoder,
    performance,
    URL,
    document: {
      readyState: 'complete',
      documentElement: { lang: home.lang },
      querySelector: (selector) => elements[selector] ?? null,
      querySelectorAll: () => [],
      addEventListener() {},
      createElement: element,
      head: {
        // the index is the only script the search loads
        appendChild(script) {
          vm.runInContext(fs.readFileSync(built(siteDir, new RegExp(`^searchindex\\.${lang}\\..*js$|^searchindex\\.${lang}\\.js$`)), 'utf8'), context);
          // the adapters listen in either way
          (script.listeners.load ?? script.onload)();
        },
      },
    },
    relearn: { absBaseUri: '', markSearch() {} },
  };
  window.window = window;
  window.self = window;
  context = vm.createContext(window);
  vm.runInContext(fs.readFileSync(home.script, 'utf8'), context);

  return async (term) => {
    list.children = [];
    hint.children = [];
    window.relearn.isSearchInterfaceReady = true;
    for (const typed of [term].flat()) {
      input.value = typed;
      window.relearn.executeInitialSearch();
    }
    // the results are written before the hint's promise settles, but Orama
    // answers later than Lunr
    for (let i = 0; i < 500 && !hint.innerText; i++) {
      await new Promise((resolve) => setTimeout(resolve, 10));
    }
    assert.ok(hint.innerText, `no answer for "${term}"\n${logged.join('\n')}`);
    // the results follow the hint in the same turn, those of another search
    // shortly after
    await new Promise((resolve) => setTimeout(resolve, Array.isArray(term) ? 100 : 0));
    assert.deepStrictEqual(logged, [], 'the search wrote to the console');
    return {
      hint: hint.innerText.replace(/ – $/, ''),
      suggestion: hint.children[0]?.innerText,
      results: list.children.map((a) => ({
        page: a.attributes.href.split('#')[0].replace(/index\.html$/, ''),
        section: a.attributes.href.split('#')[1] ?? '',
        context: String(a.children.find((c) => c.className == 'context')?.innerText ?? ''),
      })),
    };
  };
}

function buildSite(siteDir, name, adapter, injectTheme) {
  const destDir = path.join(tmp, `${name}-${adapter}`);
  process.env.HUGO_PARAMS_SEARCH_ADAPTER_IDENTIFIER = adapter;
  // a server running on the site holds its lock
  const result = build({ siteDir, destDir, themeDir, hugo, injectTheme, extraArgs: ['--noBuildLock'] });
  delete process.env.HUGO_PARAMS_SEARCH_ADAPTER_IDENTIFIER;
  if (result.code !== 0) {
    throw new Error(`build of ${name} failed\n${result.command}\n${result.stderr || result.stdout}`);
  }
  return destDir;
}

// ------------------------------------------------------------ the languages

// What each language brings along on its own: accents left out, other forms of
// a word, words without spaces between them. `finds` are the terms typed, each
// of them has to find the page holding the heading and the text. `forms` are
// those only an adapter knowing the forms of a word finds.
const languages = {
  ar: { heading: 'المدرسة', text: 'ذهب الولد إلى المدرسة صباحا.', finds: ['المدرسة'], forms: ['مدرسة'] },
  da: { heading: 'Bøger', text: 'Jeg læser gode bøger.', finds: ['bøger', 'læser'] },
  de: { heading: 'Häuser bauen', text: 'Die Häuser werden im Frühling gebaut.', finds: ['haus', 'Häuser'] },
  en: { heading: 'Installing themes', text: 'You are installing the theme quickly.', finds: ['install', 'installed'] },
  es: { heading: 'Respiración', text: 'La respiración es importante.', finds: ['respiracion', 'respiración'], forms: ['respiraciones'] },
  fa: { heading: 'کتاب‌ها', text: 'من کتاب‌های خوبی می‌خوانم.', finds: ['کتاب', 'خوبی'] },
  fi: { heading: 'Talot', text: 'Vanhat talot ovat kauniita.', finds: ['talo', 'kauniita'] },
  fr: { heading: 'Élève', text: 'Un élève travaille à l’école.', finds: ['eleve', "l'école"] },
  hi: { heading: 'किताब', text: 'मैं एक अच्छी किताब पढ़ता हूँ।', finds: ['किताब', 'अच्छी'] },
  hu: { heading: 'Könyvtár', text: 'A könyvtár ma nyitva van.', finds: ['konyvtar', 'könyvtár'] },
  it: { heading: 'La città', text: 'Questa città è molto bella.', finds: ['citta', 'città'] },
  ja: { heading: '東京の天気', text: '今日は東京の天気がとても良いです。', finds: ['東京', '天気'] },
  ko: { heading: '도서관', text: '나는 도서관에서 책을 읽습니다.', finds: ['도서관', '도서'] },
  nl: { heading: 'Fietsen', text: 'Wij fietsen naar het strand.', finds: ['fiets', 'strand'] },
  pl: { heading: 'Łódź', text: 'Łódź, żółty i właściwości.', finds: ['lodz', 'zolty', 'wlasciwosci', 'łódź'] },
  pt: { heading: 'Coração', text: 'O coração bate sempre.', finds: ['coracao', 'coração'] },
  ro: { heading: 'Școală', text: 'Elevii merg la școală.', finds: ['scoala', 'școală'] },
  ru: { heading: 'Книги', text: 'Я читаю интересные книги.', finds: ['книги'], forms: ['книга'] },
  tr: { heading: 'Şehir', text: 'İstanbul büyük bir şehir, ışık ve kapı.', finds: ['sehir', 'istanbul', 'isik', 'kapi', 'kapı'] },
  vi: { heading: 'Thư viện', text: 'Tôi đọc sách ở thư viện.', finds: ['thư viện', 'sách'] },
  zh: { heading: '北京天气', text: '今天北京的天气非常好。', finds: ['北京', '天气'] },
};

function write(root, file, body) {
  const full = path.join(root, file);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, body, 'utf8');
}

const siteDir = path.join(tmp, 'site');
const filler = 'Lorem ipsum dolor sit amet.';
let config = "baseURL = '/'\nrelativeURLs = true\ndefaultContentLanguage = 'en'\ndefaultContentLanguageInSubdir = true\ndisableKinds = ['taxonomy', 'term', 'rss']\n";
for (const [lang, { heading, text }] of Object.entries(languages)) {
  config += `[languages.${lang}]\ncontentDir = 'content/${lang}'\n`;
  write(siteDir, `content/${lang}/_index.md`, '---\ntitle: "1"\n---\n');
  write(siteDir, `content/${lang}/page.md`, `---\ntitle: "2"\n---\n${filler}\n\n## ${heading}\n\n${text}\n`);
  write(siteDir, `content/${lang}/other.md`, `---\ntitle: "3"\n---\n${filler}\n`);
}
// all sections are left out, unless one tells otherwise
config += "[[cascade]]\n[cascade.target]\nkind = 'section'\n[cascade.params.search]\nexclude = true\n";
write(siteDir, 'hugo.toml', config);

// the answers of the search in the same words for every language, so the checks
// can read them; the site's own texts take the place of the theme's
const texts = "[No-results-found]\nother = 'none'\n[N-results-found]\nother = 'found {1}'\n[Did-you-mean]\nother = '{0}'\n";
for (const lang of Object.keys(languages)) {
  write(siteDir, `i18n/${lang}.toml`, texts);
}

const exclude = (value) => `params:\n  search:\n    exclude: ${value}\n`;
write(siteDir, 'content/en/titled.md', '---\ntitle: Penguin\n---\nAll about the penguin.\n');
write(siteDir, 'content/en/plain.md', '---\ntitle: Birds\n---\nOne of them is the penguin.\n');
write(siteDir, 'content/en/excluded.md', `---\ntitle: Walrus\n${exclude(true)}---\nAll about the walrus.\n`);
write(siteDir, 'content/en/section/_index.md', '---\ntitle: Walruses\n---\nAll about the walrus.\n');
write(siteDir, 'content/en/section/page.md', '---\ntitle: Seal\n---\nNo walrus.\n');
write(siteDir, 'content/en/kept/_index.md', `---\ntitle: Mammals\n${exclude(false)}---\nThe walrus is one.\n`);
write(siteDir, 'content/en/sections.md', ['---', 'title: Vehicles', '---', 'A bicycle, a tram and a truck 🚚🚚🚚.', '## Tram', 'It runs on rails &#xE000; in a city.', '## 2 Bicycles', 'It has pedals.', '## `Truck`', 'It carries goods.', '## Über Ships', 'They float.'].join('\n\n') + '\n');

// a paragraph without a space in it
write(siteDir, 'content/ja/long.md', `---\ntitle: "4"\n---\n${'鳥が空を飛ぶ。'.repeat(4000)}\n`);

// words a search knows only as the end of another one, each with a similar one
write(siteDir, 'content/de/ending.md', '---\ntitle: "4"\n---\nDer Datenschutz ist wichtig.\n');
write(siteDir, 'content/de/similar.md', '---\ntitle: "5"\n---\nEin Schatz auf der Insel.\n');

// the words of a name written as one, and a word similar to all of it
write(siteDir, 'content/en/string.md', '---\ntitle: Strings\n---\nA string of pearls.\n');
write(siteDir, 'content/en/testing.md', '---\ntitle: Testing\n---\nAll about testing.\n');

// a letter that is longer in lowercase, in front of other words
write(siteDir, 'content/tr/merkez.md', '---\ntitle: "4"\n---\nİzmir merkezi.\n');

// the base path and the name of the home page belong to no page
const uglyDir = path.join(tmp, 'ugly');
write(uglyDir, 'hugo.toml', "baseURL = 'http://localhost/base/'\nuglyURLs = true\n");
write(uglyDir, 'i18n/en.toml', texts);
write(uglyDir, 'content/_index.md', '---\ntitle: "1"\n---\n');
write(uglyDir, 'content/folder/_index.md', '---\ntitle: "2"\n---\n');

const lunr = buildSite(siteDir, 'site', 'lunr', true);
const orama = buildSite(siteDir, 'site', 'orama', true);

for (const [adapter, dir] of Object.entries({ lunr, orama })) {
  for (const [lang, { finds: written, forms = [] }] of Object.entries(languages)) {
    const finds = adapter == 'lunr' ? written.concat(forms) : written;
    await check(`${adapter} in ${lang} finds ${finds.join(', ')}`, async () => {
      const search = searchPage(dir, lang);
      for (const term of finds) {
        const { hint, results } = await search(term);
        assert.ok(results[0]?.page.endsWith('/page/'), `"${term}" found ${results.map((r) => r.page).join(', ') || 'nothing'}`);
        assert.ok(hint.startsWith('found'), `"${term}" was answered by "${hint}"`);
        // Orama doesn't tell the words it found, so one typed another way has none
        if (adapter == 'lunr') {
          assert.ok(results[0].context, `"${term}" gave no excerpt`);
        }
      }
    });
  }
}

// -------------------------------------------------------------- the results

const pagesOf = ({ results }) => results.map((r) => r.page.replace(/^.*\/(?=[^/]+\/$)/, '').replace(/\/$/, ''));

const english = searchPage(lunr, 'en');

await check('a typo suggests the word it was meant as', async () => {
  assert.deepStrictEqual(await english('pengiun'), { hint: 'none', suggestion: 'penguin', results: [] });
  const answer = await english('pengiun tram');
  assert.ok(answer.results.length, 'the other word found nothing');
  assert.strictEqual(answer.suggestion, 'penguin tram');
  assert.strictEqual((await english('penguin')).suggestion, undefined);
});

await check('a word like no other finds nothing', async () => {
  const answer = await english('zzyzx');
  assert.deepStrictEqual(answer, { hint: 'none', suggestion: undefined, results: [] });
});

await check('a word found at the end of another one is no typo', async () => {
  const answer = await searchPage(lunr, 'de')('schutz');
  assert.deepStrictEqual(pagesOf(answer), ['ending']);
  assert.strictEqual(answer.suggestion, undefined);
});

await check('the pieces of a short name are no words', async () => {
  assert.deepStrictEqual((await english('IDs')).results, []);
});

await check('a name written as one word is searched for by its parts', async () => {
  const answer = await english('toString');
  assert.deepStrictEqual(pagesOf(answer), ['string']);
  assert.strictEqual(answer.suggestion, undefined);
});

await check('a suggestion keeps the other words as typed', async () => {
  const search = searchPage(lunr, 'tr');
  assert.strictEqual((await search('İzmir merkzei')).suggestion, 'İzmir merkezi');
  assert.strictEqual((await search('İzmri merkezi')).suggestion, 'İzmir merkezi');
});

await check('a pasted key is answered without delay', async () => {
  const start = performance.now();
  await english('abcdefghij'.repeat(20));
  const took = Math.round(performance.now() - start);
  assert.ok(took < 1000, `it took ${took} ms`);
});

await check('the base path of a site with uglyURLs is no word of its pages', async () => {
  const search = searchPage(buildSite(uglyDir, 'ugly', 'lunr', true), 'en');
  assert.strictEqual((await search('folder')).results.length, 1);
  assert.deepStrictEqual((await search('base')).results, []);
});

await check('a long paragraph without spaces is shown without delay', async () => {
  const search = searchPage(lunr, 'ja');
  await search('東京');
  const start = performance.now();
  const { results } = await search('鳥');
  const took = Math.round(performance.now() - start);
  assert.ok(results[0]?.page.endsWith('/long/'), `found ${results.map((r) => r.page).join(', ') || 'nothing'}`);
  assert.ok(took < 1000, `it took ${took} ms`);
  // the words next to it, not the whole paragraph
  assert.ok(results[0].context.length < 20, `it was shown as "${results[0].context}"`);
});

for (const adapter of ['lunr', 'orama']) {
  const search = adapter == 'lunr' ? english : searchPage(orama, 'en');

  await check(`${adapter} lists the results of the latest search only`, async () => {
    assert.deepStrictEqual(pagesOf(await search(['tram', 'penguin', 'penguin'])), ['titled', 'plain']);
  });

  await check(`${adapter} ranks a page with the word in its title first`, async () => {
    assert.deepStrictEqual(pagesOf(await search('penguin')), ['titled', 'plain']);
  });

  await check(`${adapter} leaves out excluded pages`, async () => {
    const pages = (await search('walrus')).results.map((r) => r.page.replace(/^\/en\//, '')).sort();
    assert.deepStrictEqual(pages, ['kept/', 'section/page/']);
  });

  await check(`${adapter} leads to the section that matches best`, async () => {
    // the emojis in front count as one character each, and the icon stays in
    // the text; an id may start with a digit or hold other letters
    for (const [term, section, context] of [
      ['tram', 'tram', 'Tram'],
      ['pedals', '2-bicycles', 'pedals'],
      ['goods', 'truck', 'goods'],
      ['ships', 'über-ships', 'Ships'],
      ['rails', 'tram', ''],
      ['vehicles', '', ''],
    ]) {
      const { results } = await search(term);
      assert.ok(results[0]?.page.endsWith('/sections/'), `"${term}" found ${results.map((r) => r.page).join(', ') || 'nothing'}`);
      assert.strictEqual(decodeURIComponent(results[0].section), section, `"${term}" led elsewhere`);
      assert.ok(results[0].context.includes(context), `"${term}" was shown as "${results[0].context}"`);
    }
  });
}

// --------------------------------------------------------- the theme's docs

// A site of real size, as the ranking shows only there. What a reader asks for
// has to be among the first three results; a page that moved is updated here.
const docs = {
  'variant': ['configuration/branding/variants/', 'configuration/branding/colors/'],
  'color variants': ['configuration/branding/colors/'],
  'mermaid': ['shortcodes/mermaid/'],
  'tabs': ['shortcodes/tabs/'],
  'menu': ['configuration/sidebar/menus/'],
  'search': ['configuration/sidebar/search/'],
  'logo': ['configuration/branding/logo/'],
  'front matter': ['authoring/frontmatter/', 'authoring/frontmatter/reference/'],
  'pages shortcode': ['shortcodes/pages/'],
  'math': ['shortcodes/math/'],
  'image effects': ['authoring/linking/imageeffects/', 'configuration/customization/imageeffects/'],
  'multilingual': ['configuration/sitemanagement/multilingual/'],
  'releasenotes': ['introduction/releasenotes/'],
  'badge': ['shortcodes/badge/'],
  'openapi': ['shortcodes/openapi/'],
  'quickstart': ['introduction/quickstart/'],
  'topbar': ['configuration/customization/topbar/'],
  'dark mode': ['configuration/branding/colors/'],
  'print output': ['configuration/sitemanagement/outputformats/'],
  'favicon': ['configuration/branding/logo/'],
  'link effects': ['authoring/linking/linkeffects/', 'configuration/customization/linkeffects/'],
  'include': ['shortcodes/include/'],
  'hidden pages': ['configuration/content/hidden/'],
  'versioning': ['configuration/sitemanagement/versioning/'],
};

const docsDir = buildSite(path.join(themeDir, 'docs'), 'docs', 'lunr', false);
const inDocs = searchPage(docsDir, 'en');

for (const [term, expected] of Object.entries(docs)) {
  await check(`the docs answer "${term}"`, async () => {
    const first = (await inDocs(term)).results.slice(0, 3).map((r) => r.page.replace(/^\//, ''));
    assert.ok(
      first.some((page) => expected.includes(page)),
      `expected ${expected.join(' or ')}, got\n${first.join('\n')}`
    );
  });
}

await check('every section a result of the docs leads to exists', async () => {
  for (const term of Object.keys(docs)) {
    for (const { page, section } of (await inDocs(term)).results) {
      if (section) {
        const html = fs.readFileSync(path.join(docsDir, page, 'index.html'), 'utf8');
        assert.ok(html.includes(`id="${section}"`) || html.includes(`id=${section}`), `${page}#${section} does not exist`);
      }
    }
  }
});

console.log('');
console.log(failed ? `${failed} check(s) failed` : 'all checks passed');
process.exit(failed ? 1 : 0);
