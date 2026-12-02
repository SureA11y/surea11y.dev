import React from "react";

export function ConfigurationContent() {
	return (
		<>
			<p>
				Jeder Runner nimmt dasselbe einfache <code>engineOptions</code>-Objekt. Es gibt keine
				Konfigurationsdatei zu pflegen und keine eigenen CLI-Flags, die synchron bleiben müssen:
				Die CLI und jedes Binding bauen dieses Objekt aus ihren eigenen Flags oder Methoden. Was Sie
				hier lernen, gilt überall, wo Sie einen Scan ausführen.
			</p>

			<h2>Engine-Optionen</h2>
			<p>
				Beschränken Sie einen Scan auf das, wofür Sie verantwortlich sind, nicht mehr und nicht
				weniger. Mit den Engine-Optionen können Sie:
			</p>
			<ul>
				<li>Regeln nach WCAG-Version und -Stufe, nach einem Profil wie <code>wcag21-aa</code>, nach ID oder nach Tag auswählen;</li>
				<li>einen Scan nach mehreren Profilen zugleich beurteilen, etwa WCAG neben WAI-ARIA oder Ihrer eigenen Richtlinie;</li>
				<li>nur wenige Prüfungen ausführen und trotzdem die WCAG-Kriterien erhalten, zu denen sie gehören;</li>
				<li>störende Widgets ausnehmen, für alle Regeln oder für eine;</li>
				<li>die Kontrastprüfungen für eine prüfende Person oder für ein unbeaufsichtigtes CI-Gate einstellen;</li>
				<li>eine schwere Seite im Zeitlimit einer CI halten und einen Fehler, der sich in jeder Tabellenzeile wiederholt, in einem lesbaren Ergebnis.</li>
			</ul>
			<p>
				Die EN-301-549-Profile von core funktionieren noch, sind aber veraltet: Dieser Standard
				kommt jetzt als <a href="/configuration/packs/#en-301-549-pack">Pack</a>. Das Section-508-Profil,
				WCAG 2.0 AA unter anderem Namen, weicht <code>wcag20-aa</code>. Die vollständige Referenz
				steht unter <a href="/configuration/engine-options/">Engine-Optionen</a>.
			</p>

			<h2>Packs</h2>
			<p>
				Prüfen Sie gegen mehr als WCAG, ohne die Engine zu forken. Ein Pack bringt einen nationalen
				Standard, die Barrierefreiheitsrichtlinie Ihrer Organisation oder ein paar eigene Regeln
				mit, und die Engine führt es aus wie ihre eigenen Regeln:
			</p>
			<ul>
				<li>seine Profile wählen aus, was läuft, und jeder seiner Checklistenpunkte liefert ein eigenes Ergebnis;</li>
				<li>jeder Bericht zeigt sie neben den WCAG-Kriterien;</li>
				<li>dasselbe Pack funktioniert in Node, in jedem Binding, in den Test-Matchern und in der CLI;</li>
				<li><code>npx surea11y-pack new</code> schreibt eines, das seine eigenen Tests direkt besteht.</li>
			</ul>
			<p>
				Zwei sind installationsbereit: EN 301 549 und WAI-ARIA 1.2, das an dem scheitern lässt, was
				WAI-ARIA verlangt, wo WCAG nur fragt. Siehe <a href="/configuration/packs/">Packs</a>, um
				eines zu verwenden oder selbst zu schreiben.
			</p>

			<h2>CI-Integration</h2>
			<p>
				Bringen Sie ein Barrierefreiheits-Gate in Ihre Pipeline, ohne es selbst zu schreiben.
				Vorlagen zum Einfügen, die:
			</p>
			<ul>
				<li>einen Build vom Exit-Code der CLI abhängig machen (GitHub Actions, Bitbucket Pipelines);</li>
				<li>mit einer Baseline die Probleme akzeptieren, die eine Website schon hat, sodass nur neue scheitern;</li>
				<li>SARIF an GitHub Code Scanning senden, wo Ihr Team ohnehin hinschaut;</li>
				<li>Ergebnisse als JUnit in die Testansichten von GitLab und Azure DevOps bringen.</li>
			</ul>
			<p>
				Die vollständigen Vorlagen stehen unter{" "}
				<a href="/configuration/ci-integration/">CI-Integration</a>.
			</p>

			<h2>Locales</h2>
			<p>
				Geben Sie Ihrem Team Befunde in der Sprache, die es am schnellsten liest. Regeltitel,
				Meldungen, die Schritte unter „So prüfen Sie es“ und die Prüfverfahren gibt es auf
				Englisch, Französisch, Deutsch, Spanisch und Japanisch. Fehlt ein Text, wird Englisch
				verwendet, nie eine Leerstelle, und jedes Ergebnis nennt die verwendete Locale. Siehe{" "}
				<a href="/configuration/locales/">Locales</a> für die Abdeckung und wie Sie ein eigenes
				Wörterbuch einbringen.
			</p>
		</>
	);
}
