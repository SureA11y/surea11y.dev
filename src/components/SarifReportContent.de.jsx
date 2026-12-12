import React from "react";
import { CodeBlock } from "./design-system/core/CodeBlock.jsx";
import { DataTable } from "./design-system/data/DataTable.jsx";

const core = "https://github.com/SureA11y/core/blob/main";

const sarifLevelRows = [
	{ id: "fail", outcome: <code>fail</code>, level: <code>error</code>, meaning: "Deterministischer Verstoß: der Fall, an dem die CI scheitern soll." },
	{ id: "cantTell", outcome: <code>cantTell</code>, level: <code>warning</code>, meaning: "Erfordert manuelle Prüfung. Wird angezeigt, sollte aber allein keinen Build blockieren." },
	{ id: "leanFail", outcome: <><code>cantTell</code> mit Tendenz zu <code>fail</code>, mit <code>leanFailAs: 'error'</code></>, level: <code>error</code>, meaning: <>Offen, aber die Anhaltspunkte der Seite weisen auf einen Fehler (<a href="/results-reports/output-schema/#leans"><code>lean</code></a>). Eine Schranke auf <code>error</code> zählt ihn.</> },
];

const sarifFieldRows = [
	{ id: "ruleId", field: <code>results[].ruleId</code>, source: <code>checksResults[i].ruleId</code> },
	{ id: "message", field: <code>results[].message.text</code>, source: <><code>occurrence.summary</code> + <code>occurrence.hint</code>. Ein Vorkommen ohne Zusammenfassung (etwa das einer eigenen Regel) verwendet den Titel der Regel oder ihre ID: GitHub lehnt ein Ergebnis mit leerem Text ab. Bei einem offenen Befund folgen nach einer Leerzeile seine Schritte: <code>How to check:</code>, die nummerierten Schritte, dann <code>Passes when:</code> und <code>Fails when:</code>. So sagt ein Alert, wie er sich beantworten lässt.</> },
	{ id: "howToCheck", field: <code>results[].properties.howToCheck</code>, source: <>Die Schritte eines offenen Befunds, <code>{"{ steps, passWhen, failWhen }"}</code>, wie <a href="/results-reports/output-schema/#how-to-check"><code>occurrence.howToCheck</code></a> sie liefert. In Node erhält ein Ergebnis, das ohne sie kommt, wie das eines Bindings, sie dazu. Die Option <code>packs</code> (die Packs, die der Scan ausgeführt hat) fügt die eigenen einer Pack-Regel hinzu. Wie die Tendenz nicht Teil der Identität des Befunds.</> },
	{ id: "uri", field: <code>results[].locations[].physicalLocation.artifactLocation.uri</code>, source: <>Das gescannte Ziel. Siehe <a href="#sarif-locations">Fundorte</a> weiter unten.</> },
	{ id: "fqn", field: <code>results[].locations[].logicalLocations[].fullyQualifiedName</code>, source: <>Der Fundort des Elements, mit <code>kind: "element"</code>, wenn <code>occurrence.selector</code> ein nicht leerer String ist. Außerhalb eines Shadow Trees ist es der Selektor. In einem Shadow Tree sind es die Selektoren der Shadow Hosts und dann der eigene des Elements, verbunden mit <code>{" >>> "}</code>: <code>{"html > body > main > x-card >>> button"}</code>. Die <code>selector:</code>-Zeile von JUnit und der HTML-Bericht zeigen denselben Text.</> },
	{
		id: "fingerprint",
		field: <code>results[].partialFingerprints["surea11y/violation/v2"]</code>,
		source: (
			<>
				Der SHA-256-Digest, 64 Hexadezimalziffern, des Identitätsschlüssels{" "}
				<code>ruleId + reasonCode + html</code>, den{" "}
				<a href="/conformance/baseline/">Baseline / Allowlist</a> verwendet
				(<code>computeBaselineKey</code>). Ein Befund ohne Markup, etwa mit{" "}
				<code>output.includeHtml: false</code>, verwendet <code>selector</code> statt{" "}
				<code>html</code>. Der Fingerprint beruht auf dem Inhalt, nicht auf der Position: Derselbe
				Befund erhält in jedem Bericht denselben Digest. Siehe{" "}
				<a href="#fingerprint-changes">Wann sich ein Fingerprint ändert</a>.
			</>
		),
	},
	{
		id: "lineHash",
		field: <code>results[].partialFingerprints.primaryLocationLineHash</code>,
		source: (
			<>
				Die ersten 16 Hexadezimalziffern des Digests und eine Zählung,{" "}
				<code>&lt;16 hex digits&gt;:&lt;n&gt;</code> (unverändert gegenüber der Zeit vor{" "}
				<code>v2</code>). <code>n</code> zählt einen auf der Seite wiederholten Befund (dieselbe
				fehlerhafte Komponente zweimal). <span lang="en">GitHub Code Scanning</span> ordnet Alerts
				zwischen Uploads allein über dieses Feld zu. Ein DOM-Befund hat keine Zeile, die die
				Upload-Action von GitHub hashen könnte. Ohne das Feld wurden Alerts nach Position
				zugeordnet, und das Beheben eines Befunds konnte den Alert eines anderen schließen.
			</>
		),
	},
	{ id: "props", field: <><code>results[].properties.severity</code> / <code>.severityBasis</code> / <code>.confidence</code> / <code>.reasonCode</code> / <code>.html</code></>, source: <>Der eigene <code>severity</code> des Befunds, wo seine Regel ihre Befunde einstuft, sonst der seiner Regel, mit seiner <code>severityBasis</code> (<code>key</code> und <code>why</code>), wenn er eine hat. Dann die <code>confidence</code> der Regel, dazu der <code>reasonCode</code> und das <code>html</code>-Snippet, auf denen der Fingerprint oben beruht. Rein informativ, nicht Teil des SARIF-Schemas selbst.</> },
	{ id: "tags", field: <code>tool.driver.rules[].properties.tags</code>, source: <><code>accessibility</code>, <code>automatic</code> oder <code>manual</code>, ein <code>wcag-&lt;SC&gt;</code>-Tag pro Kriterium, ein <code>en301549-&lt;Klausel&gt;</code>-Tag pro Klausel, dann die eigenen <code>meta.tags</code> der Regel. Siehe <a href="#rule-tags">Tags der Regeln</a>.</> },
	{ id: "helpUri", field: <code>tool.driver.rules[].helpUri</code>, source: <><code>meta.helpUrl</code>, der Hilfelink der Regel, wenn er eine absolute <code>http(s)</code>-URL ist. Sonst das Understanding-Dokument des ersten WCAG-Kriteriums, dem die Regel zugeordnet ist. Fehlt bei einer Regel ohne beides. Das trifft auf keine eingebaute Regel zu: Eine eingebaute Regel ohne Kriterium verlinkt ihren Abschnitt im Regelkatalog.</> },
	{ id: "toolVersion", field: <code>tool.driver.version</code>, source: <>Die Option <code>toolVersion</code>, falls angegeben (ein Tool, das die Engine einbettet, übergibt seine eigene). Sonst <code>engine.version</code>, das Engine-Release, das das Ergebnis erzeugt hat. <code>"0.0.0"</code> nur bei einem Ergebnis ohne diesen Wert (aus einem Release vor 1.10.0) oder dessen <code>engine.version</code> kein String ist.</> },
	{ id: "category", field: <code>runs[0].automationDetails.id</code>, source: <>Die Option <code>category</code>, mit angehängtem <code>/</code>, falls sie keinen hat: GitHub liest alles bis zum letzten Schrägstrich als Kategorie. Fehlt, wenn keine Kategorie angegeben ist. Siehe <a href="#scanning-at-several-viewport-widths">Scannen bei mehreren Viewport-Breiten</a>.</> },
	{ id: "extensions", field: <code>tool.extensions</code>, source: <>Nur vorhanden, wenn der Scan mit Packs lief (<code>engine.packs</code>). Jedes Pack ist eine Tool-Komponente, <code>{"{ name, version }"}</code> (<code>{'{ "name": "@surea11y/pack-en301549", "version": "1.5.0" }'}</code>), nach Name sortiert, aus jedem Frame eines Frame-übergreifenden Ergebnisses. So weiß ein Dashboard, welches Pack in welchem Release die Regeln beurteilt hat, die ein Pack hinzugefügt hat. Ab core 1.18.0.</> },
	{ id: "runProps", field: <code>runs[0].properties</code>, source: <>Das Konformitätsziel des Laufs, die Opt-in-Regeln, die Packs und die Darstellungsbedingungen, aus der <code>engine</code> des Ergebnisses. Siehe <a href="#run-properties">Eigenschaften des Laufs</a>.</> },
];

const sarifOptionRows = [
	{ id: "toolVersion", option: <code>toolVersion</code>, def: <code>engine.version</code>, effect: <><code>tool.driver.version</code>, für ein Tool, das die Engine einbettet.</> },
	{ id: "informationUri", option: <code>informationUri</code>, def: <code>'https://github.com/SureA11y/core'</code>, effect: <><code>tool.driver.informationUri</code>, die Startseite des Tools.</> },
	{ id: "baselineEntries", option: <code>baselineEntries</code>, def: "keine", effect: <>Die Baseline-Datei wie gespeichert (<code>JSON.parse</code> davon) oder ihre <code>entries</code>-Liste; siehe <a href="/conformance/baseline/#file-format">Dateiformat</a>. Dort erfasste <code>fail</code>-Vorkommen werden weggelassen, wie mit <code>--baseline</code> (siehe unten). Ein Eintrag, den das vorherige Minor-Release unter einem Reason-Code geschrieben hat, der sich seitdem geändert hat, passt weiterhin zum Befund unter seinem neuen Code. Siehe <a href="/conformance/baseline/#upgrading">Upgrade</a>.</> },
	{ id: "allowProfilesNotRun", option: <code>allowProfilesNotRun</code>, def: <code>false</code>, effect: <>Ein Scan <a href="/configuration/engine-options/#several-profiles">mehrerer Profile</a>, der weniger ausgeführt hat, als er angefordert hat (<code>engine.profilesNotRun</code>), hat weniger geprüft, als von ihm verlangt war. Jedes nicht ausgeführte Profil ist eine <code>error</code>-Benachrichtigung, und der Aufruf ist nicht <code>executionSuccessful</code>. <code>true</code> macht daraus Warnungen. Wird gelesen wie <code>leanFailWcagOnly</code>. Ab core 1.15.0.</> },
	{ id: "category", option: <code>category</code>, def: "keine", effect: <><code>runs[0].automationDetails.id</code>. Siehe <a href="#scanning-at-several-viewport-widths">Scannen bei mehreren Viewport-Breiten</a>.</> },
	{ id: "leanFailAs", option: <code>leanFailAs</code>, def: <code>'warning'</code>, effect: <><code>'error'</code> meldet einen <code>cantTell</code>-Befund, dessen Tendenz zu <code>fail</code> weist, als <code>error</code>. So scheitert ein Build, der auf Fehler prüft, auch bei wahrscheinlichen Fehlern. Groß- und Kleinschreibung des Werts spielt keine Rolle; ein anderer Wert wirft einen <code>TypeError</code>. Best-Practice-Regeln zählen ebenfalls. Eine solche Regel, keinem WCAG-Kriterium zugeordnet, ergibt nie <code>fail</code>, und die Fakten, die sie feststellt, tendieren ohne Bedingung zu <code>fail</code>. Eine übersprungene Überschriftenebene (<code>heading-order</code>) ist also ein <code>error</code>. Ein Befund einer Regel, deren Kriterien alle außerhalb des Ziels des Scans liegen, bleibt ein <code>note</code>. Ein Befund, der zu <code>fail</code> tendiert und in <code>baselineEntries</code> einen mit <code>lean: 'fail'</code> gekennzeichneten Eintrag hat, bleibt ein <code>warning</code>.</> },
	{ id: "leanFailWcagOnly", option: <code>leanFailWcagOnly</code>, def: <code>false</code>, effect: <>Mit <code>leanFailAs: 'error'</code> hebt <code>true</code> nur die Befunde von Regeln an, die einem WCAG-Kriterium im Ziel des Scans zugeordnet sind. Die Tendenzen der Best-Practice-Regeln bleiben bei <code>warning</code>. So angegeben, wie eine Kommandozeile oder eine Umgebungsvariable es schreibt (<code>'true'</code>, <code>'false'</code>, <code>'1'</code>, <code>'0'</code>, <code>1</code>, <code>0</code>), wird der Wert als solcher gelesen, mit einer Warnung. Ein anderer String oder eine andere Zahl wird mit einer Warnung ignoriert. Ein Wert, der sich nicht lesen lässt (ein <code>BigInt</code>, ein Objekt), wirft einen <code>TypeError</code>, ebenso alles außer <code>true</code> oder <code>false</code> unter <code>strictOptions</code>. <code>leaningFailures(result, {"{ wcagOnly }"})</code> aus <code>@surea11y/core</code> listet die Befunde, die diese beiden Optionen anheben, vor Anwendung der Baseline.</> },
	{ id: "strictOptions", option: <code>strictOptions</code>, def: <code>false</code>, effect: <><code>true</code> (oder <code>'true'</code>, <code>'1'</code>, <code>1</code>) lässt einen Schalter, der als etwas anderes als <code>true</code> oder <code>false</code> angegeben ist, einen <code>TypeError</code> werfen, so wie <a href="/configuration/engine-options/#catching-mistakes-in-the-options-strictoptions"><code>engineOptions.strictOptions</code></a> es bei einem Scan tut. Ab core 1.18.0.</> },
	{ id: "packs", option: <code>packs</code>, def: "keine", effect: <>Die Packs, die der Scan ausgeführt hat (<code>engineOptions.packs</code>). In Node führen die offenen Befunde einer Pack-Regel die Schritte ihres eigenen <code>meta.review</code> mit (<code>properties.howToCheck</code>).</> },
];

export function SarifReportContent() {
	return (
		<>
			<p>
				<code>--sarif &lt;path&gt;</code> schreibt ein Log im Format{" "}
				<a href="https://docs.oasis-open.org/sarif/sarif/v2.1.0/sarif-v2.1.0.html">SARIF 2.1.0</a>.
				Das ist das Standardformat, das <span lang="en">GitHub Code Scanning</span> und andere
				SARIF-Dashboards lesen. Schreiben Sie es statt oder zusätzlich zum rohen Engine-Ergebnis von{" "}
				<code>--json</code>.
			</p>
			<CodeBlock lines={[{ text: "surea11y scan ./dist/index.html --sarif results.sarif", command: true }]} />
			<p>
				Einen GitHub-Actions-Workflow zum direkten Einfügen, der einen Scan ausführt und{" "}
				<code>results.sarif</code> in den Tab „<span lang="en">Security</span>“ hochlädt, finden
				Sie unter <a href="/configuration/ci-integration/">CI-Integration</a>.
			</p>

			<h2>Warum ein eigenes Format neben <code>--json</code></h2>
			<p>
				Das rohe Ergebnis von <code>--json</code> ist der eigene Vertrag dieser Engine, versioniert
				und stabil gemäß <a href={`${core}/docs/API_STABILITY.md`}><code>API_STABILITY.md</code></a>{" "}
				(auf GitHub, auf Englisch). Siehe{" "}
				<a href="/results-reports/output-schema/">Ausgabeschema</a>. SARIF ist ein anderer Vertrag,
				außerhalb dieses Projekts definiert und für Code-Scanning-Dashboards gebaut.
			</p>
			<p>
				Ein Eintrag in <code>checksResults[]</code> und ein SARIF-<code>result</code> entsprechen
				sich nicht 1:1. Deshalb <strong>ist das eine echte Umwandlung, keine erneute
				Serialisierung</strong>.
			</p>

			<h2>Was zu einem SARIF-Ergebnis wird</h2>
			<p>
				<strong>Nur <code>fail</code>- und <code>cantTell</code>-Vorkommen erzeugen SARIF-Ergebnisse</strong>,
				derselbe Ansatz „nur Verstöße“ wie beim{" "}
				<a href="/results-reports/html-report/">HTML-Bericht</a>.{" "}
				<strong>Ein Log ohne Ergebnisse sagt also, dass unter den gelaufenen Prüfungen nichts{" "}
				<code>fail</code> ergab oder eine Prüfung braucht.</strong> Es sagt nicht, was geprüft
				wurde, und es ist keine Konformitätsaussage. Dafür bewahren Sie das JSON-Ergebnis auf.
			</p>

			<h3>Benachrichtigungen</h3>
			<p>
				Ein Konsument behandelt jedes Ergebnis als Alarm. Was nichts beurteilt hat, wird daher nie
				zu einem Ergebnis, aber es wird auch nicht verworfen. Es ist eine Benachrichtigung in{" "}
				<code>runs[0].invocations[0].toolExecutionNotifications</code>.{" "}
				<strong>So liest eine Pipeline, die nur SARIF auswertet, Stille nicht als
				Unbedenklichkeitsbescheinigung.</strong>
			</p>
			<p>
				Eine <code>notApplicable</code>-Prüfung ist nicht immer leer. Eine Regel eines Packs oder
				eine eigene Regel kann ein Vorkommen anhängen, das erklärt, warum sie nichts zu beurteilen
				hatte. Die Regeln von core hängen keines an (seit 1.16.0). „Wurde nicht ausgewertet“ ist
				kein Alarm, daher wird daraus eine Benachrichtigung der Stufe <code>note</code>, mit der
				Regel, aus der sie stammt, in <code>associatedRule.id</code>:
			</p>
			<CodeBlock
				lang="json"
				lines={[
					'"invocations": [',
					"  {",
					'    "executionSuccessful": true,',
					'    "toolExecutionNotifications": [',
					"      {",
					'        "level": "note",',
					'        "message": { "text": "No form on this page could be checked: each is inside a closed shadow root." },',
					'        "associatedRule": { "id": "acme-form-review" }',
					"      }",
					"    ]",
					"  }",
					"]",
				]}
			/>
			<p>
				Die Kontrastregeln von core brauchen dafür keinen Hinweis: Text, dessen Kontrast sich nicht
				berechnen ließ, ist ein Ergebnis von <code>contrast-computable</code>.
			</p>
			<p>
				Der Block wird nur ausgegeben, wenn es etwas zu sagen gibt. Ein Lauf ohne Meldungen hat gar
				keinen <code>invocations</code>-Schlüssel, und eine Regel, die bestanden hat, schreibt keinen
				Hinweis.
			</p>
			<p>
				Eine Regel, die nicht abgeschlossen wurde, hat ebenfalls nichts beurteilt: Sie hat eine
				Ausnahme geworfen und ist daher <code>cantTell</code> ohne Vorkommen und mit einem{" "}
				<code>error</code>. Sie ist kein Ergebnis. Sie ist ein Hinweis der Stufe <code>error</code>{" "}
				in derselben Liste, <code>"The rule &lt;id&gt; did not complete: &lt;error&gt;"</code>,
				mit der Regel in <code>associatedRule.id</code>. So sieht die Lücke in der Abdeckung nicht
				wie ein Bestehen aus.
			</p>
			<p id="capped-occurrences">
				Eine Regel, von deren Vorkommen{" "}
				<a href="/configuration/engine-options/#a-cap-on-occurrences-outputmaxoccurrencesperrule"><code>engineOptions.output.maxOccurrencesPerRule</code></a>{" "}
				einige aus dem Ergebnis weggelassen hat, erhält eine Benachrichtigung der Stufe{" "}
				<code>note</code>:{" "}
				<code>"+&lt;n&gt; more occurrences of the rule &lt;id&gt; not listed: output.maxOccurrencesPerRule kept &lt;k&gt;"</code>.
				Ab core 1.18.0.
			</p>
			<p>
				Ein weggelassenes fehlgeschlagenes Vorkommen lässt sich nicht mit{" "}
				<code>baselineEntries</code> abgleichen. Kannte die Baseline jedes behaltene fehlgeschlagene
				Vorkommen, erhält die Regel daher ein <code>error</code>-Ergebnis für die weggelassenen:
				Reason-Code <code>OCCURRENCES_OMITTED</code>, an der Seite verortet. Ein begrenzter Scan wird
				nie als ohne Befunde gelesen.
			</p>
			<p id="rules-not-run">
				Eine Regel, die das Zeitbudget des Scans nicht mehr gestartet hat (<code>notRun</code>,
				siehe <a href="/configuration/engine-options/#a-time-budget-timebudgetms">Zeitbudget</a>),
				hat ebenfalls nichts geprüft. Sie ist eine Benachrichtigung der Stufe <code>error</code>,{" "}
				<code>"The rule &lt;id&gt; was not run: the scan reached its time budget of &lt;n&gt; ms first, so it checked nothing"</code>,
				mit der Regel in <code>associatedRule.id</code>. Der Aufruf ist nicht{" "}
				<code>executionSuccessful</code>. Ab core 1.18.0.
			</p>
			<p>
				In einem Scan mehrerer Profile ist ein Profil, das das Budget nicht mehr gestartet hat
				(<code>engine.profilesNotRun</code>, Grund <code>timeBudget</code>), ebenfalls ein{" "}
				<code>error</code>, unabhängig davon, was <code>allowProfilesNotRun</code> sagt.
			</p>

			<h3>Stufen</h3>
			<DataTable
				label="Engine-Ergebnisse als SARIF-Stufen"
				rowKey="id"
				columns={[
					{ key: "outcome", label: "Engine-Ergebnis", width: "22%" },
					{ key: "level", label: "SARIF-Stufe", width: "18%" },
					{ key: "meaning", label: "Bedeutung", wrap: true },
				]}
				rows={sarifLevelRows}
			/>
			<p>
				Ein offener Befund mit Tendenz führt sie in <code>properties.lean</code>, unabhängig von der
				Stufe, mit der er gemeldet wird:{" "}
				<code>{'{ "toward": "fail", "why": "The heading skips a level after the one before it." }'}</code>.
				Wo die Tendenz sie hat, führt er außerdem:
			</p>
			<dl>
				<dt><code>caution</code></dt>
				<dd>Was die Tendenz falsch machen könnte (<code>"A layout table can also hold numbers."</code>).</dd>
				<dt><code>measured</code></dt>
				<dd>
					Wie oft die Tendenz richtig lag
					(<code>{'{ "agreed": 47, "cases": 50, "corpus": "…", "coreVersion": "…" }'}</code>),
					sobald sie an fünf Fällen gezählt wurde. Das ist bisher bei keiner der Fall.
				</dd>
			</dl>
			<p>
				So zeigt ein Alert, was der <a href="/results-reports/html-report/">HTML-Bericht</a> neben
				der Tendenz zeigt. Ihre <code>signals</code>- und <code>i18n</code>-Schlüssel bleiben im
				Scan-Ergebnis.
			</p>
			<p id="outside-the-target">
				Eine Regel, deren sämtliche WCAG-Kriterien außerhalb des Ziels des Scans liegen, läuft
				trotzdem. Das ist eine AAA-Regel unter <code>engineOptions.wcagLevel: 'AA'</code> oder{" "}
				<code>duplicate-id</code> unter WCAG 2.2: die Kriterien, die der Scan aus{" "}
				<code>rulesResults</code> ausgelassen hat, wie bei den <code>wcag-&lt;SC&gt;</code>-Tags. Ihre{" "}
				<code>fail</code>- und <code>cantTell</code>-Befunde sind weiterhin Ergebnisse, auf der
				Stufe <code>note</code>. So sind sie sichtbar, ohne einen auf das Ziel begrenzten Build
				scheitern zu lassen. Jedes nennt den Grund in <code>properties.outsideTarget</code>:{" "}
				<code>{'{ "criteria": ["1.4.6"], "target": "WCAG 2.2 AA" }'}</code>.
			</p>
			<p>
				Jede ausgeführte Regel wird einmal in <code>runs[0].tool.driver.rules</code> aufgeführt,
				unabhängig davon, ob sie ein Ergebnis erzeugt hat. Ihr{" "}
				<code>defaultConfiguration.level</code> ergibt sich aus dem <code>type</code> der Regel:{" "}
				<code>automatic</code> (kann <code>fail</code> melden) → <code>error</code>,{" "}
				<code>manual</code> (nie <code>fail</code>) → <code>warning</code>.
			</p>
			<p>
				Eine Regel-ID, die in einem gespeicherten Ergebnis kein String ist, wird als ihr Text
				geschrieben. Eine Prüfung ohne Regel-ID nennt keine Regel und wird weggelassen, wie JUnit
				und EARL sie weglassen.
			</p>

			<h2 id="field-mapping">Feldzuordnung</h2>
			<DataTable
				label="SARIF-Feldzuordnung"
				rowKey="id"
				columns={[
					{ key: "field", label: "SARIF-Feld", width: "36%", wrap: true },
					{ key: "source", label: "Quelle", wrap: true },
				]}
				rows={sarifFieldRows}
			/>
			<p>
				Ein kompaktes Ergebnis (<code>engineOptions.output.detail: 'findings'</code>, siehe{" "}
				<a href="/results-reports/output-schema/#top-level-result">Ausgabeschema</a>) wird als das
				vollständige Ergebnis gelesen, für das es steht, und daher genauso gemeldet. Ein Ergebnis,
				dessen <code>standards</code>-Liste fehlt oder beschädigt ist, taggt trotzdem jede Norm, die
				seine Regeln nennen.
			</p>

			<h3 id="rule-tags">Tags der Regeln</h3>
			<p>
				<code>tool.driver.rules[].properties.tags</code> enthält, in dieser Reihenfolge:
			</p>
			<ul>
				<li><code>accessibility</code>;</li>
				<li><code>automatic</code> oder <code>manual</code>;</li>
				<li>ein <code>wcag-&lt;SC&gt;</code>-Tag pro WCAG-Erfolgskriterium in <code>meta.normativeMappings</code>, das WCAG-Stufe und -Version des Scans behalten;</li>
				<li>ein Tag <code>en301549-&lt;Klausel&gt;</code> pro EN-301-549-Klausel, die das Ergebnis trägt, z. B. <code>en301549-9.1.1.1</code> (nur wenn der Scan sie angefordert hat, siehe <a href="/configuration/engine-options/#other-standards-mappings">Andere Normen</a>);</li>
				<li>die eigenen <code>meta.tags</code> der Regel, auch bei einer eigenen Regel, ohne die internen Verwaltungs-Tags der Engine und ohne die Kriterien-Tags, die die <code>wcag-&lt;SC&gt;</code>-Tags bereits liefern.</li>
			</ul>
			<p>
				Ein Kriterium, das der Scan wegen seiner Stufe oder Version aus <code>rulesResults</code>{" "}
				ausgelassen hat, erhält kein Tag. Das ist ein AAA-Kriterium unter{" "}
				<code>engineOptions.wcagLevel: 'AA'</code> oder 4.1.1, wenn{" "}
				<code>{"includeRuleIds: ['duplicate-id']"}</code> unter WCAG 2.2 lief.
			</p>
			<p>
				Ein Kriterium, das der Scan meldet, behält sein Tag, etwa eine per ID genannte
				Zusammenfassung oberhalb der Stufe. Ebenso jedes Kriterium eines Ergebnisses, das weder{" "}
				<code>engine.wcagLevel</code> noch <code>engine.wcagVersion</code> festhält. Einträge zu
				Understanding-Dokumenten erhalten kein Tag.
			</p>
			<p>
				Die Regel bleibt, und ihre Ergebnisse auch, als Notes, wenn jedes Kriterium, dem sie
				zugeordnet ist, ausgelassen wird. Siehe{" "}
				<a href="#outside-the-target">Regeln außerhalb des Ziels</a>.
			</p>
			<p>
				EN-301-549-Klauselnummern sind in jeder Version, die sie enthält, gleich, daher trägt das Tag
				keine Version. Die Norm oder Checkliste eines Packs wird auf dieselbe Weise unter ihrem
				eigenen Schlüssel getaggt. Die id eines Checklistenpunkts, <code>acme-images</code>, ist sein
				eigenes Tag.
			</p>

			<h3 id="run-properties">Eigenschaften des Laufs</h3>
			<p>
				<code>runs[0].properties</code> übernimmt diese Felder aus der <code>engine</code> des
				Ergebnisses. Sie halten das Konformitätsziel des Laufs fest, damit ein Dashboard einen
				WCAG-2.1-Lauf von einem 2.2-Lauf unterscheiden kann und einen AA-Lauf von einem über alle
				Stufen. Sie fehlen bei Ergebnissen aus Releases, die diese Felder noch nicht kennen.
			</p>
			<dl>
				<dt><code>wcagVersion</code>, <code>wcagLevel</code></dt>
				<dd>WCAG-Version und -Stufe. <code>wcagLevel</code> steht da, wenn der Scan eine Stufe hatte: <code>engineOptions.wcagLevel</code> oder die, die sich aus seiner Auswahl ergibt.</dd>
				<dt><code>profile</code></dt>
				<dd>Das Profil; bei einem Scan mehrerer Profile das erste.</dd>
				<dt><code>profiles</code></dt>
				<dd>Nur bei einem Scan mehrerer Profile: jedes Profil, das er ausgeführt hat (<code>engine.profiles</code>).</dd>
				<dt><code>optInRules</code></dt>
				<dd>Die Tags der Opt-in-Regeln, die der Scan über sein Ziel hinaus hinzugefügt hat, falls vorhanden.</dd>
				<dt><code>packs</code></dt>
				<dd>Wenn der Scan mit Packs lief: <code>engine.packs</code>, jedes als <code>name@version</code>.</dd>
				<dt><code>environment</code></dt>
				<dd>
					Eine Kopie von <code>engine.environment</code>, die Bedingungen, unter denen die Seite
					dargestellt wurde: <code>layout</code>, <code>viewport</code>,{" "}
					<code>devicePixelRatio</code>, <code>colorScheme</code>, <code>forcedColors</code>,{" "}
					<code>fonts</code> und jedes weitere Feld, das sie hat, die der Hooks eingeschlossen.
					Siehe <a href="/results-reports/output-schema/#top-level-result">Ausgabeschema</a>.
				</dd>
			</dl>

			<h3 id="fingerprint-changes">Wann sich ein Fingerprint ändert</h3>
			<p>
				<strong>Ein Befund, dessen Reason-Code sich ändert, erhält einen anderen Digest.</strong>{" "}
				Sein Code-Scanning-Alert wird einmal geschlossen, und der Befund kommt als neu zurück. Siehe{" "}
				<a href="/conformance/baseline/">Baseline / Allowlist</a>. Releases, die Fingerprints
				geändert haben:
			</p>
			<ul>
				<li>
					Wer von core 1.8 oder älter kommt, also von vor <code>primaryLocationLineHash</code>,
					sieht beim ersten Upload einmalig, dass die bestehenden Alerts geschlossen und als neue
					wieder geöffnet werden. Ein in GitHub verworfener Alert muss erneut verworfen werden.
				</li>
				<li>
					Vor 1.11 enthielt <code>surea11y/violation/v1</code> den Schlüssel selbst. Ein Tool, das{" "}
					<code>v1</code> gelesen hat, sieht jeden Befund einmalig als neu.
				</li>
				<li>
					In 1.14 erhielten die Befunde der siebzehn Regeln, die seitdem einen Code angeben, und die
					der nach Ursache aufgeteilten Codes einen anderen Digest.
				</li>
				<li>
					In 1.18 wird ein Befund ohne Markup über seinen Selektor erkannt. Vorher teilten sich alle
					solchen Befunde einer Regel und eines Reason-Codes einen Digest.
				</li>
				<li>
					Ebenfalls in 1.18 ändert sich einmalig der Digest eines Befunds, dessen Markup einen
					Klassennamen mit einem geschützten Leerzeichen oder ein durch das Snippet-Limit
					abgeschnittenes Start-Tag enthält.
				</li>
			</ul>

			<h2 id="sarif-locations">Fundorte</h2>
			<p>
				Ein DOM-basierter Scan hat keine Zeile oder Spalte zu melden. Deshalb ist{" "}
				<code>physicalLocation.artifactLocation.uri</code> das gescannte Ziel selbst, keine
				Position in einer Quelldatei:
			</p>
			<dl>
				<dt>Scans lokaler Dateien</dt>
				<dd>
					Eine Datei im aktuellen Arbeitsverzeichnis wird zu einem Pfad relativ dazu, mit
					Schrägstrichen und prozentkodierten Segmenten (<code>build%20out/index.html</code>).
					Entspricht er einer echten Datei in Ihrem Repository, kann{" "}
					<span lang="en">GitHub Code Scanning</span> den Befund als Inline-Annotation anzeigen.
				</dd>
				<dd>
					Eine Datei außerhalb des Arbeitsverzeichnisses wird zu einer absoluten{" "}
					<code>file:</code>-URL. Sie wird nicht zu einem relativen Pfad, der mit <code>../</code>{" "}
					aus dem Repository hinausführt und den ein Konsument nicht auflösen könnte.
				</dd>
				<dt>URL-Scans</dt>
				<dd>
					Die gescannte URL selbst. <span lang="en">GitHub Code Scanning</span> listet den Befund
					trotzdem auf, kann aber keine Inline-Annotation an eine URL hängen, die keine Datei im
					Repository ist. Das liegt daran, wie SARIF und <span lang="en">Code Scanning</span>{" "}
					Befunde mit dem Quellcode verknüpfen, und ist keine Einschränkung von surea11y.
				</dd>
				<dd>
					Für Inline-Annotationen scannen Sie die gerenderte HTML-Datei (z. B. ein Build-Artefakt)
					statt einer Live-URL.
				</dd>
				<dd>
					Die URL wird so geschrieben, wie ein URL-Parser sie serialisiert. Was ein URI nicht
					aufnehmen kann, wird also prozentkodiert (<code>https://example.test/a%20b</code>).
				</dd>
				<dt>Andere Ziele</dt>
				<dd>
					Ein Ergebnis, dessen <code>url</code> keine URL ist, etwa der Pfad, unter dem eine Seite
					gescannt wurde (<code>runDomRulesInPage('dist/my page.html', …)</code>), wird zu einem
					relativen Pfad. Er hat Schrägstriche und prozentkodierte Segmente
					(<code>dist/my%20page.html</code>). Ein Windows-Pfad wird zu einer absoluten{" "}
					<code>file:</code>-URL.
				</dd>
				<dd>
					Ein Ergebnis ohne <code>url</code> oder mit einer, die kein String ist, wird bei{" "}
					<code>about:blank</code> verortet.
				</dd>
			</dl>
			<p>
				Der Fundort des Elements wird zusätzlich als{" "}
				<code>logicalLocations[].fullyQualifiedName</code> mitgeführt: sein Selektor, bei einem
				Element in einem Shadow Tree mit den Selektoren seiner Shadow Hosts und{" "}
				<code>{" >>> "}</code> davor. Ein Konsument, der logische Fundorte liest, erfährt so auch
				ohne brauchbaren physischen Fundort, um welches Element es geht.
			</p>

			<h2 id="cross-frame-results">Frame-übergreifende Ergebnisse</h2>
			<p>
				Ein Ergebnis von <code>runa11yCoreAcrossFrames</code> oder aus einem Scan mit{" "}
				<code>.frames(true)</code> eines Bindings ist ein einziger Lauf: Die Befunde jedes Frames
				sind Ergebnisse darin. Siehe{" "}
				<a href="/results-reports/output-schema/#cross-frame-result">Ausgabeschema</a>.
			</p>
			<p>
				Ein Befund in einem Frame wird im Dokument dieses Frames verortet
				(<code>artifactLocation.uri</code> ist die URL des Frames). Er trägt den Pfad des Frames in{" "}
				<code>properties.frame</code>:
			</p>
			<CodeBlock
				lang="json"
				lines={[
					'"properties": {',
					'  "severity": "serious",',
					'  "confidence": "high",',
					'  "reasonCode": "DEFAULT",',
					'  "html": "<img src=\\"card.png\\">",',
					'  "frame": ["#checkout"]',
					"}",
				]}
			/>
			<p>
				Der Pfad ist auch Teil der Identität des Befunds (<code>partialFingerprints</code>). Derselbe
				Mangel in der Seite und in einem Frame, oder in zwei Frames, sind daher zwei Alerts.
			</p>
			<p>
				Ein Frame, der nicht geantwortet hat (kein Responder, oder eine Zeitüberschreitung), ist ein
				Hinweis der Stufe <code>warning</code>, da darin nichts geprüft wurde:{" "}
				<code>"The frame #ads (https://ads.example/) was not scanned: &lt;error&gt;"</code>.
			</p>

			<h2 id="scanning-at-several-viewport-widths">Scannen bei mehreren Viewport-Breiten</h2>
			<p>
				Eine layoutabhängige Regel kann bei einer Viewport-Breite fehlschlagen und bei einer anderen
				bestehen (siehe <a href="/help/known-limitations/">Bekannte Einschränkungen</a>). Daher sind
				zwei Breiten einer Seite zwei Analysen, nicht eine. Geben Sie jeder ihre eigene Kategorie:
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"const { renderSarifReport } = require('@surea11y/core/sarif');",
					"",
					"for (const width of [390, 1280]) {",
					"  // ...scan the page at this width into `result`...",
					"  fs.writeFileSync(`a11y-${width}.sarif`, renderSarifReport(result, { category: `a11y-${width}` }));",
					"}",
				]}
			/>
			<p>
				Laden Sie dann jede Datei einzeln hoch. <span lang="en">GitHub Code Scanning</span>{" "}
				behandelt jede Kategorie als eigene Analyse.
			</p>
			<p>
				Innerhalb einer Kategorie ersetzt ein späterer Upload den früheren, und ein Alert, der darin
				fehlt, wird geschlossen. Zwei Breiten, die unter derselben Kategorie hochgeladen werden,
				würden einen breitenspezifischen Alert bei jedem Lauf öffnen und wieder schließen. GitHub
				lehnt außerdem eine einzelne SARIF-Datei ab, die zwei Runs desselben Tools und derselben
				Kategorie enthält.
			</p>
			<p>
				<code>github/codeql-action/upload-sarif</code> hat einen Input <code>category</code>, der
				dieselbe Aufgabe übernimmt, wenn die Datei keine Kategorie trägt.
			</p>
			<p>
				Die Identität eines Befunds enthält den Viewport nicht und muss es auch nicht. Dasselbe
				Element mit demselben Mangel ist bei jeder Breite derselbe Befund; die Kategorie hält die
				Analysen auseinander. <code>runs[0].properties.environment</code> hält den Viewport fest,
				den jeder Lauf verwendet hat.
			</p>

			<h2 id="options">Optionen</h2>
			<p>
				<code>renderSarifReport(result, options)</code> aus <code>@surea11y/core/sarif</code>{" "}
				gibt das Log als JSON-Text zurück. Es nimmt:
			</p>
			<DataTable
				label="Optionen von renderSarifReport"
				rowKey="id"
				columns={[
					{ key: "option", label: "Option", width: "22%" },
					{ key: "def", label: "Standard", width: "30%", wrap: true },
					{ key: "effect", label: "Wirkung", wrap: true },
				]}
				rows={sarifOptionRows}
			/>
			<p>
				<code>null</code> als Optionen gilt als keine Optionen. Ein Schlüssel, den der Bericht nicht
				liest, kann wie ein Tippfehler eines Schlüssels aussehen, den er liest
				(<code>categroy</code>, oder <code>baseline</code> für <code>baselineEntries</code>). Er
				wird mit einem <code>console.warn</code> ignoriert, das die gemeinte Option nennt, so wie
				ein Scan bei <code>engineOptions</code> warnt.
			</p>

			<h2>Kombination mit <code>--baseline</code></h2>
			<p>
				Ein generischer SARIF-Konsument kennt kein eigenes Konzept für „bekannt, nicht daran
				scheitern“. Die einzige getreue Art, eine Baseline in der SARIF-Ausgabe zu berücksichtigen,
				ist daher,{" "}
				<strong>bereits bekannte <code>fail</code>-Vorkommen ganz wegzulassen, statt sie auf{" "}
				<code>warning</code> herabzustufen</strong>:
			</p>
			<CodeBlock lines={[{ text: "surea11y scan ./dist/index.html --baseline baseline.json --sarif results.sarif", command: true }]} />
			<p>
				<code>cantTell</code>-Vorkommen werden nie durch eine Baseline weggelassen.{" "}
				<code>--write-baseline</code> erfasst nur <code>fail</code>-Vorkommen.
			</p>
			<p>
				Eine Baseline, die mit <code>{"buildBaselineEntries(result, { leanFail: true })"}</code>{" "}
				geschrieben wurde, erfasst auch die Befunde, die zu <code>fail</code> tendieren, als mit{" "}
				<code>lean: 'fail'</code> gekennzeichnete Einträge. Siehe{" "}
				<a href="/conformance/baseline/#findings-that-lean-fail">Baseline / Allowlist</a>. Unter{" "}
				<code>leanFailAs: 'error'</code> bleibt ein solcher Befund ein <code>warning</code>, statt
				zu <code>error</code> angehoben zu werden. So kann ein Team die wahrscheinlichen Fehler, die
				es schon hat, akzeptieren und trotzdem bei neuen scheitern lassen.
			</p>

			<h2>Kombination mit <code>--html</code>/<code>--json</code></h2>
			<p>
				<code>--sarif</code>, <code>--html</code> und <code>--json</code> sind unabhängige
				Ausgabe-Flags. Übergeben Sie in einem Lauf jede beliebige Kombination: Jedes schreibt bzw.
				gibt seinen eigenen Bericht aus demselben einzelnen Scan aus.
			</p>
		</>
	);
}
