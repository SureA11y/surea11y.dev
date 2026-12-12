import React from "react";
import { CodeBlock } from "./design-system/core/CodeBlock.jsx";
import { DataTable } from "./design-system/data/DataTable.jsx";

const core = "https://github.com/SureA11y/core/blob/main";

const sarifLevelRows = [
	{ id: "fail", outcome: <code>fail</code>, level: <code>error</code>, meaning: "Deterministic violation: the case that gates CI." },
	{ id: "cantTell", outcome: <code>cantTell</code>, level: <code>warning</code>, meaning: "Needs human review. Shown, but it shouldn't block a build on its own." },
	{ id: "leanFail", outcome: <><code>cantTell</code> leaning <code>fail</code>, with <code>leanFailAs: 'error'</code></>, level: <code>error</code>, meaning: <>Undecided, but the page's evidence points to a failure (a <a href="/results-reports/output-schema/#leans"><code>lean</code></a>). A gate on errors counts it.</> },
];

const sarifFieldRows = [
	{ id: "ruleId", field: <code>results[].ruleId</code>, source: <code>checksResults[i].ruleId</code> },
	{ id: "message", field: <code>results[].message.text</code>, source: <><code>occurrence.summary</code> + <code>occurrence.hint</code>. An occurrence with no summary (a custom rule's, say) uses the rule's title, or its id: GitHub rejects a result with empty text. An undecided finding's steps follow after a blank line: <code>How to check:</code>, the numbered steps, then <code>Passes when:</code> and <code>Fails when:</code>. So an alert says how to answer it.</> },
	{ id: "howToCheck", field: <code>results[].properties.howToCheck</code>, source: <>An undecided finding's steps, <code>{"{ steps, passWhen, failWhen }"}</code>, as <a href="/results-reports/output-schema/#how-to-check"><code>occurrence.howToCheck</code></a> gives them. In Node, a result that comes without them, as a binding's does, gains them. The <code>packs</code> option (the packs the scan ran) adds a pack rule's own. Like the lean, not part of the finding's identity.</> },
	{ id: "uri", field: <code>results[].locations[].physicalLocation.artifactLocation.uri</code>, source: <>The scanned target. See <a href="#sarif-locations">Locations</a> below.</> },
	{ id: "fqn", field: <code>results[].locations[].logicalLocations[].fullyQualifiedName</code>, source: <>The element's location, with <code>kind: "element"</code>, when <code>occurrence.selector</code> is a string that isn't empty. Outside a shadow tree it is the selector. Inside a shadow tree it is the shadow hosts' selectors, then the element's own, joined with <code>{" >>> "}</code>: <code>{"html > body > main > x-card >>> button"}</code>. JUnit's <code>selector:</code> line and the HTML report show the same text.</> },
	{
		id: "fingerprint",
		field: <code>results[].partialFingerprints["surea11y/violation/v2"]</code>,
		source: (
			<>
				The SHA-256 digest, 64 hex digits, of the <code>ruleId + reasonCode + html</code> identity
				key that <a href="/conformance/baseline/">Baseline / allowlist</a> uses
				(<code>computeBaselineKey</code>). A finding without markup, as with{" "}
				<code>output.includeHtml: false</code>, uses <code>selector</code> in place of{" "}
				<code>html</code>. The fingerprint is based on content, not position: the same finding gets
				the same digest in every report. See{" "}
				<a href="#fingerprint-changes">When a fingerprint changes</a>.
			</>
		),
	},
	{
		id: "lineHash",
		field: <code>results[].partialFingerprints.primaryLocationLineHash</code>,
		source: (
			<>
				The digest's first 16 hex digits and a count, <code>&lt;16 hex digits&gt;:&lt;n&gt;</code>{" "}
				(unchanged from before <code>v2</code>). <code>n</code> counts a finding repeated on the
				page (the same broken component twice). GitHub Code Scanning matches alerts between
				uploads on this field alone. A DOM finding has no line for GitHub's upload action to hash.
				Without this field, alerts were matched by position, and fixing one finding could close
				another's alert.
			</>
		),
	},
	{ id: "props", field: <><code>results[].properties.severity</code> / <code>.severityBasis</code> / <code>.confidence</code> / <code>.reasonCode</code> / <code>.html</code></>, source: <>The finding's own <code>severity</code> where its rule grades its findings, or else its rule's, with its <code>severityBasis</code> (<code>key</code> and <code>why</code>) when it has one. Then the rule's <code>confidence</code>, plus the <code>reasonCode</code> and <code>html</code> snippet the fingerprint above is keyed on. Informational, not part of SARIF's own schema.</> },
	{ id: "tags", field: <code>tool.driver.rules[].properties.tags</code>, source: <><code>accessibility</code>, <code>automatic</code> or <code>manual</code>, a <code>wcag-&lt;SC&gt;</code> tag per criterion, an <code>en301549-&lt;clause&gt;</code> tag per clause, then the rule's own <code>meta.tags</code>. See <a href="#rule-tags">Rule tags</a>.</> },
	{ id: "helpUri", field: <code>tool.driver.rules[].helpUri</code>, source: <><code>meta.helpUrl</code>, the rule's help link, when it is an absolute <code>http(s)</code> URL. Otherwise, the Understanding document of the first WCAG criterion the rule maps to. Absent for a rule with neither. No built-in rule is one: a built-in rule mapped to no criterion links its section of the rule catalog.</> },
	{ id: "toolVersion", field: <code>tool.driver.version</code>, source: <>The <code>toolVersion</code> option, if given (a tool wrapping the engine passes its own). Otherwise <code>engine.version</code>, the engine release that produced the result. <code>"0.0.0"</code> only for a result without one (from a release before 1.10.0), or whose <code>engine.version</code> is not a string.</> },
	{ id: "category", field: <code>runs[0].automationDetails.id</code>, source: <>The <code>category</code> option, with a trailing <code>/</code> added if it has none: GitHub reads everything up to the last slash as the category. Absent when no category is given. See <a href="#scanning-at-several-viewport-widths">Scanning at several viewport widths</a>.</> },
	{ id: "extensions", field: <code>tool.extensions</code>, source: <>Present only when the scan ran with packs (<code>engine.packs</code>). Each pack is a tool component, <code>{"{ name, version }"}</code> (<code>{'{ "name": "@surea11y/pack-en301549", "version": "1.5.0" }'}</code>), sorted by name, from every frame of a cross-frame result. A dashboard then knows which pack and release judged the rules a pack added. Core 1.18.0 and later.</> },
	{ id: "runProps", field: <code>runs[0].properties</code>, source: <>The run's conformance target, opt-in rules, packs and rendering conditions, from the result's <code>engine</code>. See <a href="#run-properties">Run properties</a>.</> },
];

const sarifOptionRows = [
	{ id: "toolVersion", option: <code>toolVersion</code>, def: <code>engine.version</code>, effect: <><code>tool.driver.version</code>, for a tool wrapping the engine.</> },
	{ id: "informationUri", option: <code>informationUri</code>, def: <code>'https://github.com/SureA11y/core'</code>, effect: <><code>tool.driver.informationUri</code>, the tool's home page.</> },
	{ id: "baselineEntries", option: <code>baselineEntries</code>, def: "none", effect: <>The baseline file as saved (<code>JSON.parse</code> of it) or its <code>entries</code> list; see <a href="/conformance/baseline/#file-format">File format</a>. Fail occurrences recorded there are left out, as with <code>--baseline</code> (see below). An entry written by the minor release before, under a reason code that has changed since, still matches the finding under its new code. See <a href="/conformance/baseline/#upgrading">Upgrading</a>.</> },
	{ id: "allowProfilesNotRun", option: <code>allowProfilesNotRun</code>, def: <code>false</code>, effect: <>A scan of <a href="/configuration/engine-options/#several-profiles">several profiles</a> that ran fewer than it asked for (<code>engine.profilesNotRun</code>) checked less than it was asked to. Each profile not run is an <code>error</code> notification, and the invocation is not <code>executionSuccessful</code>. <code>true</code> makes them warnings. Read as <code>leanFailWcagOnly</code> is. Core 1.15.0 and later.</> },
	{ id: "category", option: <code>category</code>, def: "none", effect: <><code>runs[0].automationDetails.id</code>. See <a href="#scanning-at-several-viewport-widths">Scanning at several viewport widths</a>.</> },
	{ id: "leanFailAs", option: <code>leanFailAs</code>, def: <code>'warning'</code>, effect: <><code>'error'</code> reports a <code>cantTell</code> finding whose lean points to fail at <code>error</code>, so a build gated on errors fails on likely failures too. The value is read in any letter case; another value throws a <code>TypeError</code>. Best-practice rules count too. Such a rule, mapped to no WCAG criterion, never fails, and the facts it states lean fail without condition, so a skipped heading level (<code>heading-order</code>) is an <code>error</code>. A finding of a rule whose every criterion is outside the scan's target stays a <code>note</code>. A finding that leans fail and has an entry marked <code>lean: 'fail'</code> in <code>baselineEntries</code> stays a <code>warning</code>.</> },
	{ id: "leanFailWcagOnly", option: <code>leanFailWcagOnly</code>, def: <code>false</code>, effect: <>With <code>leanFailAs: 'error'</code>, <code>true</code> raises only the findings of rules mapped to a WCAG criterion in the scan's target. The best-practice rules' leans stay at <code>warning</code>. Given as a command line or an environment variable spells it (<code>'true'</code>, <code>'false'</code>, <code>'1'</code>, <code>'0'</code>, <code>1</code>, <code>0</code>), it is read as that, with a warning. Another string or number is ignored with a warning. A value that can't be read (a <code>BigInt</code>, an object) throws a <code>TypeError</code>, as does anything but <code>true</code> or <code>false</code> under <code>strictOptions</code>. <code>leaningFailures(result, {"{ wcagOnly }"})</code>, from <code>@surea11y/core</code>, lists the findings these two options raise, before the baseline.</> },
	{ id: "strictOptions", option: <code>strictOptions</code>, def: <code>false</code>, effect: <><code>true</code> (or <code>'true'</code>, <code>'1'</code>, <code>1</code>) makes a switch given as anything but <code>true</code> or <code>false</code> throw a <code>TypeError</code>, as <a href="/configuration/engine-options/#catching-mistakes-in-the-options-strictoptions"><code>engineOptions.strictOptions</code></a> does for a scan. Core 1.18.0 and later.</> },
	{ id: "packs", option: <code>packs</code>, def: "none", effect: <>The packs the scan ran (<code>engineOptions.packs</code>). In Node, a pack rule's undecided findings carry the steps of its own <code>meta.review</code> (<code>properties.howToCheck</code>).</> },
];

export function SarifReportContent() {
	return (
		<>
			<p>
				<code>--sarif &lt;path&gt;</code> writes a{" "}
				<a href="https://docs.oasis-open.org/sarif/sarif/v2.1.0/sarif-v2.1.0.html">SARIF 2.1.0</a>{" "}
				log. It's the standard format that GitHub Code Scanning and other SARIF dashboards read.
				Write it instead of <code>--json</code>'s raw engine result, or alongside it.
			</p>
			<CodeBlock lines={[{ text: "surea11y scan ./dist/index.html --sarif results.sarif", command: true }]} />
			<p>
				For a ready-to-paste GitHub Actions workflow that runs a scan and uploads{" "}
				<code>results.sarif</code> to the "Security" tab, see{" "}
				<a href="/configuration/ci-integration/">CI integration</a>.
			</p>

			<h2>Why a separate format from <code>--json</code></h2>
			<p>
				<code>--json</code>'s raw result is this engine's own contract, versioned and stable per{" "}
				<a href={`${core}/docs/API_STABILITY.md`}><code>API_STABILITY.md</code></a> (on GitHub). See{" "}
				<a href="/results-reports/output-schema/">Output schema</a>. SARIF is a different contract,
				defined outside this project and built for code-scanning dashboards.
			</p>
			<p>
				A <code>checksResults[]</code> entry and a SARIF <code>result</code> don't map 1:1. So{" "}
				<strong>this is a real conversion, not a re-serialization</strong>.
			</p>

			<h2>What becomes a SARIF result</h2>
			<p>
				<strong>Only <code>fail</code> and <code>cantTell</code> occurrences produce SARIF results</strong>,
				the same "violations only" framing as the{" "}
				<a href="/results-reports/html-report/">HTML report</a>.{" "}
				<strong>So a log with no results says nothing failed or needs review among the checks
				that ran.</strong> It doesn't say what was checked, and it is not a conformance claim. Keep
				the JSON result for that.
			</p>

			<h3>Notifications</h3>
			<p>
				A consumer treats every result as an alert. So what judged nothing never becomes a result,
				but it isn't dropped either. It is a notification in{" "}
				<code>runs[0].invocations[0].toolExecutionNotifications</code>.{" "}
				<strong>That keeps a SARIF-only pipeline from reading silence as a clean bill of
				health.</strong>
			</p>
			<p>
				A <code>notApplicable</code> check is not always empty. A pack's or custom rule may attach
				one occurrence explaining why it had nothing to judge. Core's rules attach none (since
				1.16.0). "This was not evaluated" is not an alert, so it becomes a <code>note</code>-level
				notification, naming the rule it came from in <code>associatedRule.id</code>:
			</p>
			<CodeBlock
				lang="json"
				lines={[
					'"invocations": [',
					"  {",
					'    "executionSuccessful": true,',
					'    "toolExecutionNotifications": [',
					"      {",
					'        "level": "note",',
					'        "message": { "text": "No form on this page could be checked: each is inside a closed shadow root." },',
					'        "associatedRule": { "id": "acme-form-review" }',
					"      }",
					"    ]",
					"  }",
					"]",
				]}
			/>
			<p>
				Core's contrast rules need no notice for this: text whose contrast could not be computed
				is a <code>contrast-computable</code> result.
			</p>
			<p>
				The block is emitted only when there is something to say. A run with nothing to report has
				no <code>invocations</code> key at all, and a rule that passed writes no notification.
			</p>
			<p>
				A rule that did not complete judged nothing either: it threw, so it is <code>cantTell</code>{" "}
				with no occurrences and an <code>error</code>. It is no result. It is an{" "}
				<code>error</code>-level notification in the same list,{" "}
				<code>"The rule &lt;id&gt; did not complete: &lt;error&gt;"</code>, naming the rule in{" "}
				<code>associatedRule.id</code>. So the gap in coverage doesn't read as a pass.
			</p>
			<p id="capped-occurrences">
				A rule some of whose occurrences{" "}
				<a href="/configuration/engine-options/#a-cap-on-occurrences-outputmaxoccurrencesperrule"><code>engineOptions.output.maxOccurrencesPerRule</code></a>{" "}
				left out of the result gets a <code>note</code>-level notification:{" "}
				<code>"+&lt;n&gt; more occurrences of the rule &lt;id&gt; not listed: output.maxOccurrencesPerRule kept &lt;k&gt;"</code>.
				Core 1.18.0 and later.
			</p>
			<p>
				A failure left out can't be matched against <code>baselineEntries</code>. So when the
				baseline knew every failure kept, the rule gets one <code>error</code> result for those
				left out: reason code <code>OCCURRENCES_OMITTED</code>, located at the page. A capped scan
				never reads as clean.
			</p>
			<p id="rules-not-run">
				A rule the scan's time budget left unstarted (<code>notRun</code>, see{" "}
				<a href="/configuration/engine-options/#a-time-budget-timebudgetms">A time budget</a>)
				checked nothing either. It is an <code>error</code>-level notification,{" "}
				<code>"The rule &lt;id&gt; was not run: the scan reached its time budget of &lt;n&gt; ms first, so it checked nothing"</code>,
				naming the rule in <code>associatedRule.id</code>. The invocation is not{" "}
				<code>executionSuccessful</code>. Core 1.18.0 and later.
			</p>
			<p>
				In a scan of several profiles, a profile the budget left unstarted
				(<code>engine.profilesNotRun</code>, reason <code>timeBudget</code>) is an{" "}
				<code>error</code> too, whatever <code>allowProfilesNotRun</code> says.
			</p>

			<h3>Levels</h3>
			<DataTable
				label="Engine outcomes as SARIF levels"
				rowKey="id"
				columns={[
					{ key: "outcome", label: "Engine outcome", width: "22%" },
					{ key: "level", label: "SARIF level", width: "18%" },
					{ key: "meaning", label: "Meaning", wrap: true },
				]}
				rows={sarifLevelRows}
			/>
			<p>
				An undecided finding with a lean carries it in <code>properties.lean</code>, whichever
				level it is reported at:{" "}
				<code>{'{ "toward": "fail", "why": "The heading skips a level after the one before it." }'}</code>.
				Where the lean has them, it also carries:
			</p>
			<dl>
				<dt><code>caution</code></dt>
				<dd>What could make the lean wrong (<code>"A layout table can also hold numbers."</code>).</dd>
				<dt><code>measured</code></dt>
				<dd>
					How often the lean has been right
					(<code>{'{ "agreed": 47, "cases": 50, "corpus": "…", "coreVersion": "…" }'}</code>), once
					it has been counted on five cases. None has been yet.
				</dd>
			</dl>
			<p>
				So an alert shows what the <a href="/results-reports/html-report/">HTML report</a> shows
				beside the lean. The lean's <code>signals</code> and <code>i18n</code> keys stay in the scan
				result.
			</p>
			<p id="outside-the-target">
				A rule whose every WCAG criterion is outside the scan's target still ran. That's an AAA rule
				under <code>engineOptions.wcagLevel: 'AA'</code>, or <code>duplicate-id</code> under WCAG
				2.2: the criteria the scan left out of <code>rulesResults</code>, as for the{" "}
				<code>wcag-&lt;SC&gt;</code> tags. Its <code>fail</code> and <code>cantTell</code> findings
				are still results, at level <code>note</code>. They are seen without failing a build scoped
				to the target. Each says why in <code>properties.outsideTarget</code>:{" "}
				<code>{'{ "criteria": ["1.4.6"], "target": "WCAG 2.2 AA" }'}</code>.
			</p>
			<p>
				Every rule that ran is listed once in <code>runs[0].tool.driver.rules</code>, whether or
				not it produced a result. Its <code>defaultConfiguration.level</code> comes from the rule's{" "}
				<code>type</code>: <code>automatic</code> (fail-capable) → <code>error</code>,{" "}
				<code>manual</code> (never <code>fail</code>) → <code>warning</code>.
			</p>
			<p>
				In a stored result, a rule id that is not a string is written as its text. A check with no
				rule id names no rule and is left out, as JUnit and EARL leave it.
			</p>

			<h2 id="field-mapping">Field mapping</h2>
			<DataTable
				label="SARIF field mapping"
				rowKey="id"
				columns={[
					{ key: "field", label: "SARIF field", width: "36%", wrap: true },
					{ key: "source", label: "Source", wrap: true },
				]}
				rows={sarifFieldRows}
			/>
			<p>
				A compact result (<code>engineOptions.output.detail: 'findings'</code>, see{" "}
				<a href="/results-reports/output-schema/#top-level-result">Output schema</a>) is read as
				the full result it stands for, so it is reported the same. A result whose{" "}
				<code>standards</code> list is missing or damaged still tags every standard its rules name.
			</p>

			<h3 id="rule-tags">Rule tags</h3>
			<p>
				<code>tool.driver.rules[].properties.tags</code> holds, in this order:
			</p>
			<ul>
				<li><code>accessibility</code>;</li>
				<li><code>automatic</code> or <code>manual</code>;</li>
				<li>a <code>wcag-&lt;SC&gt;</code> tag per WCAG success criterion in <code>meta.normativeMappings</code> that the scan's WCAG level and version keep;</li>
				<li>an <code>en301549-&lt;clause&gt;</code> tag per EN 301 549 clause the result carries, e.g. <code>en301549-9.1.1.1</code> (only when the scan asked for them, see <a href="/configuration/engine-options/#other-standards-mappings">Other standards</a>);</li>
				<li>the rule's own <code>meta.tags</code>, a custom rule's included, without the engine's bookkeeping tags and the criterion tags the <code>wcag-&lt;SC&gt;</code> tags already give.</li>
			</ul>
			<p>
				A criterion the scan left out of <code>rulesResults</code> because of its level or version
				gets no tag. That's an AAA criterion under <code>engineOptions.wcagLevel: 'AA'</code>, or
				4.1.1 when <code>{"includeRuleIds: ['duplicate-id']"}</code> ran under WCAG 2.2.
			</p>
			<p>
				A criterion the scan reports keeps its tag, such as a rollup named by id above the level.
				So does every criterion of a result that records neither <code>engine.wcagLevel</code> nor{" "}
				<code>engine.wcagVersion</code>. Understanding-document entries get no tag.
			</p>
			<p>
				The rule stays, and its results too, as notes when every criterion it maps to is left out.
				See <a href="#outside-the-target">rules outside the target</a>.
			</p>
			<p>
				EN 301 549 clause numbers are the same in every version that has them, so the tag carries
				no version. A pack's standard or checklist is tagged the same way under its own key. A
				checklist item's id, <code>acme-images</code>, is its own tag.
			</p>

			<h3 id="run-properties">Run properties</h3>
			<p>
				<code>runs[0].properties</code> copies these from the result's <code>engine</code>. They
				record the conformance target the run used, so a dashboard can tell a WCAG 2.1 run from a
				2.2 one, and an AA run from one at every level. They are omitted for results from releases
				that predate those fields.
			</p>
			<dl>
				<dt><code>wcagVersion</code>, <code>wcagLevel</code></dt>
				<dd>The WCAG version and level. <code>wcagLevel</code> is there when the scan had a level: <code>engineOptions.wcagLevel</code>, or the one its selection gives.</dd>
				<dt><code>profile</code></dt>
				<dd>The profile; the first one, for a scan of several.</dd>
				<dt><code>profiles</code></dt>
				<dd>A scan of several profiles only: every profile it ran (<code>engine.profiles</code>).</dd>
				<dt><code>optInRules</code></dt>
				<dd>The opt-in rule tags the scan added beyond its target, when it added any.</dd>
				<dt><code>packs</code></dt>
				<dd>When the scan ran with packs: <code>engine.packs</code>, each as <code>name@version</code>.</dd>
				<dt><code>environment</code></dt>
				<dd>
					A copy of <code>engine.environment</code>, the conditions the page was rendered under:{" "}
					<code>layout</code>, <code>viewport</code>, <code>devicePixelRatio</code>,{" "}
					<code>colorScheme</code>, <code>forcedColors</code>, <code>fonts</code> and every other
					field it has, the hooks' included. See{" "}
					<a href="/results-reports/output-schema/#top-level-result">Output schema</a>.
				</dd>
			</dl>

			<h3 id="fingerprint-changes">When a fingerprint changes</h3>
			<p>
				<strong>A finding whose reason code changes gets another digest.</strong> Its Code Scanning
				alert closes once, and the finding comes back as new. See{" "}
				<a href="/conformance/baseline/">Baseline / allowlist</a>. Releases that changed fingerprints:
			</p>
			<ul>
				<li>
					Coming from core 1.8 or earlier, before <code>primaryLocationLineHash</code>: the first
					upload closes the existing alerts and opens them again as new ones, once. A dismissal
					made in GitHub has to be made again.
				</li>
				<li>
					Before 1.11, <code>surea11y/violation/v1</code> held the key itself. A tool that read{" "}
					<code>v1</code> sees each finding as new once.
				</li>
				<li>
					In 1.14, the findings of the seventeen rules that began giving a code, and those of the
					codes split by cause, got another digest.
				</li>
				<li>
					In 1.18, a finding without markup is keyed by its selector. Before, every such finding of
					a rule and reason code shared one digest.
				</li>
				<li>
					Also in 1.18, the digest changes once for a finding whose markup has a class name with a
					no-break space, or a start tag cut by the snippet limit.
				</li>
			</ul>

			<h2 id="sarif-locations">Locations</h2>
			<p>
				DOM-based scanning has no line or column to report. So{" "}
				<code>physicalLocation.artifactLocation.uri</code> is the scanned target itself, not a
				position in a source file:
			</p>
			<dl>
				<dt>Local file scans</dt>
				<dd>
					A file inside the current working directory is a path relative to it, forward-slashed,
					with each segment percent-encoded (<code>build%20out/index.html</code>). If it matches a
					real file in your repository, GitHub Code Scanning can show the finding as an inline
					annotation.
				</dd>
				<dd>
					A file outside the working directory is an absolute <code>file:</code> URL. It is not a
					relative path climbing out of the repository with <code>../</code>, which a consumer
					could not resolve.
				</dd>
				<dt>URL scans</dt>
				<dd>
					The scanned URL itself. GitHub Code Scanning still lists the finding, but can't attach an
					inline annotation to a URL that isn't a file in the repository. That's how SARIF and Code
					Scanning link findings to source, not a surea11y limitation.
				</dd>
				<dd>
					For inline annotations, scan the rendered HTML file (a build output artifact, say)
					rather than a live URL.
				</dd>
				<dd>
					The URL is written as a URL parser serializes it, so what a URI can't hold is
					percent-encoded (<code>https://example.test/a%20b</code>).
				</dd>
				<dt>Other targets</dt>
				<dd>
					A result whose <code>url</code> is not a URL, such as the path a page was scanned under
					(<code>runDomRulesInPage('dist/my page.html', …)</code>), is a relative path. It is
					forward-slashed, with each segment percent-encoded (<code>dist/my%20page.html</code>). A
					Windows path is an absolute <code>file:</code> URL.
				</dd>
				<dd>
					A result with no <code>url</code>, or one that is not a string, is located at{" "}
					<code>about:blank</code>.
				</dd>
			</dl>
			<p>
				The element's location is also carried as a{" "}
				<code>logicalLocations[].fullyQualifiedName</code>: its selector, prefixed with its shadow
				hosts' selectors and <code>{" >>> "}</code> when it is inside a shadow tree. A consumer that
				reads logical locations still learns which element, even without a usable physical
				location.
			</p>

			<h2 id="cross-frame-results">Cross-frame results</h2>
			<p>
				A result from <code>runa11yCoreAcrossFrames</code>, or from a binding's{" "}
				<code>.frames(true)</code> scan, is one run: every frame's findings are results in it. See{" "}
				<a href="/results-reports/output-schema/#cross-frame-result">Output schema</a>.
			</p>
			<p>
				A finding in a frame is located in that frame's document (<code>artifactLocation.uri</code>{" "}
				is the frame's URL). It carries the frame's path in <code>properties.frame</code>:
			</p>
			<CodeBlock
				lang="json"
				lines={[
					'"properties": {',
					'  "severity": "serious",',
					'  "confidence": "high",',
					'  "reasonCode": "DEFAULT",',
					'  "html": "<img src=\\"card.png\\">",',
					'  "frame": ["#checkout"]',
					"}",
				]}
			/>
			<p>
				The path is part of the finding's identity too (<code>partialFingerprints</code>). So the
				same defect in the page and in a frame, or in two frames, is two alerts.
			</p>
			<p>
				A frame that did not answer (no responder, or it timed out) is a <code>warning</code>-level
				notification, since nothing in it was checked:{" "}
				<code>"The frame #ads (https://ads.example/) was not scanned: &lt;error&gt;"</code>.
			</p>

			<h2 id="scanning-at-several-viewport-widths">Scanning at several viewport widths</h2>
			<p>
				A layout-dependent rule can fail at one viewport width and pass at another (see{" "}
				<a href="/help/known-limitations/">Known limitations</a>). So a page scanned at two widths is
				two analyses, not one. Give each its own category:
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"const { renderSarifReport } = require('@surea11y/core/sarif');",
					"",
					"for (const width of [390, 1280]) {",
					"  // ...scan the page at this width into `result`...",
					"  fs.writeFileSync(`a11y-${width}.sarif`, renderSarifReport(result, { category: `a11y-${width}` }));",
					"}",
				]}
			/>
			<p>
				Then upload each file separately. GitHub Code Scanning treats each category as its own
				analysis.
			</p>
			<p>
				Within one category, a later upload replaces the earlier one, and an alert missing from it
				is closed. Two widths uploaded under the same category would open and close a
				width-specific alert on every run. GitHub also rejects a single SARIF file holding two runs
				from the same tool and category.
			</p>
			<p>
				<code>github/codeql-action/upload-sarif</code> has a <code>category</code> input that does
				the same job when the file carries none.
			</p>
			<p>
				The finding's identity doesn't include the viewport, and doesn't need to. The same element
				with the same defect is the same finding at any width; the category keeps the analyses
				apart. <code>runs[0].properties.environment</code> records the viewport each run used.
			</p>

			<h2 id="options">Options</h2>
			<p>
				<code>renderSarifReport(result, options)</code> from <code>@surea11y/core/sarif</code>{" "}
				returns the log as JSON text. It takes:
			</p>
			<DataTable
				label="renderSarifReport options"
				rowKey="id"
				columns={[
					{ key: "option", label: "Option", width: "22%" },
					{ key: "def", label: "Default", width: "30%", wrap: true },
					{ key: "effect", label: "Effect", wrap: true },
				]}
				rows={sarifOptionRows}
			/>
			<p>
				<code>null</code> options are no options. A key the report doesn't read may look like a
				misspelling of one it does (<code>categroy</code>, or <code>baseline</code> for{" "}
				<code>baselineEntries</code>). It is ignored with a <code>console.warn</code> naming the
				option meant, as a scan warns about <code>engineOptions</code>.
			</p>

			<h2>Combining with <code>--baseline</code></h2>
			<p>
				A generic SARIF consumer has no "known, don't gate on this" concept of its own. The only
				faithful way to honor a baseline in SARIF output is to{" "}
				<strong>omit already-known <code>fail</code> occurrences entirely, rather than downgrade
				them to <code>warning</code></strong>:
			</p>
			<CodeBlock lines={[{ text: "surea11y scan ./dist/index.html --baseline baseline.json --sarif results.sarif", command: true }]} />
			<p>
				A baseline never leaves out <code>cantTell</code> occurrences.{" "}
				<code>--write-baseline</code> records <code>fail</code> occurrences only.
			</p>
			<p>
				A baseline written with <code>{"buildBaselineEntries(result, { leanFail: true })"}</code>{" "}
				also records the findings that lean fail, as entries marked <code>lean: 'fail'</code>. See{" "}
				<a href="/conformance/baseline/#findings-that-lean-fail">Baseline / allowlist</a>. Under{" "}
				<code>leanFailAs: 'error'</code>, such a finding stays a <code>warning</code> instead of
				being raised to <code>error</code>. A team can accept the likely failures it already has and
				still gate on new ones.
			</p>

			<h2>Combining with <code>--html</code>/<code>--json</code></h2>
			<p>
				<code>--sarif</code>, <code>--html</code> and <code>--json</code> are independent output
				flags. Pass any combination in one run: each writes or prints its own report from the same
				single scan.
			</p>
		</>
	);
}
