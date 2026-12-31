import React from "react";
import { CodeBlock } from "./design-system/core/CodeBlock.jsx";
import { DataTable } from "./design-system/data/DataTable.jsx";

const core = "https://github.com/SureA11y/core/blob/main";

const uncertaintyRows = [
	{ id: "not-computable", code: <code>not-computable</code>, meaning: "The evidence the rule needed could not be read in this environment.", shape: "A cross-origin stylesheet, a background color that resolves to no value, an src that will not resolve." },
	{ id: "runtime-dependent", code: <code>runtime-dependent</code>, meaning: "The markup cannot settle it because script decides at runtime.", shape: "An aria-controls naming an element the widget builds when it opens." },
	{ id: "spec-only", code: <code>spec-only</code>, meaning: "A real specification violation, but the exposed name, role and value survive it, so no Success Criterion is established as failed.", shape: "An ARIA attribute whose absence the specification supplies a default for." },
	{ id: "equivalence-unknown", code: <code>equivalence-unknown</code>, meaning: "Two things may or may not serve the same purpose, and neither the markup nor the content settles it.", shape: "Two frames sharing an accessible name but embedding different resources." },
	{ id: "judgement-required", code: <code>judgement-required</code>, meaning: "The question is inherently a human call.", shape: "Whether an undersized target is essential; every type: \"manual\" rule." },
	{ id: "out-of-scope", code: <code>out-of-scope</code>, meaning: "The finding is real but falls outside the standard this run targets.", shape: "A rule mapped only to a criterion the target WCAG version removed." },
];

const rollupReasonRows = [
	{ id: "anyFail", code: <code>composite.rollup.fail.anyFail</code>, outcome: <code>fail</code>, when: "A contributor failed." },
	{ id: "anyCantTell", code: <code>composite.rollup.cantTell.anyCantTell</code>, outcome: <code>cantTell</code>, when: <>None failed, and one is <code>cantTell</code>.</> },
	{ id: "notSelectedChild", code: <code>composite.rollup.cantTell.notSelectedChild</code>, outcome: <code>cantTell</code>, when: <>None failed or is <code>cantTell</code>, and some didn't run because the scan didn't select them: partly checked.</> },
	{ id: "missingChild", code: <code>composite.rollup.cantTell.missingChild</code>, outcome: <code>cantTell</code>, when: <>None failed or is <code>cantTell</code>, and some didn't run for another reason.</> },
	{ id: "allInapplicable", code: <code>composite.rollup.notApplicable.allInapplicable</code>, outcome: <code>notApplicable</code>, when: <>Every contributor is <code>notApplicable</code>, and they find every case the criterion applies to.</> },
	{ id: "partialCoverage", code: <code>composite.rollup.cantTell.partialCoverage</code>, outcome: <code>cantTell</code>, when: <>Every contributor is <code>notApplicable</code>, but the criterion (or a standard's requirement marked <code>partial</code>) can apply to content they don't look for, so the page was not shown to have none.</> },
	{ id: "emptyComposite", code: <code>composite.rollup.cantTell.emptyComposite</code>, outcome: <code>cantTell</code>, when: "The rollup has no rules." },
	{ id: "partialCheck", code: <code>composite.rollup.cantTell.partialCheck</code>, outcome: <code>cantTell</code>, when: <>None failed or is <code>cantTell</code>, and not all are <code>notApplicable</code>, but the rules check only part of what the criterion (or a standard's requirement marked <code>partial</code>) asks: a person checks the rest.</> },
	{ id: "otherwise", code: <code>composite.rollup.pass.otherwise</code>, outcome: <code>pass</code>, when: "Otherwise." },
];

const severityRows = [
	{ id: "critical", severity: <code>critical</code>, impact: "A person cannot perceive the content or complete the task at all, with no workaround in reach: a control that can't be operated by keyboard, content hidden from assistive technology, a link or button with no accessible name." },
	{ id: "serious", severity: <code>serious</code>, impact: "A person can't use the content or function as intended without considerable effort or outside help: a form field with no label, text clearly below its contrast threshold, whole words lost when text spacing is increased." },
	{ id: "moderate", severity: <code>moderate</code>, impact: "The content or function stays usable, with friction or a partial loss that context usually recovers: the end of one word cut off, contrast below its threshold but meeting the lower one WCAG sets elsewhere, a heading level skipped." },
	{ id: "minor", severity: <code>minor</code>, impact: "An inconvenience or a departure from good practice with little practical effect on access: a deprecated but still supported role, redundant text alternatives." },
];

const outcomeRows = [
	{ id: "fail", outcome: <code>fail</code>, meaning: "The rule reports that the requirement it checks is not met. Read its mapping, confidence and occurrences to interpret the finding.", manual: "No, under the default policy (coerced to cantTell)" },
	{ id: "pass", outcome: <code>pass</code>, meaning: "The rule's applicable target(s) exist and none were flagged.", manual: "Yes" },
	{ id: "cantTell", outcome: <code>cantTell</code>, meaning: "Requires human judgment — either genuinely ambiguous, or a manual rule's advisory finding.", manual: "Yes" },
	{ id: "notApplicable", outcome: <code>notApplicable</code>, meaning: "The rule found no elements it applies to on this page/scope.", manual: "Yes" },
];

export function OutputSchemaContent() {
	return (
		<>
			<p>
				This is the exact shape of the object returned by <code>runDomRulesInPage(...)</code> /{" "}
				<code>runa11yCoreInPage(...)</code>. See{" "}
				<a href={`${core}/docs/INTEGRATION.md`}><code>INTEGRATION.md</code></a> for which one to
				call. Every example on this page is real output from the current engine (
				<code>schemaVersion: "1.0.0"</code>), not hand-written.
			</p>
			<p>
				<code>runa11yCoreAcrossFrames</code> returns a different, recursive shape wrapping this one.
				See <a href="#cross-frame-result">Cross-frame result</a> below.
			</p>

			<h2 id="top-level-result">Top-level result</h2>
			<CodeBlock
				lines={[
					"{",
					"  engine: {",
					"    tag: string,",
					"    version: string,       // the @surea11y/core release that produced the result",
					"    schemaVersion: string,",
					"    locale: { requested: string, resolved: string, reason: string },",
					'    wcagVersion: "2.0" | "2.1" | "2.2",',
					'    wcagLevel?: "A" | "AA" | "AAA",',
'    profile?: string,      // "wcag20-a" … "wcag22-aaa" (wcag<version>-<level>), the deprecated "en301549-v4.1.1", "en301549-v3.2.1" and "section508", or a pack\'s own',
					"    profiles?: string[],   // a scan of several profiles only: the profiles that ran",
					"    profilesNotRun?: { profile: string, reason: string }[],  // a scan of several profiles only",
					'    mappings?: string[],   // e.g. ["en301549"] or ["en301549:V3.2.1"]',
					"    profileExcludes?: { rules: string[], criteria: string[], requirements?: string[] },",
					"    law?: { id: string, name: string, jurisdiction: string, lang: string },",
					"    optInRules?: string[],",
					'    outputDetail?: "findings",',
					"    packs?: string[],      // name@version",
					'    incomplete?: { reason: "timeBudget", timeBudgetMs: number, rulesNotRun: number, profilesNotRun?: number, styleSheetsNotRead?: string[] },',
					"    occurrenceCap?: { maxOccurrencesPerRule: number, occurrencesOmitted: number, rulesCapped: number },",
					"    environment: {",
					"      layout: boolean,",
					"      viewport?: { width: number, height: number },  // CSS px",
					"      devicePixelRatio?: number,",
					'      colorScheme?: "light" | "dark",',
					'      forcedColors?: "active" | "none",',
					"      forcedColorsCss?: true,          // under forced colors, when the page's own CSS reacts to them",
					'      fonts?: "loaded" | "loading",',
					'      images?: "loaded" | "loading",',
					"      animationsSettled?: number,",
					"      contentVisibilitySkipped?: number, // elements whose content-visibility: auto content was skipped",
					'      internalsHook?: "early" | "late",  // only where the page runs the internals hook',
					'      listenerHook?: "early" | "late",   // only where the page runs the listener hook',
					'      liveRegionHook?: "early" | "late"  // only where the page runs the live-region hook',
					"    }",
					"  },",
					"  url: string | null,",
					"  title: string | null,",
					"  timestamp: string | null,",
					"  perfStats: object | null,",
					"  contextSelector: string | string[] | null,",
					"  contextMatch: { elementCount: number, unmatchedSelectors: string[] } | null,",
					"  checksResults: CheckResult[],",
					"  rulesResults: CompositeResult[],",
					"  standards?: Array<{ key: string, standard: string, titleLang?: string, note?: string }>,",
					"  overriddenBuiltinIds: string[],",
					"  skippedCustomRules: Array<{ id: string | null, reason: string, excluded?: true }>,",
					"  skippedPacks?: Array<{ name: string | null, reason: string }>,",
					'  notRun?: Array<{ ruleId: string, reason: "timeBudget", profile?: string }>,',
					"  profiles?: { [profile: string]: { wcagVersion, wcagLevel?, standards, rulesResults } }  // a scan of several profiles only",
					"}",
				]}
			/>

			<h3 id="engine-fields">Engine fields</h3>
			<dl>
				<dt><code>engine.tag</code></dt>
				<dd>
					The engine's own identity tag, currently <code>"a11ycore"</code>. Every rule, built-in or
					custom, carries it in <code>meta.tags</code>. Rule <code>ruleId</code>s themselves are
					bare, with no prefix.
				</dd>

				<dt><code>engine.version</code></dt>
				<dd>
					The <code>@surea11y/core</code> release that produced the result, such as{" "}
					<code>"1.11.1"</code>. Quote it in a bug report, and use it to tell results from two
					releases apart.
				</dd>
				<dd>
					A result can change between releases without its shape changing, so this is not{" "}
					<code>schemaVersion</code>. The <a href="/results-reports/sarif-report/">SARIF</a> and{" "}
					<a href="/results-reports/earl-report/">EARL</a> reporters use it as the tool version when
					you give none.
				</dd>

				<dt><code>engine.schemaVersion</code></dt>
				<dd>
					The result-schema version (<code>"1.0.0"</code>). It changes if this document's shape ever
					changes incompatibly: pin to it if you parse output programmatically. See{" "}
					<a href={`${core}/docs/API_STABILITY.md`}><code>API_STABILITY.md</code></a> for the full
					stable/unstable field list and version-bump policy.
				</dd>

				<dt><code>engine.locale</code></dt>
				<dd>
					Which dictionary the run actually used. <code>requested</code> is your{" "}
					<code>engineOptions.locale</code> after trimming (<code>"en"</code> if you passed nothing
					or a non-string). <code>resolved</code> is the locale whose dictionary was used.{" "}
					<code>reason</code> explains the pairing.
				</dd>
				<dd>
					Locale fallback is graceful and per-string, so{" "}
					<strong>asking for a language the build does not carry produces English text rather than
					an error</strong>. This field is how you find that out without reading the strings. It is
					reported once per result: a run uses one dictionary throughout.
				</dd>

				<dt><code>engine.locale.reason</code></dt>
				<dd>
					Why the run got that dictionary. Treat the set as open; later releases can add to it.
				</dd>
				<dd>
					<code>"ok"</code>: you got the dictionary you asked for, and it carries every key.
				</dd>
				<dd>
					<code>"primary-subtag"</code>: your code had a subtag with no dictionary of its own, so
					its base language was used. <code>"de-DE"</code> resolves to <code>"de"</code>.
				</dd>
				<dd>
					<code>"dictionary-not-loaded"</code>: the project ships that language, but this build
					does not carry it and none was supplied (the standalone browser bundle, without its
					locale side file).
				</dd>
				<dd>
					<code>"unknown-locale"</code>: the project has no such translation at all.
				</dd>
				<dd>
					<code>"partial-dictionary"</code>: the dictionary was used but is missing keys English
					has, so those strings fell back to English.
				</dd>

				<dt><code>engine.wcagVersion</code></dt>
				<dd>
					Which version of WCAG this run checked against: your <code>engineOptions.wcagVersion</code>,
					the <code>wcagVersion</code> of the pack profile the run applied, what your version-origin
					tags implied, or else the default <code>"2.2"</code>. It is reported once per result: a
					run has one target throughout.
				</dd>
				<dd>
					For SC 4.1.1 Parsing it explains why{" "}
					<strong>a rule mapped only to it cannot <code>fail</code></strong>: 2.2 removed it, and
					the 2023 errata to 2.0 and 2.1 count it as always satisfied. See{" "}
					<code>wcagVersionScope</code> in <a href="#check-result">A check result</a>.
				</dd>

				<dt><code>engine.wcagLevel</code></dt>
				<dd>
					The WCAG level the reported criteria were gated by: <code>"A"</code>, <code>"AA"</code> or{" "}
					<code>"AAA"</code>. It is <code>engineOptions.wcagLevel</code> when given and valid.
					Otherwise it is the level the selection gives: <code>runOnly.wcag.level</code>, or the
					highest level its version and level tags name, a profile's tags included.
				</dd>
				<dd>
					WCAG rollups above it are not in <code>rulesResults</code>, though their rules ran and
					are in <code>checksResults</code>. A rollup the selection named by id is reported
					whatever <code>engineOptions.wcagLevel</code> says. The reporters gate the criteria they
					name by it.
				</dd>
				<dd>
					Absent when the scan had no level, as in a full scan or one that names rules only, which
					reports every level. See{" "}
					<a href="/configuration/engine-options/#giving-the-level-of-a-scan-that-names-checks-wcaglevel">
						Giving the level of a scan that names checks
					</a>
					.
				</dd>

				<dt><code>engine.profile</code></dt>
				<dd>
					The profile that selected this run's rules (<code>engineOptions.profile</code>),
					lowercased. In a scan of several profiles, the first that ran.
				</dd>
				<dd>
					Absent when none was asked for. Also absent when one was asked for but did not apply: an
					unknown name, or an include in <code>runOnly</code> or <code>engineOptions</code> chose the
					rules instead. Its presence is how you confirm a run really targeted that profile. See{" "}
					<a href="/configuration/engine-options/#conformance-profiles">Conformance profiles</a>.
				</dd>

				<dt><code>engine.profiles</code></dt>
				<dd>
					A scan of several profiles only (<code>engineOptions.profile</code> as a list): the
					profiles that ran, in the order asked. <code>engine.profile</code> is then the first of
					them. See <a href="#several-profiles">Several profiles</a>.
				</dd>

				<dt><code>engine.profilesNotRun</code></dt>
				<dd>
					A scan of several profiles only, and only when one of them didn't run:{" "}
					<code>{"[{ profile, reason }]"}</code>. The set of reasons is open:
				</dd>
				<dd>
					<code>unknown-profile</code>: no such profile.
				</dd>
				<dd>
					<code>pack-skipped</code>: its pack was skipped; see <code>skippedPacks</code>.
				</dd>
				<dd>
					<code>timeBudget</code>: the scan's time budget ran out before it started; see{" "}
					<a href="#incomplete-scan">An incomplete scan</a>.
				</dd>
				<dd>
					<code>overridden-by-selection</code>: an include in <code>runOnly</code>, or rule ids or
					tags in <code>engineOptions</code>, selects the rules instead, as it would for one
					profile. It does so for every profile's scan.
				</dd>

				<dt><code>engine.profileExcludes</code></dt>
				<dd>
					Present only when the applied profile leaves rules out:{" "}
					<code>{"{ rules, criteria, requirements }"}</code>. <code>rules</code> are the rules it
					names, and <code>criteria</code> the WCAG criteria it leaves out.{" "}
					<code>requirements</code> are the requirements of its standard that the law it serves
					doesn't ask for, present only when there are some (see{" "}
					<a href="/configuration/packs/#laws">The law a profile is used for</a>).
				</dd>
				<dd>
					The rules it names, the rules whose every criterion it leaves out, those criteria's WCAG
					rollups and those requirements' rollups did not run. A rule that also checks a criterion
					the profile keeps ran, and counts toward that criterion.
				</dd>
				<dd>
					This narrows the scan without changing what WCAG requires. No built-in profile leaves
					anything out.
				</dd>

				<dt><code>engine.law</code></dt>
				<dd>
					Present only when the applied profile names a law, the one a pack's standard is assessed
					under: <code>{"{ id, name, jurisdiction, lang }"}</code>, where <code>lang</code> is the
					language <code>name</code> is in. Core states the law; it never decides whom the law
					applies to. Stable since core 1.18.0.
				</dd>
				<dd>
					In a scan of several profiles, present only when every one serves the same law. Each
					profile's own is in <code>profiles[name].law</code>. See{" "}
					<a href="/configuration/packs/#laws">The law a profile is used for</a>.
				</dd>

				<dt><code>engine.optInRules</code></dt>
				<dd>
					Present only when <code>engineOptions.optInRules</code> ran at least one opt-in rule that
					the rest of the selection would not have run. Lists their tags. Its presence means the
					result includes rules for requirements beyond the targeted standard, so a failure may not
					be a WCAG failure. See{" "}
					<a href="/configuration/engine-options/#running-every-rule-optinrules">Running every rule</a>.
				</dd>

				<dt><code>engine.mappings</code></dt>
				<dd>
					Present only when the run names a standard besides WCAG in{" "}
					<code>meta.normativeMappings</code>, through <code>engineOptions.mappings</code> or a
					standard's profile. Lists them canonically: <code>"en301549"</code> for every version,{" "}
					<code>"en301549:V3.2.1"</code> for one. Absent means every result names WCAG only. See{" "}
					<a href="/configuration/engine-options/#other-standards-mappings">Other standards</a>.
				</dd>

				<dt><code>engine.packs</code></dt>
				<dd>
					Present only when the scan ran with <code>engineOptions.packs</code>: each pack that ran,
					as <code>name@version</code>, sorted by name. See <a href="/configuration/packs/">Packs</a>.
				</dd>

				<dt><code>engine.outputDetail</code></dt>
				<dd>
					Present only when <code>engineOptions.output.detail</code> is <code>'findings'</code>, as{" "}
					<code>"findings"</code>. Each <code>pass</code> or <code>notApplicable</code> check result
					that lists no occurrences is then compact: <code>{"{ ruleId, outcome, type }"}</code>, plus
					its <code>margin</code> or <code>error</code> when it has one. An empty page's result goes
					from about 263 KB to 90 KB.
				</dd>
				<dd>
					The title, description and <code>meta</code> are left out: they are the catalog's, the
					same on every page. <code>fail</code> and <code>cantTell</code> results, the rollups and{" "}
					<code>engine</code> stay whole, so no verdict changes.
				</dd>
				<dd>
					The reporters (SARIF, JUnit, the HTML report, EARL, the baseline functions) read a compact
					result as the full one, filling in from core's catalog. A result the catalog couldn't fill
					in stays whole: every check result of a scan with <code>packs</code>, a custom rule's, and
					one whose title or description the scan's <code>messages</code> changed.
				</dd>

				<dt><code>engine.incomplete</code></dt>
				<dd>
					Present only when <code>engineOptions.timeBudgetMs</code> ran out before the scan ran every
					rule it selected, or read every style sheet it fetches:{" "}
					<code>{"{ reason, timeBudgetMs, rulesNotRun }"}</code>. <code>reason</code> is{" "}
					<code>"timeBudget"</code>, <code>timeBudgetMs</code> the budget given, and{" "}
					<code>rulesNotRun</code> how many entries <code>notRun</code> has. See{" "}
					<a href="#incomplete-scan">An incomplete scan</a>.
				</dd>
				<dd>
					In a scan of several profiles, <code>profilesNotRun</code> counts the profiles not
					started. From the browser bundle's <code>runa11yCoreInPageAsync</code>,{" "}
					<code>styleSheetsNotRead</code> lists the style sheets not yet fetched when the half of the
					budget fetching may take ran out. <code>rulesNotRun</code> is then <code>0</code> when
					every rule ran.
				</dd>
				<dd>
					Such a result is never a clean one: the rules in <code>notRun</code> checked nothing, and
					the rollups that group them are <code>cantTell</code>.
				</dd>

				<dt><code>engine.occurrenceCap</code></dt>
				<dd>
					Present only when <code>engineOptions.output.maxOccurrencesPerRule</code> left occurrences
					out of the result:{" "}
					<code>{"{ maxOccurrencesPerRule, occurrencesOmitted, rulesCapped }"}</code>, the cap, how
					many occurrences it left out in all, and of how many rules. Each such check result says
					its own (<code>occurrencesOmitted</code>). No outcome, rollup or count changes; see{" "}
					<a href="#occurrence-cap">A capped result</a>.
				</dd>

				<dt><code>engine.environment</code></dt>
				<dd>
					The conditions the page was rendered under, read when the scan starts, before any rule
					runs. Rules that measure the layout, such as{" "}
					<a href="/rules/text-spacing-content-loss/">
						<code>text-spacing-content-loss</code>
					</a>
					, can give another outcome for the same markup at another viewport width or while web
					fonts load. This is what you need to reproduce a run. See{" "}
					<a href="#rendering-conditions">Rendering conditions</a>.
				</dd>
			</dl>

			<h3 id="rendering-conditions">Rendering conditions</h3>
			<p>
				The fields of <code>engine.environment</code>. A field the page can't report is left out.
				Reading these adds no nondeterminism: like the DOM, they are input. Each frame in a{" "}
				<a href="#cross-frame-result">cross-frame result</a> carries its own.
			</p>
			<p>
				For results you can compare between runs, wait for <code>document.fonts.ready</code> and
				for the page's <code>load</code> event before scanning.
			</p>
			<dl>
				<dt><code>layout</code></dt>
				<dd>
					Whether the page had a layout: <code>false</code> in jsdom and other DOM emulators. The
					viewport and the other rendering fields are then left out, since they describe nothing
					that was measured. Only <code>internalsHook</code>, <code>listenerHook</code> and{" "}
					<code>liveRegionHook</code> can sit beside it, where the page runs them.
				</dd>

				<dt><code>viewport</code></dt>
				<dd>
					<code>innerWidth</code> and <code>innerHeight</code>, in CSS pixels.
				</dd>

				<dt><code>devicePixelRatio</code></dt>
				<dd>The page's. Browser zoom shows here too.</dd>

				<dt><code>colorScheme</code></dt>
				<dd>
					What <code>prefers-color-scheme</code> matches.
				</dd>

				<dt><code>forcedColors</code></dt>
				<dd>
					Whether <code>forced-colors: active</code> matches: <code>"active"</code> under Windows
					high contrast or Chromium's emulated forced colors, <code>"none"</code> otherwise. The
					rules measure the page's own colors either way; see{" "}
					<a href={`${core}/docs/LAYOUT_MEASUREMENT.md#forced-colors`}>Forced colors</a>.
				</dd>

				<dt><code>forcedColorsCss</code></dt>
				<dd>
					<code>true</code> under forced colors when the page's own CSS reacts to them in a way the
					scan can't hold off: a <code>forced-colors</code> media query, which still matches, or a
					system color such as <code>GrayText</code>, which still takes the forced palette's. The
					contrast results can then differ from a scan with forced colors off.
				</dd>

				<dt><code>fonts</code></dt>
				<dd>
					<code>"loading"</code> while any of the page's font faces is still loading,{" "}
					<code>"loaded"</code> otherwise.
				</dd>

				<dt><code>images</code></dt>
				<dd>
					<code>"loading"</code> while any image is still loading, <code>"loaded"</code> otherwise.
					An image that arrives later can move what layout rules measured. An image with{" "}
					<code>loading="lazy"</code> is left out, since it waits for the reader to scroll.
				</dd>

				<dt><code>animationsSettled</code></dt>
				<dd>
					How many running animations and transitions the scan held still. A finite one (a fade-in)
					is read at its end, and one that repeats for ever (a marquee, a spinner) at its start.
				</dd>
				<dd>
					Each is put back exactly where it was afterwards, so a page scanned during a fade-in gets
					the same result as one scanned after it. The browser never paints the held state, since
					the scan is one synchronous task.
				</dd>

				<dt><code>contentVisibilitySkipped</code></dt>
				<dd>
					How many elements with <code>content-visibility: auto</code> had their content skipped by
					the browser, as it does off screen. The scan lays that content out as it is once near the
					viewport, then lets the browser skip it again. Absent when there were none. See{" "}
					<a href={`${core}/docs/LAYOUT_MEASUREMENT.md#skipped-content`}><code>LAYOUT_MEASUREMENT.md</code></a>{" "}
					on GitHub.
				</dd>

				<dt><code>internalsHook</code></dt>
				<dd>
					Present only where the page runs the opt-in internals hook (
					<code>internalsHookScript()</code>, see{" "}
					<a href={`${core}/docs/INTEGRATION.md#reading-private-elementinternals-the-internals-hook`}>
						<code>INTEGRATION.md</code>
					</a>
					) in the scanned document, with or without a layout. Without a hook the field is absent.
				</dd>
				<dd>
					<code>"early"</code>: installed before the page's scripts, and still the page's{" "}
					<code>attachInternals</code>. The scan read every custom element's{" "}
					<code>ElementInternals</code>, so an element with none is no question.
				</dd>
				<dd>
					<code>"late"</code>: installed after them, or the page replaced{" "}
					<code>attachInternals</code> after it. Only internals attached after it were read.
				</dd>

				<dt><code>listenerHook</code></dt>
				<dd>
					The same for the opt-in listener hook (<code>listenerHookScript()</code>, see{" "}
					<a href={`${core}/docs/INTEGRATION.md#seeing-listeners-added-from-script-the-listener-hook`}>
						<code>INTEGRATION.md</code>
					</a>
					).
				</dd>
				<dd>
					<code>"early"</code>: installed before the page's scripts, and still the page's{" "}
					<code>addEventListener</code>. The keyboard rules saw every listener the page added from
					script, so a missing one proves there is none.
				</dd>
				<dd>
					<code>"late"</code>: installed after them, or the page replaced{" "}
					<code>addEventListener</code> after it.
				</dd>

				<dt><code>liveRegionHook</code></dt>
				<dd>
					Present only where the page runs the opt-in live-region hook (
					<code>liveRegionHookScript()</code>, see{" "}
					<a href={`${core}/docs/INTEGRATION.md#seeing-what-live-regions-are-given-the-live-region-hook`}>
						<code>INTEGRATION.md</code>
					</a>
					).
				</dd>
				<dd>
					<code>"early"</code>: installed before the document finished loading, so it saw every
					change to the page's live regions since. <code>"late"</code> otherwise.
				</dd>
			</dl>

			<h3 id="result-fields">Result fields</h3>
			<dl>
				<dt><code>url</code></dt>
				<dd>
					The <code>pageUrl</code> argument you passed. If you passed <code>null</code>, omitted it
					or passed something other than a string (which also logs a <code>console.warn</code>),{" "}
					<code>document.location.href</code>. <code>null</code> if neither is available.
				</dd>

				<dt><code>title</code></dt>
				<dd>
					<code>document.title</code> at scan time, or <code>null</code>.
				</dd>

				<dt><code>timestamp</code></dt>
				<dd>
					<strong>Not auto-generated.</strong> Set only if you pass{" "}
					<code>engineOptions.timestamp</code> as an ISO 8601 date and time (
					<code>new Date().toISOString()</code>); other text is dropped with a warning. The engine
					has no built-in clock, by design, so that it stays deterministic. If you want a scan
					timestamp in the result, supply it yourself.
				</dd>

				<dt><code>perfStats</code></dt>
				<dd>
					<code>null</code> unless <code>engineOptions.perfStats: true</code>. Internal timing and
					counters. Their shape is not covered by this document: treat them as debug-only.
				</dd>

				<dt><code>contextSelector</code></dt>
				<dd>
					The trimmed <code>contextSelector</code> argument you passed: a string, an array of
					strings (multi-region scanning, see{" "}
					<a href="/configuration/engine-options/">Engine options</a>), or <code>null</code> if
					none or empty.
				</dd>

				<dt><code>contextMatch</code></dt>
				<dd>
					How the <code>contextSelector</code> resolved, or <code>null</code> when none was given.{" "}
					<code>elementCount</code> is how many distinct elements it matched: the roots of the
					scan. <code>unmatchedSelectors</code> lists each selector, as you gave it, that matched no
					element. A comma-separated string is one selector here, as it is one{" "}
					<code>querySelectorAll</code> call.
				</dd>
				<dd>
					<strong>An <code>elementCount</code> of 0 means nothing was scanned</strong>: the page has
					no such scope, every entry in <code>checksResults</code> and <code>rulesResults</code> is{" "}
					<code>notApplicable</code>, and the result says nothing about the page. Report it as a
					scope that wasn't found, not as a clean scan.
				</dd>
				<dd>
					A selector the browser can't parse never reaches a result: the scan throws with{" "}
					<code>code: 'INVALID_CONTEXT_SELECTOR'</code> (see{" "}
					<a href="/configuration/engine-options/">Engine options</a>).
				</dd>

				<dt><code>checksResults</code></dt>
				<dd>
					One entry per <strong>atomic rule</strong> that ran: every rule not filtered out by{" "}
					<code>runOnly</code> (see <a href="/configuration/engine-options/">Engine options</a>).{" "}
					<strong>Every loaded rule produces an entry, even ones whose outcome is{" "}
					<code>notApplicable</code></strong>: this is not a "violations only" list.
				</dd>

				<dt><code>rulesResults</code></dt>
				<dd>
					One entry per <strong>composite (rollup) rule</strong> that ran; see{" "}
					<a href="#composite-result">A composite result</a> and{" "}
					<a href="/conformance/wcag-mapping/">WCAG mapping</a>. Normally one per WCAG Success
					Criterion. A run under the profile of a standard with rollups of its own also gets those (
					<code>meta.standard</code> set).
				</dd>
				<dd>
					It holds the rollups the selection selects. It also holds the rollups of the criteria
					checked by a rule the selection named on its own (by id, say), which may be{" "}
					<a href="#partly-checked">partly checked</a>; see{" "}
					<a href="/configuration/engine-options/#which-criteria-a-scan-reports">Which criteria a scan reports</a>.
					An empty array when neither gives any.
				</dd>

				<dt><code>standards</code></dt>
				<dd>
					Present only when the result names a standard besides WCAG, in a{" "}
					<code>meta.normativeMappings</code> entry or a rollup's <code>meta.standard</code>. One{" "}
					<code>{"{ key, standard, titleLang?, note? }"}</code> per registered standard it names, a
					pack's included, in registry order.
				</dd>
				<dd>
					<code>key</code> is the standard's key (<code>"en301549"</code>). <code>standard</code> is
					the name its entries carry (<code>"EN 301 549"</code>). <code>titleLang</code> is the
					language its own rollups' titles are written in, when not the scan's. <code>note</code> is
					the text above its own rollups in the HTML report, in the scan's language.
				</dd>
				<dd>
					The reporters read it instead of the registry, so a stored result renders the same
					wherever it is rendered, whether or not that installation knows the standard. A standard
					that only a custom rule names is not listed.
				</dd>

				<dt><code>skippedPacks</code></dt>
				<dd>
					Present only when a pack in <code>engineOptions.packs</code> was not run: each{" "}
					<code>{"{ name, reason }"}</code>, <code>name</code> being <code>null</code> when the pack
					had none. Each is also logged with <code>console.warn</code>.
				</dd>
				<dd>
					In a page (<code>runa11yCoreInPage</code>), <code>name</code> is the{" "}
					<code>name@version</code> given, and the reason says why the page didn't run it: no{" "}
					<code>packScript</code> call registered exactly the named set, or the script was prepared
					with another core version.
				</dd>

				<dt><code>notRun</code></dt>
				<dd>
					Present only when the scan's time budget (<code>engineOptions.timeBudgetMs</code>) ran out
					before every rule it selected had started. Each rule it did not start is listed as{" "}
					<code>{'{ ruleId, reason: "timeBudget" }'}</code>, with <code>profile</code> in a scan of
					several profiles. Such a rule has no entry in <code>checksResults</code>.{" "}
					<code>engine.incomplete</code> is then set.
				</dd>
				<dd>
					A profile the budget left unstarted (<code>engine.profilesNotRun</code>, reason{" "}
					<code>timeBudget</code>) has every rule it selects listed, with its <code>profile</code>.
					One of them that another profile ran keeps that profile's entry in{" "}
					<code>checksResults</code>.
				</dd>

				<dt><code>overriddenBuiltinIds</code></dt>
				<dd>
					Rule ids where an <code>engineOptions.customRules</code> entry shared its <code>id</code>{" "}
					with a built-in rule, so the custom implementation replaced the built-in one for this scan
					(see <a href="/configuration/engine-options/">Engine options</a>). Always an array; empty
					when no collision occurred.
				</dd>
				<dd>
					Also logged with <code>console.warn</code> at scan time, since a same-named custom rule is
					as likely to be an accidental collision as a deliberate override.
				</dd>

				<dt><code>skippedCustomRules</code></dt>
				<dd>
					The <code>engineOptions.customRules</code> entries that were not run, each{" "}
					<code>{"{ id, reason }"}</code>; <code>id</code> is <code>null</code> when the entry had
					none. Always an array; empty when every custom rule ran. A rule listed here is in no
					result, so a scan that leaves one out can be told apart from one where it passed.
				</dd>
				<dd>
					Invalid entries: no id, a <code>runInPage</code> that is not a function or can't be
					rebuilt from its source, a <code>meta</code> that fails validation, an id another custom
					rule already has, or a composite rule's id.
				</dd>
				<dd>
					Rules not selected: a valid rule the run's selection does not select, such as a rule
					tagged <code>best-practice</code> or with no WCAG tag under a profile or a WCAG target.
					Its <code>reason</code> says how to select it.
				</dd>
				<dd>
					Rules excluded: a rule the selection's excludes leave out (<code>excludeRuleIds</code>,{" "}
					<code>excludeTestIds</code>, <code>excludeTags</code>, <code>rules.exclude</code>…). Its{" "}
					<code>reason</code> is <code>excluded by the selection.</code> and it has{" "}
					<code>excluded: true</code>, so a tool can tell the caller's choice from a gap without
					reading the reason.
				</dd>
				<dd>
					Each is also logged with <code>console.warn</code>, except an excluded rule, which the
					caller asked to leave out.
				</dd>
			</dl>

			<h2 id="several-profiles">Several profiles</h2>
			<p>
				With <code>engineOptions.profile</code> a list of two or more (
				<code>['wcag22-aa', 'wai-aria-1.2']</code>, see{" "}
				<a href="/configuration/engine-options/#several-profiles">Several profiles at once</a>), each
				profile judges the page as a scan of it alone would. The result reads as a scan of one
				profile with the rules of all. Core 1.15.0 and later.
			</p>
			<p>
				A single name, or a list of one, gives exactly the result it always has, with none of the
				fields below.
			</p>
			<dl>
				<dt><code>checksResults</code></dt>
				<dd>
					Each rule once. <code>verdicts</code> is each profile's outcome for it, keyed by profile,
					for the profiles that ran it (
					<code>{"{ 'wcag22-aa': 'cantTell', 'wai-aria-1.2': 'fail' }"}</code>).
				</dd>
				<dd>
					<code>outcome</code> is the worst of them: <code>fail</code>, then <code>cantTell</code>,
					then <code>pass</code>, then <code>notApplicable</code>. A reporter that reads{" "}
					<code>outcome</code> counts the scan as that one profile.
				</dd>
				<dd>
					<code>checkOutcome</code> is the rule's own outcome, before any standard judges its
					findings by reason code. It is what its WCAG criteria read, since a standard's failure of a
					finding WCAG only asks about is no WCAG failure.
				</dd>

				<dt>Each occurrence</dt>
				<dd>
					Listed once, with <code>verdicts</code>: what each profile makes of it. That is its tier,
					unless a standard's rollups judge the rule by its findings' reason codes. Then it is what
					they make of it (a WCAG <code>cantTell</code> a standard is certain of is{" "}
					<code>fail</code> there), or <code>notApplicable</code> where the standard doesn't count it.
				</dd>
				<dd>
					A finding that fails one profile and is a question for another says both.{" "}
					<code>occurrenceOutcome</code> is the worst of them where it differs from the check's.
				</dd>

				<dt><code>rulesResults</code></dt>
				<dd>
					Every profile's rollups, each once, with <code>profiles</code>, the profiles that give it.
					One that two profiles give with different outcomes (two WCAG versions, say) is the worst
					of them.
				</dd>

				<dt><code>profiles</code></dt>
				<dd>
					Per profile that ran, <code>{"{ wcagVersion, wcagLevel, standards, rulesResults }"}</code>.{" "}
					<code>wcagLevel</code> is there only for a profile that targets a WCAG level.{" "}
					<code>rulesResults</code> is the outcome of each of its rollups by id: what a scan of that
					profile alone would have reported. A profile that names a law has <code>law</code> too, as{" "}
					<code>engine.law</code>.
				</dd>

				<dt>A profile that counts none of a rule's findings</dt>
				<dd>
					It selects the rule, but its standard sends the findings to no requirement. It gives the
					check the outcome a scan of that profile alone gives it, the rule's own, not{" "}
					<code>pass</code>.
				</dd>

				<dt>The scan's <code>policy</code></dt>
				<dd>
					It (or <code>policyContract</code>) holds every verdict. Where it doesn't allow{" "}
					<code>fail</code>, a check a standard fails is <code>cantTell</code>, with{" "}
					<code>policyOutcome: 'fail'</code>, in a scan of one profile or several.
				</dd>

				<dt>The time budget</dt>
				<dd>
					<code>engineOptions.timeBudgetMs</code> is the whole scan's, not each profile's. Each
					profile after the first gets what is left of it. One that would start with none left is in{" "}
					<code>engine.profilesNotRun</code> as <code>timeBudget</code>: an error in SARIF and
					JUnit, even with <code>allowProfilesNotRun</code>.
				</dd>
				<dd>
					The rules a profile's scan did not start are in <code>notRun</code>, each naming its{" "}
					<code>profile</code>. A profile not started has all of its rules there.
				</dd>

				<dt><code>severity</code></dt>
				<dd>
					The highest any profile that fails or asks about the rule gives it, whatever order the
					profiles are listed in.
				</dd>
			</dl>
			<DataTable
				label="What reads a result of several profiles"
				rowKey="id"
				columns={[
					{ key: "reader", label: "Reader", width: "22%" },
					{ key: "does", label: "What it does with several profiles", wrap: true },
				]}
				rows={[
					{
						id: "gates",
						reader: "SARIF, JUnit",
						does: (
							<>
								Gate on <code>outcome</code>: any profile's failure fails the build. A profile asked for
								and not run is an error unless <code>allowProfilesNotRun</code> (
								<a href="/results-reports/sarif-report/#options">SARIF</a>,{" "}
								<a href="/results-reports/junit-report/#options">JUnit</a>).
							</>
						),
					},
					{
						id: "earl",
						reader: "EARL",
						does: (
							<>
								Asserts each rule against its WCAG criteria by <code>checkOutcome</code>, so a
								standard's failure is never asserted as a WCAG one (
								<a href="/results-reports/earl-report/#several-profiles">EARL report</a>).
							</>
						),
					},
					{
						id: "html",
						reader: "The HTML report",
						does: (
							<>
								Names every profile in its heading, and shows each profile's verdict on a finding's
								card (<code>wai-aria-1.2: Fail</code>) beside its WCAG criteria (
								<a href="/results-reports/html-report/">HTML report</a>).
							</>
						),
					},
					{
						id: "baselines",
						reader: "Baselines",
						does: (
							<>
								Match findings by rule, reason code and markup, as for any result: a finding is one
								entry, whatever its verdicts (<a href="/conformance/baseline/#several-profiles">Baseline</a>).
							</>
						),
					},
					{
						id: "bindings",
						reader: "Bindings",
						does: (
							<>
								Pass <code>engineOptions</code> through; with frames, each frame's result is a merged
								one. A profile not run is a <code>profile-not-run</code> scan gap.
							</>
						),
					},
				]}
			/>

			<h2 id="incomplete-scan">An incomplete scan</h2>
			<p>
				With <code>engineOptions.timeBudgetMs</code> (see{" "}
				<a href="/configuration/engine-options/#a-time-budget-timebudgetms">A time budget</a>), a
				scan starts no more rules once it has spent that many milliseconds. The rules it did not
				start are in <code>notRun</code>, and <code>engine.incomplete</code> says the scan was cut
				short.
			</p>
			<p>
				<strong>Such a result never reads as a pass.</strong> The rollups that group those rules are{" "}
				<code>cantTell</code>, and every reporter says the scan was cut short:
			</p>
			<ul>
				<li>
					the <a href="/results-reports/html-report/">HTML report</a> says the scan is incomplete;
				</li>
				<li>
					<a href="/results-reports/sarif-report/">SARIF</a> gives an error notification per rule
					not run (<code>executionSuccessful: false</code>);
				</li>
				<li>
					<a href="/results-reports/junit-report/">JUnit</a> gives an error per rule;
				</li>
				<li>
					<a href="/results-reports/earl-report/">EARL</a> gives <code>earl:untested</code>;
				</li>
				<li>
					<code>matchBaseline</code> adds <code>incomplete</code> (see{" "}
					<a href="/conformance/baseline/#incomplete-scan">Baseline</a>).
				</li>
			</ul>

			<h2 id="occurrence-cap">A capped result</h2>
			<p>
				With <code>engineOptions.output.maxOccurrencesPerRule</code> (see{" "}
				<a href="/configuration/engine-options/#a-cap-on-occurrences-outputmaxoccurrencesperrule">A cap on occurrences</a>),
				each check result keeps at most that many occurrences. It keeps the failing ones first, then
				the undecided ones that lean fail, then the rest, in the rule's order.
			</p>
			<p>
				Each check result counts the ones left out in <code>occurrencesOmitted</code>,{" "}
				<code>occurrencesOmittedByOutcome</code> and <code>occurrencesOmittedLeaningFail</code> (see{" "}
				<a href="#check-result">A check result</a>). <code>engine.occurrenceCap</code> sums them for
				the scan.
			</p>
			<p>
				<code>outcome</code>, <code>severity</code>, the rollups, their counts and the gates, the
				lean-fail gates included, count every occurrence the rule found, the ones left out included.
				The reporters show “+N more”. Against a baseline, a failure the cap left out counts as new
				(see <a href="/conformance/baseline/#incomplete-scan">Baseline</a>).
			</p>

			<h2 id="cross-frame-result">Cross-frame result (<code>runa11yCoreAcrossFrames</code>)</h2>
			<p>
				<code>runa11yCoreAcrossFrames</code> (see{" "}
				<a href={`${core}/docs/INTEGRATION.md#cross-frame-scanning-including-cross-origin`}>
					<code>INTEGRATION.md</code>
				</a>
				) returns a different, recursive shape instead of a plain top-level result:
			</p>
			<CodeBlock
				lines={[
					"{",
					"  topFrame: <the normal top-level result shape above>,",
					"  frames: Array<",
					"    | { url: string | null, selector: string | null, title: string | null,",
					"        topFrame: <top-level result>, frames: [...same shape, recursively] }",
					"    | { url: string | null, selector: string | null, title: string | null, error: string }",
					"  >",
					"}",
				]}
			/>
			<ul>
				<li>
					<code>topFrame</code> is exactly the <a href="#top-level-result">top-level result</a>{" "}
					shape, for the frame the function was called in.
				</li>
				<li>
					<code>frames</code> has one entry per direct child <code>&lt;iframe&gt;</code>/
					<code>&lt;frame&gt;</code> in the scanned scope, open shadow roots included, and the scope
					itself when it is a frame. A frame the page doesn't show, and a frame{" "}
					<code>excludeSelectors</code> excludes, are left out with their whole document.
				</li>
				<li>
					Each entry names its frame element. <code>selector</code> is a CSS selector for the{" "}
					<code>&lt;iframe&gt;</code>/<code>&lt;frame&gt;</code> in the parent's document.{" "}
					<code>title</code> is the element's <code>title</code> attribute, or <code>null</code>, so
					frames loading the same document can be told apart. <code>url</code> is the document the
					frame shows, or, for a frame that hasn't navigated yet, its <code>src</code>.
				</li>
				<li>
					A reachable child (one that called <code>a11yCoreEnableFrameResponder()</code>)
					contributes its own complete <code>{"{ url, topFrame, frames }"}</code>. That includes{" "}
					<em>its own</em> nested <code>frames</code>, recursively, since a further-nested
					grandchild is only reachable through its immediate parent.
				</li>
				<li>
					An unreachable child contributes <code>{"{ url, error }"}</code> instead, and does not
					abort the rest of the scan. That is the common case for most third-party embeds: no
					cooperating responder, or it timed out.
				</li>
				<li>
					This is a <strong>tree, not a flat list</strong>, a deliberate difference from the{" "}
					<code>@surea11y/playwright</code> binding's <code>.frames(true)</code>. That one{" "}
					<em>can</em> flatten, because Playwright's <code>page.frames()</code> already gives every
					frame regardless of nesting depth. A <code>postMessage</code> relay has no such global
					view, so nesting is expressed structurally instead.
				</li>
				<li>
					<strong>The reporters take the tree as it is.</strong> <code>renderHtmlReport</code>,{" "}
					<code>renderSarifReport</code>, <code>renderJunitReport</code>,{" "}
					<code>buildBaselineEntries</code>, <code>matchBaseline</code> and{" "}
					<code>renderEarlReport</code> report every frame of it. Each frame that answered gives its
					own findings, located in its own document. Each frame that did not shows as not scanned,
					so a gap in coverage doesn't read as a pass.
				</li>
				<li>
					A frame is named by its <strong>path</strong>: the <code>selector</code>s of the frame
					elements leading to it from the page, outermost first (
					<code>#checkout → iframe:nth-of-type(2)</code>).
				</li>
				<li>
					The reporters throw a <code>TypeError</code> for anything that is neither a scan result
					nor a cross-frame result (an array, <code>null</code> or <code>undefined</code> from a scan
					that broke), rather than render it as a scan that found nothing.
				</li>
				<li>
					<strong>They take a binding's frame scan too.</strong> The browser bindings'{" "}
					<code>.frames(true)</code> returns <code>{"{ topFrame, frames }"}</code> with each frame a
					plain result (or <code>{"{ url, error }"}</code>) rather than a nested entry. The
					reporters, <code>getMargins</code> and <code>flattenCrossFrameResult</code> read each such
					frame as scanned, named by the path <code>['iframe']</code>, since it carries no{" "}
					<code>selector</code>.
				</li>
				<li>
					<code>flattenCrossFrameResult(result)</code>, from <code>@surea11y/core</code>, lists the
					frames as the reporters read them: <code>{"[{ frame: { path, title, url }, result }]"}</code>,
					or <code>error</code> in place of <code>result</code> for a frame that did not answer. The
					page comes first, and each frame before the frames inside it. The page's{" "}
					<code>path</code> is <code>[]</code>. A plain scan result is one entry.
				</li>
			</ul>

			<h2 id="check-result">A check result (<code>checksResults[i]</code>)</h2>
			<CodeBlock
				lines={[
					"{",
					"  ruleId: string,",
					'  outcome: "pass" | "fail" | "cantTell" | "notApplicable",',
					'  outcomeNormalized: "pass" | "fail" | "cantTell" | "inapplicable",',
					'  severity: "minor" | "moderate" | "serious" | "critical",',
					'  ruleSeverity?: "minor" | "moderate" | "serious" | "critical", // the rule\'s own, when a profile gave it another',
					"  verdicts?: { [profile: string]: string },  // a scan of several profiles only: each profile's outcome",
					"  checkOutcome?: string,   // a scan of several profiles only: the rule's own outcome, which its WCAG criteria read",
					'  policyOutcome?: "pass" | "fail" | "cantTell" | "notApplicable", // what the rule found, when the policy made it cantTell',
					'  confidence: "high" | "medium" | "low",',
					'  type: "automatic" | "manual",',
					"  occurrences: Occurrence[],",
					"  title: string,",
					"  description: string,",
					"  i18n: { titleKey: string, descriptionKey: string, variantOfTitleKey?: string } | null,",
					"  meta: {",
					"    ruleId: string,",
					"    ruleInterfaceVersion: string,",
					"    ruleVersion: string,",
					"    normative: boolean,",
					"    atomic: boolean,",
					"    deprecated: boolean,",
					"    deprecation: object | null,",
					'    category: "perceivable" | "operable" | "understandable" | "robust" | null,',
					"    helpUrl: string,       // where to read how to fix it; \"\" when there is none",
					"    tags: string[],        // the rule's tags, its own and the engine's",
					"    normativeMappings: Array<{ standard: string, version: string, requirement: string, title: string,",
					"      conformanceLevel?: string, wcagSc?: string[], url?: string, understandingUrl?: string }>,",
					"    standard: string | null,",
					"    applicability: string,",
					"    expectation: string,",
					"    references: string[],",
					"    requirements: object | null,",
					"    mappings: object | null",
					"  },",
					"  engineOptions: object,   // the resolved engineOptions this rule actually ran under",
					"  schemaVersion: string,",
					"  rollupIds: string[],     // the rulesResults entries that group this rule in this run; [] if none",
					"  occurrencesOmitted?: number,  // output.maxOccurrencesPerRule only: how many occurrences were left out",
					"  occurrencesOmittedByOutcome?: { fail?: number, cantTell?: number, pass?: number, notApplicable?: number },",
					"  occurrencesOmittedLeaningFail?: number,  // of the cantTell ones left out, those that lean fail",
					"  variantOf?: string,      // a pack's variant only: the id of the rule it runs at other settings; i18n.variantOfTitleKey is that rule's titleKey",
					"  data?: object,           // page-level data a rule reports whatever its outcome; see below",
					"  margin?: {               // the closest a measurement came to its threshold while meeting it; see below",
					'    measure: string,       // "contrast-ratio" | "overflow-px" | "target-size-px" | ... (open set)',
					'    unit: "px" | "ratio",  // open set',
					'    limit: "min" | "max",',
					"    threshold: number,",
					"    value: number,",
					"    headroom: number,      // >= 0",
					"    measuredCount: number,",
					"    selector?: string,",
					"    shadowHostSelectors?: string[],  // as on an occurrence",
					"    structuralPath?: number[],",
					"    context?: object       // rule-specific; not a stable contract",
					"  },",
					"  wcagVersionScope?: {     // present only when the target WCAG version changed this outcome",
					'    target: "2.0" | "2.1" | "2.2",',
					"    removedSc: string[],",
					'    coercedFrom: "fail",',
					'    by?: "errata"         // 2.0 or 2.1: their errata count the criterion as always satisfied',
					"  },",
					"  ancestorWalkLimit?: {    // present only when a failed element is nested deeper than the engine walks up from it",
					"    limit: number,         // 10000: the ancestors read, the element included",
					"    occurrences: number,   // the fail-tier occurrences made cantTell-tier",
					'    coercedFrom?: "fail"   // no fail-tier occurrence was left, so the outcome went from fail to cantTell',
					"  },",
					"  excludedOccurrences?: {  // present only when the rule reported on elements left out with excludeSelectors",
					"    dropped: number,       // the occurrences dropped",
					'    coercedFrom?: "fail" | "cantTell" | "pass"  // the outcome changed; notApplicable when none was left',
					"  },",
					"  error?: string           // present when the rule did not complete, or the engine noted a change — see below",
					"}",
				]}
			/>
			<p>Notes on its fields:</p>
			<dl>
				<dt><code>outcome</code> and <code>outcomeNormalized</code></dt>
				<dd>
					Identical, except that <code>notApplicable</code> becomes <code>"inapplicable"</code> in{" "}
					<code>outcomeNormalized</code>. Both are provided so you can match either your own
					vocabulary or the engine's internal one.
				</dd>

				<dt>Manual rules (<code>type: "manual"</code>)</dt>
				<dd>
					<strong>Under the default <code>a11y</code> policy, they report <code>cantTell</code>{" "}
					rather than <code>fail</code>.</strong> If a manual rule's own logic would have said{" "}
					<code>fail</code>, the engine coerces it to <code>cantTell</code> and appends an
					explanatory note to <code>error</code>.
				</dd>
				<dd>
					This is enforced centrally, not something each rule has to remember:{" "}
					<code>policy.coerceManualFailToCantTell</code>, on by default under the <code>a11y</code>{" "}
					policy contract (see <a href={`${core}/docs/POLICY.md`}><code>POLICY.md</code></a>). Under
					this policy, <code>fail</code> is reserved for deterministic,{" "}
					<code>type: "automatic"</code> findings only.
				</dd>

				<dt><code>meta.normativeMappings</code></dt>
				<dd>
					How a check result ties back to a WCAG Success Criterion. See{" "}
					<a href="/conformance/wcag-mapping/">WCAG mapping</a> for how these roll up.
				</dd>
				<dd>
					An empty list means the rule has no formal mapping in this result. That doesn't say
					whether the rule is automatic or manual: read <code>type</code> for that.{" "}
					<code>aria-allowed-role</code>, for one, is automatic and has no WCAG mapping.
				</dd>
				<dd>
					<strong>The list is not WCAG-only.</strong> When the scan asks for another standard (
					<code>engineOptions.mappings</code>, or a standard's profile), each WCAG criterion is
					followed by that standard's corresponding requirement. For EN 301 549, that is the clause
					that restates it, one entry per version that includes the criterion:{" "}
					<code>{'{ standard: "EN 301 549", version: "V3.2.1" | "V4.1.1", requirement: "9.1.1.1", title, wcagSc: ["1.1.1"] }'}</code>
					.
				</dd>
				<dd>
					A rule may also cite WCAG's Understanding documents (<code>type: "Understanding"</code>).
					Filter on <code>standard</code>, and on the absence of <code>type</code>, before reading{" "}
					<code>requirement</code> as a Success Criterion. A composite's WCAG entry is always first.
					See <a href="/conformance/wcag-mapping/#en-301-549">EN 301 549</a>.
				</dd>

				<dt><code>rollupIds</code></dt>
				<dd>
					The composites in <code>rulesResults</code> that group this rule in this run, those
					reported because the selection named the rule on its own included. An empty list means
					the rule's findings appear in no rollup, so a consumer that reads only{" "}
					<code>rulesResults</code> never sees them. <code>heading-order</code>, for instance,
					belongs to no WCAG rollup.
				</dd>

				<dt><code>wcagVersionScope</code></dt>
				<dd>
					Present only when the run's target WCAG version turned this rule's <code>fail</code> into
					a <code>cantTell</code>. That means a rule mapped to SC 4.1.1 Parsing (
					<code>duplicate-id</code>): under 2.2, which removed that criterion, and under 2.0 and 2.1,
					whose 2023 errata count it as always satisfied for HTML and XML (<code>by: "errata"</code>).
				</dd>
				<dd>
					A profile whose standard keeps 4.1.1's text (<code>en301549-v3.2.1</code>, or a pack's
					profile with <code>keepsParsing</code>) is not coerced.
				</dd>
				<dd>
					<code>removedSc</code> lists the criteria concerned, <code>target</code> is the run's
					version, and <code>coercedFrom</code> is the outcome the rule itself reported. The
					occurrences are the rule's own, unchanged: nothing was dropped, only the conformance
					verdict was.
				</dd>
				<dd>
					Absent on every other result, and <strong>never</strong> reported through{" "}
					<code>error</code>: nothing went wrong. See{" "}
					<a href="/configuration/engine-options/#filtering-by-wcag-version">Filtering by WCAG version</a>.
				</dd>

				<dt><code>ancestorWalkLimit</code></dt>
				<dd>
					Core 1.16.0 and later. The engine reads every ancestor of an element, through shadow roots
					and slots, to tell whether something around it hides it. It reads up to 10,000 of them:
					far deeper than any browser renders.
				</dd>
				<dd>
					A fail on an element nested deeper is not certain, since an element the engine didn't
					read may hide it. Its occurrence becomes <code>cantTell</code>-tier, keeping its reason
					code, with <code>uncertainty.code: "not-computable"</code> and steps of the engine's own
					that ask whether the element is exposed.
				</dd>
				<dd>
					The rule's verdict on every other element stands. The outcome stays <code>fail</code>{" "}
					while one fail-tier occurrence is left, and becomes <code>cantTell</code> otherwise (
					<code>coercedFrom: "fail"</code>). Like <code>wcagVersionScope</code>, it is not reported
					through <code>error</code>: the rule completed.
				</dd>

				<dt><code>data</code></dt>
				<dd>
					Present only on a rule that reports something about the whole page, whatever its outcome.
					No core rule does. Like <code>data.details</code> on an occurrence, it is not a stable
					contract.
				</dd>

				<dt id="margin"><code>margin</code></dt>
				<dd>
					Present only on a rule that declares one in the catalog (
					<code>getChecksCatalog()[i].margin</code>, <code>{"{ measure, unit, limit, band? }"}</code>
					). It names the element that came closest to the threshold while meeting it. So a pass at
					4.52:1 against 4.5:1, or 0.4 px from cutting off text, can be told apart from a
					comfortable one.
				</dd>
				<dd>
					It is reported when at least one element met the rule's threshold and, if the declaration
					has a <code>band</code>, came within it. That includes <code>fail</code> and{" "}
					<code>cantTell</code> results when some elements passed. Text at 21:1 or a 48 px button is
					not close to anything, and no margin says so.
				</dd>
				<dd>
					<code>band.relative</code> is a fraction of the threshold. <code>contrast-minimum</code>,{" "}
					<code>contrast-enhanced</code> and <code>link-in-text-block</code>, with <code>0.1</code>,
					report a margin only for a ratio within 10% of the one needed: 4.5 to 4.95 against 4.5:1,
					3 to 3.3 against 3:1.
				</dd>
				<dd>
					<code>band.absolute</code> is an amount in <code>unit</code>.{" "}
					<code>target-size-minimum</code>, with <code>6</code>, reports a target only up to 30 px.{" "}
					<code>text-spacing-content-loss</code>, with <code>8</code>, reports a line only from 6 px
					inside its box's edge.
				</dd>
				<dd>
					A margin sits beside the outcome and is not a finding. It never adds, removes or changes
					an occurrence, and baselines, SARIF, JUnit and EARL ignore it.
				</dd>
				<dd>
					<code>limit</code> is <code>min</code> when the value must reach the threshold (contrast,
					size) and <code>max</code> when it must stay under it (overflow). <code>headroom</code> is
					how far inside, in <code>unit</code>: <code>value - threshold</code> for <code>min</code>{" "}
					and <code>threshold - value</code> for <code>max</code>, never negative.
				</dd>
				<dd>
					<code>threshold</code> is the one that element was judged against, which can differ
					between elements (3:1 for large text). Pixels are given to one decimal: CSS pixels and
					thresholds such as half a 15px font are fractional, and a display rounds them for people.
					A ratio is not rounded, as WCAG does not round contrast.
				</dd>
				<dd>
					A tie goes to the element first in document order, so a page gives the same margin every
					time. <code>measure</code> and <code>unit</code> are open sets that may grow in a minor
					release. <code>context</code> is rule-specific and, like <code>data.details</code>, not a
					stable contract.
				</dd>
				<dd>
					<code>getMargins(result)</code> returns every margin in a result as{" "}
					<code>{"[{ ruleId, ...margin }]"}</code>, sorted by <code>ruleId</code>. Of a cross-frame
					result, it returns every frame's, a child frame's with <code>frame</code>, the path to it.
				</dd>

				<dt><code>excludedOccurrences</code></dt>
				<dd>
					Elements left out with <code>excludeSelectors</code> (global, or the rule's own under{" "}
					<code>rules[ruleId]</code>) are skipped by every rule, and the engine holds a rule to it.
					An occurrence reported on such an element is dropped, however the rule found it: whether
					it names the element, a text node in it or only its selector. So is one on an element in
					the document of a frame inside an excluded area.
				</dd>
				<dd>
					Core's rules never report one. A pack's or a custom rule that walks the document itself
					and forgets <code>helpers.isExcluded</code> can. <code>dropped</code> counts them, and the
					same is noted in <code>error</code>, so the rule's author finds out.
				</dd>
				<dd>
					A result left with no occurrence found nothing outside those areas. It becomes{" "}
					<code>notApplicable</code>, since the engine can't tell whether the rest of the page passed
					or the rule had nothing to judge there.
				</dd>
				<dd>
					A result left with occurrences takes the outcome they say. A <code>fail</code> whose
					fail-tier occurrences were all dropped becomes <code>cantTell</code> while a cantTell-tier
					one is left, and <code>pass</code> when only pass-tier ones are. A <code>cantTell</code>{" "}
					left with only passes becomes <code>pass</code>.
				</dd>
				<dd>
					<code>coercedFrom</code> says what the rule said whenever the outcome changed. Absent when
					nothing was dropped, as on every scan without exclusions.
				</dd>

				<dt><code>error</code></dt>
				<dd>
					Present when the rule did not complete, or when the engine changed or ignored part of what
					the rule returned.
				</dd>
				<dd>
					A rule that threw, or returned something that is not a result, always surfaces as{" "}
					<code>outcome: "cantTell"</code> with <code>occurrences: []</code> and <code>error</code>{" "}
					set to the exception message. So <code>cantTell</code> with no occurrences and an{" "}
					<code>error</code> is how to tell a rule that did not complete. The engine never lets one
					broken rule crash the whole scan.
				</dd>
				<dd>
					Otherwise <code>error</code> holds the engine's notes, joined by <code>|</code> after any{" "}
					<code>error</code> the rule returned itself. Those results keep their other occurrences:
					the rule completed.
				</dd>
				<dd>
					The engine notes:
					<ul>
						<li>the manual-fail coercion above;</li>
						<li>an <code>outcome</code> or <code>severity</code> outside its set;</li>
						<li>a <code>type</code> that differs from its meta's;</li>
						<li>occurrences that are not objects (left out);</li>
						<li>
							a <code>policyOutcome</code> or <code>ruleSeverity</code> the rule returned (not taken:
							the engine sets both);
						</li>
						<li>an <code>uncertainty.code</code> outside the closed set;</li>
						<li>an <code>occurrenceOutcome</code> that is no tier;</li>
						<li>occurrences on excluded elements (dropped; see <code>excludedOccurrences</code>).</li>
					</ul>
				</dd>
				<dd>
					A result from core before 1.16.0 also noted here a <code>fail</code> that the 200-step
					ancestor walk stopped short of; see <code>ancestorWalkLimit</code>.
				</dd>

				<dt><code>occurrencesOmitted</code>, <code>occurrencesOmittedByOutcome</code></dt>
				<dd>
					Present only when <code>engineOptions.output.maxOccurrencesPerRule</code> kept fewer
					occurrences than the rule found (see <a href="#occurrence-cap">A capped result</a>). How
					many were left out, and how many of them are of each tier: <code>fail</code>,{" "}
					<code>cantTell</code>, <code>pass</code>, <code>notApplicable</code>, each only when there
					are some.
				</dd>

				<dt><code>occurrencesOmittedLeaningFail</code></dt>
				<dd>
					Only when there are some: the undecided occurrences left out whose <code>lean</code>{" "}
					points to fail. The lean-fail gates count them (<code>leanFailAs</code>,{" "}
					<code>matchBaseline</code>'s <code>leanFail</code>). <code>leaningFailures</code> lists only
					the kept ones.
				</dd>

				<dt><code>policyOutcome</code></dt>
				<dd>
					Present when the policy's <code>allowedOutcomes</code> doesn't allow the outcome the rule
					found. The result is then <code>cantTell</code>, with the rule's own outcome here and no{" "}
					<code>error</code>, so the reporters don't read it as a rule that did not complete.
				</dd>

				<dt><code>engineOptions</code></dt>
				<dd>
					The <em>resolved</em> options object, after locale and contrast defaults were applied, not
					literally what you passed in. Use it to confirm what a given rule actually saw, especially
					the resolved <code>locale</code> and <code>contrast.mode</code>/
					<code>contrast.rootCanvasFallback</code>.
				</dd>
				<dd>
					<code>contrast.rootCanvasFallback</code> is white when the caller gave none.{" "}
					<code>contrast.rootCanvasFallbackSet</code> says which: <code>true</code> for a color the
					caller gave, <code>false</code> for the default.
				</dd>
				<dd>
					It leaves out <code>messages</code>, the dictionaries the run translated with (a locale
					side file in the browser bundle, or your own strings). They are data, not a setting, and a
					copy on every result would make a scan tens of megabytes. <code>engine.locale</code> says
					which dictionary was used.
				</dd>
				<dd>
					Three more options are echoed as the rules saw them, so the result stays plain data that{" "}
					<code>JSON.stringify</code> and <code>structuredClone</code> (<code>postMessage</code>) can
					carry:
					<ul>
						<li><code>probes</code>, as the capped copy rules read;</li>
						<li>
							<code>customRules</code>, as <code>{"[{ id }]"}</code>: one entry per custom rule with
							an id, without its functions;
						</li>
						<li>
							<code>styleSheetTexts</code>, as <code>{"[{ href }]"}</code>: one entry per sheet
							given, without its text, since a page's CSS on every result would multiply it by the
							number of rules.
						</li>
					</ul>
				</dd>
			</dl>

			<h2 id="occurrence">An occurrence (<code>occurrences[i]</code>)</h2>
			<p>
				A <code>fail</code> always has at least one occurrence. A custom rule's <code>fail</code>{" "}
				that names no element gets one on the document element (<code>selector: "html"</code>,
				reason code <code>FAIL_WITHOUT_OCCURRENCE</code>).
			</p>
			<p>
				Otherwise occurrences are normally present only when <code>outcome</code> is{" "}
				<code>fail</code> or <code>cantTell</code>. A <code>pass</code> result has{" "}
				<code>occurrences: []</code>, since this engine does not enumerate the elements it passed,
				only the ones it flagged.
			</p>
			<p>
				The contrast rules are the exception: their <code>pass</code> carries one occurrence
				describing the scan (how much text was eligible and computable), with an empty{" "}
				<code>selector</code>. So a pass over no text can be told apart from a pass over a page of
				it.
			</p>
			<p>
				A <code>notApplicable</code> from core names no occurrence. When the contrast rules are{" "}
				<code>notApplicable</code> because no text had a computable background, they say how much
				text they looked at in the result's own <code>data.details</code> (
				<code>eligibleTextCount</code>, <code>computableTextCount</code>).{" "}
				<code>contrast-computable</code> reports each text it could not measure as{" "}
				<code>cantTell</code>.
			</p>
			<p>
				The difference between "checked, nothing to flag" and "could not check" is one this engine
				reports rather than hides. A pack's or custom rule that had nothing to judge may still attach
				a single occurrence saying why. Such an occurrence describes the scan, not an element, so its{" "}
				<code>selector</code> is empty.
			</p>
			<p>
				<strong>Do not read <code>occurrences.length</code> as a violation count without checking{" "}
				<code>outcome</code> first.</strong>
			</p>
			<CodeBlock
				lines={[
					"{",
					"  selector: string,",
					"  html: string,",
					"  structuralPath: number[] | null,",
					"  shadowHostSelectors?: string[],",
					"  summary: string,",
					"  hint: string,",
					"  i18n: { summaryKey: string, hintKey: string, params: object } | null,",
					'  occurrenceOutcome?: "fail" | "cantTell" | "pass",   // present when the rule graded its findings into tiers; "pass" marks one that passes',
					"  verdicts?: { [profile: string]: string },  // a scan of several profiles only",
					"  uncertainty?: {          // present only on a cantTell-tier occurrence",
					'    code: "not-computable" | "runtime-dependent" | "spec-only"',
					'        | "equivalence-unknown" | "judgement-required" | "out-of-scope",',
					"    needed?: string,       // what would settle the question",
					"    evidence?: object      // what the rule did establish, rule-specific",
					"  },",
					"  lean?: {                 // present only on a cantTell-tier occurrence, and only with evidence",
					'    toward: "pass" | "fail",',
					"    why: string,           // localized: what in the page points that way",
					"    signals: { signal: string, value: string | number | boolean | null }[],",
					"    caution?: string,      // localized: what could make it wrong",
					"    measured?: { agreed: number, cases: number, corpus?: string, coreVersion?: string },",
					"    i18n?: { whyKey?: string, cautionKey?: string, params?: object }",
					"  },",
					"  howToCheck?: {           // present only on a cantTell-tier occurrence, when the rule says",
					"    steps: string[],       // localized: what a person does, in order",
					"    passWhen: string,      // localized: what they see if it passes",
					"    failWhen: string       // localized: what they see if it fails",
					"  },",
					'  severity?: "minor" | "moderate" | "serious" | "critical",  // a fail- or cantTell-tier finding of a rule that grades them',
					'  ruleSeverity?: "minor" | "moderate" | "serious" | "critical",  // its rule\'s, when the applied profile gave another',
					"  severityBasis?: {        // with severity: which of the rule's severities the finding meets",
					"    key: string,",
					"    why: string,           // localized: why it has that severity",
					"    i18n?: { whyKey: string }",
					"  },",
					"  data?: {               // absent on manual-review's page-level finding",
					"    visibilityFilter?: { eligible?: boolean, targetSet: string, accEligible: boolean | null, reasons: string[] },",
					"    details?: object   // rule-specific, non-normative — see below",
					"  }",
					"}",
				]}
			/>
			<dl>
				<dt><code>selector</code></dt>
				<dd>
					A best-effort CSS selector built to resolve back to the flagged element (see{" "}
					<code>helpers.buildSelector</code> in <code>RULE_AUTHORING.md</code>). An id, test id,{" "}
					<code>name</code> or <code>aria-label</code> is the anchor only when no other element in
					the document has it, hidden, excluded and out-of-scope elements included, since{" "}
					<code>querySelector</code> resolves it against the whole document. Otherwise the selector
					is a path.
				</dd>
				<dd>
					A value longer than 256 characters is no anchor either, so a selector stays short whatever
					the page puts in an attribute. A control character in a value is escaped as CSS reads it (
					<code>\a </code> for a newline).
				</dd>
				<dd>
					It is not guaranteed unique in every DOM shape. An element in a shadow root is named within
					its own tree (<code>shadowHostSelectors</code> leads to it), and a very deep element's path is
					shortened from the top. On 255 test and real pages, 15 of 39,857 selectors did not name
					exactly their element, all of those kinds.
				</dd>
				<dd>
					For an element in a shadow tree, <code>selector</code> resolves inside its shadow root, and{" "}
					<code>shadowHostSelectors</code> says how to get there.
				</dd>
				<dd>
					One exception is a rule whose finding <em>is</em> an absent element.{" "}
					<code>page-title-present</code> reports a missing <code>&lt;title&gt;</code> with the
					selector of <code>&lt;head&gt;</code>, where it belongs (<code>&lt;html&gt;</code> without
					a <code>&lt;head&gt;</code>), and an <code>html</code> of{" "}
					<code>&lt;title&gt;(missing)&lt;/title&gt;</code>, which is not on the page.
				</dd>
				<dd>
					That <code>html</code> is a constant, so the fingerprint it feeds stays stable. But{" "}
					<strong>do not treat it as real markup without checking the rule reported something that
					exists</strong>.
				</dd>

				<dt><code>shadowHostSelectors</code></dt>
				<dd>
					Present only for an element inside a shadow tree: the selectors of the shadow hosts that
					lead to it, outermost first, each resolved in the tree that holds it. So{" "}
					<code>document.querySelector(s[0]).shadowRoot.querySelector(s[1])…shadowRoot.querySelector(selector)</code>{" "}
					finds the element.
				</dd>
				<dd>
					Two components with the same content give the same <code>selector</code> and differ here.
					Like <code>selector</code>, it is not part of a finding's identity.
				</dd>
				<dd>
					The <a href="/results-reports/html-report/">HTML report</a>,{" "}
					<a href="/results-reports/sarif-report/">SARIF</a> (<code>logicalLocations</code>),{" "}
					<a href="/results-reports/junit-report/">JUnit</a> and baseline entries show the two as one
					location: the hosts and then the selector, joined with <code>{" >>> "}</code> (
					<code>{"#card >>> img"}</code>).
				</dd>

				<dt><code>html</code></dt>
				<dd>
					An outer-HTML snippet of the flagged element, cut at 2,000 characters. Use it to show the
					element, and for an element in a shadow tree, read it beside{" "}
					<code>shadowHostSelectors</code>.
				</dd>
				<dd>
					For <code>&lt;html&gt;</code>, <code>&lt;head&gt;</code> and <code>&lt;body&gt;</code>,
					which hold the whole page, it is the start tag alone (<code>&lt;html class="x"&gt;</code>),
					so a page-level finding keeps its identity when other content changes.
				</dd>

				<dt><code>structuralPath</code></dt>
				<dd>
					The flagged element's sibling-index path from <code>documentElement</code> down to it
					(e.g. <code>[1, 0, 2]</code>). <code>[]</code> if the element <em>is</em>{" "}
					<code>documentElement</code>. <code>null</code> if it couldn't be determined, which
					includes every element inside a shadow tree: use <code>shadowHostSelectors</code> and{" "}
					<code>selector</code> there.
				</dd>
				<dd>
					A more robust element-identity mechanism than <code>selector</code> alone. It survives DOM
					changes a selector string wouldn't (an id or class rename, for instance), at{" "}
					<strong>the cost of not being usable as an actual CSS selector</strong>.
				</dd>

				<dt><code>summary</code></dt>
				<dd>
					Human-readable, already localized ("This button has no accessible name."). Page text it
					quotes (an id, a role, a label) is cut at 120 characters, and a list it quotes stops after
					five items with <code>…</code>.
				</dd>
				<dd>
					A decimal in it is written with the decimal separator of the language the message is in,
					not of its region: "2,85:1" in French, German and Spanish, "2.85:1" in English and
					Japanese. Core 1.18.0 and later.
				</dd>

				<dt><code>hint</code></dt>
				<dd>Human-readable remediation guidance, already localized.</dd>

				<dt><code>i18n</code></dt>
				<dd>
					The raw translation keys behind <code>summary</code>/<code>hint</code>, if you want to
					re-render them in a different locale yourself without re-running the scan.{" "}
					<code>null</code> if the occurrence didn't use key-based i18n.
				</dd>
				<dd>
					<code>params</code> keeps each value unformatted, a decimal with a point (
					<code>ratio: "2.85"</code>, a string). <code>data.details</code> and <code>metrics</code>{" "}
					keep numbers: only the message text follows the language.
				</dd>

				<dt><code>data.visibilityFilter</code></dt>
				<dd>
					Present on most occurrences: why the engine considered this element eligible (or not)
					under whichever eligibility model the rule used.
				</dd>
				<dd>
					<code>eligible</code> is that result. It is absent on the page-level findings of{" "}
					<code>bypass-blocks-present</code>, <code>html-lang-attr-present</code> and{" "}
					<code>page-title-present</code>.
				</dd>
				<dd>
					<code>targetSet</code> says which model produced it: <code>'dom'</code> is raw DOM/CSS
					visibility, for most rules; <code>'acc'</code> is accessibility-tree eligibility.{" "}
					<code>accEligible</code> mirrors <code>eligible</code> only when <code>targetSet</code> is{" "}
					<code>'acc'</code>, otherwise <code>null</code>. <code>reasons</code> is a list of
					machine-readable exclusion codes when <code>eligible: false</code>.
				</dd>

				<dt><code>data.details</code></dt>
				<dd>
					Rule-specific structured data (computed metrics, resolved references). It is{" "}
					<strong>non-normative</strong>: useful for building richer UI or debugging, but it never
					changes what <code>outcome</code>/<code>severity</code> mean. Its shape varies per rule;
					treat it as best-effort extra context, not a stable contract.
				</dd>
				<dd>
					The one exception is <code>data.details.reasonCode</code>, which <strong>is</strong>{" "}
					stable. It identifies <em>which</em> of a rule's findings this is, and together with{" "}
					<code>ruleId</code> and <code>html</code> forms the fingerprint baselines and SARIF are
					keyed on. A rule may gain a new reason code in a minor release, or split one by cause; see{" "}
					<a href={`${core}/docs/API_STABILITY.md#finding-identity`}>
						<code>API_STABILITY.md</code>
					</a>
					.
				</dd>
				<dd>
					A few other fields are stable too; see{" "}
					<a href="#stable-detail-fields">Stable detail fields</a>. Each rule's page lists the fields
					its findings carry, under “What a finding reports”.
				</dd>

				<dt><code>occurrenceOutcome</code></dt>
				<dd>
					Which tier this occurrence belongs to, on a rule that graded its findings into a confident{" "}
					<code>fail</code> tier and a needs-review <code>cantTell</code> tier. A rule reporting one
					tier only omits it; the result's own <code>outcome</code> is then the occurrence's tier.
				</dd>
				<dd>
					<code>occurrenceOutcome(check, occurrence)</code>, from <code>@surea11y/core</code>, gives
					the tier as every reporter reads it, either way. It gives <code>'pass'</code> for an
					occurrence of a passing check, and for an occurrence marked <code>'pass'</code> in a
					failing or undecided check. SARIF, JUnit, the HTML report and baselines don't count such
					an occurrence as a failure.
				</dd>
				<dd>
					An exhaustive <code>switch</code> on it needs a <code>'pass'</code> case. Before core
					1.16.0 it gave <code>null</code> for an occurrence of a passing check, and before 1.18.0
					the check's outcome for an occurrence marked <code>'pass'</code>.
				</dd>
				<dd>
					The outcome always agrees with the tiers, so SARIF, JUnit, EARL and baselines give one
					answer. Any <code>fail</code>-tier occurrence makes it <code>fail</code>, and a{" "}
					<code>fail</code> whose occurrences are all <code>cantTell</code>-tier is{" "}
					<code>cantTell</code>. Under the default policy, a manual rule is never <code>fail</code>.
				</dd>
				<dd>
					The engine settles a custom or pack rule that returns them at odds, and reads the tier it
					gives in any case (<code>'FAIL'</code> is <code>fail</code>). Any other value (
					<code>'bogus'</code>) is dropped, so the occurrence takes the rule's outcome, and the
					result's <code>error</code> says so.
				</dd>
				<dd>
					The reporters read a result stored before the engine did this by the same rule, under the
					policy its <code>engineOptions</code> record, and roll its WCAG rollups up again from what
					they read.
				</dd>

				<dt><code>uncertainty</code></dt>
				<dd>
					Why this finding could not be decided. See{" "}
					<a href="#uncertainty-codes">Uncertainty codes</a> below.
				</dd>

				<dt><code>lean</code></dt>
				<dd>
					Which way this undecided finding points, when the page gives evidence for one. See{" "}
					<a href="#leans">Leans</a> below.
				</dd>

				<dt><code>howToCheck</code></dt>
				<dd>
					How a person answers this undecided finding. See{" "}
					<a href="#how-to-check">How to check</a> below.
				</dd>

				<dt><code>severity</code>, <code>severityBasis</code>, <code>ruleSeverity</code></dt>
				<dd>
					The finding's own severity, on a failing or undecided finding of a rule that grades its
					findings, and which of its rule's levels it meets, with why. Absent elsewhere: the result's{" "}
					<code>severity</code> is then the finding's. See{" "}
					<a href="#severity-and-confidence-values">Severity and confidence values</a> below.
				</dd>
			</dl>

			<h3 id="stable-detail-fields">Stable detail fields</h3>
			<p>
				Besides <code>reasonCode</code>, these <code>data.details</code> fields are stable, so a
				report or pack can tell which kind of text, list, widget, link or message failed:
			</p>
			<ul>
				<li>
					the size and ratio fields of a contrast failure: <code>metrics.ratio</code>,{" "}
					<code>metrics.threshold</code>, and <code>typography</code>'s <code>fontSizePx</code>,{" "}
					<code>fontSizePt</code>, <code>fontWeight</code>, <code>isBold</code> and{" "}
					<code>isLargeText</code>;
				</li>
				<li>
					<code>element</code> in <code>list-children-valid</code> findings,{" "}
					<code>parentElement</code> in <code>listitem-parent-valid</code> findings and{" "}
					<code>role</code> in <code>aria-role-name-present</code> findings;
				</li>
				<li>
					the same <code>typography</code> fields on a <code>contrast-computable</code> finding, the
					text whose contrast could not be computed, with <code>isLargeText</code> by core's
					definition: 24px, or 14pt and bold (core 1.16.0 and later);
				</li>
				<li>
					<code>linkKind</code> in <code>link-name-quality</code> and{" "}
					<code>identical-links-same-purpose</code> findings, what the link is made of:{" "}
					<code>text</code>, <code>image</code>, <code>composite</code> or <code>svg</code> (core
					1.16.0 and later);
				</li>
				<li>
					<code>messageKind</code> in <code>live-region-announcements</code> findings, the kind of
					message the region declares it carries: <code>status</code>, <code>alert</code>,{" "}
					<code>log</code>, <code>progress</code> or <code>unknown</code>. It is read from the
					region's role and live-region attributes, never from its text (core 1.16.0 and later);
				</li>
				<li>
					<code>data.details.evidenceState</code> (core 1.15.0 and later), on a finding that shows
					only in a state the rule put the page in and took it out of before the browser painted. It
					names that state: <code>text-spacing</code>, on the findings of{" "}
					<code>text-spacing-content-loss</code> about cut-off, overlapping or scroll-locked text.
				</li>
			</ul>
			<p>
				<code>linkKind</code> and <code>messageKind</code> may gain values in a minor release. With{" "}
				<code>evidenceState</code>, a tool can put the page in that state again with{" "}
				<code>evidenceState()</code> to picture the finding, as the bindings'{" "}
				<code>.screenshots()</code> do.
			</p>

			<h3 id="uncertainty-codes">Uncertainty codes</h3>
			<p>
				A <code>cantTell</code> says the engine did not decide. <code>uncertainty</code> says{" "}
				<strong>why</strong>, from a closed vocabulary, so a consumer can branch on the reason
				rather than parse a summary string.
			</p>
			<p>
				It is present only on a <code>cantTell</code>-tier occurrence: a <code>fail</code>-tier one
				would be claiming the rule both decided and did not, so the engine drops it. An uncertainty
				whose <code>code</code> is not one of the codes below is left out too, and the rule's{" "}
				<code>error</code> names the code.
			</p>
			<DataTable
				label="Uncertainty codes"
				rowKey="id"
				columns={[
					{ key: "code", label: "code", width: "20%" },
					{ key: "meaning", label: "Meaning", wrap: true, width: "40%" },
					{ key: "shape", label: "Typical shape", wrap: true },
				]}
				rows={uncertaintyRows}
			/>
			<p>
				<code>needed</code> states, in one sentence, what would settle the question: the thing a
				reviewer has to go and check. <code>evidence</code> carries what the rule <em>did</em>{" "}
				establish, so the reviewer starts from the engine's work rather than repeating it. Its shape
				is rule-specific and, like <code>data.details</code>, not a stable contract.
			</p>
			<p>
				The <code>code</code> is stable. New codes may be added in a minor release, but an existing
				one does not change meaning. Branch on the codes you know and{" "}
				<strong>treat an unrecognised one as "needs review" rather than an error</strong>.
			</p>
			<p>
				Every automatic rule that can report <code>cantTell</code> carries this, and a test holds
				that line so a new one cannot arrive without it. The <code>out-of-scope</code> code is
				attached by the engine rather than by a rule, on the same occurrences that produce a
				result-level <code>wcagVersionScope</code>.
			</p>
			<p>
				Manual rules do not carry it: <code>judgement-required</code> is what{" "}
				<code>type: "manual"</code> already means, so repeating it per occurrence would say nothing
				the result does not.
			</p>

			<h3 id="leans">Leans</h3>
			<p>
				A <code>cantTell</code> can still point one way. <code>lean</code> says which, when the page
				gives evidence for it. <strong>The outcome stays <code>cantTell</code></strong>: a lean is
				advice, not a verdict, and nothing that reads outcomes or tiers changes because of it.
			</p>
			<dl>
				<dt><code>toward</code></dt>
				<dd>The answer the evidence makes likely.</dd>

				<dt><code>why</code></dt>
				<dd>What the evidence is.</dd>

				<dt><code>signals</code></dt>
				<dd>
					The facts the rule read, each a kebab-case name and a plain value, so a tool can show or
					weigh them.
				</dd>

				<dt><code>caution</code></dt>
				<dd>
					What could make the lean wrong, when that isn't plain from <code>uncertainty.needed</code>.
				</dd>

				<dt><code>measured</code></dt>
				<dd>
					Present once a lean has been counted against at least five cases with known answers: how
					many times it was right (<code>agreed</code>) out of how many (<code>cases</code>), which
					corpus they came from (<code>corpus</code>, with the date it was read) and which core
					counted them (<code>coreVersion</code>).
				</dd>

				<dt><code>i18n</code></dt>
				<dd>
					The keys and parameters of <code>why</code> and <code>caution</code>, as an occurrence's{" "}
					<code>i18n</code> does for <code>summary</code> and <code>hint</code>. <code>why</code> and{" "}
					<code>caution</code> themselves are in the scan's locale.
				</dd>
			</dl>
			<p>
				<a href={`${core}/docs/LEANS.md`}><code>LEANS.md</code></a> is the guide for people who read
				reports and build tools: which findings lean and why, how a lean is measured, and how far to
				trust one.
			</p>
			<p>
				<code>lean</code> is present only where the rule has evidence.{" "}
				<strong>Its absence is information too</strong>: only a person can judge this one. Like{" "}
				<code>uncertainty</code>, it is present only on a <code>cantTell</code>-tier occurrence. The
				engine drops one on a decided occurrence. It drops a malformed one (a <code>toward</code>{" "}
				other than <code>pass</code> or <code>fail</code>, or no <code>why</code>) without touching
				the finding.
			</p>
			<p>
				The counts in <code>measured</code> are per rule, reason code and direction, from the W3C ACT
				Rules test cases. The engine carries them, so a result from any entry point has them. A lean
				never counted, or counted on fewer cases, has none; there is no confidence number. No lean
				has one yet: the first count, in jsdom, saw 9 leans, none on five cases.
			</p>
			<p>
				The engine itself leans one finding. A rule mapped only to a criterion the target WCAG
				version removed, or that the 2023 errata count as satisfied, leans <code>pass</code> beside
				its <code>out-of-scope</code> uncertainty.
			</p>
			<p>
				<code>reviewGroupOf(check, occurrence)</code>, from <code>@surea11y/core</code>, says where
				an occurrence goes in a review: <code>'fail'</code>, <code>'leanFail'</code>,{" "}
				<code>'leanPass'</code> or <code>'open'</code> (only a person can judge). These are the
				groups of the <a href="/results-reports/html-report/">HTML report</a>.{" "}
				<code>leaningFailures(result, {"{ wcagOnly }"})</code> lists the findings that lean fail,
				those a gate with <code>leanFailAs</code> counts (
				<a href="/results-reports/junit-report/#options">JUnit</a>,{" "}
				<a href="/results-reports/sarif-report/#options">SARIF</a>).
			</p>
			<p>
				New leans arrive in minor releases, rule by rule, and a lean may be removed if measuring
				shows it is wrong too often. Treat a lean as present-or-absent advice,{" "}
				<strong>never as part of a finding's identity</strong>. It does not enter the fingerprint.
			</p>
			<p>
				A standard's mapping routes findings by their <code>data.details</code> (see{" "}
				<a href="/configuration/packs/#sending-findings-to-requirements">Sending findings to requirements</a>),
				and a lean sits outside them. So <code>skip-link</code> copies its lean's direction there as
				well: <code>data.details.lean</code> is <code>fail</code> or <code>pass</code>, the same as{" "}
				<code>lean.toward</code>, and is absent when the finding has no lean. Core 1.16.0, stable
				since 1.18.0.
			</p>
			<p>
				The field is stable. Which findings <code>skip-link</code> leans on, and which way, may still
				change in a minor release, as any lean may.
			</p>

			<h3 id="how-to-check">How to check</h3>
			<p>
				A <code>cantTell</code> hands a question to a person. <code>howToCheck</code> tells them how
				to answer it:
			</p>
			<dl>
				<dt><code>steps</code></dt>
				<dd>
					A few actions in order, starting from the element the finding names (“Tab to the
					element.”, “Watch whether the focus indicator stays on it.”).
				</dd>

				<dt><code>passWhen</code></dt>
				<dd>What they see if it passes.</dd>

				<dt><code>failWhen</code></dt>
				<dd>What they see if it fails, naming the criterion it fails.</dd>
			</dl>
			<p>
				Core has these for each reason code of every core rule that can report <code>cantTell</code>.
				They are kept with core's <a href="/conformance/procedures/">Test procedures</a> and
				published as the review dictionaries (<code>{"@surea11y/core/review/<locale>"}</code>). Each{" "}
				<code>cantTell</code>-tier occurrence gets its code's entry, in the scan's locale. A
				variant's finding (<code>variantOf</code>) gets its base rule's where it has none of its own.
			</p>
			<p>
				A pack rule may write them too, in English, and its pack's dictionaries may translate them
				(see <a href="/configuration/packs/#review-steps">How a person checks a cantTell</a>). Its
				findings get them when the packs are known, as <code>runDomRulesInPage</code> with{" "}
				<code>engineOptions.packs</code> and <code>addHowToCheck(result, {"{ packs }"})</code> know
				them.
			</p>
			<p>
				<code>howToCheck</code> is absent on a decided occurrence, on a custom rule's finding, on an
				override's (a custom or pack rule in <code>overriddenBuiltinIds</code>), and on a pack rule's
				that writes none.
			</p>
			<p>
				<strong>The steps are added after the scan, in Node, not by the engine in the page.</strong>{" "}
				The engine is injected into every page and frame a scan opens, and has no use for a thousand
				sentences no rule reads.
			</p>
			<p>
				<code>runDomRulesInPage</code> adds them to its result. A result from{" "}
				<code>runa11yCoreInPage</code> run in a page (a binding's, an extension's) comes back without
				them. <code>addHowToCheck(result)</code> returns a copy with them, and{" "}
				<code>howToCheckFor(ruleId, reasonCode, locale)</code> gives one finding's. Both read core's
				review dictionaries from disk, so they need Node.
			</p>
			<p>
				A binding whose code runs in a browser (Cypress) calls{" "}
				<code>applyHowToCheck(result, {"{ en, fr }"})</code> from{" "}
				<code>@surea11y/core/how-to-check</code>, with the dictionaries it imports from{" "}
				<code>{"@surea11y/core/review/<locale>"}</code>, and gets the same steps.{" "}
				<a href={`${core}/docs/BINDING_AUTHORS_GUIDE.md`}><code>BINDING_AUTHORS_GUIDE.md</code></a>{" "}
				shows how a binding does it.
			</p>
			<p>
				The <a href="/results-reports/html-report/">HTML report</a> (<code>renderHtmlReport</code>)
				adds them in Node to a result that comes without them. In the browser (
				<code>surea11y.report.js</code>) it shows those the result carries.
			</p>
			<p>
				A tool that shows a result in another language than the scan's passes{" "}
				<code>{"{ locale }"}</code> to <code>addHowToCheck</code> or <code>applyHowToCheck</code>:{" "}
				<code>{"addHowToCheck(result, { locale: 'de' })"}</code>, or a list of locales, most wanted
				first. The steps are given in it, those already there included, with English for any step
				the locale lacks. <code>renderHtmlReport</code> takes none.
			</p>
			<p>
				The steps assume a browser, its developer tools (the accessibility tree), a keyboard and, for
				some, a screen reader. Unlike <code>uncertainty.needed</code>, which says in one sentence
				what would settle the question, they say how to settle it. Like a lean, they are guidance,
				not part of a finding's identity, and their wording may improve in any release.
			</p>
			<p id="steps-that-name-the-case">
				<strong>Steps that name the case.</strong> A step, <code>passWhen</code> or{" "}
				<code>failWhen</code> may name what its finding found (core 1.15.0 and later).{" "}
				<code>{"{{name|text}}"}</code> reads as the finding's value for <code>name</code>, from its{" "}
				<code>i18n.params</code> or its <code>data.details</code>, and as <code>text</code> where it
				has none.
			</p>
			<p>
				So a step “Open the popup, which aria-haspopup says is a {"{{expectedRole|menu}}"}” reads
				“…is a listbox” on a finding whose details give <code>expectedRole: 'listbox'</code>. It
				reads “…is a menu” in <code>howToCheckFor</code>, which has no finding, and on a procedures
				page.
			</p>
			<p>
				A value is one line of at most 120 characters, and comes from the page: show it as text, as
				the HTML report does. <code>howToCheckFor(ruleId, code, locale, {"{ values }"})</code> fills
				them from the values given.
			</p>
			<p>
				<strong>A standard's own words.</strong> A pack's standard may give its own steps for a core
				rule's code (<code>standard.review</code>). A finding that only the standard's profiles ask
				about reads them in place of core's, in English, so a WAI-ARIA scan's question names
				WAI-ARIA, not WCAG 4.1.2. Where a WCAG profile asks too, in a scan of several, the finding
				reads core's.
			</p>

			<h3 id="questions-asked-once">Questions asked once</h3>
			<p>
				Many undecided findings can ask one question: forty links named "Read more" ask once whether they serve the same purpose. <code>questionGroups(result)</code> groups them (core 1.21 and later):
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"const { questionGroups } = require('@surea11y/core');",
					"",
					"for (const q of questionGroups(result)) {",
					"  console.log(q.ruleId, q.reviewGroup, `${q.occurrences.length} element(s)`);",
					"}",
				]}
			/>
			<p>
				Each group is <code>{"{ ruleId, reasonCode, reviewGroup, occurrences, frame? }"}</code>. Every undecided finding is in exactly one group, and the result itself doesn't change. The HTML report counts its questions this way.
			</p>
			<p>
				One answer usually fits a whole group, not always: an icon can decorate one place and carry meaning in another. Let a reader open a group and answer one element apart.
			</p>

			<h3 id="checks-as-tasks">Checks as tasks</h3>
			<p>
				A page with 28 images can ask 28 times whether an image's text is right. <code>reviewTasks(result)</code> turns the questions into a short list (core 1.22 and later). Image and contrast checks go in at most six tasks, and everything else in one entry per rule and lean:
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"const { reviewTasks } = require('@surea11y/core');",
					"",
					"for (const { task, ruleId, questions, complete } of reviewTasks(result)) {",
					"  const elements = questions.reduce((n, q) => n + q.occurrences.length, 0);",
					"  console.log(task || ruleId, `${elements}${complete ? '' : ' or more'} element(s)`);",
					"}",
				]}
			/>
			<p>
				Each entry is <code>{"{ task, ruleId, reviewGroup, questions, complete }"}</code>, and <code>questions</code> holds groups as <code>questionGroups</code> gives them. The result itself doesn't change.
			</p>
			<ul>
				<li><code>task</code> names the kind of check, such as <code>images-described</code> or <code>text-over-image</code>. It is <code>null</code> for a rule's own entry, which <code>ruleId</code> names.</li>
				<li>Each element still needs its own answer, so show how many an entry holds.</li>
				<li><code>complete</code> is <code>false</code> when a rule listed only some of its findings.</li>
			</ul>
			<p>
				All six tasks are in <a href="https://github.com/SureA11y/core/blob/main/docs/OUTPUT_SCHEMA.md#checks-as-tasks"><code>OUTPUT_SCHEMA.md</code></a> on GitHub.
			</p>

			<h2 id="composite-result">A composite result (<code>rulesResults[i]</code>)</h2>
			<p>
				Composites roll multiple atomic rules up to one WCAG Success Criterion (e.g.{" "}
				<code>wcag-1.1.1-non-text-content</code> rolls up 21 atomic rules). Under the profile of a
				standard with rollups of its own, there are also those, with the standard's wording as{" "}
				<code>title</code> and its name as <code>meta.standard</code>. Shape is the same envelope as
				a check result, with composite-specific <code>data.details</code>:
			</p>
			<CodeBlock
				lines={[
					"{",
					'  ruleId: string,              // e.g. "wcag-1.1.1-non-text-content"',
					'  outcome: "pass" | "fail" | "cantTell" | "notApplicable",',
					"  severity, confidence, type, title, description, meta, engineOptions, schemaVersion,  // as on a check result, except that",
					"                                // meta.normativeMappings names the criterion in a shorter form:",
					"                                // { standard, requirement, level }",
					"  occurrences: [],              // always empty — composites are rollups, not element-level findings",
					"  data: {",
					"    details: {",
					'      reasonCode: string,       // e.g. "composite.rollup.fail.anyFail"',
					"      standard?: string,        // a standard's own rollup only, with version and criterion",
					"      version?: string,",
					"      criterion?: string,",
					"      checksIds: string[],      // every atomic ruleId it rolls up, custom rules mapped to its criteria included",
					"      customChecksIds?: string[], // the custom rules among them; absent when none",
					"      restatesWcag?: string[],  // a standard's rollup that restates WCAG criteria (applicability: 'wcag'): those criteria",
					"      partial?: true,           // a standard's requirement its rules don't check in full (partial: true)",
					"      contributors: Array<{ testId: string, outcome: string, severity?: string | null, custom?: true, notSelected?: true,",
					"                            byReasonCode?: true, checkOutcome?: string, requirements?: string[] }>,",
					"      metrics: { failCount, cantTellCount, notApplicableCount, passCount, missingCount }",
					"    }",
					"  }",
					"}",
				]}
			/>
			<p>Rollup precedence is deterministic, in this order:</p>
			<ol>
				<li>
					<strong>Any contributor <code>fail</code> → composite <code>fail</code>.</strong>
				</li>
				<li>
					Else <strong>any <code>cantTell</code>, or a contributor rule that didn't run at all (
					<code>missingCount &gt; 0</code>) → composite <code>cantTell</code></strong>.
				</li>
				<li>
					Else <strong>all contributors <code>notApplicable</code> → composite{" "}
					<code>notApplicable</code></strong>, where the rules find every case the criterion applies
					to, and <code>cantTell</code> (<code>partialCoverage</code>) otherwise.
				</li>
				<li>
					Else <strong><code>pass</code></strong>, where the rules check all the criterion asks, and{" "}
					<code>cantTell</code> (<code>partialCheck</code>) otherwise.
				</li>
			</ol>
			<p>
				<strong>No WCAG criterion is listed as checked in full yet, so no WCAG rollup passes.</strong>{" "}
				See <a href="/conformance/wcag-mapping/">WCAG mapping</a> for what this means for an overall
				conformance claim.
			</p>
			<p>
				A standard's own rollup can judge a rule by its findings rather than whole (see{" "}
				<a href="/configuration/packs/">Packs</a>). Its contributor then says{" "}
				<code>byReasonCode: true</code>. <code>outcome</code> is the rule's outcome in this rollup (a{" "}
				<code>fail</code> whose findings all belong elsewhere is a <code>pass</code> here), and{" "}
				<code>checkOutcome</code> the rule's own.
			</p>
			<p>
				When the findings that count toward the rollup name which of its requirements they belong
				to, <code>requirements</code> lists them. The rollup's <code>meta.normativeMappings</code>{" "}
				then names those for that rule, not every requirement the rule checks.
			</p>
			<p>
				A WCAG rollup's rules are its own list and every rule of <code>engineOptions.customRules</code>{" "}
				that ran and maps to one of its criteria (through <code>meta.wcagSc</code> or a WCAG entry in{" "}
				<code>meta.normativeMappings</code>). Those are marked <code>custom: true</code> among the
				contributors and listed in <code>customChecksIds</code>, so a reader sees when a custom rule
				decided the outcome. A standard's own rollups keep their lists.
			</p>
			<p id="partly-checked">
				<strong>A partly checked criterion.</strong> A scan that names rules rather than criteria (
				<code>{"includeRuleIds: ['link-name-present']"}</code>) also gets the rollups of the criteria
				those rules check, when the selection doesn't select them itself (see{" "}
				<a href="/configuration/engine-options/#which-criteria-a-scan-reports">Which criteria a scan reports</a>
				).
			</p>
			<p>
				The precedence above decides them as any other: a failing rule fails the criterion, and
				rules the scan didn't select keep it from passing. Each of those is a contributor with{" "}
				<code>outcome: "missing"</code> and <code>notSelected: true</code>, counted in{" "}
				<code>missingCount</code>.
			</p>
			<p>
				When they are what makes the rollup <code>cantTell</code>, its <code>reasonCode</code> is{" "}
				<code>composite.rollup.cantTell.notSelectedChild</code>, and the{" "}
				<a href="/results-reports/html-report/">HTML report</a> says “Partly checked: 1 of 2 checks
				was not selected for this scan”. <code>composite.rollup.cantTell.missingChild</code> means a
				rule that didn't run for another reason, such as one the profile excludes (
				<code>engine.profileExcludes</code>), which is never marked <code>notSelected</code>.
			</p>
			<DataTable
				label="Rollup reason codes"
				rowKey="id"
				columns={[
					{ key: "code", label: "reasonCode", width: "40%" },
					{ key: "outcome", label: "Outcome", width: "16%" },
					{ key: "when", label: "When", wrap: true },
				]}
				rows={rollupReasonRows}
			/>

			<h2>Outcome values</h2>
			<DataTable
				label="Outcome values"
				rowKey="id"
				columns={[
					{ key: "outcome", label: "Outcome", width: "16%" },
					{ key: "meaning", label: "Meaning", wrap: true },
					{ key: "manual", label: 'Can appear on type: "manual"?', width: "22%" },
				]}
				rows={outcomeRows}
			/>
			<p>
				In core's built-in rules, <code>fail</code> is intentionally the narrowest, highest-bar
				outcome: reserved for deterministic, normative violations;{" "}
				<strong>chasing rule coverage must never dilute this</strong>.
			</p>

			<h2 id="severity-and-confidence-values">Severity and confidence values</h2>
			<h3 id="severity-scale">The severity scale</h3>
			<p>
				One scale serves every rule, so findings of different rules can be ranked against each
				other. A finding's severity is its impact on a person who relies on what the rule checks, if
				the finding is real.
			</p>
			<p>
				It is not how sure the rule is (that is <code>confidence</code>), the effort to fix it, how
				many elements share it, or the WCAG level of the criterion.
			</p>
			<DataTable
				label="The severity scale"
				rowKey="id"
				columns={[
					{ key: "severity", label: "Severity", width: "18%" },
					{ key: "impact", label: "Impact", wrap: true },
				]}
				rows={severityRows}
			/>
			<p>
				The same loss has the same severity in every rule. Where two levels are close, the one that
				fits the most affected group of users is chosen: screen reader, keyboard, low vision or
				cognitive.
			</p>
			<p>
				A finding whose loss the rule could not measure, such as text it did not read, takes the
				rule's worst level. Whether a loss is real at all is what <code>cantTell</code> says, not the
				severity.
			</p>

			<h3 id="severity-per-finding">A severity per finding</h3>
			<p>
				Every core rule grades its findings, and a pack's or custom rule may. Each failing or
				undecided finding then carries its own <code>severity</code> and a{" "}
				<code>severityBasis</code>: the level it meets (<code>key</code>) and why that level has that
				severity (<code>why</code>, in the scan's language). Each rule page lists its rule's levels
				under “Severity”.
			</p>
			<p>
				The result's <code>severity</code> is the highest among the findings of its own tier: its
				failures, or its questions when none fails. A composite takes the highest of its rules. So on
				a page, a result's severity can be lower than its rule's default.
			</p>
			<ul>
				<li>
					<code>text-spacing-content-loss</code> grades a line cut off only at the end of its last
					word <code>moderate</code>, other lost text <code>serious</code>.
				</li>
				<li>
					<code>contrast-minimum</code> grades text from 3:1 up to its threshold{" "}
					<code>moderate</code>, below 3:1 <code>serious</code>.
				</li>
			</ul>
			<p>
				A rule that lists at most so many findings counts those it left out in the result's severity
				too. <code>occurrenceSeverity(check, occurrence)</code>, from <code>@surea11y/core</code>,
				reads a finding's severity whether or not its rule grades them. <code>leaningFailures</code>{" "}
				gives each its <code>severity</code>.
			</p>
			<p>
				The rule catalog lists each rule's levels (<code>getChecksCatalog()</code>'s{" "}
				<code>severities</code>), so a tool can show them without a scan. Which rules grade their
				findings, and by what, may change in a minor release. A level's <code>key</code> keeps its
				meaning; the wording of <code>why</code> may improve in any release.
			</p>

			<h3 id="severity-and-confidence">The two fields</h3>
			<dl>
				<dt><code>severity</code></dt>
				<dd>
					<code>minor</code> &lt; <code>moderate</code> &lt; <code>serious</code> &lt;{" "}
					<code>critical</code>: the impact on a person, on the scale above, independent of{" "}
					<code>confidence</code>.
				</dd>
				<dd>
					A profile can give a rule another severity (a profile's <code>severity</code> in a
					standard or a pack's checklist). Under it the result and each finding show the profile's,
					and keep the rule's own as <code>ruleSeverity</code> (present only then), which the
					finding's <code>severityBasis</code> explains. The rollups take the profile's.
				</dd>
				<dd>
					In a scan of several profiles, it is the highest severity any profile that fails or asks
					about the rule gives it (the highest of all where none does), whatever order the profiles
					are listed in.
				</dd>

				<dt><code>confidence</code></dt>
				<dd>
					<code>low</code> &lt; <code>medium</code> &lt; <code>high</code>: how certain the engine is
					that a <code>fail</code>/<code>cantTell</code> verdict is correct.
				</dd>
			</dl>
			<p>
				Both are informational metadata for prioritization; neither changes <code>outcome</code>'s
				meaning.
			</p>
			<p>
				<strong>A <code>fail</code> is not always <code>confidence: "high"</code>, and that is not a
				contradiction.</strong> The outcome describes the decision procedure: it resolved the
				question without guessing. <code>confidence</code> describes the model that decision was
				made against.
			</p>
			<p>
				A handful of automatic rules decide deterministically against something that is itself an
				approximation: the curated WAI-ARIA role tables, the native-role mappings, an accessibility
				tree inferred from static markup. They report <code>medium</code>:
			</p>
			<ul>
				<li><code>aria-required-children</code></li>
				<li><code>aria-prohibited-children</code></li>
				<li><code>aria-required-parent</code></li>
				<li><code>aria-allowed-attr</code></li>
				<li><code>form-control-programmatic-label-present</code></li>
				<li><code>identical-iframes-same-purpose</code></li>
				<li><code>svg-image-text-alternative-present</code></li>
				<li><code>target-size-minimum</code></li>
				<li><code>text-spacing-content-loss</code></li>
			</ul>
			<p>
				<code>confidence</code> is on every result, so a consumer that wants only the most certain
				failures can gate on it directly. <code>policy.allowedConfidence</code> will not do it for
				you: a disallowed value is replaced with the rule's own <code>defaultConfidence</code> rather
				than changing the outcome (see <a href={`${core}/docs/POLICY.md`}><code>POLICY.md</code></a>).
			</p>

			<h2>Worked example</h2>
			<p>
				Scanning <code>&lt;img src="logo.png"&gt;</code> (no <code>alt</code>) and{" "}
				<code>&lt;button&gt;&lt;/button&gt;</code> (no accessible name), scoped to just those two
				rules via <code>runOnly: {"{ includeRuleIds: [...] }"}</code> (see{" "}
				<a href="/configuration/engine-options/">Engine options</a>). A bare array of rule ids does
				the same, in core 1.10.0 and later.
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"const result = runDomRulesInPage(",
					"  'https://example.test/',",
					"  null,",
					"  {},",
					"  { includeRuleIds: ['img-alt-present', 'button-name-present'] }",
					");",
				]}
			/>
			<CodeBlock
				lang="json"
				lines={[
					"{",
					'  "engine": {',
					'    "tag": "a11ycore",',
					'    "version": "1.22.0",',
					'    "schemaVersion": "1.0.0",',
					'    "locale": { "requested": "en", "resolved": "en", "reason": "ok" },',
					'    "wcagVersion": "2.2",',
					'    "environment": { "layout": false }',
					"  },",
					'  "url": "https://example.test/",',
					'  "title": "Example",',
					'  "timestamp": null,',
					'  "perfStats": null,',
					'  "contextSelector": null,',
					'  "contextMatch": null,',
					'  "checksResults": [',
					"    {",
					'      "ruleId": "button-name-present",',
					'      "outcome": "fail",',
					'      "severity": "serious",',
					'      "confidence": "high",',
					'      "type": "automatic",',
					'      "occurrences": [',
					"        {",
					'          "selector": "html > body > button",',
					'          "html": "<button></button>",',
					'          "structuralPath": [1, 1],',
					'          "summary": "This button has no accessible name.",',
					'          "hint": "Give the button visible text, or name it with aria-label, so screen reader users know what it does.",',
					'          "data": {',
					'            "visibilityFilter": { "eligible": true, "reasons": [], "targetSet": "acc", "accEligible": true },',
					'            "details": { "reasonCode": "name_missing" }',
					"          }",
					"        }",
					"      ]",
					"    },",
					"    {",
					'      "ruleId": "img-alt-present",',
					'      "outcome": "fail",',
					'      "severity": "serious",',
					'      "confidence": "high",',
					'      "type": "automatic",',
					'      "occurrences": [',
					"        {",
					'          "selector": "html > body > img",',
					'          "html": "<img src=\\"logo.png\\">",',
					'          "structuralPath": [1, 0],',
					'          "summary": "This <img> has no alt attribute.",',
					'          "hint": "Add an alt attribute that says what the image shows, or alt=\\"\\" if the image is purely decorative.",',
					'          "data": {',
					'            "details": { "reasonCode": "TEXT_ALTERNATIVE_MISSING" },',
					'            "visibilityFilter": { "eligible": true, "reasons": [], "targetSet": "acc", "accEligible": true }',
					"          }",
					"        }",
					"      ]",
					"    }",
					"  ],",
					'  "rulesResults": [',
					"    {",
					'      "ruleId": "wcag-1.1.1-non-text-content",',
					'      "outcome": "fail",',
					'      "severity": "serious",',
					'      "title": "Non-text content: text alternatives",',
					'      "occurrences": [],',
					'      "data": {',
					'        "details": {',
					'          "reasonCode": "composite.rollup.fail.anyFail",',
					'          "checksIds": ["area-alt-present", "img-alt-decorative", "img-alt-quality", "..."],',
					'          "contributors": [',
					'            { "testId": "area-alt-present", "outcome": "missing", "notSelected": true },',
					'            "...",',
					'            { "testId": "img-alt-present", "outcome": "fail", "severity": "serious" },',
					'            "..."',
					"          ],",
					'          "metrics": { "failCount": 1, "cantTellCount": 0, "notApplicableCount": 0, "passCount": 0, "missingCount": 20 }',
					"        }",
					"      }",
					"    },",
					"    {",
					'      "ruleId": "wcag-4.1.2-name",',
					'      "outcome": "fail",',
					'      "severity": "serious",',
					'      "title": "Name, role, value: accessible name",',
					'      "occurrences": [],',
					'      "data": {',
					'        "details": {',
					'          "reasonCode": "composite.rollup.fail.anyFail",',
					'          "metrics": { "failCount": 1, "cantTellCount": 0, "notApplicableCount": 0, "passCount": 0, "missingCount": 23 }',
					"        }",
					"      }",
					"    }",
					"  ],",
'  "overriddenBuiltinIds": [],',
					'  "skippedCustomRules": []',
					"}",
				]}
			/>
			<p>
				Trimmed for readability. The real result also includes <code>title</code>,{" "}
				<code>description</code>, <code>i18n</code>, <code>meta</code>, <code>engineOptions</code>{" "}
				and <code>schemaVersion</code> on every entry, per the full shape above, and every
				contributor of each rollup.
			</p>
			<p>
				<code>rulesResults</code> holds the criteria the two named rules check: 1.1.1 for{" "}
				<code>img-alt-present</code> and 4.1.2 for <code>button-name-present</code>, each{" "}
				<code>fail</code> because its rule failed. The other rules of those criteria weren't
				selected, so they are <code>missing</code> with <code>notSelected: true</code>. With no
				failing rule, the criteria would be <code>cantTell</code> (<code>notSelectedChild</code>),{" "}
				<a href="#partly-checked">partly checked</a>. Each check result's <code>rollupIds</code>{" "}
				names its rollup.
			</p>
		</>
	);
}
