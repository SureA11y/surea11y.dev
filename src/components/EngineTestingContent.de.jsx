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
				surea11y wird an den Testfällen des W3C geprüft, und seine Geschwindigkeit wird mit seinen früheren Versionen verglichen. Diese Seite sagt, wie das geschieht, was herauskam und was es nicht beweist.
			</p>

			<h2 id="w3c-test-cases">Die Testfälle des W3C</h2>
			<p>
				Das W3C veröffentlicht die <a href="https://www.w3.org/WAI/standards-guidelines/act/rules/"><span lang="en">ACT Rules</span></a>: wie man ein bestimmtes Barrierefreiheitsproblem prüft, mit Beispielseiten und der richtigen Antwort zu jeder. Für 60 davon hat surea11y eine entsprechende Regel, und das W3C liefert 957 Beispiele.
			</p>
			<p>
				Jede entsprechende Regel läuft auf allen ihren Beispielen, zweimal: in jsdom, wie die Kommandozeile und die Test-Matcher sie nutzen, und in Chromium, wie die Browser-Pakete sie nutzen.
			</p>
			<DataTable
				minWidth="24rem"
				caption={"Ergebnisse von core 1.22.1 auf den 957 Beispielen"}
				columns={[
					{ key: "what", label: "Was schiefging", rowHeader: true },
					{ key: "jsdom", label: "jsdom" },
					{ key: "chromium", label: "Chromium" },
				]}
				rows={[
					{ id: "false-positives", what: "Gute Beispiele, die durchfallen (Fehlalarme)", jsdom: "0", chromium: "0" },
					{ id: "not-flagged", what: "Schlechte Beispiele, zu denen nichts gemeldet wird", jsdom: "22", chromium: "17" },
				]}
			/>
			<p>
				Die meisten schlechten Beispiele ohne Meldung sind Ermessensfragen, etwa ob eine Überschrift den Text darunter beschreibt. <a href={`${core}/docs/ACT_RULE_MAPPING.md`}><code>ACT_RULE_MAPPING.md</code></a> (auf GitHub, auf Englisch) nennt jedes einzelne mit dem Grund.
			</p>

			<h3 id="how-it-is-counted">Wie gezählt wird</h3>
			<ul>
				<li><strong>Eine Regel nach der anderen.</strong> Ein Beispiel ist für eine ACT-Regel geschrieben, daher zählt nur die entsprechende Regel. Eine andere Regel kann auf derselben Seite wegen eines eigenen Problems fehlschlagen.</li>
				<li><strong>Eine Frage ist kein Fehler.</strong> Kann eine Regel nicht entscheiden, gibt sie <code>cantTell</code> zurück. ACT erlaubt das. Bei einem schlechten Beispiel zählt das als bemerkt, denn ein Mensch wird gebeten nachzusehen.</li>
				<li><strong>Zwei XML-Beispiele werden beide Male in jsdom gelesen.</strong> Chromium zeigt an ihrer Stelle eine eigene Seite, sodass vom W3C-Beispiel nichts zu scannen bleibt.</li>
				<li><strong>Ein Fehlalarm hält eine Version auf.</strong> Die Prüfung in jsdom läuft vor jeder Veröffentlichung, und ein einziger Fehlalarm blockiert sie.</li>
			</ul>

			<h2 id="speed">Geschwindigkeit</h2>
			<p>
				Jede Version wird in Chromium mit der vorherigen verglichen, auf denselben Seiten und abwechselnd, damit ein langsamer Moment beide trifft. Core 1.22.0 wurde auf zehn großen Seiten gemessen:
			</p>
			<ul>
				<li>Es brauchte 2 bis 5 % weniger Zeit als 1.21.1.</li>
				<li>Es brauchte 1,51-mal so lange wie 1.8.0 auf der Seite, die alle Regeln nutzt. Die Regeln prüfen mehr als damals, und das kostet Zeit.</li>
				<li>Core 1.22.1 braucht so lange wie 1.22.0.</li>
			</ul>
			<p>
				Verglichen werden nur Versionen von surea11y. <a href={`${core}/docs/PERFORMANCE.md`}><code>PERFORMANCE.md</code></a> (auf GitHub, auf Englisch) enthält die Methode und den Verlauf seit 1.8.0.
			</p>

			<h2 id="what-this-does-not-show">Was das nicht zeigt</h2>
			<ul>
				<li><strong>Echte Seiten sind komplizierter.</strong> Die Beispiele des W3C sind klein, und die Regeln wurden mit ihnen entwickelt. Keine Fehlalarme dort sind kein Versprechen für jede Seite.</li>
				<li><strong>Nicht jede Regel ist abgedeckt.</strong> surea11y {engine.version} hat {rules.length} Regeln, und viele haben keine ACT-Regel, an der sie geprüft werden könnten. Sie stützen sich auf die eigenen Tests von surea11y.</li>
				<li><strong>Ihre Zeiten werden anders sein.</strong> Sie hängen von Ihren Seiten und Ihrem Rechner ab. Die gemessenen Seiten sind absichtlich groß, kleine gewinnen vielleicht weniger.</li>
				<li><strong>Über Konformität sagt es nichts.</strong> Siehe <a href="/conformance/automation-limits/">Was Automatisierung nicht erkennt</a>.</li>
			</ul>

			<h2 id="check-it-yourself">Prüfen Sie es selbst</h2>
			<p>
				Beide Prüfungen liegen im Repository von core. Sie laden die Beispiele des W3C herunter, daher dauert der erste Lauf eine Weile:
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
				Das Ergebnis jedes Beispiels wird auch veröffentlicht, für <a href={`${report}/act-report.jsonld`}>jsdom</a> und für <a href={`${report}/act-report-browser.jsonld`}>Chromium</a>, als <a href="/results-reports/earl-report/">EARL</a>-Berichte. Sie werden jede Woche aus der neuesten Version auf npm neu erstellt.
			</p>
			<p>
				Haben Sie eine Seite gefunden, auf der surea11y etwas Richtiges als Fehler meldet? <a href="https://github.com/SureA11y/core/issues">Melden Sie es auf GitHub</a>.
			</p>
		</>
	);
}
