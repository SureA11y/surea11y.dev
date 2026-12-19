import React from "react";
import { CodeBlock } from "./design-system/core/CodeBlock.jsx";

const core = "https://github.com/SureA11y/core/blob/main";

export function CiIntegrationContent() {
	return (
		<>
			<p>
				Vorlagen zum direkten Einfügen, die die{" "}
				<a href="https://github.com/SureA11y/cli#readme">CLI</a> (
				<code>npx @surea11y/cli scan ...</code>) in <span lang="en">GitHub Actions</span>, <span lang="en">Bitbucket Pipelines</span>, <span lang="en">GitLab CI</span> und <span lang="en">Azure DevOps</span>{" "}
				ausführen. Diese Seite behandelt die CLI als Pipeline-Schritt.
			</p>
			<p>
				Sie rufen die Bibliothek aus Ihrem eigenen Node-Skript auf? Wie Sie einen Build vom
				Ergebnis abhängig machen, steht in{" "}
				<a href={`${core}/docs/INTEGRATION.md#ci-gating-a-build-on-the-result`}>
					<code>INTEGRATION.md</code>
				</a>{" "}
				(auf GitHub).
			</p>
			<p>
				Die CLI scannt statisches HTML: Sie führt das JavaScript der Seite nicht aus. Das passt zu
				gebauten oder serverseitig gerenderten Seiten. Für eine clientseitig gerenderte App oder
				Regeln, die ein Layout brauchen, scannen Sie stattdessen im Browser mit einem der{" "}
				<a href="/getting-started/">Browser-Bindings</a>.
			</p>
			<p>
				Jede Vorlage steuert die Pipeline über die Exit-Codes der CLI selbst, ohne zusätzliches
				Skript:
			</p>
			<dl>
				<dt><code>0</code></dt>
				<dd>Bestanden: kein <code>fail</code>-Ergebnis.</dd>
				<dt><code>1</code></dt>
				<dd>Mindestens ein <code>fail</code>-Ergebnis, mit <code>--baseline</code> mindestens ein <em>neues</em>.</dd>
				<dt><code>2</code></dt>
				<dd>Ein Aufruf- oder Scan-Fehler.</dd>
			</dl>
			<p>
				Eine grüne Pipeline bedeutet, dass keine Prüfung fehlgeschlagen ist, bzw. keine neue. Sie
				ist keine Konformitätsaussage, und <code>cantTell</code>-Befunde lassen sie nicht
				scheitern.
			</p>

			<h2><span lang="en">GitHub Actions</span></h2>
			<h3>Einfach: Gating über den Exit-Code</h3>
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
				Damit schlägt der Job fehl, sobald irgendein <code>fail</code>-Ergebnis gefunden wird.
				Eine bestehende Website mit bereits vorhandenen Verstößen muss den Schritt nicht
				deaktivieren: Verwenden Sie die Baseline-Variante unten.
			</p>

			<h3>Mit Baseline (bestehende Website, Gating nur bei neuen Verstößen)</h3>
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
				Eine Baseline verhindert, dass bekannte Verstöße den Build scheitern lassen; sie macht
				sie nicht akzeptabel. Beheben Sie sie und verkleinern Sie die Datei mit der Zeit. Unter{" "}
				<a href="/conformance/baseline/">Baseline / Allowlist</a> erfahren Sie, was als
				„bekannt“ und was als „neu“ gilt und wie Sie die Datei neu erzeugen, während Verstöße
				behoben werden.
			</p>

			<h3>SARIF zu <span lang="en">GitHub Code Scanning</span> hochladen</h3>
			<p>
				<code>upload-sarif</code> benötigt die Berechtigung <code>security-events: write</code>{" "}
				und <strong>lässt den Job selbst nicht fehlschlagen</strong>. Soll der Build bei neuen
				Verstößen auch fehlschlagen, kombinieren Sie es mit einem separaten Gating-Schritt oder mit{" "}
				<code>continue-on-error</code> plus eigener Prüfung.
			</p>
			<p>
				Befunde, die zu <code>fail</code> tendieren, sind standardmäßig{" "}
				<code>warning</code>-Alerts. Erzeugen Sie den Bericht mit{" "}
				<code>{"renderSarifReport(result, { leanFailAs: 'error' })"}</code> aus{" "}
				<code>@surea11y/core/sarif</code>, dann sind sie <code>error</code>s, sodass ein Gating auf
				Fehler auch bei wahrscheinlichen Fehlschlägen stoppt. Siehe{" "}
				<a href="/results-reports/sarif-report/#options">Optionen</a> im SARIF-Bericht.
			</p>
			<p>
				Eine mit <code>{"buildBaselineEntries(result, { leanFail: true })"}</code> geschriebene
				Baseline akzeptiert die, die eine Seite schon hat. Siehe{" "}
				<a href="/conformance/baseline/#findings-that-lean-fail">Befunde mit Tendenz zu{" "}
				<code>fail</code></a>.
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
				Eine bekannte Einschränkung: Der Scan einer <strong>lokalen Datei</strong> in Ihrem
				Checkout erhält Inline-Annotationen in der Code-Scanning-Oberfläche, der Scan einer{" "}
				<strong>Live-URL</strong> nicht. SARIF und <span lang="en">Code Scanning</span> können einen
				Befund nur einer tatsächlichen Datei im Repository zuordnen. Siehe{" "}
				<a href="/results-reports/sarif-report/">SARIF-Bericht</a>.
			</p>

			<h3 id="manual-checks-artifact">Veröffentlichen, was der Scan einer Person überlässt</h3>
			<p>
				Ein Gate entscheidet, was Regeln entscheiden können. Um den Rest mit jedem Lauf an eine
				Person zu übergeben, schreiben Sie zwei Dateien und laden beide als Artefakt hoch:
			</p>
			<ul>
				<li>den HTML-Bericht;</li>
				<li>
					ein Arbeitsblatt der Prüfungen, die keine Regel vollständig entscheidet (
					<code>--manual-checks</code>, ab <code>@surea11y/cli</code> 1.5.0 und core 1.15.0).
				</li>
			</ul>
			<p>
				Keines von beiden ändert den Exit-Code. Siehe{" "}
				<a href="/conformance/procedures/">Prüfverfahren</a>.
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

			<h2><span lang="en">Bitbucket Pipelines</span></h2>
			<p>
				<span lang="en">Bitbucket Pipelines</span> hat kein eingebautes Dashboard, das SARIF liest,
				wie <span lang="en">GitHub Code Scanning</span>. Der praktische Integrationspunkt ist daher
				der Exit-Code der CLI, nicht <code>--sarif</code>. Optional ergänzen Sie{" "}
				<code>--html</code> als herunterladbares Pipeline-Artefakt.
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
				Der Schritt lässt die Pipeline über den Exit-Code der CLI fehlschlagen, wie jeder andere{" "}
				<code>script</code>-Eintrag. <code>a11y-report.html</code> wird als herunterladbares
				Build-Artefakt angehängt, sodass jemand im Review ihn öffnen kann, ohne den Scan lokal
				erneut auszuführen. Siehe <a href="/results-reports/html-report/">HTML-Bericht</a>.
			</p>

			<h2 id="junit-test-reports">JUnit-Testberichte</h2>
			<p>
				GitLab, Azure DevOps, Jenkins und CircleCI zeigen JUnit-XML in ihren eigenen
				Testansichten. Jedes WCAG-Kriterium wird zu einer Suite und jede Regel zu einem Test. Siehe{" "}
				<a href="/results-reports/junit-report/">JUnit-Bericht</a>.
			</p>
			<p>
				Die CLI schreibt ihn mit <code>--junit &lt;path&gt;</code> (<code>@surea11y/cli</code>{" "}
				1.1.0 oder neuer) aus demselben Scan wie ihre anderen Ausgaben. Der Bericht ändert nie den
				Exit-Code, sodass der Schritt den Build weiterhin steuert.
			</p>
			<h3><span lang="en">GitLab CI</span></h3>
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
				<code>when: always</code> lädt den Bericht auch dann hoch, wenn der Exit-Code des Scans den
				Job fehlschlagen lässt — also genau dann, wenn sich ein Blick in das Merge-Request-Widget
				lohnt.
			</p>
			<h3><span lang="en">Azure DevOps</span></h3>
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
				<code>cantTell</code>-Regeln erscheinen als übersprungene Tests, nie als Fehlschläge. Mit{" "}
				<code>--baseline</code> sind auch Fehlschläge, die schon in der Baseline stehen,
				übersprungene Tests.
			</p>
			<p>
				Für <code>cantTell</code>-Regeln als Fehlschläge hat die CLI kein Flag. Speichern Sie den
				Scan mit <code>--json</code> und erzeugen Sie den Bericht mit{" "}
				<code>@surea11y/core/junit</code>; dafür braucht das Projekt <code>@surea11y/core</code> in
				seinen eigenen <code>devDependencies</code>. Beide Optionen ändern den Bericht, nicht den
				Exit-Code der CLI:
			</p>
			<dl>
				<dt><code>{"renderJunitReport(result, { cantTellAs: 'failure' })"}</code></dt>
				<dd>Jede <code>cantTell</code>-Regel wird zu einem Fehlschlag.</dd>
				<dt><code>{"{ leanFailAs: 'failure' }"}</code></dt>
				<dd>
					Die engere Wahl: Nur die <code>cantTell</code>-Befunde, die zu <code>fail</code>{" "}
					tendieren, werden zu Fehlschlägen, jeweils mit Begründung und den Schritten, um sie zu
					bestätigen. Siehe <a href="/results-reports/output-schema/#leans">Tendenzen</a>.
				</dd>
			</dl>
			<p>
				Beide Optionen beschreibt der{" "}
				<a href="/results-reports/junit-report/">JUnit-Bericht</a>.
			</p>

			<h2>Minutenlimits bei Free-Tier und privaten Repositories</h2>
			<p>
				Manche Anbieter begrenzen die Minuten ihres Free-Tiers: Das von{" "}
				<span lang="en">Bitbucket Pipelines</span> umfasst zum Beispiel 50 Build-Minuten pro Monat
				für private Workspaces. Dort ist der <code>jsdom</code>-basierte Scan der CLI, von
				statischem oder serverseitig gerendertem HTML, deutlich günstiger, als einen echten Browser
				zu steuern.
			</p>
			<p>
				Dafür verzichten Sie auf clientseitig gerenderten Inhalt und echtes CSS-Layout. Siehe{" "}
				<a href="https://github.com/SureA11y/cli/blob/main/docs/CLI.md#what-it-can-and-cant-scan">
					<span lang="en">What it can and can't scan</span>
				</a>{" "}
				in der CLI-Dokumentation (auf GitHub).
			</p>
			<p>
				Führen Sie SureA11y regelmäßig als Teil Ihrer Tests aus? Mit <a href="/tested/">SureA11y Tested</a> können Sie diese Praxis sichtbar machen.
			</p>
		</>
	);
}
