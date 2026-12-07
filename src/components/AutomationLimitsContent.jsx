import React from "react";
import engine from "../data/engine.generated.json";
import { CodeBlock } from "./design-system/core/CodeBlock.jsx";
import { Callout } from "./design-system/feedback/Callout.jsx";
import {
	AtAGlance,
	CaseList,
	FacetBar,
	FacetExample,
	FindingExample,
	NextSteps,
	Statement,
	UnseenCriteria,
	WayCards,
	rule,
} from "./ArticleParts.jsx";

const { procedures } = engine;
const facetTotal = procedures.facets.full + procedures.facets.partial + procedures.facets.manual;
const example = procedures.example;
const exampleTotal = example.facets.full + example.facets.partial + example.facets.manual;

const caseLabels = { whyLabel: "Why a scan passes it", engineLabel: "How a tool can help" };

const inSurea11y = (...ids) => (
	<span className="article-ref">
		In surea11y:{" "}
		{ids.map((id, i) => (
			<React.Fragment key={id}>
				{i ? ", " : ""}
				{rule(id)}
			</React.Fragment>
		))}
	</span>
);

const presentRows = [
	{
		id: "link-text",
		case: "A link reads “Read more”",
		why: "The link has a name. Whether the name says where it leads is a judgment.",
		engine: (
			<>
				A tool can recognize generic phrases, in several languages, and ask about them instead of
				passing them.
				{inSurea11y("link-name-quality")}
			</>
		),
	},
	{
		id: "alt-text",
		case: <>An image's alt text is “image”, or a file name</>,
		why: "An alt attribute is there. Only someone looking at the image knows whether it describes it.",
		engine: (
			<>
				A tool can flag a file name or a placeholder word as a likely failure, and ask about the rest.
				{inSurea11y("img-alt-quality")}
			</>
		),
	},
	{
		id: "label-source",
		case: "A field's only label is its placeholder",
		why: "The field has a name. But the placeholder vanishes as soon as the user types.",
		engine: (
			<>
				A tool can ask whenever a field's name comes only from a placeholder, a title or hidden text.
				{inSurea11y("form-control-programmatic-label-quality")}
			</>
		),
	},
	{
		id: "errors",
		case: "A form says “Invalid input”, far from the field",
		why: "An error message exists. Whether it helps, and whether it is heard, is for a person.",
		engine: (
			<>
				A tool can check that the message is tied to the field, and ask whether it will be announced.
				{inSurea11y("invalid-field-error-message", "live-region-announcements")}
			</>
		),
	},
	{
		id: "contrast",
		case: "Text over a photo or a gradient",
		why: "A tool that reads CSS sees a color, not what is painted under the text.",
		engine: (
			<>
				In a real browser, a tool can measure what is painted. Where it can't, it should say so and
				name the cause, not guess a ratio.
				{inSurea11y("contrast-computable")}
			</>
		),
	},
];

const stateRows = [
	{
		id: "stateful-label",
		case: "A toggle always reads “Switch to dark mode”, even in dark mode",
		why: "Each state has a valid name. The mistake is in the change, and a scan reads one state.",
		engine: "No tool decides this. Scan each state, then check by hand that the name follows it.",
	},
	{
		id: "keyboard",
		case: "A dialog doesn't move focus into itself, or give it back",
		why: "A scan of a loaded page doesn't open the dialog or press a key.",
		engine: (
			<>
				A tool can check that widgets can be reached with Tab and that click handlers have a keyboard
				equivalent. What a key press does still needs a person.
				{inSurea11y("widget-keyboard-focusable", "click-handler-keyboard-operable")}
			</>
		),
	},
	{
		id: "focus-style",
		case: "A focus style that vanishes",
		why: "A focus style isn't drawn until a key puts focus there.",
		engine: (
			<>
				A tool can ask when a style sheet removes the outline and nothing replaces it.
				{inSurea11y("css-focus-indicator-suppressed")}
			</>
		),
	},
];

const unseenGroups = [
	{
		key: "watch",
		title: "Someone has to watch or listen",
		why: "Video, audio and flashing happen over time, not in the page's code.",
		ids: ["1.2.3", "1.2.4", "1.2.5", "2.3.1"],
	},
	{
		key: "interact",
		title: "It happens only when someone acts",
		why: "A key press, a gesture, a hover or a changed value. A scan never gives one.",
		ids: ["1.4.13", "2.1.2", "2.1.4", "2.5.1", "2.5.2", "2.5.4", "2.5.7", "3.2.1", "3.2.2"],
	},
	{
		key: "pages",
		title: "It compares pages",
		why: "Consistency across a site. A scan reads one page at a time.",
		ids: ["2.4.5", "3.2.3", "3.2.4", "3.2.6"],
	},
	{
		key: "understand",
		title: "It needs understanding",
		why: "Whether the order, the instructions or the task make sense to a reader.",
		ids: ["1.3.2", "1.3.3", "3.3.3", "3.3.4", "3.3.7"],
	},
];

const facetNotes = {
	"img-alt-attr-present": (
		<>
			Decided in full: {rule("img-alt-present")} fails an image without one.
		</>
	),
	"text-alternative-quality": "Decided in part: rules ask about suspicious text, a person judges the rest.",
	"decorative-null": "Decided by no rule: only a person can tell an image is purely decorative.",
};

export function AutomationLimitsContent() {
	return (
		<>
			<p>
				Automated accessibility testing is worth having, and it is not an audit. The real problem
				isn't that tools miss things. It's that a green scan doesn't say <em>what</em> it missed.
			</p>
			<p>
				This page explains what a scan can and can't decide, and how to plan the rest. It applies to
				any tool. Its examples come from surea11y, the open-source engine this site documents.
			</p>

			<AtAGlance
				id="at-a-glance"
				title="At a glance"
				columns={[
					{
						key: "can",
						title: "A scan can",
						items: [
							"find what is missing: alt text, a label, a page title;",
							"check what follows exact rules, such as unique ids;",
							"measure contrast, target size and text spacing;",
							"run on every change and catch regressions;",
							"point out what needs a person.",
						],
					},
					{
						key: "cannot",
						title: "A scan can't",
						items: [
							"tell whether a text says the right thing;",
							"press keys, hover, or open a dialog;",
							"watch a video or listen to audio;",
							"compare one page with another;",
							"tell you a page conforms to WCAG.",
						],
					},
				]}
			/>

			<h2 id="three-ways">Three ways a green scan misleads</h2>
			<p>
				A scan runs rules over the page's code and, in a real browser, its layout. The rules check
				WCAG's success criteria: the testable requirements of the Web Content Accessibility Guidelines. They
				are fast and exact, which is why they belong in CI. They still fall short in three ways.
			</p>
			<WayCards
				items={[
					{
						href: "#present-not-right",
						title: "Present, but not right",
						text: "It confirms that alt text exists, not that it describes the image.",
					},
					{
						href: "#one-state",
						title: "One state, no behavior",
						text: "It reads the page as it is. It never opens the dialog or presses a key.",
					},
					{
						href: "#no-rule",
						title: "Not looked at all",
						text: "Some criteria have no rule, and a green scan says nothing about them.",
					},
				]}
			/>
			<Statement>The third costs most, because it is silent.</Statement>

			<h2 id="present-not-right">Present, but not right</h2>
			<p>
				Most rules check that something is there, or measure it against a limit. In each case below,
				the check passes. Whether the result is right for a person is a judgment.
			</p>
			<CaseList rows={presentRows} {...caseLabels} />

			<h2 id="one-state">One state, no behavior</h2>
			<p>
				A scan reads the page as it is when it runs. Whatever happens only after a click, a key
				press or a submit is out of its sight.
			</p>
			<CaseList rows={stateRows} {...caseLabels} />
			<h3 id="scan-each-state">Scan each state that matters</h3>
			<p>Put the page in each state, then scan again. With surea11y and Playwright, for example:</p>
			<CodeBlock
				lines={[
					"await page.goto('https://example.com/account');",
					"const atLoad = await new A11yCoreBuilder({ page }).analyze();",
					"",
					"// Open the menu, then scan what it shows.",
					"await page.getByRole('button', { name: 'Menu' }).click();",
					"const menuOpen = await new A11yCoreBuilder({ page }).analyze();",
				]}
			/>
			<p>
				For dark mode and narrow screens, <code>.conditions()</code> does this for you. See{" "}
				<a href="/getting-started/playwright/">Playwright</a>. What a key press does still needs a
				person with a keyboard.
			</p>

			<h2 id="no-rule">What no rule looks at</h2>
			<p>
				This is a list, not an estimate. {procedures.criteriaWithoutRules.length} of the{" "}
				{procedures.criteria} WCAG 2.2 criteria at levels A and AA have no automated rule in surea11y{" "}
				{engine.version}. Most need something no scan of one loaded page has. For them, a scan's
				silence means nothing.
			</p>
			<UnseenCriteria
				locale="en"
				groups={unseenGroups}
				other={{ title: "Other", why: "Criteria no rule checks yet." }}
				level={(level) => `(${level})`}
			/>
			<p>
				A good tool lists them as work for a person, so the list doesn't live in someone's head.
				surea11y ships a procedure for each: see <a href="/conformance/procedures/">Test procedures</a>.
			</p>

			<h2 id="how-much">How much does automation catch?</h2>
			<p>
				Published percentages disagree, because they count different things. One way to count doesn't
				depend on a sample: split each criterion into <em>facets</em>, the separate things it asks,
				and mark how far rules can decide each one. surea11y publishes that breakdown for every
				criterion.
			</p>
			<h3 id="one-criterion">One criterion, broken down</h3>
			<p>
				{example.id} {example.title.en} has {exampleTotal} facets: {example.facets.full} decided in
				full, {example.facets.partial} in part, {example.facets.manual} by a person alone. Three of them:
			</p>
			<FacetExample locale="en" notes={facetNotes} />
			<h3 id="across-wcag">Across WCAG 2.2 A and AA</h3>
			<FacetBar
				labels={{
					full: "decided in full by rules",
					partial: "decided in part",
					manual: "decided by no rule",
				}}
				caption={`The ${facetTotal} facets of the ${procedures.criteria} criteria, in surea11y ${engine.version}.`}
			/>
			<p>
				{procedures.facets.partial + procedures.facets.manual} of {facetTotal} facets leave something to a
				person.{" "}
				{procedures.criteriaAllFull === 0
					? "No criterion is decided by rules alone."
					: `Only ${procedures.criteriaAllFull} criteria are decided by rules alone.`}
			</p>

			<h2 id="what-to-expect">What to expect from a tool</h2>
			<p>
				A tool that can't decide has three options: stay silent, guess, or say so. Only the last one
				is safe. Ask these questions of any tool, including this one:
			</p>
			<dl>
				<dt>Does it say when it can't decide?</dt>
				<dd>
					In a report, a silent pass looks just like a real one. In surea11y, a rule that can't
					decide reports <code>cantTell</code>: “a person has to decide this”.
				</dd>
				<dt>Does it say how to check?</dt>
				<dd>
					A question is only useful with the steps to answer it. In surea11y, each finding carries{" "}
					<a href="/results-reports/output-schema/#how-to-check">How to check</a> steps.
				</dd>
				<dt>Does it say what to look at first?</dt>
				<dd>
					Some evidence points one way. In surea11y, a finding{" "}
					<a href="/results-reports/output-schema/#leans">leans</a> toward pass or fail, so likely
					failures come first.
				</dd>
				<dt>Does it refuse to pass what it only partly checked?</dt>
				<dd>
					In surea11y, a criterion whose rules all pass, but don't cover all it asks, reads{" "}
					<code>cantTell</code>, not <code>pass</code>. See{" "}
					<a href="/conformance/wcag-mapping/">WCAG conformance mapping</a>.
				</dd>
			</dl>
			<h3 id="a-real-finding">What a good answer looks like</h3>
			<p>Here is one, for an image whose alt text is a file name.</p>
			<FindingExample
				locale="en"
				labels={{
					summary: "What it says",
					lean: "Which way it leans",
					steps: "How to check",
					pass: "It passes when",
					fail: "It fails when",
				}}
				summary={
					<>
						The text alternative of this <code>{"<img>"}</code>, "IMG_2041.jpg", looks like a file name.
					</>
				}
				lean="Likely fails: a file name, a web address or a generic word does not say what the image shows."
				caption={
					<>
						A real finding from surea11y's <a href="/sample-report.html">sample report</a>.
					</>
				}
			/>
			<Callout tone="unknown" title="A clean scan is not a conformance claim">
				<p>
					Zero failures means the checks that ran found nothing. The open questions, and what no rule
					checks, are still to do.
				</p>
			</Callout>

			<h2 id="with-a-person">What stays with a person</h2>
			<p>Some checks will always need a person, a keyboard, a screen reader and judgment:</p>
			<ul>
				<li>whether texts, labels and messages mean what they should;</li>
				<li>keyboard use: tab order, traps, focus in dialogs and menus;</li>
				<li>what a screen reader announces when the page changes;</li>
				<li>zoom to 400%, changed text spacing, forced colors;</li>
				<li>whether the page is understandable.</li>
			</ul>
			<p>
				Written steps make this work repeatable. surea11y ships them for every criterion, in five
				languages: see <a href="/conformance/procedures/">Test procedures</a>.
			</p>
			<Statement>Automation narrows the manual work. It doesn't remove it.</Statement>

			<h2 id="process">A process that uses both</h2>
			<ol>
				<li>
					Scan every change in CI, in the states that matter (<a href="/getting-started/">Getting started</a>).
				</li>
				<li>
					Fail the build only on new problems (<a href="/conformance/baseline/">Baseline / allowlist</a>).
				</li>
				<li>
					Review the questions, likely failures first (<a href="/results-reports/html-report/">HTML report</a>).
				</li>
				<li>Test by hand what no rule covers.</li>
				<li>Audit before a launch, after a redesign, or for a conformance statement.</li>
			</ol>

			<h2 id="next">Where to go from here</h2>
			<NextSteps
				items={[
					{
						key: "try",
						title: "Try it on your pages",
						children: (
							<p>
								surea11y is free and open source. It runs in your tests, in CI or from the command line,
								and says what it can't decide. See <a href="/getting-started/">Getting started</a>.
							</p>
						),
					},
					{
						key: "person",
						title: "Get a person for what no tool answers",
						children: (
							<p>
								I created and maintain surea11y, and I work in digital accessibility: audits, manual
								testing and training. Message me on{" "}
								<a href="https://www.linkedin.com/in/jorgerumoroso/">LinkedIn</a>.
							</p>
						),
					},
				]}
			/>
		</>
	);
}
