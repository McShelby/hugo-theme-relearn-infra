# Relearn Infra

The test suite and tooling for the [Relearn](https://github.com/McShelby/hugo-theme-relearn) Hugo theme. The theme itself lives there, along with the workflows, release actions and git hooks that act on it.

**Nothing in this repository is shipped to theme users.** For a Hugo theme the repository *is* the distributed artifact — everything committed to it is downloaded by every user who runs `hugo mod get`, adds a submodule or unpacks a release archive. A snapshot suite and a headless browser are of no use to them, so they live here instead.

The rule for deciding where a file belongs is one question: *does somebody installing the theme need this?* If not, it goes here — unless it can only act from the theme repository, which is true of its workflows, the actions they call and its git hooks.

> [!IMPORTANT]
> **Please open issues in the [theme repository](https://github.com/McShelby/hugo-theme-relearn/issues), not here** — including issues about the tests or the tooling.
>
> Issues, milestones and releases are all tracked on the theme side, and a release is cut from a milestone there. Splitting the tracker would split that history. A `#123` reference in a commit message on either side therefore points at the same ticket; the `.issuetracker` file here is configured to resolve them against the theme repository.

---

## Quick Start

Check both repositories out side by side:

```
repos/
├── hugo-theme-relearn/
└── hugo-theme-relearn-infra/
```

```bash
cd hugo-theme-relearn-infra
npm ci
npm test
```

That prints one line per site and a count, every one of them `ok`.

A single `npm ci` prepares everything, for every script. That includes the headless browser the screenshot generator drives, so the first install pulls a Chromium build and is correspondingly slow.

Beyond those packages:

**Node.js** at the version `.nvmrc` pins. Install it through a version manager — [nvm](https://github.com/nvm-sh/nvm), or [nvm-windows](https://github.com/coreybutler/nvm-windows) — rather than as a system package, so the version can follow the project rather than the machine. `nvm use` here reads `.nvmrc`, and so does CI, so a working copy and a runner cannot drift.

The pin is not arbitrary. Before v26.8.1, Node's `fs.rmSync` silently removed nothing on Windows when a path contained a non-ASCII character — [nodejs/node#61067](https://github.com/nodejs/node/issues/61067), fixed by [#61108](https://github.com/nodejs/node/pull/61108) — which turned "replace this directory" into "merge into it" without a word, and a checkout under `C:\…\Sören\…` was enough to trigger it. `fs.cpSync` had a matching blind spot. A suite whose whole job is comparing directories cannot run on a filesystem API that quietly declines; the pin is what lets the runner use the plain calls rather than hand-rolled substitutes.

**Hugo** at least the minimum the theme declares in its `theme.toml`. The plain edition is enough; the theme uses no Sass. Install it the same way, through [hvm](https://github.com/jmooring/hvm), which keeps several versions side by side — `--hugo=min`, `--hugo=latest` and pinned versions are all resolved through it, and fetched on demand. `HUGO_BIN` bypasses the lookup entirely, which is what CI uses.

**On Windows**, exclude this checkout's `tmp/` folder from the real-time protection of Microsoft Defender, or keep the checkout on a Dev Drive. The suite builds into `tmp/` and reads every file it has just written, and Defender holds each new file on its first read until it has scanned it, which takes far longer than the run itself.

### Finding the theme

The theme is never vendored here. It is located at runtime, in this order:

1. `RELEARN_THEME_DIR`, if set
2. a sibling directory named `hugo-theme-relearn`
3. the parent directory

So the suite always runs against a real checkout — your working tree, a release tag, or whatever CI checked out:

```bash
RELEARN_THEME_DIR=/path/to/theme npm test
```

---

## Layout

| Path | Purpose |
|------|---------|
| `runner/paths.js` | resolves the theme checkout and the Hugo binary |
| `runner/hugo.js` | builds and serves a site |
| `runner/config.js` | assembles the config directory a build runs against |
| `runner/cases.js` | reads the cases and expands them into builds |
| `runner/epub.js` | whether the files of an EPUB make up a book |
| `runner/snapshot.js` | golden-file comparison |
| `tests/golden.js` | the golden-file CLI |
| `tests/checks.js` | checks on the runner and on the theme's dependency declaration |
| `tests/search.js` | checks on what the theme's search finds |
| `tests/cases/` | what to build, and how deeply to check it |
| `tests/sites/` | content and configuration, one directory per site |
| `tests/axes/` | configuration dimensions, one directory per value |
| `tests/environments/` | environments for sites that have none of their own |
| `tests/expected/` | stored expected output |
| `tools/screenshots/` | regenerates the theme's screenshots, declared in `shots.js` |
| `tools/sbom/` | renders the theme's `sbom.cdx.json` from its dependency declaration |
| `tools/fontversion/` | reads the version a vendored font declares about itself |
| `tools/fontweight/` | shifts the weight axis of the vendored Roboto Flex |
| `tools/chromastyles/` | regenerates the theme's syntax highlighting stylesheets and adjusts them to the variants |
| `tools/vendor/` | checks the vendored components for updates and vendors them |
| `tools/test-hugo/` | builds any site with the theme in the `testing` environment and records template metrics |
| `tools/epub/` | zips the files of the theme's `epub` output format into a book and draws its diagrams |
| `.github/actions/run-test/` | the test procedure, called by the theme's `test-execution` workflow — the only action here |

`runner/` is the reason tests and tooling share one repository: visual regression testing and screenshot generation are the same machinery — resolve a theme, build a site, serve it, drive a browser.

---

## Tests

```bash
npm test                                  # everything
npm run test:update                       # everything, rewriting what it can
npm run format                            # the formatting alone
npm run checks                            # the runner checks alone
npm run sbom                              # the theme's SBOM alone
npm run search                            # the search checks alone
npm run golden                            # the cases alone
node tests/golden.js --build=minimal      # one case, or one build inside it
node tests/golden.js --hugo=min           # the theme's declared minimum version
node tests/golden.js --hugo=latest        # the newest release
node tests/golden.js --hugo=v0.165.0      # one specific version
node tests/golden.js --update             # rewrite the expected output
```

Each part also runs on its own, and every part with something to write back rewrites it under `:update` — all of them but `checks`, which compares nothing it stores. `test` runs them in order, cheapest first, so a formatting slip or a stale declaration fails before a full round of Hugo builds rather than after.

The golden runner comes last for a second reason: `npm run <script> -- <flags>` appends to the *end* of the script, so that is the only position from which `npm test -- --hugo=latest` reaches the runner. Reordering the chain drops the flag on whatever ends up last instead, without saying so.

```bash
npm test -- --build=minimal
node tests/golden.js --build=minimal
```

The first also runs the checks and the SBOM comparison; the second is the runner alone, which is what you want while iterating on one case. Flags reach the runner directly; through `npm` they have to follow a `--` separator first. The examples above use the runner, being the shorter of the two.

Version selection asks [hvm](https://github.com/jmooring/hvm) for the executable, fetching the version first if it is not cached. `min` comes from the theme's `theme.toml` and `latest` is resolved by hvm; the `standard` edition is always used, which is enough because the theme uses no Sass. `HUGO_BIN` overrides the lookup entirely, which is what CI uses.

### Cases, sites, axes

A **case** says what to build and how deeply to check it. A **site** is content plus the configuration it needs to be itself. An **axis** is a dimension of configuration whose values are config directories. Most cases are one site in one configuration; some vary an axis and produce a result per combination; some spell out several builds that share one output tree.

```yaml
# tests/cases/url-permutations/case.yaml
site: url-permutations
environment: testing

axes:
  urls:
    - relative
    - absolute
    - ugly
```

One content set, one result per mode. `urls` is a directory per value under `tests/axes/`, and adding another mode is a directory and a name:

| Value | Settings | A link renders as |
|---|---|---|
| `relative` | `relativeURLs` set to `true` | `./first-page/index.html` |
| `absolute` | `relativeURLs` set to `false`, subdirectory `baseURL` | `/subdir/first-page/index.html` |
| `ugly` | `uglyURLs` set to `true` | `/first-page.html` |

A site name ending in `@theme` resolves against the theme checkout rather than `tests/sites/`, so `docs@theme` is the theme's own documentation, built in place and always matching the code under test. It also settles who supplies the theme: a site inside the theme resolves it itself, a fixture is handed it by the runner.

### The layers

| Layer | Asserts |
|-------|---------|
| Build | exits cleanly, and emits no `WARN`/`ERROR` outside a baseline |
| File set | exactly the expected files were generated — nothing missing, nothing extra |
| Content | every file identical to the stored expectation, byte for byte bar line endings |

Layers are cumulative. A case declares how deep with `layer`, defaulting to `content`, so it opts down rather than up and says why when it does. The theme's own sites stop at the file set: a content baseline over the whole documentation churns on every prose edit and would be read by nobody.

A result is stored under `tests/expected/<case>/`, named after the layer that put it there — `files.txt` for the file set, `content/` for the content beside it.

### Builds that belong together

Some results are not one Hugo build. `github` is the docs with the exampleSite beneath them, which is what GitHub Pages actually serves. Built separately, nothing checks the links running between them.

```yaml
# tests/cases/github/case.yaml
layer: files

builds:
  - site: docs@theme
    environment: github

  - site: exampleSite@theme
    environment: github
    dest: exampleSite
```

`dest` says where in the shared tree a build writes. The builds run in the order written, and the result is compared once, as a whole.

### Configuration

Hugo reads one config directory, and only `_default/` and `<env>/` beneath it, so a site's own configuration cannot be layered onto from outside. The runner assembles a directory instead: the site's `_default` copied verbatim, and the environment and the build's axes merged into a single `<env>/hugo.json`.

Copying `_default` rather than parsing it is deliberate — that is where the filename convention gets awkward, with language-suffixed names and `module.yaml`, and copying leaves all of it with Hugo.

An environment resolves in the site's own `config/` or in `tests/environments/`. A site answers for itself where it can; this repository answers for sites that have none. `testing` is held in both places — the theme keeps a copy per site so `hugo -e testing` works by hand — and the runner aborts if the copies ever stop agreeing.

### Reference versions

The file-set and content layers only run when Hugo is `path` or `latest`. On a pinned older version — `--hugo=min`, `--hugo=v0.141.0` — only the build layer runs, and the run says so.

That is not laziness. Hugo legitimately changes what it emits between releases: v0.141.0 writes a `search/index.print.html` for the exampleSite that v0.165.0 does not. Comparing stored output across the version matrix would be asserting something false, and the failure would be noise rather than signal. What the older versions still prove is the thing that actually matters for a declared minimum — that the theme builds cleanly and without new warnings.

`--update` refuses to run from a non-reference version, so a baseline cannot be regenerated from the wrong Hugo by accident.

### Why byte comparison works

Hugo's output is deliberately not reproducible by default — cache-busting hashes differ per build. The `testing` environment turns that off (`disableAssetsBusting`, `disableGeneratorVersion`, `disableHugoGeneratorInject`, minification off), which is why almost every case names it.

A site does not repeat those switches. Its own configuration describes the site; reproducibility comes from the environment, in one place rather than one per site.

### Updating expected output

```bash
node tests/golden.js --update
```

> **The resulting diff *is* the test result.** Read it before committing. An unreviewed snapshot update turns the suite from a safety net into a rubber stamp.

### Warning baselines

Any `WARN` or `ERROR` fails a run unless listed in a baseline, most specific last:

| File | Scope |
|------|-------|
| `tests/warnings.txt` | theme-wide, mostly Hugo deprecations |
| `tests/sites/<site>/warnings.txt` | what a site's own content provokes |
| `tests/cases/<case>/warnings.txt` | what a configuration provokes |

Each sits beside the thing it describes. A site's file is checked against the build of that site, so what the docs provoke applies wherever the docs are built — including inside the `github` sequence. Each line is a substring; a warning containing it is accepted.

These files are a record of known outstanding work, **not a place to silence noise**. Adding a line means consciously accepting a defect. Delete a line as soon as the underlying issue is fixed, so a regression fails the suite again.

`tests/warnings.txt` currently records the Hugo APIs the theme still relies on that have been deprecated in 0.156–0.158, at both template and configuration level. None break a build yet; all of them will when Hugo removes the API.

### Duplicate IDs

A generated ID (`R-…`) that occurs twice in one HTML file fails a run, on `--update` too. `tests/sites/<site>/ids.txt` accepts known duplicates the site provokes; each line is a substring of the reported `<file>: <id>`. Like a warning baseline, it records outstanding work: delete a line once the duplicate is gone.

### Books

Every directory a build writes with the theme's `epub` output format is checked for being a sound book, on `--update` too, whatever the layer: its files are well-formed XML, the package lists each of them, no link or image leads nowhere, and no ID occurs twice in a file. `tests/sites/<site>/epub.txt` accepts what a site provokes, each line a substring of the reported `<directory>/<file>: <problem>`.

This is no replacement for [EPUBCheck](https://www.w3.org/publishing/epubcheck/), which also knows which element may be where but needs Java. Run it by hand on a [packed book](#epub) after a change to what a book holds. How a book looks in a reading app is nothing a test can tell.

### Adding a case

```bash
mkdir -p tests/sites/yoursite/config/_default tests/sites/yoursite/content
# write config/_default/hugo.yaml — about the site, not about determinism
mkdir -p tests/cases/yoursite
# write case.yaml: site: yoursite, environment: testing
node tests/golden.js --build=yoursite --update
```

Review the generated `tests/expected/yoursite/` and commit site, case and output together. If a site needs hundreds of pages, it is testing the wrong thing.

A site is served from a webserver **and** from the file system, which is `baseURL` set to `/` and `relativeURLs` set to `true` in its `config/_default/hugo.yaml`. That is the portable mode — no host baked into a page, every link resolved against the page carrying it — so a baseline records what the theme generated rather than where a fixture pretended to live. Only a case that is *about* URL generation departs from it, and says so in its own configuration: `url-permutations` varies exactly this on the `urls` axis.

`--build` matches a path prefix, so a case name runs everything in it and a combination runs the one. Asking for something that does not exist prints what does, which is the quickest way to check:

```bash
node tests/golden.js --build=?
```

`--update` on a full run also prunes: a stored result no case produces any more is deleted rather than left behind.

### Formatting

```bash
npm run format          # is the tree formatted?
npm run format:update   # format it
```

Prettier is pinned to an exact version in `package.json` rather than left to whatever each editor carries, because an unpinned formatter reformats someone else's lines on every save. `test` runs the check first, so the pin is enforced rather than merely recorded. The configuration and its exclusions match the theme's, so both repositories format alike.

### Checking the runner

```bash
npm run checks
```

The suite's own machinery has logic worth pinning — a merge that has to match Hugo's, a filename convention with a surprising unwrap rule, and a dozen validations whose whole job is to abort. Building sites does not exercise any of it: a merge bug surfaces there as a wrong baseline, and an abort that never fires surfaces as nothing at all.

The same run also checks the theme's dependency declaration against the vendored tree, for the same reason — nothing else would notice it going stale. It packs a small book with the [EPUB](#epub) tool as well, as a finished book is nothing a build writes.

### Checking the SBOM

```bash
npm run sbom          # is the committed document what the declaration renders?
npm run sbom:update   # rewrite it
```

The theme declares every third-party resource it vendors in `docs/data/relearn/thirdparty.toml`, and `sbom.cdx.json` at the theme root is generated from it. The declaration lives over there because it describes what the theme ships; the generator lives here because it is tooling.

Generation refuses while the declaration and the vendored tree disagree in either direction — a directory holding files no component claims, or a component claiming paths that no longer exist. That drift is also what `npm run checks` reports, so a vendored update with no entry fails whichever of the two you reach first.

The document is deterministic: regenerating it produces the same bytes, because the serial number is a UUIDv5 over a digest of the document itself and the timestamp is the release date from `CHANGELOG.md`, rather than a random UUID and the clock. That is what makes a plain comparison meaningful, and what lets the release workflow regenerate the file after it has stamped the new version.

---

## Screenshots

Regenerates the images of the theme: the hero image, the demo screenshot and thumbnail in `images/`, the `featured.png` previews on the docs' shortcode pages, the screenshots and example images other docs pages show, and the pictures of the sites in the showcase.

```bash
npm ci                                    # full install — needs puppeteer
npm run screenshots                       # serves the docs itself on port 3132
npm run screenshots -- --base=http://localhost:1313   # use a running server
npm run screenshots -- --port=3140        # serve on a different port
npm run screenshots -- --only=demo,shortcodes/tabs   # capture the named shots only
npm run screenshots -- --help             # list the shots and the files each one writes
```

Every image is a shot declared in `tools/screenshots/shots.js`: the page, the files to write into the resolved theme checkout, the viewport with its pixel ratio, the variant, what is open (the sidebar flyout or a topbar flyout like `toc` or `more`), the scroll position of each scroller, the section of the screen to keep, elements to frame with a label, and changes of the docs' configuration or data files. The comment at the top of that file describes each parameter. A new image is a new entry there; a new shortcode gets its preview without one.

A shot that changes the docs' configuration or data gets a Hugo server of its own, on the ports after `--port`. A configuration change goes in Hugo's `HUGO_…` environment variables. A data change goes into a temporary copy of the docs' configuration directory, whose first `data` mount holds the changed files; the docs themselves stay untouched. A shot of another site's page, like those of the showcase, takes the page as its owners made it.

The hero image shows the theme on a laptop, a tablet and a phone, seen straight on and with a transparent background. The scene in `tools/screenshots/showcase/` draws the devices in plain HTML and CSS, so the repository holds all it takes to render it again, and no licensed mockup is involved.

Every capture starts with fresh browser storage, so a page of the docs shows in English, with an empty search and no visited marks but its own.

`--only` takes shot names, separated by commas; a shot of a docs page is named by the page's path below `content`, like `shortcodes/tabs`. A name that matches no shot stops the run and lists the ones there are.

A shot that fails does not stop the run; the failed ones are listed at its end, and the run exits with an error.

Port 1313 is never a default here — that belongs to your own dev server.

---

## Font versions

Every component in the dependency declaration wants a `version`, and a font arrives without one: no manifest beside it, nothing in the file name, and the distributor numbering their packaging rather than the font — Google Fonts serves Roboto Flex out of a `v30` path while the font inside says 3.200.

The number is in the file, in `head` and in the `name` table, and both survive subsetting and conversion to WOFF2. So read it rather than declaring the component without one:

```bash
npm run fontversion                  # every font under the theme's assets/fonts
npm run fontversion -- a.woff2 b.ttf # named files instead
```

Output is grouped by directory, because that is the unit a component declares — a directory whose files disagree has no single version to put on it, and the run says so and exits non-zero.

Both fields are reported and neither is presented as the answer, because neither reliably is. `head.fontRevision` is a fixed-point number a foundry may use however it likes: Roboto Flex agrees with itself, while Font Awesome's reads 899.012 and only its name string mentions the 7.3.1 the declaration carries. Choosing between them stays a person's job.

No font library is involved, and none is installed. A WOFF2 keeps its tables as one Brotli stream, which Node decompresses on its own, and the two tables this reads are never among the transformed ones.

---

## Font weights

The theme asks for the weights most fonts carry — 400 for body text, 500 for medium text, 700 for bold, 300 for large titles — so a site that swaps the font gets what it expects. Roboto Flex is meant to look lighter than that, so the vendored files are told to answer each request with a lighter design:

| requested | 100 | 300 | 400 | 500 | 700 | 1000 |
| --------- | --- | --- | --- | --- | --- | ---- |
| drawn     | 100 | 200 | 300 | 400 | 700 | 1000 |

Run it after every update of the font, before vendoring the files:

```bash
npm run fontweight                  # every file under the theme's assets/fonts/robotoflex
npm run fontweight -- a.woff2       # named files instead
```

Only `fvar`, `avar` and `STAT` change; outlines and advances stay as they were. A file already shifted is left alone, and one whose weight axis looks like neither the original nor the shifted one is refused and the run exits non-zero.

The shift lives in the font rather than in a `"wght"` in `font-variation-settings`, because that is inherited and beats `font-weight` on every element below it, so styles that only set a weight would stop working.

No font library either. The three tables touched are never transformed, so they are rewritten inside the decompressed stream and the file is compressed again around them.

---

## Chroma styles

Each `chroma-*.css` of the theme names the `hugo gen chromastyles` command that generated it in its first line. The tool runs that command with the Hugo at hand and adjusts the output to the variants using it, as listed in `ADJUSTMENTS` in the tool and recorded in each file's `Adjusted by hand` line.

Regenerate in two commits, so each step can be reviewed by itself:

```bash
npm run chromastyles -- --generated     # Chroma's output only; commit it
npm run chromastyles                    # the adjustments on top; commit them
npm run chromastyles -- relearn-light   # named styles instead
```

A new adjustment goes into `ADJUSTMENTS`, never into the file alone, or the next run drops it.

## Vendoring

Checks the theme's vendored components for updates, and vendors them:

```bash
npm run vendor                         # every component with a purl, and its state
npm run vendor -- --outdated           # the updates to propose, as JSON
npm run vendor -- Mermaid              # vendor the update of Mermaid's group
npm run vendor -- Mermaid 12.4.1       # vendor one component at a named release
npm run sbom:update                    # after vendoring
```

Everything is read from the theme's dependency declaration, whose header documents the keys involved: the `purl` says where releases are listed - npm or GitHub - and `scope`, `range`, `follows`, `source` and `postprocess` steer the rest. Components joined by `requires` or `extends` are updated together.

Vendoring refreshes the files a component already has and writes the new `version` and `purl` into the declaration. A vendored file takes the file of the release at the same path below the component's claim, or the one file whose path ends that way. Which files a component ships stays a choice made by hand: a file new upstream is not picked up, and one the release no longer holds aborts the run with nothing written. A `patched` component is refused unless a `postprocess` script restores its patch. A `google-fonts` component is vendored only once Google Fonts serves the release: the version is read from the `head` table of what it serves, and has to equal the release's.

A `GH_TOKEN` or `GITHUB_TOKEN` lets the release links of npm components point to GitHub; without one they point to npm.

The theme's `vendor-update` workflow runs the check weekly. Every update gets an issue listing the releases since the vendored one, and one that can be vendored a pull request closing it.

---

## Building a site

Builds a site that is not part of the suite - a user's site reported in an issue, say - with the theme and a chosen Hugo, so its output and timings can be compared between theme versions or Hugo releases.

Install it once as a global command; it links to this checkout, so it always runs the current state:

```bash
npm install -g .
```

Then run it from the site's directory, the one holding `content/`:

```bash
test-hugo           # newest Hugo release
test-hugo min       # the theme's declared minimum
test-hugo 0.141.0   # one specific version
```

Without installing, `npm --prefix <path to this repository> run test-hugo -- <version>` from the site's directory does the same.

The theme is looked for in the parent directory, a `hugo-theme-relearn` sibling or one level further up, and the site's own `themes/`. The Hugo version is selected with `hvm use`, which writes an `.hvm` file into the site.

The site is built with the theme's `testing` configuration layered on top of its own, so the output is deterministic. A site keeping its configuration in a directory gets a copy of that environment written into it.

Output goes to `public.<theme version>+hugo.<hugo version>/` inside the site, together with a `metrics.log` holding Hugo's log and template metrics, and a `dir.log` listing every generated file. Two such directories diff directly.

---

## EPUB

Makes a book of the files the theme's [`epub` output format](https://mcshelby.github.io/hugo-theme-relearn/configuration/sitemanagement/outputformats#epub-support) writes, which Hugo can't zip. It takes the directory they were built into or the address of a running server:

```bash
npm run epub -- ../my-site/public/story/epub story.epub
npm run epub -- http://localhost:1313/story/epub/ story.epub
```

Paths are relative to the directory the command is called from. What the book holds and how it looks is decided by the theme; the only thing changed here are Mermaid diagrams, which need a browser to be drawn and become pictures. One that can't be drawn keeps its source and is listed at the end.

---

## CI

**This repository has no workflows.** It holds one composite action, `run-test`, which the theme's `test-execution` calls; nothing here triggers a run. The theme's build and release actions live with the theme, because they address its working tree directly.

| Workflow | Where | Trigger |
|----------|-------|---------|
| `test-execution` | theme repo | push, PR, nightly, dispatch, `workflow_call` |

`test-execution` never releases, deploys or publishes anything. The `workflow_call` trigger exists solely so `version-release` can gate on it.

### One driver

A single run tests the pair, and it happens in the theme repository — so **nothing you push here triggers anything**.

A change spanning both is pushed here first and to the theme second, which is what makes the pairing work: by then the branch the theme's run looks for exists. The other way round, that run pairs against infra `main` and can pass while testing half the change. A change with no theme counterpart triggers nothing at all — start a run by hand from the theme's Actions tab and name the branch in `infra_ref`.

The workflow is thin: it does its checkouts and hands off to the **`run-test`** composite action, which owns the actual procedure — resolving the Hugo version, installing Hugo and Node, installing dependencies and running the suite. Tool versions and install flags therefore exist in exactly one place. It takes `theme_dir`, `infra_dir` and `hugo` (`min`, `latest` or an explicit version); Node comes from `.nvmrc`. With `hugo: min` it reads the minimum out of the theme's own `theme.toml`, so the declared minimum is what actually gets tested.

That is also the boundary between the repositories: the workflow file always comes from the theme at the ref being tested, so triggers, the matrix and the lookup are a **theme** change, while what happens inside a run is an **infra** change, picked up from the paired branch.

### Everything goes through the checkout

`run-test` is not pinned to `@main`. `test-execution` resolves a branch first, checks this repository out at that ref, and then references the action by path — `./infra/.github/actions/run-test`.

That is partly a correctness choice and partly the only option available: GitHub does not allow expressions in `uses:`, so `@${{ steps.pick.outputs.ref }}` is impossible. Going through the checkout means the branch chosen applies to the action as well as to the code, so a matching branch pair is genuinely testing both halves of itself — including its own version of the test procedure.

`./` in a `uses:` is resolved against `$GITHUB_WORKSPACE`, not against the workflow's own repository — which is what makes this legal at all. `test-execution` checks the theme out into `theme/` and still reaches `./infra/.github/actions/run-test`.

The lookup itself cannot be factored into an action, because resolving the ref is precisely what determines which checkout the action would come from.

The nightly run builds against the latest Hugo release. Hugo breaks themes on its own schedule; this is how that gets found in CI rather than in an issue report. It lives in the theme repository with everything else, and fires only on that repository's default branch, as scheduled runs always do.

### Tokens

The theme's workflows only ever read from this repository, so the default `GITHUB_TOKEN` suffices. No personal access token or stored secret is needed — while both repositories are public, which is what makes a cross-repository checkout work without one.

---

## Git hooks

There are none here. The theme's `post-commit` hook acts on the theme repository, so it lives there in `hugo-theme-relearn/.githooks/` — a fresh theme clone then stamps versions correctly without needing this repository checked out at all.

---

## License

MIT, matching the theme.
