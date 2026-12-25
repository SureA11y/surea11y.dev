import React from "react";

export function ConformanceContent() {
	return (
		<>
			<p>
				<strong>A scan with no failures isn't, on its own, a WCAG conformance claim.</strong> This
				section covers how rule results add up to a result per criterion, what that result does and
				doesn't cover, and how to gate CI on new problems without blocking every build until the
				old ones are fixed.
			</p>

			<h2>WCAG conformance mapping</h2>
			<p>
				See how rules, coverage facets and the rules that report each WCAG criterion fit together.
				It answers the question that matters: what can an automated result be sure of, and where
				does it stop? It covers:
			</p>
			<ul>
				<li>why a criterion whose checks all passed reads <code>cantTell</code>, partly checked, not a vague "looks fine";</li>
				<li>targeting a level (A, AA or AAA) in any WCAG version, by tags or a profile;</li>
				<li>which criteria a scan of a few named checks reports;</li>
				<li>the EN 301 549 clause that restates each criterion.</li>
			</ul>
			<p>
				See <a href="/conformance/wcag-mapping/">WCAG conformance mapping</a>.
			</p>

			<h2>Test procedures</h2>
			<p>
				A scan is half an assessment; the other half is a person checking what rules can't decide.
				Core gives you that half too. For every criterion its rules evaluate, there are the steps
				to follow, the tools needed, and what a pass and a fail look like, in five languages. Use
				them as data, a reference page or a worksheet, with a scan or without one. See{" "}
				<a href="/conformance/procedures/">Test procedures</a>.
			</p>

			<h2>Baseline / allowlist</h2>
			<p>
				Don't let the first scan of an existing site block every build. Record what's already known
				once, and fail CI only on new problems. It's the difference between "we can't ship until
				this is perfect" and "we catch regressions from today", and it's what gets a team to turn
				the gate on.
			</p>
			<ul>
				<li>It can accept the findings that lean <code>fail</code> too.</li>
				<li>One baseline covers a scan of several profiles.</li>
				<li>A baseline written before an upgrade keeps matching for one minor release.</li>
				<li>A scan cut short, or a result capped, never passes quietly.</li>
			</ul>
			<p>
				See <a href="/conformance/baseline/">Baseline / allowlist</a>.
			</p>

			<h2>What automation can't catch</h2>
			<p>
				Passing every automated check is not the same as being accessible. A scan confirms that an
				alternative text exists, not that it's the right one, and it never presses a key. Knowing
				where the scan stops tells you how much of the work is left. It covers:
			</p>
			<ul>
				<li>the WCAG criteria no rule looks at, grouped by why;</li>
				<li>common cases a scan passes, and what the engine does about each;</li>
				<li>how the engine states a gap instead of guessing;</li>
				<li>a process that combines scans, manual checks and an audit.</li>
			</ul>
			<p>
				See <a href="/conformance/automation-limits/">What automation can't catch</a>.
			</p>

			<h2>How the engine is tested</h2>
			<p>
				A tool that judges your pages should show how it is judged itself. This page has the results on W3C's test cases, how scan time changes between releases, what neither proves, and the commands to repeat them.
			</p>
			<p>
				See <a href="/conformance/engine-testing/">How the engine is tested</a>.
			</p>
		</>
	);
}
