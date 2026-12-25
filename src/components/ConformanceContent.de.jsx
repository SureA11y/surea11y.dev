import React from "react";

export function ConformanceContent() {
	return (
		<>
			<p>
				<strong>Ein Scan ohne Verstöße ist für sich allein keine Aussage über WCAG-Konformität.</strong>{" "}
				Dieser Bereich erklärt, wie sich Regelergebnisse zu einem Ergebnis je Kriterium
				zusammensetzen, was dieses Ergebnis abdeckt und was nicht, und wie Sie CI an neuen
				Problemen scheitern lassen, ohne jeden Build zu blockieren, bis die alten behoben sind.
			</p>

			<h2>WCAG-Konformitätszuordnung</h2>
			<p>
				Sehen Sie, wie Regeln, Abdeckungsfacetten und die Regeln, die jedes WCAG-Kriterium melden,
				zusammenhängen. Sie beantwortet die Frage, auf die es ankommt: Was kann ein automatisiertes
				Ergebnis aussagen, und wo hört es auf? Sie behandelt:
			</p>
			<ul>
				<li>warum ein Kriterium, dessen Prüfungen alle <code>pass</code> ergaben, <code>cantTell</code> lautet, teilweise geprüft, statt eines vagen „sieht gut aus“;</li>
				<li>wie Sie eine Stufe (A, AA oder AAA) in jeder WCAG-Version ansteuern, per Tags oder Profil;</li>
				<li>welche Kriterien ein Scan mit wenigen benannten Prüfungen meldet;</li>
				<li>die EN-301-549-Klausel, die jedes Kriterium wiedergibt.</li>
			</ul>
			<p>
				Siehe <a href="/conformance/wcag-mapping/">WCAG-Konformitätszuordnung</a>.
			</p>

			<h2>Prüfverfahren</h2>
			<p>
				Ein Scan ist die halbe Bewertung; die andere Hälfte ist eine Person, die prüft, was Regeln
				nicht entscheiden können. Core liefert auch diese Hälfte. Für jedes Kriterium, das seine
				Regeln bewerten, gibt es die Schritte, die nötigen Werkzeuge und wie ein erfülltes und ein
				nicht erfülltes Ergebnis aussieht, in fünf Sprachen. Nutzen Sie sie als Daten, als
				Referenzseite oder als Arbeitsblatt, mit oder ohne Scan. Siehe{" "}
				<a href="/conformance/procedures/">Prüfverfahren</a>.
			</p>

			<h2>Baseline / Allowlist</h2>
			<p>
				Lassen Sie nicht den ersten Scan einer bestehenden Website jeden Build blockieren. Erfassen
				Sie einmal, was schon bekannt ist, und lassen Sie CI nur an neuen Problemen scheitern. Das
				ist der Unterschied zwischen „Wir können nichts ausliefern, bis alles perfekt ist“ und „Wir
				erkennen Regressionen ab heute“, und es bringt ein Team dazu, das Gate einzuschalten.
			</p>
			<ul>
				<li>Sie kann auch die Befunde mit Tendenz zu <code>fail</code> akzeptieren.</li>
				<li>Eine Baseline deckt einen Scan mehrerer Profile ab.</li>
				<li>Eine vor einem Upgrade geschriebene Baseline passt noch ein Minor-Release lang.</li>
				<li>Ein abgebrochener Scan oder ein gekapptes Ergebnis geht nie stillschweigend durch.</li>
			</ul>
			<p>
				Siehe <a href="/conformance/baseline/">Baseline / Allowlist</a>.
			</p>

			<h2>Was Automatisierung nicht erkennt</h2>
			<p>
				Jede automatisierte Prüfung zu bestehen ist nicht dasselbe wie barrierefrei zu sein. Ein
				Scan bestätigt, dass ein Alternativtext existiert, nicht dass es der richtige ist, und er
				drückt nie eine Taste. Zu wissen, wo der Scan aufhört, sagt Ihnen, wie viel Arbeit noch übrig
				ist. Die Seite behandelt:
			</p>
			<ul>
				<li>die WCAG-Kriterien, die keine Regel ansieht, nach dem Grund gruppiert;</li>
				<li>häufige Fälle, die ein Scan besteht, und was die Engine jeweils dagegen tut;</li>
				<li>wie die Engine eine Lücke benennt, statt zu raten;</li>
				<li>einen Prozess, der Scans, manuelle Prüfungen und ein Audit verbindet.</li>
			</ul>
			<p>
				Siehe <a href="/conformance/automation-limits/">Was Automatisierung nicht erkennt</a>.
			</p>

			<h2>Wie die Engine getestet wird</h2>
			<p>
				Ein Werkzeug, das Ihre Seiten beurteilt, sollte zeigen, wie es selbst beurteilt wird. Diese Seite nennt die Ergebnisse an den Testfällen des W3C, wie sich die Scandauer zwischen Versionen ändert, was beides nicht beweist, und die Befehle zum Wiederholen.
			</p>
			<p>
				Siehe <a href="/conformance/engine-testing/">Wie die Engine getestet wird</a>.
			</p>
		</>
	);
}
