import React from "react";
import { Band, OutcomeCards, PackageCards, ExampleFinding } from "./HomeParts.jsx";
import rules from "../data/rules.generated.json";

const core = "https://github.com/SureA11y/core/blob/main";

const packages = [
	{ id: "playwright", want: "Add accessibility checks to Playwright tests", install: <><code>@surea11y/playwright</code> + <code>@surea11y/core</code></> },
	{ id: "puppeteer", want: "Add accessibility checks to Puppeteer tests", install: <><code>@surea11y/puppeteer</code> + <code>@surea11y/core</code></> },
	{ id: "selenium", want: "Add accessibility checks to Selenium tests", install: <><code>@surea11y/selenium</code> + <code>@surea11y/core</code></> },
	{ id: "cypress", want: "Add accessibility checks to Cypress tests", install: <><code>@surea11y/cypress</code> + <code>@surea11y/core</code></> },
	{ id: "webdriverio", want: "Add accessibility checks to WebdriverIO tests", install: <><code>@surea11y/webdriverio</code> + <code>@surea11y/core</code></> },
	{ id: "test-matchers", want: "Assert accessibility in Jest/Vitest component or unit tests", install: <><code>@surea11y/test-matchers</code> + <code>@surea11y/core</code></> },
	{ id: "cli", want: "Scan pages from a terminal or CI pipeline, as static HTML or in Chromium", install: <code>@surea11y/cli</code> },
	{ id: "pack-en301549", want: "Check against EN 301 549, the European standard, with any of the above", install: <><a href="/configuration/packs/#en-301-549-pack"><code>@surea11y/pack-en301549</code></a> + <code>@surea11y/core</code></> },
	{ id: "pack-wai-aria", want: "Check ARIA against WAI-ARIA 1.2 itself, beside WCAG or on its own", install: <><a href="/configuration/packs/#wai-aria-pack"><code>@surea11y/pack-wai-aria</code></a> + <code>@surea11y/core</code></> },
	{ id: "pack-own", want: "Check against your own rules, profiles or standard, public or internal", install: <>A pack of your own: see <a href="/configuration/packs/#writing-a-pack">Writing a pack</a></> },
	{ id: "core", want: "Run the engine against a DOM you already have", install: <code>@surea11y/core</code> },
	{ id: "core-build", want: "Build your own tool on the engine: a CLI, an extension, a dashboard, a report generator", install: <code>@surea11y/core</code> },
];

/* The hero's figures: a big value and what it counts. */
export const heroStats = [
	{ value: rules.length, label: "accessibility rules" },
	{ value: "60", label: "W3C ACT rules checked against W3C's test cases", href: "#checked-against-the-act-corpus" },
	{ value: "957", label: "W3C test cases, no false positives", href: "#checked-against-the-act-corpus" },
];

/* Caption of the hero's terminal. */
export function HeroTerminalCaption() {
	return (
		<>
			An excerpt of real output: the CLI scanning the example page from{" "}
			<a href="/getting-started/">Getting Started</a>.
		</>
	);
}

export function OverviewLead() {
	return (
		<>
			<p>
				<a href="https://github.com/SureA11y/core">@surea11y/core</a> is an <strong>accessibility testing engine</strong>.
				You run it in your test suite, in CI, or from the command line.
			</p>
			<p>
				It implements the W3C's{" "}
				<a href="https://www.w3.org/TR/act-rules-format/">ACT Rules Format</a> and is checked
				against ACT's own published test cases. When it can't be sure of a case, it
				says so, and tells you how to check it yourself.
			</p>
			<p>
				<em>Sure</em> means certain about what is known, and honest about what isn't.
			</p>
		</>
	);
}

export function OverviewContent() {
	return (
		<>
			<Band tone="sunken">
				<h2>Four outcomes</h2>
				<p className="home-intro">
					Every rule makes one deterministic decision, and gives it one of four outcomes:
				</p>
				<OutcomeCards
					items={[
						{ state: "fail", code: "fail", children: <>A violation provable from the page. Reserved for objective cases.</> },
						{ state: "pass", code: "pass", children: <>This rule's condition is met. <strong>Not a claim that the page is accessible.</strong></> },
						{ state: "unknown", code: "cantTell", children: <>A person has to decide, and the result says what was unclear.</> },
						{ state: "na", code: "notApplicable", children: <>The rule has nothing to check here.</> },
					]}
				/>
				<p className="home-statement">
					<code>cantTell</code> is the point of the project. An engine that quietly drops what it
					can't decide <strong>gives you a shorter report and a false sense of coverage</strong>. The people who then meet
					the barriers it skipped are the ones who pay for it.
				</p>
				<p>
					See the <a href="/results-reports/output-schema/">Output schema</a> for the full result,
					and <a href="/conformance/wcag-mapping/">WCAG mapping</a> for how results add up to a
					verdict per criterion.
				</p>
			</Band>

			<Band>
				<h2>What a cantTell gives you</h2>
				<p className="home-intro">A <code>cantTell</code> is a question, delivered with what you need to answer it.</p>
				<div className="home-split">
					<div>
						<dl className="home-points">
							<div>
								<dt>Steps to check</dt>
								<dd>
									A few steps starting from the element it names, and what you'll see if it passes or
									fails, in the scan's language. See{" "}
									<a href="/results-reports/output-schema/#how-to-check">How to check</a>.
								</dd>
							</div>
							<div>
								<dt>A lean</dt>
								<dd>
									Where the page gives evidence, the finding leans toward <code>pass</code> or{" "}
									<code>fail</code> and says why. Once a lean has been counted on at least five ACT test
									cases, it says how often it was right; before that, it gives no figure. A person still
									decides. See <a href="/results-reports/output-schema/#leans">Leans</a>.
								</dd>
							</div>
							<div>
								<dt>Test procedures</dt>
								<dd>
									For every WCAG criterion the rules evaluate: the steps a person follows in a browser,
									the tools it takes, and what to look for. Use them beside a scan, or on their own for a
									manual audit. See <a href="/conformance/procedures/">Test procedures</a>, or open the{" "}
									<a href="/procedures/wcag-22-aa-checklist.html">WCAG 2.2 AA worksheet</a>.
								</dd>
							</div>
							<div>
								<dt>A report in review order</dt>
								<dd>
									The HTML report groups questions into "Likely fails: confirm", "Likely passes: confirm"
									and "Needs a person", and ends with what's left for a person, criterion by criterion.
									See the <a href="/results-reports/html-report/">HTML report</a>, or open a{" "}
									<a href="/sample-report.html">sample report</a>.
								</dd>
							</div>
						</dl>
						<p>
							In CI, the JUnit and SARIF reports can also fail the build on findings that lean{" "}
							<code>fail</code> (off by default). A <a href="/conformance/baseline/">baseline</a>{" "}
							accepts the findings a page already has, so only new ones break the build.
						</p>
					</div>
					<ExampleFinding
						locale="en"
						caption={<>A finding from the <a href="/sample-report.html">sample report</a>: an image whose alt text is a file name.</>}
						summary={<>The text alternative of this <code>{"<img>"}</code>, "IMG_2041.jpg", looks like a file name.</>}
						leanLabel="Likely fails:"
						lean="A file name, a web address or a generic word does not say what the image shows."
					/>
				</div>
			</Band>

			<Band tone="sunken">
				<h2>One engine, several packages</h2>
				<p className="home-intro">
					surea11y is a family of packages around one engine. Install the one that matches how you
					already test, together with <code>@surea11y/core</code>:
				</p>
				<PackageCards items={packages} installLabel="Install" />
				<p>
					<a href="/getting-started/">Getting Started</a> has install and usage for each package.
					To try the engine without a test suite, load the{" "}
					<a href="/getting-started/standalone/#from-the-browser-console">standalone bundle</a> on
					any page and scan it from the browser console.
				</p>
				<p>
					Building your own tool on the engine?{" "}
					<a href={`${core}/docs/BUILDING_ON_CORE.md`}><code>BUILDING_ON_CORE.md</code></a> on
					GitHub covers the stable contract and how to present results without claiming more than
					they say.
				</p>
			</Band>

			<Band>
				<h2>What else sets it apart</h2>
				<dl className="home-features">
					<div>
						<dt>Name a standard, get its rules</dt>
						<dd>
							<code>{"{ wcag: { version: '2.2', level: 'AA' } }"}</code> or{" "}
							<code>profile: 'wcag21-aa'</code> runs the rules for that version and level. A standard
							beyond WCAG, national or your own, comes as a <a href="/configuration/packs/">pack</a>.
							See <a href="/configuration/engine-options/#selecting-which-rules-run">Selecting which rules run</a>.
						</dd>
					</div>
					<div>
						<dt>Several standards in one scan</dt>
						<dd>
							<code>profile: ['wcag22-aa', 'wai-aria-1.2']</code> judges the page by each, and every
							finding says what each one makes of it. Nothing is counted twice. See{" "}
							<a href="/configuration/engine-options/#several-profiles">Several profiles at once</a>.
						</dd>
					</div>
					<div>
						<dt>No criterion passes on partial evidence</dt>
						<dd>
							A WCAG criterion passes only when its rules check everything it asks, and none does
							that yet. So when all of a criterion's rules pass, it comes back <code>cantTell</code>:
							a person checks the rest. See <a href="/conformance/wcag-mapping/">WCAG mapping</a>.
						</dd>
					</div>
					<div>
						<dt>Close passes are flagged</dt>
						<dd>
							Contrast, target size and text spacing report a <code>margin</code> when a pass came
							near the limit. Text at 4.52:1 against a 4.5:1 minimum passes, and the margin shows how
							close it was. See <a href="/results-reports/output-schema/#margin">Margin</a>.
						</dd>
					</div>
					<div>
						<dt>WCAG failures, not spec details</dt>
						<dd>
							When only WAI-ARIA or the HTML content model is broken, and the name, role and value
							people rely on still work, the rules ask instead of failing. To fail on the
							specification itself, add the <a href="/configuration/packs/#wai-aria-pack">WAI-ARIA pack</a>.
						</dd>
					</div>
					<div>
						<dt>Measured as the browser draws it</dt>
						<dd>
							In a browser, contrast is measured on the painted page, including generated text and
							the browser's own canvas.
						</dd>
					</div>
					<div>
						<dt>Web components and script listeners</dt>
						<dd>
							Custom elements are checked by the name, role and states they expose. Two opt-in hooks
							let a scan read private <code>ElementInternals</code> and event listeners added from
							script. See <a href="/getting-started/standalone/#internals-hook">Web components with
							private internals</a> and{" "}
							<a href="/getting-started/standalone/#listener-and-live-region-hooks">Click handlers and
							live regions</a>.
						</dd>
					</div>
				</dl>
			</Band>

			<Band tone="feature">
				<h2 id="checked-against-the-act-corpus">Checked against the ACT corpus</h2>
				<div className="home-columns">
					<p>
						The engine ships {rules.length} rules. Those with a{" "}
						<a href="https://www.w3.org/WAI/standards-guidelines/act/rules/">W3C ACT Rules</a>{" "}
						counterpart run against the test cases W3C publishes for them: 957 examples across 60 ACT
						rules.
					</p>
					<p>
						The engine fails none of the examples ACT marks passed or inapplicable, in jsdom and in
						Chromium. So it reports no false positives on that corpus. That is a result on those
						examples, not a guarantee for every page.
					</p>
					<p>
						Of the examples ACT marks failed, 22 go unflagged in jsdom and 17 in Chromium. Most are
						judgement calls, such as whether a heading describes the content under it.{" "}
						<a href={`${core}/docs/ACT_RULE_MAPPING.md`}><code>ACT_RULE_MAPPING.md</code></a> explains
						each one.
					</p>
					<p>
						Two <a href="/results-reports/earl-report/">EARL</a> reports record the outcome of every
						case, passes and inapplicable results included:{" "}
						<a href="https://surea11y.github.io/act-report/act-report.jsonld">in jsdom</a> and{" "}
						<a href="https://surea11y.github.io/act-report/act-report-browser.jsonld">in Chromium</a>.
					</p>
					<p>
						See <a href="/conformance/engine-testing/">How the engine is tested</a>.
					</p>
				</div>
			</Band>

			<Band>
				<h2>Key principles</h2>
				<dl className="home-principles">
					<div><dt>Deterministic</dt><dd>The same page, under the same conditions and options, gets the same decisions. Animations are held still during the scan.</dd></div>
					<div><dt>Conservative</dt><dd><code>fail</code> is reserved for objective violations, so false alarms stay rare.</dd></div>
					<div><dt>Traceable</dt><dd>Rules map to the WCAG success criteria they apply to.</dd></div>
					<div><dt>Stable output</dt><dd>Rule ids and result fields don't change with the language.</dd></div>
					<div><dt>Framework independent</dt><dd>Runs in jsdom or any browser automation framework.</dd></div>
					<div><dt>Extensible</dt><dd>Add your own rules, profiles and standards as packs.</dd></div>
					<div><dt>Localized</dt><dd>Messages in English, French, German, Spanish and Japanese.</dd></div>
				</dl>
			</Band>

			<Band tone="sunken" className="home-philosophy">
				<h2>Philosophy</h2>
				<p className="home-motto">
					Automate what can be determined objectively. Never pretend to automate what cannot.
				</p>
				<p>
					Some WCAG requirements can be checked with complete confidence. Others need human
					judgement or knowledge of context. A single score flattens that difference; surea11y
					reports it. That's why <code>cantTell</code> exists.
				</p>
			</Band>

			<Band>
				<h2>What surea11y won't catch</h2>
				<p className="home-intro">For example, surea11y will not:</p>
				<ul className="home-limits">
					<li>confirm that alt text is <em>meaningful</em>, only that it's there (it does ask about alt text that looks like a file name);</li>
					<li>tell whether an error message actually <em>explains</em> the problem;</li>
					<li>detect a keyboard trap, which takes real interaction over time;</li>
					<li>zoom the page: reflow and cut-off text are measured only on a page scanned at the narrow width they name.</li>
				</ul>
				<p>
					Some of these aren't checked at all, so no <code>cantTell</code> stands in for them: a
					result without one doesn't mean they were covered. See{" "}
					<a href="/help/known-limitations/">Known limitations</a> for the full list.
				</p>
			</Band>
		</>
	);
}

export function OverviewAbout() {
	return (
		<section className="stewardship" aria-labelledby="about-the-project">
			<h2 id="about-the-project" className="stewardship-label">About the project</h2>
			<p className="stewardship-lead">
				surea11y is an independent <span className="stewardship-nowrap">open-source</span> project, developed in the open.
			</p>
			<p className="stewardship-body">
				<code>@surea11y/core</code> and every integration package are published on{" "}
				<a href="https://www.npmjs.com/org/surea11y">npm</a>. Issues, discussion, and changes all
				happen publicly on <a href="https://github.com/SureA11y">GitHub</a>, and questions, barrier
				reports and contributions are welcome. See{" "}
				<a href="https://github.com/SureA11y/core/blob/main/CONTRIBUTING.md">
					<code>CONTRIBUTING.md</code>
				</a>{" "}
				for contribution guidelines.
			</p>
			<p className="stewardship-body" id="about-the-name">
				<strong>About the name.</strong> surea11y is read "sure ally". "a11y" is the usual
				shorthand for accessibility: an a, the eleven letters in between, and a y. Written with 11,
				it also looks like "ally". So the name says two things at once: a dependable ally for the
				teams doing the work, and a reminder to make sure accessibility is part of the product
				from the start, considered early and in design rather than added at the end.
			</p>
			<div className="stewardship-byline">
				<p className="stewardship-credit">
					<span className="stewardship-credit-label">Created and currently maintained by</span>{" "}
					<span className="stewardship-name">Jorge Rumoroso</span>
				</p>
				<p className="stewardship-role">
					Digital accessibility specialist with professional experience in accessibility
					auditing, standards, and governance. I built surea11y as the tool I wanted on my own
					audits: one that says what it knows, and what it doesn't.
				</p>
				<p className="stewardship-link">
					<a href="https://www.linkedin.com/in/jorgerumoroso/">LinkedIn profile</a>
				</p>
			</div>
		</section>
	);
}
