import React from "react";
import engine from "../data/engine.generated.json";

export function RulesIntroContent() {
	return (
		<>
			<p>
				Die {engine.composites} zusammengesetzten Regeln pro WCAG-Erfolgskriterium sind hier nicht
				aufgeführt. Sie sind keine einzeln konfigurierbaren Regeln und gehören zu{" "}
				<a href="/conformance/wcag-mapping/">Konformität</a>.
			</p>
			<p>
				Die Spalte „Fragen“ zählt die Fragen, die eine Regel einer Person überlassen kann (
				<code>cantTell</code>). Zu jeder nennt die Seite der Regel die Schritte, um sie zu
				beantworten.
			</p>
			<p>
				Die Spalte „Schweregrad“ nennt die höchste Stufe einer Regel. Eine Regel stuft jeden Befund
				ein, auf einer Seite kann ihr Ergebnis also niedriger sein. Ihre Seite führt jede Stufe auf,
				mit Grund.
			</p>
			<p>
				Um automatische und manuelle Regeln, den Aufbau der Regel-IDs und WCAG-Facetten geht es
				unter <a href="/rules/organization/">Wie die Regeln aufgebaut sind</a>.
			</p>
		</>
	);
}
