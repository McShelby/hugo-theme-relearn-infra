// Whether the files the theme's `epub` output format writes make up a book.
//
// Reading apps are strict where a browser is not. A chapter that isn't
// well-formed XML may not open at all, a file the package doesn't list doesn't
// exist for them, and a link into nowhere can make a shop reject the book.
// Nothing of this shows on the site, and a baseline would record it like any
// other output.
//
// This is no replacement for EPUBCheck, which knows the whole standard but needs
// Java. It covers what a template can get wrong: how the files relate to each
// other, and whether they are XML in the first place.

import fs from 'fs';
import path from 'path';

const PACKAGE = 'content.opf';
const CONTAINER = 'META-INF/container.xml';
/** What belongs to every book without being listed in its package. */
const UNLISTED = ['mimetype', CONTAINER, PACKAGE];

const NAME = '[A-Za-z_][\\w.-]*(?::[A-Za-z_][\\w.-]*)?';
const TAG = new RegExp(`^<(/?)(${NAME})((?:\\s+${NAME}\\s*=\\s*(?:"[^"<]*"|'[^'<]*'))*)\\s*(/?)>$`);
const ATTRIBUTE = new RegExp(`(${NAME})\\s*=\\s*(?:"([^"]*)"|'([^']*)')`, 'g');
const REFERENCE = /&(?!(?:amp|apos|gt|lt|quot|#\d+|#x[0-9a-fA-F]+);)/;

const decode = (s) => s.replace(/&(?:#x([0-9a-fA-F]+)|#(\d+)|(amp|apos|gt|lt|quot));/g, (_, hex, dec, name) => (name ? { amp: '&', apos: "'", gt: '>', lt: '<', quot: '"' }[name] : String.fromCodePoint(parseInt(hex ?? dec, hex ? 16 : 10))));

/**
 * The elements of an XML document, each with its name and attributes.
 *
 * Throws on what isn't well-formed. That is the part of XML Hugo and the theme
 * write; a document type with declarations of its own is not.
 */
export function parseXml(text) {
  const elements = [];
  const open = [];
  let at = 0;
  const fail = (message) => {
    throw new Error(`line ${text.slice(0, at).split('\n').length}: ${message}`);
  };
  const characters = (s) => {
    if (REFERENCE.test(s)) {
      fail(`"&" that starts no reference XML knows: ${s.slice(s.search(REFERENCE)).slice(0, 20)}`);
    }
    if (!open.length && s.trim()) {
      fail(`text outside of the root element: ${s.trim().slice(0, 20)}`);
    }
  };

  while (at < text.length) {
    const start = text.indexOf('<', at);
    characters(text.slice(at, start < 0 ? undefined : start));
    if (start < 0) {
      break;
    }
    at = start;
    const special = [
      ['<!--', '-->'],
      ['<![CDATA[', ']]>'],
      ['<?', '?>'],
      ['<!DOCTYPE', '>'],
    ].find(([prefix]) => text.startsWith(prefix, at));
    if (special) {
      const end = text.indexOf(special[1], at + special[0].length);
      if (end < 0) {
        fail(`"${special[0]}" is not closed`);
      }
      at = end + special[1].length;
      continue;
    }

    // a ">" may be part of a value
    const [raw] = /^<(?:"[^"]*"|'[^']*'|[^"'>])*>/.exec(text.slice(at)) ?? fail('"<" that starts no tag');
    const [, closing, name, attributes, empty] = TAG.exec(raw) ?? fail(`not a tag of XML: ${raw.slice(0, 80)}`);
    if (closing) {
      const expected = open.pop();
      if (expected !== name) {
        fail(`</${name}> found, ${expected ? `</${expected}>` : 'no end tag'} expected`);
      }
    } else {
      if (!open.length && elements.length) {
        fail(`<${name}> is a second root element`);
      }
      const values = {};
      for (const [, key, double, single] of attributes.matchAll(ATTRIBUTE)) {
        const value = double ?? single;
        if (key in values) {
          fail(`<${name}> has the attribute ${key} twice`);
        }
        if (REFERENCE.test(value)) {
          fail(`"&" that starts no reference XML knows in ${key} of <${name}>`);
        }
        values[key] = decode(value);
      }
      elements.push({ name, attributes: values });
      if (!empty) {
        open.push(name);
      }
    }
    at += raw.length;
  }
  if (open.length) {
    fail(`<${open.pop()}> is not closed`);
  }
  if (!elements.length) {
    fail('no element');
  }
  return elements;
}

const repeated = (list) => [...new Set(list.filter((x, i) => list.indexOf(x) !== i))];

/** What is wrong with the book in the directory `root`. */
export function bookProblems(root) {
  const problems = [];
  const files = fs
    .readdirSync(root, { withFileTypes: true, recursive: true })
    .filter((entry) => entry.isFile())
    .map((entry) => path.relative(root, path.join(entry.parentPath, entry.name)).split(path.sep).join('/'))
    .sort();
  const read = (name) => fs.readFileSync(path.join(root, ...name.split('/')), 'utf8');

  /** The elements of each file that is XML, or meant to be. */
  const documents = new Map();
  for (const name of files.filter((f) => /\.(?:xhtml|opf|ncx|xml)$/.test(f))) {
    try {
      documents.set(name, parseXml(read(name)));
    } catch (err) {
      problems.push(`${name}: not well-formed, ${err.message}`);
    }
  }

  for (const name of UNLISTED.filter((f) => !files.includes(f))) {
    problems.push(`${name}: missing`);
  }
  if (files.includes('mimetype') && read('mimetype') !== 'application/epub+zip') {
    problems.push('mimetype: holds something else than application/epub+zip');
  }
  if (documents.has(CONTAINER) && !documents.get(CONTAINER).some((e) => e.name === 'rootfile' && e.attributes['full-path'] === PACKAGE)) {
    problems.push(`${CONTAINER}: doesn't lead to ${PACKAGE}`);
  }
  if (!documents.has(PACKAGE)) {
    return problems;
  }

  // what the package lists, and in which order it is read
  const book = documents.get(PACKAGE);
  const items = book.filter((e) => e.name === 'item').map((e) => e.attributes);
  const listed = items.map((item) => item.href);
  const spine = book.filter((e) => e.name === 'itemref').map((e) => e.attributes.idref);
  const readable = spine.map((id) => items.find((item) => item.id === id)?.href);
  for (const href of repeated(listed)) {
    problems.push(`${PACKAGE}: lists ${href} twice`);
  }
  for (const href of listed.filter((f) => !files.includes(f))) {
    problems.push(`${PACKAGE}: lists ${href}, which doesn't exist`);
  }
  for (const id of spine.filter((id) => !items.some((item) => item.id === id))) {
    problems.push(`${PACKAGE}: reads ${id}, which it doesn't list`);
  }
  if (!spine.length) {
    problems.push(`${PACKAGE}: reads nothing`);
  }
  if (items.filter((item) => item.properties?.split(' ').includes('nav')).length !== 1) {
    problems.push(`${PACKAGE}: needs exactly one table of contents`);
  }

  // the pages for the site are no part of the book, but each has to be found
  const pages = files.includes('index.html') ? ['index.html'] : [];
  if (!pages.length) {
    problems.push('index.html: missing');
  }
  // grows while it is walked, as each page may lead to further ones
  for (const page of pages) {
    for (const [, href] of read(page).matchAll(/\shref="([^"#:]+)"/g)) {
      if (!files.includes(href)) {
        problems.push(`${page}: links to ${href}, which doesn't exist`);
      } else if (href.endsWith('.html') && !pages.includes(href)) {
        pages.push(href);
      }
    }
  }
  for (const name of files.filter((f) => !UNLISTED.includes(f) && !listed.includes(f) && !pages.includes(f))) {
    problems.push(`${name}: ${name.endsWith('.html') ? 'no page for the site links to it' : `not listed in ${PACKAGE}`}`);
  }

  const ids = new Map([...documents].map(([name, elements]) => [name, elements.map((e) => e.attributes.id).filter((id) => id !== undefined)]));
  for (const [name, list] of ids) {
    for (const id of repeated(list)) {
      problems.push(`${name}: ID ${id} is used twice`);
    }
  }

  // links and what is embedded; anything with a scheme leaves the book
  for (const [name, elements] of documents) {
    if (UNLISTED.includes(name)) {
      continue;
    }
    for (const { name: element, attributes } of elements) {
      for (const key of ['href', 'src', 'xlink:href'].filter((k) => k in attributes)) {
        const url = attributes[key];
        if (/^[a-z][a-z\d+.-]*:/i.test(url)) {
          continue;
        }
        const [file, fragment] = url.split(/#(.*)/s);
        const target = file || name;
        const isLink = element === 'a' || element === 'content';
        if (!listed.includes(target)) {
          problems.push(`${name}: ${isLink ? 'links to' : 'needs'} ${url}, which the book doesn't have`);
        } else if (isLink && !readable.includes(target)) {
          problems.push(`${name}: links to ${url}, which is not in the reading order`);
        } else if (fragment && ids.has(target) && !ids.get(target).includes(decodeURIComponent(fragment)) && !ids.get(target).includes(fragment)) {
          problems.push(`${name}: links to ${url}, an ID that doesn't exist`);
        }
      }
    }
  }
  for (const name of listed.filter((f) => f.endsWith('.css') && files.includes(f))) {
    for (const [, url] of read(name).matchAll(/url\(\s*['"]?([^'")]+?)['"]?\s*\)/g)) {
      if (!/^(?:data:|#)/.test(url) && !listed.includes(url)) {
        problems.push(`${name}: needs ${url}, which the book doesn't have`);
      }
    }
  }
  return problems;
}

/** The problems of all books below `root`, as `<directory>/<file>: <problem>`, sorted. */
export function epubProblems(root) {
  return fs
    .readdirSync(root, { withFileTypes: true, recursive: true })
    .filter((entry) => entry.isFile() && entry.name === PACKAGE)
    .flatMap((entry) => {
      const dir = path.relative(root, entry.parentPath).split(path.sep).join('/');
      return bookProblems(entry.parentPath).map((problem) => `${dir}/${problem}`);
    })
    .sort();
}
