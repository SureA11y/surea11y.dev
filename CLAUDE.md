# surea11y.dev — project context

The docs and rules site for `@surea11y/core`. Scaffold only as of 2026-09-16 —
Astro + `@astrojs/react`, design tokens wired in. As of the same day it also
has: a nav/page shell (`BaseLayout`/`SiteNav`, one stub page per IA section),
Overview turned into a section-index landing (badges + a card grid linking
the other six sections), a real Rules catalog + generated rule pages (145 as of core 1.14.0)
(see `scripts/generate-rules-data.cjs` below), and `design_system` React
components wired in where real content maps to them (copied into
`src/components/design-system/` — see below). All seven IA sections have
real content now, including both pieces of net-new prose the IA doc calls
out (the real Overview page, and a "How rules are organized" page under
Rules at `/rules/organization/`) — see "Where things come from" and
"Next steps" below for how each was written.

## Where things come from (all sibling directories on this machine)

- `../internal-notes/docs-site-architecture.design.md` — the full site IA:
  seven sections (Overview, Getting Started, Rules, Configuration, Results &
  Reports, Conformance, Troubleshooting), each mapped to a specific source
  doc, plus what's explicitly GitHub-only and excluded from the public site.
  Read this first. (`internal-notes` is a private repo.)
- `../core/docs/RULE_CATALOG.md` — one row per rule (id, title, WCAG SC,
  level, confidence, severity) plus description/applicability/expectation.
  Generated from the compiled engine; regenerate via
  `cd ../core && npm run docs:rule-catalog` if it looks stale — check
  `../core`'s git log, this file may have moved on since 2026-09-16.
  `scripts/generate-rules-data.cjs` (below) does **not** parse this file —
  it pulls the same catalog fields straight from `core.getChecksCatalog()`
  and each rule's JSDoc, the same API this doc's own generator calls.
- `../core/docs/RULE_EXAMPLES.md` — one verified `Passed`/`Failed` (or
  `Flagged`/`Not applicable` for manual rules) example pair per rule, all
  of them. Hand-curated, not generated; since core 1.10.0 core's CI runs
  every example against the engine (`rule-examples:outcomes:check`). This one *is*
  parsed (`scripts/generate-rules-data.cjs`) — it's the only source for the
  example pairs, there's no API for them. Format variations the parser
  handles: one to five examples per rule (`manual-review` has one; a rule
  with a tiered outcome adds a third, `Flagged (cantTell)`;
  `form-control-programmatic-label-quality` has three `cantTell` cases, so
  four; `resize-text-content-loss` has five); an annotation
  after the bold heading (`duplicate-id`) is dropped; a qualifier inside it
  (`**Passed (in a browser)**`, `**Flagged (cantTell) (at 320 CSS pixels
  wide)**`, since 1.18 also at 640) becomes an example `context`, mapped to a
  translated label via `EXAMPLE_CONTEXT` and `rulePage.exampleContext.*` —
  an unknown qualifier fails the generator rather than being dropped.
- `scripts/generate-rules-data.cjs` — writes `src/data/rules.generated.json`
  (one entry per rule: catalog fields + applicability/expectation + example pairs +
  `relatedRuleIds`, computed by stripping a rule id's last hyphen segment
  and grouping ids that share the remainder). `npm run docs:rules` to
  regenerate, `npm run docs:rules:check` to verify it's current — same
  committed-artifact relationship as the tokens/components below. Reads
  the installed `@surea11y/core` package (the pinned devDependency, via
  `require.resolve`), never a `../core` checkout, so the site's rule text
  always matches a release; it ships `src/checks`, `src/core.js` and
  `docs/`. Reads three JSDoc tags
  from each rule module (since core 1.17 that includes a variant, a module
  with `from` and `config` instead of `runInPage`, such as
  `target-size-enhanced`): `@applicability`, `@expectation` and `@reports`
  (since core `d7b4725`, after 1.9.0: the fields a rule's findings carry
  in `data.details`, one `- ` line each). `@reports` renders on rule pages
  as "What a finding reports", with a note that those fields aren't a
  stable contract apart from `reasonCode`, linking to the Output schema's
  `#occurrence`. A locale whose rule overlay has no `reports` yet shows
  the English list marked `lang="en"` (`reportsLang` in `localizeRule`).
  Since core 1.10.0 it also carries a rule's `margin` (`meta.margin` from
  the catalog: `measure`, `unit`, `limit`), shown on the five rule pages
  that report one as a "Margin." line linking to the Output schema's
  `#margin`; unlike `@reports`, that is a stable contract.
  Since core 1.14.0 it also writes `src/data/rules.review.generated.json`:
  each rule's "How to check" steps per `cantTell` reason code (`meta.review`
  keys, in order; since core 1.15 the steps live in core's procedures, and
  the codes are read from `src/procedures/registry.js`'s `variants`, in
  their order), in every locale core ships a review dictionary for,
  read through core's own `howToCheckFor` — so no overlay translates them.
  Rule pages render them as "How to check" (`#how-to-check`, one `<h3>`
  per code, `#how-to-check-<code-in-kebab-case>`), after the examples. The
  Japanese text is normalized at generation (no spaces next to Japanese,
  full-width parentheses except in a call like `blur()`): core's `ja`
  review dictionary is written spaced, which `check:typography` rejects.
  Only the steps are shown, not the `@reason-codes` meanings (English-only
  in core) — a deliberate scope choice.
  Since core 1.20.0 it also writes `src/data/rules.severities.generated.json`:
  each rule's severity levels (`severities` from `getChecksCatalog({ locale })`:
  severity, key, reason codes, and `when`/`why` in every locale core ships,
  Japanese unspaced as above). Rule pages render them as "Severity"
  (`#severity`, after "What a finding reports"), and the "Severity" fact links
  there; no overlay translates them.
  `scripts/generate-locale-data.cjs` reads core's `getLocaleCoverage()`
  (a supported export since 1.10.0) from the same package. Both
  `docs:rules:check` and `docs:locales:check` run in CI, so a core bump
  (Dependabot) fails until `npm run docs:rules && npm run docs:locales`
  is run and any outdated translations are updated. See
  `internal-notes/surea11y-dev-a11y-ci.design.md` §8.1, decision 4.
- **Configuration, Results & Reports, Conformance, and Help are
  each split into per-topic subpages**, not one long page: every section
  index (`/configuration/`, `/results-reports/`, `/conformance/`,
  `/help/`) has its own real intro content — one `.jsx`
  component per section (`ConfigurationContent.jsx`,
  `ResultsReportsContent.jsx`, `ConformanceContent.jsx`,
  `HelpContent.jsx`, distinct from and much shorter than the
  per-topic subpage components below, same naming convention as
  `GettingStartedContent.jsx`), one `<h2>` per subtopic with a real
  paragraph explaining what it covers and why a reader would want it, not
  just a link teaser — plus `SectionMenu.astro` underneath (a generic
  `sections: {href, label}[]` local-nav menu, repeated on every subpage of
  that section so switching topics never dead-ends back through the index
  — same reasoning and the same non-color-only active-state cue,
  `aria-current` + bottom border, no font-weight, as `SiteNav` and the
  Getting Started menu below). This started as a one-line teaser + menu
  and nothing else; the user flagged that as too bare — an index page
  that's just a menu under one sentence doesn't orient or sell the section,
  it just routes. Rewritten with real per-topic paragraphs, and pushed to
  explain the *value* of each topic (why you'd reach for it, what it saves
  you), not just describe its contents — per explicit voice feedback: this
  site is also selling the tool, not just documenting it, so index prose
  shouldn't read cold. Stayed inside the locked brand voice doing it
  (`../branding/CLAUDE.md`): plain and certain, sells through
  specificity and confidence, never through hype words like "empower" or
  "solutions." Each subpage's content lives in its own `.jsx` component
  (never raw `.astro` markup — see the whitespace-bug note below) with the
  section's original H2 becoming that page's `<h1>` and every descendant
  heading promoted one level (H3→H2, H4→H3) to keep a valid hierarchy.
  Section data lives in `src/data/{section}Sections.ts`.
  This started as one long page per section (each built as a near-verbatim
  drop-in from source docs, described below); split later once the pages
  were confirmed too long to navigate, same alfa.siteimprove.com-inspired
  pattern as Getting Started's own split.
  - `/configuration/` ← `ENGINE_OPTIONS.md` + `PACKS.md` + `CI_INTEGRATIONS.md` +
    `I18N.md` → `EngineOptionsContent.jsx` (`/configuration/engine-options/`),
    `PacksContent.jsx` (`/configuration/packs/`),
    `CiIntegrationContent.jsx` (`/configuration/ci-integration/`),
    `LocalesContent.jsx` (`/configuration/locales/`). `PACKS.md` (core 1.11)
    postdates the IA doc, which has no place for it; it went under
    Configuration as its own subpage, second in the menu, because a pack is
    passed in `engineOptions.packs` and chosen with `engineOptions.profile`.
    The page covers using a pack (Node, the browser bindings, Cypress's
    plugin, test-matchers, the CLI, a page of your own), what a scan reports,
    a skipped pack, and writing one with `surea11y-pack new` (names,
    profiles, checklist items, messages, tests, publishing), with the
    bindings' `examples/acme-policy-pack.js` as the running example. How to
    write a rule's `runInPage` stays on GitHub (`RULE_AUTHORING.md`,
    `PACKS.md`): rule authorship is GitHub-only by the canonical-source rule
    below. Engine options keeps a short "Packs" section linking to it.
    `I18N.md`'s "Notes on individual locales" (per-language translation
    terms for the engine's dictionaries) is contributor-facing too and stays
    off the Locales page. One deliberate
    deviation from the IA doc's literal text: it names only `I18N.md`'s
    "Adding your language" section as excluded (contributor-facing), but
    the very next H2, "Maintaining the locales" (`npm run
    i18n:sync`/`i18n:check`/`i18n:report` as repo-maintainer commands), is
    the same class of content — nothing an `@surea11y/core` *consumer*
    could run without `core`'s own source checked out — so it's left off
    the site too, on the same reasoning the IA doc used for its neighbor,
    not because the IA doc said to. Worth confirming this reading is
    right. Also referenced from `ENGINE_OPTIONS.md` but never classified
    anywhere in the IA doc: `API_STABILITY.md` — not imported, linked to
    GitHub as a fallback; flagging here since it's a gap in the IA doc
    itself, not a decision already made for it.
  - `/results-reports/` ← `OUTPUT_SCHEMA.md` + `REPORT.md` + `SARIF.md` +
    `EARL.md` → `OutputSchemaContent.jsx` (`/results-reports/output-schema/`),
    `HtmlReportContent.jsx` (`/results-reports/html-report/`),
    `SarifReportContent.jsx` (`/results-reports/sarif-report/`),
    `EarlReportContent.jsx` (`/results-reports/earl-report/`) — the biggest
    of these pages by far (~10 `DataTable`s, most of `OUTPUT_SCHEMA.md`'s
    type blocks as `CodeBlock`). The four source docs cross-reference each
    other; what were in-page anchors while this was one page
    (`#output-schema`/`#html-report`/`#sarif-report`/`#earl-report`) are now
    cross-page links to the corresponding subpage.
  - `/conformance/` ← `WCAG_CONFORMANCE.md` + `BASELINE.md` →
    `WcagMappingContent.jsx` (`/conformance/wcag-mapping/`),
    `BaselineContent.jsx` (`/conformance/baseline/`); the "How a
    composite's outcome is computed" table is a `DataTable`, and the
    baseline CLI transcript is a `CodeBlock` with the two real `surea11y
    scan` lines marked `command: true` (the `#` comment lines aren't —
    `CodeBlock` has no comment styling of its own, so they're just plain
    text, matching the source). One correction made while adapting, not
    just relinking: `WCAG_CONFORMANCE.md`'s own link to `RULE_CATALOG.md`'s
    composite table used the anchor `#composite-wcag-sc-rollup-rules-33`,
    but that file's heading currently reads "(34)" — the source doc's own
    link had gone stale. Check a doc's live heading before reusing one of
    its internal anchors, don't assume it's still accurate.
  - `/help/` ← `TROUBLESHOOTING.md` + `LIMITATIONS.md` →
    `FaqContent.jsx` (`/help/faq/`), `KnownLimitationsContent.jsx`
    (`/help/known-limitations/`); each FAQ entry's own `<h3>`
    promoted to `<h2>` on the split. What was an in-page
    `#known-limitations` anchor while both lived on one page is now a
    cross-page link from the FAQ subpage to the Known Limitations subpage.
    Section renamed from the IA doc's "Troubleshooting" to "Help" (route
    `/help/`, component `HelpContent.jsx`) — "Troubleshooting" reads as
    something-is-wrong even though half the content (FAQ) isn't.
  - Cross-reference rule used throughout every split above and reused for
    every other page's incoming links: a link into a doc that now maps to
    one of our own subpages points directly at that subpage, with a
    `#anchor` only if the subpage actually carries that `id`; a link into a
    doc the IA doc marks GitHub-only (`INTEGRATION.md`, `RULE_AUTHORING.md`,
    `POLICY.md`, `ACT_RULE_MAPPING.md`, `API_STABILITY.md`) points at
    `https://github.com/SureA11y/core/blob/main/docs/<file>.md` instead,
    keeping its anchor since GitHub renders those.
  - **Canonical source, formalized**: the site owns adoption, product
    usage, concepts, decisions, recipes, and stable reference for
    consumers; GitHub owns contribution, internal architecture, rule
    authorship, development process, and repo policy. The
    cross-reference rule above is this principle applied at the link
    level — a topic that stays on GitHub gets a real link plus a short
    description of what's there, never a bare filename standing alone.
    Audited the four highest-traffic entry points to a GitHub-only doc
    (`EngineOptionsContent.jsx`, `CiIntegrationContent.jsx`,
    `LocalesContent.jsx`, `FaqContent.jsx`, both languages) against this:
    every `${core}/docs/*.md` link in those eight files already carries
    an adjacent description, so no fix was needed there. Didn't extend
    the audit to the remaining ~15 files x 2 languages using the same
    `${core}` link convention — disproportionate for what a full sweep
    would likely find, given the sampled files were already consistent.
  - This content lives in `.jsx` files, not `.astro` pages directly, for a
    real reason: a plain `.astro` template silently drops the whitespace
    between a line of text and an inline tag (`<a>`/`<code>`) that starts
    the next line, instead of collapsing it to a space the way HTML/JSX
    normally would — invisible until you read the rendered text closely.
    JSX doesn't have this bug. Any future page with this much inline-linked
    prose should go straight to a `.jsx` content component rather than risk
    it in `.astro` markup.
  - Verification after every section split: `npm run build`, then a
    Node script (walk `dist/`, build the route set from
    `index.html`-containing directories, build an `id="..."` set per
    route, confirm every `<a href>` resolves to a real route and, if it
    carries a `#anchor`, that the anchor exists on the target route) — run
    per section, not just once at the end, since a mistake here is silent
    until audited.
- `../core/docs/INTEGRATION.md` (Standalone section, Pattern 3) plus each
  binding's own `README.md` — `../cypress`, `../playwright`, `../puppeteer`,
  `../selenium`, `../webdriverio`, `../cli`, all sibling directories here
  too — feed `/getting-started/`'s per-binding pages. Unlike every other
  content page, this one is **not** a near-verbatim drop-in: each binding
  README is 150-220 lines and the IA doc explicitly says to pull only
  "install + minimal usage" from each, leaving the rest (advanced builder
  options, TypeScript types, binding-internals sections) on that binding's
  own README/GitHub. Real install-time gotchas were kept where they
  directly affect the shown usage snippet (Playwright's separate
  browser-install step, WebdriverIO's BiDi-vs-classic-WebDriver performance
  note tied to the capability flag in its own example) — everything past
  "does this work" was cut. The "results is the engine's own native shape,
  not violations/passes/incomplete" differentiator, which every binding
  README repeats verbatim for its own standalone readers, is stated once
  on the `/getting-started/` index instead of seven times.

  **Page shape corrected after launch**: this started as one flowing page
  with anchor-linked subsections — the internal IA doc's stated reason was
  "closer to alfa's actual pattern," but checking the real
  `alfa.siteimprove.com/code-checker/getting-started/usage` page directly
  showed that premise was wrong: alfa uses a separate URL per framework,
  linked from a plain list, not one long page. Rebuilt to match: `/getting-started/`
  is now an index (Installation + shared Usage intro + a picker menu,
  `src/components/GettingStartedContent.jsx` + `SectionMenu.astro`),
  and each binding gets its own route
  (`/getting-started/{cypress,playwright,puppeteer,selenium,webdriverio,cli,standalone}/`).
  `SectionMenu.astro` (the generic component the other four sections'
  splits later reused — see above) repeats on every one of those pages
  (not just the index, unlike alfa) so switching bindings never dead-ends
  back through the index — confirmed with the user as a deliberate
  improvement, not an oversight. Data lives in
  `src/data/gettingStartedSections.ts` (menu entries) and
  `src/data/bindingUsage.jsx` (the 5 true bindings' install/usage/note
  content, spread as props into `src/components/UsageBindingSection.jsx`
  per page); CLI and Standalone don't fit that shape (extra output-sample
  block; several standalone paragraphs) and keep their own bespoke
  `CliUsageContent.jsx`/`StandaloneUsageContent.jsx`.
- `../core/README.md` grounds the real Overview page
  (`src/components/OverviewContent.jsx`) — the net-new content the IA doc
  calls for turned out to already be mostly written: the README's tagline,
  "Which package do I need?" table, outcome vocabulary, ACT-corpus
  verification numbers (since 1.12: 942 W3C test cases/59 rules/zero false positives), key
  principles, and Philosophy section are adapted, not invented. Left out
  deliberately: Installation/Quick Start (that's `/getting-started/`'s
  job, already built), the Documentation table (a sitemap of `core`'s own
  docs, redundant with this site's own nav), and everything
  contributor-facing (Project Structure, Building, Contributing, Security,
  Versioning, Maintainer, License). The four-outcome list uses
  `ResultBadge`, not `Tag` — results need the five-state
  colour+glyph+word treatment, `Tag` has no glyph and is documented for
  categories/filters, not results; this was a real mistake caught and
  fixed while writing the page, not a first-try decision.
- `../core/docs/RULE_TAXONOMY.md` grounds `/rules/organization/`'s "How
  rules are organized" (`src/components/RuleOrganizationContent.jsx`), the
  other net-new piece. This one genuinely needed adaptation, not a
  drop-in: the source is a rule-*authoring* doc (MUST/MUST NOT constraints,
  internal field references like `meta.type`/`data.visibilityFilter.targetSet`).
  Kept: automatic-vs-manual (what a reader needs to correctly weight a
  `fail` vs a `cantTell`), the family+intent rule-id naming convention
  (§1.2/1.3 — this is also literally the logic `computeRelated` in
  `scripts/generate-rules-data.cjs` implements, so this page is the
  reader-facing explanation of a mechanism the site already uses), and a
  light pass on WCAG facets linking to Conformance's fuller treatment. Cut
  entirely: target-set/tree-scope (§1.4) and mechanism-type (§1.5) — pure
  rule-authoring internals with no reader-facing payoff, same reasoning
  that keeps `RULE_AUTHORING.md` itself GitHub-only. Linked from
  `/rules/`'s intro paragraph, since nothing else on the site pointed to
  it.
- The design system lives in `../branding` (GitHub `rumoroso/branding`);
  `rumoroso/design_system` is an older, stale copy. "design_system" below
  means this repo.
- `../branding/tokens/*.css` — design tokens (colors, typography,
  spacing, motion, elevation, radius). Copied into `src/styles/tokens/`
  here; that's the source of truth, re-copy if it changes rather than
  editing the copies in this repo. `colors.css` was re-copied after
  design_system flipped its locked "dark is primary surface" brand
  decision to light-primary — see its `CLAUDE.md`'s Direction/Colour
  bullets. `:root` now carries the light-surface values by default;
  `[data-surface="dark"]` is the opt-in override (the terminal/`CodeBlock`
  stays on it unconditionally, deliberately, not via that attribute).
- `../branding/components/` — 18 React (JSX) components (`Badge`,
  `Button`, `Card`, `CodeBlock`, `Tag`, etc.), organized by category
  (brand/core/data/disclosure/feedback/forms/navigation/results). No
  `package.json` there — it's an exported design canvas (`.dc.html`
  sources, bundled JS, `guidelines/`), not an npm package — so components
  are copied into `src/components/design-system/`
  here (mirroring the same category subdirectories, so relative imports
  between components resolve unmodified) rather than depended on, same
  source-of-truth relationship as the tokens above. Copied in so far:
  `brand/Logo`, `brand/Icon` (a `Callout` dependency), `feedback/Callout`,
  `core/Badge`, `core/Card`, `core/Tag`, `core/CodeBlock`,
  `results/ResultBadge` (+ its `results/resultStates.js` data dependency),
  and `data/DataTable` — the rest come in as pages actually need them, not
  speculatively. `Badge`'s `tone` prop already speaks the engine's own
  outcome vocabulary (`pass`/`fail`/`unknown`/`advisory`), but `Card`'s
  `accent` prop is reserved for result states in tables/reports and must
  not appear on marketing/nav cards — see its own `.d.ts`. `Badge`'s
  `neutral`/`accent`/`accent2` tones always pair a white value-cell text
  with a *semantic* token (`--text-muted`/`--accent`/`--accent-2`), which
  resolves to a dark, on-light-surface color by default here (light is the
  default surface — see below) — that pairing is correct out of the box, no
  wrapper needed. Wrapping in `data-surface="dark"` flips those tokens back
  to their pale on-dark tones, which then fails the same white-on-pale
  contrast the old dark-default used to; avoid that wrapper for `Badge`
  unless the value cell's text color is also darkened to match.
  `pass`/`fail`/`unknown`/`advisory` are unaffected, they pin fixed
  `-on-light` colors regardless of surface. `DataTable`
  ("runs, pages, packages, rules") is for static listings; `ResultsTable`
  is the wrong component for the rule catalog — its `state` column means a
  scan *outcome*, not a property of the rule itself. `src/components/RulesTable.jsx`
  and `src/components/RulePage.jsx` are project-authored wrappers, not
  design-system copies — `.astro` frontmatter can't write JSX, so anything
  needing a `render`/composed-JSX callback (the catalog table's link/Tag
  cells, a rule page's tag row and example blocks) has to live in a real
  `.jsx` file. `DataTable` (since `branding` 78197e5) never clips: cells
  wrap with automatic layout, the table scrolls sideways below `minWidth`
  (36rem; the rules catalog passes 54rem), and the wrapper is a focusable
  region named by `label` or `caption` — so give every table one, in every
  language. Its focus ring is `.ds-data-table:focus-visible` in
  `global.css`; `BaseLayout` turns off inline code's `overflow-wrap:
  anywhere` inside tables so identifiers keep their column wide instead.
- `../branding/CLAUDE.md` — locked brand decisions (voice, naming,
  color meanings, type). Site copy and any new components should follow it.

## Navigation and layout

Rebuilt to match `alfa.siteimprove.com/code-checker`'s layout (not just its
per-topic content structure, matched earlier — the actual page shell): a
persistent left sidebar showing the full site tree, a right-hand "on this
page" table of contents, and breadcrumbs, replacing the earlier top-nav-bar +
horizontal-pill-menu-under-`<h1>` pattern (`SiteNav`'s section list and the
whole `SectionMenu.astro` component are gone).

- `src/data/siteTree.ts` — composes `sections.ts` (the 7 top-level entries)
  with the five existing per-section arrays
  (`gettingStartedSections`/`configurationSections`/`resultsReportsSections`/
  `conformanceSections`/`helpSections`) as children, keyed by
  section href. No new source-of-truth data. `Rules` gets one hand-picked
  child (`/rules/organization/`) rather than enumerating all 134 generated
  rule pages.
- `src/components/Sidebar.astro` — one `<details>` per top section used
  purely as a **toggle-state holder** (its `<summary>` carries no visible
  content, just an `aria-label`); the real `<ul>` of child links is an
  ordinary sibling shown via `.tree-section:has(details[open])
  .tree-children`, not nested inside `<summary>` (nesting an `<a>` inside
  `<summary>` is invalid interactive-content nesting). `open` is computed
  server-side from `Astro.url.pathname.startsWith(section.href)` — zero JS,
  consistent with the rest of this site.
- `src/utils/headings.ts` — `processHeadings(html)` runs on every page's
  rendered content (via `Astro.slots.render("default")` in `BaseLayout`,
  a real, current Astro API — verify the version in `package.json` before
  assuming otherwise if this ever looks stale) and regex-slugifies every
  `<h2>`/`<h3>` that doesn't already carry an `id`. Existing hand-authored
  ids (`filtering-by-wcag-version`, `rule-scoped-excludeselectors`,
  `top-level-result`, etc. — targets of real cross-page links elsewhere on
  the site) pass through completely unchanged; only headings with no id get
  one. `src/components/TableOfContents.astro` renders the result as a
  static link list; since the design refresh, `enhance.ts` marks the section
  being read (see "Design refresh").
- `src/components/Breadcrumbs.astro` — derived from `siteTree` and the
  current URL for every hand-written page automatically. The generated
  `/rules/[slug]/` pages aren't (and shouldn't be) in `siteTree`, so
  `[...lang]/rules/[slug]/index.astro` passes an explicit
  `breadcrumbLabel` prop, as does `[...page].astro` for the one registry
  page outside the tree (the accessibility statement).
- `src/layouts/BaseLayout.astro` now captures each page's own slotted
  content as an HTML string (`Astro.slots.render`), runs it through
  `processHeadings`, and re-renders it via `set:html` alongside `Sidebar`/
  `Breadcrumbs`/`TableOfContents` in a responsive CSS grid (`.shell`,
  single column below 900px with a native `<details>` drawer for the
  sidebar, sidebar column from 900px, TOC rail added from 1200px — no JS
  at any width). The repeated `h1`/`h2`/`h3`/`p`/`li`/`code` style block
  every page used to carry is centralized here under `.prose :global(...)`
  — **any selector in `BaseLayout`'s own `<style>` that targets content
  arriving through `set:html` must use `:global()`**, since Astro's
  `data-astro-cid-*` scoping is baked in per source file before
  `slots.render()` ever captures the string; a page's own scoped selectors
  (e.g. the homepage's `.section-card`) still work unmodified since their
  scope attribute travels with the markup.

## Languages (i18n)

English at the root, every other language under its own prefix (`/es/…`).
Reworked from a hard-coded English/Spanish pair into an N-language setup
ahead of adding French, German and Japanese — one list of languages, one
route file per page shape instead of one per page per language, and English
fallback for anything not yet translated.

- `src/i18n/locales.ts` — the one list of languages (`code` + the
  language's own name, shown in the switcher). Everything else reads it:
  Astro's `i18n` config and the sitemap in `astro.config.mjs` (imported
  straight from the `.ts`), routes, the switcher, hreflang, `localizeLinks`.
- `src/i18n/paths.ts` — the URL scheme in one place: `localizePath`,
  `splitLocale` (the layout and nav derive the locale from the URL with it,
  not `Astro.currentLocale`), `localeStaticPaths` for `[...lang]` routes.
- Routes: `src/pages/[...page].astro` builds every entry of the page
  registry `src/data/pages.ts` (href, English title, content component or
  binding key) once per locale — adding a page is a registry entry plus
  its content component, no per-language route files. The homepage and the
  rules catalog/rule pages keep their own markup under `src/pages/[...lang]/`.
  `from/[source]` (referral redirects) is untouched.
- Strings: `src/i18n/<code>.json`, loaded automatically by `t.ts`.
  English source text for nav labels and page titles stays in the data
  files (`sections.ts`, `*Sections.ts`, `pages.ts`); translations of it go
  in the locale's dictionary as `nav:<href>`, `nav:<href>:description`,
  `page:<href>:title`, `page:<href>:description` (read via `tOr`). A label
  that's the same in every language (Cypress, CLI) is still listed in the
  locale's file, so "present" always means "reviewed".
- Prose: `Name.jsx` is English, `Name.<code>.jsx` its translation, with the
  same exports; `src/i18n/content.ts` picks the file. Rule prose:
  `src/data/rules.i18n.<code>.json`, merged by `localizeRule`.
- **Untranslated pages build anyway**, in English: the route passes
  `contentLocale="en"` to `BaseLayout`, which marks the content
  `lang="en"` (the chrome stays in the reader's language), shows a short
  "not translated yet" `Callout`, points `canonical` at the English page,
  and leaves the locale out of that page's hreflang set. Title and
  description follow the content's language, so nothing reads as a
  translated heading over English prose. Rule pages decide per rule.
- The language switcher is a plain link while there are two languages and
  a no-JS `<details>` menu from three on (tested with a throwaway `fr`
  entry, then removed).
- Lists of links joined in running text use `Intl.ListFormat`
  (`UsageBindingSection`), not a translated "and" — punctuation differs by
  language.
- Heading slugs (`src/utils/headings.ts`) fold Latin accents and keep any
  other letter, so Spanish/French/German headings get readable ids
  (`como-funciona`, not `c-mo-funciona`) and Japanese ones get non-empty
  ids. This changed every auto-generated Spanish id once; nothing on the
  site linked to the old ones (link audit clean).
- `npm run i18n:check` — per-locale coverage (interface strings, nav/page
  titles, content pages, rule pages) and hard errors for unknown keys,
  mismatched `{placeholders}`, a translation whose exports differ from the
  English file, or a rule overlay that doesn't match the catalog.
  `--strict` also fails on anything missing; `--locale=fr` narrows it.
  On Node < 22.18 it can't load `locales.ts` (`ERR_UNKNOWN_FILE_EXTENSION`);
  run `node --experimental-strip-types scripts/check-i18n.mjs` instead.
- Outdated translations: `src/i18n/translation-sources.json` holds, per
  locale and unit (`content:components/FaqContent`, `string:<key>`,
  `rule:<id>`), a fingerprint of the English each translation was made
  from; `i18n:check` lists units whose English has changed since, and
  `npm run i18n:mark` records a unit as current after updating it (see
  README "Keeping translations current"). Logic shared in
  `scripts/lib/i18n-units.mjs`. Baseline recorded 2026-09-28 with every
  translation current (git history showed no English-only change after any
  Spanish file was written).
- `npm run check:links` — the post-build link/anchor audit described
  above, now a script; also flags a localized page linking out of its own
  locale (links carrying `hreflang`, i.e. the switcher, are exempt).
- `npm run check:meta` — post-build: every page (except `/from/`
  redirects) has a meta description of its own, matching its `og:` and
  `twitter:` descriptions, unique within its locale, and never the sitewide
  `layout.defaultDescription`. A new page in `pages.ts` needs a
  `description` (and `page:<href>:description` in each locale), or the
  check fails.

**Adding a language** (`fr` as the example):

1. Add `{ code: "fr", name: "Français" }` to `src/i18n/locales.ts`. The
   site builds every page under `/fr/` straight away, in English, with the
   notice.
2. `src/i18n/fr.json`: every key from `en.json` first (the site chrome and
   the notice itself), then the `nav:`/`page:` keys `npm run i18n:check
   -- --locale=fr` lists.
3. `Name.fr.jsx` next to each content component, and
   `src/data/bindingUsage.fr.jsx`; keep code, option names, outcome
   values (`passed`, `cantTell`, …) and hand-authored `id`s untranslated.
4. `src/data/rules.i18n.fr.json` for rule pages (same shape as the `es` one).
5. `npm run build && npm run check:links && npm run i18n:check`.

**French and German** were added on 2026-09-28, complete from the start
(all interface strings, nav/page titles, 24 content pages, 132 rule pages;
`i18n:check` shows no gaps). Translated from the English source, not the
Spanish. Conventions, so later edits stay consistent:

- Code, option/field names, rule ids, outcome values (`pass`, `fail`,
  `cantTell`, …), CLI transcripts and code comments stay English; every
  code block was verified byte-identical to the English page's.
- French: "vous"; non-breaking space before `: ; ? !` and inside « » in
  prose (not in code); typographic apostrophes. Terms: règle, moteur,
  analyse, rapport, binding (m.), critère de succès, conformité, revue
  manuelle, Langues (page name; « langue » for the concept) / `locale`
  (option, locale codes, resolution reasons), tendance (a `cantTell`'s
  lean), « Comment vérifier » (How to check), landmark, arbre
  d'accessibilité, nom accessible, technologies d'assistance, gravité
  (severity), libellé (a form label; « étiquette » only in 2.5.3 « Étiquette
  dans le nom »), atteignable (reachable, never « accessible »). Not
  « paramètres régionaux »: that implies date/number formatting, and the
  engine only has message dictionaries.
- German: "Sie"; „…" quotes. Terms: Regel, Engine, Scan, Bericht, Binding
  (das), Erfolgskriterium, Konformität, Barrierefreiheit, manuelle Prüfung,
  Locales, Accessibility Tree, zugänglicher Name, Landmark, assistive
  Technologien, Ergebnis (outcome; not "Outcome"), Schweregrad/Konfidenz
  (severity/confidence), Befund (a finding), Vorkommen (an occurrence), Tendenz (a `cantTell`'s
  lean), „So prüfen Sie es" (How to check).
  Gender-neutral wording where a person is described (Nutzende, Personen,
  die …, prüfende Person), not "Nutzer"/"Tester"/"Auditor". No "sauber" for
  outcomes: a clean scan is "ohne Befunde"; exit code `0` is "bestanden"
  (it still allows `cantTell`). Not "ein Pass": "ergibt `pass`" / "gilt
  als bestanden".
- Official W3C French/German names are used for WCAG criterion titles
  (e.g. 4.1.1 "Analyse syntaxique" / "Syntaxanalyse"; 2.5.3 « Étiquette
  dans le nom » / „Beschriftung im Namen“).
- Obligation level follows the English exactly, in every language: "must"
  → doit / muss / 〜してはいけません・〜なければなりません; "should" and
  advisory wording → devrait / sollte / 〜を推奨します・〜が望ましい. A manual
  rule's wording never reads as a definite failure.
- Sample page text inside examples ("Read more", "Save changes") and
  engine output strings stay English, since they refer to the English
  markup or real output.
- Link text naming another page uses that page's nav label from the
  locale's dictionary.

**Japanese** was added the same day, also complete. What it needed beyond
translation, and what to keep in mind when editing it:

- `spaced: false` on its `locales.ts` entry; `wordSeparator()` returns ""
  for it. Sentences containing links or code are whole-sentence templates
  rendered by `src/i18n/Trans.jsx` ("See {policy} for…"), never fragments
  joined with spaces, in every language.
- JSX turns a line break between two lines of text into a space. In
  Japanese content files, a paragraph's text stays on one line, lines break
  only next to a tag, and there are no `{" "}` joins. No spaces between
  Japanese and Latin text or code either; `text-autospace` adds the visual
  gap. `npm run check:typography` catches violations in the build.
- `:lang(ja)` in `global.css`: Japanese system fonts named after the brand
  fonts, taller line height, strict line breaking, phrase-aware heading
  breaks, bold instead of italic.
- Style: です・ます, full-width punctuation, 「」 quotes, official WAIC names
  for WCAG criteria. Terms: ルール, エンジン, スキャン, 判定結果, バインディング,
  達成基準, 適合性, 複合ルール, 構成ルール, ファセット, アクセシブルな名前,
  アクセシビリティツリー, 支援技術, 誤検出, 傾き (a `cantTell`'s lean),
  確認方法 (How to check). Spanish uses «tendencia» and «Cómo comprobarlo». 2.5.3 is 「ラベルを含む名前
  ([[en:name]])」. The accessibility statement page is 「このサイトのアクセシビリティ」
  (title and footer link), not 「方針」 (that reads as a JIS X 8341-3 policy
  with targets) or 「声明」. Keep
  「必要があります」 for genuine "must"s only; "must not" titles use
  「〜してはいけません」.
- The engine ships a `ja` locale since core 1.8.0, so Japanese engine
  output exists too; the Locales page still notes that this site's Japanese
  translation is separate from the engine's report languages.
- Rule prose marks other-language text with `[[<code>:…]]` (`[[en:…]]`,
  `[[fr:…]]`, …), rendered by `RuleText` as `<span lang>`;
  `check:lang` skips any element marked with a language other than the
  page's.

**Help with translations (2026-11-14)**: the Locales page ends with an
invitation to translate or review, for the engine's messages and for the
site, in every language. It only invites and links: the steps stay on
GitHub (`I18N.md` "Adding your language" and "Translation reviewers", the
README's "Adding a language" and "Review"), per the canonical-source rule.
Site texts are reported with `.github/ISSUE_TEMPLATE/translation.md`, engine
messages with core's form of the same name. One reviewer list, in core's
`I18N.md`, covers both.

**Translation review (2026-09-28)**: de, fr and ja were reviewed line by
line against the English (all 132 rules, every content page, dictionaries),
correcting meaning, obligation levels and terminology per the conventions
above. `meta-refresh-no-exceptions` said "must not use a meta refresh at
all", but a delay of 0 passes. The English is now fixed at the source
(`core`'s rule module and `src/i18n/en.json`, plus the regenerated
`RULE_CATALOG.md`) to "must not use a timed meta refresh". Every locale
matches it now, here and in `core`'s engine messages. `meta-viewport-large` still
differs on purpose: the English calls it "AAA-level", but it has
`wcagSc: []` / Best Practices, so the translations drop "AAA". Fix the
English, and `es`, to match.

Open English-source issues found in that review, not yet decided:
- `ResultsReportsContent.jsx` calls EARL "ACT-conformance evidence";
  `core/docs/EARL.md` says "listed as an ACT implementation", never
  certification. The translations follow EARL.md.
- `sections.ts` Rules description says "a pass/fail example"; examples also
  cover `cantTell`/`notApplicable`. The translations say "examples of
  results" without promising all four per rule (`manual-review` has one).
- ~~`GettingStartedContent.jsx` says "One `fail`", but its own sample shows
  `fail: 2`.~~ The sample was re-captured with `@surea11y/cli` 1.2.0 for
  core 1.11.1 and the prose now matches it in every language.
- `OutputSchemaContent.jsx` equates "no WCAG mapping" with "manual rules";
  `aria-allowed-role` is automatic with no mapping.
- Overview's "These are the cases where the engine reports `cantTell`"
  covers cases with no rule at all (keyboard traps, reflow).
- About 25 manual rules have "must" titles but only return `cantTell`;
  `css-hidden-focus` and `aria-valid-attr` contradict themselves;
  `avoid-inline-spacing`'s fail example says "the page's own styles"
  (1.4.12 is about the user's). Rule text also exposes internal notes and
  "see below" (`target-size-minimum`, `aria-prohibited-attr`).
- `skip-link` only recognised English link text ("skip", "jump to"),
  which wasn't documented. Core 1.10.0 says the wording list now covers
  every shipped language (CHANGELOG, `bypass-blocks-present`); the rule
  pages don't list the words either way.
- ~~The FAQ mentions `npm run i18n:sync`, a `core` maintainer command.~~
  Fixed with core 1.14.1, every language.
- Found updating to core 1.10.0 and fixed in core 1.11.0: `region`'s cut-off
  "Applies to" (SureA11y/core#87) and the `contrast-computable`
  `BACKGROUND_OVERLAP` noise from the language menu inside a closed
  `<details>` (SureA11y/core#86). `definition-list-children-valid`'s
  "(see implementation-notes)" was fixed in core 1.12.0.
- Found updating to core 1.12.0 (rule JSDoc in `core`, translated as
  written): `aria-prohibited-children`'s expectation keeps "regardless of
  whether group/rowgroup is itself in the container's own required-owned-
  roles set" right after the new condition that contradicts it;
  `table-th-has-data-cells` names a "header" role (no such ARIA role);
  `empty-heading` cites "the engines implementing" ACT `ffd0e9`; the three
  contrast rules point readers at `docs/LAYOUT_MEASUREMENT.md` (and
  `LIMITATIONS.md`); `contrast-computable` says stroke/shadow-only text
  "below the AA ratio" fails both contrast rules, `contrast-enhanced` says
  "below the ratio" (7:1); "colour"/"color" mixed. Not in the rule text
  at all though the CHANGELOG has them: `aria-prohibited-attr`'s
  `aria-braillelabel`/`aria-roledescription` checks, the contrast rules'
  `SYMBOLIC_CHARACTER_BELOW_THRESHOLD`, `label-in-name`'s `aria-hidden`
  change.
- Bugs outside translation: ~~`AccessibilityStatementContent`'s issue link
  resolves to `…/core/blob/main/issues`~~ (fixed 2026-10-11, every
  language: `core` is now the repo root);
  `TestMatchersUsageContent`'s failure-message samples now follow the
  test-matchers 1.2.0 README; `es` has
  glued-word JSX bugs (`OutputSchemaContent.es.jsx`,
  `SarifReportContent.es.jsx`, `WcagMappingContent.es.jsx`,
  `TestMatchersUsageContent.es.jsx`).

## CI, accessibility scan and deploy

`.github/workflows/ci.yml`, on every PR, push to `main` and manual run:

- **check**: `npm ci`, build, `check:links`, `check:meta`, `i18n:check
  --strict`, `check:typography`, and `check:lang` (advisory, never fails).
  Uploads `dist/` so the scan and the deploy use this one build.
- **a11y**: `npm run check:a11y` (`scripts/check-a11y.mjs`) scans every
  built page except `/from/` redirects in Chromium with
  `@surea11y/playwright` and the pinned `@surea11y/core`, profile
  `wcag22-aa` (the statement's WCAG 2.2 AA), at 375 and 1280 px, after
  `document.fonts.ready`. Each width is split over four parallel jobs
  (`--shard=<i>/4`, round-robin over the sorted routes; artifacts
  `a11y-results-<width>-<shard>`, one run summary each): the scan took
  6.5 to 8 minutes per width in one job. Any `fail` or unscannable page fails
  the run; `cantTell` never does. Writes `a11y-results/summary.md` (also the
  run summary) and core's HTML report per page with a finding (artifact).
  `--widths=`, `--pages=` and `--shard=` narrow a local run. Installs
  `fonts-noto-cjk` so Japanese pages are measured in a real CJK font.
  If PR runs still feel slow, the next step is caching each page's result by
  its HTML hash plus core and Chromium versions (Astro hashes asset names, so
  identical HTML means identical assets), not sampling pages.
- **deploy**: push to `main` only, after both: `npx wrangler deploy` with
  secrets `CLOUDFLARE_API_TOKEN`/`CLOUDFLARE_ACCOUNT_ID`. It replaces
  Cloudflare's git-triggered build, which was disconnected on 2026-10-03
  after the first deploy from Actions worked. The deploy job's `needs`
  is the gate for what goes live. Don't reconnect that build, or pushes
  to `main` go live without the checks and the scan.
- The repo is public since 2026-11-08 (Actions minutes on the private
  repo had run out). Ruleset "Protected" on the default branch: no
  deletion or force-push, a pull request for every change (no bypass),
  and "Build and site checks" required to merge. Wrangler also reports the Worker's default
  `surea11y-dev.rumoroso.workers.dev` address, which serves the same site
  (a "workers.dev" toggle in the Worker's settings).
- `.github/dependabot.yml`: `@surea11y/*` weekly (grouped), Actions monthly.

Decisions and follow-ups (more widths, dark mode, publishing results on
the site, PR previews, the data checks) are in
`internal-notes/surea11y-dev-a11y-ci.design.md` §8.1. The site passed with
zero failures at both widths when this went in (2026-10-03).

## Why Astro without Starlight

Decided over Starlight specifically because `design_system/components/`
turned out to be a real React component library, not just tokens, and the
goal is genuine control over layout/styling built from those components —
not a themed docs framework fought into shape. Page-per-rule generation from
structured data is done (`src/pages/[...lang]/rules/[slug]/index.astro`,
`getStaticPaths()` over `rules.generated.json`) — a plain JSON import and
dynamic route, not Astro's `astro:content` collections API; the data didn't
need a content-collection schema, just a build-time array.

## Next steps

1. ~~Nav/page shell matching the seven-section IA.~~ Done — `BaseLayout` +
   `SiteNav`, one stub page per section.
2. ~~A generator turning the rule catalog + examples into one page per
   rule.~~ Done — `scripts/generate-rules-data.cjs`, `/rules/` catalog
   index, `/rules/<id>/` × 132.
3. ~~Import and wire up more `design_system` React components in place of
   raw HTML, as pages need them.~~ Done — `Logo`, `Callout`, `Badge`,
   `Card`, `Tag`, `CodeBlock`, `ResultBadge`, `DataTable`, used across
   every page that exists.
4. ~~Fill in every stub page with real content.~~ Done — all seven IA
   sections now have real content: ~~Help~~ (formerly Troubleshooting),
   ~~Conformance~~,
   ~~Configuration~~, ~~Results & Reports~~, and ~~Getting Started~~ (the
   one page built from each binding's own README rather than a single
   `core` doc — see above).
5. ~~The net-new content the design doc calls out, not a drop-in from any
   single source doc.~~ Done — the real Overview page
   (`src/components/OverviewContent.jsx`, grounded in `../core/README.md`)
   and `/rules/organization/`'s "How rules are organized"
   (`src/components/RuleOrganizationContent.jsx`, adapted from
   `RULE_TAXONOMY.md` — see above for both).

Nothing from the original scope in this file is left open. Real follow-up
work from here is either genuinely new scope (not yet asked for) or small
maintenance items already noted inline above (e.g. re-running
`docs:rules`/`docs:rule-catalog` if `core` moves on, wiring
`docs:rules:check` into CI if one gets set up) — check `../internal-notes`
for anything newer than this file before assuming there's nothing left.

## Post-launch hardening (site is now public at surea11y.dev)

Done after an external review of the live site flagged gaps:

- **Homepage hero**: `src/pages/[...lang]/index.astro` now has a tagline, a
  Get started/View on GitHub CTA pair, and a compact ACT-corpus stat line
  (linking to `OverviewContent.jsx`'s own `#checked-against-the-act-corpus`
  section) above the existing technical content, which is otherwise
  unchanged. Pulled in `design_system`'s `Button` component for the CTAs
  (`src/components/design-system/core/Button.jsx` + `.d.ts`) — first use on
  this site. Deliberately used `variant="secondary"` and `variant="outline"`,
  never `variant="primary"`: the design system reserves the green primary
  variant for the single main action on a results-bearing view, since green
  already means `pass` everywhere else on this site — spending it on a
  marketing CTA would blur that meaning. `getting-started/`'s own structure
  (one full page per binding rather than inline tabs on the index) was
  reviewed and kept as-is — it's a prior deliberate choice matching
  alfa.siteimprove.com's real pattern, not an oversight the review caught.
  **H1 changed on a second review pass**: was `<Logo variant="tag" product="core" label="@surea11y/core" />`
  (a decision made explicitly a few commits earlier), swapped for a plain
  `<Logo variant="lockup" />` (same "surea11y" mark the header itself uses,
  just larger) once the hero's tagline and family-wide positioning made the
  `@surea11y/core` tag chip read as a mismatch — the page was pitching the
  whole project one line below a heading naming one package. Engine
  version/license `Badge`s moved below the hero (after the CTAs and ACT
  stat line, before `OverviewContent`) as secondary metadata rather than
  the first thing under the heading.
- **SEO baseline**: `astro.config.mjs` sets `site: 'https://surea11y.dev'`
  and adds `@astrojs/sitemap` (emits `sitemap-index.xml` at build);
  `public/robots.txt` points at it. `BaseLayout.astro` takes an optional
  `description` prop (sitewide default otherwise) and now emits
  `meta[name=description]`, `link[rel=canonical]`, `og:*`, and
  `twitter:card` (`summary_large_image`, with the share image, see below).
  Every page has its own description: the homepage and
  section indexes from `sections.ts`, each subpage from `description` in
  `pages.ts` (since 2026-10-18), and each rule page from the rule's own
  description; `check:meta` enforces it. `sitemap-index.xml`
  was submitted to Google Search Console on 2026-09-28 (Domain property,
  already verified; Bing Webmaster Tools not done yet — it can import from
  Search Console). The Open Graph image (1200×630) came with the core 1.14.0
  update, generated from the site's own tokens and `Logo`. Deployment to surea11y.dev is
  automatic from GitHub Actions: a push to `main` goes live only after the
  site checks and the accessibility scan pass (see "CI, accessibility scan
  and deploy"; `wrangler.jsonc` sets the target Worker, `surea11y-dev`).
  Until 2026-10-03 Cloudflare built and deployed every push itself.
- **Accessibility statement wording**: "Every change also goes through a
  complete manual accessibility audit" (`AccessibilityStatementContent.jsx`)
  overstated what actually happens — there's no process guaranteeing a full
  keyboard + screen-reader + WCAG audit on every single change. Weakened to
  "Changes are also subject to manual accessibility testing" instead, which
  is what's actually true and still says manual testing happens.

- **Project stewardship ("About the project")**: a short `<h2 id="about-the-project">`
  section, `OverviewAbout` in `OverviewContent.jsx`/`.es.jsx`, rendered by
  the homepage (every locale) *after* the six-card section grid, as the last thing before
  the footer — the cards close the documentation part of the page, About
  closes the page itself (moved there from above the cards; it read as part
  of the docs flow when the cards came after it) (independent open source, npm +
  GitHub links, contributions welcome via `CONTRIBUTING.md`, "created and
  currently maintained by" Jorge Rumoroso with LinkedIn link), plus one footer
  link to it (`footer.about`) so it's reachable from every page. The
  footer's copyright line is just `© {year} SureA11y` — the personal
  attribution moved into this section. Deliberately
  not a separate About page or sidebar entry — two paragraphs didn't justify a
  route. Visually it's deliberately *not* docs-shaped ("same identity,
  different conceptual space" — it's about the people/stewardship, not the
  product): wrapped in `<section class="stewardship">`, separated from the card grid by a
  large top margin + full-width top rule (no bottom rule — the footer's own
  border-top follows), `h2` restyled as a mono ultraviolet eyebrow (ultraviolet is the
  brand's editorial accent), a display-type lead sentence, and a byline
  (credit label → name → role → LinkedIn) behind the same violet accent bar
  the Philosophy blockquote uses. Styles live in `src/styles/stewardship.css`,
  imported by the homepage; selectors are `.prose`-prefixed to outrank
  `BaseLayout`'s scoped `.prose :global(h2/p)`. The id is explicit and
  identical in both languages because the footer link is shared and `localizeLinks` only rewrites the path, not the anchor;
  the ES ACT-corpus `<h3>` got an explicit `id` for the same reason (the hero
  stat link had been pointing at a slug that only existed in English).

## Core 1.10.0 update (2026-10-06)

Pinned `@surea11y/core` 1.10.0 and moved both generators onto the package
(see "Where things come from"). Content pages that adapt a core doc changed
in 1.10.0 were updated from `git diff v1.9.0 6b057bb -- docs/` in every
language: Engine options, Locales (`getLocaleCoverage()`), Standalone
(`waitForPageReady`), Output schema (`margin` with `id="margin"`,
`contextMatch`, `skippedCustomRules`, `engine.version`,
`shadowHostSelectors`), HTML/SARIF/EARL reports, Baseline, Known
limitations, FAQ (new `runonly-threw` and `contextselector-matched-nothing`
entries replace the bare-array one), How rules are organized (manual rules
may `pass`). The rules catalog's manual heading now reads "never `fail`".
The homepage got two 1.10.0 highlights inside `OverviewContent`: a margin
paragraph under "How its results differ" and the held-still animations in
"Deterministic execution". Long one-line code samples can overflow into the
TOC rail under the text-spacing check; split them over lines (the FAQ's
`runOnly` sample was).

## Core 1.11.1 update (2026-10-11)

Pinned `@surea11y/core` 1.11.1 (1.11.0's package left out
`src/core/engine-options.js`, so a Node scan with packs failed) and
`@surea11y/playwright` 1.3.0 for the scan. 67 rules' applicability,
expectation or reports changed; every overlay follows the new English.
Content pages follow the 1.11 docs in every language: Engine options
(reordered as core's doc is: WCAG targets and `bestPractices` first, tags
and ids under "Advanced selection", `strictOptions`, `output.detail`,
`packs`), Output schema (`standards`, `skippedPacks`, `engine.packs`,
`engine.outputDetail`, `policyOutcome`, `ruleSeverity`, frame `selector`/
`title`, the reporters reading cross-frame and binding frame results),
the HTML/SARIF/JUnit/EARL reports, Baseline, WCAG mapping, Locales, How
rules are organized, Known limitations, FAQ, Standalone (packs in a page,
a time limit on a scan), and the binding, CLI and test-matchers pages
(`.withWcag()`, `.withPacks()`, `--wcag`, `--pack`, `--compact`). New page:
Packs (see "Where things come from"). The quickstart sample on Getting
Started was re-run with `@surea11y/cli` 1.2.0 (three `fail`s now: the two
contrast rules and `page-title-present`). Every mention of other engines
by name was removed from Engine options, FAQ and Known limitations, in
every language, as the 1.11 docs did. The homepage got one paragraph on WCAG
targets and packs under "How its results differ".

## Core 1.12.0 update (2026-10-16)

Pinned `@surea11y/core` 1.12.0 and `@surea11y/playwright` 1.4.1. Covers
the bindings at 1.4.x (cypress, playwright, puppeteer, selenium,
webdriverio), `@surea11y/cli` 1.3.0 and `@surea11y/test-matchers` 1.3.0,
read from their release notes and README diffs. 61 rules' text changed
(mostly a sentence on custom elements whose `ElementInternals` give them
a role); every overlay follows it. Content pages, every language:

- Homepage/Overview: ACT figures are now W3C's own corpus (942 test cases,
  59 rules, no false positive in jsdom or Chromium; both EARL reports
  linked, the browser one checked live); new paragraphs on criteria
  reported for named checks + `wcagLevel`, web components, contrast in a
  browser; "Which package" table gains "build your own tool" (core).
- Getting Started: see "Installing core beside a binding" below for the
  install line. Each binding page gained a "Web components"
  block (`installInternalsHook`, per-binding call) and an "also available"
  line (`.wcagLevel()`, `.includeMode()`, `plannedChecks()`, `logger()`,
  `getScanNotes()`), via new optional props on `UsageBindingSection`.
  Quickstart and CLI samples re-captured with CLI 1.3.0 (criteria block).
- CLI (`#naming-checks`: `--include-mode`, `--wcag-level` alone),
  test-matchers (`#web-components`), Standalone (`#internals-hook`,
  `#what-a-scan-covers`, link to `BUILDING_ON_CORE.md`, treated as
  GitHub-only like `INTEGRATION.md`).
- Engine options (`#which-criteria-a-scan-reports`,
  `#giving-the-level-of-a-scan-that-names-checks-wcaglevel`), Packs
  (profile `wcagVersion`), CI integration, Locales, Output schema
  (`#partly-checked`), HTML/SARIF (`#outside-the-target`)/JUnit
  (`#names-in-every-locale`: the one-time CI history reset)/EARL,
  Baseline, WCAG mapping, How rules are organized, Known limitations
  (rewritten to core's new LIMITATIONS.md), FAQ (`#results-changed-1-12`,
  first and dated — move or drop it later; `#tags-and-rules-run-nothing`;
  `#web-component-canttell`).
- Engine strings the HTML report prints ("Partly checked: …") are quoted
  in the report language core itself uses (`report_rollup_notSelected*`
  in core's locale files), not in English, since the report follows the
  scan's locale.

## Content/structure review implementation

Implemented most of `Revision_general_contenidos_estructura_surea11y.docx`
(a Spanish-language content/structure audit), excluding two items that
shared a "no client-side JS" conflict with the site's zero-JS design at
the time: the rules-catalog search/filter, and global site search. Both
were built in the design refresh (2026-12-02), once the user allowed
JavaScript as progressive enhancement.

Done: the 132-vs-58-ACT-rules stat framing (now reads `{rules.length}
accessibility rules · 58 validated against the ACT corpus`, sourced from
`rules.generated.json`'s length rather than a second hardcoded number);
a "not sure where to start?" `Callout` on Getting Started; baseline/
allowlist cross-links added to CLI usage and Results & Reports (CI
integration already had one); a changelog link on the homepage
(`../core/CHANGELOG.md` is genuinely maintained); the homepage split into
`OverviewLead`/`OverviewContent` so the value-prop paragraphs sit with the
hero before the CTA, completing the review's proposed block order; a
choice-matrix `DataTable` and a real, CLI-captured 5-minute quickstart
example (one `fail`, one `cantTell`, one `notApplicable` —
`target-size-minimum`, which the CLI's own static-HTML limitation makes
`notApplicable`) added to Getting Started; a shared "next steps" paragraph
added once to `UsageBindingSection.jsx` (covers all 5 driver bindings ×
2 languages); light heading-only structure added to CLI and Standalone
(still bespoke, per the reasoning above — just no longer headingless);
an output-format comparison `DataTable` on Results & Reports; and the
canonical-source principle formalized above.

**Deferred, not built — record for later:**
- ACT-equivalent / reason-codes per rule page: `scripts/generate-rules-data.cjs`
  has no ACT-linkage field today, and `../core/docs/ACT_RULE_MAPPING.md` is
  unstructured prose — but it references a machine-readable companion,
  `../core/scripts/data/act-rule-map.json`, which is the real source to
  reach for if this is ever built. Not built now — matches the review's
  own "optional" framing and this repo's no-speculative-build convention.
- Audience-specific tracks (separate onboarding paths for QA, a11y
  specialists, leadership, platform teams): the review itself says only
  build these on demonstrated demand. No design work done.

## Core 1.12.1 update (2026-10-17)

Pinned `@surea11y/core` 1.12.1 (bindings unchanged; their `.screenshots()`
release is a separate update). One rule's text changed:
`text-spacing-content-loss` leaves out text inside a `<marquee>`, and its
"(a marquee)" examples now read "(a ticker)"; every overlay follows it. New
FAQ entry `#scan-time` ("A scan takes longer after upgrading"), every
language, linking core's `PERFORMANCE.md` as GitHub-only (scan time per
release, as ratios; measurement method). `RELEASING.md` is maintainer-only
and not linked. `check:lang` flags "Web Animations API" in the Japanese
rule text; it's a standard's name, left unmarked.

## Installing core beside a binding (2026-10-17)

Since the bindings' 1.4.2 and test-matchers 1.3.1, every install line on
the site names `@surea11y/core` beside the binding
(`npm install @surea11y/core @surea11y/playwright playwright`), in
`bindingUsage*.jsx`, `TestMatchersUsageContent*`, the Overview package
table, and the pack install sentences (Packs, FAQ), every language. The
site presents only this way: it doesn't say core came with the binding
as a dependency before 2.0.0. Keep it that way. The 2.0.0 peer change is
covered only by the FAQ entry below. The CLI (`npm install -g
@surea11y/cli`) is unchanged.

## Core 1.13.0 update (2026-10-17)

Pinned `@surea11y/core` 1.13.0. No rule text, locale or doc content the
site adapts changed except the EN 301 549 deprecation (built-in profiles,
`mappings: 'en301549'` and `@surea11y/core/en301549` move to
`@surea11y/pack-en301549`, removed in 2.0.0). That went on the site with
core 1.13.1 (2026-10-19, once the pack's 1.0.0 was on npm): a "Deprecated"
`Callout` after the profiles and the `mappings` code samples on Engine
options and at the top of WCAG mapping's `#en-301-549` (that one names
`@surea11y/pack-en301549/public` as the table's new entry point), every
language, linking Packs' `#en-301-549-pack` and
`API_STABILITY.md#deprecating-a-standard-a-profile-or-an-entry-point`
(GitHub-only). The Packs page presents the pack in its own section
(`#en-301-549-pack`, before "Using a pack"), per the user: first as a
pack of the family worth installing and as a worked example of a standard
pack (no rules, profiles over core's rules, rule map derived from core's
catalog), with the deprecation as a closing note, not as "the replacement
for the built-in". "Start from the example" points to it too. The homepage's "Which package" table
(`OverviewContent`) has two rows for packs, after the CLI: EN 301 549
(linking `#en-301-549-pack`) and "your own rules, profiles or standard,
public or internal" (linking `#writing-a-pack`). Wording follows core's `ENGINE_OPTIONS.md`/
`WCAG_CONFORMANCE.md`. 1.13.1 itself is a browser-only fix (a `window`
property left behind) with no rule or doc change.

## Core 1.14.0 update (2026-10-27)

Pinned `@surea11y/core` 1.14.0 and `@surea11y/playwright` 1.5.0. Covers
the bindings at 1.5.0, `@surea11y/cli` 1.4.0, `@surea11y/test-matchers`
1.4.0 and `@surea11y/pack-en301549` 1.1.0, released with it. 145 rules (11
new; 53 changed), every overlay follows them. New on rule pages: "How to
check" (see "Where things come from"); the margin note says `margin` is
reported only near the limit, and the reports note no longer says
`reasonCode` is the only stable field (Output schema lists the others).
Content pages, every language:

- Homepage/Overview: how-to-check steps and leans, the HTML report's three
  review groups and lean gating, the stricter rollup presented as
  honesty, first rules for 3.3.1/4.1.3/1.4.5 and the listener hook, the
  browser console helpers; ACT figures 957 test cases / 60 rules.
- Output schema (`#leans`, `#how-to-check`), HTML/SARIF/JUnit (`#options`)/
  EARL reports; WCAG mapping (`#when-a-criterion-passes`: no WCAG rollup
  passes in 1.14, `partialCheck`/`partialCoverage`; 4.1.1 errata,
  `keepsParsing`); Baseline (`#findings-that-lean-fail`, `#upgrading`:
  reason-code moves, `migrateBaselineEntries`); FAQ
  (`#results-changed-1-14` first, dated — move or drop later;
  `#results-changed-1-12` moved to the end; `#why-criterion-canttell`,
  `#baseline-after-upgrade`, `#stylesheets-not-readable`); Known
  limitations; How rules are organized; Rules intro (37 composites).
- Engine options (`#parsing-errata`, `styleSheetTexts`,
  `rootCanvasFallbackSet`), Packs (`#sending-findings-to-requirements`,
  `#review-steps`, the EN 301 549 pack 1.1.0), CI integration (lean
  gating; `node:22`), Locales (`#review-dictionaries`).
- Getting Started: binding pages gain a "Click handlers and live regions"
  block (new optional `hooks` prop on `UsageBindingSection`) and
  `.conditions()`/severity/lean notes; CLI (`#several-pages`,
  `#in-a-real-browser`, `#failing-only-on-serious-problems`,
  `#questions-that-likely-fail`), test-matchers, Standalone
  (`#from-the-browser-console`, `#style-sheets-from-another-origin`,
  `#listener-and-live-region-hooks`, `#questions-and-steps`). Quickstart
  and CLI samples re-captured with CLI 1.4.0. LEANS.md, RULE_SETTINGS.md
  and BINDING_AUTHORS_GUIDE.md are treated as GitHub-only.
- The composite count is generated now (`engine.generated.json`'s
  `composites`, from core's `getRulesCatalog()`): the Rules intro quotes
  it and WCAG mapping builds RULE_CATALOG.md's heading anchor from it
  (`#composite-wcag-sc-rollup-rules-<n>`).
- The rules catalog has a "Questions" column: how many `cantTell` questions
  a rule can ask, linking to its page's `#how-to-check` (from
  `rules.review.generated.json`); the catalog intro explains it.
- Sample HTML report: `npm run docs:sample-report`
  (`scripts/generate-sample-report.mjs`) scans
  `scripts/sample-report/demo.html` in Chromium, with no rule selection
  and the listener and live-region hooks, once per locale, and writes
  `public/sample-report.html` and `public/<locale>/sample-report.html`
  (committed). The demo page gives a finding in every report group:
  failures, likely fails, likely passes (`duplicate-id`'s 4.1.1 question,
  which needs a scan that runs it, hence no WCAG 2.2 target), and open
  questions. Linked from the homepage's report paragraph and the HTML
  report page. Not checked in CI: re-run it on every core update and look
  at it. `check:links` accepts a link to an existing static file.
- Share image: `npm run docs:og-image` (`scripts/generate-og-image.mjs`)
  renders `public/og-image.png` (1200×630) from the tokens, fonts and
  `Logo`; it quotes the rule count, so re-run it when that changes.
  `BaseLayout` emits `og:image` and `twitter:card` `summary_large_image`.
- The 1.12 FAQ entry (`#results-changed-1-12`) was dropped; nothing
  linked to it.

Open English-source issues found in this update: core 1.14.1 fixed the
rule titles, the `contrast-minimum` clauses, the `docs/*.md` paths in rule
`reports`, `click-handler-keyboard-operable`'s description, "colour", the
ENGINE_OPTIONS.md profiles paragraph, TROUBLESHOOTING.md's `i18n:sync` and
the `es` review steps' "usted" (now infinitives). Still open: the
CHANGELOG's `migrateBaselineEntries(entries, result)` vs BASELINE.md's
sample (the site follows BASELINE.md); core's `ja` review and report
strings are spaced (see above); CHANGELOG and OUTPUT_SCHEMA.md list
different stable contrast fields (the site follows OUTPUT_SCHEMA.md).

## Core 1.14.1 update (2026-10-27)

Pinned `@surea11y/core` 1.14.1 (bindings, CLI, test-matchers and the
EN 301 549 pack unchanged). Rule data regenerated: 19 rules' text changed
(titles of `focus-not-removed-by-script`, `form-control-single-label`,
`invalid-field-error-message`, `moving-content-pausable`, `video-caption`;
`click-handler-keyboard-operable`'s description; the placeholder (G148)
sentence of the contrast rules; `docs/*.md` paths and issue numbers taken
out of rule text) and every overlay follows. The "How to check" steps of
36 questions changed (they consider another way on the page before a
fail), shown from core's own dictionaries. Content pages, every language:
Engine options (V3.2.1 targets 2.1 and fails a duplicate id because of
`keepsParsing`), CI integration (SARIF `leanFailAs: 'error'` and a
baseline's `leanFail`), FAQ (the key-parity answer no longer names
`i18n:sync`; a 1.14.1 bullet in `#results-changed-1-14`: the
`text-spacing-content-loss` fixes, `VIEWPORT_SCROLL_LOCKED`,
`TEXT_CLIPPED_SCRIPT_SIZED`, and the steps' other way); "colour" →
"color" where the English adapts a core doc that changed (HTML report,
Output schema, How rules are organized). Sample HTML reports
re-generated. The local Chromium differs from the one the pinned
`playwright` expects; `docs:sample-report` ran from a temporary copy
launching `/opt/pw-browsers/chromium`.

`@surea11y/core` 1.14.1 reached npm the same day; its package is identical
to the tag the data was first generated from.

A full content audit followed, every English page against core 1.14.1's
docs and the bindings' (1.5.0), CLI's (1.4.0) and test-matchers' (1.4.0)
READMEs, and every fix went into all five languages:

- Accessibility statement: the site's scan is Chromium at WCAG 2.2 AA, 375
  and 1280 px, gating the deploy, not a static-DOM scan.
- Homepage stats and Overview: 60 is the number of W3C ACT rules, not of
  core's (they map to more core rules); `margin` only near the limit; the
  click-handler fail condition (descendants, shadow root, focus listener);
  only the two "likely" groups explain a lean; outline/shadow text fails
  only where every color is below; the CLI scans in Chromium too.
- How rules are organized: no WCAG rollup passes since 1.14 (all-pass is
  `cantTell`, partly checked), badge `unknown`.
- Configuration index: core's EN 301 549 profiles are deprecated, linking
  the pack (per the user: valid but not preferred, so say so).
- Conformance (baseline moves last one minor release), Help ("known"
  boundaries), WCAG mapping (a criterion tag reports its own criterion),
  Known limitations (two color-scheme omissions), Results & Reports (only
  core rules carry how-to-check steps), section descriptions (packs,
  JUnit, no "conformance verdict").
- Packs: `surea11y-pack new` writes `^<core version>` (core's PACKS.md
  still says `^1.14.0`).
- test-matchers ships `toHaveAnnounced()` too; the CLI sample lists all
  four failing rules (from the CLI README); samples say core 1.14.1 (a
  1.14.1 re-run gave the same output).

Left as they are, deliberately: the Locales page's `i18n:sync` paragraph
(core keeps it in I18N.md's coverage section); the Rules description's
"a pass/fail example" (still an open question above). Not verifiable from
core: the EN 301 549 pack's own claims, the bindings' `examples/`, the
CLI's `--pack` resolution.

## Core 1.14.2 update (2026-11-01)

Pinned `@surea11y/core` 1.14.2, a patch released from `release/1.14.x`
before 1.15's procedures work (bindings, CLI, test-matchers and the
EN 301 549 pack unchanged). Rule data regenerated: two rules' text
changed and every overlay follows it: `label-in-name`'s expectation (in a
browser, a label is also read as it shows, so words in touching boxes
join) and `text-spacing-content-loss`'s expectation and reports
(`content-visibility: auto` clips like `contain: paint`; new `clippedBy`).
No "How to check" steps changed. Content pages, every language:

- Output schema: `engine.environment.contentVisibilitySkipped`, in the
  type block and the environment paragraph, linking
  `LAYOUT_MEASUREMENT.md#skipped-content` (GitHub-only).
- FAQ: a 1.14.2 bullet in `#results-changed-1-14` (content-visibility
  content measured as laid out, the new clipping failures, `label-in-name`
  across touching boxes, the style sheet fixes).
- Samples say core 1.14.2: the quickstart re-run with `@surea11y/cli`
  1.4.0 on core 1.14.2 gave the same output; the CLI and test-matchers
  samples and the Packs page's `^1.14.2` follow. The sample HTML reports,
  re-generated, came out byte-identical.

The Locales page's key counts (1,336) come from `docs:locales`.

## Core 1.15.0 update (2026-11-05)

Pinned `@surea11y/core` 1.15.0 and `@surea11y/playwright` 1.6.0. Covers
the bindings at 1.6.0, `@surea11y/cli` 1.5.0, `@surea11y/test-matchers`
1.5.0, `@surea11y/pack-en301549` 1.2.0 and the new
`@surea11y/pack-wai-aria` 1.0.0, read from their READMEs, CHANGELOGs and
the npm packages (the packs and bindings aren't checked out here). 25
rules' text changed (the ARIA and HTML structure rules ask where only
WAI-ARIA or the HTML content model is broken, uncertainty `spec-only`;
the page rules are `notApplicable` in a frame); every overlay follows.

- `generate-rules-data.cjs` reads each rule's review codes from core's
  procedures registry (1.15 moved `meta.review` out of the rule modules;
  without it the review file came out empty).
- New page **Test procedures** (`/conformance/procedures/`,
  `ProceduresContent.jsx`), between WCAG mapping and Baseline: core's
  procedures (`proceduresFor`, `listProcedures`, `procedureChecklist`,
  `renderProcedures`, `relatedRequirements`, `procedureLanguages`, the
  browser entry `@surea11y/core/procedures`), adapted from
  `PROCEDURES.md`; "Where they live" and "Writing a general procedure" are
  contributor-facing and stay on GitHub. `npm run docs:sample-procedures`
  (`scripts/generate-sample-procedures.mjs`) writes core's own WCAG 2.2 A
  and AA reference and worksheet, per locale, to
  `public/[<locale>/]procedures/wcag-22-aa{,-checklist}.html`; pure Node
  and deterministic, so CI checks it (`docs:sample-procedures:check`).
  Re-run it on every core update.
- Packs: `#wai-aria-pack` (after `#en-301-549-pack`; requirements table,
  `fail`/`cantTell` meaning, the pack's eleven own rules, its English-only
  text, the multi-profile example), the EN 301 549 pack's 1.2.0
  (procedures per clause, groups, translations), `#with-other-profiles`,
  `outcome: 'fail'`, placeholders `{{name|text}}`, `standard.review`,
  `meta.coverage`, translated steps, and `#procedures` (a standard's
  `standard.procedures`, four forms). The homepage's package table has a
  WAI-ARIA row.
- Scans of several profiles: Engine options `#several-profiles` (an `<h4>`
  under Conformance profiles), `wcag22-a`/`wcag22-aaa`, the frame options
  (`embeddedAriaHidden`, `embeddedInert`, `topLevelDocument`); Output
  schema `#several-profiles` (`verdicts`, `checkOutcome`, `profiles`,
  `engine.profiles`/`profilesNotRun`), `evidenceState`, steps that name
  the case, a standard's own words; SARIF/JUnit `allowProfilesNotRun` and
  `profiles`; EARL `#several-profiles` and its two reports; HTML report
  verdicts and `#whats-left-for-a-person`; Baseline `#several-profiles`.
- CLI: `#several-profiles`, `#manual-checks`, `#procedures`; CI
  integration `#manual-checks-artifact`; binding pages (shared
  `alsoAvailable`): several profiles, frames, Cypress's
  `topLevelDocument`; test-matchers `#several-profiles`; Standalone
  `#procedures-in-a-browser`; Known limitations `#framed-documents` and
  `evidenceState`; Locales `#procedure-dictionaries`.
- FAQ: `#results-changed-1-15` first, dated (move or drop it later);
  `#results-changed-1-14` moved to the end; new `#profile-not-run` and
  `#framed-page-rules`; `#baseline-after-upgrade` follows core main's
  BASELINE.md/TROUBLESHOOTING.md (after the v1.15.0 tag): 1.15 moved no
  code and dropped the 1.13→1.14 moves, so a 1.13 baseline is brought up
  to date under 1.14.x first. Baseline's `#upgrading` says the same.
- Quickstart and CLI samples re-run with CLI 1.5.0 on core 1.15.0: same
  output, version line only. Sample HTML reports re-generated (they now end
  with "What's left for a person").

Open, not decided: core's new review steps in Spanish use "usted"
(Inspeccione, Compruebe), which 1.14.1 had moved to infinitives; core's
I18N.md now says Spanish landmarks are «puntos de referencia». (The
WAI-ARIA pack's `index.js` said `core: '^1.14.2'` while its README said
1.15.0; 1.0.1 fixed it to `^1.15.0`.)

## Core 1.16.0 update (2026-11-08)

Pinned `@surea11y/core` 1.16.0 (bindings, CLI, test-matchers and the
EN 301 549 pack unchanged; `@surea11y/pack-wai-aria` 1.0.1 only fixed its
`core` range). 16 rules' text changed, mostly descriptions that now say
what the check does instead of naming the WCAG criterion
(`avoid-inline-spacing`'s title too), and new `reports` fields
(`linkKind`, `messageKind`, `typography` on `contrast-computable`,
`skip-link`'s `lean`); every overlay follows. Review steps regenerated
from core. Content pages, every language:

- Engine options: the WCAG 2.0 and 2.1 profiles (`wcag20-a` …
  `wcag21-aaa`), `section508` deprecated (table row and the Deprecated
  callout), the selection table's profile rows (`wcag21-aa` by name; EN
  301 549 from its pack), `strictOptions` throwing on an unknown profile,
  the `assumeModal` option, an empty `contextSelector`. WCAG mapping,
  Output schema's profile comment and Configuration's intro follow;
  the homepage's "Name the standard" paragraph names the profiles.
- Output schema: `engine.law` and `profiles[].law` (experimental),
  `ancestorWalkLimit`, `notApplicable` from core names no occurrence,
  selector changes (long values, `page-title-present` on `<head>`), the
  new stable `data.details` fields, `skip-link`'s `data.details.lean`,
  `occurrenceOutcome()` returning `'pass'`. SARIF's notification example is
  a pack rule's now (core's contrast rules attach none).
- Packs: `#experimental` (APIs that may change in a minor; `~1.16.0`
  ranges), tests under requirements, `#standards-as-data` (format
  `surea11y-standard/1`, `standardFromData`, `deriveStandard`), `#laws`
  (facts, never logic), translations by id, `_standardReview_` keys,
  `reviewByVersion`, mapped rules in procedures, `^1.16.0` from `new`.
  RGAA is core's example of a tests-under-requirements standard; the site
  names it only as that, since no RGAA pack is published.
- Baseline (`INVALID_BASELINE`; 1.15 and 1.16 moved no code), Known
  limitations (Array.from, modal dialogs under jsdom, layered CSS under
  jsdom, deep DOMs), HTML report (the law beside the profile), Standalone
  (Playwright's `setContent()` is no navigation, from INTEGRATION.md;
  `assumeModal` for the live-region hook), Procedures (`profile` option,
  `mappedRules`).
- FAQ: `#results-changed-1-16` first, dated (move or drop it later);
  `#results-changed-1-15` moved to the end; `#results-changed-1-14`
  dropped (nothing linked to it); Array.from under
  `#page-builtins-broken`.
- Sample HTML reports re-generated; sample procedures unchanged.

## Core 1.16.1 update (2026-11-08)

Pinned `@surea11y/core` 1.16.1, a fix for packs: a standard written in
another language reads its own steps for core's codes (`standard.review`)
in that language again where its pack translates them, as the Packs and
Locales pages already said. No rule text, review step, locale count or
sample procedure changed; the sample HTML reports came out byte-identical.
Covers `@surea11y/cli` 1.6.0, `@surea11y/test-matchers` 1.6.0 and
`@surea11y/pack-wai-aria` 1.0.2, released with it. Every language:

- Samples re-run with CLI 1.6.0 on core 1.16.1: the version line, and the
  quickstart's `page-title-present` now points at `html > head` (core
  1.16's selector change, which the 1.16.0 update hadn't re-captured).
  test-matchers and Packs (`^1.16.1` from `surea11y-pack new`) follow.
- CLI exit codes and Baseline: a baseline file with an entry that isn't
  one exits `2` before the scan, naming the file and the entry.
- test-matchers: `#modal-dialogs-in-jsdom` (`installLiveRegionHook(window,
  { assumeModal: true })` and the scan's `assumeModal`,
  `includeBehindModal`); the FAQ's 1.16 modal bullet links to it.
- FAQ `#page-builtins-broken`: the WAI-ARIA pack used `Array.from` until
  1.0.2.

## Core 1.17.0 update (2026-11-14)

Pinned `@surea11y/core` 1.17.0. Released with it, for 1.17:
`@surea11y/pack-en301549` 1.4.0 (`~1.17.0`; 1.3.0, built from standard data,
took 1.16 only), `@surea11y/pack-rgaa` 1.2.0 (`~1.17.0`) and
`@surea11y/pack-wai-aria` 1.1.0 (`^1.15.0`). Bindings, CLI and test-matchers
unchanged (they take 1.17 through their ranges). 149 rules: 4 new
(`focus-not-obscured-minimum`/`-enhanced`, in a browser only;
`target-size-enhanced`, a variant of `target-size-minimum` at 44px with no
spacing exception; `page-zones-landmark`, best practice), 28 changed (mostly
new `reports` fields that name a finding's cause); every overlay follows,
examples included. 42 composites. Content pages, every language:

- Packs: the EN 301 549 pack's 1.3.0 (standard data, a base for
  `deriveStandard`) and 1.4.0 (9.1.4.11 and V4.1.1's 9.2.4.11 from core 1.17's
  rules), and which core each release needs; the WAI-ARIA pack's 1.1.0
  messages; `#a-pack-built-on-another-pack` (`uses`, `surea11y-pack new --kind
  derived`, EN 301 549 as the base in the example, experimental until 1.19.0);
  `#laws` rewritten ("The law a profile is used for": `name`, `jurisdiction`,
  `sources` only; 1.17 removed and refuses the other four fields);
  `^1.17.0`/`~1.17.0` samples. The RGAA pack is on npm now, but the site still
  names RGAA only as core's example: presenting it is the user's call.
- Known limitations: what `focus-not-obscured-*` leave out, and their scrolling
  in the "change the page" item.
- FAQ: `#results-changed-1-17` first, dated (move or drop it later);
  `#results-changed-1-16` moved down beside `#results-changed-1-15`, which Packs
  and the binding pages still link to.
- Homepage/Overview: 2.4.11 among the criteria no rule covered before; messages
  name the cause.
- Quickstart and CLI samples re-run with CLI 1.6.0 on core 1.17.0
  (`notApplicable` 130 and 125, the criteria lists, `heading-order`'s message).
  The CLI sample's page isn't in the CLI repo; it was rebuilt (title "Home", h1,
  low-contrast p, img without alt, empty button, h3, "Click here" link) and gave
  the published 1.16.1 output exactly. Sample HTML reports and the share image
  (149 rules) re-generated; sample procedures follow core's.

Open English-source issues found in this update: `focus-not-obscured-enhanced`
and `target-size-enhanced` put `docs/RULE_AUTHORING.md` back in rule text;
`landmark-no-duplicate-contentinfo`/`-main` give a banner as their `others`
example; `page-zones-landmark`'s "or one named q, s, search or query" means a
field (the translations say so); core's README says 146 rules, the catalog has
149.

## Core 1.18.0 update (2026-11-22)

Pinned `@surea11y/core` 1.18.0. Released with it: `@surea11y/pack-en301549`
1.5.0 (`^1.18.0`; 1.4.0's `~1.17.0` is skipped by 1.18) and
`@surea11y/pack-wai-aria` 1.1.1. Bindings, CLI and test-matchers unchanged
(1.6.0). `@surea11y/pack-rgaa` 1.2.1 is still `~1.17.0`; the site names RGAA
only as core's example. 154 rules: 5 new (`reflow-horizontal-scroll` at 320
CSS pixels and `resize-text-content-loss` at 640, both browser-only and never
failing; `form-group-name-present`; `symbol-graphic-contrast`;
`link-name-quality-link-only`, AAA), 42 changed; every overlay follows. 43
composites, 67 manual rules.

- Generator: example contexts "at 320/640 CSS pixels wide"
  (`rulePage.exampleContext.width320`/`width640`) and up to five examples per
  rule.
- Homepage/Overview: the two layout rules and the new questions; the "won't
  catch" list no longer says reflow at zoom isn't checked (the engine doesn't
  zoom; the rules measure a page scanned at that width).
- Engine options (`#a-time-budget-timebudgetms`,
  `#a-cap-on-occurrences-outputmaxoccurrencesperrule`, stricter option checks,
  `pingWaitTime` 2000, `excludeSelectors` held for every rule and excluded
  areas as context), Standalone, Output schema (`#incomplete-scan`,
  `#occurrence-cap`, `#check-result`), Baseline (`#incomplete-scan`,
  `#findings-without-markup`, the 1.18 moves), WCAG mapping (12 and 107),
  HTML/SARIF/JUnit/EARL reports (packs and versions, incomplete scans, capped
  results, option reading), Procedures, Packs (what 1.18 made stable,
  `^1.18.0`/`~1.18.0`, EN 301 549 1.5.0, WAI-ARIA 1.1.1), Known limitations
  (`#reflow`, `#resize-text`, `#jsdom-contrast-asks`,
  `#opening-closed-shadow-roots`, `#jsdom-synchronous-loop`), Locales, FAQ
  (`#results-changed-1-18` first, dated — move or drop it later;
  `#results-changed-1-16` dropped, nothing linked to it). Every language.
- Report strings quoted on the site use the report language's own wording
  ("+412 más, sin listar", 「ほかに412件（一覧には表示されません）」); JUnit's
  suite names such as "Rules not run" are English in core.
- Samples re-run with CLI 1.6.0 on core 1.18.0 (`notApplicable` 135 and 130,
  "1.4.10 Reflow" in the criteria); the CLI sample's page, rebuilt, gave the
  published 1.17 output exactly first. Share image (154 rules), sample HTML
  reports and procedures re-generated.
- On Node 22.14, `npm run i18n:mark` and `check:meta` can't load `.ts`; run
  them with `node --experimental-strip-types scripts/<name>.mjs`.

English-source issues found in this update were fixed in core (PR
SureA11y/core#426, text only, out with the next release): README and
LIMITATIONS.md on reflow, PROCEDURES.md counts (42/87 criteria, 186 facets, 63
procedures), I18N.md side-file size, OUTPUT_SCHEMA.md's type block, and rule
text (`docs/RULE_AUTHORING.md` paths, a broken rule id, landmark examples,
`page-zones-landmark`, `aria-prohibited-children`, `p-as-heading`,
`video-poster-text-alternative-present`, `page-title-patterns`, "colour").
Rule pages pick those up when the site pins that release. Two Chromium pixel
tests in core (`contrast-forced-colors-chromium`,
`native-controls-pixels-chromium`) fail on this machine on an untouched
v1.18.0 too.

## Core 1.18.1 update (2026-11-23)

Pinned `@surea11y/core` 1.18.1 (bindings, CLI, test-matchers and packs
unchanged). It ships the English-source fixes from SureA11y/core#426, which
the site's content pages already followed, plus two rule fixes. 14 rules'
text changed (variants no longer cite `docs/RULE_AUTHORING.md`, landmark
`others` examples, `page-zones-landmark`'s field of type search,
`video-poster-text-alternative-present`'s figure-caption question has no lean,
`page-title-patterns`, `aria-prohibited-children`, `p-as-heading` from 18px,
"color"); every overlay follows. Review steps, locale counts and sample
procedures unchanged; sample HTML reports byte-identical.

- FAQ: a 1.18.1 bullet in `#results-changed-1-18` (`p-as-heading` from 18px,
  `link-in-text-block` compared with its text block), every language.
- Samples re-run with CLI 1.6.0 on core 1.18.1: same output, version line
  only (quickstart, CLI, test-matchers, Output schema's `engine.version`).
  Packs: `surea11y-pack new` writes `^1.18.1` (`pack-scaffold.js` writes
  `^<core version>`, `~<minor>.0` for a derived pack).
- `@surea11y/pack-rgaa` 1.3.0 is on npm; the site still names RGAA only as
  core's example.

## Core 1.18.2 update (2026-11-30)

Pinned `@surea11y/core` 1.18.2 and `@surea11y/playwright` 1.7.0. Covers the
bindings, `@surea11y/cli` and `@surea11y/test-matchers` at 1.7.0 (released
2026-11-23, after the 1.18.1 site update, for core 1.18 and binding-base 1.8);
packs unchanged. 1.18.2 fixes overflow clipping across rules; one rule's text
changed (`reflow-horizontal-scroll`'s CLIPPED_BY_CONTAINER bullet: content
placed out of the box is judged by its containing block's boxes, overflow on
an inline box is passed over) and every overlay follows. Review steps, locale
counts, sample procedures and sample HTML reports unchanged. Every language:

- FAQ: a 1.18.2 bullet in `#results-changed-1-18` (icon buttons measured as the
  icon for `target-size-minimum`, contrast on text overflowing a box of no
  height, `avoid-inline-spacing` failing in a box that scrolls only
  vertically); the "new, changing nothing" paragraph says the bindings, CLI and
  test-matchers take the time budget and cap from 1.7.0.
- Binding pages (shared `alsoAvailable`): "A time budget and a cap"
  (`timeBudgetMs`, the `'scan-incomplete'` gap, `maxOccurrencesPerRule`;
  Cypress counts the sheets fetched in the page before the scan).
- CLI: `#time-budget` (`--time-budget`, `--allow-incomplete`) and the exit
  codes. test-matchers: a scan its time budget cut short fails the assertion;
  under jsdom contrast asks instead of guessing (core 1.18).
- Samples re-run with CLI 1.7.0 on core 1.18.2 (quickstart, both CLI samples):
  same output, version line only; test-matchers, Output schema and Packs
  (`^1.18.2`) follow.
- Since the Astro update in c73c585, `astro build` needs Node >= 22.23.4; this
  machine has 22.14, so this update was built and link-checked only in CI.

## Writing and markup guide (2026-12-01)

The user found the site's paragraphs too long (the English pages averaged
~70 words per paragraph, a third over 80, the homepage had one of 335:
each core update appended paragraphs). Every new or edited page follows
this, in every language:

- One idea per paragraph, about 60 words at most. Short sentences; no
  chains of commas and colons with parentheses inside them.
- Enumerations go in lists, tables or `<dl>`, not inside a sentence.
  A bold phrase leading a list item is a term: use `<dl>`/`<dt>`/`<dd>`
  (styled in `BaseLayout`).
- Concept pages never say "now", "new", "used to", "no longer". Release
  news goes to the FAQ's dated "Results changed in 1.x" entry. A core
  update touches the homepage only if it changes what the product is.
- Reference detail lives on one page; others link to it instead of
  repeating it.
- Link text names the target, using its heading or nav label ("See
  Leans."), never a bare trailing link or a "·"-separated pair.
- `<blockquote>` only for real quotations; headings for real sections
  (a topic that isn't a sub-point of the one above gets an `<h2>`);
  a link whose name would be a whole card goes on the card's heading,
  stretched over the card with `::after`.
- Decorative separators are CSS (`content: "·" / ""`), not text.
- "Sure" and "ally" echo the name ("sure ally"), a little more often than
  plain writing would, only in its senses and only where literally true:
  sure as certain about what is known and honest about what isn't (a pass
  or fail only when the engine can be sure, `cantTell` when it can't);
  "make sure" for a team's process; ally towards disabled people and
  towards the people making things accessible, shown by what the texts
  and tools do, never claimed. About once per section at most. Never in
  rule text, result messages, statements, badge rules or regulatory
  text, never next to "accessible" or "compliant", never as a stand-in
  for the `confidence` field. Translations say what is natural in their
  language and don't copy the echo.

**Enforced in CI: `npm run check:prose`** (`scripts/check-prose.mjs`,
source-only, no build). It counts the `<p>`, `<li>` and `<dd>` blocks in
every content component over 80 words (90 in French, German and Spanish,
240 characters in Japanese, each with a 10% margin, so a block a few words
over passes) and fails when a file has more than
`scripts/prose-baseline.json` allows. The baseline holds the pages not yet
rewritten; it only goes down (`--update` lowers counts and drops files at
0, never raises one). A new file has none. Don't raise a count to get a
change through: split the paragraph. `--verbose` lists each long block
with its line. After rewriting a page, run `npm run check:prose --
--update` and commit the lower baseline.

**In a core update** (the work that made pages long in the first place):
change the sentence that is now wrong rather than appending one; put what
changed in the FAQ's dated `#results-changed-1-x` entry; add a new
capability to the reference page that owns it, as a list item, a `<dl>`
entry or a short paragraph; touch the homepage and section index pages
only if the product's shape changed, and then by replacing, not adding.

**Homepage done (branch `homepage-rewrite`)**: English ~2,240 → ~500 words
of paragraph text, all five languages rewritten from it (`homepage.stats`
split into five keys, reused verbatim). Order: lead → Four outcomes → What
a cantTell gives you → One engine, several packages → What else sets it
apart → Checked against the ACT corpus → Key principles → Philosophy →
What surea11y won't catch → section cards ("Explore other sections",
visible `<h2 id="explore-sections">`) → About. Outcome badges are
`aria-hidden` beside the `code` value. Release news, console helpers, hook
internals and `wcagLevel` left the homepage for the pages covering them.

**Section index pages done** (same branch): Configuration, Results &
Reports, Conformance and Help, every language. Each topic is a short "why
you'd want it" paragraph, a list of what it covers, and a "See X." link;
the FAQ index no longer names a core version.

**Every other content page done** (same branch, 2026-12-02): Getting
Started (index, binding pages, CLI, Standalone, test-matchers),
Configuration, Results & Reports and Conformance subpages, FAQ, Known
limitations, How rules are organized, the Rules intro and the
accessibility statement, every language. Long blocks went from 1,806 to 0,
so `scripts/prose-baseline.json` is empty: any long block now fails CI.
Facts were kept; narrative release history ("since 1.x", "used to") was
dropped or turned into a requirement ("core 1.x or later"), except where
it explains an upgrade (FAQ's dated entries, SARIF fingerprint history).
Several `<li id>`s became headings or `<dt>`s with the same id; new
`<h3>`s carry explicit ids, the same in every language.

Local builds need Node >= 22.23.4: Homebrew `node@24`, with
`export PATH="/opt/homebrew/opt/node@24/bin:$PATH"`. `check:a11y
-- --pages=/,/es/` runs locally in Chromium.

## Design refresh (2026-12-02, branch `design-refresh`)

The user asked for a professional, modern, attractive look that stays
accessible and usable, and allowed JavaScript where it improves the
experience. Rule kept throughout: **JavaScript is progressive enhancement
only** — every page works without it; a control that needs it is rendered
`hidden` and revealed by the script.

- **Design system re-synced** from `../branding` (tokens `colors.css`,
  `motion.css`; Button + `interaction.js`, Badge, Tag, Logo, ResultBadge +
  `ResultGlyph`, `resultStates.js`). Two local differences are deliberate:
  `typography.css` stays in `rem` (follows the reader's font size; upstream
  is `px`), and `CodeBlock.jsx` keeps the site's Shiki highlighting and
  focusable labelled region (upstream has neither); it also sets
  `data-surface="dark"` on itself and tags the `$` prompt `.code-prompt`.
  A third deliberate difference: `fonts.css` self-hosts the fonts (below).
  Components are server-rendered only, so Button's React hover state never
  runs: hover/press styles are CSS.
- **Dark theme**: `<html data-surface>` set before first paint by an inline
  script in `BaseLayout` (saved choice, else the system setting; light
  without JS); toggle in the header (`aria-pressed`). Use semantic tokens
  only. CI scans the dark theme at 1280 px (`check:a11y --theme=dark`).
- **Header** (`SiteNav.astro`): the six sections from 1180 px, search
  button (Pagefind; `/` or Ctrl/⌘+K), theme toggle, language, GitHub, npm.
  Deliberately **not sticky** (a fixed bar can cover focus, WCAG 2.4.11,
  and eats the screen when zoomed) and opaque (a `backdrop-filter` made
  contrast uncomputable). Sticky panels (sidebar, TOC rail) carry
  `background: var(--surface)` for the same reason.
- **Search**: `npm run build` = `astro build && pagefind --site dist`.
  Only `data-pagefind-body` content is indexed (prose / landing); heading
  anchors are `data-pagefind-ignore`. One index per language from `<html
  lang>`. The dialog restores focus to where the reader was.
- **Docs layout**: readable measure (46rem), larger h1 + lead paragraph,
  h2 with a top rule, `<dl>` as term rows, inline code chips (plain in
  tables), mouse-only `#` heading anchors (`aria-hidden`, `tabindex=-1`:
  "On this page" gives everyone a link), previous/next links
  (`PageNav.astro`, from `siteTree`), footer with link columns.
- **`src/scripts/enhance.ts`**: theme, search, copy buttons on code blocks
  (polite status "Copied"), "On this page" marking the section read
  (`aria-current="location"`).
- **Homepage** (`layout="landing"`; `HomeParts.jsx`, `styles/home.css`):
  dark hero with the tagline, CTAs, stat tiles (`heroStats` export per
  language) and an excerpt of the quickstart transcript; bands for the
  outcomes, an example `cantTell` finding (real `img-alt-quality` output
  from the sample report, steps from `rules.review.generated.json`),
  package cards, features, ACT corpus, principles, philosophy, limits,
  sections, About. **The hero terminal lines live in `index.astro` and
  copy the quickstart in `GettingStartedContent.jsx`: re-copy them when the
  quickstart is re-captured.** The example finding's summary and lean are
  copied from core's output per language: re-check them on a core update.
- **Rules**: rule pages get an "at a glance" `<dl>` card (id + copy
  button, type, criteria, level, principle, confidence, severity,
  questions), examples as cards side by side, "How to check" as step
  cards, related rules as cards (`rule-page.ts`). The catalog is one table
  with a type legend and a filter (`rules-filter.ts`: text, type, level,
  severity; count in a status region; state kept in the URL).
- **Softer palette** (user feedback: the dark theme too dark and flat, the
  light one too white): `global.css` overrides the surface and hairline
  tokens only — light page `#F1F2EE`, cards `#FAFAF8`, sunken `#EAECE7`;
  dark page `#1B2120`, sunken `#161B1A`, raised `#232A28`. Text, accent and
  result colours keep the brand values; every one stays at 4.96:1 or more
  on every surface. Candidate for `../branding` once settled.
- **Homepage follows the theme** (the always-dark hero made the theme
  switch look like it only changed the header): hero and ACT band are a
  solid 5% ultraviolet tint of the page. **No gradients behind text**: the
  engine (rightly) can't compute contrast over one and asks on every line
  (16 questions on `/`). Depth comes from the terminal's halo and shadow,
  cast outward so it is behind no text's own background.
- **Form controls** (catalog filter, search box) are outlined in
  `--text-muted` (about 5:1), not `--border-strong` (about 1.8:1, below
  WCAG 1.4.11's 3:1 for a control's boundary; decorative hairlines only).
- **Interaction tests**: `npm run check:interactions`
  (`scripts/check-interactions.mjs`, Chromium against `dist/`, its own CI
  job gating the deploy): theme (system default, toggle by keyboard,
  `aria-pressed`, remembered), search (`/` and Ctrl+K, results, the page's
  language, no `#` in titles, focus returned on Escape), copy buttons
  (no `$` prompt, "Copied" announced), "On this page" marking, the rules
  filter (count, URL state, empty state, reset and focus, shared URL), the
  rule page's copy-ID button, and the site without JavaScript (controls
  hidden, every rule listed, no theme applied). A new interactive feature
  gets a test here. Verified to catch a broken feature (a visible no-JS
  control, a copied prompt).

## Self-hosted fonts (2026-12-02)

`src/styles/tokens/fonts.css` imports the three families from Fontsource
(`@fontsource/space-grotesk` 400/500/700, `@fontsource/ibm-plex-mono`
400/500/600, `@fontsource/public-sans` 400, 400 italic, 600 — the same set
the brand's Google Fonts URL loads; change both together) instead of
`fonts.googleapis.com`: no reader's IP goes to Google (a GDPR issue in the
EU), no third-party connection before text renders, and the fonts load where
Google is blocked. The build copies the woff2 files to `/_astro/` with
hashed names; unicode-range subsets mean a page fetches only what its text
uses (8–9 Latin files; Japanese pages use system fonts for kana and kanji).
`BaseLayout` preloads Public Sans 400 and Space Grotesk 700 (Latin), via
`?url` imports. `docs:og-image` embeds the four faces it uses from the same
packages and needs no network. The brand repo still uses Google Fonts; its
`fonts.css` comment already suggests self-hosting.


## Core 1.18.3 update (2026-12-02)

Pinned `@surea11y/core` 1.18.3 (bindings, CLI, test-matchers and packs
unchanged). Generated from core's `v1.18.3` tag before npm had it, from an
`npm pack` of `../core` copied into `node_modules`; the npm package, once
out, gave the same data. 1.18.3 fixes the top layer (a modal dialog or
open popover judged apart from its ancestors' opacity, filter, clip,
transform…), overflow clipping (padding box, `overflow-clip-margin`,
`overflow: clip`), two contrast cases and `link-in-text-block`'s focus-ring
cue. No rule text, review step, locale count or sample procedure changed;
sample HTML reports byte-identical. The only doc change the site adapts,
OUTPUT_SCHEMA.md's `shadowHostSelectors` wording, the Output schema page
already had. Every language:

- FAQ: three 1.18.3 entries in `#results-changed-1-18` (top layer, clipping,
  contrast and link cue).
- Samples re-run with CLI 1.7.0 on core 1.18.3 (quickstart, both CLI
  samples): same output, version line only; test-matchers, Output schema,
  Packs (`^1.18.3`) and the homepage terminal follow.
- `docs:sample-report` on Node 24 writes "TU" for "UTC" in the French report
  (an ICU difference, not core); keep the committed "UTC".

## Core 1.18.4 update (2026-12-02)

Pinned `@surea11y/core` 1.18.4 (bindings, CLI, test-matchers and packs
unchanged), a speed fix: 1.18.3's check for text reaching into a box's border
read every ancestor's border for every text, making scans 6–50% slower than
1.18.2 with the same results. No rule text, review step, locale count, sample
procedure or sample HTML report changed (only `engine.generated.json`'s
version). Every language:

- FAQ: a 1.18.4 entry in `#results-changed-1-18` (scans fast again, no result
  changed), linking `#scan-time`.
- Samples say core 1.18.4: the quickstart re-run with CLI 1.7.0 on core 1.18.4
  gave the same output; CLI, test-matchers, Output schema, Packs (`^1.18.4`)
  and the homepage terminal follow.

## Core 1.19.0 update (2026-12-05)

Pinned `@surea11y/core` 1.19.0 and `@surea11y/playwright` 1.8.0. Covers the
bindings at 1.8.0 (binding-base 1.9.0: the engine sent once per document,
except Cypress; `.failGate()`), `@surea11y/test-matchers` 1.8.0 (`failGate`,
test-matchers `#fail-gate`) and `@surea11y/cli` 1.7.1 (faster `--browser`
scans, same samples); packs unchanged. No
rule text, review step, locale count, sample procedure or sample HTML report
changed. wrangler 4.171.0 fixes the `ws` advisory (GHSA-37g9-w4hg-h9qr).
Every language:

- Binding pages (shared `alsoAvailable`): "A gate that fails only on fails"
  (Cypress needs its plugin) and, except Cypress, "What a scan leaves in the
  page" (`__surea11yEngine`, `__surea11yStyleSheets`).
- Standalone: `packScriptId`/`packScriptRegistered` under packs,
  `#sending-the-engine-once` (`@surea11y/core/in-page-engine`, worked example
  left to INTEGRATION.md) and `#only-the-fails` (`@surea11y/core/rule-outcomes`).
- Packs: `uses` and `--kind derived` stable (only requirement `laws` stay
  experimental, to 1.20.0); `new` writes `^1.19.0` for every kind; a derived
  pack on `~1.17.0`/`~1.18.0` is skipped by 1.19 until it widens its range.
- Baseline: 1.19 moved no code. FAQ: `#results-changed-1-19` first, dated
  (move or drop it later); `#results-changed-1-18` moved down;
  `#results-changed-1-17` dropped (nothing linked to it); "From 1.18" under
  `#baseline-after-upgrade`.
- Samples re-run with CLI 1.7.0 and 1.7.1 on core 1.19.0 (quickstart, both CLI
  samples): same output, version line only; test-matchers, Output schema and
  the homepage terminal follow.

## Core 1.19.1 update (2026-12-07)

Pinned `@surea11y/core` 1.19.1. Covers the bindings at 1.8.1 (binding-base
1.9.1: unreadable style sheets checked in the scan's own call; Selenium and
WebdriverIO leave the frame's address to core) and `@surea11y/cli` 1.7.2
(faster start); test-matchers and packs unchanged. Generated from `npm pack`
of core's release branch before npm had it; the npm package gave the same
data. `@surea11y/playwright` 1.8.1 for the scan. Four rules' text
changed (`aria-required-children`'s aria-owns sentence, `contrast-minimum`'s
hidden placeholders and icon ligatures, `label-in-name`'s ligature glyphs,
`text-spacing-content-loss`'s line-clamp and 3,000-text limit); every overlay
follows. New review steps for `TEXT_LIMIT_REACHED` come from core. Locale key
counts 1,858. No finding identity moved. Sample procedures and sample HTML
reports unchanged. Every language:

- FAQ: in `#results-changed-1-19`, the intro says 1.19.0 changes no outcome
  and 1.19.1 fixes a few rules; a speed paragraph (bindings 1.8.1, CLI 1.7.2,
  scoped scans); three 1.19.1 entries (line-clamp and the text limit, icon
  glyphs and hidden placeholders, `aria-owns`).
- Samples re-run with CLI 1.7.2 on core 1.19.1 (quickstart, both CLI
  samples): same output, version line only; test-matchers, Output schema,
  the homepage terminal and Packs (`^1.19.1` from `surea11y-pack new`) follow.

## Core 1.19.2 update (2026-12-08)

Pinned `@surea11y/core` 1.19.2 (bindings, CLI, test-matchers and packs
unchanged). Generated from `npm pack` of core's `v1.19.2` tag before npm had
it; the npm package gave the same data. One rule's text changed:
`contrast-computable`'s applicability (which labels of disabled controls are
left out; a dialog, form or region title is still measured); every overlay
follows. Review steps, locale counts, sample procedures and sample HTML
reports unchanged. Every language:

- FAQ: two 1.19.2 entries in `#results-changed-1-19` (text scrolled out of
  view, in contrast and `text-spacing-content-loss`; more labels of disabled
  controls left out). The icon-detection speed-up changes no result and isn't
  listed.
- Samples re-run with CLI 1.7.2 on core 1.19.2 (quickstart, both CLI
  samples): same output, version line only; test-matchers, Output schema,
  the homepage terminal and Packs (`^1.19.2` from `surea11y-pack new`)
  follow.

## Bindings 2.0.0 update (2026-12-09)

Pinned `@surea11y/playwright` 2.0.0 (binding-base 1.10.0 in the lock).
The bindings and test-matchers 2.0.0 take `@surea11y/core` `^1.18.0` as a
peer dependency; the lock now has one core. Every language:

- FAQ: a `#results-changed-1-19` entry, "Core as a peer dependency from the
  bindings at 2.0.0": install lines that list core need no change; Yarn
  only warns about a missing peer.
- Sample HTML reports regenerated with 2.0.0: unchanged. `check:a11y`: 0
  fail at both widths.

## Core 1.20.0 update (2026-12-12)

Pinned `@surea11y/core` 1.20.0 and `@surea11y/playwright` 2.1.0. Covers the
bindings and `@surea11y/test-matchers` at 2.1.0 (binding-base 1.11.0),
`@surea11y/cli` 1.8.0 and `@surea11y/pack-wai-aria` 1.2.0 (`^1.20.0`); the
EN 301 549 pack is unchanged (1.5.0, `^1.18.0`). `@surea11y/pack-rgaa` 1.4.0
is out too; the site still names RGAA only as core's example. 1.20 grades
every finding (`severity`, `severityBasis` on each failing or undecided
finding; a result takes the highest) and moves 59 rules' default severity.
Only `text-spacing-content-loss`'s `reports` changed in rule text
(`hiddenText`); every overlay follows. Every language:

- Rule pages: the "Severity" section (see "Where things come from").
- Output schema: `#severity-and-confidence-values` (explicit id, every
  language) with `#severity-scale`, `#severity-per-finding` and
  `#severity-and-confidence`; the occurrence fields; `profileExcludes`
  requirements no longer experimental.
- Packs: `#severity-levels` (a pack rule's `meta.severities`), variant and
  override grading, `checkPack`'s reason-code check, requirement laws stable
  (nothing experimental in 1.20), `^1.20.0` from `new`, WAI-ARIA 1.2.0.
- Baseline: the 1.20 move (`ARIA_PROHIBITED_CHILD_RADIOGROUP`). HTML report
  and SARIF: the finding's severity and `severityBasis`. CLI, test-matchers
  and binding pages: gates and messages that read each finding. Rules intro:
  the Severity column is a rule's highest level. Procedures: laws stable.
- FAQ: `#results-changed-1-20` first, dated (move or drop it later);
  `#results-changed-1-19` moved down; `#results-changed-1-18` dropped (nothing
  linked to it); "From 1.19" under `#baseline-after-upgrade`.
- Samples re-run with CLI 1.8.0 on core 1.20.0: each graded finding gets a
  `severity: … — why` line (wrapped by hand at 80 columns, as the published
  samples are; the CLI doesn't wrap), `page-title-present` is `moderate`,
  `button-name-present` `critical`, `heading-order` `moderate`. The
  test-matchers failure message was generated with test-matchers 2.1.0 under
  jsdom (its README's sample still says core 1.17.0). Homepage terminal,
  sample HTML reports and procedures follow.

## Core 1.20.1 update (2026-12-19)

Pinned `@surea11y/core` 1.20.1 (bindings, CLI, test-matchers and packs
unchanged). Fixes results under jsdom 31; the CLI uses jsdom 29.1.1, so its
samples didn't change. No rule text, review step or locale count changed.
Every language:

- Known limitations: the font-size, currency-sign and layered-CSS entries say
  "jsdom 29 and earlier" and what jsdom 31 does, with explicit ids
  (`#jsdom-font-size`, `#jsdom-currency-sign`, `#jsdom-layered-css`).
  Standalone: the jsdom setup file runs once the document is parsed.
- FAQ: two 1.20.1 entries in `#results-changed-1-20`.
- Samples re-run with CLI 1.8.0 on core 1.20.1: same output, version line
  only; test-matchers, Output schema, the homepage terminal and Packs
  (`^1.20.1` from `surea11y-pack new`) follow. Sample HTML reports and
  procedures regenerated (core's 24 px toggles, procedures page reflow).
- From the `tested-badge` branch: `check:a11y` scans every built `.html`
  page (sample reports and procedures included), and the accessibility
  statement gives the build's release date (`src/components/statementDates.js`,
  README "Release date"). The footer's bottom row repeats it beside the core
  version the site documents (`footer.documents`, `footer.released`; from
  `engine.generated.json`), so every deploy changes every page's HTML.

## Core 1.21.0 update (2026-12-24)

Pinned `@surea11y/core` 1.21.0 and `@surea11y/playwright` 2.1.1. One new rule
(`link-line-contrast`), eleven rule texts and two examples retranslated. Every
language:

- Best practices run only when asked for: Engine options, WCAG mapping, How
  rules are organized, and the test-matchers page say so.
- FAQ: `#results-changed-1-21` first, and "From 1.20" under
  `#baseline-after-upgrade`. Baseline: the 1.21 move.
- Output schema: `#questions-asked-once` (`questionGroups`). Known limitations:
  `#jsdom-link-underline`, and gradients in the browser contrast entry.
- Samples re-run with CLI 1.8.1 and test-matchers 2.1.1: the question that
  leans fail is `heading-quality` now, since `heading-order` fails and is a
  best practice.
- `landmark-role-name-present`: core 1.21.0's failing example still says "Not a
  failure"; the translations say it fails as a best practice.

## Core 1.21.1 update (2026-12-25)

Pinned `@surea11y/core` 1.21.1 (bindings, CLI, test-matchers and packs
unchanged), and moved every other dependency to its latest version. No new
rule. Every language:

- FAQ: two 1.21.1 entries in `#results-changed-1-21`.
- Rule texts: the shadow clause in `contrast-computable`, and a third example
  in `table-th-has-data-cells`. `landmark-role-name-present`'s failing example
  now says what the translations already said.
- Samples re-run with CLI 1.8.1 on core 1.21.1: same output, version line only;
  `surea11y-pack new` writes `^1.21.1`.

## How the engine is tested (2026-12-25)

New page `/conformance/engine-testing/` (`EngineTestingContent`), in every
language, linked from the homepage's ACT section, whose third figure now reads
"W3C test cases, no false positives".

- Its figures are core 1.21.1's: 957 examples, 60 rules, 22 (jsdom) and 17
  (Chromium) bad examples not flagged, and the scan times of core's
  `docs/PERFORMANCE.md`. Check them at every core release, and the same
  figures on the homepage and the EARL page.
- It compares surea11y only with its own releases. Keep other tools out of it.

## Core 1.22.0 update (2026-12-31)

Pinned `@surea11y/core` 1.22.0. No new rule. Every language:

- FAQ: `#results-changed-1-22` first, and "From 1.21" under
  `#baseline-after-upgrade`. Baseline: the 1.22 move.
- Output schema: `#checks-as-tasks` (`reviewTasks`). HTML report: the task
  cards and the line that counts the questions.
- Rule texts: eight, five of them for `data.reason: 'modalDialogOpen'`.
- How the engine is tested: 1.22.0's scan times. The W3C counts are the same.
- Samples re-run on core 1.22.0: same output, version line only. The sample
  report has the new line above its cards.

## Core 1.22.1 update (2027-01-02)

Pinned `@surea11y/core` 1.22.1, and `astro` and `@astrojs/react` at their
latest versions. No new rule and no changed rule text. Every language:

- FAQ: one 1.22.1 entry in `#results-changed-1-22`.
- How the engine is tested: the W3C table names 1.22.1, with the same counts,
  and the speed list says it takes as long as 1.22.0.
- Samples: version line only.
- Later the same day: W3C's corpus went from 957 to 959 cases (same 22 and 17
  unflagged), and the time against 1.8.0 from 1.51 to 1.7, measured directly
  (core's `docs/PERFORMANCE.md`, run 23).
