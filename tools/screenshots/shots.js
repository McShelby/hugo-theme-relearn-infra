// Every image the screenshot tool makes, as data. Each shot is one capture of
// one page, written to one or more files of the theme checkout.
//
//   name      what `--only` selects by; several shots may share a name. A
//             shot of a docs page is named by its path below `content`, like
//             `shortcodes/tabs`
//   url       the page, relative to the docs' root, or the address of a page
//             of another site, which is taken as it comes
//   out       a path relative to the theme checkout, or a list of them; an
//             entry may be `{ file, resize: { width, height } }` to write a
//             scaled copy of the same capture
//   viewport  `{ width, height, dpr, mobile }`; `mobile` emulates a phone's
//             viewport and user agent, but no touch: a browser without hover
//             shows every heading's anchor and every copy button
//   variant   the color variant, passed as `?variant=`; required, as the
//             docs' default depends on the reader's color scheme and the date
//   effects   names of `assets/css/effect-<name>.css` added to the page
//   style     CSS of its own added to the page
//   open      what is open: `sidebar` for the flyout menu of the small
//             layout, or the name of a topbar button with a flyout, like
//             `toc` or `more`; everything else is closed
//   scroll    `scrollTop` by scroller: `window`, `menu`, `content`, `toc`,
//             `more`, or any CSS selector
//   section   the part of the screen to capture; without it the viewport.
//             `{ selector, width, top, height }` takes an element, set to
//             `width` if given and scrolled into view before `scroll` applies,
//             cut to `height` starting at `top` relative to it;
//             `{ x, y, width, height }` cuts the viewport
//   marks     `[{ selector, label, align }]` frames elements to point out,
//             each with its label below it, at its `start`, `center` (the
//             default) or `end`
//   config    changes of the docs' configuration, by their dotted key, like
//             `{ 'params.disableLandingPageButton': false }`; served by a
//             Hugo server of its own
//   data      changes of the docs' data files, by their path below `data`,
//             each a function taking the file's JSON and giving the changed
//             one; served by a Hugo server of its own, the docs untouched
//   frame     `perspective` puts the capture on a tilted card
//   screens   instead of one capture, a capture by device - `laptop`, `tablet`
//             and `phone` - each with parameters of its own on top of the
//             shot's, put on the devices of the 3D scene in `showcase/`,
//             rendered at `size: { width, height }`
//
// Every capture starts with fresh storage: English, an empty search, no
// visited marks other than the page itself.

import fs from 'fs';
import path from 'path';

const phone = { width: 375, height: 812, dpr: 3, mobile: true };

// What every preview of a shortcode page shares: the upper half of a phone's
// screen, a little scrolled, on a tilted card
const preview = {
  viewport: phone,
  variant: 'relearn-light',
  scroll: { window: 100 },
  section: { x: 0, y: 0, width: phone.width, height: Math.floor(phone.height / 2) },
  frame: 'perspective',
};

// The preview on every shortcode page. Every directory below the shortcodes
// section is one, so a new shortcode gets its preview without being added here.
const featured = (docsDir) => {
  const dir = path.join(docsDir, 'content', 'shortcodes');
  if (!fs.existsSync(dir)) {
    return [];
  }
  return fs
    .readdirSync(dir, { withFileTypes: true })
    .filter((e) => e.isDirectory())
    .map((e) => e.name)
    .sort()
    .map((name) => ({
      ...preview,
      name: `shortcodes/${name}`,
      url: `/shortcodes/${name}/`,
      out: `docs/content/shortcodes/${name}/featured.png`,
    }));
};

// The demo screenshot and the thumbnail Hugo's theme site shows; both
// locations are mandatory for its site builder
const demo = [
  {
    name: 'demo',
    url: '/shortcodes/callout/',
    out: ['images/screenshot.png', { file: 'images/tn.png', resize: { width: 900, height: 600 } }],
    viewport: { width: 1500, height: 1000, dpr: 1 },
    variant: 'relearn-light',
  },
];

// The hero image of the README and the GitHub project, the demo page on three
// devices; rendered at twice its size, so scaling down smoothes its edges, and
// its screens captured with twice the pixels they show, so their text stays
// sharp
const hero = [
  {
    name: 'hero',
    url: '/shortcodes/callout/',
    out: { file: 'images/hero.png', resize: { width: 1280, height: 640 } },
    size: { width: 2560, height: 1280 },
    // without the tab of the positional shortcode, so the tabs of the usage
    // fit on one line on the tablet and the phone
    data: { 'shortcodes/callout.json': (callout) => ({ ...callout, formats: callout.formats.filter((format) => format != 'shortcode-positional') }) },
    screens: {
      laptop: { viewport: { width: 1440, height: 900, dpr: 2 }, variant: 'relearn-light' },
      tablet: { viewport: { width: 778, height: 1038, dpr: 2 }, variant: 'poesie-easter' },
      phone: { viewport: { width: 450, height: 801, dpr: 1.333, mobile: true }, variant: 'tome-light' },
    },
  },
];

// Example images some pages of the docs show, written next to the page's
// `_index.en.md`; twice the pixels, so they stay sharp on high density screens
const examples = [
  ...[{ file: 'effect-callout-default.png' }, { file: 'effect-callout-light.png', effects: ['callout-light'] }].map(({ file, effects }) => ({
    name: 'shortcodes/callout',
    url: '/shortcodes/callout/',
    out: `docs/content/shortcodes/callout/${file}`,
    viewport: { width: 1280, height: 900, dpr: 2 },
    variant: 'relearn-light',
    effects,
    section: { selector: '#R-main .box.callout', width: 300 },
  })),
  ...[{ file: 'effect-menu-default.png' }, { file: 'effect-menu-marked.png', effects: ['menu-marked'] }, { file: 'effect-menu-expander-start.png', effects: ['menu-expander-start'] }].map(({ file, effects }) => ({
    name: 'configuration/sidebar/menus',
    url: '/introduction/',
    out: `docs/content/configuration/sidebar/menus/${file}`,
    viewport: { width: 1280, height: 900, dpr: 2 },
    variant: 'relearn-light',
    effects,
    section: { selector: '#R-content-wrapper .R-sidebarmenu', width: 300, height: 92 },
  })),
  ...[{ file: 'menu-header-default.png' }, { file: 'menu-header-fade.png', style: ':root { --MENU-HEADER-FADE-height: 2rem; }' }].map(({ file, style }) => ({
    name: 'configuration/sidebar/menus',
    url: '/introduction/',
    out: `docs/content/configuration/sidebar/menus/${file}`,
    // a lower viewport gives the menu something to scroll
    viewport: { width: 1280, height: 500, dpr: 2 },
    variant: 'relearn-light',
    style,
    scroll: { menu: 96 },
    section: { selector: '#R-content-wrapper', width: 300, top: -24, height: 92 },
  })),
];

// The three page designs on their docs page: the home page, a chapter and a
// default page; without the GitHub buttons in the menu's footer, whose live
// counts would change the pictures on every run
const designs = [
  { file: 'pages-home.png', url: '/' },
  { file: 'pages-chapter.png', url: '/introduction/' },
  { file: 'pages-default.png', url: '/introduction/quickstart/' },
].map(({ file, url }) => ({
  name: 'authoring/frontmatter/designs',
  url,
  out: `docs/content/authoring/frontmatter/designs/${file}`,
  viewport: { width: 1500, height: 1000, dpr: 1 },
  variant: 'relearn-light',
  style: '.github-buttons { visibility: hidden; }',
}));

// The topbar of the small layout, closed and with its areas pointed out; shown
// at their own size, so with no more pixels than they show
const topbar = {
  name: 'configuration/customization/topbar',
  url: '/shortcodes/callout/',
  viewport: { width: 457, height: 800, dpr: 1 },
  variant: 'relearn-light',
  section: { x: 0, y: 0, width: 457, height: 201 },
};
const topbars = [
  { ...topbar, out: 'docs/content/configuration/customization/topbar/topbar-closed.png' },
  {
    ...topbar,
    out: 'docs/content/configuration/customization/topbar/topbar-areas.png',
    open: ['more'],
    marks: [
      { selector: '.topbar-area-start', label: 'start' },
      { selector: '.topbar-area-end', label: 'end', align: 'start' },
      { selector: '.topbar-button-more .topbar-area-more', label: 'more' },
    ],
  },
];

// The head of the menu with the Home button, which the docs themselves hide,
// and without it, as the docs show it
const homeButton = [{ file: 'home_button_defaults.png', config: { 'params.disableLandingPageButton': false } }, { file: 'home_button_hidden.png' }].map(({ file, config }) => ({
  name: 'configuration/sidebar/headerfooter',
  url: '/introduction/',
  out: `docs/content/configuration/sidebar/headerfooter/${file}`,
  viewport: { width: 1000, height: 750, dpr: 2 },
  variant: 'relearn-light',
  config,
  section: { selector: '#R-sidebar', height: 186 },
}));

// The sites of the showcase, as their owners made them, each on a page that
// shows more of the theme than its start page
const showcase = [
  { file: 'poesieland.png', url: 'https://poesieland.github.io/charts/poems_length/index.html' },
  { file: 'gobolinux.png', url: 'https://wiki.gobolinux.org/Advanced/GoboLinux-Scripts/index.html' },
  { file: 'bits-train.png', url: 'https://bits-training.de/training/01-lektion-e-mails/01-was-sind-emails/' },
  { file: 'pamasol-electrics-portal.png', url: 'https://pamasol.github.io/de/pick-n-place-project/index.html' },
].map(({ file, url }) => ({
  name: 'showcase',
  url,
  out: `docs/content/showcase/${file}`,
  viewport: { width: 1500, height: 1000, dpr: 1 },
}));

export function shots(docsDir) {
  return [...hero, ...demo, ...featured(docsDir), ...examples, ...designs, ...topbars, ...homeButton, ...showcase];
}
