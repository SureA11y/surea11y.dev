import React from "react";
import { CodeBlock } from "./design-system/core/CodeBlock.jsx";

export function HtmlReportContent() {
	return (
		<>
			<p>
				A self-contained HTML report you can open in a browser after a scan: no server, no external
				assets, no network requests. It's built for QA and manual testers who want to browse a
				scan's results rather than read raw JSON or a terminal summary.
			</p>
			<p>
				<a href="/sample-report.html">Open a sample report</a> to see one. It's a small checkout
				page scanned with the listener and live-region hooks, with a finding in every group and what
				the scan leaves to a person.
			</p>
			<CodeBlock lines={[{ text: "surea11y scan ./dist/index.html --html report.html", command: true }]} />
			<p>
				Open <code>report.html</code> directly from disk. <code>--html</code> works alongside any
				other output mode. It doesn't replace <code>--json</code> or the default summary: it writes
				an additional file to the path you give.
			</p>

			<h2>What it shows</h2>
			<ul>
				<li id="incomplete-scan">
					<strong>Incomplete scan</strong>: shown only when the scan's time budget ran out before
					every rule it selected had run (<code>engine.incomplete</code>, core 1.18.0 and later; see{" "}
					<a href="/configuration/engine-options/#a-time-budget-timebudgetms">A time budget</a>).
					<ul>
						<li>
							A note before everything else names the budget and the rules (and profiles) that did
							not run. It says nothing in the report passes them.
						</li>
						<li>
							The meta bar counts them (“rules not run”). It also counts the style sheets a browser
							scan left unread when the budget ran out while it fetched them.
						</li>
					</ul>
				</li>
				<li>
					<strong>A capped scan</strong> (<a href="/configuration/engine-options/#a-cap-on-occurrences-outputmaxoccurrencesperrule"><code>engineOptions.output.maxOccurrencesPerRule</code></a>,
					core 1.18.0 and later): the meta bar's total counts the occurrences left out, and a chip
					says how many are not listed. A rule's first card counts them too and says “+N more not
					listed”.
				</li>
				<li>
					<strong>Hero</strong>: one plain-language headline ("N of M applicable checks passed")
					and a stacked bar broken down by outcome (<code>fail</code>/<code>cantTell</code>/
					<code>pass</code>/<code>notApplicable</code>). Its legend gives an icon, a label and a
					count for each, so status is never color-only.
					<p>
						When no rule failed and some applied, a note under the headline says that is not a
						claim the page conforms. It names what a person still checks:
					</p>
					<ul>
						<li>the findings that need review;</li>
						<li>keyboard use;</li>
						<li>how a screen reader reads the page;</li>
						<li>the content itself.</li>
					</ul>
				</li>
				<li>
					<strong>Worth reviewing</strong>: one card per rule with <code>fail</code> or{" "}
					<code>cantTell</code> occurrences, not one per occurrence. A rule with many identical
					occurrences is one thing worth attention, not many. Each card shows:
					<ul>
						<li>the rule's severity and WCAG SC chip(s);</li>
						<li>
							where the rule grades its findings, the representative finding's own severity and
							why it has it (its{" "}
							<a href="/results-reports/output-schema/#severity-per-finding"><code>severityBasis</code></a>);
						</li>
						<li>
							in a scan of several profiles, what each profile makes of it, its{" "}
							<code>verdicts</code> (“wai-aria-1.2: Fail” beside “wcag22-aa: Needs review”);
						</li>
						<li>a representative occurrence;</li>
						<li>the total occurrence count.</li>
					</ul>
					<p>
						Failing rules come first. The findings that need review follow in three groups, as{" "}
						<code>reviewGroupOf(check, occurrence)</code> from <code>@surea11y/core</code> files
						them, so a tool that sorts a review queue sorts it the same way:
					</p>
					<dl>
						<dt>“Likely fails: confirm”</dt>
						<dd>The evidence points to a failure.</dd>
						<dt>“Likely passes: confirm”</dt>
						<dd>The evidence points to a pass.</dd>
						<dt>“Needs a person”</dt>
						<dd>Only a person can judge.</dd>
					</dl>
					<p>
						Each card in the first two groups says why it leans that way (the occurrence's{" "}
						<a href="/results-reports/output-schema/#leans"><code>lean</code></a>). A rule whose
						findings lean different ways has a card in each group.
					</p>
					<p>
						Each of these cards has a “How to check” section, collapsed by default. It gives the
						steps to answer the question, and what passes and what fails (the occurrence's{" "}
						<a href="/results-reports/output-schema/#how-to-check"><code>howToCheck</code></a>).
					</p>
					<p>
						Routine image and contrast checks share up to six cards, one per task, in place of their rules' cards (core 1.22 and later). Each lists what to look at, up to 100 lines: an image with its description, or a text with what is behind it. A line above the cards says how many questions there are and how many elements they cover. See <a href="/results-reports/output-schema/#checks-as-tasks">Checks as tasks</a>.
					</p>
					<p>
						Within each group, the most severe come first (critical to minor). At the same
						severity, the one with more occurrences comes first. The list is capped at the 24
						highest-priority rules, with an overflow note past that.
					</p>
					<p>
						A rule that did not complete (it threw) gets a card too, saying so with its error,
						since the page was not checked against it.
					</p>
					<p>
						A rule with an <code>http(s)</code> help link (<code>meta.helpUrl</code>, a custom
						rule's included) gets a "How to fix &lt;rule&gt;" link on its card. A rule without one
						links the Understanding document of the WCAG criterion it checks ("Understanding 1.1.1
						Non-text Content").
					</p>
					<p>
						That link names the criterion in the report's language (“1.1.1 Nicht-Text-Inhalt
						verstehen”) where core's procedures dictionaries translate its title. An earlier
						version's own title (WCAG 2.1's “Parsing”), or any title in the browser's{" "}
						<code>surea11y.report.js</code>, stays English, marked <code>lang="en"</code> in a
						report in another language.
					</p>
				</li>
				<li>
					<strong>Frames</strong>: only for a cross-frame result (<code>runa11yCoreAcrossFrames</code>,
					or a binding's <code>.frames(true)</code>). The cards above are the page's own, and the rest
					of the report describes the page itself.
					<ul>
						<li>
							This section has one heading per frame, named by its path: the selectors of the frame
							elements leading to it.
						</li>
						<li>Under it are the frame's title and URL and its cards.</li>
						<li>A frame that did not answer shows "Not scanned" and why.</li>
					</ul>
				</li>
				<li>
					<strong>Closest to the limit</strong>: shown when the scan has margins (
					<a href="/results-reports/output-schema/#margin"><code>margin</code> on a check result</a>).
					One row per rule whose closest passing element came close to its threshold: within the
					rule's band, such as 10% of a contrast ratio, as the note above the table says.
					<ul>
						<li>Each row gives its closest passing value, the limit, the room left and the element.</li>
						<li>Pixels are rounded to whole ones, with "less than 1 px" under one; ratios show two decimals.</li>
					</ul>
					<p>
						A rule that passed with little room is one a small change can turn into a failure.
					</p>
				</li>
				<li>
					<strong>WCAG rollup</strong>: grouped by conformance level (A / AA / AAA), sourced
					directly from the engine's own <code>rulesResults[]</code> composite rollups (see{" "}
					<a href="/conformance/wcag-mapping/">WCAG mapping</a>). One row per Success Criterion,
					with:
					<ul>
						<li>
							the requirements of each other standard in the result's <code>standards</code> that
							its rules map to, such as the EN 301 549 clause that restates it, where there is one
							and the scan asked for EN 301 549 clauses;
						</li>
						<li>its outcome;</li>
						<li>a pass/fail/needs-review/n/a breakdown;</li>
						<li>which atomic rules contributed, a custom rule mapped to the criterion included.</li>
					</ul>
					<p>
						The breakdown has a “Partly checked” line in two cases (see{" "}
						<a href="/results-reports/output-schema/#partly-checked">A partly checked
						criterion</a>):
					</p>
					<ul>
						<li>
							the criterion's rules check only part of what it asks, so a person checks the rest:
							“Partly checked: its checks cover only part of this criterion, so a person checks the
							rest”;
						</li>
						<li>
							the scan selected only some of its rules: “Partly checked: 1 of 2 checks was not
							selected for this scan”.
						</li>
					</ul>
					<p>
						This is real engine data, not an invented grouping: the same rollup you'd get from the
						raw JSON's <code>rulesResults</code>.
					</p>
				</li>
				<li>
					<strong>A standard's own rollup</strong>: only when the scan ran the rules of a standard
					that has rollups of its own (its profile, or <code>engineOptions.optInRules</code>). There
					is one table per standard, and per version of it when a scan of several profiles judged
					the page by two (EN 301 549 V3.2.1 with V4.1.1, each named by its version). Each row is
					one rollup, with:
					<ul>
						<li>the standard's wording;</li>
						<li>the requirements of the rules that decided the outcome;</li>
						<li>the breakdown;</li>
						<li>the contributing rules.</li>
					</ul>
					<p>
						This covers a <a href="/configuration/packs/">pack</a>'s standard and a pack's
						checklist, whose items are its rollups.
					</p>
					<p>
						Each such standard is one listed in the result's <code>standards</code>, so a stored
						result renders the same wherever it is rendered. When that list is missing or damaged,
						the report says so above the WCAG rollup.
					</p>
				</li>
				<li id="whats-left-for-a-person">
					<strong>What's left for a person</strong> (core 1.15.0 and later): what the scan can't
					decide in the requirements its rules evaluate. It lists every requirement of the standard
					scanned with a check no rule decides in full. Beside each is its outcome in the scan:
					“Scan: Fail”, “Scan: Pass”, or “No rule tests it”. Under it, collapsed by default, are
					those checks, each with:
					<ul>
						<li>what it assesses;</li>
						<li>how much of it rules decide;</li>
						<li>the tools it needs;</li>
						<li>the steps;</li>
						<li>
							what passes and what fails (core's{" "}
							<a href="/conformance/procedures/">Test procedures</a>).
						</li>
					</ul>
					<p>
						A sentence above says how many checks and requirements there are. It also says a
						requirement whose rules all pass is met only once its checks pass too.
					</p>
					<p>
						The standard is WCAG, at the version the scan targeted and the levels it reported. Where
						the scan ran a pack's profile and the pack, passed in <code>options.packs</code>, gives
						procedures, it is that pack's standard, under its own numbers. A scan of several
						profiles has a part for each standard and version.
					</p>
					<p>
						A note below says how to make a worksheet of them, to record a result for each:{" "}
						<code>renderProcedures</code>, or the CLI's <code>--manual-checks</code>. The section
						is written in Node; the browser report (<code>surea11y.report.js</code>) has none.
					</p>
				</li>
				<li>
					<strong>Full technical data</strong> (collapsed by default): a scorecard (tiles per
					outcome) and a searchable, paginated table of every individual occurrence across the
					whole scan, filterable by outcome. A finding that needs review and has a lean shows it
					under its summary (“Likely fails: …”), and the search finds it. When the table shows no
					occurrence, it holds one row saying so: the scan recorded none, or the filters hide them
					all.
				</li>
			</ul>

			<h3>Elements in shadow trees</h3>
			<p>
				An element inside a shadow tree is located by the shadow hosts' selectors, then its own,
				joined with <code>{" >>> "}</code>: <code>{"html > body > main > x-card >>> button"}</code>.
				The cards, the margins table and the occurrence table all show it that way, as do{" "}
				<a href="/results-reports/sarif-report/#field-mapping">SARIF</a> and{" "}
				<a href="/results-reports/junit-report/#outcomes">JUnit</a>.
			</p>

			<h3>Color and reflow</h3>
			<p>
				The report follows the reader's color scheme, and its own text meets WCAG 1.4.3 in both.
				Every status color is at least 4.5:1 on its chip and tile, and the engine's own contrast
				rules pass on the rendered report in light and dark mode.
			</p>
			<p>
				The report reflows at 320 CSS px (WCAG 1.4.10): the page never scrolls sideways. A table
				wider than the window scrolls in a box of its own. That box is a region named by the
				table's heading and takes keyboard focus, so it can be scrolled with the arrow keys.
			</p>

			<h3>The meta bar</h3>
			<p>The meta bar under the header carries:</p>
			<ul>
				<li>the rule count and the occurrence count;</li>
				<li>the engine tag and the schema version;</li>
				<li>
					the packs the scan ran with, when it ran any (<code>engine.packs</code>), each by its
					name and version, such as <code>@surea11y/pack-en301549 1.5.0</code>;
				</li>
				<li>the WCAG version the scan targeted;</li>
				<li>
					the <code>engineOptions.profile</code> it used, when there was one: every profile of a
					scan of several, joined with <code>+</code>, and those that did not run;
				</li>
				<li>
					beside the profile, the law it is assessed under, when a pack's profile names one (core
					1.16.0 and later);
				</li>
				<li>the opt-in rule tags <code>engineOptions.optInRules</code> added, when it added any;</li>
				<li>the conditions the page was rendered under;</li>
				<li>the locale the scan resolved to.</li>
			</ul>
			<p>
				The conditions are the viewport (with the device pixel ratio when it isn't 1), the color
				scheme, and the web fonts when they were still loading. A scan with no layout, in jsdom,
				says so instead. A layout-dependent finding can come and go with the viewport width, so the
				chip says which width the report describes.
			</p>

			<h3>Language</h3>
			<p>
				Locale fallback is per-string and invisible in the text itself. So{" "}
				<strong>a report requested in a language the engine does not carry reads as an ordinary
				English one</strong>. The chip names the requested locale alongside the resolved one when
				the two differ. See <a href="/configuration/locales/">Locales</a>.
			</p>
			<p>
				The whole page is written in the locale the scan resolved to: headings, table columns,
				outcome and severity names, the headline, the pager, and the date format.{" "}
				<code>&lt;html lang&gt;</code> names that locale. The outcome codes in the occurrence
				filters (<code>fail</code>, <code>cantTell</code>, …) stay as they are, because they are the
				values a reader searches for in the JSON result.
			</p>
			<p>
				One case keeps English labels: a scan in a language the engine does not ship, run with a
				caller-supplied <code>engineOptions.messages</code> dictionary. That dictionary is not part
				of the result, so the report cannot read labels from it. Its findings are then marked with
				their own language (<code>lang="nl"</code>, for instance), so a screen reader still reads
				them with the right voice.
			</p>

			<h3>Compact results</h3>
			<p>
				A compact result (<code>engineOptions.output.detail: 'findings'</code>, see{" "}
				<a href="/results-reports/output-schema/#top-level-result">Output schema</a>) is read as
				the full result it stands for, so it is reported the same.
			</p>

			<h2>Library usage</h2>
			<CodeBlock
				lang="js"
				lines={[
					"const { renderHtmlReport } = require('@surea11y/core/report');",
					"const { runDomRulesInPage } = require('@surea11y/core');",
					"",
					"const result = runDomRulesInPage(url, null, {}, null);",
					"const html = renderHtmlReport(result, { title: 'My scan report' });",
					"",
					"require('fs').writeFileSync('report.html', html);",
				]}
			/>
			<p>
				<code>renderHtmlReport(result, options)</code> returns a string and{" "}
				<strong>never touches the filesystem itself</strong>. The CLI's <code>--html</code> flag
				does the writing.
			</p>
			<p>
				The page is dated by the result's <code>timestamp</code> (set it with{" "}
				<code>engineOptions.timestamp</code>), shown in UTC, so the same result always renders the
				same page. A result without one is dated by the time of rendering.
			</p>
			<dl>
				<dt><code>options.title</code></dt>
				<dd>
					Optional. Defaults to the report language's own title, <code>"surea11y scan report"</code>{" "}
					in English.
				</dd>
				<dt><code>options.packs</code></dt>
				<dd>
					The list of packs the scan ran (<code>engineOptions.packs</code>), when it ran any. With
					the packs, “What's left for a person” also follows a pack's standard where the scan ran
					its profile.
				</dd>
				<dd>
					In Node, the report adds the “How to check” steps to undecided findings that come without
					them. It always adds a core rule's steps, and a variant's base rule's. It adds a pack
					rule's own steps (its <code>meta.review</code>, in English, or as its pack's dictionaries
					translate them) only when given the packs. See{" "}
					<a href="/configuration/packs/#review-steps">How a person checks a <code>cantTell</code></a>.
				</dd>
				<dd>
					In the browser (<code>surea11y.report.js</code>), the report shows the steps the result
					already carries.
				</dd>
				<dt><code>options.manualChecks</code></dt>
				<dd><code>options.manualChecks: false</code> leaves “What's left for a person” out.</dd>
			</dl>

			<h3>How the options are read</h3>
			<p>In core 1.18.0 and later:</p>
			<ul>
				<li>
					<code>manualChecks</code> given as a command line or an environment variable spells it
					(<code>'false'</code>, <code>'0'</code>, <code>0</code>, <code>'true'</code>,{" "}
					<code>'1'</code>, <code>1</code>) is read as that, with a warning.
				</li>
				<li>A number <code>title</code> is written as text, with a warning.</li>
				<li>
					A value that can't be read (a <code>BigInt</code>, an object) throws a{" "}
					<code>TypeError</code>.
				</li>
				<li>
					Under <code>options.strictOptions: true</code>, a <code>manualChecks</code> other than{" "}
					<code>true</code> or <code>false</code>, or a <code>title</code> other than a string,
					throws a <code>TypeError</code> too.
				</li>
				<li><code>null</code> options are no options.</li>
				<li>
					A key the report doesn't read that looks like a misspelling of one it does (
					<code>titel</code>) is ignored with a <code>console.warn</code> naming the option meant.
					A scan warns the same way about <code>engineOptions</code>; see{" "}
					<a href="/configuration/engine-options/#catching-mistakes-in-the-options-strictoptions">Catching
					mistakes in the options</a>.
				</li>
			</ul>

			<h2>Scope</h2>
			<p>
				<strong>This is a single-scan report: one point-in-time snapshot, not a dashboard tracking
				results across many scans over time.</strong>
			</p>
			<p>
				Tracking results across many runs is a separate, larger concern and isn't part of this
				tool. Keep the JSON from each scan and diff it yourself, or feed SARIF to a dashboard that
				already does history. See <a href="/results-reports/sarif-report/">SARIF report</a>.
			</p>
		</>
	);
}
