import React from "react";
import { CodeBlock } from "./design-system/core/CodeBlock.jsx";

const core = "https://github.com/SureA11y/core/blob/main";
const cliDocs = "https://github.com/SureA11y/cli/blob/main/docs/CLI.md";

export function CliUsageContent() {
	return (
		<>
			<p>
				A command instead of code. No test framework or Node script is required, which suits a
				pipeline step or a quick check against a build artifact.
			</p>

			<h2>First scan</h2>
			<CodeBlock
				lines={[
					{ text: "npm install -g @surea11y/cli", command: true },
					{ text: "surea11y scan ./index.html", command: true },
					{ text: "surea11y scan https://example.com/ --wcag 2.2", command: true },
				]}
			/>
			<p>
				Requires Node.js <code>^20.19.0 || ^22.13.0 || &gt;=24.0.0</code>. The summary names the{" "}
				<code>@surea11y/core</code> release that ran the scan:
			</p>
			<CodeBlock
				lines={[
					"$ surea11y scan ./index.html",
					"",
					"surea11y scan: file:///path/to/index.html",
					"  engine: @surea11y/core 1.21.0",
					"  pass: 10   fail: 4   cantTell: 4   notApplicable: 107",
					"",
					"  occurrences by tier: fail: 4   cantTell: 4",
					"  needs review: likely fail: 1   likely pass: 0   needs a person: 3",
					"",
					"FAIL (4 rule(s)):",
					"",
					"  button-name-present  (critical, 1 fail occurrence(s))",
					"    - html > body > main > button",
					"      This button has no accessible name.",
					"      severity: critical — The button has no name, so a screen reader user can't",
					"      tell what it does before pressing it, and speech input users can't call it",
					"      by name.",
					"      hint: Give the button visible text, or name it with aria-label, so screen",
					"      reader users know what it does.",
					"",
					"  contrast-enhanced  (serious, 1 fail occurrence(s))",
					"    - html > body > main > p",
					"      Element has insufficient color contrast (AAA) of 2.85:1 (foreground:",
					"      #999999, background: #ffffff, font size: 16px, font weight: normal).",
					"      Expected contrast ratio of 7:1 (normal text).",
					"      severity: serious — Many people with low vision can't read it without",
					"      zooming in or changing its colors: it is below 3:1, the lowest contrast",
					"      required of any text.",
					"      hint: Change the text color, the background color, or both, so the",
					"      contrast ratio reaches at least 7:1.",
					"",
					"  contrast-minimum  (serious, 1 fail occurrence(s))",
					"    - html > body > main > p",
					"      Element has insufficient color contrast of 2.85:1 (foreground: #999999,",
					"      background: #ffffff, font size: 16px, font weight: normal). Expected",
					"      contrast ratio of 4.5:1 (normal text).",
					"      severity: serious — Many people with low vision can't read it without",
					"      zooming in or changing its colors: it is below 3:1, the lowest contrast",
					"      required of any text.",
					"      hint: Change the text color, the background color, or both, so the",
					"      contrast ratio reaches at least 4.5:1.",
					"",
					"  img-alt-present  (serious, 1 fail occurrence(s))",
					"    - html > body > main > img",
					"      This <img> has no alt attribute.",
					"      severity: serious — A screen reader user gets no text for what the image",
					"      shows, so its content is lost to them unless nearby text says the same.",
					"      hint: Add an alt attribute that says what the image shows, or alt=\"\" if",
					"      the image is purely decorative.",
					"",
					"LIKELY FAIL — confirm (1 occurrence(s)):",
					"  - heading-quality (moderate): html > body > main > h2",
					"    This heading's accessible name (\"Heading\") is a placeholder rather than a",
					"    description of the content it introduces.",
					"    severity: moderate — Screen reader users moving by headings can't tell what",
					"    the section holds from its heading, and must read into it to find out.",
					"    why: The heading is text a template leaves in place, which describes no",
					"    content.",
					"    caution: A design-system or documentation page can show such a heading as a",
					"    sample.",
					"",
					"cantTell — needs human review (4 rule(s)): heading-quality, link-name-quality,",
					"manual-review, page-title-patterns",
					"",
					"criteria (WCAG 2.2):",
					"  fail       1.1.1 Non-text content: text alternatives; 1.4.3 Contrast: minimum;",
					"             1.4.6 Contrast: enhanced; 4.1.2 Name, role, value: accessible name",
					"  cantTell   1.2.1 Audio-only and video-only (prerecorded): transcript; 1.2.2",
					"             Captions (Prerecorded); 1.3.1 Info and Relationships; 1.3.4",
					"             Orientation; 1.3.5 Identify Input Purpose; 1.4.1 Use of Color;",
					"             1.4.2 Audio Control; 1.4.4 Resize Text; 1.4.5 Images of Text;",
					"             1.4.10 Reflow; 1.4.11 Non-text Contrast; 1.4.12 Text Spacing; 2.1.1",
					"             Keyboard; 2.1.3 Keyboard (No Exception); 2.2.1 Timing Adjustable;",
					"             2.2.2 Pause, Stop, Hide; 2.2.4 Interruptions; 2.4.1 Bypass Blocks;",
					"             2.4.2 Page titled; 2.4.3 Focus order; 2.4.4 Link Purpose (In",
					"             Context); 2.4.6 Headings and Labels; 2.4.7 Focus visible; 2.4.9",
					"             Link Purpose (Link Only); 2.4.11 Focus Not Obscured (Minimum);",
					"             2.4.12 Focus Not Obscured (Enhanced); 2.4.13 Focus Appearance;",
					"             2.5.5 Target Size (Enhanced); 2.5.8 Target size: minimum; 3.1.1",
					"             Language of page; 3.1.2 Language of Parts; 3.2.5 Change on Request;",
					"             3.3.1 Error Identification; 3.3.2 Labels or Instructions; 3.3.8",
					"             Accessible Authentication (Minimum); 4.1.2 Name, role, value: ARIA",
					"             validity; 4.1.3 Status Messages",
					"  notApplicable: 2",
					"  A criterion that passes here means the checks that ran found nothing in it,",
					"  not that the page conforms.",
				]}
			/>
			<h3>Questions for a reviewer</h3>
			<p>
				The <code>needs review</code> line sorts the questions by what a reviewer does with them:
			</p>
			<dl>
				<dt><em>likely fail</em></dt>
				<dd>
					The page's evidence points to a failure, as with the skipped heading level here. These are
					listed with the reason each leans that way.
				</dd>
				<dt><em>likely pass</em></dt>
				<dd>The page's evidence points to a pass.</dd>
				<dt><em>needs a person</em></dt>
				<dd>No lean either way.</dd>
			</dl>
			<p>
				Every question in <code>--json</code> and in the reports carries the steps to answer it (
				<code>howToCheck</code>).
			</p>
			<h3>Results by WCAG criterion</h3>
			<p>
				The <code>criteria</code> block reads the same scan by WCAG criterion, the way people
				usually ask ("does it fail 1.4.3?"). It lists <code>fail</code> first, then{" "}
				<code>cantTell</code>, and a count of <code>notApplicable</code>.
			</p>
			<ul>
				<li>
					No criterion is listed as <code>pass</code>. One passes only when its rules check
					everything it asks, and none is listed as checked in full yet. Where its rules all pass,
					it's <code>cantTell</code>, for a person to check the rest.
				</li>
				<li>
					The block never changes the exit code. <code>--compact</code> shows it as counts.
				</li>
				<li>
					With no failing rule, the summary ends by saying that this is no claim the page
					conforms, and names what a person still checks.
				</li>
			</ul>

			<h2 id="several-pages">Several pages, or a sitemap</h2>
			<p>
				Name several pages, list them in a file (one path or URL per line, with <code>#</code>{" "}
				comments), or point the scan at a sitemap:
			</p>
			<CodeBlock
				lines={[
					{ text: "surea11y scan ./dist/index.html ./dist/pricing.html", command: true },
					{ text: "surea11y scan --urls pages.txt", command: true },
					{ text: "surea11y scan --sitemap https://example.com/sitemap.xml   # up to 50 pages; --max-pages to change it", command: true },
				]}
			/>
			<p>
				Each page gets its own section of the summary. A last line counts the pages with failures,
				and the run fails when any page does. The outputs cover every page:
			</p>
			<ul>
				<li><code>--json</code> prints an array.</li>
				<li><code>--sarif</code> and <code>--junit</code> write one file covering every page.</li>
				<li>
					<code>--html</code> writes a report per page (<code>report.html</code>,{" "}
					<code>report-2.html</code>…).
				</li>
				<li>A baseline remembers which page each known failure was on.</li>
			</ul>
			<p>
				A sitemap can be a URL or a local file, plain or gzipped. A sitemap index is followed one
				level down. A page that can't be scanned stops the run with exit <code>2</code>, naming it,
				before anything is written.
			</p>

			<h2 id="in-a-real-browser">In a real browser</h2>
			<p>
				By default the CLI reads static HTML. For pages whose content their JavaScript renders,
				install Playwright in your project and add <code>--browser</code>. Each page opens in
				headless Chromium, its scripts run, and the scan sees what renders, with a real layout for
				the rules that measure it.
			</p>
			<p>
				The engine is the same <code>@surea11y/core</code>, and every option works with it,
				reports, baselines, packs and custom rules included.
			</p>
			<CodeBlock
				lines={[
					{ text: "npm install --save-dev playwright", command: true },
					{ text: "npx playwright install chromium", command: true },
					{ text: "surea11y scan https://app.example.com/ https://app.example.com/settings --browser", command: true },
				]}
			/>
			<p>
				An app that fetches its data after loading can make the scan wait for it, and a page can be
				scanned at a phone's width, in dark mode, or in every combination of several:
			</p>
			<CodeBlock
				lines={[
					{ text: "surea11y scan https://app.example.com/orders --browser --wait-for \"#orders-table\"", command: true },
					{ text: "surea11y scan https://example.com/ --browser --width 320 --color-scheme dark", command: true },
					{ text: "surea11y scan https://example.com/ --browser --width 1280,320 --color-scheme light,dark", command: true },
				]}
			/>
			<dl>
				<dt><code>--wait-for</code></dt>
				<dd>
					Waits up to 30 seconds for the element (<code>--wait-timeout</code> changes that). If
					the element never shows, the run stops with exit <code>2</code>.
				</dd>
				<dt>Several widths or color schemes</dt>
				<dd>
					The page loads once, and the scans merge into one result per page: a rule's worst
					outcome, and each finding once, with the combinations it was seen in (
					<code>seen in:</code>).
				</dd>
			</dl>
			<h3>Hooks</h3>
			<p>
				Before each page loads, the CLI installs core's internals and listener hooks. So the scan
				judges names that web components set through <code>ElementInternals</code>, and click
				handlers added from script: a <code>role="button"</code> that Enter and Space never reach
				fails.
			</p>
			<dl>
				<dt><code>--live-regions</code></dt>
				<dd>
					Adds the live-region hook. A status message added with its text already in it, which
					screen readers commonly don't announce, is then asked about.
				</dd>
				<dt><code>--no-hooks</code></dt>
				<dd>Leaves the internals and listener hooks out.</dd>
			</dl>
			<p>
				The summary names the viewport, color scheme and hooks each scan used. The CLI doesn't
				click, type or log in: for content that only appears after that, drive the browser with one
				of the bindings. Frames inside the page aren't scanned yet.
			</p>

			<h2 id="choosing-what-runs">Choosing what runs</h2>
			<dl>
				<dt><code>--wcag</code></dt>
				<dd>
					Selects the rules for a WCAG conformance target, by the level each criterion has in that
					version.
				</dd>
				<dt><code>--wcag-level</code></dt>
				<dd>
					Sets the target's level (<code>AA</code> unless it says otherwise).
				</dd>
				<dt><code>--best-practices</code></dt>
				<dd>
					Adds the rules that test no WCAG criterion, such as <code>region</code> and{" "}
					<code>heading-order</code>. On its own it runs only those.
				</dd>
				<dt><code>--profile</code></dt>
				<dd>
					Runs a conformance profile, such as <code>en301549-v4.1.1</code> or a pack's own.
				</dd>
			</dl>
			<CodeBlock
				lines={[
					{ text: "surea11y scan ./dist/index.html --wcag 2.2                    # WCAG 2.2, Level A and AA", command: true },
					{ text: "surea11y scan ./dist/index.html --wcag 2.1 --wcag-level A     # WCAG 2.1, Level A", command: true },
					{ text: "surea11y scan ./dist/index.html --wcag 2.2 --best-practices   # and the best practices", command: true },
				]}
			/>
			<ul>
				<li>
					4.1.1 Parsing, which WCAG 2.2 removed, is part of a <code>2.1</code> target and not of a{" "}
					<code>2.2</code> one.
				</li>
				<li>
					<code>--rules</code> and <code>--tags</code> add to a target's rules, and{" "}
					<code>--exclude-rules</code> applies after.
				</li>
				<li>
					Beside <code>--profile</code>, <code>--best-practices</code> adds its rules and the
					profile still applies.
				</li>
				<li>
					<code>--wcag</code>, <code>--rules</code> and <code>--tags</code> choose the rules in a
					profile's place, so <code>--profile</code> with any of them exits <code>2</code>.
				</li>
			</ul>
			<p>
				These map onto <code>runOnly.wcag</code>, <code>runOnly.bestPractices</code> and{" "}
				<code>engineOptions.profile</code>. See{" "}
				<a href="/configuration/engine-options/#selecting-which-rules-run">Selecting which rules run</a>{" "}
				in Engine options.
			</p>

			<h2 id="naming-checks">Naming the checks yourself</h2>
			<p>
				Given both, <code>--rules</code> and <code>--tags</code> run the rules that match both. To
				say "this area, plus these checks" instead, pass <code>--include-mode or</code>, which runs
				the rules that match either.
			</p>
			<p>
				Without it, the scan below runs no rule, since <code>contrast-computable</code> isn't
				tagged <code>forms</code>. It exits <code>2</code> rather than pass on nothing.
			</p>
			<CodeBlock
				lines={[
					{ text: "surea11y scan ./dist/form.html --tags forms --rules contrast-computable --include-mode or", command: true },
				]}
			/>
			<p>
				A scan that names checks reports the WCAG criteria they belong to, at every level.{" "}
				<code>contrast-computable</code> checks 1.4.3 (AA) and 1.4.6 (AAA). So a site that meets AA
				can show a failing AAA criterion it never aimed for.
			</p>
			<p>
				Without <code>--wcag</code>, <code>--wcag-level</code> sets the level of the criteria
				reported, without changing which rules run:
			</p>
			<CodeBlock
				lines={[
					"$ surea11y scan ./index.html --rules contrast-computable --wcag-level AA",
					"",
					"surea11y scan: file:///path/to/index.html",
					"  engine: @surea11y/core 1.21.0",
					"  WCAG level reported: AA",
					"  pass: 1   fail: 0   cantTell: 0   notApplicable: 0",
					"",
					"  occurrences by tier: fail: 0   cantTell: 0",
					"",
					"criteria (WCAG 2.2 AA):",
					"  cantTell   1.4.3 Contrast: minimum (partly checked: 1 of 2 checks not selected)",
					"  A criterion that passes here means the checks that ran found nothing in it,",
					"  not that the page conforms.",
					"",
					"No rule failed, which is not a claim that the page conforms: the automated rules",
					"found nothing definite. A person still checks the cantTell findings, keyboard",
					"use, how a screen reader reads the page, and the content itself.",
				]}
			/>
			<p>
				1.4.3 is <em>partly checked</em>: its other check, <code>contrast-minimum</code>, wasn't
				selected, so its outcome covers only the check that ran. Since no rule failed, the summary
				ends with the reminder that this is no claim the page conforms.
			</p>
			<ul>
				<li>
					Rule ids and levels are read in any case (<code>--rules IMG-ALT-PRESENT</code>,{" "}
					<code>--wcag-level aa</code>).
				</li>
				<li>
					<code>--include-mode</code> maps onto <code>engineOptions.includeMode</code>, and{" "}
					<code>--wcag-level</code> without <code>--wcag</code> onto{" "}
					<code>engineOptions.wcagLevel</code>.
				</li>
			</ul>

			<h2 id="packs">Packs</h2>
			<p>
				<code>--pack</code> loads a <a href="/configuration/packs/">pack</a>: rules, a standard or
				a checklist, and their profiles. Give it a package name, resolved from the working
				directory's project, or a path. <code>--profile</code> runs one of its profiles. Repeat{" "}
				<code>--pack</code> to scan with several.
			</p>
			<CodeBlock
				lines={[
					{ text: "surea11y scan ./dist/index.html --pack @acme/a11y-policy --profile acme-web-2026", command: true },
					{ text: "surea11y scan ./dist/index.html --pack ./acme-policy-pack.js --profile acme-web-2026", command: true },
				]}
			/>
			<p>
				The summary names the profile and the packs that ran, and <code>--json</code> has them as{" "}
				<code>engine.profile</code> and <code>engine.packs</code>. A pack that can't be found or
				loaded, or that the engine skips, exits <code>2</code> with no report written. So a scan
				never passes with the pack's checks unrun.
			</p>

			<h2 id="several-profiles">Several profiles</h2>
			<p>
				<code>--profile</code> can be given more than once, to judge each page by several profiles
				at once: a pack's beside WCAG's or another pack's. This needs <code>@surea11y/cli</code>{" "}
				1.5.0 and core 1.15.0 or later.
			</p>
			<CodeBlock
				lines={[
					{ text: "surea11y scan ./dist/index.html --pack @surea11y/pack-wai-aria --profile wcag22-aa --profile wai-aria-1.2", command: true },
				]}
			/>
			<p>
				Each profile judges the page as it would alone, and the result reads as one profile with
				the rules of all. A rule's outcome is the worst its profiles give it, so a failure under
				any profile exits <code>1</code>.
			</p>
			<ul>
				<li>
					Each finding's <code>verdicts</code> in <code>--json</code> say what each profile makes
					of it. See <a href="/results-reports/output-schema/#several-profiles">Several profiles</a>{" "}
					in Output schema.
				</li>
				<li>
					The summary lists them (<code>profiles: wcag22-aa, wai-aria-1.2</code>).
				</li>
				<li>
					<code>--html</code> names each and shows each one's verdict on a finding.
				</li>
				<li>
					<code>--sarif</code> and <code>--junit</code> gate on the worst outcome.
				</li>
			</ul>
			<p>
				A profile that didn't run exits <code>2</code>, listed with why.{" "}
				<code>--allow-profiles-not-run</code> makes it a warning, except for a profile whose pack
				the engine skipped: the skipped pack exits <code>2</code> itself.
			</p>

			<h2 id="failing-only-on-serious-problems">Failing only on serious problems</h2>
			<p>
				<code>--fail-on-severity</code> (<code>critical</code>, <code>serious</code>,{" "}
				<code>moderate</code> or <code>minor</code>) fails the run only on failing rules at that
				severity or above. With <code>--baseline</code>, only on new ones.
			</p>
			<p>
				Every failure is still reported, and the summary marks those below the level. A team can
				start by blocking on serious problems and tighten the gate as the backlog shrinks.
			</p>
			<CodeBlock lines={[{ text: "surea11y scan --urls pages.txt --fail-on-severity serious", command: true }]} />
			<p>
				With core 1.20 and CLI 1.8.0 or later, each failing or undecided finding has a severity of
				its own, and a rule's result the highest of them. The summary gives a finding's severity and
				why under its summary (<code>severity: moderate — …</code>).
			</p>
			<p>
				A new failure under <code>--baseline</code>, and a likely failure under{" "}
				<code>--fail-on-lean</code>, count at their own severity. So a moderate finding of a rule
				whose result is serious doesn't fail a <code>--fail-on-severity serious</code> run. See{" "}
				<a href="/results-reports/output-schema/#severity-per-finding">A severity per finding</a>.
			</p>

			<h2 id="questions-that-likely-fail">Questions that likely fail</h2>
			<dl>
				<dt><code>--fail-on-lean</code></dt>
				<dd>
					Also fails the run on the questions that likely fail (core's{" "}
					<code>leaningFailures()</code>), at or above <code>--fail-on-severity</code>'s level when
					you give one.
				</dd>
				<dt><code>--lean-fail-wcag-only</code></dt>
				<dd>
					Counts only those of rules mapped to a WCAG criterion, leaving out the best practices.
				</dd>
			</dl>
			<p>With <code>--fail-on-lean</code>:</p>
			<ul>
				<li>
					<code>--junit</code> reports such a rule as a failing test, and <code>--sarif</code> such
					a finding as an <code>error</code>.
				</li>
				<li>
					<code>--write-baseline</code> records today's likely failures too, so{" "}
					<code>--baseline</code> gates only on new ones.
				</li>
			</ul>
			<p>
				It's opt-in because a lean is evidence, not proof: whether a finding leans, and which way,
				may change in a minor release of core.
			</p>
			<CodeBlock
				lines={[
					{ text: "surea11y scan ./dist/index.html --fail-on-lean --lean-fail-wcag-only", command: true },
					{ text: "surea11y scan ./dist/index.html --fail-on-lean --write-baseline baseline.json   # once, commit it", command: true },
					{ text: "surea11y scan ./dist/index.html --fail-on-lean --baseline baseline.json         # in CI, from then on", command: true },
				]}
			/>

			<h2 id="manual-checks">Manual checks</h2>
			<p>
				A scan decides what rules can decide. <code>--manual-checks &lt;path&gt;</code> writes the
				rest next to it: a worksheet of the checks no rule decides in full, for a person to do by
				hand. For each check it gives the steps, what passes and what fails, and a result and notes
				to record. These are core's <a href="/conformance/procedures/">Test procedures</a>.
			</p>
			<p>
				<code>--html</code> writes a report that ends with “What's left for a person”. With both,
				the team has both halves of the assessment from one run:
			</p>
			<CodeBlock
				lines={[
					{ text: "surea11y scan https://example.com/ --wcag 2.2 --html report.html --manual-checks manual-checks.html", command: true },
				]}
			/>
			<ul>
				<li>
					<strong>For which standard:</strong> the one scanned. A pack's profile gives that
					standard and version, under its own numbers, where the pack gives procedures. Otherwise
					it's WCAG, at the version and level of <code>--wcag</code> and <code>--wcag-level</code>,
					or of <code>--profile</code>'s target, and WCAG 2.2 A and AA by default. With several{" "}
					<code>--profile</code>, one worksheet per standard and version.
				</li>
				<li>
					<strong>In which language:</strong> <code>--locale</code>'s. A path ending in{" "}
					<code>.md</code> writes Markdown instead, with a task item per check.
				</li>
				<li>
					<strong>Several pages:</strong> one worksheet per page, numbered as <code>--html</code>'s
					are, each titled with its page, so each page's results stay apart.
				</li>
			</ul>
			<p>
				It never changes the exit code. Open the worksheet from disk, record each result and
				notes, and download them as JSON, with each criterion's result rolled up from its checks,
				or as CSV.
			</p>

			<h2 id="procedures">Procedures, with no scan</h2>
			<p>
				<code>surea11y procedures</code> writes how a person assesses each requirement of a
				standard by hand, with no scan: a reference to read, or a worksheet to work through (
				<code>--checklist</code>), in HTML, Markdown or JSON.
			</p>
			<CodeBlock
				lines={[
					"# How to assess every WCAG 2.2 A and AA criterion, as a page",
					{ text: "surea11y procedures --wcag 2.2 --wcag-level AA -o wcag-22-aa.html", command: true },
					"",
					"# A worksheet for a manual audit, titled for it",
					{ text: 'surea11y procedures --wcag-level AA --checklist --title "Audit: example.com" -o audit.html', command: true },
					"",
					"# Only what no rule decides in full, as Markdown for a repository",
					{ text: "surea11y procedures --wcag-level AA --automation manual,partial -o left-to-a-person.md", command: true },
					"",
					"# What needs a screen reader, for a session with a person who uses one",
					{ text: "surea11y procedures --wcag-level AA --tools screen-reader -o screen-reader-session.html", command: true },
					"",
					"# One criterion, in French, with the steps a scan's questions give",
					{ text: "surea11y procedures 1.4.12 --locale fr --variants -o 1.4.12.html", command: true },
					"",
					"# A pack's standard, under its own numbers",
					{ text: "surea11y procedures --pack @surea11y/pack-en301549 --profile en301549-v4.1.1 --checklist -o en-301-549.html", command: true },
				]}
			/>
			<dl>
				<dt><code>--standard</code> and <code>--standard-version</code></dt>
				<dd>Name a pack's standard by key and version.</dd>
				<dt><code>--rules</code></dt>
				<dd>Keeps only what some rules test.</dd>
				<dt><code>--no-record</code></dt>
				<dd>Gives a worksheet with nothing to record.</dd>
				<dt><code>--json</code></dt>
				<dd>Gives the data instead of a page.</dd>
			</dl>
			<p>
				A scan's options are a usage error here, as these are on <code>scan</code>. See{" "}
				<a href={`${cliDocs}#procedures-how-to-assess-by-hand`}>the CLI reference</a> on GitHub for
				every flag.
			</p>

			<h2 id="time-budget">A time budget</h2>
			<p>
				A large page, or a CI step with a time limit, can bound each page's scan with{" "}
				<code>--time-budget &lt;ms&gt;</code> (<code>@surea11y/cli</code> 1.7.0 and later). Once a
				page's scan has spent that long, it starts no more rules. A rule that has started finishes,
				and the rest are left out.
			</p>
			<ul>
				<li>
					The budget counts the scan itself, not loading the page. With <code>--browser</code> it
					also counts fetching the style sheets the page can't read, which may take half of it.
				</li>
				<li>
					Each page, and each <code>--width</code> or <code>--color-scheme</code> scan, gets the
					whole budget.
				</li>
			</ul>
			<CodeBlock lines={[{ text: "surea11y scan https://example.com/ --browser --time-budget 20000", command: true }]} />
			<p>
				A scan cut short is never a clean one, since the rules that didn't start checked nothing.
				It exits <code>2</code>, writes no report, and names what didn't run.
			</p>
			<p>
				With <code>--allow-incomplete</code> that is a warning instead, and the run goes on with
				what did run. The exit code follows the findings of the rules that ran, and the reports say
				the scan was incomplete. A scan in which no rule ran still exits <code>2</code>. See{" "}
				<a href="/configuration/engine-options/#a-time-budget-timebudgetms">A time budget</a> in
				Engine options.
			</p>

			<h2 id="compact-results">Compact results</h2>
			<p>
				<code>--compact</code> keeps each <code>pass</code> and <code>notApplicable</code> result
				to its rule, outcome and type (<code>engineOptions.output.detail: 'findings'</code>). That
				gives a smaller <code>--json</code>, for a result kept as a CI artifact. The summary, the
				exit code, the baseline and the HTML, SARIF and JUnit reports are the same as without it.
			</p>
			<CodeBlock lines={[{ text: "surea11y scan ./dist/index.html --compact --json > result.json", command: true }]} />

			<h2>Exit codes and limitations</h2>
			<p>
				<code>cantTell</code> doesn't affect the exit code unless you pass{" "}
				<code>--fail-on-lean</code>.
			</p>
			<dl>
				<dt><code>0</code></dt>
				<dd>Clean.</dd>
				<dt><code>1</code></dt>
				<dd>
					At least one <code>fail</code> on some page, or, scanning with <code>--baseline</code>, at
					least one <em>new</em> one. This is the CI-gating case. <code>--fail-on-severity</code>{" "}
					counts only those at its level or above. See{" "}
					<a href="/conformance/baseline/">Baseline / allowlist</a> for what counts as "known"
					vs. "new".
				</dd>
				<dt><code>2</code></dt>
				<dd>
					A usage or scan error, or a scan that would have checked nothing or less than asked.
					The cases are listed below.
				</dd>
			</dl>
			<p>A scan exits <code>2</code> when:</p>
			<ul>
				<li>
					a <code>--rules</code>/<code>--tags</code> list names no known rule or tag;
				</li>
				<li>a <code>--context</code> selector matches nothing;</li>
				<li>a custom rule or a pack didn't run;</li>
				<li>
					a <code>--profile</code> wasn't applied (with several, one didn't run, unless{" "}
					<code>--allow-profiles-not-run</code>);
				</li>
				<li>
					its <code>--time-budget</code> cut it short (unless <code>--allow-incomplete</code>).
				</li>
			</ul>
			<p>
				A <code>--baseline</code> or <code>--migrate-baseline</code> file with an entry that isn't
				one (<code>null</code>, no <code>ruleId</code>, a <code>selector</code> that isn't a
				string) exits <code>2</code> before the scan, naming the file and the entry (
				<code>@surea11y/cli</code> 1.6.0 and later).
			</p>
			<p>
				A baseline written by the minor release before keeps matching findings whose reason codes
				moved since. <code>--migrate-baseline baseline.json</code> rewrites it under the new codes.
				See <a href="/conformance/baseline/#upgrading">Upgrading</a>.
			</p>
			<h3>Limitations</h3>
			<p>
				Without <code>--browser</code>, the CLI reads <strong>static HTML only</strong>: a local
				file, or the raw body of an HTTP(S) GET. It never executes page JavaScript.
			</p>
			<p>
				Neither mode clicks, types or logs in. For content that only appears after that, use one of
				the bindings, or call the engine directly against a browser you drive. See Pattern 2 in{" "}
				<a href={`${core}/docs/INTEGRATION.md`}><code>INTEGRATION.md</code></a>, the integration
				guide on GitHub.
			</p>
			<h3>More</h3>
			<p>
				<a href={cliDocs}><code>docs/CLI.md</code></a> on GitHub has the full flag reference, the
				custom-rule contract, packs and CI recipes. For CI-pipeline templates, see{" "}
				<a href="/configuration/ci-integration/">CI integration</a>.
			</p>
		</>
	);
}
