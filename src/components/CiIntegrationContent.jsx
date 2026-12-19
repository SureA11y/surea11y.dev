import React from "react";
import { CodeBlock } from "./design-system/core/CodeBlock.jsx";

const core = "https://github.com/SureA11y/core/blob/main";

export function CiIntegrationContent() {
	return (
		<>
			<p>
				Ready-to-paste templates that run the{" "}
				<a href="https://github.com/SureA11y/cli#readme">CLI</a> (
				<code>npx @surea11y/cli scan ...</code>) in GitHub Actions, Bitbucket Pipelines, GitLab CI
				and Azure DevOps. This page is about the CLI as a pipeline step.
			</p>
			<p>
				Calling the library from your own Node script instead? See{" "}
				<a href={`${core}/docs/INTEGRATION.md#ci-gating-a-build-on-the-result`}>
					<code>INTEGRATION.md</code>
				</a>{" "}
				(on GitHub) for gating a build on the result.
			</p>
			<p>
				The CLI scans static HTML: it doesn't run the page's JavaScript. That suits built or
				server-rendered pages. For a client-rendered app, or rules that need layout, scan in a
				browser through one of the <a href="/getting-started/">browser bindings</a> instead.
			</p>
			<p>
				Every template gates the pipeline on the CLI's own exit codes, with no extra scripting:
			</p>
			<dl>
				<dt><code>0</code></dt>
				<dd>Clean: no <code>fail</code> outcome.</dd>
				<dt><code>1</code></dt>
				<dd>At least one <code>fail</code> outcome, or one <em>new</em> one with <code>--baseline</code>.</dd>
				<dt><code>2</code></dt>
				<dd>A usage or scan error.</dd>
			</dl>
			<p>
				A green pipeline means no check failed, or no new one did. It is not a conformance claim,
				and <code>cantTell</code> findings don't fail it.
			</p>

			<h2>GitHub Actions</h2>
			<h3>Basic: gate on exit code</h3>
			<CodeBlock
				lang="yaml"
				lines={[
					"name: Accessibility scan",
					"on: [pull_request]",
					"",
					"jobs:",
					"  a11y-scan:",
					"    runs-on: ubuntu-latest",
					"    steps:",
					"      - uses: actions/checkout@v4",
					"      - uses: actions/setup-node@v4",
					"        with:",
					"          node-version: 22",
					"      - run: npm ci && npm run build   # produce whatever static HTML you're scanning",
					"      - run: npx @surea11y/cli scan ./dist/index.html",
				]}
			/>
			<p>
				This fails the job the moment any <code>fail</code> outcome is found. An existing site
				with violations already in it doesn't need to disable the step: use the baseline variant
				below.
			</p>

			<h3>With a baseline (existing site, gate only on new violations)</h3>
			<CodeBlock
				lines={[
					"# Once, locally: record every current fail occurrence, commit the file.",
					{ text: "surea11y scan ./dist/index.html --write-baseline a11y-baseline.json", command: true },
					{ text: "git add a11y-baseline.json", command: true },
				]}
			/>
			<CodeBlock
				lang="yaml"
				lines={[
					"      - run: npm ci && npm run build",
					"      - run: npx @surea11y/cli scan ./dist/index.html --baseline a11y-baseline.json",
				]}
			/>
			<p>
				A baseline keeps known violations from failing the build; it doesn't make them
				acceptable. Fix them and shrink the file over time. See{" "}
				<a href="/conformance/baseline/">Baseline / allowlist</a> for what counts as "known" and
				what as "new", and how to regenerate the file as violations get fixed.
			</p>

			<h3>Uploading SARIF to GitHub Code Scanning</h3>
			<p>
				<code>upload-sarif</code> needs <code>security-events: write</code> permission and{" "}
				<strong>does not fail the job itself</strong>. To also fail the build on new violations,
				pair it with a separate gating step, or with <code>continue-on-error</code> and your own
				check.
			</p>
			<p>
				Findings that lean fail are <code>warning</code> alerts by default. Render the report with{" "}
				<code>{"renderSarifReport(result, { leanFailAs: 'error' })"}</code> from{" "}
				<code>@surea11y/core/sarif</code> and they are <code>error</code>s, so a gate on errors
				stops on likely failures too. See{" "}
				<a href="/results-reports/sarif-report/#options">SARIF options</a>.
			</p>
			<p>
				A baseline written with{" "}
				<code>{"buildBaselineEntries(result, { leanFail: true })"}</code> accepts the ones a page
				already has. See{" "}
				<a href="/conformance/baseline/#findings-that-lean-fail">Findings that lean fail</a>.
			</p>
			<CodeBlock
				lang="yaml"
				lines={[
					"name: Accessibility scan",
					"on: [pull_request]",
					"",
					"permissions:",
					"  contents: read",
					"  security-events: write",
					"",
					"jobs:",
					"  a11y-scan:",
					"    runs-on: ubuntu-latest",
					"    steps:",
					"      - uses: actions/checkout@v4",
					"      - uses: actions/setup-node@v4",
					"        with:",
					"          node-version: 22",
					"      - run: npm ci && npm run build",
					"      - name: Scan (report, don't fail the job here)",
					"        run: npx @surea11y/cli scan ./dist/index.html --baseline a11y-baseline.json --sarif results.sarif",
					"        continue-on-error: true",
					"        id: scan",
					"      - name: Upload SARIF to Code Scanning",
					"        uses: github/codeql-action/upload-sarif@v3",
					"        with:",
					"          sarif_file: results.sarif",
					"      - name: Fail the job on new violations",
					"        if: steps.scan.outcome == 'failure'",
					"        run: exit 1",
				]}
			/>
			<p>
				A known limitation: a scan of a <strong>local file</strong> in your checkout gets inline
				annotations in the Code Scanning UI; a scan of a <strong>live URL</strong> doesn't. SARIF
				and Code Scanning can only tie a finding to a real file in the repository. See{" "}
				<a href="/results-reports/sarif-report/">SARIF report</a>.
			</p>

			<h3 id="manual-checks-artifact">Publishing what the scan leaves to a person</h3>
			<p>
				A gate decides what rules can decide. To hand the rest to a person with each run, write
				two files and upload both as an artifact:
			</p>
			<ul>
				<li>the HTML report;</li>
				<li>
					a worksheet of the checks no rule decides in full (<code>--manual-checks</code>, needs{" "}
					<code>@surea11y/cli</code> 1.5.0 and core 1.15.0 or later).
				</li>
			</ul>
			<p>
				Neither changes the exit code. See <a href="/conformance/procedures/">Test procedures</a>.
			</p>
			<CodeBlock
				lang="yaml"
				lines={[
					"      - run: npx @surea11y/cli scan ./dist/index.html --html reports/report.html --manual-checks reports/manual-checks.html",
					"      - uses: actions/upload-artifact@v4",
					"        if: always()",
					"        with:",
					"          name: accessibility",
					"          path: reports/",
				]}
			/>

			<h2>Bitbucket Pipelines</h2>
			<p>
				Bitbucket Pipelines has no built-in dashboard that reads SARIF, like GitHub Code Scanning.
				So the practical integration point is the CLI's exit code, not <code>--sarif</code>.
				Optionally, add <code>--html</code> as a downloadable pipeline artifact.
			</p>
			<CodeBlock
				lang="yaml"
				lines={[
					"pipelines:",
					"  pull-requests:",
					"    '**':",
					"      - step:",
					"          name: Accessibility scan",
					"          image: node:22",
					"          script:",
					"            - npm ci",
					"            - npm run build",
					"            - npx @surea11y/cli scan ./dist/index.html --baseline a11y-baseline.json --html a11y-report.html",
					"          artifacts:",
					"            - a11y-report.html",
				]}
			/>
			<p>
				The step fails the pipeline on the CLI's exit code, like any other <code>script</code>{" "}
				entry. <code>a11y-report.html</code> is attached as a downloadable build artifact, so a
				reviewer can open it without re-running the scan locally. See{" "}
				<a href="/results-reports/html-report/">HTML report</a>.
			</p>

			<h2 id="junit-test-reports">JUnit test reports</h2>
			<p>
				GitLab, Azure DevOps, Jenkins and CircleCI show JUnit XML in their own test views. Each
				WCAG criterion becomes a suite and each rule a test. See{" "}
				<a href="/results-reports/junit-report/">JUnit report</a>.
			</p>
			<p>
				The CLI writes it with <code>--junit &lt;path&gt;</code> (<code>@surea11y/cli</code> 1.1.0
				or later), from the same scan as its other outputs. The report never changes the exit
				code, so the step still gates the build.
			</p>
			<h3>GitLab CI</h3>
			<CodeBlock
				lang="yaml"
				lines={[
					"a11y:",
					"  image: node:22",
					"  script:",
					"    - npm ci",
					"    - npm run build",
					"    - npx @surea11y/cli scan ./dist/index.html --junit a11y.junit.xml",
					"  artifacts:",
					"    when: always",
					"    reports:",
					"      junit: a11y.junit.xml",
				]}
			/>
			<p>
				<code>when: always</code> uploads the report even when the scan's exit code fails the job,
				which is exactly when the merge request widget is worth reading.
			</p>
			<h3>Azure DevOps</h3>
			<CodeBlock
				lang="yaml"
				lines={[
					"steps:",
					"  - script: |",
					"      npm ci",
					"      npm run build",
					"      npx @surea11y/cli scan ./dist/index.html --junit a11y.junit.xml",
					"    displayName: Accessibility scan",
					"  - task: PublishTestResults@2",
					"    condition: succeededOrFailed()",
					"    inputs:",
					"      testResultsFormat: JUnit",
					"      testResultsFiles: a11y.junit.xml",
				]}
			/>
			<p>
				<code>cantTell</code> rules arrive as skipped tests, never failures. With{" "}
				<code>--baseline</code>, failures already in the baseline are skipped tests too.
			</p>
			<p>
				The CLI has no flag to show <code>cantTell</code> rules as failures. Save the scan with{" "}
				<code>--json</code> and render it with <code>@surea11y/core/junit</code>, which needs{" "}
				<code>@surea11y/core</code> in the project's own <code>devDependencies</code>. Either option
				changes the report, not the CLI's exit code:
			</p>
			<dl>
				<dt><code>{"renderJunitReport(result, { cantTellAs: 'failure' })"}</code></dt>
				<dd>Every <code>cantTell</code> rule becomes a failure.</dd>
				<dt><code>{"{ leanFailAs: 'failure' }"}</code></dt>
				<dd>
					The narrower choice: only the <code>cantTell</code> findings that lean fail become
					failures, each with why and the steps to confirm it. See{" "}
					<a href="/results-reports/output-schema/#leans">Leans</a>.
				</dd>
			</dl>
			<p>
				See <a href="/results-reports/junit-report/">JUnit report</a> for both options.
			</p>

			<h2>Free-tier/private-repo minute limits</h2>
			<p>
				Some providers limit minutes on their free tier: Bitbucket Pipelines' free tier, for
				example, is 50 build-minutes a month on private workspaces. There, the CLI's{" "}
				<code>jsdom</code>-based scan of static or server-rendered HTML is far cheaper than
				driving a real browser.
			</p>
			<p>
				It trades away client-rendered content and real CSS layout. See{" "}
				<a href="https://github.com/SureA11y/cli/blob/main/docs/CLI.md#what-it-can-and-cant-scan">
					What it can and can't scan
				</a>{" "}
				in the CLI docs (on GitHub).
			</p>
			<p>
				Running SureA11y routinely as part of your testing? You can make that practice visible with{" "}
				<a href="/tested/">SureA11y Tested</a>.
			</p>
		</>
	);
}
