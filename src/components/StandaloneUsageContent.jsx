import React from "react";
import { CodeBlock } from "./design-system/core/CodeBlock.jsx";

const core = "https://github.com/SureA11y/core/blob/main";

export function StandaloneUsageContent() {
	return (
		<>
			<h2>When to use it</h2>
			<p>
				For a manual check against a page open in a real browser, a bookmarklet, or any other
				context with no automation driver and no build step to reach for.
			</p>

			<h2>Usage</h2>
			<p>
				<code>@surea11y/core</code> ships <code>surea11y.browser.js</code> at the package root. It's
				a bundle generated from the same rule sources as the Node package. Loading it directly
				defines one global, <code>a11ycore</code>:
			</p>
			<CodeBlock
				lang="html"
				lines={[
					'<script src="node_modules/@surea11y/core/surea11y.browser.js"></script>',
					"<script>",
					"  const result = a11ycore.runa11yCoreInPage(location.href, null, {}, null);",
					"  console.log(result.checksResults.filter((r) => r.outcome === 'fail'));",
					"</script>",
				]}
			/>
			<p>
				<code>a11ycore.runa11yCoreInPage</code> is the exact same function the bindings call under
				the hood. The bundle exists only to load it without <code>require</code> or a module system;
				it adds no separate API. The arguments are the same as anywhere else.
			</p>
			<p>
				A scan scoped to one region, limited to WCAG 2.2 A and AA, with two noisy widgets left out:
			</p>
			<CodeBlock
				lang="html"
				lines={[
					'<script src="node_modules/@surea11y/core/surea11y.browser.js"></script>',
					"<script>",
					"  const result = a11ycore.runa11yCoreInPage(",
					"    location.href,",
					"    '#main', // contextSelector: scan only this region",
					"    {",
					"      excludeSelectors: ['#cookie-banner', '.intercom-launcher'],",
					"      contrast: { mode: 'auditorAssist' } // trade some false-positive protection for more findings",
					"    },",
					"    { wcag: { version: '2.2', level: 'AA' } } // runOnly",
					"  );",
					"</script>",
				]}
			/>

			<h3>Other languages</h3>
			<p>
				The bundle carries English only. Every other locale ships beside it as its own file. Load
				one after the bundle and that language becomes available:
			</p>
			<CodeBlock
				lang="html"
				lines={[
					'<script src="node_modules/@surea11y/core/surea11y.browser.js"></script>',
					'<script src="node_modules/@surea11y/core/surea11y.i18n.de.js"></script>',
					"<script>",
					"  const result = a11ycore.runa11yCoreInPage(location.href, null, { locale: 'de' }, null);",
					"</script>",
				]}
			/>
			<p>
				Ask for a locale whose file you haven't loaded and you get English, not an error. See{" "}
				<a href="/configuration/locales/">Locales</a>.
			</p>

			<h3>As a module</h3>
			<p>The bundle also loads as a module. Each of these gets its API, and the global is still defined:</p>
			<ul>
				<li><code>import a11ycore from '@surea11y/core/browser'</code>;</li>
				<li>a named import of <code>runa11yCoreInPage</code>;</li>
				<li><code>require()</code>.</li>
			</ul>

			<h3>What the bundle leaves out</h3>
			<p>
				The bundle deliberately leaves out <code>runa11yCoreAcrossFrames</code> and{" "}
				<code>a11yCoreEnableFrameResponder</code>. Cross-frame scanning needs the embedded frame to
				load the engine and opt in too, which a single dropped-in script tag can't do. If you need
				it, use the npm package directly. See{" "}
				<a href={`${core}/docs/INTEGRATION.md#cross-frame-scanning-including-cross-origin`}>
					cross-frame scanning in <code>INTEGRATION.md</code>
				</a>
				.
			</p>

			<h3>Without the bundle</h3>
			<p>
				The other standalone path is <code>require('@surea11y/core')</code> directly, without any
				binding. <a href={`${core}/docs/INTEGRATION.md`}><code>INTEGRATION.md</code></a>, the
				integration guide on GitHub, calls these Pattern 1 and Pattern 2:
			</p>
			<ul>
				<li>jsdom in Node, with no real browser;</li>
				<li>driving Puppeteer or Playwright yourself instead of going through a binding.</li>
			</ul>
			<p>
				From an ES module, every export can be imported by name (
				<code>{"import { runDomRulesInPage } from '@surea11y/core'"}</code>). This needs core 1.18.0
				or later.
			</p>
			<p>
				For tests, <code>runa11yCoreOnHtml(html, options)</code> from{" "}
				<code>@surea11y/core/testing</code> scans an HTML string in jsdom and sets up the document
				for you. Its <code>contentType</code> option (core 1.12 or later) parses an SVG or XHTML
				document as what it is.
			</p>
			<p>From core 1.18.0, <code>runa11yCoreOnHtml</code> warns about two mistakes:</p>
			<ul>
				<li>
					a key it doesn't know, naming the closest (<code>engineOption</code>: did you mean{" "}
					<code>engineOptions</code>?);
				</li>
				<li>
					an engine option it doesn't read beside <code>engineOptions</code> (<code>locale</code>:
					pass it as <code>engineOptions.locale</code>).
				</li>
			</ul>
			<p>With <code>engineOptions.strictOptions</code> set, either one throws.</p>

			<h2 id="from-the-browser-console">From the browser console</h2>
			<p>
				For a scan by hand, the bundle has a few helpers. Load it into any open page from the
				browser's console (the Console tab of the developer tools). Then scan, list the findings,
				box them on the page, or open the HTML report:
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"// Pasted into the console of the page to check.",
					"const s = document.createElement('script');",
					"s.src = 'https://cdn.jsdelivr.net/npm/@surea11y/core/surea11y.browser.js';",
					"document.head.append(s);",
					"",
					"// Once it has loaded:",
					"a11ycore.version; // the engine's version",
					"const result = await a11ycore.run(); // scan the page",
					"a11ycore.table(result); // the findings, worst first",
					"a11ycore.highlight(result); // box each one on the page",
					"await a11ycore.openReport(result); // the HTML report, in a new tab",
					"await a11ycore.inspect('headings'); // what a person checks by hand",
				]}
			/>
			<dl>
				<dt><code>run(options)</code></dt>
				<dd>
					Scans the page. It takes the engine options plus two of its own: <code>context</code> (a
					selector, to scan only part of the page) and <code>runOnly</code>. Before it scans, it
					fetches the style sheets the page can't read itself.
				</dd>
				<dt><code>table()</code></dt>
				<dd>
					Prints one row per finding: failures first, then the questions that lean fail, those that
					lean pass, and those only a person can judge.
				</dd>
				<dt><code>highlight()</code></dt>
				<dd>
					Draws a box over each element a <code>fail</code> (solid red) or <code>cantTell</code>{" "}
					(dashed amber) names. The boxes sit in a layer of their own that leaves the page's
					elements untouched. <code>clearHighlights()</code> removes it.
				</dd>
				<dt><code>inspect()</code></dt>
				<dd>
					Draws what a person reviewing the page checks by hand, and judges nothing:{" "}
					<code>'headings'</code>, <code>'landmarks'</code>, <code>'names'</code> or{" "}
					<code>'focus-order'</code>.
				</dd>
				<dt><code>openReport()</code></dt>
				<dd>
					Fetches <code>surea11y.report.js</code> from beside the bundle the first time. The report
					shows how to check each question.
				</dd>
			</dl>
			<p>From core 1.18.0, <code>run()</code> checks its options:</p>
			<ul>
				<li>it refuses engine options wrapped in <code>engineOptions</code>;</li>
				<li>
					it refuses the older selection form <code>{"{ type: 'tag', values }"}</code> at the top
					level;
				</li>
				<li>
					it warns once about a near typo such as <code>lcoale</code>, or a key no engine option has.
				</li>
			</ul>
			<p>Before 1.18.0, both refused forms ran every rule and ignored the options.</p>
			<p>
				A page's Content Security Policy can block a script from a CDN. Then load the files from the
				page's own origin, or scan with a driver. Every option is in the{" "}
				<a href={`${core}/docs/INTEGRATION.md#from-the-browser-console`}>
					browser console section of <code>INTEGRATION.md</code>
				</a>
				, the integration guide on GitHub.
			</p>

			<h2 id="packs-in-a-page">Packs in a page</h2>
			<p>
				A <a href="/configuration/packs/">pack</a> is prepared in Node, so it reaches a page as a
				script. How you build that script depends on whether core's bundle is already on the page.
			</p>

			<h3>One file with core and the packs</h3>
			<p>
				For a page that loads its scripts as files (a <code>&lt;script&gt;</code> tag, a
				bookmarklet, an extension), build one file in Node. <code>buildBrowserBundle({"{ packs }"})</code>{" "}
				from <code>@surea11y/core/pack</code> is the bundle with the packs registered after it.
				Then name the packs in <code>engineOptions.packs</code> as <code>name@version</code>.
			</p>
			<p>
				The rules' code is written into the script as functions, so it runs where a Content
				Security Policy forbids <code>eval</code>.
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"// In Node, once per release of core or of a pack.",
					"const fs = require('node:fs');",
					"const { buildBrowserBundle } = require('@surea11y/core/pack');",
					"const acmePolicy = require('./acme-policy-pack');",
					"fs.writeFileSync('surea11y-acme.js', buildBrowserBundle({ packs: [acmePolicy] }));",
				]}
			/>
			<CodeBlock
				lang="html"
				lines={[
					'<script src="surea11y-acme.js"></script>',
					"<script>",
					"  const result = a11ycore.runa11yCoreInPage(location.href, null, {",
					"    packs: ['@acme/a11y-policy@1.0.0'],",
					"    profile: 'acme-web-2026'",
					"  }, null);",
					"</script>",
				]}
			/>
			<p>
				A pack's script runs only with the core that wrote it. It carries the catalog core and the
				packs make together, checked in Node. A page whose bundle is another version of core runs
				the scan without the packs, and lists each in <code>skippedPacks</code> naming the two
				versions.
			</p>
			<p>
				One file holds both, so they can't fall out of step. Build it again when you update core or
				a pack, and update the <code>name@version</code> the page names.
			</p>

			<h3>Packs beside core's bundle</h3>
			<p>
				Where core's bundle is already on the page, write <code>packScript(packs)</code> to a file
				with the same core. Load it after the bundle, and into every frame you scan:
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"// In Node, with the core whose bundle the page loads.",
					"const fs = require('node:fs');",
					"const { packScript } = require('@surea11y/core/pack');",
					"const acmePolicy = require('./acme-policy-pack');",
					"fs.writeFileSync('acme-pack.js', packScript([acmePolicy]));",
				]}
			/>
			<CodeBlock
				lang="html"
				lines={[
					'<script src="node_modules/@surea11y/core/surea11y.browser.js"></script>',
					'<script src="acme-pack.js"></script>',
				]}
			/>
			<p>
				The page runs exactly the set of packs one <code>packScript</code> call registered, with the
				core it was prepared with. Pass every pack a scan needs to one call. Named packs the page
				doesn't run are listed in <code>skippedPacks</code> with the reason.
			</p>
			<p>
				A driver of your own can send the script once per document (core 1.19 or later). Its second
				line names it: <code>packScriptId(script)</code> reads that id, and{" "}
				<code>packScriptRegistered(id)</code>, sent as a function, says whether the page has run it.
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"const { packScript, packScriptId, packScriptRegistered } = require('@surea11y/core/pack');",
					"const script = packScript([acmePolicy]);",
					"const id = packScriptId(script);",
					"",
					"if (!(await page.evaluate(packScriptRegistered, id))) await page.evaluate(script);",
				]}
			/>
			<p>The bindings do all of this for you with <code>.withPacks()</code>.</p>

			<h2 id="waiting-for-the-page">Waiting for the page before a scan</h2>
			<p>
				A scan reads the page as it is at that moment. On a page that has just opened, web fonts
				may still be loading and images may not have arrived. The same page scanned a second later
				can give another result.
			</p>
			<p>
				The scan records this in <code>engine.environment.fonts</code> and <code>.images</code> (see{" "}
				<a href="/results-reports/output-schema/">Output schema</a>). The better fix is not to scan
				until the page has settled.
			</p>
			<p>
				<code>waitForPageReady(options)</code> does that waiting, and the bundle puts it on the same
				global. The scan never calls it itself: call it just before you scan. It waits for at most{" "}
				<code>timeoutMs</code> (default <code>5000</code>) for:
			</p>
			<ul>
				<li>the window's <code>load</code> event;</li>
				<li><code>document.fonts.ready</code>;</li>
				<li>every image still loading, except <code>loading="lazy"</code> ones.</li>
			</ul>
			<p>
				It never rejects. When the time runs out it resolves anyway with <code>ready: false</code>{" "}
				and says what was still pending. Whether to scan anyway, wait longer or stop is your choice.
				If you scan, keep what was pending with the result.
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"const ready = await a11ycore.waitForPageReady({ timeoutMs: 3000 });",
					"const result = a11ycore.runa11yCoreInPage(location.href, null, {}, null);",
				]}
			/>
			<p>
				A driver you run yourself can send it into the page the same way as{" "}
				<code>runa11yCoreInPage</code>: <code>page.evaluate(waitForPageReady, {"{ timeoutMs: 5000 }"})</code>.
				In jsdom there is nothing to wait for, so it resolves at once with <code>ready: true</code>.
			</p>
			<p>
				The other options (<code>quietMs</code>, <code>document</code>) and the full return value
				are in{" "}
				<a href={`${core}/docs/INTEGRATION.md#waiting-for-the-page-before-a-scan`}>
					waiting for the page in <code>INTEGRATION.md</code>
				</a>
				, the integration guide on GitHub.
			</p>

			<h2 id="style-sheets-from-another-origin">Style sheets from another origin</h2>
			<p>
				A page's script can't read the rules of a style sheet served from another origin, such as a
				CDN or a fonts service. A rule that looks for something in the CSS, such as{" "}
				<code>css-orientation-lock</code>, then can't tell whether it's there, and asks.
			</p>
			<p>
				Give the scan their text in <code>engineOptions.styleSheetTexts</code> (
				<code>{"[{ href, text }]"}</code>). These rules read it:
			</p>
			<ul>
				<li><code>css-orientation-lock</code>;</li>
				<li><code>css-hidden-focus</code>;</li>
				<li><code>css-focus-indicator-suppressed</code>.</li>
			</ul>
			<p>
				On the bundle, <code>runa11yCoreInPageAsync</code> takes the same four arguments as{" "}
				<code>runa11yCoreInPage</code>. It fetches the sheets whose server shares them (CORS) with{" "}
				<code>preloadStyleSheets()</code>, then scans:
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"const result = await a11ycore.runa11yCoreInPageAsync(location.href, null, {}, null);",
				]}
			/>
			<p>
				Given <code>engineOptions.timeBudgetMs</code>, it stays within that budget. See{" "}
				<a href="#a-time-limit-on-a-scan">A time limit on a scan</a>.
			</p>
			<p>
				A sheet whose server doesn't share it can't be read from the page at all. A tool driving
				the browser can fetch it from outside the page, where no CORS applies, and pass it in the
				same option. The bindings do.
			</p>
			<p>
				<code>preloadStyleSheets()</code> gives each sheet up after <code>timeoutMs</code> (default{" "}
				<code>5000</code>), or at <code>deadline</code> (a <code>Date.now()</code> time) when given.
				It names the sheets it cut short in the list's <code>notRead</code>.
			</p>

			<h2 id="a-time-limit-on-a-scan">A time limit on a scan</h2>
			<p>
				A scan runs in one go inside the page, and nothing in the page can stop it once it has
				started. A page getter or a rule that never returns blocks that tab for good.
			</p>
			<p>
				Limit the time from where you start the scan, and give up on the tab when the limit passes.
				Your time limit stops the wait, not the script running in the page. 60 seconds is far above
				what a normal page takes, so it only catches the broken ones:
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"// Playwright or Puppeteer: page.evaluate has no time limit of its own.",
					"async function scanWithin(page, ms, scan) {",
					"  let timer;",
					"  const late = new Promise((_, reject) => {",
					"    timer = setTimeout(() => reject(new Error(`the scan took longer than ${ms} ms`)), ms);",
					"  });",
					"  try {",
					"    return await Promise.race([scan(), late]);",
					"  } catch (err) {",
					"    // The tab may still be busy with the scan: close it, and use a new one.",
					"    await page.close().catch(() => {});",
					"    throw err;",
					"  } finally {",
					"    clearTimeout(timer);",
					"  }",
					"}",
					"",
					"const fs = require('node:fs');",
					"await page.evaluate(fs.readFileSync(require.resolve('@surea11y/core/browser'), 'utf8'));",
					"const result = await scanWithin(page, 60_000, () =>",
					"  page.evaluate(() => window.a11ycore.runa11yCoreInPage(location.href, null, {}, null))",
					");",
				]}
			/>
			<p>
				In jsdom the scan runs on Node's own thread, so a timer there can't fire until it ends. Run
				the scan in a worker thread or a child process, and end that when the limit passes. A CI
				job's own time limit is the last resort for both.
			</p>

			<h3>A time budget inside the scan</h3>
			<p>
				With <code>engineOptions.timeBudgetMs</code> (core 1.18.0 or later), the scan itself stops in
				time on a heavy page. Once it has spent that many milliseconds it starts no more rules. The
				result lists the ones it didn't start in <code>notRun</code> and says it is incomplete (
				<code>engine.incomplete</code>), so a scan cut short never reads as a pass.
			</p>
			<p>
				A rule that has started still finishes, so the budget doesn't replace the time limit above
				for a page that hangs.
			</p>
			<ul>
				<li>
					In <code>runa11yCoreInPageAsync</code> it covers fetching the style sheets too, which may
					take half of it at most.
				</li>
				<li>Across frames it is the whole scan's: each frame gets what is left.</li>
			</ul>
			<p>
				See <a href="/configuration/engine-options/#a-time-budget-timebudgetms">A time budget</a> in
				Engine options.
			</p>

			<h2 id="internals-hook">Web components with private internals</h2>
			<p>
				A custom element can name itself, set its states and give itself a role through{" "}
				<code>ElementInternals</code>. Many keep their internals in a private field, where no script
				can read them back. A scan then asks about such an element (<code>cantTell</code>) instead
				of judging it, and doesn't see a role set that way at all.
			</p>
			<p>
				<code>internalsHookScript()</code>, from <code>@surea11y/core</code> (not the bundle),
				returns a script that records each element's internals as the page attaches them, so the
				scan can read them. It is opt-in: core never installs it.
			</p>
			<p>Install it before the page's own scripts, in every frame you scan:</p>
			<ul>
				<li>with your driver's init-script API;</li>
				<li>
					on a page you build yourself, as the first <code>&lt;script&gt;</code> in{" "}
					<code>&lt;head&gt;</code>;
				</li>
				<li>
					in a jsdom setup file, with <code>{"{ early: true }"}</code>. That file runs after the
					document has loaded but before any component is defined.
				</li>
			</ul>
			<CodeBlock
				lang="js"
				lines={[
					"const { internalsHookScript } = require('@surea11y/core');",
					"",
					"// Playwright",
					"await page.addInitScript({ content: internalsHookScript() });",
					"",
					"// Puppeteer",
					"await page.evaluateOnNewDocument(internalsHookScript());",
					"",
					"// jest.setup.js or vitest.setup.js, before any component is imported",
					"window.eval(internalsHookScript({ early: true }));",
				]}
			/>
			<p>The result says whether it was there, in <code>engine.environment.internalsHook</code>:</p>
			<dl>
				<dt><code>'early'</code></dt>
				<dd>It was installed before the page's scripts.</dd>
				<dt><code>'late'</code></dt>
				<dd>It was installed after them, and only sees what the page attaches from then on.</dd>
			</dl>
			<p>
				Any script in the page can read what the hook records, so with it installed a component's
				private internals aren't private. Install it for test and audit runs, not in pages you serve
				to users.
			</p>
			<p>
				Every other way to install it, and what a page can notice, is in{" "}
				<a href={`${core}/docs/INTEGRATION.md#reading-private-elementinternals-the-internals-hook`}>
					the internals hook section of <code>INTEGRATION.md</code>
				</a>
				.
			</p>

			<h2 id="listener-and-live-region-hooks">Click handlers and live regions</h2>
			<p>
				Two more opt-in hooks (core 1.14 or later) install the same way as the internals hook,
				before the page's own scripts:
			</p>
			<dl>
				<dt><code>listenerHookScript()</code></dt>
				<dd>
					Records the click, key, focus, mouse and paste listeners a page adds from script, so the
					keyboard rules judge them. A <code>&lt;div role="button"&gt;</code> with a click listener
					and no key listener anywhere a key event from it goes fails (
					<code>CLICK_HANDLER_NO_KEY_LISTENER</code>).
				</dd>
				<dt><code>liveRegionHookScript()</code></dt>
				<dd>
					Records what live regions are given. <code>live-region-announcements</code> then asks
					about a region added with its text already in it, or shown and filled at once. Screen
					readers commonly don't announce those.
				</dd>
			</dl>
			<p><code>getAnnouncements()</code> returns what the page made available to announce:</p>
			<CodeBlock
				lang="js"
				lines={[
					"const { listenerHookScript, liveRegionHookScript, getAnnouncements } = require('@surea11y/core');",
					"",
					"// Playwright: before the page's own scripts",
					"await page.addInitScript({ content: listenerHookScript() });",
					"await page.addInitScript({ content: liveRegionHookScript() });",
					"await page.goto('https://example.com/settings');",
					"",
					"await page.click('text=Save');",
					"const said = await page.evaluate(getAnnouncements, { selectors: true });",
					"// [{ text: 'Saved', politeness: 'polite', time: 1234.5, order: 7, behindModal: false, selector: '#status' }]",
				]}
			/>
			<p>
				<code>engine.environment.listenerHook</code> and <code>.liveRegionHook</code> say whether a
				scan saw them. Only a listener hook installed before the page's scripts (<code>'early'</code>)
				proves a listener is missing. Installed later, the rules only ask.
			</p>
			<p>
				On the bundle, <code>a11ycore.getAnnouncements()</code> reads them in the page. Like the
				internals hook, both keep what they record where any script on the page can read it:
				install them for test and audit runs.
			</p>
			<p>
				A listener added through another frame's <code>addEventListener</code>, called on this
				page's element, is seen when the hook runs in both frames (core 1.18.0 and later). Without
				the hook in that frame it isn't, since each frame has its own copy of the method.
			</p>

			<h3>In jsdom</h3>
			<p>
				In a jsdom setup file, pass <code>{"{ early: true }"}</code>. For the listener hook, run one
				selector first (<code>document.querySelector('*')</code>), since jsdom adds key listeners of
				its own the first time a selector runs.
			</p>
			<p>
				A jsdom test can stand in for <code>showModal()</code> by setting <code>open</code> and{" "}
				<code>aria-modal="true"</code> on a dialog. It then installs the live-region hook with{" "}
				<code>{"{ early: true, assumeModal: true }"}</code> and scans with{" "}
				<code>engineOptions.assumeModal: true</code> (core 1.16.0 and later).
			</p>

			<h3>With Playwright's setContent()</h3>
			<p>
				Playwright's <code>setContent()</code> is no navigation. It writes the markup into the
				page's current document, which has already loaded, so an init script doesn't run while that
				document is loading:
			</p>
			<ul>
				<li>
					An init script added to the context before the page was opened runs in the page's first,
					blank document. The hook is there when <code>setContent()</code> writes the page, but it
					is recorded as <code>'late'</code>. <code>click-handler-keyboard-operable</code> then asks
					where an early hook would have failed the element.
				</li>
				<li>
					One added to a page that is already open waits for its next document.{" "}
					<code>setContent()</code> doesn't make one, so the scan runs with no hook.
				</li>
			</ul>
			<p>
				For early capture, load the page with a real navigation: <code>page.goto()</code> to a
				server or a <code>file://</code> URL, or <code>page.route()</code> to answer a URL with the
				markup. The same holds for the internals hook:
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"await context.addInitScript({ content: listenerHookScript() });",
					"const page = await context.newPage();",
					"await page.route('https://test.local/', (route) =>",
					"  route.fulfill({ body: html, contentType: 'text/html' })",
					");",
					"await page.goto('https://test.local/'); // listenerHook: 'early'",
				]}
			/>
			<p>
				The{" "}
				<a href={`${core}/docs/INTEGRATION.md#seeing-listeners-added-from-script-the-listener-hook`}>
					listener hook
				</a>{" "}
				and{" "}
				<a href={`${core}/docs/INTEGRATION.md#seeing-what-live-regions-are-given-the-live-region-hook`}>
					live-region hook
				</a>{" "}
				sections of <code>INTEGRATION.md</code>, the integration guide on GitHub, have the rest.
			</p>

			<h2 id="questions-and-steps">Leans and steps for questions</h2>
			<p>
				A <code>cantTell</code> occurrence can carry a <code>lean</code> (core 1.14 or later): which
				way the page's evidence points (<code>toward: 'fail'</code> or <code>'pass'</code>), why, and
				what could make it wrong. The outcome stays <code>cantTell</code>.
			</p>
			<p>
				Each question of a core rule also carries <code>howToCheck</code>, the steps a person
				follows to answer it, in the scan's locale. They're added in Node, not by the engine in the
				page:
			</p>
			<ul>
				<li><code>runDomRulesInPage</code> adds them;</li>
				<li>
					for a result that comes back from a page, <code>addHowToCheck(result)</code> returns a
					copy with them.
				</li>
			</ul>
			<p>
				<code>leaningFailures(result)</code> lists the findings that lean fail, for a gate of your
				own:
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"const { runa11yCoreInPage, addHowToCheck, leaningFailures } = require('@surea11y/core');",
					"",
					"const raw = await page.evaluate(runa11yCoreInPage, page.url(), null, {}, null);",
					"const result = addHowToCheck(raw); // a copy, with each question's steps",
					"const likelyFailures = leaningFailures(result);",
				]}
			/>
			<p>
				Whether a finding leans, and its texts, may change in a minor release of core; the shape of{" "}
				<code>lean</code> is stable. See <a href="/results-reports/output-schema/#leans">Leans</a> in
				Output schema for both fields.
			</p>

			<h2 id="procedures-in-a-browser">Procedures in a browser</h2>
			<p>
				The <a href="/conformance/procedures/">test procedures</a>, how a person assesses each
				criterion by hand, also come to code that runs in a browser, from{" "}
				<code>@surea11y/core/procedures</code> (core 1.15 or later).
			</p>
			<p>
				That entry point needs no file system and reaches none of the rules. A browser extension or
				a page of your own can show the procedures, or open a worksheet, with the dictionaries it
				imports:
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"import { procedureChecklistFrom, renderProceduresFrom } from '@surea11y/core/procedures';",
					"import en from '@surea11y/core/procedures/en';",
					"import fr from '@surea11y/core/procedures/fr';",
					"",
					"const dictionaries = { en, fr };",
					"const checklist = procedureChecklistFrom(dictionaries, { levels: ['A', 'AA'], locale: 'fr' });",
					"const html = renderProceduresFrom(dictionaries, checklist);",
					"window.open(URL.createObjectURL(new Blob([html], { type: 'text/html' })));",
				]}
			/>

			<h2 id="sending-the-engine-once">Sending the engine once per document</h2>
			<p>
				A driver of your own that sends <code>runa11yCoreInPage</code> with each scan sends 5.7
				million characters every time. From core 1.19, <code>@surea11y/core/in-page-engine</code> is
				the same engine built for sending: minified, ASCII only, 2.1 million characters, with the
				same results.
			</p>
			<ul>
				<li>
					<code>inPageEngine.source()</code> evaluates to <code>runa11yCoreInPage</code>. Keep it in
					the page and scan with arguments only.
				</li>
				<li>
					<code>inPageEngine.id</code> names the build. A page holding another id, or a new document
					after a navigation, needs the engine again.
				</li>
				<li>
					<code>inPageEngine.localeSource(locale)</code> is a locale's dictionary, passed as the
					fifth argument.
				</li>
			</ul>
			<p>
				See "Sending the engine once per document" in{" "}
				<a href={`${core}/docs/INTEGRATION.md#sending-the-engine-once-per-document`}>
					<code>INTEGRATION.md</code>
				</a>
				, the integration guide on GitHub, for a worked example. The bindings do this for you from
				1.8.0.
			</p>

			<h2 id="only-the-fails">Only the fails</h2>
			<p>
				A gate that reads nothing but <code>fail</code> outcomes can leave out the rules documented
				with no fail outcome: the manual rules, and automatic rules such as{" "}
				<code>contrast-computable</code>. <code>@surea11y/core/rule-outcomes</code> (core 1.19 or
				later) lists them. Give it the scan's engine options:
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"const { rulesWithoutFailOutcome } = require('@surea11y/core/rule-outcomes');",
					"",
					"const engineOptions = { profile: 'wcag22-aa' };",
					"engineOptions.rules = { exclude: rulesWithoutFailOutcome(engineOptions) };",
					"const result = runa11yCoreOnHtml(html, { engineOptions });",
				]}
			/>
			<p>
				The fails are the same as a full scan's. On five news and shopping pages the scan took
				14–29% less time.
			</p>
			<dl>
				<dt>What changes</dt>
				<dd>
					The criteria those rules check read as not evaluated, and their <code>cantTell</code>{" "}
					findings are gone, leans included. Don't use it for a report, a baseline with{" "}
					<code>leanFail</code>, or a gate on findings that lean fail.
				</dd>
				<dt>Packs and custom rules</dt>
				<dd>
					The list leaves out the rules the scan's packs override, its custom rules replace, and a
					pack's standard can turn into a fail, so they still run. Without the engine options, it
					is right only for a scan with no packs and no custom rules.
				</dd>
				<dt>With <code>runOnly</code></dt>
				<dd>
					A <code>runOnly</code> filter makes the scan ignore <code>engineOptions.rules</code>. Pass
					the list as <code>runOnly.excludeRuleIds</code> then.
				</dd>
				<dt><code>documentedOutcomes(ruleId)</code></dt>
				<dd>
					Gives each rule's documented outcomes. The module needs only its own data, so it bundles
					for a browser.
				</dd>
			</dl>
			<p>The bindings do this for you with <code>.failGate()</code>.</p>

			<h2 id="what-a-scan-covers">Knowing what a scan covers</h2>
			<p>
				A tool that reports by WCAG criterion and lets its users pick checks can say which target
				the scan is for. <code>engineOptions.wcagLevel</code>, beside <code>wcagVersion</code>,
				leaves out criteria above that level without changing which checks run.
			</p>
			<p>
				<code>getRulesForRunOnly(runOnly, engineOptions)</code> lists the criteria a scan with that
				selection reports, before you run it, using the scan's own logic:
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"const { getRulesForRunOnly, runDomRulesInPage } = require('@surea11y/core');",
					"",
					"const engineOptions = { wcagVersion: '2.2', wcagLevel: 'AA' };",
					"const runOnly = { includeRuleIds: ['contrast-computable'] };",
					"",
					"getRulesForRunOnly(runOnly, engineOptions).map((r) => r.id); // before the scan",
					"const result = runDomRulesInPage(url, null, engineOptions, runOnly);",
				]}
			/>
			<p>
				A criterion only some of whose checks ran comes back <code>cantTell</code>, with each check
				that didn't run marked <code>notSelected: true</code>. Show it as partly checked, never as
				passed.
			</p>
			<p>
				No criterion is reported as passing at all (core 1.14 or later). One passes only when its
				rules check everything it asks, and none is listed as checked in full yet.
			</p>
			<p>
				Building a tool of your own on core, such as a CLI, a CI integration, a dashboard or a
				conformance-report generator, is covered in{" "}
				<a href={`${core}/docs/BUILDING_ON_CORE.md`}>
					<code>BUILDING_ON_CORE.md</code>
				</a>{" "}
				on GitHub:
			</p>
			<ul>
				<li>what you can rely on;</li>
				<li>running scans;</li>
				<li>choosing checks;</li>
				<li>presenting results honestly;</li>
				<li>comparing runs.</li>
			</ul>
		</>
	);
}
