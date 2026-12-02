import React from "react";
import { DataTable } from "./design-system/data/DataTable.jsx";

const formatRows = [
	{ format: <code>JSON</code>, use: "Integration, storage, and your own processing", audience: "Developers and platforms" },
	{ format: "HTML", use: "Human review of one concrete scan", audience: "QA and audit" },
	{ format: "SARIF", use: "Integration with code-analysis tooling", audience: "Development and security teams" },
	{ format: "JUnit", use: "Test views in CI dashboards", audience: "Development and QA teams" },
	{ format: "EARL", use: "Interoperability and ACT implementation reporting", audience: "Standards, research, and conformance" },
];

export function ResultsReportsContent() {
	return (
		<>
			<p>
				Every scan comes back as one plain JSON object. The four report formats are generated from
				that same object, each shaped for a different reader. Pick the one that matches who's going
				to look at it.
			</p>
			<DataTable
				label="Output formats"
				rowKey="format"
				columns={[
					{ key: "format", label: "Format" },
					{ key: "use", label: "Primary use", wrap: true },
					{ key: "audience", label: "Audience" },
				]}
				rows={formatRows}
			/>

			<h2>Output schema</h2>
			<p>
				The contract every runner returns, and the source of every other format. Worth reading once
				if you build anything on a raw result. It has:
			</p>
			<ul>
				<li>one entry per rule, including every <code>pass</code> and <code>notApplicable</code>, never a list of violations only;</li>
				<li>detail down to the element, and a reason code for anything a rule couldn't decide;</li>
				<li>for each undecided finding of a core rule, how a person answers it, and sometimes which way the evidence points (a <em>lean</em>);</li>
				<li>the result per WCAG criterion;</li>
				<li>the rules a scan didn't run when its time budget cut it short, so it never reads as clean.</li>
			</ul>
			<p>
				See <a href="/results-reports/output-schema/">Output schema</a> for the full shape.
			</p>

			<h2>HTML report</h2>
			<p>
				The report to hand a reviewer who doesn't want to read raw output. One file that opens in
				any browser, with no server or build step:
			</p>
			<ul>
				<li>a plain-language summary, then the failures;</li>
				<li>the questions, sorted into likely fails, likely passes and the ones only a person can judge, each with its steps to check;</li>
				<li>the result per WCAG criterion, grouped by level, and what's left for a person;</li>
				<li>a full searchable table underneath.</li>
			</ul>
			<p>
				See <a href="/results-reports/html-report/">HTML report</a>.
			</p>

			<h2>SARIF report</h2>
			<p>
				Send a scan to GitHub Code Scanning, or any dashboard that reads SARIF, without writing a
				converter. Each finding has a stable fingerprint based on its content, so a dashboard keeps
				track of it across commits and a{" "}
				<a href="/conformance/baseline/">baseline</a> still filters it. A log with no results means
				nothing failed or needs review among the checks that ran; it isn't a conformance claim. See{" "}
				<a href="/results-reports/sarif-report/">SARIF report</a>.
			</p>

			<h2>JUnit report</h2>
			<p>
				Put accessibility results in the test view your CI already has, next to your unit tests:
				GitLab, Azure DevOps, Jenkins, CircleCI. Each WCAG criterion is a suite and each rule a test,
				so a defect repeated across a page is one failing test.
			</p>
			<p>
				A <code>cantTell</code> is a skipped
				test, unless you choose to fail on the ones that lean <code>fail</code>. A green suite
				means the rules that ran found nothing, not that the criterion is met. See{" "}
				<a href="/results-reports/junit-report/">JUnit report</a>.
			</p>

			<h2>EARL report</h2>
			<p>
				A W3C EARL report in JSON-LD that <strong>states every rule's outcome, not just the
				failures</strong>. It's the format the ACT Rules community group accepts for implementation
				reports, so anyone can examine how the engine implements each rule. It's neither a
				certification nor evidence of WCAG conformance. See{" "}
				<a href="/results-reports/earl-report/">EARL report</a>.
			</p>
		</>
	);
}
