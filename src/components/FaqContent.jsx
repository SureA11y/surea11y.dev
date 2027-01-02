import React from "react";
import { CodeBlock } from "./design-system/core/CodeBlock.jsx";

const core = "https://github.com/SureA11y/core/blob/main";

export function FaqContent() {
	return (
		<>
			<article>
				<h2 id="results-changed-1-22">"My results changed after upgrading to core 1.22"</h2>
				<p>What you may notice, first what changes most:</p>
				<dl>
					<dt>Links in the same color as their text are a question now</dt>
					<dd>
						<a href="/rules/link-in-text-block/"><code>link-in-text-block</code></a> no longer fails a link with nothing to set it apart, not even its color. It asks, leaning towards a failure. A link in another color under 3:1 still fails.
					</dd>
					<dt>New questions about tables</dt>
					<dd>
						<a href="/rules/td-has-header/"><code>td-has-header</code></a> asks about data whose only header cell is empty, which used to pass. It also asks about tables with merged cells and no header cells, which it used to skip.
					</dd>
					<dt>Underlined links over an image no longer fail</dt>
					<dd>
						A white underline on a dark banner could count as invisible in <a href="/rules/link-in-text-block/"><code>link-in-text-block</code></a>. Borders and outlines had the same problem.
					</dd>
					<dt>A question about text areas</dt>
					<dd>
						<a href="/rules/aria-allowed-role/"><code>aria-allowed-role</code></a> asks about a <code>&lt;textarea&gt;</code> with a role other than <code>textbox</code>. It is a best practice, so it runs only when asked for.
					</dd>
					<dt>If likely failures fail your build</dt>
					<dd>
						With <code>leanFail</code>, the links above count as new, and some of the table questions may too.
					</dd>
					<dt>1.22.1 measures text over layered backgrounds</dt>
					<dd>
						In the newest browsers (Chromium 159 and later, and Safari's engine), text over several background layers was a question. <a href="/rules/contrast-minimum/"><code>contrast-minimum</code></a> measures it again, so it can now pass or fail. Links underlined with a background are a common case.
					</dd>
				</dl>
				<p>
					The full list is in core's <a href="https://github.com/SureA11y/core/blob/main/CHANGELOG.md">changelog</a>. For a saved baseline, see <a href="#baseline-after-upgrade">the entry on baselines</a>.
				</p>
			</article>

			<article>
				<h2 id="results-changed-1-21">"My results changed after upgrading to core 1.21"</h2>
				<p>What you may notice, first what changes most:</p>
				<dl>
					<dt>Best practices no longer run by default</dt>
					<dd>
						A scan that chooses no rules leaves them out. Add <code>runOnly: {"{ bestPractices: true }"}</code> beside <code>wcag</code> or a profile to keep them. For every rule, as before, use <code>runOnly: {"{ tags: ['a11ycore'] }"}</code>.
					</dd>
					<dt>Eighteen best-practice rules fail instead of asking</dt>
					<dd>
						The page itself shows the problem: a skipped heading level (<a href="/rules/heading-order/"><code>heading-order</code></a>), no <code>main</code> landmark, two banners. None maps to a WCAG criterion, so WCAG results stay the same.
					</dd>
					<dt>RGAA and RAWeb: update the RGAA pack</dt>
					<dd>
						Before core 1.21, update <code>@surea11y/pack-rgaa</code> to 1.4.1 or later. Older versions fail criterion 9.1 for every skipped heading level, which the standard leaves to a person.
					</dd>
					<dt>More contrast results</dt>
					<dd>
						Text on a simple gradient is measured: it passes or fails when every color of the gradient agrees, and is asked about otherwise. The contrast rules list up to 500 elements instead of 50. For 50 again, on every rule, set <code>output.maxOccurrencesPerRule: 50</code>.
					</dd>
					<dt>A new question about faint underlines</dt>
					<dd>
						<a href="/rules/link-line-contrast/"><code>link-line-contrast</code></a> asks about a link that only an underline or border under 3:1 sets apart from its text. It never fails.
					</dd>
					<dt>Some failures are questions now</dt>
					<dd>
						<a href="/rules/aria-prohibited-attr/"><code>aria-prohibited-attr</code></a>, <a href="/rules/label-in-name/"><code>label-in-name</code></a> and <a href="/rules/link-in-text-block/"><code>link-in-text-block</code></a> ask where the page doesn't prove a problem.
					</dd>
					<dt>1.21.1 measures more text</dt>
					<dd>
						Three kinds of text were questions: text beside an icon, text in a sticky sidebar nothing passes under, and text whose shadow keeps it at 7:1 or more. The first two can now pass or fail. The third passes.
					</dd>
					<dt>1.21.1 changes three rules</dt>
					<dd>
						<a href="/rules/table-th-has-data-cells/"><code>table-th-has-data-cells</code></a> fails a header when all its cells name other headers, instead of asking. <a href="/rules/aria-allowed-attr/"><code>aria-allowed-attr</code></a> also checks plain list items. <a href="/rules/css-hidden-focus/"><code>css-hidden-focus</code></a> asks about an element that stays out of view though its focus rule changes it.
					</dd>
				</dl>
				<p>
					The full list is in core's <a href="https://github.com/SureA11y/core/blob/main/CHANGELOG.md">changelog</a>. For a saved baseline, see <a href="#baseline-after-upgrade">the entry on baselines</a>.
				</p>
			</article>

			<article>
				<h2 id="results-changed-1-20">"My results changed after upgrading to core 1.20"</h2>
				<p>
					1.20.0 grades every finding by its impact on a person, and changes the default severity of
					59 rules. Outcomes stay as they were, except for one ARIA rule. 1.20.1 makes results under
					jsdom 31 match a browser's. What you may notice:
				</p>
				<dl>
					<dt>A severity per finding</dt>
					<dd>
						Each failing or undecided finding carries its own <code>severity</code>, and a{" "}
						<code>severityBasis</code> saying why. A result's severity is the highest among its
						findings, so on a page it can be lower than its rule's default. Each rule page lists its
						levels. See{" "}
						<a href="/results-reports/output-schema/#severity-per-finding">A severity per finding</a>.
					</dd>
					<dt>New default severities for 59 rules</dt>
					<dd>
						Each is now the highest level its criteria give. Check your CI gate. Across 1,737 test
						pages, a gate on <code>critical</code> fails 75 more pages, mostly for links, buttons and
						menu items without a name.
					</dd>
					<dd>
						A gate on <code>serious</code> fails 243 fewer, mostly for a missing page title, now{" "}
						<code>moderate</code>. A gate on <code>moderate</code> fails 18 fewer. Some of the moves:
					</dd>
					<dd>
						<ul>
							<li>
								<code>button-name-present</code>, <code>link-name-present</code> and{" "}
								<code>menuitem-name-present</code>: <code>serious</code> to <code>critical</code>;
							</li>
							<li>
								<code>img-alt-quality</code> and <code>link-name-quality</code>: <code>minor</code>{" "}
								to <code>serious</code>;
							</li>
							<li>
								<code>page-title-present</code> and <code>iframe-name-present</code>:{" "}
								<code>serious</code> to <code>moderate</code>;
							</li>
							<li>
								<code>heading-order</code>: <code>minor</code> to <code>moderate</code>.
							</li>
						</ul>
					</dd>
					<dt>Contrast graded by WCAG's ratios</dt>
					<dd>
						Text from 3:1 up to its threshold is <code>moderate</code>, below 3:1{" "}
						<code>serious</code>. <code>contrast-enhanced</code> text that meets the AA ratio is{" "}
						<code>minor</code>. <code>contrast-minimum</code> and <code>contrast-enhanced</code> list
						50 findings at most, and their severity takes the worst of all they found.
					</dd>
					<dt>
						<code>text-spacing-content-loss</code> says what it cut off
					</dt>
					<dd>
						A <code>TEXT_CLIPPED</code> finding carries <code>data.details.hiddenText</code>. One that
						hides only the end of its last word is <code>moderate</code>. A whole word or more, a digit
						or symbol, or all of the text is <code>serious</code>.
					</dd>
					<dd>
						So a gate at <code>serious</code> no longer fails on a page whose only text-spacing
						failures cut off word ends. The rule still fails there. See{" "}
						<a href="/rules/text-spacing-content-loss/">
							<code>text-spacing-content-loss</code>
						</a>
						.
					</dd>
					<dt>A radiogroup's other content is a question</dt>
					<dd>
						An image, a heading or a link beside the radios of a <code>role="radiogroup"</code>, as in
						selectable cards, failed{" "}
						<a href="/rules/aria-prohibited-children/">
							<code>aria-prohibited-children</code>
						</a>
						. WAI-ARIA 1.3 allows a radiogroup other content, so it is <code>cantTell</code> now,
						under <code>ARIA_PROHIBITED_CHILD_RADIOGROUP</code>.
					</dd>
					<dd>
						Its steps check that each radio is still announced with its label and its place in the
						group. A radiogroup with no radio still fails <code>aria-required-children</code>. A
						baseline written by 1.19 still matches the moved findings.
					</dd>
					<dt>Gates that read each finding</dt>
					<dd>
						With CLI 1.8.0, a new failure under <code>--baseline</code> and a likely failure under{" "}
						<code>--fail-on-lean</code> count at their own severity. The summary gives each graded
						finding's severity and why. See{" "}
						<a href="/getting-started/cli/#failing-only-on-serious-problems">
							Failing only on serious problems
						</a>{" "}
						in CLI.
					</dd>
					<dd>
						The bindings and test-matchers at 2.1.0 mark each finding in a failure message by its own
						severity. Whether a test fails is still decided by the rule's severity.
					</dd>
					<dt>Packs</dt>
					<dd>
						A requirement's <code>laws</code> are stable, so a pack that uses them can declare a{" "}
						<code>^</code> range. A pack's rule can grade its findings, with core 1.20 or later. The
						WAI-ARIA pack 1.2.0 needs core 1.20. See{" "}
						<a href="/configuration/packs/#severity-levels">How severe each finding is</a> in Packs.
					</dd>
					<dt>1.20.1 matches a browser under jsdom 31</dt>
					<dd>
						jsdom 31 computes <code>var()</code>, <code>em</code>, <code>calc()</code>, font-size keywords and flex items as a browser does, and applies <code>@layer</code>, <code>@supports</code> and <code>@media</code> itself. The engine leaves those to it, so Tailwind's <code>hidden md:block</code> is no longer taken as hidden. Under jsdom 29 nothing changes. See <a href="/help/known-limitations/">Known limitations</a>.
					</dd>
					<dd>
						A scan under jsdom 31 also takes far less time: a large test page took 6.7 s instead of 56. In a jsdom setup file, <code>{"liveRegionHookScript({ early: true })"}</code> watches the document from the start, though jsdom 31 fires <code>load</code> later than jsdom 29.
					</dd>
					<dt>1.20.1's smaller fixes</dt>
					<dd>
						<ul>
							<li><code>contrast.rootCanvasFallback</code> is accepted in a window that computes no style, such as a closed one.</li>
							<li><code>engine.incomplete.timeBudgetMs</code> is the scan's whole budget when the rules run out of time after the page's style sheets were fetched.</li>
							<li>The HTML report's closed “How to check” toggle is 24 px tall, and the procedures page doesn't scroll sideways at 320 px.</li>
						</ul>
					</dd>
				</dl>
				<p>
					The full list, with every rule whose severity moved, is in core's{" "}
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
					<dt>From 1.19</dt>
					<dd>
						1.20 splits two codes of <code>aria-prohibited-children</code>: a radiogroup's child
						that is not a radio is <code>ARIA_PROHIBITED_CHILD_RADIOGROUP</code>. A baseline written
						by 1.19 keeps matching those findings under 1.20.x. 1.21 drops the move, so rewrite or
						regenerate it under 1.20 before going further.
					</dd>
					<dt>From 1.20</dt>
					<dd>
						1.21 moves one code, on <code>contrast-enhanced</code>: see <a href="/conformance/baseline/#moves-by-release">Moves by release</a>. A baseline written by 1.20 still matches it under 1.21.x. Pages that had more than 50 contrast findings report the extra ones as new.
					</dd>
					<dt>From 1.21</dt>
					<dd>
						1.22 splits one code of <code>link-in-text-block</code>, for a link in the color of its text: see <a href="/conformance/baseline/#moves-by-release">Moves by release</a>. That link is no longer a failure, so its entry goes stale and can be removed.
					</dd>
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
