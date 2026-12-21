#!/usr/bin/env node
//
// Regenerates the theme's syntax highlighting stylesheets with the Chroma of
// the Hugo at hand, and adjusts them to the variants that use them.
//
//   npm run chromastyles                      every chroma-*.css, adjusted
//   npm run chromastyles -- --generated       Chroma's output only
//   npm run chromastyles -- <name>...         named styles, like relearn-light
//
// Each file names the command that generated it in its first line, as
// `hugo gen chromastyles` writes it, so the command is taken from there. Run
// it with `--generated` first and commit Chroma's output on its own, then run
// it again to apply the adjustments, so each step can be reviewed by itself.
//
// The adjustments are what the variants need beyond Chroma's output, listed in
// ADJUSTMENTS below and recorded in each file's `Adjusted by hand` line. Every
// file loses `-webkit-text-size-adjust:none`, which would override the theme's
// `text-size-adjust` inside code blocks. A file not listed gets nothing else.

import { spawnSync } from 'child_process';
import fs from 'fs';
import path from 'path';
import { resolveHugoBin, resolveThemeDir } from '../../runner/paths.js';

const CSS_DIR = path.join('assets', 'css');

/**
 * What each stylesheet changes of Chroma's output: `bg` and `fg` the
 * background and text color of Background and PreWrapper, `hl` the background
 * of LineHighlight, `err` the color of Error without a background, and
 * `comment` the color of Comment and its subtypes.
 */
const ADJUSTMENTS = {
  'pastel': { hl: 'rgba( 84, 84, 100, .1 )' },
  'relearn-dark': { bg: '#262626', err: '#cc66cc' },
  'relearn-light': { bg: '#f8f8f8', err: '#960050', comment: '#a7a187' },
  'tome-dark': { bg: '#2e251d', hl: '#45382b', fg: '#fdf7ed' },
  'tome-light': { bg: '#fdf7e6', hl: '#efe3c8', fg: '#31241c' },
  'unicorn-dark': { bg: '#000' },
  'unicorn-light': { bg: '#f8f4f8' },
};

const COMMAND = /^\/\* Generated using: hugo (gen chromastyles .*) \*\/$/;

/** The arguments of a command line, honoring quotes the way a shell would. */
function splitArgs(line) {
  return [...line.matchAll(/"([^"]*)"|'([^']*)'|(\S+)/g)].map((m) => m[1] ?? m[2] ?? m[3]);
}

function note(a) {
  const parts = [];
  if (a.bg) {
    parts.push(`background-color of Background and PreWrapper set to ${a.bg}`);
  }
  if (a.hl) {
    parts.push(a.bg ? `LineHighlight to ${a.hl}` : `background-color of LineHighlight set to ${a.hl}`);
  }
  if (a.fg) {
    parts.push(`color of Background and PreWrapper to ${a.fg}`);
  }
  if (a.err) {
    parts.push(`Error set to color ${a.err} without background-color`);
  }
  if (a.comment) {
    parts.push(`color of Comment and its subtypes set to ${a.comment}`);
  }
  parts.push('-webkit-text-size-adjust of PreWrapper removed');
  return parts.join(', ');
}

function adjust(line, a) {
  if (line.startsWith('/* Background */') || line.startsWith('/* PreWrapper */')) {
    if (a.bg) {
      line = line.replace(/background-color:[^;]+;/, `background-color:${a.bg};`);
    }
    if (a.fg) {
      line = line.replace(/\{ color:[^;]+;/, `{ color:${a.fg};`);
    }
    return line.replace('-webkit-text-size-adjust:none;', '');
  }
  if (line.startsWith('/* Error */') && a.err) {
    return line.replace(/\{[^}]*\}/, `{ color:${a.err} }`);
  }
  if (/^\/\* Comment\w* \*\//.test(line) && a.comment) {
    return line.replace(/color:#[0-9a-fA-F]+/, `color:${a.comment}`);
  }
  if (line.startsWith('/* LineHighlight */') && a.hl) {
    return line.replace(/background-color:[^ ;}]+/, `background-color:${a.hl}`);
  }
  return line;
}

const args = process.argv.slice(2);
const generatedOnly = args.includes('--generated');
const named = args.filter((a) => !a.startsWith('--'));

const themeDir = resolveThemeDir();
const hugo = resolveHugoBin();
const dir = path.join(themeDir, CSS_DIR);
const names = named.length
  ? named
  : fs
      .readdirSync(dir)
      .filter((f) => /^chroma-.+\.css$/.test(f))
      .map((f) => f.slice('chroma-'.length, -'.css'.length))
      .sort();

let failed = 0;
for (const name of names) {
  const file = path.join(dir, `chroma-${name}.css`);
  const first = fs.existsSync(file) ? fs.readFileSync(file, 'utf8').split('\n')[0].replace(/\r$/, '') : '';
  const command = COMMAND.exec(first);
  if (!command) {
    console.log(`FAIL     chroma-${name}.css: no generation command in its first line`);
    failed += 1;
    continue;
  }

  const res = spawnSync(hugo, splitArgs(command[1]), { encoding: 'utf8', shell: false });
  if (res.status !== 0) {
    console.log(`FAIL     chroma-${name}.css: ${(res.stderr || res.error?.message || '').trim()}`);
    failed += 1;
    continue;
  }
  const lines = res.stdout.replace(/\r\n/g, '\n').replace(/\n+$/, '').split('\n');
  if (lines[0] !== first) {
    console.log(`FAIL     chroma-${name}.css: Hugo wrote ${JSON.stringify(lines[0])} as its first line`);
    failed += 1;
    continue;
  }

  let content;
  if (generatedOnly) {
    content = lines;
  } else {
    const a = ADJUSTMENTS[name] || {};
    const body = lines
      .slice(1)
      .filter((l) => l !== '')
      .map((l) => adjust(l, a));
    content = [first, `/* Adjusted by hand: ${note(a)} */`, '', ...body];
  }
  fs.writeFileSync(file, `${content.join('\n')}\n`);
  console.log(`ok       chroma-${name}.css${generatedOnly ? ' (generated only)' : ''}`);
}

process.exit(failed ? 1 : 0);
