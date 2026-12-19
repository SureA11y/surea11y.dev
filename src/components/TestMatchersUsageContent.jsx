import React from "react";
import { CodeBlock } from "./design-system/core/CodeBlock.jsx";
import { DataTable } from "./design-system/data/DataTable.jsx";

const core = "https://github.com/SureA11y/core/blob/main";

const apiRows = [
	{
		id: "received",
		param: <code>received</code>,
		type: (
			<>
				<code>Element</code>, <code>Document</code>, or scan result
			</>
		),
		meaning: (
			<>
				What to check. A DOM <code>Element</code>/<code>Document</code> is scanned automatically;
				an object shaped like <code>{"{ checksResults: [...] }"}</code> is asserted on directly,
				with no scan performed. Anything else throws a <code>TypeError</code>.
			</>
		),
	},
	{
		id: "engineOptions",
		param: <code>engineOptions</code>,
		type: "object (optional)",
		meaning: (
			<>
				Passed straight through to <code>@surea11y/core</code>'s scan — the same options object
				used everywhere else in the ecosystem (see <a href="/configuration/engine-options/">Engine options</a>). Ignored
				when <code>received</code> is already a scan result.
			</>
		),
	},
	{
		id: "runOnly",
		param: <code>runOnly</code>,
		type: "object, string or string[] (optional)",
		meaning: (
			<>
				Passed straight through as the scan's <code>runOnly</code>: a WCAG target (
				<code>{"{ wcag: { version: '2.2', level: 'AA' } }"}</code>), <code>bestPractices</code>,
				rule ids or tags. See <a href="#choosing-a-wcag-target">Choosing a WCAG target</a>. Ignored
				when <code>received</code> is already a scan result.
			</>
		),
	},
	{
		id: "options",
		param: <code>options</code>,
		type: "object (optional)",
		meaning: (
			<>
				<code>{"{ failOnSeverity, leanFail, wcagOnly, howToCheck, failGate }"}</code>: see{" "}
				<a href="#failing-only-on-serious-problems">Failing only on serious problems</a> and{" "}
				<a href="#questions-that-likely-fail">Questions that likely fail</a>. Each overrides the
				default <code>configureA11yMatchers()</code> set.
			</>
		),
	},
];

export function TestMatchersUsageContent() {
	return (
		<>
			<p>
				For unit and component tests. Assert accessibility inline in a Jest or Vitest suite, against
				whatever DOM the test already has, rather than driving a real or headless browser. If you're
				testing full rendered pages instead, see <a href="/getting-started/">the browser-driven bindings</a>.
			</p>
			<p>
				<a href="https://github.com/SureA11y/test-matchers"><code>@surea11y/test-matchers</code></a>{" "}
				gives you two matchers:
			</p>
			<ul>
				<li><code>toHaveNoA11yViolations()</code>;</li>
				<li><code>toHaveAnnounced()</code>, for live regions.</li>
			</ul>
			<p>
				Both plug into either framework's <code>expect.extend()</code> unmodified, with no
				framework-specific code of their own. They scan whatever jsdom-based environment your test
				already runs under. The package doesn't depend on <code>jsdom</code> itself or set one up for
				you.
			</p>
			<p>
				surea11y's engine is synchronous, so this matcher is too. There's no <code>await</code> to
				forget, and so no silent pass on a resolved promise.
			</p>
			<CodeBlock lines={[{ text: "npm install --save-dev @surea11y/core @surea11y/test-matchers", command: true }]} />
			<p>
				<code>@surea11y/core</code> is the engine the matcher runs; install it with the matcher, as
				above. To check built HTML from the terminal or a CI step instead, outside a test runner,
				see <a href="/getting-started/cli/">CLI</a>.
			</p>

			<h2>Setup</h2>
			<p>
				Your test environment must already be jsdom-based: this matcher scans whatever{" "}
				<code>document</code>/<code>window</code> it provides. Register the matcher once, in
				whichever setup file your test runner already loads:
			</p>
			<h3>Jest</h3>
			<CodeBlock
				lang="js"
				lines={[
					"// jest.setup.js",
					"expect.extend({",
					"  toHaveNoA11yViolations: require('@surea11y/test-matchers').toHaveNoA11yViolations",
					"});",
					"",
					"// jest.config.js",
					"module.exports = {",
					"  testEnvironment: 'jsdom',   // or the explicit jest-environment-jsdom package, depending on your Jest version",
					"  setupFilesAfterEnv: ['./jest.setup.js']",
					"};",
				]}
			/>
			<h3>Vitest</h3>
			<CodeBlock
				lang="js"
				lines={[
					"// vitest.setup.js",
					"import { expect } from 'vitest';",
					"import { toHaveNoA11yViolations } from '@surea11y/test-matchers';",
					"",
					"expect.extend({ toHaveNoA11yViolations });",
					"",
					"// vitest.config.js",
					"export default {",
					"  test: {",
					"    environment: 'jsdom',   // Vitest doesn't bundle jsdom -- install it as a devDependency too",
					"    setupFiles: ['./vitest.setup.js']",
					"  }",
					"};",
				]}
			/>
			<p>
				The bundled <code>.d.ts</code> augments both Jest's global <code>jest.Matchers</code>{" "}
				interface and Vitest's <code>@vitest/expect</code> interfaces. It needs no{" "}
				<code>@types/jest</code> or <code>vitest</code> import to ship it. Whichever framework is
				actually installed, only the matching augmentation takes effect.
			</p>

			<h2>Usage</h2>
			<p>Works against a plain DOM node:</p>
			<CodeBlock
				lang="js"
				lines={[
					"test('no accessibility violations', () => {",
					"  document.body.innerHTML = '<img src=\"logo.png\">';",
					"",
					"  expect(document.body).toHaveNoA11yViolations(); // fails: missing alt",
					"});",
				]}
			/>
			<p>
				...or any testing-library <code>container</code>: React Testing Library's, Vue Test Utils'{" "}
				<code>wrapper.element</code>, Angular Testing Library's, Svelte Testing Library's. All of
				them expose a rendered DOM element the same way:
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"const { render } = require('@testing-library/react');",
					"",
					"test('MyComponent has no accessibility violations', () => {",
					"  const { container } = render(<MyComponent />);",
					"",
					"  expect(container).toHaveNoA11yViolations();",
					"});",
				]}
			/>
			<p>
				This is framework-agnostic on the test-runner side too. The snippets above are identical
				whether they run under Jest or Vitest, once the matcher is registered.
			</p>

			<h3>Asserting <code>.not</code></h3>
			<CodeBlock
				lang="js"
				lines={[
					"test('a page with a violation fails the assertion', () => {",
					"  document.body.innerHTML = '<main><img src=\"logo.png\"></main>';",
					"",
					"  expect(document.body).not.toHaveNoA11yViolations();",
					"});",
				]}
			/>

			<h3>Reusing one scan across multiple assertions</h3>
			<p>
				If you're already computing a surea11y scan result yourself, to assert on specific rules
				across several <code>it()</code> blocks without re-scanning each time, pass the result
				object directly instead of a DOM node:
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"const { runDomRulesInPage } = require('@surea11y/core');",
					"",
					"const result = runDomRulesInPage(null, '#main', {}, null);",
					"expect(result).toHaveNoA11yViolations();",
				]}
			/>

			<h2>Filtering and configuring scans</h2>
			<p>
				The second argument accepts anything <code>@surea11y/core</code> accepts. See{" "}
				<a href="/configuration/engine-options/">Engine options</a> for the full surface. A few
				common cases:
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"// Only run rules relevant to WCAG 2.0 A",
					"expect(container).toHaveNoA11yViolations({ tags: { include: 'wcag2a' } });",
					"",
					"// Skip a rule you've decided not to enforce yet",
					"expect(container).toHaveNoA11yViolations({ rules: { exclude: 'target-size-minimum' } });",
					"",
					"// Ignore a third-party widget you don't control",
					"expect(container).toHaveNoA11yViolations({ excludeSelectors: ['.intercom-launcher'] });",
					"",
					"// EN 301 549 V4.1.1 (WCAG 2.2 A and AA); 'en301549-v3.2.1' for V3.2.1 (WCAG 2.1 A and AA)",
					"expect(container).toHaveNoA11yViolations({ profile: 'en301549-v4.1.1' });",
				]}
			/>
			<p>
				<code>{"{ output: { maxOccurrencesPerRule } }"}</code> keeps at most that many occurrences
				per rule in the result, without changing what fails.
			</p>

			<h3 id="choosing-a-wcag-target">Choosing a WCAG target (<code>runOnly</code>)</h3>
			<p>The third argument is the scan's <code>runOnly</code>, passed to the engine as it is.</p>
			<dl>
				<dt><code>runOnly.wcag</code></dt>
				<dd>
					Selects by conformance target. <code>{"{ wcag: { version: '2.2', level: 'AA' } }"}</code>{" "}
					runs the rules for WCAG 2.2's Level A and AA criteria, by the level each criterion has in
					that version.
				</dd>
				<dt><code>bestPractices: true</code></dt>
				<dd>
					Adds the rules that name no WCAG criterion, such as <code>region</code> and{" "}
					<code>heading-order</code>. On its own it runs only those. Beside{" "}
					<code>engineOptions.profile</code> it adds them to the profile's rules.
				</dd>
			</dl>
			<CodeBlock
				lang="js"
				lines={[
					"// WCAG 2.2 A and AA",
					"expect(container).toHaveNoA11yViolations({}, { wcag: { version: '2.2', level: 'AA' } });",
					"",
					"// The same, and the best practices",
					"expect(container).toHaveNoA11yViolations({}, { wcag: { version: '2.2', level: 'AA' }, bestPractices: true });",
				]}
			/>
			<p>
				<code>runOnly</code> also takes rule ids and tags (<code>includeRuleIds</code>,{" "}
				<code>tags</code>, <code>excludeRuleIds</code>, ...). These add to a target's rules; the
				excludes apply after. Rule ids are read in any case (<code>'IMG-ALT-PRESENT'</code>).
			</p>
			<p>
				A <code>runOnly</code> that selects anything replaces the selection in{" "}
				<code>engineOptions.rules</code>/<code>.tags</code> outright: give a selection one way or the
				other, not both. Pass <code>{"{}"}</code> or <code>null</code> as <code>engineOptions</code>{" "}
				when you only need <code>runOnly</code>.
			</p>
			<p>
				A target implies its level. A test that names rules or tags instead can set one with{" "}
				<code>engineOptions.wcagLevel</code> (<code>@surea11y/core</code> 1.12.0 and later). It sets
				the level of the criteria the scan reports, without changing which rules run.
			</p>
			<p>
				<code>contrast-computable</code> checks 1.4.3 (AA) and 1.4.6 (AAA), so the scan below
				reports only 1.4.3. The assertion gates on <code>fail</code> outcomes, so this changes the
				criteria in the result rather than what fails the test.
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"expect(container).toHaveNoA11yViolations({ wcagLevel: 'AA' }, { includeRuleIds: ['contrast-computable'] });",
				]}
			/>

			<h2 id="packs">Scanning with packs</h2>
			<p>
				A <a href="/configuration/packs/">pack</a> brings rules, a standard or a checklist, and
				their profiles and messages, from a package of its own. The matcher scans in Node, so a pack
				is passed as the object itself, in <code>engineOptions.packs</code>. Its profile is chosen
				with <code>engineOptions.profile</code>:
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"const acmePolicy = require('./acme-policy-pack');",
					"const policy = { packs: [acmePolicy], profile: 'acme-web-2026' };",
					"",
					"test(\"a page that breaks the pack's house rule fails the assertion\", () => {",
					"  document.body.innerHTML = '<main><h1>Welcome</h1><video autoplay src=\"intro.mp4\"></video></main>';",
					"  expect(document).not.toHaveNoA11yViolations(policy);",
					"});",
					"",
					"// A pack's checklist profile, and the best practices",
					"expect(container).toHaveNoA11yViolations(policy, { bestPractices: true });",
				]}
			/>
			<p>
				A pack's own rules appear in the result like core's, with ids that start with its namespace
				(<code>acme-no-autoplay</code>).
			</p>
			<p>
				Keep the pack objects in one place, such as a setup file or a module. Core prepares an
				engine for each set of pack objects and keeps it for the next scan with the same ones.
			</p>
			<p>
				A pack core can't run is listed in the result's <code>skippedPacks</code>, and the
				assertion fails on it rather than passing with the pack's rules never run. Core can't run a
				pack when:
			</p>
			<ul>
				<li>its <code>core</code> range leaves out the installed core;</li>
				<li>it isn't valid;</li>
				<li>its namespace clashes with another pack's.</li>
			</ul>
			<p id="several-profiles">
				With <code>@surea11y/core</code> 1.15 and test-matchers 1.5.0, <code>profile</code> also
				takes a list, to judge the component by{" "}
				<a href="/configuration/engine-options/#several-profiles">several profiles at once</a>, such
				as a pack's beside WCAG's. Each profile judges it as it would alone.
			</p>
			<p>The assertion fails on:</p>
			<ul>
				<li>a failure under any of the profiles;</li>
				<li>a profile in the list that didn't run, since the scan judged less than it was asked to;</li>
				<li>a single profile the scan didn't apply, which scans by core's default rules.</li>
			</ul>
			<CodeBlock
				lang="js"
				lines={[
					"const waiAria = require('@surea11y/pack-wai-aria');",
					"",
					"expect(container).toHaveNoA11yViolations({ packs: [waiAria], profile: ['wcag22-aa', 'wai-aria-1.2'] });",
				]}
			/>

			<h2>API</h2>
			<DataTable
				label="Matcher parameters"
				rowKey="id"
				columns={[
					{ key: "param", label: "Param", width: "18%" },
					{ key: "type", label: "Type", width: "26%" },
					{ key: "meaning", label: "Meaning", wrap: true },
				]}
				rows={apiRows}
			/>
			<p>
				The second argument can instead be one object holding them all,{" "}
				<code>{"{ engineOptions, runOnly, failOnSeverity, leanFail, wcagOnly, howToCheck, failGate }"}</code>:{" "}
				<code>{"toHaveNoA11yViolations({ leanFail: true })"}</code>. It's read that way when it has
				any of those keys, none of which is an engine option. An object that mixes them with engine
				options throws a <code>TypeError</code>.
			</p>
			<p>
				The matcher returns the <code>{"{ pass, message }"}</code> shape both frameworks'{" "}
				<code>expect.extend()</code> expect. You never call it directly: it's wired up once via{" "}
				<code>expect.extend()</code>, as shown in Setup above.
			</p>
			<p>The package also exports:</p>
			<ul>
				<li>
					<code>configureA11yMatchers(options)</code>, for defaults across the suite;
				</li>
				<li>
					<code>installInternalsHook(win?)</code>, for <a href="#web-components">Web components</a>;
				</li>
				<li>
					<code>installListenerHook(win?)</code>, <code>installLiveRegionHook(win?, options?)</code>{" "}
					and the <code>toHaveAnnounced()</code> matcher, for{" "}
					<a href="#listener-and-live-region-hooks">Click handlers and live regions</a>.
				</li>
			</ul>

			<h2>What it checks and doesn't</h2>

			<h3>Only failures gate the assertion</h3>
			<p>
				This matches every other surea11y binding's convention: <code>cantTell</code> results are
				advisory, not failures. Each finding is read by its own outcome, not its rule's. A rule that
				fails one element can ask about another, and that question isn't counted as a failure.
			</p>
			<p>
				A vague link like <code>&lt;a href="/pricing"&gt;Click here&lt;/a&gt;</code> is{" "}
				<code>cantTell</code>, not <code>fail</code>. It doesn't break a passing test on its own
				unless you ask for that with <code>leanFail</code> (see{" "}
				<a href="#questions-that-likely-fail">Questions that likely fail</a>). When an assertion{" "}
				<em>does</em> fail for other reasons, the questions are listed after the failures, so they
				stay visible.
			</p>
			<p>
				See <a href="/help/known-limitations/">Known limitations</a> for what this engine won't
				automate at all.
			</p>

			<h3>A scan that couldn't check what it was asked to fails</h3>
			<p>Rather than passing on nothing, the assertion fails on:</p>
			<ul>
				<li>
					an element that is not in the document the scan runs in (detached, or from another
					document);
				</li>
				<li>a custom rule that did not run (listed in <code>skippedCustomRules</code>);</li>
				<li>a pack that did not run (listed in <code>skippedPacks</code>);</li>
				<li>
					a profile that did not run (listed in <code>engine.profilesNotRun</code>), or a single
					profile the scan didn't apply;
				</li>
				<li>
					a scan its time budget cut short (<code>{"{ timeBudgetMs }"}</code>, the rules it didn't
					start listed in <code>notRun</code>; test-matchers 1.7.0 and later).
				</li>
			</ul>
			<p>
				The message names each with the reason. A custom rule the test excludes itself is not a gap,
				and doesn't fail it.
			</p>

			<h3>A call with no selection runs the best practices</h3>
			<p>
				A call with no selection runs the best practices too. One of them, <code>empty-heading</code>,
				fails a heading with no accessible name (<code>@surea11y/core</code> 1.12 and later). A
				component that renders <code>&lt;h2&gt;&lt;/h2&gt;</code>, often a title prop left empty in
				the test, fails a default call.
			</p>
			<p>
				A screen reader announces that heading with nothing in it: give the test real content or fix
				the component. A call with a WCAG target leaves the best practices out, so it doesn't run
				this rule.
			</p>

			<h3>WCAG fails only where WCAG fails</h3>
			<p>
				With <code>@surea11y/core</code> 1.15 and later, the ARIA and HTML structure rules ask (
				<code>cantTell</code>, uncertainty <code>spec-only</code>) instead of failing where only
				WAI-ARIA or the HTML content model is broken. Examples: an attribute the role doesn't
				support, an unnamed grid or dialog, a heading in a list. Such a finding doesn't fail the
				assertion.
			</p>
			<p>
				The failure message lists it with the questions, and it keeps its reason code. To fail on
				it by WAI-ARIA, add the <a href="/configuration/packs/#wai-aria-pack">WAI-ARIA pack</a>'s
				profile.
			</p>

			<h3>Contrast where jsdom can't measure</h3>
			<p>
				jsdom has no layout. With <code>@surea11y/core</code> 1.18 and later, text over a drawn SVG
				shape, or a <code>::before</code> or <code>::after</code> that may lie under it, is a
				question (<code>cantTell</code>) instead of a guess. It fails the assertion only with{" "}
				<code>leanFail</code>.
			</p>

			<h3>When the scan throws</h3>
			<p>
				The scan itself can throw. The test then fails with the engine's error, which carries a{" "}
				<code>code</code>:
			</p>
			<dl>
				<dt><code>INVALID_RUN_ONLY</code></dt>
				<dd>
					A rule or tag list in which no value names a rule or a tag, or a{" "}
					<code>runOnly.wcag</code> target that isn't one.
				</dd>
				<dt><code>INVALID_ENGINE_OPTIONS</code></dt>
				<dd>
					With <code>strictOptions: true</code>, an option the engine doesn't read or a value it
					can't use.
				</dd>
				<dt><code>PAGE_BUILTINS_BROKEN</code></dt>
				<dd>The test's or the page's own code broke a JavaScript built-in the engine relies on.</dd>
			</dl>

			<h3>Scoping to an element</h3>
			<p>
				Scoping to an element only reports what's inside it. A failure elsewhere on the page never
				fails an assertion scoped to one <code>container</code>. Under the hood the scanned element
				is temporarily tagged with a unique attribute and scanned by that selector, invisibly to
				your test.
			</p>

			<h3>Whole-page rules</h3>
			<p>
				A handful of rules check a whole-page fact, not anything in a specific subtree.{" "}
				<code>page-title-present</code>, <code>html-lang-attr-present</code> and a few others check{" "}
				<code>document.title</code>/<code>document.documentElement</code> directly. Asking whether{" "}
				<em>the page</em> has a title makes no sense for an arbitrary component snippet.
			</p>
			<p>
				Passing an <code>Element</code> (a testing-library <code>container</code>,{" "}
				<code>document.body</code>) reports these <code>notApplicable</code> rather than{" "}
				<code>fail</code>, so a missing <code>&lt;title&gt;</code> never breaks a component-level
				test. Passing <code>document</code> itself evaluates them for real.
			</p>
			<p>
				If you do scan <code>document</code> directly, set <code>document.title</code> and{" "}
				<code>document.documentElement</code>'s <code>lang</code> once in your setup file rather
				than per test.
			</p>

			<h2 id="failing-only-on-serious-problems">Failing only on serious problems</h2>
			<p>
				Every rule result has a severity: <code>critical</code>, <code>serious</code>,{" "}
				<code>moderate</code> or <code>minor</code>. To start by failing tests on serious problems
				while the rest are still reported, set a level:
			</p>
			<ul>
				<li>for the whole suite, in the setup file with <code>configureA11yMatchers()</code>;</li>
				<li>
					for one assertion, in its options, which override the default (
					<code>failOnSeverity: null</code> turns it off there).
				</li>
			</ul>
			<CodeBlock
				lang="js"
				lines={[
					"// jest.setup.js (vitest.setup.js: the same, with import)",
					"const { toHaveNoA11yViolations, configureA11yMatchers } = require('@surea11y/test-matchers');",
					"",
					"expect.extend({ toHaveNoA11yViolations });",
					"configureA11yMatchers({ failOnSeverity: 'serious' });",
					"",
					"// one assertion",
					"expect(container).toHaveNoA11yViolations({ failOnSeverity: 'critical' });",
				]}
			/>
			<p>
				The failing rules below the level don't fail the test. When it does fail, the message lists
				every failure and marks those below the level. It's the same gate as{" "}
				<code>surea11y scan --fail-on-severity</code>.
			</p>
			<p>
				With core 1.20 and test-matchers 2.1.0 or later, each finding is marked and counted by its
				own severity, with why it has it (<code>Severity moderate: …</code>). So a serious rule's
				moderate finding reads as below a <code>serious</code> level. Whether the assertion fails is
				still decided by the rule's severity.
			</p>
			<p>
				A scan that left something out (a scope that matched nothing, a custom rule or pack that
				didn't run) fails the assertion whatever the level.
			</p>

			<h2 id="questions-that-likely-fail">Questions that likely fail</h2>
			<p>
				A <code>cantTell</code> is a question for a person. A question can lean (
				<code>@surea11y/core</code> 1.14 and later): where the page's evidence points one way, it
				says which (<code>fail</code> or <code>pass</code>) and why. Each question of a core rule
				also carries the steps to answer it (<code>howToCheck</code>).
			</p>
			<p>A failure message lists the questions after the failures, in this order:</p>
			<ol>
				<li>those that likely fail, each with its reason;</li>
				<li>those that likely pass, each with its reason;</li>
				<li>the open ones, by rule.</li>
			</ol>
			<p>
				<code>{"{ howToCheck: true }"}</code> lists every question in full, with its steps.
			</p>
			<p>By default a question never fails the test. Two options change what counts:</p>
			<dl>
				<dt><code>{"{ leanFail: true }"}</code></dt>
				<dd>Also fails the test on the questions that likely fail.</dd>
				<dt><code>wcagOnly: true</code></dt>
				<dd>Leaves out the questions of best-practice rules.</dd>
			</dl>
			<CodeBlock
				lang="js"
				lines={[
					"test('the settings page has no failures or likely failures', () => {",
					"  const { container } = render(<Settings />); // an <h1>, then an <h3>",
					"  expect(container).toHaveNoA11yViolations(); // passes: heading-order is a question",
					"  expect(container).toHaveNoA11yViolations({ leanFail: true }); // fails: it leans fail",
					"  expect(container).toHaveNoA11yViolations({ leanFail: true, wcagOnly: true }); // passes: heading-order is a best practice",
					"});",
				]}
			/>
			<p>
				It's opt-in because a lean is evidence, not proof: whether a finding leans, and which way,
				may change in a minor release of core. <code>{"configureA11yMatchers({ leanFail: true })"}</code>{" "}
				turns it on for the whole suite.
			</p>

			<h2 id="fail-gate">Faster fail-only assertions</h2>
			<p>
				With test-matchers 1.8.0 and core 1.19 or later, <code>{"{ failGate: true }"}</code> leaves
				out of the scan the built-in rules core documents as never failing. The same failures fail
				the same assertions, and each scan takes less time.
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"configureA11yMatchers({ failGate: true });",
					"expect(container).toHaveNoA11yViolations({ failGate: true });",
				]}
			/>
			<ul>
				<li>
					The rules a pack or a custom rule changes still run, and so does a rule a{" "}
					<code>runOnly</code> object names in <code>includeRuleIds</code>.
				</li>
				<li>
					The questions of the rules left out no longer appear in the failure message, so it can't
					be combined with <code>leanFail</code>: a <code>TypeError</code> says so.
				</li>
				<li>
					With core 1.18, a pack named only by string, or a <code>runOnly</code> given as a list,
					the scan runs every rule.
				</li>
			</ul>
			<p>
				See <a href="/getting-started/standalone/#only-the-fails">Only the fails</a> in Standalone.
			</p>

			<h2 id="web-components">Web components</h2>
			<p>
				Many web components keep their <code>ElementInternals</code> in a private field, and name
				themselves, set their states or give themselves a role through it. No script can read those
				back.
			</p>
			<p>
				By default the scan then asks about such an element (<code>cantTell</code>) instead of
				judging it. The test doesn't fail, but nothing is checked either, and a role set this way
				isn't seen at all.
			</p>
			<p>
				<code>installInternalsHook(win?)</code> lets the scan read them. Call it once in the setup
				file, before any component is defined, so it sees every <code>attachInternals()</code>{" "}
				call. <code>win</code> defaults to the global <code>window</code>:
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"// jest.setup.js",
					"const {",
					"  toHaveNoA11yViolations,",
					"  installInternalsHook",
					"} = require('@surea11y/test-matchers');",
					"",
					"installInternalsHook();",
					"expect.extend({ toHaveNoA11yViolations });",
				]}
			/>
			<CodeBlock
				lang="js"
				lines={[
					"// vitest.setup.js",
					"import { expect } from 'vitest';",
					"import {",
					"  toHaveNoA11yViolations,",
					"  installInternalsHook",
					"} from '@surea11y/test-matchers';",
					"",
					"installInternalsHook();",
					"expect.extend({ toHaveNoA11yViolations });",
				]}
			/>
			<p>With the hook installed:</p>
			<ul>
				<li>a component that names itself through its internals passes;</li>
				<li>one that attaches internals but sets no name fails like any unnamed control;</li>
				<li>one that is a <code>switch</code> only through its internals is checked as one.</li>
			</ul>
			<p>
				A scan result's <code>engine.environment.internalsHook</code> says whether the hook was
				there. The hook wraps <code>HTMLElement.prototype.attachInternals</code> in the test window.
				That's harmless in a test, and it's why the hook is opt-in.
			</p>
			<p>
				Under Vitest the hook is recorded as <code>'early'</code> too (<code>@surea11y/core</code>{" "}
				1.14 and later), so a component that never attached internals isn't a question there.
			</p>
			<p>
				One limit: <code>jest-environment-jsdom</code> 30 ships jsdom 26, where a component that sets
				an ARIA property on its internals throws, hook or not. Vitest with jsdom 29 handles it.
			</p>
			<p>
				The{" "}
				<a href="https://github.com/SureA11y/test-matchers#web-components-names-set-through-elementinternals">
					web components section of the package README
				</a>{" "}
				has the details.
			</p>

			<h2 id="listener-and-live-region-hooks">Click handlers and live regions</h2>
			<p>
				Two more opt-in hooks (<code>@surea11y/core</code> 1.14 and later) install the same way, in
				the setup file before any of your code runs. Install only the ones you want; each is
				independent:
			</p>
			<dl>
				<dt><code>installListenerHook()</code></dt>
				<dd>
					Records the click, key, focus and mouse listeners added from then on, so the keyboard
					rules judge them. A <code>&lt;div role="button"&gt;</code> that only listens for{" "}
					<code>click</code> fails (<code>CLICK_HANDLER_NO_KEY_LISTENER</code>), and passes once it
					also listens for <code>keydown</code>.
				</dd>
				<dt><code>installLiveRegionHook()</code></dt>
				<dd>
					Records what the page's live regions are given. The scan asks about a region added with
					its text already in it, which screen readers commonly don't announce.{" "}
					<code>toHaveAnnounced()</code> checks that an action told the user something.
				</dd>
			</dl>
			<CodeBlock
				lang="js"
				lines={[
					"// jest.setup.js (vitest.setup.js: the same, with import)",
					"const {",
					"  toHaveNoA11yViolations,",
					"  toHaveAnnounced,",
					"  installInternalsHook,",
					"  installListenerHook,",
					"  installLiveRegionHook",
					"} = require('@surea11y/test-matchers');",
					"",
					"installInternalsHook();",
					"installListenerHook();",
					"installLiveRegionHook();",
					"expect.extend({",
					"  toHaveNoA11yViolations,",
					"  toHaveAnnounced",
					"});",
				]}
			/>
			<CodeBlock
				lang="js"
				lines={[
					"test('saving says so', async () => {",
					"  const user = userEvent.setup();",
					"  const { container } = render(<SaveBar />);",
					"  await user.click(screen.getByRole('button', { name: 'Save' }));",
					"",
					"  expect(container).toHaveAnnounced('Saved');",
					"  expect(window).not.toHaveAnnounced(/error/i);",
					"});",
				]}
			/>
			<p>
				A string must be the whole text; a RegExp may match part of it. On an element, only the
				live regions it is or contains count. On <code>window</code> or <code>document</code>, every
				announcement since the hook was installed counts.
			</p>
			<p>
				It's what the page made available to announce, not what a screen reader said.{" "}
				<code>toHaveAnnounced()</code> throws without the hook.
			</p>
			<p>Two things to know:</p>
			<ul>
				<li>
					React adds its listeners to the root it renders into, not to each element. On a React
					component the scan sees the root's listeners and judges its buttons by their markup, as
					without the hook.
				</li>
				<li>
					The live-region hook reads changes in batches. Render first and then act, with an{" "}
					<code>await</code> in between (<code>await user.click()</code>), as a real user does.
				</li>
			</ul>
			<p>
				The{" "}
				<a href="https://github.com/SureA11y/test-matchers#click-handlers-added-from-script-the-listener-hook">
					listener hook section of the package README
				</a>{" "}
				has the details.
			</p>
			<p id="modal-dialogs-in-jsdom">
				<strong>Modal dialogs in jsdom.</strong> A dialog opened with <code>showModal()</code> makes
				the page behind it inert: the scan doesn't judge it, and a live region there gets no
				announcement through.
			</p>
			<p>
				jsdom has no <code>showModal()</code>. An open <code>&lt;dialog aria-modal="true"&gt;</code>{" "}
				isn't taken as modal under jsdom (<code>@surea11y/core</code> 1.16 and later), as it isn't
				in a browser. A test that stands in for <code>showModal()</code> by setting{" "}
				<code>open</code> and <code>aria-modal="true"</code> says so to both, with test-matchers
				1.6.0 and later:
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"// setup file",
					"installLiveRegionHook(window, { assumeModal: true });",
					"",
					"// in a test",
					"expect(container).toHaveNoA11yViolations({ assumeModal: true });",
				]}
			/>
			<p>
				A text given to a region behind a modal dialog isn't counted by{" "}
				<code>toHaveAnnounced()</code> unless you pass <code>{"{ includeBehindModal: true }"}</code>.
				The failure message lists it either way.
			</p>
			<p>
				Another option to the hook, or a value that isn't a boolean, throws a <code>TypeError</code>.
			</p>

			<h2>Failure messages</h2>
			<p>
				The message lists every failing occurrence, not just every rule: one rule can flag several
				elements. Each occurrence comes with:
			</p>
			<ul>
				<li>the rule ID and severity;</li>
				<li>a human-readable summary;</li>
				<li>the failing element's selector;</li>
				<li>a fix hint where available.</li>
			</ul>
			<p>
				It names the <code>@surea11y/core</code> release that produced the result, to quote in a bug
				report. Then it lists the questions, which don't count as failures. With a skipped heading
				level beside the image:
			</p>
			<CodeBlock
				lines={[
					"expected no accessibility violations, but found 1:",
					"",
					"1) img-alt-present (serious): This <img> has no alt attribute.",
					"   at body > main > img",
					"   Add an alt attribute that says what the image shows, or alt=\"\" if the image is purely decorative.",
					"   Severity serious: A screen reader user gets no text for what the image shows, so its content is lost to them unless nearby text says the same.",
					"",
					"Scanned with @surea11y/core 1.20.1.",
					"",
					"2 findings need manual review (cantTell, not counted as failures):",
					"",
					"1) heading-order (moderate, likely fails): This level-3 heading \"Notifications\" follows the level-1 heading \"Settings\", skipping a level.",
					"   at body > main > h3",
					"   Go down one level at a time, so an <h2> is followed by an <h3> rather than an <h4>, and the outline of the page stays easy to follow.",
					"   Severity moderate: A screen reader user moving by headings may think a section is missing or misread how the sections nest, though the content can still be read.",
					"   Why it likely fails: The heading skips a level after the one before it.",
					"",
					"Open questions, which only a person can answer: manual-review.",
				]}
			/>
			<p>
				Before the version line, the message can carry notes on how the scan ran. The scan may have
				asked about custom elements it could have read with the{" "}
				<a href="#web-components">internals hook</a>, or judged findings the{" "}
				<a href="#listener-and-live-region-hooks">listener or live-region hook</a> would have
				decided. A line then says how many, and to install the hook.
			</p>
			<p>
				With <code>{"{ leanFail: true }"}</code>, the questions that likely fail move up into the
				failures, and the header counts both (<code>found 1 failure and 1 likely failure:</code>).
			</p>
			<p>A pack that did not run is named with the reason:</p>
			<CodeBlock
				lines={[
					"expected no accessibility violations, but the scan left out what it was asked to check:",
					"",
					"No accessibility violations found in what was scanned.",
					"",
					"Pack \"@acme/a11y-policy\" did not run: it supports core ^2.0.0, and this is core 1.20.1.",
					"",
					"Scanned with @surea11y/core 1.20.1.",
				]}
			/>

			<p>Runnable, side-by-side examples for both frameworks:</p>
			<ul>
				<li>
					the basics:{" "}
					<a href="https://github.com/SureA11y/test-matchers/blob/main/examples/basic.test.js">Jest</a>{" "}
					and{" "}
					<a href="https://github.com/SureA11y/test-matchers/blob/main/examples/basic.vitest.test.js">
						Vitest
					</a>
					;
				</li>
				<li>
					the same with a pack:{" "}
					<a href="https://github.com/SureA11y/test-matchers/blob/main/examples/pack.test.js">Jest</a>{" "}
					and{" "}
					<a href="https://github.com/SureA11y/test-matchers/blob/main/examples/pack.vitest.test.js">
						Vitest
					</a>
					;
				</li>
				<li>
					a small component checked with the listener and live-region hooks,{" "}
					<code>toHaveAnnounced()</code> and <code>leanFail</code>:{" "}
					<a href="https://github.com/SureA11y/test-matchers/blob/main/examples/hooks.test.js">Jest</a>{" "}
					and{" "}
					<a href="https://github.com/SureA11y/test-matchers/blob/main/examples/hooks.vitest.test.js">
						Vitest
					</a>
					.
				</li>
			</ul>
			<p>
				For the complete <code>engineOptions</code> surface (locale, contrast modes, shadow DOM,
				custom rules, WCAG-version tag combinations), see{" "}
				<a href={`${core}/docs/ENGINE_OPTIONS.md`}><code>ENGINE_OPTIONS.md</code></a>. This package
				forwards whatever you pass rather than duplicating that reference.
			</p>
			<p>
				Running SureA11y routinely as part of your testing? You can make that practice visible with{" "}
				<a href="/tested/">SureA11y Tested</a>.
			</p>
		</>
	);
}
