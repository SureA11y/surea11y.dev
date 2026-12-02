import React from "react";
import { CodeBlock } from "./design-system/core/CodeBlock.jsx";
import { DataTable } from "./design-system/data/DataTable.jsx";
import engine from "../data/engine.generated.json";

const core = "https://github.com/SureA11y/core/blob/main";

const earlOutcomeRows = [
	{ id: "pass", engine: <code>pass</code>, earl: <code>earl:passed</code> },
	{ id: "fail", engine: <code>fail</code>, earl: <code>earl:failed</code> },
	{ id: "cantTell", engine: <code>cantTell</code>, earl: <code>earl:cantTell</code> },
	{ id: "notApplicable", engine: <code>notApplicable</code>, earl: <code>earl:inapplicable</code> },
];

export function EarlReportContent() {
	return (
		<>
			<p>
				<code>@surea11y/core/earl</code> gibt Scan-Ergebnisse als{" "}
				<a href="https://www.w3.org/TR/EARL10-Schema/">EARL 1.0</a> in JSON-LD aus: das Vokabular,
				das das W3C veröffentlicht, um festzuhalten „dieses Tool hat diese Sache getestet und
				dieses Ergebnis bekommen“, und das Format, das die Community Group der{" "}
				<a href="https://act-rules.github.io/"><span lang="en">ACT Rules</span></a> als Implementierungsbericht
				akzeptiert.
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"const { renderEarlReport } = require('@surea11y/core/earl');",
					"",
					"const report = renderEarlReport(result, {",
					`  assertor: { name: 'surea11y', version: '${engine.version}' },`,
					"  mode: 'earl:automatic'",
					"});",
					"",
					"fs.writeFileSync('earl.jsonld', JSON.stringify(report, null, 2));",
				]}
			/>

			<h2>Wofür er gedacht ist</h2>
			<p>Zwei Zielgruppen, die dasselbe Dokument aus unterschiedlichen Gründen wollen.</p>
			<p>
				Ein <strong>Implementierungsbericht</strong> zeigt der <span lang="en">ACT Rules Community Group</span>, wie sich
				diese Engine bei ihren Testfällen verhält. Darüber wird eine Engine neben den anderen
				Implementierungen gelistet. Eine Listung ist keine Empfehlung, und das W3C prüft die Daten
				nicht. Korrekt heißt es <em>„als ACT-Implementierung gelistet“</em>, nie{" "}
				<em>„W3C-zertifiziert“</em>.
			</p>
			<p>
				Diese Engine veröffentlicht zwei Implementierungsberichte, beide von{" "}
				<code>scripts/act-report.js</code> aus dem neuesten Release neu erzeugt:
			</p>
			<ul>
				<li>
					<a href="https://surea11y.github.io/act-report/act-report.jsonld">Einen aus einem Scan in jsdom</a>,
					so wie die CLI und die Test-Matcher die Engine ausführen. Sein Assertor heißt „SureA11y“.
				</li>
				<li>
					<a href="https://surea11y.github.io/act-report/act-report-browser.jsonld">Einen aus einem
					Scan in Chromium</a> (<code>--runner=chromium</code>), so wie die Browser-Bindings sie
					ausführen. Sein Assertor heißt „SureA11y in a browser“, und die Beschreibung des Berichts
					nennt die Chromium-Version.
				</li>
			</ul>
			<p>
				Ein Workflow in <a href="https://github.com/SureA11y/act-report">SureA11y/act-report</a>{" "}
				veröffentlicht beide jeden Montag neu. Nach jedem Release wird er außerdem von Hand
				ausgeführt.
			</p>
			<p>
				Wer die Engine <strong>nutzt</strong>, bekommt ein Austauschformat. EARL ist das, was
				Barrierefreiheits-Tools lesen, wenn sie Ergebnisse aus mehr als einer Quelle
				zusammenführen müssen: etwa aus einem automatischen Scan und einem manuellen Audit oder aus
				mehreren Engines. Jede Aussage hält fest, wer sie getroffen hat und wie. Das lohnt sich
				unabhängig davon, ob je etwas irgendwo eingereicht wird.
			</p>

			<h2>Wie er sich von den anderen Berichten unterscheidet</h2>
			<p>
				<a href="/results-reports/sarif-report/">SARIF-Bericht</a> und <a href="/results-reports/html-report/">HTML-Bericht</a>{" "}
				enthalten beide <strong>nur Verstöße</strong>. Sie melden <code>fail</code>- und{" "}
				<code>cantTell</code>-Vorkommen und verwerfen alles andere. EARL ist das Gegenteil:{" "}
				<strong>Jede ausgeführte Regel wird zu einer Aussage, <code>pass</code> und{" "}
				<code>inapplicable</code> eingeschlossen</strong>.
			</p>
			<p>
				Denn ein Implementierungsbericht ist eine Aussage darüber, was die Engine{" "}
				<em>überall</em> entschieden hat. Eine Regel, die stumm blieb, weil sie nichts Anwendbares
				fand, ist ein Beleg, kein Rauschen. Nur so lässt sich unterscheiden zwischen „diese Engine
				hat geprüft und nichts zu prüfen gefunden“ und „diese Engine implementiert diese Regel gar
				nicht“.
			</p>
			<p>
				<strong>Jede Aussage betrifft eine Regel auf einem Subjekt.</strong> Ein{" "}
				<code>passed</code> einer Regel ist kein Urteil über das WCAG-Kriterium, dem sie
				zugeordnet ist. Die meisten Kriterien haben Teile, die keine Regel abdeckt. Siehe{" "}
				<a href="/conformance/wcag-mapping/">WCAG-Konformitätszuordnung</a>.
			</p>

			<h2>Aufbau</h2>
			<p>Der Graph ist nach Subjekt gruppiert, statt eine flache Liste von Aussagen zu sein:</p>
			<CodeBlock
				lang="json"
				lines={[
					"{",
					'  "@context": "https://www.w3.org/WAI/content-assets/wcag-act-rules/earl-context.json",',
					'  "@graph": [',
					"    {",
					'      "@type": "TestSubject",',
					'      "source": "https://example.test/",',
					'      "assertions": [',
					"        {",
					'          "@type": "Assertion",',
					'          "test": { "title": "img-alt-present", "isPartOf": ["WCAG2:non-text-content"] },',
					'          "result": { "outcome": "earl:failed" },',
					'          "assertedBy": {',
					'            "@type": "Assertor",',
					'            "name": "surea11y",',
					`            "release": { "@type": "Version", "revision": "${engine.version}" }`,
					"          },",
					'          "mode": "earl:automatic"',
					"        }",
					"      ]",
					"    }",
					"  ]",
					"}",
				]}
			/>
			<dl>
				<dt><code>source</code></dt>
				<dd>
					Die gescannte URL oder <code>about:blank</code>, wenn ein Ergebnis keine enthält.
					Enthalten mehrere Ergebnisse keine, wird jedes zu einem eigenen Subjekt, statt dass alle
					zu einem zusammenfallen: <code>about:blank#result-&lt;n&gt;</code>, nach seiner Position
					in der Liste (ab 1).
				</dd>
				<dt><code>test.title</code></dt>
				<dd>
					Die Regel-ID der Engine. In ACT-Begriffen ist eine Regel das <em>Verfahren</em>, das die
					Implementierung ausgeführt hat, und genau das benennt eine Regel-ID.
				</dd>
				<dt><code>test.isPartOf</code></dt>
				<dd>
					Die Erfolgskriterien, denen die Regel zugeordnet ist, als{" "}
					<code>WCAG2:&lt;criterion-id&gt;</code>. Jedes stammt aus einem Eintrag in{" "}
					<code>normativeMappings</code>, dessen <code>standard</code> <code>WCAG</code> ist oder
					fehlt (wie in SARIF) und der keinen <code>type</code> hat.
				</dd>
				<dd>
					Bei einer Regel, die kein Kriterium beansprucht, fehlt das Feld ganz. Eine leere Liste
					würde sich lesen wie „keine Zuordnung gefunden“ statt „bewusst keiner zugeordnet“.{" "}
					<code>aria-allowed-role</code>, <code>empty-heading</code> und{" "}
					<code>landmark-role-name-present</code> sind die automatischen Regeln der Engine in
					dieser Lage.
				</dd>
				<dd>
					Eine solche Regel kann trotzdem <code>fail</code> ergeben: <code>empty-heading</code> bei
					einer Überschrift ohne Namen. Ihre Aussage ist dann <code>earl:failed</code> ohne{" "}
					<code>isPartOf</code>, ein Fehlschlag der Regel, nicht eines WCAG-Kriteriums, denn sie
					beansprucht keins.
				</dd>
				<dd>
					<strong>Es folgt der WCAG-Stufe und -Version des Scans.</strong> Ein Kriterium, das der
					Scan ihretwegen aus <code>rulesResults</code> ausgelassen hat, wird nicht aufgeführt.
					Beispiele sind 1.4.6 (AAA) unter <code>engineOptions.wcagLevel: 'AA'</code> oder 4.1.1,
					wenn <code>{"includeRuleIds: ['duplicate-id']"}</code> unter WCAG 2.2 lief, da WCAG 2.2 es
					gestrichen hat.
				</dd>
				<dd>
					Eine Regel, deren sämtliche Kriterien ausgelassen werden, hat kein <code>isPartOf</code>.
					Die Aussage selbst bleibt, da sie die Regel betrifft.
				</dd>
				<dd>
					Ein Kriterium, das der Scan meldet, wird aufgeführt, etwa eine per ID genannte
					Zusammenfassung oberhalb der Stufe oder 4.1.1 in einem 2.2-Scan, der es ausgewählt hat.
					Ebenso jedes Kriterium eines Ergebnisses, das weder <code>engine.wcagLevel</code> noch{" "}
					<code>engine.wcagVersion</code> festhält.
				</dd>
				<dt><code>assertedBy</code></dt>
				<dd>
					Immer vorhanden, außer Sie übergeben <code>assertor: null</code>. Standardmäßig enthält es{" "}
					<code>surea11y</code> und die Engine-Version, die die Ergebnisse tragen.
				</dd>
				<dt><code>mode</code></dt>
				<dd>Erscheint nur, wenn Sie es angeben.</dd>
			</dl>
			<p>
				Kriterien-IDs werden aus dem Titel des Kriteriums abgeleitet (<code>Non-text Content</code>{" "}
				→ <code>non-text-content</code>). Eine Konformitätsstufe ist nicht nötig.
			</p>
			<p>
				<code>normativeMappings</code> enthält außerdem zwei Arten von Einträgen, die keine
				Erfolgskriterien sind. Beide können eine <code>requirement</code>-Nummer mit einem
				Kriterium teilen:
			</p>
			<ul>
				<li>Verweise auf Understanding-Dokumente, die einen <code>type</code> haben;</li>
				<li>
					Einträge anderer Normen (EN-301-549-Klauseln, die Anforderungen oder Checklistenpunkte
					eines Packs), die ihren eigenen <code>standard</code> nennen.
				</li>
			</ul>
			<p>
				Nur Einträge, deren <code>standard</code> <code>WCAG</code> ist oder fehlt und die keinen{" "}
				<code>type</code> haben, werden als Erfolgskriterien gelesen. <code>isPartOf</code> listet
				nur WCAG-Kriterien; Einträge anderer Normen werden weggelassen.
			</p>
			<p>
				Ein kompaktes Ergebnis (<code>engineOptions.output.detail: 'findings'</code>, siehe{" "}
				<a href="/results-reports/output-schema/#top-level-result">Ausgabeschema</a>) wird als das
				vollständige Ergebnis gelesen, für das es steht, und daher genauso gemeldet.
			</p>

			<h2>Ergebnisse</h2>
			<DataTable
				label="Engine-Ergebnisse in EARL"
				rowKey="id"
				columns={[
					{ key: "engine", label: "Engine", width: "30%" },
					{ key: "earl", label: "EARL", wrap: true },
				]}
				rows={earlOutcomeRows}
			/>
			<p>
				<code>earl:untested</code> steht für eine Regel, die der Scan ausgewählt und nicht mehr
				gestartet hat, weil sein Zeitbudget vorher aufgebraucht war (<code>notRun</code>; siehe{" "}
				<a href="/configuration/engine-options/#a-time-budget-timebudgetms">Zeitbudget</a>, ab
				core 1.18.0). Ausgenommen ist eine Regel, die ein anderes Ergebnis für dieselbe Seite
				ausgeführt hat.
			</p>
			<p>
				Jede andere Regel, die nicht ausgeführt wurde, liefert kein Ergebnis, über das sich etwas
				aussagen ließe. Sie trägt also keine Aussage bei statt einer
				„<span lang="en">untested</span>“-Aussage.
			</p>
			<p>
				<strong><code>cantTell</code> wird nicht negativ angerechnet.</strong> Nach den
				Konsistenzregeln von ACT darf eine automatische Implementierung bei manchen Beispielen,
				wenn auch nicht bei allen, „<span lang="en">cannot tell</span>“ melden und trotzdem als
				konsistent gelten.
			</p>
			<p>
				Was eine teilweise konsistente Implementierung <em>nicht</em> darf, ist ein falsch
				positives Ergebnis erzeugen: ein Beispiel scheitern lassen, das laut Regel bestehen soll
				oder nicht anwendbar ist. Das ist die Schwelle, auf die es ankommt. Sie ist eine
				Eigenschaft der Regeln, nicht dieses Berichts.
			</p>
			<p>
				Beim letzten vollständigen Lauf erzeugte die Engine <strong>null falsch positive
				Ergebnisse</strong> über die 957 Beispiele hinweg, die das W3C für ihre 60 zugeordneten
				Regeln veröffentlicht. Siehe{" "}
				<a href={`${core}/docs/ACT_RULE_MAPPING.md`}><code>ACT_RULE_MAPPING.md</code></a>. Führen
				Sie <code>scripts/act-testcase-check.js</code> für die aktuelle Zahl erneut aus, statt
				sich unbegrenzt auf diese zu verlassen.
			</p>

			<h2>Mehrere Ergebnisse, ein Bericht</h2>
			<p>
				<code>renderEarlReport</code> nimmt ein Array genauso an wie ein einzelnes Ergebnis, denn
				ein Bericht über viele Seiten ist der Normalfall:
			</p>
			<CodeBlock lang="js" lines={["renderEarlReport([homeResult, checkoutResult, searchResult], { assertor });"]} />
			<p>
				Ein Frame-übergreifendes Ergebnis von <a href="/results-reports/output-schema/#cross-frame-result"><code>runa11yCoreAcrossFrames</code></a> wird
				so übernommen, wie es ist, allein oder im Array. Jeder Frame, der geantwortet hat, ist ein
				weiteres Ergebnis und wird zu einem Subjekt unter seiner eigenen URL.
			</p>
			<p>
				Ein Frame unterhalb des obersten kann eine URL haben, die ihn nicht unterscheidet: Sie ist{" "}
				<code>about:srcdoc</code> oder <code>about:blank</code>, oder ein anderer Frame des
				Ergebnisses hat sie ebenfalls. Ein solcher Frame wird nach seiner URL und seinem Pfad
				benannt, den Selektoren, mit denen SARIF und JUnit ihn benennen, jeweils kodiert und mit{" "}
				<code>/</code> verbunden: <code>about:srcdoc#frame=%23pay</code>,{" "}
				<code>about:srcdoc#frame=%23widget/%23inner</code>.
			</p>
			<p>
				Wo selbst der Pfad geteilt wird, etwa bei den Frames eines Bindings, die keinen Selektor
				tragen, kommt seine Position unter den Frames des Ergebnisses hinzu, ab 1:{" "}
				<code>about:srcdoc#frame=iframe&amp;n=3</code>.
			</p>
			<p>
				Alles andere, was kein Scan-Ergebnis ist, etwa <code>null</code> oder ein String, wirft
				einen <code>TypeError</code>.
			</p>
			<p>
				Ergebnisse mit derselben URL werden zu einem Subjekt zusammengeführt. Wer dieselbe Seite
				mit unterschiedlichen <code>engineOptions</code> scannt, beschreibt immer noch eine
				Ressource, und der Kontext kann keine zwei Subjekte mit derselben Quelle ausdrücken.
			</p>
			<p>
				<strong>Treffen zwei Ergebnisse eine Aussage zur selben Regel für dieselbe URL, bleibt das
				schlechtere Ergebnis erhalten</strong>, sodass keine Reihenfolge der Eingaben einen
				Fehlschlag verbergen kann. Vom schlechtesten zum besten:
			</p>
			<ol>
				<li><code>earl:failed</code></li>
				<li><code>earl:cantTell</code></li>
				<li><code>earl:passed</code></li>
				<li><code>earl:inapplicable</code></li>
			</ol>
			<p>
				Das gilt auch für dieselbe Seite, gescannt bei zwei Viewport-Breiten. EARL hat keinen
				Begriff für die Bedingungen, unter denen eine Seite dargestellt wurde. Daher behält ein
				Bericht aus mehreren Breiten für jede Regel einen Fehlschlag bei irgendeiner Breite.
				Erzeugen Sie einen Bericht pro Breite, wenn die Breiten selbst eine Rolle spielen.
			</p>
			<p>
				Die Ausgabe ist deterministisch: Subjekte werden nach Quelle sortiert, Aussagen nach
				Regel-ID, und dieselben Eingaben erzeugen in jeder Reihenfolge byte-identische Ausgabe.
				Erst dadurch ist ein Diff zwischen zwei Engine-Versionen aussagekräftig.
			</p>
			<p>
				Die einzige Ausnahme sind Ergebnisse ohne URL, die nach ihrer Position in der Liste
				unterschieden werden (<code>about:blank#result-2</code>). Geben Sie jedem Ergebnis seine
				URL, wenn die Reihenfolge keine Rolle spielen soll.
			</p>

			<h2 id="several-profiles">Ein Scan mehrerer Profile</h2>
			<p>
				In einem Ergebnis <a href="/configuration/engine-options/#several-profiles">mehrerer
				Profile</a> (ab core 1.15.0) ist das <code>outcome</code> einer Prüfung das schlechteste, das
				ihre Profile ihr geben. Das kann das <code>fail</code> eines Standards für einen Befund
				sein, nach dem WCAG nur fragt.
			</p>
			<p>
				Jede Assertion übernimmt stattdessen das eigene Ergebnis der Regel, <code>checkOutcome</code>.
				Ein Attribut, das eine Rolle nicht unterstützt, das WAI-ARIA als <code>fail</code> wertet
				und nach dem WCAG 4.1.2 fragt, wird gegenüber <code>WCAG2:name-role-value</code> als{" "}
				<code>earl:cantTell</code> gemeldet. Das <code>fail</code> eines Standards wird also nie
				als WCAG-Fehlschlag gemeldet.
			</p>

			<h2>Optionen</h2>
			<DataTable
				label="Optionen des EARL-Berichts"
				rowKey="id"
				columns={[
					{ key: "option", label: "Option", width: "22%" },
					{ key: "meaning", label: "Bedeutung", wrap: true },
				]}
				rows={[
					{ id: "assertor", option: <code>assertor</code>, meaning: <><code>{"{ name, version }"}</code>. Der Name ist standardmäßig <code>surea11y</code>, und die Version, angegeben als <code>release</code> des Assertors, standardmäßig die <code>engine.version</code>, die die Ergebnisse tragen, wenn alle dieselbe tragen; Ergebnisse aus verschiedenen Releases erhalten keine, sofern Sie keine angeben. Übergeben Sie <code>null</code>, um <code>assertedBy</code> ganz wegzulassen.</> },
					{ id: "mode", option: <code>mode</code>, meaning: <>Ein EARL-Testmodus wie <code>'earl:automatic'</code>. Entfällt, wenn nicht angegeben.</> },
				]}
			/>
			<p>
				Haben alle Ergebnisse dieselben Packs ausgeführt (<code>engine.packs</code>), nennt der
				Assertor jedes als einen seiner Teile, unabhängig davon, welchen <code>assertor</code> Sie
				angeben (ab core 1.18.0):{" "}
				<code>{'"dct:hasPart": [{ "@type": "Software", "name": "@surea11y/pack-en301549", "release": { "@type": "Version", "revision": "1.5.0" } }]'}</code>.
			</p>
			<p>
				<code>null</code> als Optionen gilt als keine Optionen. Ein Schlüssel, den der Bericht nicht
				liest und der wie ein Tippfehler eines Schlüssels aussieht, den er liest (
				<code>asserter</code>), wird mit einem <code>console.warn</code> ignoriert, das die
				gemeinte Option nennt, so wie ein Scan bei <code>engineOptions</code> warnt.
			</p>

			<h2>Siehe auch</h2>
			<ul>
				<li><a href="/results-reports/output-schema/">Ausgabeschema</a>: das Ergebnis, das hier gelesen wird</li>
				<li>
					<a href={`${core}/docs/ACT_RULE_MAPPING.md`}><code>ACT_RULE_MAPPING.md</code></a>: welchen
					ACT-Regeln die Regeln der Engine entsprechen
				</li>
				<li>
					<a href={`${core}/docs/API_STABILITY.md`}><code>API_STABILITY.md</code></a>: was unter
					Semver fällt
				</li>
			</ul>
		</>
	);
}
