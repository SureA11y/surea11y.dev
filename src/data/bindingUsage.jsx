import React from "react";

/** Opens each binding's internals-hook section; the snippet and its binding-specific note follow. */
const webComponents = (
	<>
		<h2>Web components</h2>
		<p>
			Some components keep their <code>ElementInternals</code> in a private field and use it to
			name themselves, set their states or give themselves a role. No page script can read that
			back. By default the scan asks about such a component (<code>cantTell</code>) instead of
			judging it, and a role set only that way isn't checked at all.
		</p>
		<p>
			If you build or test a component library, install the binding's opt-in internals hook
			before the page's own scripts run. Those components are then judged like any other control:
		</p>
	</>
);

const hookCaveat = (repo) => (
	<p>
		The hook is for test and audit runs: it keeps what it records where any script on the page can
		read it, which is why it's opt-in. Without it, the scan says once when it asked about such
		components. See the{" "}
		<a href={`https://github.com/SureA11y/${repo}#web-components-the-internals-hook`}>README's internals hook section</a>{" "}
		for the details.
	</p>
);

/** Opens each binding's listener- and live-region-hook section; the snippet and its note follow. */
const moreHooks = (
	<>
		<h2>Click handlers and live regions</h2>
		<p>Two more opt-in hooks let the scan see what page scripts can't list afterwards:</p>
		<dl>
			<dt>The listener hook</dt>
			<dd>
				Most pages add their click handlers from script. Without the hook, the scan can't see that
				a <code>&lt;div role="button"&gt;</code> with a click listener does nothing from the
				keyboard. With it, such a button fails (<code>CLICK_HANDLER_NO_KEY_LISTENER</code>).
			</dd>
			<dt>The live-region hook</dt>
			<dd>
				It records what the page's live regions are given. The scan then asks about a status
				message added with its text already in it, which screen readers commonly don't announce.
				And <code>announcements()</code> returns what the page made available to announce, so a
				test can check that an action told the user something.
			</dd>
		</dl>
		<p>Install them before the page's own scripts run, like the internals hook:</p>
	</>
);

const moreHooksCaveat = (repo) => (
	<>
		<p>
			Like the internals hook, both are for test and audit runs: any script on the page can read
			what they record. <code>announcements()</code> is what the page made available to announce,
			not what a screen reader said.
		</p>
		<p>
			The hooks take effect from the next navigation, so one installed after the page loaded records nothing until a reload. <code>announcements()</code> then returns <code>null</code>: the live-region hook didn't run in that document. An empty list means it ran and nothing was announced.
		</p>
		<p>
			Without either hook, <code>getScanNotes()</code> says when findings it would have decided
			were judged without it. See the README's sections on the{" "}
			<a href={`https://github.com/SureA11y/${repo}#click-handlers-added-from-script-the-listener-hook`}>listener hook</a>{" "}
			and the{" "}
			<a href={`https://github.com/SureA11y/${repo}#live-regions-the-live-region-hook-and-announcements`}>live-region hook</a>{" "}
			for the details.
		</p>
	</>
);

/**
 * Several profiles and frames (binding 1.6.0), a time budget and a cap (binding 1.7.0), conditions, the severity gate and leaning
 * questions (binding 1.5.0), then a pointer to the
 * builder methods this page leaves to the binding's README. Ends with the
 * "Next steps" heading that the example link and next-steps line sit under.
 */
const alsoAvailable = (repo, { logger = true, conditions = null, cypress = false } = {}) => (
	<>
		<h2>More options</h2>

		<h3>Several profiles at once</h3>
		<p>
			With core 1.15 and binding 1.6.0 or later, <code>.options({"{ profile }"})</code> also takes a
			list: a pack's profile beside WCAG's or another pack's.{" "}
			{cypress ? (
				<code>{".withPacks('@surea11y/pack-wai-aria').options({ profile: ['wcag22-aa', 'wai-aria-1.2'] })"}</code>
			) : (
				<code>{".withPacks(waiAria).options({ profile: ['wcag22-aa', 'wai-aria-1.2'] })"}</code>
			)}{" "}
			judges the page by WCAG and by WAI-ARIA in one scan.
		</p>
		<ul>
			<li>
				A rule both profiles run is one check. Its outcome is the worst, and its{" "}
				<code>verdicts</code> say what each profile makes of it. See{" "}
				<a href="/configuration/engine-options/#several-profiles">Several profiles at once</a> in
				Engine options.
			</li>
			<li>
				A profile that didn't run is in <code>results.engine.profilesNotRun</code>, and{" "}
				<code>getScanGaps()</code> reports it as <code>'profile-not-run'</code>.
			</li>
		</ul>

		<h3>Frames, read as the browser reads them</h3>
		<ul>
			<li>
				A framed document is no page of its own, so its title, language, viewport and landmark
				rules are <code>notApplicable</code>.
			</li>
			<li>
				A frame under <code>aria-hidden</code> or <code>inert</code> is read as such. One behind an
				open modal dialog is left out. One in a shadow root is read through its host.
			</li>
			{cypress ? (
				<li>
					Cypress shows the app under test in a frame of its runner, so <code>.analyze()</code>{" "}
					passes <code>engineOptions.topLevelDocument: true</code> for it. The app is still judged
					as the page; the frames inside it are read as frames.
				</li>
			) : null}
		</ul>
		<p>
			Where only WAI-ARIA or the HTML content model is broken, the ARIA and HTML structure rules ask
			instead of failing. The findings keep their reason codes, so baselines still match. See{" "}
			<a href="/help/faq/#results-changed-1-15">"My results changed after upgrading to core 1.15"</a>{" "}
			in the FAQ. With <code>.screenshots()</code>, a <code>text-spacing-content-loss</code> finding
			is also pictured with the spacing applied.
		</p>

		<h3>A time budget and a cap</h3>
		<p>
			With core 1.18 and binding 1.7.0 or later,{" "}
			<code>{".options({ timeBudgetMs: 20000 })"}</code> stops the scan starting rules once it has
			spent that long. The budget includes the style sheets{" "}
			{cypress ? "fetched in the page before it" : "the binding fetches"}, which take half of it at
			most.
		</p>
		<p>
			A scan cut short is never a clean one. <code>getScanGaps()</code> reports it as{" "}
			<code>'scan-incomplete'</code>, naming the rules that didn't run and the style sheets not
			read. <code>.analyze()</code> warns about it and <code>formatFailures()</code> lists it.
		</p>
		<p>
			<code>{".options({ output: { maxOccurrencesPerRule: 50 } })"}</code> keeps at most that many
			occurrences per rule, failures first, without changing outcomes or gates. See{" "}
			<a href="/configuration/engine-options/#a-time-budget-timebudgetms">A time budget</a> in
			Engine options.
		</p>

		<h3>A gate that fails only on fails</h3>
		<p>
			With core 1.19 and binding 1.8.0 or later, <code>.failGate()</code> leaves out the built-in
			rules core documents as never failing. The fails are the same, and the scan takes less time.{" "}
			Rules named with <code>.withRules()</code> still run, and the rules a pack or a custom rule
			changes are kept.
		</p>
		{cypress ? (
			<p>
				The plugin works the list out in Node, so register <code>@surea11y/cypress/plugin</code> in{" "}
				<code>setupNodeEvents</code>. Without it, the scan runs every rule.
			</p>
		) : null}
		<p>
			Use it only for such a gate. The criteria those rules check read as not evaluated, and their{" "}
			<code>cantTell</code> findings are gone. See{" "}
			<a href="/getting-started/standalone/#only-the-fails">Only the fails</a> in Standalone.
		</p>
		{cypress ? null : (
			<>
				<h3>What a scan leaves in the page</h3>
				<p>
					From binding 1.8.0, core's engine goes to a page once per document, and a later scan of
					the same document sends only its arguments. A navigation starts a new document, which
					gets the engine again.
				</p>
				<p>
					The engine and the style sheets the binding fetched stay in two non-enumerable globals,{" "}
					<code>__surea11yEngine</code> and <code>__surea11yStyleSheets</code>. The page's own code
					doesn't see them in <code>Object.keys(window)</code>, but a test that checks a page's
					globals by name will.
				</p>
			</>
		)}

		<h3>Dark mode, phone widths and a severity gate</h3>
		<p>
			<code>{".conditions([{ colorScheme: 'dark' }, { width: 320 }])"}</code> scans the page as it
			is, then again under each condition, and returns one result. A rule's outcome is its worst
			across the scans, and each finding lists the conditions it was seen under.
		</p>
		<p>
			Each condition is a full scan, and <code>.frames(true)</code> can't be combined with it yet.{" "}
			{conditions}
		</p>
		<p>
			<code>{"getGatingFailures(results, { failOnSeverity: 'serious' })"}</code> returns the failing
			rules at that severity or above. A test can block on serious and critical problems first,
			while the rest are still reported. <code>formatFailures()</code> takes the same option.
		</p>
		<p>
			With core 1.20 and the bindings at 2.1.0 or later, <code>formatFailures()</code> reads each
			finding by its own severity. A serious rule's moderate finding is marked as below a{" "}
			<code>serious</code> gate, with a line saying why (<code>Severity moderate: …</code>). The
			gate itself stays the rule's.
		</p>

		<h3>Questions that lean, with steps</h3>
		<p>
			A <code>cantTell</code> finding can lean toward <code>fail</code> or <code>pass</code>, saying
			why. It also carries <code>howToCheck</code>, the steps a person follows to answer it.
		</p>
		<ul>
			<li>
				<code>formatFailures()</code> lists the questions that likely fail right after the
				failures, and prints the steps with <code>{"{ howToCheck: true }"}</code>.
			</li>
			<li>
				To fail a test on the likely failures too, add core's{" "}
				<code>leaningFailures(results)</code> to the gate.
			</li>
			{cypress ? (
				<li>
					In Cypress the steps come from the plugin: <code>setupNodeEvents</code> has to return
					what <code>surea11y(on, config)</code> returns. Without that, the result has no steps,
					and nothing fails.
				</li>
			) : null}
		</ul>

		<h3>Other builder methods</h3>
		<dl>
			<dt><code>.wcagLevel()</code></dt>
			<dd>Keeps the reported criteria to a WCAG level without changing which rules run.</dd>
			<dt><code>.includeMode('or')</code></dt>
			<dd>Runs a tag's rules plus rules you name.</dd>
			<dt><code>.plannedChecks()</code> and <code>.plannedCriteria()</code></dt>
			<dd>
				List what a scan will check before it runs, so a selection that runs nothing can't pass as
				a clean scan.
			</dd>
			{logger ? (
				<>
					<dt><code>.logger()</code></dt>
					<dd>Sends scan-gap warnings to your own log.</dd>
				</>
			) : null}
			<dt><code>.fetchStyleSheets(false)</code></dt>
			<dd>
				Stops <code>.analyze()</code> fetching the style sheets from other origins that the page
				can't read itself, for the rules that read CSS.
			</dd>
			<dt><code>getScanNotes(results)</code></dt>
			<dd>Says how the page was scanned.</dd>
		</dl>
		<p>
			See the <a href={`https://github.com/SureA11y/${repo}#readme`}>binding's README</a> for each.
		</p>

		<h2>Next steps</h2>
	</>
);

export const bindingUsage = {
	cypress: {
		intro: (
			<>
				<p>
					<a href="https://www.cypress.io/">Cypress</a> is a JavaScript end-to-end testing framework
					that runs your tests inside the browser itself, alongside the app under test. surea11y
					integrates through the{" "}
					<a href="https://github.com/SureA11y/cypress"><code>@surea11y/cypress</code></a> binding.
				</p>
				<h2>Installation</h2>
			</>
		),
		install: ["npm install @surea11y/core @surea11y/cypress cypress"],
		installNote: (
			<>
				<p>
					<code>cypress</code> is a <code>peerDependencies</code> entry. You need your own Cypress
					install for the types and runtime to resolve, as with any Cypress spec.
				</p>
				<h2>Usage</h2>
			</>
		),
		usage: [
			"// cypress/e2e/my-page.cy.js",
			"const { A11yCoreBuilder } = require('@surea11y/cypress');",
			"",
			"it('has no accessibility violations', () => {",
			"  cy.visit('https://example.com/');",
			"",
			"  new A11yCoreBuilder()",
			"    .include('#main')            // optional -- call multiple times for multi-region scans",
			"    .exclude('.cookie-banner')    // optional",
			"    .withWcag('2.2', 'AA')         // the rules for WCAG 2.2's A and AA criteria",
			"    .disableRules(['meta-refresh-no-exceptions'])",
			"    .analyze()",
			"    .then((results) => {",
			"      const fails = results.checksResults.filter((r) => r.outcome === 'fail');",
			"      expect(fails).to.have.length(0);",
			"    });",
			"});",
		],
		note: (
			<p>
				Unlike the driver-based bindings, the builder takes no <code>{"{ page }"}</code>,{" "}
				<code>{"{ browser }"}</code> or <code>{"{ driver }"}</code> argument: Cypress has no such
				handle. <code>cy</code> is ambient in every spec file and <em>is</em> the driver.{" "}
				<strong><code>analyze()</code> returns a Cypress chainable, not a Promise. Don't{" "}
				<code>await</code> it</strong>; call <code>.then()</code> as shown.
			</p>
		),
		packs: (
			<>
				<p>
					A <a href="/configuration/packs/">pack</a> is prepared in Node, and a Cypress spec runs in
					the browser. So in Cypress, <code>.withPacks()</code> takes each pack's module name: a
					package name, or a path from the project root.
				</p>
				<p>
					The binding's plugin, <code>@surea11y/cypress/plugin</code>, prepares the pack in Node.
					Register it by returning <code>surea11y(on, config)</code> from{" "}
					<code>setupNodeEvents</code>. <code>{".options({ profile })"}</code> chooses the pack's
					profile. A pack that doesn't run is reported as a <code>'pack-skipped'</code> scan gap.
				</p>
			</>
		),
		internals: {
			intro: webComponents,
			code: [
				"// cypress/support/e2e.js",
				"import { installInternalsHook } from '@surea11y/cypress';",
				"",
				"installInternalsHook();",
			],
			note: (
				<p>
					Called once in the support file, it runs on every visit, through Cypress's{" "}
					<code>window:before:load</code>. For a single visit, pass it to <code>cy.visit()</code> as{" "}
					<code>{"{ onBeforeLoad: installInternalsHook }"}</code>. It runs with the app window's{" "}
					<code>eval</code>, which works because Cypress strips the app's Content Security Policy by
					default. Frames inside the app don't get it.
				</p>
			),
			caveat: hookCaveat("cypress"),
		},
		hooks: {
			intro: moreHooks,
			code: [
				"// cypress/support/e2e.js",
				"import { installListenerHook, installLiveRegionHook } from '@surea11y/cypress';",
				"",
				"installListenerHook();",
				"installLiveRegionHook();",
				"",
				"// in a spec",
				"cy.get('#save').click();",
				"A11yCoreBuilder.announcements().then((said) => {",
				"  expect(said.map((a) => a.text)).to.include('Saved');",
				"});",
			],
			note: (
				<p>
					As with the internals hook, the support file covers every visit, and only the app's own
					window gets them, not the frames inside it. <code>announcements()</code> reads the app's
					window and returns a chainable, like <code>.analyze()</code>.
				</p>
			),
			caveat: moreHooksCaveat("cypress"),
		},
		more: alsoAvailable("cypress", {
			logger: false,
			cypress: true,
			conditions: (
				<>
					A width goes through <code>cy.viewport()</code>. A color scheme needs a Chromium-family
					browser (Chrome, Edge, Electron); in Firefox, <code>.analyze()</code> fails before any scan.
				</>
			),
		}),
		exampleHref: "https://github.com/SureA11y/cypress/blob/main/examples/basic-scan.cy.js",
	},

	playwright: {
		intro: (
			<>
				<p>
					<a href="https://playwright.dev/">Playwright</a> is a cross-browser end-to-end testing
					framework from Microsoft, driving real Chromium, Firefox, and WebKit engines from Node.js.
					surea11y integrates through the{" "}
					<a href="https://github.com/SureA11y/playwright"><code>@surea11y/playwright</code></a>{" "}
					binding.
				</p>
				<h2>Installation</h2>
			</>
		),
		install: [
			"npm install @surea11y/core @surea11y/playwright playwright",
			"npx playwright install chromium",
		],
		installNote: (
			<>
				<p>
					The second command matters: every test launches a real browser, and{" "}
					<code>npm install</code> alone doesn't fetch it.
				</p>
				<h2>Usage</h2>
			</>
		),
		usage: [
			"const { chromium } = require('playwright');",
			"const { A11yCoreBuilder } = require('@surea11y/playwright');",
			"",
			"const browser = await chromium.launch();",
			"const page = await browser.newPage();",
			"await page.goto('https://example.com/');",
			"",
			"const results = await new A11yCoreBuilder({ page })",
			"  .include('#main')            // optional -- call multiple times for multi-region scans",
			"  .exclude('.cookie-banner')    // optional",
			"  .withWcag('2.2', 'AA')         // the rules for WCAG 2.2's A and AA criteria",
			"  .disableRules(['meta-refresh-no-exceptions'])",
			"  .analyze();",
			"",
			"console.log(results.checksResults.filter(r => r.outcome === 'fail'));",
			"await browser.close();",
		],
		note: (
			<p>
				It works against all three Playwright engines, not just Chromium, verified with real
				Firefox and WebKit runs.
			</p>
		),
		internals: {
			intro: webComponents,
			code: [
				"const context = await browser.newContext();",
				"await A11yCoreBuilder.installInternalsHook(context); // before any page navigates",
				"const page = await context.newPage();",
				"await page.goto('https://example.com/');",
			],
			note: (
				<p>
					Call it before <code>page.goto()</code>, on the page or on its browser context. It runs
					through <code>addInitScript()</code>, so one call covers every frame and every navigation of
					the page, or of every page the context opens, in Chromium, Firefox and WebKit. With{" "}
					<code>@playwright/test</code>, call it in a <code>beforeEach</code> on the{" "}
					<code>context</code> fixture.
				</p>
			),
			caveat: hookCaveat("playwright"),
		},
		hooks: {
			intro: moreHooks,
			code: [
				"const context = await browser.newContext();",
				"await A11yCoreBuilder.installListenerHook(context); // before any page navigates",
				"await A11yCoreBuilder.installLiveRegionHook(context);",
				"const page = await context.newPage();",
				"await page.goto('https://example.com/settings');",
				"await page.getByRole('button', { name: 'Save' }).click();",
				"",
				"const said = await A11yCoreBuilder.announcements(page);",
				"// [{ text: 'Saved', politeness: 'polite', ..., selector: '#status' }]",
			],
			note: (
				<>
					<p>
						Both install as the internals hook does, on the page or on its browser context, before it
						navigates. With <code>@playwright/test</code>, install them in a <code>beforeEach</code> on
						the <code>context</code> fixture.
					</p>
					<p>
						To scan a browser you attach to with <code>chromium.connectOverCDP()</code>, install the hooks on a new context and open the page there. A tab that has already loaded doesn't get them until it navigates again.
					</p>
				</>
			),
			caveat: moreHooksCaveat("playwright"),
		},
		more: alsoAvailable("playwright", {
			conditions: (
				<>
					It works in Chromium, Firefox and WebKit.
				</>
			),
		}),
		exampleHref: "https://github.com/SureA11y/playwright/blob/main/examples/basic-scan.js",
	},

	puppeteer: {
		intro: (
			<>
				<p>
					<a href="https://pptr.dev/">Puppeteer</a> is a Node.js library for driving headless or
					full Chrome or Chromium through the DevTools protocol. It's for browser automation and
					scripting, often used for testing, but not a test framework on its own. surea11y
					integrates through the{" "}
					<a href="https://github.com/SureA11y/puppeteer"><code>@surea11y/puppeteer</code></a>{" "}
					binding.
				</p>
				<h2>Installation</h2>
			</>
		),
		install: ["npm install @surea11y/core @surea11y/puppeteer puppeteer"],
		installNote: (
			<>
				<p>
					Puppeteer downloads its own bundled Chrome as part of <code>npm install</code>. Unlike
					Playwright, there's no separate browser-install step.
				</p>
				<h2>Usage</h2>
			</>
		),
		usage: [
			"const puppeteer = require('puppeteer');",
			"const { A11yCoreBuilder } = require('@surea11y/puppeteer');",
			"",
			"const browser = await puppeteer.launch();",
			"const page = await browser.newPage();",
			"await page.goto('https://example.com/');",
			"",
			"const results = await new A11yCoreBuilder({ page })",
			"  .include('#main')            // optional -- call multiple times for multi-region scans",
			"  .exclude('.cookie-banner')    // optional",
			"  .withWcag('2.2', 'AA')         // the rules for WCAG 2.2's A and AA criteria",
			"  .disableRules(['meta-refresh-no-exceptions'])",
			"  .analyze();",
			"",
			"console.log(results.checksResults.filter(r => r.outcome === 'fail'));",
			"await browser.close();",
		],
		note: null,
		internals: {
			intro: webComponents,
			code: [
				"const page = await browser.newPage();",
				"await A11yCoreBuilder.installInternalsHook(page); // before goto",
				"await page.goto('https://example.com/');",
			],
			note: (
				<p>
					Call it before <code>page.goto()</code>. It runs through{" "}
					<code>page.evaluateOnNewDocument()</code>, so one call covers the page's frames and
					navigations for its lifetime, in Chrome and Firefox. A new tab the page opens itself
					doesn't get it.
				</p>
			),
			caveat: hookCaveat("puppeteer"),
		},
		hooks: {
			intro: moreHooks,
			code: [
				"const page = await browser.newPage();",
				"await A11yCoreBuilder.installListenerHook(page); // before goto",
				"await A11yCoreBuilder.installLiveRegionHook(page);",
				"await page.goto('https://example.com/settings');",
				"await page.click('#save');",
				"",
				"const said = await A11yCoreBuilder.announcements(page);",
				"// [{ text: 'Saved', politeness: 'polite', ..., selector: '#status' }]",
			],
			note: (
				<>
					<p>
						Both install as the internals hook does, through <code>page.evaluateOnNewDocument()</code>,
						before <code>page.goto()</code>.
					</p>
					<p>
						To scan a browser you attach to with <code>puppeteer.connect()</code>, open a new page, install the hooks on it, and navigate there. A tab that has already loaded doesn't get them until it navigates again.
					</p>
				</>
			),
			caveat: moreHooksCaveat("puppeteer"),
		},
		more: alsoAvailable("puppeteer", {
			conditions: (
				<>
					In Firefox, widths work, but a color scheme needs the DevTools protocol, which Puppeteer
					has only in Chrome. So there, <code>.analyze()</code> rejects before any scan.
				</>
			),
		}),
		exampleHref: "https://github.com/SureA11y/puppeteer/blob/main/examples/basic-scan.js",
	},

	selenium: {
		intro: (
			<>
				<p>
					<a href="https://www.selenium.dev/">Selenium WebDriver</a> is the long-standing standard
					for driving real browsers from any language. It's the most established cross-browser
					automation tool, commonly used for end-to-end testing. surea11y integrates through the{" "}
					<a href="https://github.com/SureA11y/selenium"><code>@surea11y/selenium</code></a>{" "}
					binding.
				</p>
				<h2>Installation</h2>
			</>
		),
		install: ["npm install @surea11y/core @surea11y/selenium selenium-webdriver"],
		installNote: (
			<>
				<p>
					<code>selenium-webdriver</code> bundles Selenium Manager. It downloads and manages the
					matching <code>chromedriver</code> the first time you build a driver: no separate
					Selenium server, no manual driver install. Chrome itself must already be on the machine.
				</p>
				<h2>Usage</h2>
			</>
		),
		usage: [
			"const { Builder, Browser } = require('selenium-webdriver');",
			"const chrome = require('selenium-webdriver/chrome');",
			"const { A11yCoreBuilder } = require('@surea11y/selenium');",
			"",
			"const options = new chrome.Options().addArguments('--headless=new');",
			"const driver = await new Builder().forBrowser(Browser.CHROME).setChromeOptions(options).build();",
			"await driver.get('https://example.com/');",
			"",
			"const results = await new A11yCoreBuilder({ driver })",
			"  .include('#main')            // optional -- call multiple times for multi-region scans",
			"  .exclude('.cookie-banner')    // optional",
			"  .withWcag('2.2', 'AA')         // the rules for WCAG 2.2's A and AA criteria",
			"  .disableRules(['meta-refresh-no-exceptions'])",
			"  .analyze();",
			"",
			"console.log(results.checksResults.filter(r => r.outcome === 'fail'));",
			"await driver.quit();",
		],
		note: (
			<p>
				The builder takes <code>{"{ driver }"}</code> (a Selenium <code>WebDriver</code>), where
				Puppeteer and Playwright take <code>{"{ page }"}</code>. That's the one construction
				difference; everything downstream is identical.
			</p>
		),
		internals: {
			intro: webComponents,
			code: [
				"const options = new chrome.Options().enableBidi(); // the webSocketUrl: true capability",
				"const driver = await new Builder().forBrowser(Browser.CHROME).setChromeOptions(options).build();",
				"",
				"await A11yCoreBuilder.installInternalsHook(driver); // 'bidi' (or 'cdp' without BiDi on Chrome)",
				"await driver.get('https://example.com/');",
			],
			note: (
				<>
					<p>
						Call it before <code>driver.get()</code>. Classic WebDriver can't run a script before
						the page's own, so the hook uses:
					</p>
					<ul>
						<li>
							WebDriver BiDi when the session has it: Chrome, Edge and Firefox, with BiDi enabled
							when the driver is built, as above.
						</li>
						<li>Otherwise, the DevTools protocol on Chrome and Edge.</li>
					</ul>
					<p>
						It resolves to <code>'bidi'</code> or <code>'cdp'</code>. On a classic session in
						Safari, or in Firefox without BiDi, the call rejects.
					</p>
				</>
			),
			caveat: hookCaveat("selenium"),
		},
		hooks: {
			intro: moreHooks,
			code: [
				"await A11yCoreBuilder.installListenerHook(driver); // before driver.get()",
				"await A11yCoreBuilder.installLiveRegionHook(driver);",
				"await driver.get('https://example.com/settings');",
				"await driver.findElement(By.css('#save')).click();",
				"",
				"const said = await A11yCoreBuilder.announcements(driver);",
				"// [{ text: 'Saved', politeness: 'polite', ..., selector: '#status' }]",
			],
			note: (
				<p>
					Both install as the internals hook does, before <code>driver.get()</code>: through WebDriver
					BiDi when the session has it, otherwise the DevTools protocol on Chrome and Edge. Each
					resolves to <code>'bidi'</code> or <code>'cdp'</code>. <code>By</code> comes from{" "}
					<code>selenium-webdriver</code>.
				</p>
			),
			caveat: moreHooksCaveat("selenium"),
		},
		more: alsoAvailable("selenium", {
			conditions: (
				<>
					On Chrome and Edge, both go through the DevTools protocol. In other browsers, a width
					resizes the window, and a color scheme makes <code>.analyze()</code> reject before any scan.
				</>
			),
		}),
		exampleHref: "https://github.com/SureA11y/selenium/blob/main/examples/basic-scan.js",
	},

	webdriverio: {
		intro: (
			<>
				<p>
					<a href="https://webdriver.io/">WebdriverIO</a> is a Node.js test automation framework
					built on the WebDriver protocol, supporting both end-to-end and component testing.
					surea11y integrates through the{" "}
					<a href="https://github.com/SureA11y/webdriverio"><code>@surea11y/webdriverio</code></a>{" "}
					binding.
				</p>
				<h2>Installation</h2>
			</>
		),
		install: ["npm install @surea11y/core @surea11y/webdriverio webdriverio"],
		installNote: (
			<>
				<p>
					WebdriverIO v9 manages a local <code>chromedriver</code> itself the first time it
					launches Chrome. A fresh install is enough to launch a real headless Chrome.
				</p>
				<h2>Usage</h2>
			</>
		),
		usage: [
			"const { remote } = require('webdriverio');",
			"const { A11yCoreBuilder } = require('@surea11y/webdriverio');",
			"",
			"const browser = await remote({",
			"  capabilities: {",
			"    browserName: 'chrome',",
			"    'wdio:enforceWebDriverClassic': true,               // recommended -- see below",
			"    'goog:chromeOptions': { args: ['--headless=new'] }",
			"  }",
			"});",
			"await browser.url('https://example.com/');",
			"",
			"const results = await new A11yCoreBuilder({ browser })",
			"  .include('#main')            // optional -- call multiple times for multi-region scans",
			"  .exclude('.cookie-banner')    // optional",
			"  .withWcag('2.2', 'AA')         // the rules for WCAG 2.2's A and AA criteria",
			"  .disableRules(['meta-refresh-no-exceptions'])",
			"  .analyze();",
			"",
			"console.log(results.checksResults.filter(r => r.outcome === 'fail'));",
			"await browser.deleteSession();",
		],
		note: (
			<>
				<h3>Force classic WebDriver, not BiDi</h3>
				<p>
					WebdriverIO v9 defaults to the BiDi protocol. A scan issues many{" "}
					<code>browser.execute()</code> calls in a long-lived session, and over BiDi that degraded
					badly in testing: per-scan latency climbed from ~2s into the minutes. Forcing classic
					WebDriver with <code>'wdio:enforceWebDriverClassic': true</code>, as shown above, gave a
					steady ~150ms per scan.
				</p>
			</>
		),
		internals: {
			intro: webComponents,
			code: [
				"await A11yCoreBuilder.installInternalsHook(browser); // 'bidi' or 'cdp'",
				"await browser.url('https://example.com/');",
			],
			note: (
				<>
					<p>
						Call it before <code>browser.url()</code>; in the WDIO testrunner, in a{" "}
						<code>before</code> hook. It uses <code>browser.addInitScript()</code> in a BiDi
						session. Otherwise it uses the DevTools protocol through chromedriver on Chrome and
						Edge, which covers the classic session recommended above.
					</p>
					<p>On a classic session in Firefox or Safari, the call rejects.</p>
				</>
			),
			caveat: hookCaveat("webdriverio"),
		},
		hooks: {
			intro: moreHooks,
			code: [
				"await A11yCoreBuilder.installListenerHook(browser); // before browser.url()",
				"await A11yCoreBuilder.installLiveRegionHook(browser);",
				"await browser.url('https://example.com/settings');",
				"await $('#save').click();",
				"",
				"const said = await A11yCoreBuilder.announcements(browser);",
				"// [{ text: 'Saved', politeness: 'polite', ..., selector: '#status' }]",
			],
			note: (
				<p>
					Both install as the internals hook does, in the same sessions, before{" "}
					<code>browser.url()</code> (in the WDIO testrunner, in a <code>before</code> hook). They
					resolve to <code>'bidi'</code> or <code>'cdp'</code>.
				</p>
			),
			caveat: moreHooksCaveat("webdriverio"),
		},
		more: alsoAvailable("webdriverio", {
			conditions: (
				<>
					On Chrome and Edge, both go through the DevTools protocol, in classic and BiDi sessions. In
					other browsers, a width resizes the window, and a color scheme makes{" "}
					<code>.analyze()</code> reject before any scan.
				</>
			),
		}),
		exampleHref: "https://github.com/SureA11y/webdriverio/blob/main/examples/basic-scan.js",
	},
};
