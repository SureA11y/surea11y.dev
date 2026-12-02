import React from "react";
import rules from "../data/rules.generated.json";
import { DataTable } from "./design-system/data/DataTable.jsx";
import { ResultBadge } from "./design-system/results/ResultBadge.jsx";

const familyRows = [
	{ id: "present", ruleId: <code>img-alt-present</code>, family: <code>img</code>, intent: <code>present</code>, type: "automatic" },
	{ id: "quality", ruleId: <code>img-alt-quality</code>, family: <code>img</code>, intent: <code>quality</code>, type: "manual" },
	{ id: "decorative", ruleId: <code>img-alt-decorative</code>, family: <code>img</code>, intent: <code>decorative</code>, type: "manual" },
];

export function RuleOrganizationContent() {
	return (
		<>
			<p>
				This page describes how the {rules.length} rules in the <a href="/rules/">catalog</a> are
				structured. It helps you make sense of a result, or find the rule you're looking for. It
				reflects what exists in the ruleset, not an abstract design.
			</p>

			<h2>Automatic vs. manual</h2>
			<p>
				Every rule's <code>type</code> is one of two kinds. The difference is what the rule is{" "}
				<em>capable of deciding</em>, not which outcome it happens to report.
			</p>
			<dl>
				<dt>automatic</dt>
				<dd>
					Decides deterministically, with no heuristics and no guessing. It can report{" "}
					<code>fail</code>. It still reports <code>cantTell</code> in the situations listed below.
				</dd>
				<dt>manual</dt>
				<dd>
					Signals that a person has to decide: the rule can't decide whether what it found is a
					problem. It reports <code>cantTell</code> or <code>notApplicable</code>, and{" "}
					<code>pass</code> only when it finds the answer that needs no judgment. It never reports{" "}
					<code>fail</code>.
				</dd>
			</dl>

			<h3 id="automatic-rules-that-report-canttell">When an automatic rule reports cantTell</h3>
			<ul>
				<li>
					A real violation exists, but doesn't on its own show that the mapped WCAG criterion
					fails. This is an ARIA author requirement, or the HTML content model, where the exposed
					name, role and value still survive. The ARIA and HTML structure rules mark it with
					uncertainty <code>spec-only</code>.
				</li>
				<li>
					The rule decides that a best practice is broken, claims no Success Criterion, and what it
					found need not harm anyone: the role or element still reaches assistive technology as it
					is. Examples: <code>aria-allowed-role</code>, <code>landmark-role-name-present</code>,
					tagged best-practice.
				</li>
				<li>
					The rule can only confirm that a mechanism is <em>present</em>. Whether what's present is
					valid belongs to a sibling rule: <code>aria-required-children</code> is paired with{" "}
					<code>aria-prohibited-children</code>.
				</li>
				<li>
					The rule can't decide without a guess, so it asks instead of failing. The cases are
					listed below.
				</li>
				<li>
					The rule throws. It's reported as <code>cantTell</code>, as a safety net.
				</li>
			</ul>
			<p>The cases where a rule asks instead of guessing:</p>
			<ul>
				<li>
					a name that may come from a closed shadow root, from <code>ElementInternals</code> the
					engine can't read, or from content nested too deep to read (the{" "}
					<code>*-name-present</code> rules);
				</li>
				<li>text that may be clipped or overlap once spaced (<code>text-spacing-content-loss</code>);</li>
				<li>
					an orientation media block that turns an element other than the page's content (
					<code>css-orientation-lock</code>);
				</li>
				<li>
					a placeholder below its ratio whose colors can't be told to be the page's or the
					browser's, or a lone character standing in for its control's name below its ratio (
					<code>contrast-minimum</code>);
				</li>
				<li>
					a color or size that can't be computed (the contrast rules,{" "}
					<code>target-size-minimum</code>).
				</li>
			</ul>

			<h3 id="when-a-manual-rule-reports-pass">When a manual rule reports pass</h3>
			<p>
				<a href="/rules/landmark-unique/"><code>landmark-unique</code></a> can't decide whether two
				landmarks sharing a name are a problem: the APG allows it when their content is identical.
				So that is <code>cantTell</code>. But "every name differs" is a fact, so that is{" "}
				<code>pass</code>.
			</p>
			<p>
				A rule that asks a person to judge every target it finds never reports <code>pass</code>.
				Whether an image's text alternative is accurate is one such question.
			</p>
			<p>
				A manual rule that asks only where a heuristic finds a sign, and finds none, reports{" "}
				<code>notApplicable</code>, not <code>pass</code>. It applies only to what its heuristic
				flags, and finding nothing there doesn't show that all is well.
			</p>
			<p>
				<a href="/rules/image-redundant-alt/"><code>image-redundant-alt</code></a> looks for alt text
				that repeats the text next to the image. Finding none says nothing about whether the alt text
				is right. These rules work the same way:
			</p>
			<ul>
				<li><a href="/rules/form-control-label-quality/"><code>form-control-label-quality</code></a></li>
				<li><a href="/rules/password-paste-enabled/"><code>password-paste-enabled</code></a></li>
				<li><a href="/rules/scrollable-region-focusable/"><code>scrollable-region-focusable</code></a></li>
				<li><a href="/rules/image-of-text/"><code>image-of-text</code></a></li>
			</ul>

			<h3 id="best-practice-rules">Best-practice rules</h3>
			<p>
				A rule tagged best-practice claims no Success Criterion. It still reports <code>fail</code>{" "}
				when what it decides is itself a barrier. An empty heading is announced as a heading with
				nothing in it (<a href="/rules/empty-heading/"><code>empty-heading</code></a>, as W3C's ACT
				rule for it reports it).
			</p>
			<p>
				Its <code>fail</code> says the rule's own expectation is not met, not that a criterion is:
				no WCAG rollup counts it. Where the finding may harm no one, it reports{" "}
				<code>cantTell</code> instead, as above.
			</p>

			<h3 id="two-kinds-of-canttell">Two kinds of cantTell</h3>
			<p>
				<strong>A manual rule reporting <code>cantTell</code> is not the same event as an automatic
				rule reporting <code>cantTell</code>, even though the value is identical.</strong> The
				automatic rule has decided and tells you what it found. The manual rule tells you the
				question isn't decidable from markup at all.
			</p>
			<p>
				Either way, a core rule's <code>cantTell</code> says how to answer it (
				<code>howToCheck</code>). Some also say which way the page's evidence points (
				<code>lean</code>). See <a href="/results-reports/output-schema/#leans">Leans</a>. For the
				full outcome, severity and confidence reference, see{" "}
				<a href="/results-reports/output-schema/">Output schema</a>.
			</p>

			<h2>How rule IDs are structured</h2>
			<p>
				A rule id is generally <code>&lt;family&gt;-&lt;intent&gt;</code>: which elements or
				mechanism the rule targets, then what question it asks about them. The image-alternatives
				family (WCAG 1.1.1) is the clearest example:
			</p>
			<DataTable
				label="Rule ID examples"
				rowKey="id"
				columns={[
					{ key: "ruleId", label: "Rule ID", mono: true },
					{ key: "family", label: "Family", mono: true },
					{ key: "intent", label: "Intent", mono: true },
					{ key: "type", label: "Type" },
				]}
				rows={familyRows}
			/>
			<dl>
				<dt><code>present</code></dt>
				<dd>Verifies a required mechanism exists. Typically automatic.</dd>
				<dt><code>quality</code></dt>
				<dd>Verifies appropriateness, correctness, or meaningfulness. Always manual.</dd>
				<dt><code>decorative</code></dt>
				<dd>Verifies correct treatment of purely decorative content. Always manual.</dd>
			</dl>
			<p>
				Intent determines whether a rule <em>can</em> be automatic. "Is something present" is often
				decidable from markup alone; "is it good" almost never is.
			</p>
			<p>
				This is also the logic behind the <strong>Related rules</strong> links on each rule page.
				Rules sharing a family (everything before the last <code>-</code> segment of the id) are
				grouped there.
			</p>
			<p>
				The ruleset spans dozens of families beyond <code>img</code>: <code>aria-*</code>,{" "}
				<code>contrast-*</code>, <code>dialog-*</code>, <code>iframe-*</code>, <code>label-*</code>,{" "}
				<code>link-*</code>, <code>list-*</code>, <code>landmark-*</code> and more. The{" "}
				<a href="/rules/">catalog</a> is the current, generated list.
			</p>
			<p>
				Rules never mix families: each one queries one kind of element, with helpers suited to it.
				That's why the ruleset has {rules.length} narrow rules rather than a dozen broad ones.
			</p>
			<p>
				Two checks that differ in what they decide, what they target, or what WCAG facet they cover
				stay separate rules. So a result never has to be untangled after the fact to say what was
				found.
			</p>

			<h2>WCAG facets</h2>
			<p>
				A WCAG Success Criterion is usually bigger than any one rule can decide deterministically.
				Internally, each criterion is broken into named "facets".
			</p>
			<p>
				For 1.1.1 Non-text Content, the facets include whether an <code>alt</code> attribute is
				present, whether its text is meaningful, and whether decorative images are correctly marked
				null. A rule maps to one or more facets. Several rules often cover different facets of the
				same criterion, as the img-alt family above does for 1.1.1.
			</p>
			<p>
				This matters when reading a composite (WCAG-SC rollup) result. A composite passes only when
				its rules check everything the criterion asks, and none does yet. So where every automated
				check for a criterion comes back clean, the composite is{" "}
				<ResultBadge lang="en" state="unknown" size="sm" />, partly checked:{" "}
				<strong>the facets its rules cover are met, and a person checks the rest</strong>.
			</p>
			<p>
				See <a href="/conformance/wcag-mapping/">WCAG conformance mapping</a> for the three layers
				(atomic rules, facets, composites) and how a composite's outcome is computed. Each facet of a
				criterion a rule evaluates has a procedure: how a person checks it by hand. See{" "}
				<a href="/conformance/procedures/">Test procedures</a>.
			</p>
		</>
	);
}
