import React from "react";

export function ConfigurationContent() {
	return (
		<>
			<p>
				Every runner takes the same plain <code>engineOptions</code> object. There's no config file
				to maintain and no CLI-only set of flags to keep in sync: the CLI and every binding build
				that object from their own flags or methods. What you learn here applies wherever you run a
				scan.
			</p>

			<h2>Engine options</h2>
			<p>
				Scope a scan to what you're accountable for, nothing more and nothing less. Engine options
				let you:
			</p>
			<ul>
				<li>pick the rules by WCAG version and level, by a profile such as <code>wcag21-aa</code>, by id or by tag;</li>
				<li>judge one scan by several profiles at once, such as WCAG beside WAI-ARIA or your own policy;</li>
				<li>run only a few checks and still get the WCAG criteria they belong to;</li>
				<li>leave out noisy widgets, for every rule or for one;</li>
				<li>tune the contrast checks for a person reviewing or for an unattended CI gate;</li>
				<li>keep a heavy page within a CI time limit, and a defect repeated in every row of a table to a readable result.</li>
			</ul>
			<p>
				Core's EN 301 549 profiles still work but are deprecated: that standard now comes as{" "}
				<a href="/configuration/packs/#en-301-549-pack">a pack</a>. The Section 508 profile, WCAG
				2.0 AA under another name, gives way to <code>wcag20-aa</code>. See{" "}
				<a href="/configuration/engine-options/">Engine options</a> for the full reference.
			</p>

			<h2>Packs</h2>
			<p>
				Test against more than WCAG without forking the engine. A pack brings a national standard,
				your organization's accessibility policy or a few house rules, and the engine runs it as it
				runs its own rules:
			</p>
			<ul>
				<li>its profiles choose what runs, and its checklist items come back as one result each;</li>
				<li>every report shows them beside the WCAG criteria;</li>
				<li>the same pack works from Node, every binding, the test matchers and the CLI;</li>
				<li><code>npx surea11y-pack new</code> writes one that passes its own tests as generated.</li>
			</ul>
			<p>
				Two are ready to install: EN 301 549, and WAI-ARIA 1.2, which fails what WAI-ARIA requires
				where WCAG only asks. See <a href="/configuration/packs/">Packs</a> to use one or write one.
			</p>

			<h2>CI integration</h2>
			<p>
				Get an accessibility gate into your pipeline without writing it from scratch. Ready-to-paste
				templates:
			</p>
			<ul>
				<li>gate a build on the CLI's exit code (GitHub Actions, Bitbucket Pipelines);</li>
				<li>accept the problems a site already has with a baseline, so only new ones fail;</li>
				<li>send SARIF to GitHub Code Scanning, where your team already looks;</li>
				<li>put results in GitLab's and Azure DevOps' test views as JUnit.</li>
			</ul>
			<p>
				See <a href="/configuration/ci-integration/">CI integration</a> for the full templates.
			</p>

			<h2>Locales</h2>
			<p>
				Give your team findings in the language they read fastest. Rule titles, messages, the "How
				to check" steps and the test procedures come in English, French, German, Spanish and
				Japanese. A missing string falls back to English, never to a blank, and every result says
				which locale it used. See <a href="/configuration/locales/">Locales</a> for coverage and
				how to supply your own dictionary.
			</p>
		</>
	);
}
