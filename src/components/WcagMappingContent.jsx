import React from "react";
import engine from "../data/engine.generated.json";
import { CodeBlock } from "./design-system/core/CodeBlock.jsx";
import { DataTable } from "./design-system/data/DataTable.jsx";
import { Callout } from "./design-system/feedback/Callout.jsx";

const core = "https://github.com/SureA11y/core/blob/main";
const pack = "/configuration/packs/#en-301-549-pack";

const precedenceRows = [
	{
		id: "fail",
		condition: (
			<>
				Any contributor <code>fail</code>
			</>
		),
		outcome: <code>fail</code>,
	},
	{
		id: "canttell",
		condition: (
			<>
				No <code>fail</code>, but any contributor <code>cantTell</code> or a listed contributor
				didn't run at all
			</>
		),
		outcome: <code>cantTell</code>,
	},
	{
		id: "na",
		condition: (
			<>
				Every contributor <code>notApplicable</code>, for a criterion whose rules find every case it
				applies to
			</>
		),
		outcome: <code>notApplicable</code>,
	},
	{
		id: "na-partial",
		condition: (
			<>
				Every contributor <code>notApplicable</code>, for any other criterion
			</>
		),
		outcome: (
			<>
				<code>cantTell</code> (<code>composite.rollup.cantTell.partialCoverage</code>)
			</>
		),
	},
	{
		id: "pass",
		condition: "Otherwise (all ran, none failed/cantTell, not all N/A), for a criterion whose rules check all it asks",
		outcome: <code>pass</code>,
	},
	{
		id: "pass-partial",
		condition: "Otherwise, for any other criterion",
		outcome: (
			<>
				<code>cantTell</code> (<code>composite.rollup.cantTell.partialCheck</code>)
			</>
		),
	},
];

export function WcagMappingContent() {
	return (
		<>
			<p>
				How individual rule results relate to a WCAG Success Criterion (SC), and what surea11y can
				and cannot tell you about overall conformance.
			</p>

			<h2>The three layers</h2>
			<dl>
				<dt>Atomic rules (<code>checksResults[]</code>)</dt>
				<dd>
					One normative decision each, such as "does this <code>&lt;img&gt;</code> have an{" "}
					<code>alt</code> attribute". The <a href="/rules/">rule catalog</a> lists every one.
				</dd>
				<dt>Facets</dt>
				<dd>
					A WCAG SC is usually bigger than any one rule can decide deterministically. Internally,
					each SC is broken into named "facets", tracked in <code>src/coverage/wcag-facets.js</code>.
					1.1.1 Non-text Content, for example, has facets like <code>img-alt-attr-present</code>,{" "}
					<code>text-alternative-quality</code> and <code>decorative-null</code>.
				</dd>
				<dt>Composite (WCAG-SC rollup) rules (<code>rulesResults[]</code>)</dt>
				<dd>
					A generated aggregate of every atomic rule mapped to one SC. It gives you one
					pass/fail/cantTell/notApplicable verdict per SC, instead of rolling up dozens of atomic
					results yourself. See{" "}
					<a href={`${core}/docs/RULE_CATALOG.md#composite-wcag-sc-rollup-rules-${engine.composites}`}>
						the full list
					</a>{" "}
					(<code>wcag-1.1.1-non-text-content</code>, for example, rolls up 21 atomic rules).
				</dd>
			</dl>
			<p>Each facet is marked with how much of it rules decide:</p>
			<dl>
				<dt><code>full</code></dt>
				<dd>A rule decides it with high confidence.</dd>
				<dt><code>partial</code></dt>
				<dd>A rule decides <em>part</em> of it; see each rule's own scope notes.</dd>
				<dt><code>manual</code></dt>
				<dd>No safe automated heuristic exists at all.</dd>
			</dl>
			<p>
				Run <code>npm run coverage</code> to regenerate <code>coverage/coverage-report.md</code>,
				the per-SC facet breakdown. Each facet of a criterion a rule evaluates also has a procedure:
				how a person assesses it by hand (core 1.15.0 and later). See{" "}
				<a href="/conformance/procedures/">Test procedures</a>.
			</p>

			<h2>How a composite's outcome is computed</h2>
			<p>Deterministic precedence, evaluated over that composite's atomic contributors:</p>
			<DataTable
				caption="Composite outcome precedence"
				rowKey="id"
				columns={[
					{ key: "condition", label: "Condition", wrap: true, width: "75%" },
					{ key: "outcome", label: "Composite outcome", width: "25%" },
				]}
				rows={precedenceRows}
			/>
			<h3 id="when-a-criterion-passes">When a criterion passes, and when it is not applicable</h3>
			<p>
				A criterion passes only when its rules check all it asks, as WCAG has it satisfied only when
				all of it is (core 1.14 and later). Rules that all passed say only that the parts they check
				are met.
			</p>
			<ul>
				<li>
					<a href="/rules/html-lang-attr-present/"><code>html-lang-attr-present</code></a> finds
					that <code>{'<html lang="fr">'}</code> names a language, not that the page is in French
					(3.1.1).
				</li>
				<li>
					<a href="/rules/page-title-present/"><code>page-title-present</code></a> finds that the
					page has a title, not that it describes the page (2.4.2).
				</li>
			</ul>
			<p>
				Such a criterion is <code>cantTell</code>, with the reason code{" "}
				<code>composite.rollup.cantTell.partialCheck</code>. The{" "}
				<a href="/results-reports/html-report/">HTML report</a> says it was partly checked: a person
				checks the rest.
			</p>
			<p>
				The criteria whose rules check all of them are listed in{" "}
				<code>src/coverage/complete-applicability.js</code> (<code>COMPLETE_CHECK</code>), each with
				the reason. None is listed yet. Each asks something the rules can't see: whether a text
				alternative, a label, a heading or a link's text says the right thing, or how content a
				script draws or changes meets it. <strong>So no WCAG composite passes yet.</strong>
			</p>

			<p>
				Likewise, a criterion is <code>notApplicable</code> only when its rules find every case it
				applies to:
			</p>
			<ul>
				<li>links, for 2.4.4 and 2.4.9;</li>
				<li>focusable elements, for 2.4.3 and 2.4.7;</li>
				<li>labelled components, for 2.5.3;</li>
				<li>markup, for 4.1.1.</li>
			</ul>
			<p>
				Form fields (1.3.5, 3.3.2) and pointer targets (2.5.8) are not on that list. A field made
				from an ARIA role, a field with no <code>autocomplete</code>, or an element that is a target
				only through a script can be on a page where those rules found nothing.
			</p>
			<p>
				For any other criterion, rules that all found nothing only say the cases they look for are
				absent. A script that redirects after a delay is a time limit (2.2.1) with no{" "}
				<code>{'<meta http-equiv="refresh">'}</code>. A passage in another language (3.1.2) need not
				carry a <code>lang</code>.
			</p>
			<p>
				In WCAG-EM's terms, "not present" needs every place the content could be to have been looked
				at. So such a criterion is <code>cantTell</code>, with the reason code{" "}
				<code>composite.rollup.cantTell.partialCoverage</code>.
			</p>

			<h3 id="reading-a-composite">Reading a composite</h3>
			<p>
				<strong>A composite <code>fail</code> is a real, deterministic violation. A composite{" "}
				<code>cantTell</code> whose contributors all passed (<code>partialCheck</code>) says every
				automated check for that criterion came back clean, and what is left is a person's to
				check.</strong>
			</p>
			<p>
				It is not a conformance claim on its own. The facet table (<code>coverage-report.md</code>)
				shows which parts of each criterion have automated coverage, and which a person checks.
				Show these as "checks passed, needs review" and "nothing found to check", never as passed.
			</p>
			<p>
				A composite's <code>data.details.contributors</code> array lists every atomic rule and its
				individual outcome (see <a href="/results-reports/output-schema/">Output schema</a>). Use it
				to see exactly which facets drove a <code>fail</code> or <code>cantTell</code>, rather than
				treating the composite as a black box.
			</p>

			<h3 id="custom-and-pack-rules-in-a-composite">Custom and pack rules in a composite</h3>
			<p>
				A custom rule (<code>engineOptions.customRules</code>) or a{" "}
				<a href="/configuration/packs/">pack</a>'s rule that ran counts toward the composite of each
				criterion it maps to, as a built-in rule does. It maps through <code>meta.wcagSc</code> or a
				WCAG entry in <code>meta.normativeMappings</code>. A failing one fails the composite.
			</p>
			<p>
				The composite marks a custom rule <code>custom: true</code> among its contributors and lists
				it in <code>data.details.customChecksIds</code>, since custom rules are not checked against
				the specs as the built-in ones are.
			</p>
			<p>
				An override of a built-in counts where its own mapping says: in its built-in's place when it
				maps to that criterion, nowhere when it maps to none (with a warning).
			</p>

			<h3 id="scans-that-name-rules">Scans that name rules</h3>
			<p>
				A scan can name rules rather than criteria: by id (
				<code>{"includeRuleIds: ['link-name-present']"}</code>), by a tag that isn't a WCAG tag, by{" "}
				<code>optInRules</code>, or as the best practices. It gets the composites of the criteria
				those rules check too. A criterion tag such as <code>wcag244</code> reports that criterion
				alone. See <a href="/configuration/engine-options/#which-criteria-a-scan-reports">Which criteria a scan reports</a>.
			</p>
			<p>
				The table above decides them. A failing rule fails the criterion. The rules the scan didn't
				select are contributors that didn't run, so the criterion is at best <code>cantTell</code>,
				partly checked:
			</p>
			<ul>
				<li>
					<code>reasonCode</code> is <code>composite.rollup.cantTell.notSelectedChild</code>;
				</li>
				<li>each such contributor is marked <code>notSelected: true</code>;</li>
				<li>
					the <a href="/results-reports/html-report/">HTML report</a> shows "Partly checked".
				</li>
			</ul>

			<h2>Targeting a conformance level (A / AA / AAA)</h2>
			<p>Name the WCAG version and level in <code>runOnly.wcag</code>:</p>
			<CodeBlock
				lang="js"
				lines={[
					"// WCAG 2.2 Level A and AA:",
					"runDomRulesInPage(url, null, {}, { wcag: { version: '2.2', level: 'AA' } });",
					"",
					"// The same, and the best-practice rules, which test no WCAG criterion:",
					"runDomRulesInPage(url, null, {}, { wcag: { version: '2.2', level: 'AA' }, bestPractices: true });",
				]}
			/>
			<p>
				A target runs the rules for every criterion in force in that version at that level and
				below. It goes by the level each criterion has in that version (<code>WCAG_CRITERIA</code>{" "}
				in <code>@surea11y/core/wcag</code>). So 4.1.1 Parsing is part of 2.0 and 2.1 targets and
				not of 2.2 ones.
			</p>
			<p>
				A target also sets the run's WCAG version and the level of the rollups reported. See{" "}
				<a href="/configuration/engine-options/#selecting-by-wcag-target-runonlywcag">Selecting by WCAG target</a>.
			</p>
			<p>
				Each entry of <code>WCAG_CRITERIA</code> also has the <code>id</code> W3C gives the
				criterion in WCAG 2.2 (<code>non-text-content</code>). Every WCAG mapping a rule carries
				links, for 2.1 and 2.2:
			</p>
			<ul>
				<li>its criterion's section in that version's Recommendation (<code>url</code>);</li>
				<li>its Understanding document (<code>understandingUrl</code>).</li>
			</ul>
			<p>
				The reporters use the Understanding document as a rule's help link when the rule has none
				of its own.
			</p>

			<h3 id="with-tags">With tags</h3>
			<p>
				The same targets can be spelled with level tags, in <code>runOnly.tags</code> (or{" "}
				<code>engineOptions.tags.include</code>):
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"// WCAG 2.0 A and AA. Both tags are required: they are not cumulative.",
					"runDomRulesInPage(url, null, {}, { tags: ['wcag2a', 'wcag2aa'] });",
				]}
			/>
			<p>
				<strong>Level tags do not nest, and this is the easiest thing to get wrong here.</strong> A
				rule carries one level tag per Success Criterion it maps to, and nothing more. A rule mapped
				only to an AA criterion is tagged <code>wcag2aa</code> and <em>not</em> <code>wcag2a</code>.
			</p>
			<p>
				So asking for <code>{"{ tags: ['wcag2aa'] }"}</code> on its own runs the 12 rules mapped to a
				2.0 AA criterion, not the 107 that make up a 2.0 A + AA target. List every level you mean,
				or use <code>runOnly.wcag</code>, which doesn't have the problem.
			</p>
			<p>
				<code>engineOptions.profile</code> does it for you too: <code>wcag20-aa</code>,{" "}
				<code>wcag21-aa</code>, <code>wcag22-aa</code> and the other WCAG versions and levels. See{" "}
				<a href="/configuration/engine-options/#conformance-profiles">Conformance profiles</a>.
			</p>
			<p>
				The same applies across WCAG versions: a criterion introduced in 2.1 or 2.2 carries only its
				own origin tag. So a full conformance target is a union of tag sets. See{" "}
				<a href="/configuration/engine-options/#filtering-by-wcag-version">Filtering by WCAG version</a>{" "}
				for the ready-made sets per version, including the one criterion WCAG 2.2 removed rather
				than added.
			</p>

			<h3 id="the-removed-criterion">The removed criterion</h3>
			<p>
				<strong>The removed criterion is handled for you.</strong> Every run resolves a target WCAG
				version and reports it back as <code>engine.wcagVersion</code>. It takes the first of:
			</p>
			<ol>
				<li><code>engineOptions.wcagVersion</code>;</li>
				<li>
					the <code>wcagVersion</code> of the <a href="/configuration/packs/">pack</a> profile the
					run applies;
				</li>
				<li>the version of <code>runOnly.wcag</code>;</li>
				<li>whatever your version tags imply;</li>
				<li><code>2.2</code>.</li>
			</ol>
			<p>
				Under a 2.2 target, a rule mapped only to SC 4.1.1 Parsing cannot report <code>fail</code>.
				It runs, reports its occurrences, and comes back <code>cantTell</code> with a{" "}
				<code>wcagVersionScope</code> field explaining the coercion.
			</p>
			<p>
				Under a 2.0 or 2.1 target it does the same, with <code>wcagVersionScope.by: "errata"</code>{" "}
				(core 1.14 and later). W3C's 2023 errata to those versions count 4.1.1 as always satisfied
				for content in HTML or XML.
			</p>
			<p>
				So no WCAG scan gates on 4.1.1. Only a profile whose standard keeps its text, one that says{" "}
				<code>keepsParsing: true</code> as <code>en301549-v3.2.1</code> does, still fails it.
			</p>

			<h3 id="composites-and-the-target-level">Composites and the target level</h3>
			<p>
				Composites, unlike atomic rules, <em>are</em> filtered cumulatively. The runner reads{" "}
				<code>engineOptions.wcagLevel</code>, else the level of <code>runOnly.wcag</code>, or the
				highest level named in <code>tags</code>. It drops every composite above it. So requesting{" "}
				<code>{"['wcag2a', 'wcag2aa']"}</code> returns no <code>rulesResults</code> entry for an
				AAA-only SC.
			</p>
			<p>
				<code>wcagLevel</code> (<code>'A'</code>, <code>'AA'</code> or <code>'AAA'</code>) is the one
				to set on a scan that names checks rather than a target. Every selected rule still runs, and
				only the criteria it reports are kept to that level. A scan of{" "}
				<code>contrast-computable</code> at <code>'AA'</code> reports 1.4.3 and not the AAA 1.4.6.
			</p>
			<p>
				The run records it as <code>engine.wcagLevel</code>. For the exact precedence, see{" "}
				<code>targetWcagLevelOf</code>/<code>isAllowedByTargetLevel</code> in{" "}
				<code>src/core/dom-runner.js</code>.
			</p>
			<p>
				Omit <code>tags</code> entirely (the default) and every rule at every level runs, with no
				composite suppression.
			</p>

			<h2 id="en-301-549">EN 301 549</h2>
			<Callout tone="note" title="Deprecated">
				<p>
					EN 301 549 moves to its own pack, <a href={pack}><code>@surea11y/pack-en301549</code></a>,
					and leaves core in 2.0.0, with its profiles, its <code>mappings</code> key and{" "}
					<code>@surea11y/core/en301549</code>. All of it works as before, with one{" "}
					<code>console.warn</code> per process.
				</p>
				<p>
					Pass the pack in <code>engineOptions.packs</code> to switch: the scan takes the same names
					from the pack, and <code>@surea11y/pack-en301549/public</code> has the table's exports. See{" "}
					<a href={`${core}/docs/API_STABILITY.md#deprecating-a-standard-a-profile-or-an-entry-point`}>how core deprecates a standard</a>.
				</p>
			</Callout>
			<p>
				Chapter 9 of EN 301 549 restates the WCAG Level A and AA Success Criteria as clauses
				numbered <code>9.</code> plus the criterion's own number: WCAG 1.4.3 is clause 9.1.4.3.
			</p>
			<p>
				When a scan asks for them, every atomic and composite result carries the clause for each of
				its criteria, after its WCAG entries in <code>meta.normativeMappings</code>. It carries one
				per version of the standard that includes that criterion.
			</p>
			<p>A scan asks for the clauses in one of these ways:</p>
			<ul>
				<li><code>engineOptions.mappings: ['en301549']</code>, for both versions;</li>
				<li><code>['en301549:V3.2.1']</code>, for one;</li>
				<li>by targeting an EN 301 549 profile, which adds the version it names.</li>
			</ul>
			<p>
				By default, results name WCAG only. See{" "}
				<a href="/configuration/engine-options/#other-standards-mappings">Other standards</a>.
			</p>
			<DataTable
				label="EN 301 549 versions"
				rowKey="version"
				columns={[
					{ key: "version", label: "Version", width: "20%" },
					{ key: "builtOn", label: "Built on", wrap: true },
					{ key: "differs", label: "Differs from the other in", wrap: true },
				]}
				rows={[
					{ version: "V3.2.1 (2021-03)", builtOn: "WCAG 2.1 A and AA, 50 criteria", differs: "Includes 9.4.1.1 Parsing" },
					{
						version: "V4.1.1 (2026-09)",
						builtOn: "WCAG 2.2 A and AA, 55 criteria",
						differs: "Adds 2.4.11, 2.5.7, 2.5.8, 3.2.6, 3.3.7, 3.3.8; 9.4.1.1 is void",
					},
				]}
			/>
			<p>
				Each clause entry also names the criterion it restates, as <code>{'wcagSc: ["1.4.3"]'}</code>.
				So a view grouped by criterion puts it under the right one, even on a rule mapped to
				several. Such views are <a href="/results-reports/junit-report/">JUnit</a>'s suites and the{" "}
				<a href="/results-reports/html-report/">HTML report</a>'s rollup. AAA criteria have no
				clause in either version.
			</p>
			<p>
				The catalogs name the clauses under the same options, so the clauses a criterion maps to can
				be read without running a scan:
			</p>
			<ul>
				<li>
					<code>{"getChecksCatalog({ mappings: ['en301549'] })"}</code>, in each entry's{" "}
					<code>normativeMappings</code>;
				</li>
				<li>
					composite entries returned by <code>{"getRulesCatalog({ mappings: ['en301549'] })"}</code>
					, as <code>meta.standardMappings</code>.
				</li>
			</ul>
			<p>
				The table is public as <code>@surea11y/core/en301549</code>, for tools that need the reverse
				view, such as which criteria a version requires that a scan did not cover:
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"const { EN301549_CLAUSES, en301549ClausesForSc } = require('@surea11y/core/en301549');",
					"",
					"Object.keys(EN301549_CLAUSES['V3.2.1']);  // the 50 WCAG 2.1 A and AA criteria V3.2.1 restates",
					"en301549ClausesForSc('2.5.8');            // [{ version: 'V4.1.1', clause: '9.2.5.8', title: 'Target size (minimum)' }]",
				]}
			/>
			<p>
				<strong>This is a correspondence between two published documents, not a conformance
				claim</strong>: a clause on a result says which EN 301 549 requirement that WCAG criterion
				is, nothing more. Which version a given law requires is outside the engine.
			</p>

			<h3 id="other-standards">Other standards</h3>
			<p>
				EN 301 549 is one entry in a registry of standards that the runner, the rule catalog and the
				reporters all read.
			</p>
			<p>
				A standard with verdicts of its own comes as a <a href="/configuration/packs/">pack</a>.
				That's a standard whose own rules check its requirements (a national standard such as RGAA,
				say), or an organisation's checklist. A pack is a package of its own outside core. A scan
				takes it in <code>engineOptions.packs</code>, and its entry joins the registry for that scan,
				with its own profiles, rules and rollups.
			</p>
			<p>
				A custom rule can name any standard in its own <code>normativeMappings</code>. But only
				registered standards (core's and the scan's packs') get a profile, a <code>mappings</code>{" "}
				switch, opt-in rules, rollups, or a place in SARIF, JUnit and the HTML report.
			</p>
			<p>
				How a standard is built into core itself is in{" "}
				<a href={`${core}/docs/WCAG_CONFORMANCE.md#adding-another-standard`}>
					<code>WCAG_CONFORMANCE.md</code>
				</a>
				, the contributor guide on GitHub.
			</p>

			<h2>What this engine cannot tell you</h2>
			<p>
				<strong>No automated tool, this one included, can certify full WCAG conformance.</strong>{" "}
				That's not a limitation specific to surea11y; it's inherent to WCAG itself. A meaningful
				fraction of Success Criteria need one of these:
			</p>
			<ul>
				<li>
					human judgment: is this alt text <em>accurate</em>, not just <em>present</em>; is this
					error message <em>understandable</em>;
				</li>
				<li>
					dynamic testing this engine's static-DOM-scan architecture cannot do at all:
					keyboard-trap detection, real layout and reflow at zoom.
				</li>
			</ul>
			<p>
				See <a href="/help/known-limitations/">Known limitations</a> for the full, explicit list of
				what's out of scope and why.
			</p>

			<h3 id="what-surea11y-can-give-you">What surea11y can give you</h3>
			<p>What surea11y <em>can</em> give you, honestly:</p>
			<dl>
				<dt>Failures only on real violations</dt>
				<dd>
					Core's built-in rules are written to <code>fail</code> only on a deterministic, normative
					violation of the standard and version you targeted, and to report <code>cantTell</code>{" "}
					when they can't be sure. By default that standard is WCAG.
				</dd>
				<dd>
					That is a design goal, not a guarantee. The{" "}
					<a href="/help/known-limitations/">known limitations</a> list edge cases where a rule can
					still be wrong. Each finding's occurrences show what it was decided on, and the{" "}
					<a href="/rules/">rule catalog</a> gives each rule's confidence. How accurate a custom
					rule, a pack rule or an override is depends on how it was written.
				</dd>
				<dt>WCAG failures only where WCAG fails</dt>
				<dd>
					Where only WAI-ARIA or the HTML content model is broken and the page's name, role and
					value survive it, the ARIA and HTML structure rules ask instead (<code>cantTell</code>,
					uncertainty <code>spec-only</code>; core 1.15.0 and later). So a WCAG failure never stands
					for a specification violation that WCAG doesn't count.
				</dd>
				<dd>
					To judge those findings by WAI-ARIA itself, run the{" "}
					<a href="/configuration/packs/#wai-aria-pack">WAI-ARIA pack</a>'s profile beside WCAG's.
				</dd>
				<dt>No swallowed uncertainty</dt>
				<dd>
					Every <code>cantTell</code> is an explicit flag for human review, not a swallowed
					uncertainty.
				</dd>
				<dt>No silent pass</dt>
				<dd>
					A composite never passes a criterion its rules check only in part. Where they all pass, it
					is <code>cantTell</code> (<code>composite.rollup.cantTell.partialCheck</code>). So a{" "}
					<code>pass</code> is never silent about a part no rule checks.
				</dd>
				<dt>A map of what's left</dt>
				<dd>
					The facet coverage table tells you exactly which parts of which SCs have zero automated
					coverage, and so what is left to a person. Core's{" "}
					<a href="/conformance/procedures/">test procedures</a> say how a person checks each of
					them, for every criterion a rule evaluates.
				</dd>
			</dl>

			<h3 id="which-rules-a-scan-runs">Which rules a scan runs</h3>
			<p>
				A rule for a requirement only another standard makes is opt-in: by default it runs only when
				you target that standard. See{" "}
				<a href="/configuration/engine-options/#opt-in-rules">Opt-in rules</a>.
			</p>
			<p>
				<code>engineOptions.optInRules</code> unlocks opt-in rules without removing the scan's
				profile or filters:
			</p>
			<ul>
				<li>
					with <code>optInRules: 'all'</code> and no profile or filter, the run covers every rule and
					targets no single standard;
				</li>
				<li>a list of tags unlocks only those opt-in groups;</li>
				<li><code>engine.optInRules</code> lists the tags whose rules ran;</li>
				<li>
					under a WCAG profile, an unlocked rule runs only when its tags match that profile, and the
					run still targets WCAG.
				</li>
			</ul>
			<p>
				So among core's rules, a scan with a WCAG target runs only those for the target's criteria,
				plus the best-practice rules if you add them.
			</p>
			<p>
				A best-practice rule names no criterion. It can still report <code>fail</code> where what it
				finds is itself a barrier, such as an empty heading (
				<a href="/rules/empty-heading/"><code>empty-heading</code></a>); no WCAG composite counts it.
			</p>
			<p>
				A custom rule, an override or a pack rule without an opt-in tag runs when the selection
				includes it. It can then report a <code>fail</code> for a check of its own that WCAG doesn't
				require.
			</p>

			<h3 id="what-a-clean-result-means">What a clean result means</h3>
			<p>
				Composites with no <code>fail</code> across every SC at your target level mean:{" "}
				<em>every automatable check for that level came back clean.</em> It is the automatable
				subset of conformance, stated precisely. It is not a substitute for the manual review WCAG
				itself requires.
			</p>
		</>
	);
}
