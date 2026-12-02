import React from "react";
import { DataTable } from "./design-system/data/DataTable.jsx";
import { ResultBadge } from "./design-system/results/ResultBadge.jsx";
import rules from "../data/rules.generated.json";

const core = "https://github.com/SureA11y/core/blob/main";

const packageRows = [
	{ id: "playwright", want: "Barrierefreiheit in Playwright-Tests prüfen", install: <><code>@surea11y/playwright</code> + <code>@surea11y/core</code></> },
	{ id: "puppeteer", want: "Barrierefreiheit in Puppeteer-Tests prüfen", install: <><code>@surea11y/puppeteer</code> + <code>@surea11y/core</code></> },
	{ id: "selenium", want: "Barrierefreiheit in Selenium-Tests prüfen", install: <><code>@surea11y/selenium</code> + <code>@surea11y/core</code></> },
	{ id: "cypress", want: "Barrierefreiheit in Cypress-Tests prüfen", install: <><code>@surea11y/cypress</code> + <code>@surea11y/core</code></> },
	{ id: "webdriverio", want: "Barrierefreiheit in WebdriverIO-Tests prüfen", install: <><code>@surea11y/webdriverio</code> + <code>@surea11y/core</code></> },
	{ id: "test-matchers", want: "Barrierefreiheit in Komponenten- oder Unit-Tests mit Jest/Vitest prüfen", install: <><code>@surea11y/test-matchers</code> + <code>@surea11y/core</code></> },
	{ id: "cli", want: "Seiten im Terminal oder in einer CI-Pipeline scannen, als statisches HTML oder in Chromium", install: <code>@surea11y/cli</code> },
	{ id: "pack-en301549", want: "Gegen die EN 301 549, die europäische Norm, prüfen, mit jedem der obigen", install: <><a href="/configuration/packs/#en-301-549-pack"><code>@surea11y/pack-en301549</code></a> + <code>@surea11y/core</code></> },
	{ id: "pack-wai-aria", want: "ARIA gegen WAI-ARIA 1.2 selbst prüfen, neben WCAG oder für sich", install: <><a href="/configuration/packs/#wai-aria-pack"><code>@surea11y/pack-wai-aria</code></a> + <code>@surea11y/core</code></> },
	{ id: "pack-own", want: "Gegen eigene Regeln, Profile oder eine eigene Norm prüfen, öffentlich oder intern", install: <>Ein eigenes Pack: siehe <a href="/configuration/packs/#writing-a-pack">Ein Pack schreiben</a></> },
	{ id: "core", want: "Die Engine auf ein DOM anwenden, das Sie bereits haben", install: <code>@surea11y/core</code> },
	{ id: "core-build", want: "Ein eigenes Tool auf der Engine aufbauen: eine CLI, eine Erweiterung, ein Dashboard, einen Berichtsgenerator", install: <code>@surea11y/core</code> },
];

export function OverviewLead() {
	return (
		<>
			<p>
				<a href="https://github.com/SureA11y/core">@surea11y/core</a> ist eine <strong>Engine für Barrierefreiheitstests</strong>.
				Sie führen sie in Ihrer Testsuite, in CI oder auf der Kommandozeile aus.
			</p>
			<p>
				Sie implementiert das{" "}
				<a href="https://www.w3.org/TR/act-rules-format/"><span lang="en">ACT Rules Format</span></a>{" "}
				des W3C und wird an den Testfällen geprüft, die ACT selbst veröffentlicht. Lässt sich ein
				Fall nicht automatisch entscheiden, sagt sie das und erklärt Ihnen, wie Sie ihn selbst
				prüfen.
			</p>
			<p>
				<em><span lang="en">Sure</span></em> heißt: Gewissheit über das, was bekannt ist, und Ehrlichkeit über das, was es nicht ist.
			</p>
		</>
	);
}

export function OverviewContent() {
	return (
		<>
			<h2>Vier Ergebnisse</h2>
			<p>
				Jede Regel trifft eine deterministische Entscheidung, mit einem von vier Ergebnissen:
			</p>
			<dl className="outcome-list">
				<dt><ResultBadge lang="en" aria-hidden="true" state="fail" /> <code>fail</code></dt>
				<dd>Ein Verstoß, der sich an der Seite nachweisen lässt. Objektiven Fällen vorbehalten.</dd>
				<dt><ResultBadge lang="en" aria-hidden="true" state="pass" /> <code>pass</code></dt>
				<dd>
					Die Bedingung dieser Regel ist erfüllt. <strong>Keine Aussage darüber, dass die Seite barrierefrei ist.</strong>
				</dd>
				<dt><ResultBadge lang="en" aria-hidden="true" state="unknown" /> <code>cantTell</code></dt>
				<dd>Eine Person muss entscheiden, und das Ergebnis sagt, was unklar war.</dd>
				<dt><ResultBadge lang="en" aria-hidden="true" state="na" /> <code>notApplicable</code></dt>
				<dd>Die Regel hat hier nichts zu prüfen.</dd>
			</dl>
			<p>
				<code>cantTell</code> ist der Kern des Projekts. Eine Engine, die stillschweigend weglässt,
				was sie nicht entscheiden kann, <strong>liefert Ihnen einen kürzeren Bericht und eine falsche Vorstellung von Abdeckung</strong>.
			</p>
			<p>
				Das vollständige Ergebnis beschreibt das{" "}
				<a href="/results-reports/output-schema/">Ausgabeschema</a>; wie sich Ergebnisse zu einem
				Urteil je Kriterium zusammensetzen, die{" "}
				<a href="/conformance/wcag-mapping/">WCAG-Konformitätszuordnung</a>.
			</p>

			<h2>Was ein cantTell Ihnen gibt</h2>
			<p>Ein <code>cantTell</code> ist eine Frage, und sie kommt mit allem, was Sie zur Antwort brauchen.</p>
			<dl>
				<dt>Schritte zur Prüfung</dt>
				<dd>
					Einige Schritte, die bei dem genannten Element beginnen, und was Sie sehen, wenn es
					erfüllt oder nicht erfüllt ist, in der Sprache des Scans. Siehe{" "}
					<a href="/results-reports/output-schema/#how-to-check">So prüfen Sie es</a>.
				</dd>
				<dt>Eine Tendenz</dt>
				<dd>
					Gibt die Seite Anhaltspunkte, tendiert der Befund zu <code>pass</code> oder{" "}
					<code>fail</code> und sagt, warum. Sobald eine Tendenz an mindestens fünf ACT-Testfällen
					gezählt wurde, sagt sie, wie oft sie richtig lag; vorher nennt sie keine Zahl. Die
					Entscheidung trifft weiterhin eine Person. Siehe{" "}
					<a href="/results-reports/output-schema/#leans">Tendenzen</a>.
				</dd>
				<dt>Prüfverfahren</dt>
				<dd>
					Für jedes WCAG-Kriterium, das die Regeln bewerten: die Schritte, denen eine Person im
					Browser folgt, die nötigen Werkzeuge und worauf zu achten ist. Nutzen Sie sie neben einem
					Scan oder allein für eine manuelle Prüfung. Siehe{" "}
					<a href="/conformance/procedures/">Prüfverfahren</a>, oder öffnen Sie das{" "}
					<a href="/procedures/wcag-22-aa-checklist.html">Arbeitsblatt für WCAG 2.2 AA</a>.
				</dd>
				<dt>Ein Bericht in Prüfreihenfolge</dt>
				<dd>
					Der HTML-Bericht ordnet die Fragen in „Wahrscheinlich nicht erfüllt: bitte bestätigen“,
					„Wahrscheinlich erfüllt: bitte bestätigen“ und „Muss eine Person prüfen“ und endet mit
					dem, was ein Mensch noch prüfen muss, Kriterium für Kriterium. Siehe{" "}
					<a href="/results-reports/html-report/">HTML-Bericht</a>, oder öffnen Sie einen{" "}
					<a href="/sample-report.html">Beispielbericht</a>.
				</dd>
			</dl>
			<p>
				In CI können die JUnit- und SARIF-Berichte den Build außerdem an Befunden scheitern lassen,
				die zu <code>fail</code> tendieren (standardmäßig aus). Eine{" "}
				<a href="/conformance/baseline/">Baseline</a> akzeptiert die Befunde, die eine Seite schon
				hat, sodass nur neue den Build brechen.
			</p>

			<h2>Eine Engine, mehrere Pakete</h2>
			<p>
				surea11y ist eine Familie von Paketen rund um eine Engine. Installieren Sie das Paket, das
				zu Ihrer Art zu testen passt, zusammen mit <code>@surea11y/core</code>:
			</p>
			<DataTable
				label="Welches Paket installieren"
				rowKey="id"
				columns={[
					{ key: "want", label: "Ich möchte…", wrap: true },
					{ key: "install", label: "Installieren", width: "26%" },
				]}
				rows={packageRows}
			/>
			<p>
				<a href="/getting-started/">Erste Schritte</a> beschreibt Installation und Verwendung jedes
				Pakets. Um die Engine ohne Testsuite auszuprobieren, laden Sie das{" "}
				<a href="/getting-started/standalone/#from-the-browser-console">Standalone-Bundle</a> in
				eine beliebige Seite und scannen sie aus der Browser-Konsole.
			</p>
			<p>
				Sie bauen ein eigenes Werkzeug auf der Engine?{" "}
				<a href={`${core}/docs/BUILDING_ON_CORE.md`}><code>BUILDING_ON_CORE.md</code></a> (auf
				GitHub, auf Englisch) beschreibt den stabilen Vertrag und wie Sie Ergebnisse darstellen,
				ohne mehr zu behaupten, als sie aussagen.
			</p>

			<h2>Was sie außerdem auszeichnet</h2>
			<dl>
				<dt>Einen Standard nennen, seine Regeln bekommen</dt>
				<dd>
					<code>{"{ wcag: { version: '2.2', level: 'AA' } }"}</code> oder{" "}
					<code>profile: 'wcag21-aa'</code> führt die Regeln für diese Version und Stufe aus. Ein
					Standard über WCAG hinaus, ein nationaler oder Ihr eigener, kommt als{" "}
					<a href="/configuration/packs/">Pack</a>. Siehe{" "}
					<a href="/configuration/engine-options/#selecting-which-rules-run">Auswählen, welche Regeln laufen</a>.
				</dd>
				<dt>Mehrere Standards in einem Scan</dt>
				<dd>
					<code>profile: ['wcag22-aa', 'wai-aria-1.2']</code> beurteilt die Seite nach jedem, und
					jeder Befund sagt, was jedes Profil daraus macht. Nichts wird doppelt gezählt. Siehe{" "}
					<a href="/configuration/engine-options/#several-profiles">Mehrere Profile zugleich</a>.
				</dd>
				<dt>Kein Kriterium gilt aufgrund teilweiser Belege als erfüllt</dt>
				<dd>
					Ein WCAG-Kriterium ist nur erfüllt, wenn seine Regeln alles prüfen, was es verlangt, und
					das trifft noch auf keines zu. Ergeben alle Regeln eines Kriteriums <code>pass</code>,
					kommt das Kriterium deshalb als <code>cantTell</code> zurück: Den Rest prüft eine Person.
					Siehe <a href="/conformance/wcag-mapping/">WCAG-Konformitätszuordnung</a>.
				</dd>
				<dt>Knappe Ergebnisse werden markiert</dt>
				<dd>
					Kontrast, Zielgröße und Textabstände melden eine <code>margin</code>, wenn ein{" "}
					<code>pass</code> nahe an der Grenze lag. Text mit 4,52:1 bei einem Minimum von 4,5:1
					ergibt <code>pass</code>, und die Marge zeigt, wie knapp es war. Siehe{" "}
					<a href="/results-reports/output-schema/#margin"><code>margin</code></a>.
				</dd>
				<dt>WCAG-Verstöße, keine Spezifikationsdetails</dt>
				<dd>
					Ist nur WAI-ARIA oder das HTML-Inhaltsmodell verletzt, und Name, Rolle und Wert, auf die
					sich Menschen verlassen, funktionieren weiterhin, fragen die Regeln, statt
					fehlzuschlagen. Um an der Spezifikation selbst scheitern zu lassen, fügen Sie das{" "}
					<a href="/configuration/packs/#wai-aria-pack">WAI-ARIA-Pack</a> hinzu.
				</dd>
				<dt>Gemessen, wie der Browser zeichnet</dt>
				<dd>
					Im Browser wird Kontrast an der gezeichneten Seite gemessen, einschließlich generierten
					Texts und der Zeichenfläche des Browsers selbst.
				</dd>
				<dt>Web Components und Listener aus Skripten</dt>
				<dd>
					Benutzerdefinierte Elemente werden nach dem Namen, der Rolle und den Zuständen geprüft,
					die sie bereitstellen. Zwei optionale Hooks lassen einen Scan private{" "}
					<code>ElementInternals</code> und per Skript hinzugefügte Event-Listener lesen. Siehe{" "}
					<a href="/getting-started/standalone/#internals-hook">Web Components mit privaten Internals</a>{" "}
					und{" "}
					<a href="/getting-started/standalone/#listener-and-live-region-hooks">Klick-Handler und Live-Regionen</a>.
				</dd>
			</dl>

			<h2 id="checked-against-the-act-corpus">Geprüft am ACT-Korpus</h2>
			<p>
				Die Engine enthält {rules.length} Regeln. Die mit einem Gegenstück in den{" "}
				<a href="https://www.w3.org/WAI/standards-guidelines/act/rules/"><span lang="en">W3C ACT Rules</span></a>{" "}
				laufen gegen die Testfälle, die das W3C für sie veröffentlicht: 957 Beispiele zu 60
				ACT-Regeln.
			</p>
			<p>
				Die Engine lässt keines der Beispiele scheitern, die ACT als erfüllt oder nicht anwendbar
				kennzeichnet, weder in jsdom noch in Chromium. Sie meldet auf diesem Korpus also keine
				Fehlalarme. Das ist ein Ergebnis für diese Beispiele, keine Garantie für jede Seite.
			</p>
			<p>
				Von den Beispielen, die ACT als nicht erfüllt kennzeichnet, bleiben 22 in jsdom und 18 in
				Chromium ohne Befund. Die meisten sind Ermessensfragen, etwa ob eine Überschrift den Inhalt
				darunter beschreibt.{" "}
				<a href={`${core}/docs/ACT_RULE_MAPPING.md`}><code>ACT_RULE_MAPPING.md</code></a> (auf
				GitHub, auf Englisch) erklärt jedes einzelne.
			</p>
			<p>
				Zwei <a href="/results-reports/earl-report/">EARL</a>-Berichte halten das Ergebnis jedes
				Falls fest, erfüllte und nicht anwendbare eingeschlossen:{" "}
				<a href="https://surea11y.github.io/act-report/act-report.jsonld">in jsdom</a> und{" "}
				<a href="https://surea11y.github.io/act-report/act-report-browser.jsonld">in Chromium</a>.
			</p>

			<h2>Grundprinzipien</h2>
			<dl>
				<dt>Deterministisch</dt>
				<dd>Dieselbe Seite erhält unter denselben Bedingungen und Optionen dieselben Entscheidungen. Animationen werden während des Scans angehalten.</dd>
				<dt>Zurückhaltend</dt>
				<dd><code>fail</code> ist objektiven Verstößen vorbehalten, damit Fehlalarme selten bleiben.</dd>
				<dt>Nachvollziehbar</dt>
				<dd>Regeln sind den WCAG-Erfolgskriterien zugeordnet, für die sie gelten.</dd>
				<dt>Stabile Ausgabe</dt>
				<dd>Regel-IDs und Ergebnisfelder ändern sich nicht mit der Sprache.</dd>
				<dt>Framework-unabhängig</dt>
				<dd>Läuft in jsdom oder in jedem Framework zur Browser-Automatisierung.</dd>
				<dt>Erweiterbar</dt>
				<dd>Fügen Sie eigene Regeln, Profile und Standards als Packs hinzu.</dd>
				<dt>Lokalisiert</dt>
				<dd>Meldungen auf Englisch, Französisch, Deutsch, Spanisch und Japanisch.</dd>
			</dl>

			<h2>Philosophie</h2>
			<p className="motto">
				Automatisieren, was sich objektiv bestimmen lässt. Nie so tun, als ließe sich automatisieren, was sich nicht automatisieren lässt.
			</p>
			<p>
				Manche WCAG-Anforderungen lassen sich mit voller Sicherheit prüfen. Andere brauchen
				menschliches Urteil oder Kenntnis des Kontexts. Eine einzelne Punktzahl verwischt diesen
				Unterschied; surea11y weist ihn aus. Deshalb gibt es <code>cantTell</code>.
			</p>

			<h2>Was surea11y nicht findet</h2>
			<p>surea11y wird zum Beispiel nicht:</p>
			<ul>
				<li>bestätigen, dass ein Alternativtext <em>aussagekräftig</em> ist, nur dass er vorhanden ist (nach einem Alternativtext, der wie ein Dateiname aussieht, fragt es aber);</li>
				<li>erkennen, ob eine Fehlermeldung das Problem tatsächlich <em>erklärt</em>;</li>
				<li>eine Tastaturfalle erkennen, denn dafür braucht es echte Interaktion über die Zeit;</li>
				<li>die Seite zoomen: Umfluss und abgeschnittener Text werden nur an einer Seite gemessen, die in der geringen Breite gescannt wurde, die sie nennen.</li>
			</ul>
			<p>
				Einiges davon wird gar nicht geprüft, daher steht auch kein <code>cantTell</code> dafür:
				Ein Ergebnis ohne <code>cantTell</code> heißt nicht, dass es abgedeckt wurde. Die
				vollständige Liste steht unter{" "}
				<a href="/help/known-limitations/">Bekannte Einschränkungen</a>.
			</p>
		</>
	);
}

export function OverviewAbout() {
	return (
		<section className="stewardship" aria-labelledby="about-the-project">
			<h2 id="about-the-project" className="stewardship-label">Über das Projekt</h2>
			<p className="stewardship-lead">
				surea11y ist ein unabhängiges <span className="stewardship-nowrap">Open-Source-Projekt</span>, offen entwickelt.
			</p>
			<p className="stewardship-body">
				<code>@surea11y/core</code> und jedes Integrationspaket sind auf{" "}
				<a href="https://www.npmjs.com/org/surea11y">npm</a> veröffentlicht. Issues, Diskussionen
				und Änderungen laufen öffentlich auf <a href="https://github.com/SureA11y">GitHub</a>, und
				Beiträge sind willkommen. Die Richtlinien für Beiträge stehen in{" "}
				<a href="https://github.com/SureA11y/core/blob/main/CONTRIBUTING.md">
					<code>CONTRIBUTING.md</code>
				</a>
				.
			</p>
			<div className="stewardship-byline">
				<p className="stewardship-credit">
					<span className="stewardship-credit-label">Entwickelt und derzeit betreut von</span>{" "}
					<span className="stewardship-name">Jorge Rumoroso</span>
				</p>
				<p className="stewardship-role">
					Fachperson für digitale Barrierefreiheit mit Berufserfahrung in Barrierefreiheits-Audits,
					Standards und Governance.
				</p>
				<p className="stewardship-link">
					<a href="https://www.linkedin.com/in/jorgerumoroso/">LinkedIn-Profil</a>
				</p>
			</div>
		</section>
	);
}
