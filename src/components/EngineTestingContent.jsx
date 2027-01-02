import React from "react";
import engine from "../data/engine.generated.json";
import rules from "../data/rules.generated.json";
import { CodeBlock } from "./design-system/core/CodeBlock.jsx";
import { DataTable } from "./design-system/data/DataTable.jsx";

const core = "https://github.com/SureA11y/core/blob/main";
const report = "https://surea11y.github.io/act-report";

export function EngineTestingContent() {
	return (
		<>
			<p>
				surea11y is checked against W3C's own test cases, and timed against its own earlier releases. This page says how, what came out, and what it doesn't prove.
			</p>

			<h2 id="w3c-test-cases">W3C's test cases</h2>
			<p>
				W3C publishes <a href="https://www.w3.org/WAI/standards-guidelines/act/rules/">ACT Rules</a>: how to test for one accessibility problem, with example pages and the right answer for each. For 60 of them surea11y has a matching rule, and W3C gives 957 examples.
			</p>
			<p>
				Each matching rule runs on all of its examples, twice: in jsdom, as the command line and test matchers use it, and in Chromium, as the browser packages do.
			</p>
			<DataTable
				minWidth="24rem"
				caption={"Results of core 1.22.1 on the 957 examples"}
				columns={[
					{ key: "what", label: "What went wrong", rowHeader: true },
					{ key: "jsdom", label: "jsdom" },
					{ key: "chromium", label: "Chromium" },
				]}
				rows={[
					{ id: "false-positives", what: "Good examples it fails (false positives)", jsdom: "0", chromium: "0" },
					{ id: "not-flagged", what: "Bad examples it says nothing about", jsdom: "22", chromium: "17" },
				]}
			/>
			<p>
				Most of the bad examples it says nothing about are judgment calls, such as whether a heading describes the text under it. <a href={`${core}/docs/ACT_RULE_MAPPING.md`}><code>ACT_RULE_MAPPING.md</code></a> on GitHub lists each one with the reason.
			</p>

			<h3 id="how-it-is-counted">How it is counted</h3>
			<ul>
				<li><strong>One rule at a time.</strong> An example is written for one ACT rule, so only the matching rule is scored on it. Another rule can still fail the same page for a problem of its own.</li>
				<li><strong>A question is not a failure.</strong> When a rule can't decide, it returns <code>cantTell</code>. ACT allows that. On a bad example it counts as noticed, because a person is asked to look.</li>
				<li><strong>Two XML examples are read in jsdom both times.</strong> Chromium shows a page of its own in their place, so there is nothing of W3C's left to scan.</li>
				<li><strong>A false positive stops a release.</strong> The jsdom check runs before each version is published, and one false positive blocks it.</li>
			</ul>

			<h2 id="speed">Speed</h2>
			<p>
				Each release is timed in Chromium against the one before it, on the same pages, taking turns so a slow moment affects both. Core 1.22.0 was timed on ten large pages:
			</p>
			<ul>
				<li>It took 2 to 5% less time than 1.21.1.</li>
				<li>It took 1.51 times as long as 1.8.0 on the page that uses every rule. Rules check more than they did then, and that takes time.</li>
				<li>Core 1.22.1 takes as long as 1.22.0.</li>
			</ul>
			<p>
				Only surea11y's own releases are compared. <a href={`${core}/docs/PERFORMANCE.md`}><code>PERFORMANCE.md</code></a> on GitHub has the method and the history since 1.8.0.
			</p>

			<h2 id="what-this-does-not-show">What this doesn't show</h2>
			<ul>
				<li><strong>Real pages are messier.</strong> W3C's examples are small, and the rules were developed against them. No false positives there is not a promise for every page.</li>
				<li><strong>Not every rule is covered.</strong> surea11y {engine.version} has {rules.length} rules, and many have no ACT rule to be checked against. Those rest on surea11y's own tests.</li>
				<li><strong>Your times will differ.</strong> They depend on your pages and your machine. The timed pages are large on purpose, so small pages may gain less.</li>
				<li><strong>It says nothing about conformance.</strong> See <a href="/conformance/automation-limits/">What automation can't catch</a>.</li>
			</ul>

			<h2 id="check-it-yourself">Check it yourself</h2>
			<p>
				Both checks are in core's repository. They fetch W3C's examples, so the first run takes a while:
			</p>
			<CodeBlock
				lines={[
					"git clone https://github.com/SureA11y/core.git",
					"cd core",
					"npm ci",
					"node scripts/act-report.js",
					"",
					"npx playwright install chromium",
					"node scripts/act-report.js --runner=chromium",
				]}
			/>
			<p>
				The outcome of every example is also published, for <a href={`${report}/act-report.jsonld`}>jsdom</a> and for <a href={`${report}/act-report-browser.jsonld`}>Chromium</a>, as <a href="/results-reports/earl-report/">EARL</a> reports. They are made again every week from the latest release on npm.
			</p>
			<p>
				Found a page where surea11y fails something that is right? <a href="https://github.com/SureA11y/core/issues">Report it on GitHub</a>.
			</p>
		</>
	);
}
