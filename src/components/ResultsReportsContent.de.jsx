import React from "react";
import { DataTable } from "./design-system/data/DataTable.jsx";

const formatRows = [
	{ format: <code>JSON</code>, use: "Integration, Speicherung und eigene Weiterverarbeitung", audience: "Entwicklungsteams und Plattformen" },
	{ format: "HTML", use: "Menschliche Prüfung eines konkreten Scans", audience: "QA und Audit" },
	{ format: "SARIF", use: "Integration in Werkzeuge zur Codeanalyse", audience: "Entwicklungs- und Security-Teams" },
	{ format: "JUnit", use: "Testansichten von CI-Dashboards", audience: "Entwicklungs- und QA-Teams" },
	{ format: "EARL", use: "Interoperabilität und ACT-Implementierungsberichte", audience: "Standards, Forschung und Konformität" },
];

export function ResultsReportsContent() {
	return (
		<>
			<p>
				Jeder Scan liefert ein einfaches JSON-Objekt. Die vier Berichtsformate werden aus genau
				diesem Objekt erzeugt, jedes für eine andere Leserschaft. Wählen Sie das, das zu den
				Personen passt, die es lesen werden.
			</p>
			<DataTable
				label="Ausgabeformate"
				rowKey="format"
				columns={[
					{ key: "format", label: "Format" },
					{ key: "use", label: "Hauptverwendung", wrap: true },
					{ key: "audience", label: "Zielgruppe" },
				]}
				rows={formatRows}
			/>

			<h2>Ausgabeschema</h2>
			<p>
				Der Vertrag, den jeder Runner liefert, und die Quelle aller anderen Formate. Einmal lesen
				lohnt sich, wenn Sie etwas auf einem Rohergebnis aufbauen. Es enthält:
			</p>
			<ul>
				<li>einen Eintrag pro Regel, einschließlich jedes <code>pass</code> und <code>notApplicable</code>, nie nur eine Liste von Verstößen;</li>
				<li>Details bis zum Element und einen Reason Code für alles, was eine Regel nicht entscheiden konnte;</li>
				<li>für jeden offenen Befund einer core-Regel, wie eine Person ihn beantwortet, und manchmal, wohin die Anhaltspunkte zeigen (eine <em>Tendenz</em>);</li>
				<li>das Ergebnis je WCAG-Kriterium;</li>
				<li>die Regeln, die ein Scan nicht ausgeführt hat, wenn sein Zeitbudget ihn abgebrochen hat, damit er nie als ohne Befunde gelesen wird.</li>
			</ul>
			<p>
				Die vollständige Struktur steht unter{" "}
				<a href="/results-reports/output-schema/">Ausgabeschema</a>.
			</p>

			<h2>HTML-Bericht</h2>
			<p>
				Der Bericht für Personen, die prüfen, aber keine Rohausgabe lesen wollen. Eine Datei, die
				sich in jedem Browser öffnet, ohne Server oder Build:
			</p>
			<ul>
				<li>eine Zusammenfassung in einfacher Sprache, dann die Verstöße;</li>
				<li>die Fragen, sortiert in wahrscheinlich nicht erfüllt, wahrscheinlich erfüllt und solche, die nur eine Person beurteilen kann, jeweils mit den Schritten zur Prüfung;</li>
				<li>das Ergebnis je WCAG-Kriterium, nach Stufe gruppiert, und was ein Mensch noch prüfen muss;</li>
				<li>darunter eine vollständige, durchsuchbare Tabelle.</li>
			</ul>
			<p>
				Siehe <a href="/results-reports/html-report/">HTML-Bericht</a>.
			</p>

			<h2>SARIF-Bericht</h2>
			<p>
				Senden Sie einen Scan an GitHub Code Scanning oder jedes andere Dashboard, das SARIF liest,
				ohne selbst einen Konverter zu schreiben. Jeder Befund hat einen stabilen, inhaltsbasierten
				Fingerprint, sodass ein Dashboard ihn über Commits hinweg verfolgt und eine{" "}
				<a href="/conformance/baseline/">Baseline</a> ihn weiter filtert. Ein Log ohne Ergebnisse
				heißt, dass unter den ausgeführten Prüfungen nichts gescheitert ist oder geprüft werden
				muss; es ist keine Konformitätsaussage. Siehe{" "}
				<a href="/results-reports/sarif-report/">SARIF-Bericht</a>.
			</p>

			<h2>JUnit-Bericht</h2>
			<p>
				Bringen Sie Barrierefreiheitsergebnisse in die Testansicht, die Ihre CI schon hat, neben
				Ihre Unit-Tests: GitLab, Azure DevOps, Jenkins, CircleCI. Jedes WCAG-Kriterium ist eine
				Suite und jede Regel ein Test, sodass ein Fehler, der sich auf einer Seite wiederholt, ein
				einziger fehlgeschlagener Test ist.
			</p>
			<p>
				Ein <code>cantTell</code> ist ein übersprungener Test,
				außer Sie lassen Befunde mit Tendenz zu <code>fail</code> scheitern. Eine grüne Suite heißt,
				dass die ausgeführten Regeln nichts gefunden haben, nicht dass das Kriterium erfüllt ist.
				Siehe <a href="/results-reports/junit-report/">JUnit-Bericht</a>.
			</p>

			<h2>EARL-Bericht</h2>
			<p>
				Ein W3C-EARL-Bericht in JSON-LD, der <strong>das Ergebnis jeder Regel angibt, nicht nur
				die Verstöße</strong>. Es ist das Format, das die ACT Rules Community Group für
				Implementierungsberichte akzeptiert, sodass jede Person nachprüfen kann, wie die Engine jede
				Regel umsetzt. Er ist weder eine Zertifizierung noch ein Nachweis der WCAG-Konformität.
				Siehe <a href="/results-reports/earl-report/">EARL-Bericht</a>.
			</p>
		</>
	);
}
