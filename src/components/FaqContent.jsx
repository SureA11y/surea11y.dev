import React from "react";
import { CodeBlock } from "./design-system/core/CodeBlock.jsx";

const core = "https://github.com/SureA11y/core/blob/main";

export function FaqContent() {
	return (
		<>
			<article>
				<h2 id="results-changed-1-19">"My results changed after upgrading to core 1.19"</h2>
				<p>
					1.19.0 changes no outcome. It makes scans faster through the bindings, and adds a way to
					gate on fails alone. 1.19.1 and 1.19.2 fix how a few rules read a page. What you may notice:
				</p>
				<dl>
					<dt>No keys set to <code>undefined</code></dt>
					<dd>
						Results carried a few keys with no value: a check's <code>summaryKey</code> and{" "}
						<code>i18nKey</code> on three rules, and some findings'{" "}
						<code>data.details.backgroundFillType</code> or <code>data.details.attr</code>. Those
						keys are left out now, so every driver returns the same result.
					</dd>
					<dd>
						JSON output in Node is unchanged. Selenium and WebdriverIO returned these values as{" "}
						<code>null</code>, so a test for <code>=== null</code> on them no longer matches. A test
						that snapshots a scan result sees those keys go.
					</dd>
					<dt>Faster scans with the bindings at 1.8.0</dt>
					<dd>
						The bindings send core's engine to a page once per document, and with 1.19 they send its
						smaller build for drivers. Later scans of a document send only their arguments. The
						engine stays in the page in a non-enumerable global, <code>__surea11yEngine</code>. The
						CLI's <code>--browser</code> scans are faster from 1.7.1 too.
					</dd>
					<dd>
						The bindings at 1.8.1 check the style sheets a page can't read in the scan's own call, one
						round trip fewer per scan and frame. The CLI starts faster from 1.7.2. Core 1.19.1
						measures less for target size and text spacing in a scoped scan, with the same results.
					</dd>
					<dt>A gate on fails alone</dt>
					<dd>
						The bindings' <code>.failGate()</code> and test-matchers'{" "}
						<code>{"{ failGate: true }"}</code> (1.8.0) leave out the rules that can never fail, with
						the same fails. See <a href="/getting-started/standalone/#only-the-fails">Only the fails</a>{" "}
						in Standalone.
					</dd>
					<dt>Core as a peer dependency from the bindings at 2.0.0</dt>
					<dd>
						The bindings and test-matchers at 2.0.0 take <code>@surea11y/core</code> as a peer
						dependency, <code>^1.18.0</code>: they scan with the core your project installs. A{" "}
						<code>package.json</code> that lists core, as every install line here does, needs no
						change. npm and pnpm install a missing peer; Yarn only warns, so list core there.
					</dd>
					<dt>Baselines from 1.17</dt>
					<dd>
						1.19 drops the two reason-code moves of 1.18. See{" "}
						<a href="#baseline-after-upgrade">
							"After upgrading, my baseline reports known findings as new"
						</a>
						.
					</dd>
					<dt>Packs built on packs</dt>
					<dd>
						A pack's <code>uses</code> is stable, so a derived pack can declare a <code>^</code>{" "}
						range. One that declared <code>~1.17.0</code> or <code>~1.18.0</code> is skipped until it
						widens it. See <a href="/configuration/packs/#experimental">Experimental APIs</a> in
						Packs.
					</dd>

					<dt>1.19.1 judges line-clamped text as a whole</dt>
					<dd>
						<a href="/rules/text-spacing-content-loss/">
							<code>text-spacing-content-loss</code>
						</a>{" "}
						no longer gives a clamped box a different outcome when its text is split over many nodes,
						as in highlighted code. A clamp that already cut its text short is an excerpt and passes,
						unless its own height cap shows fewer lines with the spacing, which is asked about. One
						that showed all its text fails when the spacing cuts some off.
					</dd>
					<dd>
						The rule measures at most 3,000 texts. A page with more is asked about (
						<code>TEXT_LIMIT_REACHED</code>) instead of passing, and a scoped scan measures its own
						text first.
					</dd>

					<dt>1.19.1 leaves out icon glyphs and hidden placeholders</dt>
					<dd>
						A word an icon font draws as one glyph, such as <code>lightbulb</code>, is no longer
						measured by the contrast rules, and{" "}
						<a href="/rules/label-in-name/">
							<code>label-in-name</code>
						</a>{" "}
						no longer takes it for label words. That includes a design system's own icon font. Where
						the font didn't load, the word shows and is measured.
					</dd>
					<dd>
						A placeholder its <code>::placeholder</code> style hides is no longer reported at 1:1. A
						visible placeholder in a field whose own text is transparent is measured.
					</dd>

					<dt>
						1.19.1 follows <code>aria-owns</code> as browsers do
					</dt>
					<dd>
						An element another element's <code>aria-owns</code> names belongs to that owner, with
						what it holds.{" "}
						<a href="/rules/aria-prohibited-children/">
							<code>aria-prohibited-children</code>
						</a>{" "}
						no longer reports a search field an overlay moves out of a listbox.{" "}
						<a href="/rules/aria-required-parent/">
							<code>aria-required-parent</code>
						</a>{" "}
						and{" "}
						<a href="/rules/aria-required-children/">
							<code>aria-required-children</code>
						</a>{" "}
						find an item moved away from its list.
					</dd>

					<dt>1.19.2 measures text scrolled out of view</dt>
					<dd>
						The contrast rules measure text a scroll container holds out of view, at any scroll
						position. That includes an app shell: <code>overflow: hidden</code> on{" "}
						<code>&lt;html&gt;</code> or <code>&lt;body&gt;</code>, or a <code>100vh</code> shell
						around a scrolling <code>&lt;main&gt;</code>. Such text was left out with no finding, so a
						scan may show new contrast fails.
					</dd>
					<dd>
						<a href="/rules/text-spacing-content-loss/">
							<code>text-spacing-content-loss</code>
						</a>{" "}
						finds text the spacing makes overlap anywhere in its scroll container, not only in the part
						in view. Text a box cuts off with no scroll container to bring it back is still left out.
					</dd>

					<dt>1.19.2 leaves out more labels of disabled controls</dt>
					<dd>
						The contrast rules leave out text that <code>aria-labelledby</code> names only disabled
						controls with, and the label of a group whose controls are all disabled, such as a{" "}
						<code>&lt;fieldset&gt;</code> of disabled fields. A label shared with an enabled control
						is measured, as is the title of a dialog, form or region. See{" "}
						<a href="/rules/contrast-minimum/">
							<code>contrast-minimum</code>
						</a>
						.
					</dd>
				</dl>
				<p>
					The full list is in core's{" "}
					<a href={`${core}/CHANGELOG.md`}>
						<code>CHANGELOG.md</code>
					</a>
					.
				</p>
			</article>

			<article>
				<h2 id="runonly-threw">
					"<code>runOnly</code> threw: no rule or tag named …, or either rule ids or tags"
				</h2>
				<p>
					A bare array or string in <code>runOnly</code> must name only rule ids or only tags, and
					each value must exist. Since 1.10.0 it is read as either (see{" "}
					<a href="/configuration/engine-options/">Engine options</a>). It throws in two cases:
				</p>
				<dl>
					<dt>A value that names no rule and no tag</dt>
					<dd>
						Usually a typo: <code>runOnly: ['img-alt-presnt']</code>. Check the id against{" "}
						<code>getChecksCatalog()</code>. Case is not the cause: rule ids and tags are matched in
						any case, so <code>IMG-ALT-PRESENT</code> selects <code>img-alt-present</code>.
					</dd>
					<dt>Rule ids and tags in one array</dt>
					<dd>
						For example <code>runOnly: ['img-alt-present', 'wcag2a']</code>. Use the object form to
						combine them:
					</dd>
				</dl>
				<CodeBlock
					lang="js"
					lines={[
						"runOnly: {",
						"  includeRuleIds: ['img-alt-present'],",
						"  tags: ['wcag2a'],",
						"  includeMode: 'or',",
						"}",
					]}
				/>
				<p>Before 1.10.0, a bare array was ignored and every rule ran.</p>
				<p>
					The object form also throws, with <code>code: 'INVALID_RUN_ONLY'</code>, when no value in
					the list names a rule or a tag. That covers <code>{"{ includeRuleIds }"}</code>,{" "}
					<code>{"{ tags }"}</code>, <code>{"{ type: 'tag', values }"}</code>,{" "}
					<code>engineOptions.rules.include</code> and <code>.tags.include</code>. The message reads
					like <code>runOnly.tags: no tag named "wcag2.2aa".</code>
				</p>
				<p>
					These used to run no rule at all, which reads as a clean pass. A single unknown value
					beside known ones, or in an exclude list, only logs a <code>console.warn</code>.
				</p>
			</article>

			<article>
				<h2 id="tags-and-rules-run-nothing">
					"I selected tags and rule ids, and the scan ran no rule but looks clean"
				</h2>
				<p>
					Your tags and rule ids have no rule in common. Under the default{" "}
					<code>includeMode: 'and'</code>, a selection with both runs only the rules that match both.
				</p>
				<p>
					<code>.withTags('wcag2a').withRules('region')</code> runs nothing, since{" "}
					<code>region</code> is a best practice with no <code>wcag2a</code> tag. A scan of no rules
					has no failures. The engine warns in the page's console, which a test run doesn't show. It
					throws <code>INVALID_RUN_ONLY</code> only under <code>strictOptions</code>.
				</p>
				<p>To run the rules that match either, ask for it:</p>
				<ul>
					<li>
						<code>.includeMode('or')</code> in the bindings;
					</li>
					<li>
						<code>includeMode: 'or'</code> in <code>runOnly</code> (as in the entry above);
					</li>
					<li>
						<code>--include-mode or</code> in the <a href="/getting-started/cli/">CLI</a>. From
						version 1.3.0, the CLI exits <code>2</code> with that hint when the two have no rule in
						common.
					</li>
				</ul>
				<p>
					To catch a selection that picks nothing before it runs, check the builder's{" "}
					<code>plannedChecks()</code>: the rules the scan will run, worked out without a page (a
					chainable in Cypress).
				</p>
				<CodeBlock
					lang="js"
					lines={[
						"const builder = new A11yCoreBuilder({ page })",
						"  .withTags('wcag2a')",
						"  .withRules('region')",
						"  .includeMode('or'); // the wcag2a rules, plus region",
						"",
						"if (builder.plannedChecks().length === 0) {",
						"  throw new Error('This selection runs no rule.');",
						"}",
					]}
				/>
				<p>
					See <a href="/configuration/engine-options/#via-runonly-4th-argument">Engine options</a>{" "}
					for how the parts of a selection combine.
				</p>
			</article>

			<article>
				<h2 id="untested-wcag-tag">
					"<code>runOnly.tags: no rules for WCAG 2.2 Level A ("wcag22a")</code>"
				</h2>
				<p>
					That tag carries no rule, so its criteria need manual review. The rest of your list still
					runs.
				</p>
				<p>
					The nine WCAG version/level tags, <code>wcag2a</code> to <code>wcag22aaa</code>, are always
					known. Three carry no rule, because their criteria have no automated check:{" "}
					<code>wcag21aaa</code>, <code>wcag22a</code> and <code>wcag22aaa</code>. Naming one beside
					other tags logs that line with <code>console.info</code>.
				</p>
				<p>To leave the line out:</p>
				<ul>
					<li>
						pass <code>engineOptions.logUntestedWcag: false</code>;
					</li>
					<li>
						or select by target instead, which names no tag:{" "}
						<code>{"runOnly: { wcag: { version: '2.2', level: 'AA' } }"}</code>. See{" "}
						<a href="/configuration/engine-options/#selecting-by-wcag-target-runonlywcag">
							Selecting by WCAG target
						</a>
						.
					</li>
				</ul>
				<p>
					A list of only such tags would run nothing, so it throws <code>INVALID_RUN_ONLY</code> with
					the same explanation.
				</p>
			</article>

			<article>
				<h2 id="invalid-wcag-target">
					"<code>runOnly.wcag.version must be …</code>" or "
					<code>runOnly.bestPractices must be true or false …</code>"
				</h2>
				<p>
					A field of the WCAG target has a value it doesn't take. The scan throws{" "}
					<code>INVALID_RUN_ONLY</code> naming the field and the value, rather than running a
					selection you did not mean. The accepted values:
				</p>
				<dl>
					<dt>
						<code>runOnly.wcag.version</code>
					</dt>
					<dd>
						<code>'2.0'</code>, <code>'2.1'</code> or <code>'2.2'</code>, as a string.{" "}
						<code>2.2</code> as a number is refused.
					</dd>
					<dt>
						<code>runOnly.wcag.level</code>
					</dt>
					<dd>
						<code>'A'</code>, <code>'AA'</code> or <code>'AAA'</code>.
					</dd>
					<dt>
						<code>runOnly.bestPractices</code>
					</dt>
					<dd>
						<code>true</code> or <code>false</code>.
					</dd>
				</dl>
			</article>

			<article>
				<h2 id="invalid-engine-options">
					"<code>engineOptions: unknown option "lcoale" (did you mean "locale"?)</code>", or a scan
					threw <code>INVALID_ENGINE_OPTIONS</code>
				</h2>
				<p>
					An option key is misspelled. Fix the spelling: the scan runs as if the key weren't there.
				</p>
				<p>
					A key one or two letters from a known one, in any case, is warned about and ignored. Other
					unknown keys stay silent, since a custom rule can read settings of its own from{" "}
					<code>ctx.engineOptions</code>.
				</p>
				<p>
					With <code>engineOptions.strictOptions: true</code>, the scan throws instead, with{" "}
					<code>code: 'INVALID_ENGINE_OPTIONS'</code>. It throws on any key the engine doesn't read,
					nested ones included, and on a value of the wrong type or outside its set. Each is named
					with the closest known key, and the error's <code>problems</code> lists them. See{" "}
					<a href="/configuration/engine-options/#catching-mistakes-in-the-options-strictoptions">
						Catching mistakes in the options
					</a>
					.
				</p>
			</article>

			<article>
				<h2 id="custom-rule-rollup">"My custom rule fails, but the WCAG rollup doesn't"</h2>
				<p>
					The rule maps to no criterion. A custom rule counts toward the WCAG rollup (
					<code>rulesResults</code>) only of each criterion it maps to.
				</p>
				<p>
					Give it <code>meta.wcagSc: ['1.1.1']</code>, or a WCAG entry in{" "}
					<code>meta.normativeMappings</code>. With neither, it is in no rollup. A custom rule that
					didn't run (listed in <code>skippedCustomRules</code>) doesn't count either.
				</p>
				<p>
					An override of a built-in counts only where its own mapping says. One that declares none
					leaves the rollups its built-in counted toward. A warning names them:{" "}
					<code>customRules: "…" overrides a built-in rule but maps to none of the criteria of …</code>
					. Give it the built-in's criteria to keep it there.
				</p>
			</article>

			<article>
				<h2 id="contextselector-matched-nothing">
					"My scoped scan reports everything as <code>notApplicable</code>", or "
					<code>contextSelector</code> threw: … is not a valid CSS selector"
				</h2>
				<p>
					Your <code>contextSelector</code> matched no element, or isn't valid. Since 1.10.0, one that
					matches no element scans nothing, and one the browser can't parse throws (see{" "}
					<a href="/configuration/engine-options/">Engine options</a>).
				</p>
				<dl>
					<dt>
						Everything is <code>notApplicable</code>
					</dt>
					<dd>
						Look at <code>result.contextMatch</code>. <code>elementCount: 0</code> means the selector
						matched nothing, so nothing was scanned: that is not a clean result.{" "}
						<code>unmatchedSelectors</code> names the selector.
					</dd>
					<dd>
						Check it for a typo. Check too whether the element is on the page yet when you scan, for
						content a script renders after load.
					</dd>
					<dt>
						The scan threw with <code>code: 'INVALID_CONTEXT_SELECTOR'</code>
					</dt>
					<dd>
						The selector in the message, and in the error's <code>selector</code>, isn't valid CSS.
						For example <code>'#main['</code>, or a <code>&gt;&gt;&gt;</code> combinator.
					</dd>
					<dd>
						Or the scope isn't a selector at all, such as an element or an{" "}
						<code>{"{ include, exclude }"}</code> object. The message says what was passed. Pass a
						selector that matches the element, and put exclusions in{" "}
						<code>engineOptions.excludeSelectors</code>.
					</dd>
				</dl>
				<p>
					Each of these used to scan the whole page instead: a selector that matched nothing or
					couldn't be parsed until 1.10.0, and a scope that isn't a selector in 1.10.0 too.
				</p>
			</article>

			<article>
				<h2 id="page-builtins-broken">"A scan threw <code>PAGE_BUILTINS_BROKEN</code>"</h2>
				<p>
					The page's own scripts changed a JavaScript built-in the engine relies on. A scan of it
					could give a result that reads well and is wrong, so the engine stops.
				</p>
				<p>
					The built-ins include <code>Array.prototype.filter</code>, <code>Map</code>,{" "}
					<code>JSON.stringify</code> and others, or a getter on <code>Object.prototype</code>. The
					error's message and its <code>broken</code> list name each one. The list is empty when a
					built-in is broken so badly that the check itself threw.
				</p>
				<p>
					Scan the page before its scripts change them: inject the bundle earlier, or scan a build
					without the script that does it. See{" "}
					<a href="/help/known-limitations/">Known limitations</a>.
				</p>
				<h3>Plain values on Object.prototype</h3>
				<p>
					A plain value a script put on <code>Object.prototype</code> (
					<code>Object.prototype.type = 'x'</code>, read-only or not) doesn't stop the scan, from
					core 1.18. The engine defines the keys it sets on its own objects rather than assigning
					them. It reads its options, rule results and the records outcomes depend on as their own
					keys, so such a value doesn't change them.
				</p>
				<p>
					Not every internal record is read that way yet, so a value of such a name can still change
					a result. The names known to have changed one are tested in jsdom and in Chromium.
				</p>
				<p>
					A value on a property the page's own DOM objects inherit (<code>disabled</code>,{" "}
					<code>getAttribute</code>) changes those objects, and the engine reads them as the page
					left them. The scan never changes <code>Object.prototype</code> either, so the page's own
					code that runs during it sees it as the page left it.
				</p>
				<p>A getter put there that throws or gives a value still stops the scan, as above.</p>
				<h3>
					When <code>broken</code> is only <code>Array.from</code>
				</h3>
				<p>
					The page replaced it (Prototype and MooTools do), and a pack's or custom rule in the scan
					uses it. Core's own rules don't, since 1.16.
				</p>
				<p>
					Write that rule with spread (<code>[...x]</code>, <code>[...x].map(f)</code>), or leave it
					out of the selection. The <a href="/configuration/packs/#wai-aria-pack">WAI-ARIA pack</a>{" "}
					used <code>Array.from</code> until its 1.0.2 release: update it.
				</p>
			</article>

			<article>
				<h2 id="scan-never-returns">"My scan never returns"</h2>
				<p>
					Something in the page blocks the scan: a getter or a script that never returns, or a
					pack's or custom rule's loop. Nothing inside the page can stop a scan once it has started.
				</p>
				<p>
					Put the time limit where you start the scan, and give up on the tab when it passes.{" "}
					<a href="/getting-started/standalone/#a-time-limit-on-a-scan">Standalone</a> shows how for
					Playwright and Puppeteer. In jsdom, run the scan in a worker thread or a child process.
				</p>
			</article>

			<article>
				<h2 id="scan-time">"A scan takes longer after upgrading"</h2>
				<p>
					A release can make a rule cost more, usually because it checks more of the page. Core's{" "}
					<a href={`${core}/CHANGELOG.md`}>
						<code>CHANGELOG.md</code>
					</a>{" "}
					says when a release changes what a rule costs.
				</p>
				<p>
					Most of a scan's time is style and layout work in the browser. It depends on the page, the
					machine and the browser as much as on the engine.
				</p>
				<p>
					<a href={`${core}/docs/PERFORMANCE.md`}>
						<code>PERFORMANCE.md</code>
					</a>
					, on GitHub, records how long a scan takes release by release, as a ratio to an earlier
					release on the same pages, and how that is measured.
				</p>
				<p>
					A rule that is slower and finds more may be paying for what it finds. One that is slower
					with the same results is a regression worth{" "}
					<a href="https://github.com/SureA11y/core/issues">reporting</a>.
				</p>
				<p>
					A scan of several profiles at once (<code>profile: ['wcag22-aa', 'wai-aria-1.2']</code>)
					scans the page once per profile. It takes about as long as that many scans.
				</p>
			</article>

			<article>
				<h2 id="profile-not-run">
					"A profile did not run", or <code>engine.profilesNotRun</code> is not empty
				</h2>
				<p>
					In a scan of several profiles, one profile couldn't run. It is listed in{" "}
					<code>engine.profilesNotRun</code> with its reason, and the others still run. The reasons:
				</p>
				<dl>
					<dt>
						<code>unknown-profile</code>
					</dt>
					<dd>
						There is no such profile. A pack's profile needs its pack in <code>packs</code>.
					</dd>
					<dt>
						<code>pack-skipped</code>
					</dt>
					<dd>
						Its pack didn't run. See <a href="#pack-did-not-run">"A pack did not run"</a>.
					</dd>
					<dt>
						<code>overridden-by-selection</code>
					</dt>
					<dd>
						A <code>runOnly</code> include, or rule ids or tags in <code>engineOptions</code>, chose
						the rules instead, for every profile.
					</dd>
				</dl>
				<p>Such a scan judged less than it was asked to, so:</p>
				<ul>
					<li>
						SARIF and JUnit report an error unless <code>allowProfilesNotRun: true</code>;
					</li>
					<li>
						the CLI exits <code>2</code> unless <code>--allow-profiles-not-run</code>;
					</li>
					<li>
						the bindings report a <code>'profile-not-run'</code> gap;
					</li>
					<li>the test matchers fail the assertion.</li>
				</ul>
				<p>
					See <a href="/configuration/engine-options/#several-profiles">Engine options</a>.
				</p>
			</article>

			<article>
				<h2 id="pack-did-not-run">"A pack did not run", or <code>skippedPacks</code> is not empty</h2>
				<p>
					The pack doesn't fit the installed core, so the scan ran without it. It warns and lists the
					pack in <code>result.skippedPacks</code> with the reason. Under <code>strictOptions</code>{" "}
					it throws.
				</p>
				<p>A pack is skipped when:</p>
				<ul>
					<li>
						its <code>core</code> range leaves out the installed core;
					</li>
					<li>it isn't valid;</li>
					<li>
						it doesn't fit with core: a rule id outside its namespace, or a dictionary key core
						has;
					</li>
					<li>
						in a page, it is named in <code>engineOptions.packs</code> but no{" "}
						<code>packScript</code> call registered it, or one registered it with another core
						version.
					</li>
				</ul>
				<p>
					The bindings report it as a <code>'pack-skipped'</code> gap, the test matchers fail the
					assertion, and the CLI exits <code>2</code>.
				</p>
				<p>
					Install the pack beside <code>@surea11y/core</code> and the package that runs it, so all
					three share one copy of core. See{" "}
					<a href="/configuration/packs/#when-a-pack-doesnt-run">Packs</a>.
				</p>
			</article>

			<article>
				<h2>"My custom rule always returns <code>cantTell</code> with no clear reason"</h2>
				<p>
					Your <code>runInPage</code> most likely uses a variable from outside its own body. Check
					the result's <code>error</code> field: it says{" "}
					<code>"&lt;something&gt; is not defined"</code>.
				</p>
				<p>
					That variable may be a module-scope <code>const</code>, an imported helper, or anything
					not reached through <code>ctx.*</code>. <code>runInPage</code> is serialized to source
					text and evaluated again later in the page. So{" "}
					<strong>the build never catches this; only running the rule does</strong>. The failure looks
					like a normal, if uninformative, result, not a crash.
				</p>
				<p>
					The fix: move the value inside <code>runInPage</code>, or route it through{" "}
					<code>ctx.rule</code>/<code>ctx.helpers</code>. See §1.1 of{" "}
					<a href={`${core}/docs/RULE_AUTHORING.md`}>
						<code>RULE_AUTHORING.md</code>
					</a>
					, on GitHub, for the full explanation.
				</p>
			</article>

			<article>
				<h2>
					"A geometry-dependent rule (e.g. <code>target-size-minimum</code>) always says{" "}
					<code>notApplicable</code>"
				</h2>
				<p>
					You are scanning under jsdom, which has no CSS layout.{" "}
					<strong>
						Rules that need real layout report <code>notApplicable</code> under jsdom rather than
						guess.
					</strong>{" "}
					<code>getBoundingClientRect()</code> always returns zero geometry there.
				</p>
				<p>
					Run the scan in a real browser, with Puppeteer or Playwright, to get real findings from
					these rules. Pattern 2 of{" "}
					<a href={`${core}/docs/INTEGRATION.md`}>
						<code>INTEGRATION.md</code>
					</a>
					, on GitHub, shows how. See also{" "}
					<a href="/help/known-limitations/">Known limitations</a>.
				</p>
			</article>

			<article>
				<h2 id="framed-page-rules">
					"The title, language and landmark rules are <code>notApplicable</code> in a frame"
				</h2>
				<p>
					A document shown in a frame is not a page of its own, from core 1.15. The page around the
					frame has the title, language and landmarks people use. A browser also ignores a framed
					document's viewport <code>&lt;meta&gt;</code>.
				</p>
				<p>
					These rules are <code>notApplicable</code> in a frame:
				</p>
				<ul>
					<li>
						<code>page-title-present</code>, <code>page-title-patterns</code>;
					</li>
					<li>
						<code>html-lang-attr-present</code>;
					</li>
					<li>
						<code>meta-viewport-zoom-enabled</code>, <code>meta-viewport-large</code>;
					</li>
					<li>
						<code>region</code>, <code>bypass-blocks-present</code>,{" "}
						<code>landmark-one-main</code>, <code>page-has-heading-one</code>.
					</li>
				</ul>
				<p>
					A test runner that shows the page under test in a frame of its own sets{" "}
					<code>engineOptions.topLevelDocument: true</code>.{" "}
					<a href="/getting-started/cypress/">@surea11y/cypress</a> 1.6.0 does it for you. See{" "}
					<a href="/configuration/engine-options/">Engine options</a>.
				</p>
			</article>

			<article>
				<h2 id="web-component-canttell">
					"A web component comes back <code>cantTell</code> (<code>name_internals</code>)"
				</h2>
				<p>
					The component keeps its <code>ElementInternals</code> in a private field, where no page
					script can read them. Install the internals hook to let the scan judge it.
				</p>
				<p>
					A custom element can name itself, set its states or give itself a role through an{" "}
					<code>ElementInternals</code>. Kept in a private field (<code>#internals</code>), these are
					exposed by the browser but can't be read back. Since 1.12 the engine reads internals kept
					on a property (<code>_internals</code>, <code>internals</code>, …).
				</p>
				<p>
					For any other defined custom element with no readable name or required state, the engine
					asks (<code>name_internals</code>, <code>state_internals</code>) instead of failing it.
				</p>
				<p>
					Install the hook before the page's scripts run. <code>installInternalsHook()</code> takes:
				</p>
				<ul>
					<li>
						the page or context in <a href="/getting-started/playwright/">Playwright</a>;
					</li>
					<li>
						the page in <a href="/getting-started/puppeteer/">Puppeteer</a>;
					</li>
					<li>
						the driver in <a href="/getting-started/selenium/">Selenium</a>;
					</li>
					<li>
						the browser in <a href="/getting-started/webdriverio/">WebdriverIO</a>;
					</li>
					<li>
						the support file or <code>onBeforeLoad</code> in{" "}
						<a href="/getting-started/cypress/">Cypress</a>;
					</li>
					<li>
						<a href="/getting-started/test-matchers/">test-matchers</a>' setup file.
					</li>
				</ul>
				<p>
					For a page of your own, use core's <code>internalsHookScript()</code>. The result's{" "}
					<code>engine.environment.internalsHook</code> says whether it ran (<code>'early'</code> or{" "}
					<code>'late'</code>).
				</p>
				<p>
					The hook lets any script on the page read every component's internals, so it is meant for
					test and audit runs. See <a href="/help/known-limitations/">Known limitations</a>.
				</p>
			</article>

			<article>
				<h2>
					"I only see <code>fail</code>/<code>cantTell</code> occurrences — where's the list of
					elements that passed?"
				</h2>
				<p>
					<strong>
						There is none, by design: the engine lists only the elements a rule flagged, never the
						ones it <em>passed</em>.
					</strong>
				</p>
				<p>
					A rule's overall <code>outcome: 'pass'</code> means "applicable target(s) existed and none
					were flagged", and <code>occurrences</code> is <code>[]</code>. Which elements were checked
					and found fine is not exposed. See{" "}
					<a href="/results-reports/output-schema/">Output schema</a>.
				</p>
				<p>
					The contrast rules are the exception. Their <code>pass</code> carries one occurrence with
					an empty <code>selector</code>. It describes the scan (how much text was eligible and
					computable), not an element.
				</p>
			</article>

			<article>
				<h2>
					"A rule I expected to fire returned <code>notApplicable</code> / found nothing on a page
					I know has the issue"
				</h2>
				<p>Two common causes, in order of likelihood:</p>
				<ol>
					<li>
						<strong>The element is excluded from the accessibility tree</strong>: by{" "}
						<code>aria-hidden="true"</code>, <code>display: none</code>,{" "}
						<code>visibility: hidden</code>, <code>hidden</code>, or an <code>inert</code> ancestor.
						Most rules skip content that is already invisible to assistive technology. Checking it
						would be meaningless, and could give a misleading <code>fail</code> on content no user
						meets.
					</li>
					<li>
						<strong>
							<code>excludeSelectors</code>
						</strong>
						: if you set it, directly or through a shared config, confirm it doesn't match the
						element.
					</li>
				</ol>
				<p>
					Some rules opt out of the first gating where it wouldn't make sense.{" "}
					<code>no-autoplay-audio</code> is one: hidden audio still plays sound. Each rule's header
					comment (<code>@applicability</code>) in <code>src/checks/</code> says so.
				</p>
				<p>
					<code>excludeSelectors</code> can also be set for one rule, in{" "}
					<code>engineOptions.rules[ruleId].excludeSelectors</code> (see{" "}
					<a href="/configuration/engine-options/#rule-scoped-excludeselectors">Engine options</a>).
					If one rule keeps coming back <code>notApplicable</code>/<code>pass</code> for one element
					only, check that rule's own exclude list, not just the global one.
				</p>
			</article>

			<article>
				<h2 id="why-criterion-canttell">
					"Every check passed, so why is each WCAG criterion <code>cantTell</code>?"
				</h2>
				<p>
					Because the rules check only part of what each criterion asks. A WCAG rollup in{" "}
					<code>rulesResults</code> passes only for a criterion whose rules check all of it, and no
					criterion is listed as such yet (<code>COMPLETE_CHECK</code> in{" "}
					<code>src/coverage/complete-applicability.js</code>). This applies from 1.14.
				</p>
				<p>
					Where every rule of a criterion passes, its rollup is <code>cantTell</code> with{" "}
					<code>reasonCode</code> <code>composite.rollup.cantTell.partialCheck</code>. The parts the
					rules check are met, and a person checks the rest. For example,{" "}
					<a href="/rules/html-lang-attr-present/">
						<code>html-lang-attr-present</code>
					</a>{" "}
					finds that <code>{'<html lang="fr">'}</code> names a language, not that the page is in
					French.
				</p>
				<p>
					Likewise, a criterion whose rules all found nothing is <code>notApplicable</code> only where
					they find every case it applies to. Otherwise it is <code>cantTell</code> with{" "}
					<code>composite.rollup.cantTell.partialCoverage</code>.
				</p>
				<p>
					A failing rule still fails its criterion. Show these as "checks passed, needs review" and
					"nothing found to check", never as passed. See{" "}
					<a href="/conformance/wcag-mapping/#when-a-criterion-passes">WCAG conformance mapping</a>.
				</p>
			</article>

			<article>
				<h2>"Does a clean scan (no failures) mean the page is WCAG conformant?"</h2>
				<p>
					No.{" "}
					<strong>
						A rule's <code>pass</code> means the checks that ran came back clean on the part of the
						page they scanned.
					</strong>{" "}
					See <a href="/conformance/wcag-mapping/">WCAG conformance mapping</a>.
				</p>
				<p>
					A scan scoped to part of a page, limited to some rules, or run under jsdom checks less than
					it could.
				</p>
				<p>
					A meaningful part of WCAG needs human judgment, such as accurate alt text or understandable
					error messages. Some needs dynamic testing the engine can't do at all, such as keyboard
					traps or reflow at zoom. <a href="/help/known-limitations/">Known limitations</a> lists these, deliberately
					not exhaustively.
				</p>
				<p>
					What's left is a person's to check. Core's{" "}
					<a href="/conformance/procedures/">test procedures</a> say how, criterion by criterion.
				</p>
			</article>

			<article>
				<h2>"Should I treat <code>cantTell</code> as a failure?"</h2>
				<p>
					<strong>
						Treat it as "needs a human to look": it is neither pass nor fail, by design.
					</strong>{" "}
					Whatever you choose, keep these findings apart from failures. Three common choices:
				</p>
				<dl>
					<dt>Log them, don't gate on them</dt>
					<dd>
						Failing a build on something the engine explicitly couldn't determine tends to train
						people to ignore the gate.
					</dd>
					<dt>Gate on all of them</dt>
					<dd>For a team that wants every one reviewed before a merge.</dd>
					<dt>Gate only on those that lean fail</dt>
					<dd>
						Where the page's evidence points to a failure. Use <code>leanFailAs</code> in the{" "}
						<a href="/results-reports/junit-report/#options">JUnit</a> and{" "}
						<a href="/results-reports/sarif-report/#options">SARIF</a> reporters, or{" "}
						<code>leaningFailures(result)</code>. See{" "}
						<a href="/results-reports/output-schema/#leans">Leans</a>.
					</dd>
				</dl>
				<p>
					Each <code>cantTell</code> finding of a core rule says how to answer it, in{" "}
					<code>howToCheck</code>.
				</p>
				<p>
					To reshape this behavior, for example with a custom policy contract, see{" "}
					<a href={`${core}/docs/POLICY.md`}>
						<code>POLICY.md</code>
					</a>
					. For a concrete CI-gating example, see{" "}
					<a href={`${core}/docs/INTEGRATION.md#ci-gating-a-build-on-the-result`}>
						<code>INTEGRATION.md</code>
					</a>
					. Both are on GitHub.
				</p>
			</article>

			<article>
				<h2>"What happens if a locale is only partially translated?"</h2>
				<p>
					<strong>
						Missing strings fall back to English, one by one, never to a blank or broken result.
					</strong>{" "}
					A partial locale degrades gracefully rather than failing. See{" "}
					<a href="/configuration/locales/">Locales</a> for the mechanism and current coverage.
				</p>
				<p>
					Core's own build enforces key parity. Every new or renamed English key is carried into
					every other locale file, holding the English text until someone translates it. A locale
					can be behind on wording, never on keys.
				</p>
			</article>

			<article>
				<h2>
					"<code>runDomRulesInPage</code> vs <code>runa11yCoreInPage</code> — which one do I want?"
				</h2>
				<dl>
					<dt>
						<code>runDomRulesInPage</code>
					</dt>
					<dd>If you call it directly, in the same Node process (jsdom).</dd>
					<dt>
						<code>runa11yCoreInPage</code>
					</dt>
					<dd>
						If you hand the <em>function itself</em> to another JavaScript realm. That is almost
						always <code>page.evaluate</code> in Puppeteer or Playwright, which serializes the
						function to source text and runs it again inside the browser tab. The tab has no access
						to your Node module scope.
					</dd>
				</dl>
				<p>
					<a href={`${core}/docs/INTEGRATION.md`}>
						<code>INTEGRATION.md</code>
					</a>
					, on GitHub, works out both patterns in full.
				</p>
			</article>

			<article>
				<h2 id="baseline-after-upgrade">
					"After upgrading, my baseline reports known findings as new and their entries as stale"
				</h2>
				<p>
					A release changed some reason codes, and a finding's identity includes its reason code.
					Each release that moves codes keeps matching the old ones for one minor line, then drops
					the moves. Rewrite or regenerate the baseline before going further.
				</p>
				<dl>
					<dt>From 1.13</dt>
					<dd>
						1.14 gave codes to seventeen rules that had none and split a few codes by cause. A
						baseline written by 1.13 keeps matching those findings under 1.14.x, through{" "}
						<code>src/baseline-moves.json</code>. Under 1.15, which dropped those moves, an entry
						under an old code is stale and its finding is new.
					</dd>
					<dd>
						Rewrite the file's codes under 1.14.x with <code>migrateBaselineEntries</code> from{" "}
						<code>@surea11y/core/baseline</code>, then upgrade. Or regenerate it under 1.15 and
						review the diff.
					</dd>
					<dt>From 1.14 to 1.17</dt>
					<dd>
						1.15, 1.16 and 1.17 moved no code. A baseline written by 1.14 keeps matching up to
						1.17.
					</dd>
					<dt>From 1.17</dt>
					<dd>
						1.18 splits two codes by cause: <code>deprecated-elements-not-used</code>'s{" "}
						<code>MARQUEE_STOPS_ONLY_ON_HOVER</code> and <code>page-title-patterns</code>'{" "}
						<code>placeholderTitle</code>. A baseline written by 1.17 keeps matching those findings
						under 1.18.x. 1.19 drops the moves, so rewrite or regenerate it under 1.18 before going
						further.
					</dd>
					<dt>From 1.18</dt>
					<dd>1.19 moved no code. A baseline written by 1.18 keeps matching under 1.19.</dd>
				</dl>
				<p>
					A finding whose outcome changed with the upgrade is new or gone all the same; the changelog
					says why. See <a href="/conformance/baseline/#upgrading">Baseline / allowlist</a>.
				</p>
			</article>

			<article>
				<h2 id="stylesheets-not-readable">
					"<code>css-orientation-lock</code> asks about <code>STYLESHEETS_NOT_READABLE</code>"
				</h2>
				<p>
					The page uses a style sheet from another origin, such as a CDN or a fonts service. A page's
					script can't read it, so the rules that read CSS can't tell what it holds.
				</p>
				<p>Give the scan its text in <code>engineOptions.styleSheetTexts</code>:</p>
				<ul>
					<li>
						<code>preloadStyleSheets()</code>, or <code>runa11yCoreInPageAsync</code> on the browser
						bundle, fetches those the server shares;
					</li>
					<li>a tool driving the browser can fetch the others from outside the page.</li>
				</ul>
				<p>
					See "Style sheets from another origin" in{" "}
					<a href={`${core}/docs/INTEGRATION.md#style-sheets-from-another-origin`}>
						<code>INTEGRATION.md</code>
					</a>
					, the integration guide on GitHub.
				</p>
			</article>

			<article>
				<h2 id="results-changed-1-18">"My results changed after upgrading to core 1.18"</h2>
				<p>
					1.18 adds five rules that ask, turns a few failures into questions where the page's
					evidence can't settle them, and measures more of what a browser draws. The changes most
					likely to show in a pipeline:
				</p>
				<dl>
					<dt>New questions, never new failures</dt>
					<dd>
						All five new rules report <code>cantTell</code>, some with a lean to fail.
					</dd>
					<dd>
						<a href="/rules/form-group-name-present/">
							<code>form-group-name-present</code>
						</a>{" "}
						(1.3.1) asks about radio buttons and checkboxes that share a name but sit in no
						named group. It runs in a WCAG 2.2 AA scan.
					</dd>
					<dd>
						<a href="/rules/symbol-graphic-contrast/">
							<code>symbol-graphic-contrast</code>
						</a>{" "}
						(1.4.11) asks about symbols such as ★ under 3:1. It runs in a WCAG 2.2 AA scan.
					</dd>
					<dd>
						<a href="/rules/reflow-horizontal-scroll/">
							<code>reflow-horizontal-scroll</code>
						</a>{" "}
						(1.4.10) and{" "}
						<a href="/rules/resize-text-content-loss/">
							<code>resize-text-content-loss</code>
						</a>{" "}
						(1.4.4) apply only to a page laid out 320 or 640 CSS pixels wide or less, in a
						browser. A scan at a usual width is unchanged. See{" "}
						<a href="/help/known-limitations/">Known limitations</a>.
					</dd>
					<dd>
						<a href="/rules/link-name-quality-link-only/">
							<code>link-name-quality-link-only</code>
						</a>{" "}
						(2.4.9) runs only in a scan that targets AAA.
					</dd>

					<dt>A few failures ask instead</dt>
					<dd>
						Both of these lean fail:
						<ul>
							<li>
								An unnamed video with a poster (
								<a href="/rules/video-poster-text-alternative-present/">
									<code>video-poster-text-alternative-present</code>
								</a>
								). Its message keys move from <code>_fail</code> to <code>_cantTell</code>.
							</li>
							<li>
								A list item whose list has a landmark or structure role that replaces list, such
								as <code>&lt;ul role="navigation"&gt;</code> (
								<a href="/rules/listitem-parent-valid/">
									<code>listitem-parent-valid</code>
								</a>
								). Under a widget role such as <code>tablist</code> or <code>menu</code> it is
								still a failure.
							</li>
						</ul>
					</dd>

					<dt>Target size measures more, and exempts native controls as browsers draw them</dt>
					<dd>
						<a href="/rules/target-size-minimum/">
							<code>target-size-minimum</code>
						</a>{" "}
						and{" "}
						<a href="/rules/target-size-enhanced/">
							<code>target-size-enhanced</code>
						</a>{" "}
						measure every interactive widget (checkbox, combobox, option, slider, tab and the like),
						not only buttons and links. New failures can appear.
					</dd>
					<dd>
						An unstyled native control has the user agent exception. Common resets (normalize.css,{" "}
						<code>{"* { padding: 0 }"}</code>, Bootstrap Reboot) no longer fail checkbox and radio
						lists. A text input given its own height, or a checkbox resized outside 12 to 16
						pixels, still can.
					</dd>
					<dd>A fixed or sticky target is spaced only against the targets that move with it.</dd>

					<dt>Contrast changes in three places</dt>
					<dd>
						A currency sign beside its digits (<code>&lt;span&gt;€&lt;/span&gt;45,00</code>) is
						judged as text, at 4.5:1, by <code>contrast-minimum</code>.
					</dd>
					<dd>
						<code>aria-disabled</code> exempts text only on a control, a widget role or a
						focusable element, or inside one. On a plain <code>&lt;span&gt;</code> or{" "}
						<code>&lt;div&gt;</code> it exempts nothing.
					</dd>
					<dd>
						Under jsdom, SVG text after a drawn shape, and text under a positioned{" "}
						<code>::before</code> or <code>::after</code> with a background, are asked about (
						<code>contrast-computable</code>, <code>BACKGROUND_OVERLAP</code>). They are no
						longer measured from a guessed geometry. Chromium is unchanged.
					</dd>

					<dt>Smaller tables are checked</dt>
					<dd>
						<a href="/rules/td-has-header/">
							<code>td-has-header</code>
						</a>{" "}
						checks tables from 2 by 2 cells, where it looked only at 4 by 4 or more. A small table
						with no header cell is asked about. A data cell left without a header, in a table that
						has some, fails.
					</dd>

					<dt>Some findings move to another rule or code</dt>
					<dd>
						<code>button-name-present</code> leaves a <code>&lt;button role="tab"&gt;</code>,
						or another named role, to that role's rule, so it is reported once.
					</dd>
					<dd>
						<code>aria-prohibited-attr</code> names the role of a <code>&lt;p&gt;</code>,{" "}
						<code>&lt;strong&gt;</code> and the like (<code>ARIA_ATTR_PROHIBITED</code>, with
						no lean). A baseline entry written with <code>leanFail: true</code> for the old code
						is stale.
					</dd>
					<dd>
						Two codes are split by cause: <code>deprecated-elements-not-used</code>'s{" "}
						<code>MARQUEE_STOPS_ONLY_ON_HOVER</code> and <code>page-title-patterns</code>'{" "}
						<code>placeholderTitle</code>. A 1.17 baseline still matches the moved findings.
						See{" "}
						<a href="#baseline-after-upgrade">
							"After upgrading, my baseline reports known findings as new"
						</a>
						.
					</dd>

					<dt>Excluded areas are context</dt>
					<dd>
						<code>heading-order</code>, <code>page-has-heading-one</code>,{" "}
						<code>landmark-one-main</code> and <code>bypass-blocks-present</code> read the headings
						and main landmark of an area left out with <code>excludeSelectors</code>. Excluding a
						site header no longer invents a missing <code>&lt;h1&gt;</code> or a skipped level.
					</dd>

					<dt>
						An occurrence marked <code>pass</code> counts as one
					</dt>
					<dd>
						<code>occurrenceOutcome()</code> gives <code>'pass'</code> for it, also inside a failing
						check. SARIF, JUnit, the HTML report and baselines no longer count it as a failure. An
						exhaustive <code>switch</code> on it needs a <code>'pass'</code> case.
					</dd>

					<dt>Packs built for 1.17 may be skipped</dt>
					<dd>
						A pack whose <code>core</code> range leaves out 1.18, such as <code>~1.17.0</code>, is
						skipped, and <code>skippedPacks</code> says why. See{" "}
						<a href="#pack-did-not-run">"A pack did not run"</a>. The{" "}
						<a href="/configuration/packs/#en-301-549-pack">EN 301 549 pack</a> needs 1.5.0.
					</dd>
					<dd>
						The pack APIs that were experimental since 1.16 are stable now, so a pack can widen its
						range to <code>^1.18.0</code>.
					</dd>

					<dt>Frames get longer to answer</dt>
					<dd>
						<code>runa11yCoreAcrossFrames</code> waits 2 seconds for a child frame's ping, not 500
						ms, so a busy frame is no longer skipped as unreachable. A page with an embed that never
						answers takes up to 1.5 s more per level of frames. Set{" "}
						<code>engineOptions.pingWaitTime</code> to keep the old wait.
					</dd>

					<dt>Messages write decimals as their language does</dt>
					<dd>
						"2,85:1" in French, German and Spanish, "2.85:1" in English and Japanese. A test that
						compares message text needs updating. <code>data.details</code> and{" "}
						<code>i18n.params</code> keep the numbers as they were. See{" "}
						<a href="/configuration/locales/">Locales</a>.
					</dd>

					<dt>Options are checked more closely</dt>
					<dd>
						These are warned about, and refused under <code>strictOptions</code>:
						<ul>
							<li>
								an empty <code>runOnly</code> list;
							</li>
							<li>
								a <code>rules</code> or <code>tags</code> filter beside <code>runOnly</code>;
							</li>
							<li>
								a <code>timestamp</code> that isn't an ISO 8601 date.
							</li>
						</ul>
						Values 1.17 accepted still work. See{" "}
						<a href="#invalid-engine-options">"engineOptions: unknown option"</a>.
					</dd>

					<dt>1.18.1 changes two rules</dt>
					<dd>
						<a href="/rules/p-as-heading/">
							<code>p-as-heading</code>
						</a>{" "}
						also asks about a bold line on a page whose body text is 18px or more. It asks when the
						line is no larger than the text after it, only heavier, as some themes set{" "}
						<code>&lt;strong&gt;</code>. 1.18.0 asked only below 18px.
					</dd>
					<dd>
						<a href="/rules/link-in-text-block/">
							<code>link-in-text-block</code>
						</a>{" "}
						compares a link with its text block, the nearest ancestor laid out as a block, not with
						an inline element beside it. An underlined link beside an underlined{" "}
						<code>&lt;abbr&gt;</code> no longer fails.
					</dd>
					<dd>
						A plain link beside a bold label or a span of another color is no longer set apart by
						it. Where that was the only difference, the link now fails, or asks at 3:1 or more,
						where it passed before.
					</dd>

					<dt>1.18.2 reads overflow clipping as browsers do</dt>
					<dd>
						A box that hides its overflow clips only what is laid out inside it:
						<ul>
							<li>
								an absolutely positioned box set against an outer box, a fixed box and a modal
								dialog escape it;
							</li>
							<li>overflow on an inline box clips nothing;</li>
							<li>
								an <code>&lt;svg&gt;</code> clips what it draws;
							</li>
							<li>a box of no height still draws what overflows it.</li>
						</ul>
					</dd>
					<dd>
						This touches target size, contrast, reflow, text spacing, resize text, hidden focus and
						eight other rules. The visible effects:
						<ul>
							<li>
								A target's content that its own overflow hides no longer counts toward its size.
								An icon button is measured as the icon, and some fail{" "}
								<a href="/rules/target-size-minimum/">
									<code>target-size-minimum</code>
								</a>{" "}
								that passed.
							</li>
							<li>Text overflowing a box of no height is checked for contrast.</li>
							<li>
								A paragraph in a box that only scrolls vertically fails{" "}
								<a href="/rules/avoid-inline-spacing/">
									<code>avoid-inline-spacing</code>
								</a>{" "}
								instead of being asked about.
							</li>
						</ul>
					</dd>

					<dt>1.18.3 judges the top layer as browsers draw it</dt>
					<dd>
						A modal dialog or an open popover is drawn apart from its ancestors. Their opacity,
						filter, mask, blend mode, clip, clip-path and transform no longer apply to it; only{" "}
						<code>display: none</code> still hides it. So a modal dialog inside a faded, filtered or
						clipped wrapper is checked, and its content can fail.
					</dd>

					<dt>1.18.3 clips where browsers clip</dt>
					<dd>
						<ul>
							<li>A box clips at its padding box, not its border box.</li>
							<li>
								<code>overflow-clip-margin</code> shows content only with{" "}
								<code>overflow: clip</code> on both axes, or with paint containment.
							</li>
							<li>
								A box with <code>overflow: clip</code> never scrolls, so what it cuts is judged where
								it is. A target it cuts is measured as the part that shows, and some fail{" "}
								<a href="/rules/target-size-minimum/">
									<code>target-size-minimum</code>
								</a>
								.
							</li>
						</ul>
					</dd>

					<dt>1.18.3 fixes two contrast cases and a link cue</dt>
					<dd>
						<ul>
							<li>
								White text on white inside a semi-transparent wrapper is left out as invisible,
								instead of failing at 1:1.
							</li>
							<li>
								Text that reaches into a box's border lies over two colors.{" "}
								<a href="/rules/contrast-computable/">
									<code>contrast-computable</code>
								</a>{" "}
								asks about it (<code>BACKGROUND_OVERLAP</code>).
							</li>
							<li>
								<a href="/rules/link-in-text-block/">
									<code>link-in-text-block</code>
								</a>{" "}
								no longer takes a focus ring held at scan time, as on a modal dialog's first focus,
								for a link's cue.
							</li>
						</ul>
					</dd>
					<dt>1.18.4 makes scans fast again</dt>
					<dd>
						1.18.3 made scans 6–50% slower than 1.18.2, with the same results. 1.18.4 brings the time
						back and changes no result. See{" "}
						<a href="#scan-time">"A scan takes longer after upgrading"</a>.
					</dd>
				</dl>
				<p>New, and changing nothing unless you use it:</p>
				<ul>
					<li>
						A time budget for a scan (<code>engineOptions.timeBudgetMs</code>). It lists what it
						didn't run in <code>notRun</code> and never reads as a pass.
					</li>
					<li>
						A cap on the occurrences kept per rule (
						<code>engineOptions.output.maxOccurrencesPerRule</code>). It changes no outcome.
					</li>
				</ul>
				<p>
					Both are in{" "}
					<a href="/configuration/engine-options/#a-time-budget-timebudgetms">Engine options</a>. The
					bindings, the CLI (
					<a href="/getting-started/cli/#time-budget">
						<code>--time-budget</code>
					</a>
					) and test-matchers take both from 1.7.0.
				</p>
				<p>
					A page that puts values on <code>Object.prototype</code> no longer changes a scan. See{" "}
					<a href="#page-builtins-broken">"A scan threw PAGE_BUILTINS_BROKEN"</a>.
				</p>
				<p>
					A full scan in Chromium is about 9% slower than with 1.17.0, the cost of the new checks.
					The browser bundle grows from 1,829 to 2,088 KB. The full list is in core's{" "}
					<a href={`${core}/CHANGELOG.md`}>
						<code>CHANGELOG.md</code>
					</a>
					.
				</p>
			</article>

			<article>
				<h2 id="results-changed-1-15">"My results changed after upgrading to core 1.15"</h2>
				<p>
					1.15 fails a WCAG criterion only where WCAG fails, and reads frames as the browser shows
					them. The changes most likely to show in a pipeline:
				</p>
				<dl>
					<dt>Fewer ARIA and HTML structure failures</dt>
					<dd>
						Eight ARIA rules and the HTML structure rules no longer fail a criterion where only
						WAI-ARIA or the HTML content model is broken. Those findings are <code>cantTell</code>,
						with uncertainty <code>spec-only</code> and steps to check. Affected:
					</dd>
					<dd>
						<ul>
							<li>
								<a href="/rules/aria-role-name-present/">
									<code>aria-role-name-present</code>
								</a>{" "}
								(grid, tree, radiogroup, meter, progressbar);
							</li>
							<li>
								<a href="/rules/dialog-name-present/">
									<code>dialog-name-present</code>
								</a>
								, <a href="/rules/tooltip-name-present/">
									<code>tooltip-name-present</code>
								</a>
								, <a href="/rules/aria-allowed-attr/">
									<code>aria-allowed-attr</code>
								</a>
								, <a href="/rules/aria-prohibited-attr/">
									<code>aria-prohibited-attr</code>
								</a>
								;
							</li>
							<li>
								<a href="/rules/aria-valid-attr-value/">
									<code>aria-valid-attr-value</code>
								</a>{" "}
								(except for a control's state, value or focus);
							</li>
							<li>
								<a href="/rules/aria-roles-valid/">
									<code>aria-roles-valid</code>
								</a>{" "}
								(except on a focusable element);
							</li>
							<li>
								<a href="/rules/aria-owns-valid/">
									<code>aria-owns-valid</code>
								</a>{" "}
								(an ancestor; it maps to 1.3.1 only now);
							</li>
							<li>
								<a href="/rules/list-children-valid/">
									<code>list-children-valid</code>
								</a>{" "}
								and{" "}
								<a href="/rules/listitem-parent-valid/">
									<code>listitem-parent-valid</code>
								</a>{" "}
								(except where the page draws the broken item);
							</li>
							<li>
								<a href="/rules/definition-list-children-valid/">
									<code>definition-list-children-valid</code>
								</a>
								, <a href="/rules/dlitem-parent-valid/">
									<code>dlitem-parent-valid</code>
								</a>
								;
							</li>
							<li>
								<a href="/rules/nested-interactive-controls-absent/">
									<code>nested-interactive-controls-absent</code>
								</a>{" "}
								(except inside a control with presentational children).
							</li>
						</ul>
					</dd>
					<dd>
						Every finding keeps its reason code, so baselines still match. But a gate or a rollup
						that only these failed now passes or is <code>cantTell</code>. To judge the same
						findings by WAI-ARIA, where they fail, add the{" "}
						<a href="/configuration/packs/#wai-aria-pack">WAI-ARIA pack</a>.
					</dd>

					<dt>A framed document is no page of its own</dt>
					<dd>
						In a frame, <code>page-title-present</code>, <code>html-lang-attr-present</code>, the
						viewport, bypass and landmark rules are <code>notApplicable</code>. See{" "}
						<a href="#framed-page-rules">
							"The title, language and landmark rules are notApplicable in a frame"
						</a>
						.
					</dd>
					<dd>
						A frame under <code>aria-hidden</code> or <code>inert</code> is read as such. One behind
						an open modal dialog is left out.
					</dd>

					<dt>Roles follow WAI-ARIA more closely</dt>
					<dd>
						<ul>
							<li>
								<code>role="text"</code> names no valid role.
							</li>
							<li>
								An image with a presentational role and a global ARIA attribute keeps its role, and
								fails{" "}
								<a href="/rules/img-alt-present/">
									<code>img-alt-present</code>
								</a>{" "}
								without <code>alt</code>.
							</li>
							<li>
								The four globals WAI-ARIA 1.2 deprecates no longer give a presentational element
								its role back.
							</li>
						</ul>
					</dd>

					<dt>A skipped heading level is a best practice issue</dt>
					<dd>
						Not a 1.3.1 failure, in the reviewed{" "}
						<a href="/conformance/procedures/">test procedures</a>. They also give the "How to
						check" steps of six new questions.
					</dd>

					<dt>A baseline from 1.13 needs updating first</dt>
					<dd>
						1.15 moved no reason code, and dropped the moves from 1.13 to 1.14. See{" "}
						<a href="#baseline-after-upgrade">
							"After upgrading, my baseline reports known findings as new"
						</a>
						.
					</dd>
				</dl>
				<p>New, and changing nothing unless you use it:</p>
				<ul>
					<li>
						scans of several profiles at once (see{" "}
						<a href="/configuration/engine-options/#several-profiles">Engine options</a>);
					</li>
					<li>
						the <code>wcag22-a</code> and <code>wcag22-aaa</code> profiles;
					</li>
					<li>test procedures for assessing by hand;</li>
					<li>the HTML report's "What's left for a person".</li>
				</ul>
				<p>
					The full list is in core's{" "}
					<a href={`${core}/CHANGELOG.md`}>
						<code>CHANGELOG.md</code>
					</a>
					.
				</p>
			</article>
		</>
	);
}
