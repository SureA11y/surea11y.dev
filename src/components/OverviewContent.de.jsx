import React from "react";
import { Band, OutcomeCards, PackageCards, ExampleFinding } from "./HomeParts.jsx";
import rules from "../data/rules.generated.json";

const core = "https://github.com/SureA11y/core/blob/main";

const packages = [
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

/* The hero's figures: a big value and what it counts. */
export const heroStats = [
	{ value: rules.length, label: "Barrierefreiheitsregeln" },
	{ value: "60", label: "W3C-ACT-Regeln an den Testfällen des W3C geprüft", href: "#checked-against-the-act-corpus" },
	{ value: "957", label: "W3C-Testfälle, keine Fehlalarme", href: "#checked-against-the-act-corpus" },
];

/* Caption of the hero's terminal. */
export function HeroTerminalCaption() {
	return (
		<>
			Ein Auszug aus echter Ausgabe: die CLI scannt die Beispielseite aus{" "}
			<a href="/getting-started/">Erste Schritte</a>.
		</>
	);
}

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
			<Band tone="sunken">
			<h2>Vier Ergebnisse</h2>
			<p className="home-intro">
				Jede Regel trifft eine deterministische Entscheidung, mit einem von vier Ergebnissen:
			</p>
			<OutcomeCards
					items={[
						{ state: "fail", code: "fail", children: <>Ein Verstoß, der sich an der Seite nachweisen lässt. Objektiven Fällen vorbehalten.</> },
						{ state: "pass", code: "pass", children: <>Die Bedingung dieser Regel ist erfüllt. <strong>Keine Aussage darüber, dass die Seite barrierefrei ist.</strong></> },
						{ state: "unknown", code: "cantTell", children: <>Eine Person muss entscheiden, und das Ergebnis sagt, was unklar war.</> },
						{ state: "na", code: "notApplicable", children: <>Die Regel hat hier nichts zu prüfen.</> },
					]}
				/>
			<p className="home-statement">
				<code>cantTell</code> ist der Kern des Projekts. Eine Engine, die stillschweigend weglässt,
				was sie nicht entscheiden kann, <strong>liefert Ihnen einen kürzeren Bericht und eine falsche Vorstellung von Abdeckung</strong>. Den Preis dafür zahlen die Menschen, die
				später auf die übersprungenen Barrieren stoßen.
			</p>
			<p>
				Das vollständige Ergebnis beschreibt das{" "}
				<a href="/results-reports/output-schema/">Ausgabeschema</a>; wie sich Ergebnisse zu einem
				Urteil je Kriterium zusammensetzen, die{" "}
				<a href="/conformance/wcag-mapping/">WCAG-Konformitätszuordnung</a>.
			</p>
			</Band>

			<Band>
			<h2>Was ein cantTell Ihnen gibt</h2>
			<p className="home-intro">Ein <code>cantTell</code> ist eine Frage, und sie kommt mit allem, was Sie zur Antwort brauchen.</p>
			<div className="home-split">
			<div>
			<dl className="home-points">
				<div><dt>Schritte zur Prüfung</dt>
				<dd>
					Einige Schritte, die bei dem genannten Element beginnen, und was Sie sehen, wenn es
					erfüllt oder nicht erfüllt ist, in der Sprache des Scans. Siehe{" "}
					<a href="/results-reports/output-schema/#how-to-check">So prüfen Sie es</a>.
				</dd></div>
				<div><dt>Eine Tendenz</dt>
				<dd>
					Gibt die Seite Anhaltspunkte, tendiert der Befund zu <code>pass</code> oder{" "}
					<code>fail</code> und sagt, warum. Sobald eine Tendenz an mindestens fünf ACT-Testfällen
					gezählt wurde, sagt sie, wie oft sie richtig lag; vorher nennt sie keine Zahl. Die
					Entscheidung trifft weiterhin eine Person. Siehe{" "}
					<a href="/results-reports/output-schema/#leans">Tendenzen</a>.
				</dd></div>
				<div><dt>Prüfverfahren</dt>
				<dd>
					Für jedes WCAG-Kriterium, das die Regeln bewerten: die Schritte, denen eine Person im
					Browser folgt, die nötigen Werkzeuge und worauf zu achten ist. Nutzen Sie sie neben einem
					Scan oder allein für eine manuelle Prüfung. Siehe{" "}
					<a href="/conformance/procedures/">Prüfverfahren</a>, oder öffnen Sie das{" "}
					<a href="/procedures/wcag-22-aa-checklist.html">Arbeitsblatt für WCAG 2.2 AA</a>.
				</dd></div>
				<div><dt>Ein Bericht in Prüfreihenfolge</dt>
				<dd>
					Der HTML-Bericht ordnet die Fragen in „Wahrscheinlich nicht erfüllt: bitte bestätigen“,
					„Wahrscheinlich erfüllt: bitte bestätigen“ und „Muss eine Person prüfen“ und endet mit
					dem, was ein Mensch noch prüfen muss, Kriterium für Kriterium. Siehe{" "}
					<a href="/results-reports/html-report/">HTML-Bericht</a>, oder öffnen Sie einen{" "}
					<a href="/sample-report.html">Beispielbericht</a>.
				</dd></div>
			</dl>
			<p>
				In CI können die JUnit- und SARIF-Berichte den Build außerdem an Befunden scheitern lassen,
				die zu <code>fail</code> tendieren (standardmäßig aus). Eine{" "}
				<a href="/conformance/baseline/">Baseline</a> akzeptiert die Befunde, die eine Seite schon
				hat, sodass nur neue den Build brechen.
			</p>
			</div>
			<ExampleFinding
				locale="de"
				caption={<>Ein Befund aus dem <a href="/sample-report.html">Beispielbericht</a>: ein Bild, dessen Alternativtext ein Dateiname ist.</>}
				summary={<>Die Textalternative dieses <code>{"<img>"}</code>, „IMG_2041.jpg“, sieht wie ein Dateiname aus.</>}
				leanLabel="Wahrscheinlich nicht erfüllt:"
				lean="Ein Dateiname, eine Webadresse oder ein allgemeines Wort sagt nicht, was das Bild zeigt."
			/>
			</div>
			</Band>

			<Band tone="sunken">
			<h2>Eine Engine, mehrere Pakete</h2>
			<p className="home-intro">
				surea11y ist eine Familie von Paketen rund um eine Engine. Installieren Sie das Paket, das
				zu Ihrer Art zu testen passt, zusammen mit <code>@surea11y/core</code>:
			</p>
			<PackageCards items={packages} installLabel="Installieren" />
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
			</Band>

			<Band>
			<h2>Was sie außerdem auszeichnet</h2>
			<dl className="home-features">
				<div><dt>Einen Standard nennen, seine Regeln bekommen</dt>
				<dd>
					<code>{"{ wcag: { version: '2.2', level: 'AA' } }"}</code> oder{" "}
					<code>profile: 'wcag21-aa'</code> führt die Regeln für diese Version und Stufe aus. Ein
					Standard über WCAG hinaus, ein nationaler oder Ihr eigener, kommt als{" "}
					<a href="/configuration/packs/">Pack</a>. Siehe{" "}
					<a href="/configuration/engine-options/#selecting-which-rules-run">Auswählen, welche Regeln laufen</a>.
				</dd></div>
				<div><dt>Mehrere Standards in einem Scan</dt>
				<dd>
					<code>profile: ['wcag22-aa', 'wai-aria-1.2']</code> beurteilt die Seite nach jedem, und
					jeder Befund sagt, was jedes Profil daraus macht. Nichts wird doppelt gezählt. Siehe{" "}
					<a href="/configuration/engine-options/#several-profiles">Mehrere Profile zugleich</a>.
				</dd></div>
				<div><dt>Kein Kriterium gilt aufgrund teilweiser Belege als erfüllt</dt>
				<dd>
					Ein WCAG-Kriterium ist nur erfüllt, wenn seine Regeln alles prüfen, was es verlangt, und
					das trifft noch auf keines zu. Ergeben alle Regeln eines Kriteriums <code>pass</code>,
					kommt das Kriterium deshalb als <code>cantTell</code> zurück: Den Rest prüft eine Person.
					Siehe <a href="/conformance/wcag-mapping/">WCAG-Konformitätszuordnung</a>.
				</dd></div>
				<div><dt>Knappe Ergebnisse werden markiert</dt>
				<dd>
					Kontrast, Zielgröße und Textabstände melden eine <code>margin</code>, wenn ein{" "}
					<code>pass</code> nahe an der Grenze lag. Text mit 4,52:1 bei einem Minimum von 4,5:1
					ergibt <code>pass</code>, und die Marge zeigt, wie knapp es war. Siehe{" "}
					<a href="/results-reports/output-schema/#margin"><code>margin</code></a>.
				</dd></div>
				<div><dt>WCAG-Verstöße, keine Spezifikationsdetails</dt>
				<dd>
					Ist nur WAI-ARIA oder das HTML-Inhaltsmodell verletzt, und Name, Rolle und Wert, auf die
					sich Menschen verlassen, funktionieren weiterhin, fragen die Regeln, statt
					fehlzuschlagen. Um an der Spezifikation selbst scheitern zu lassen, fügen Sie das{" "}
					<a href="/configuration/packs/#wai-aria-pack">WAI-ARIA-Pack</a> hinzu.
				</dd></div>
				<div><dt>Gemessen, wie der Browser zeichnet</dt>
				<dd>
					Im Browser wird Kontrast an der gezeichneten Seite gemessen, einschließlich generierten
					Texts und der Zeichenfläche des Browsers selbst.
				</dd></div>
				<div><dt>Web Components und Listener aus Skripten</dt>
				<dd>
					Benutzerdefinierte Elemente werden nach dem Namen, der Rolle und den Zuständen geprüft,
					die sie bereitstellen. Zwei optionale Hooks lassen einen Scan private{" "}
					<code>ElementInternals</code> und per Skript hinzugefügte Event-Listener lesen. Siehe{" "}
					<a href="/getting-started/standalone/#internals-hook">Web Components mit privaten Internals</a>{" "}
					und{" "}
					<a href="/getting-started/standalone/#listener-and-live-region-hooks">Klick-Handler und Live-Regionen</a>.
				</dd></div>
			</dl>
			</Band>

			<Band tone="feature">
			<h2 id="checked-against-the-act-corpus">Geprüft am ACT-Korpus</h2>
			<div className="home-columns">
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
				Von den Beispielen, die ACT als nicht erfüllt kennzeichnet, bleiben 22 in jsdom und 17 in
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
			<p>
				Siehe <a href="/conformance/engine-testing/">Wie die Engine getestet wird</a>.
			</p>
			</div>
			</Band>

			<Band>
			<h2>Grundprinzipien</h2>
			<dl className="home-principles">
				<div><dt>Deterministisch</dt>
				<dd>Dieselbe Seite erhält unter denselben Bedingungen und Optionen dieselben Entscheidungen. Animationen werden während des Scans angehalten.</dd></div>
				<div><dt>Zurückhaltend</dt>
				<dd><code>fail</code> ist objektiven Verstößen vorbehalten, damit Fehlalarme selten bleiben.</dd></div>
				<div><dt>Nachvollziehbar</dt>
				<dd>Regeln sind den WCAG-Erfolgskriterien zugeordnet, für die sie gelten.</dd></div>
				<div><dt>Stabile Ausgabe</dt>
				<dd>Regel-IDs und Ergebnisfelder ändern sich nicht mit der Sprache.</dd></div>
				<div><dt>Framework-unabhängig</dt>
				<dd>Läuft in jsdom oder in jedem Framework zur Browser-Automatisierung.</dd></div>
				<div><dt>Erweiterbar</dt>
				<dd>Fügen Sie eigene Regeln, Profile und Standards als Packs hinzu.</dd></div>
				<div><dt>Lokalisiert</dt>
				<dd>Meldungen auf Englisch, Französisch, Deutsch, Spanisch und Japanisch.</dd></div>
			</dl>
			</Band>

			<Band tone="sunken" className="home-philosophy">
			<h2>Philosophie</h2>
			<p className="home-motto">
				Automatisieren, was sich objektiv bestimmen lässt. Nie so tun, als ließe sich automatisieren, was sich nicht automatisieren lässt.
			</p>
			<p>
				Manche WCAG-Anforderungen lassen sich mit voller Sicherheit prüfen. Andere brauchen
				menschliches Urteil oder Kenntnis des Kontexts. Eine einzelne Punktzahl verwischt diesen
				Unterschied; surea11y weist ihn aus. Deshalb gibt es <code>cantTell</code>.
			</p>
			</Band>

			<Band>
			<h2>Was surea11y nicht findet</h2>
			<p className="home-intro">surea11y wird zum Beispiel nicht:</p>
			<ul className="home-limits">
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
			</Band>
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
				Fragen, Meldungen von Barrieren und Beiträge sind willkommen. Die Richtlinien für Beiträge stehen in{" "}
				<a href="https://github.com/SureA11y/core/blob/main/CONTRIBUTING.md">
					<code>CONTRIBUTING.md</code>
				</a>
				.
			</p>
			<p className="stewardship-body" id="about-the-name">
				<strong>Über den Namen.</strong> surea11y wird <span lang="en">„sure ally“</span> gelesen,
				englisch für „verlässlicher Verbündeter“. „a11y“ ist die übliche Abkürzung für{" "}
				<span lang="en">accessibility</span>, also Barrierefreiheit: ein a, die elf Buchstaben
				dazwischen und ein y. Mit 11 geschrieben, sieht es auch wie <span lang="en">„ally“</span>{" "}
				aus. So sagt der Name zweierlei: ein verlässlicher Verbündeter für die Teams, die die
				Arbeit machen, und eine Erinnerung, dass Barrierefreiheit von Anfang an Teil des Produkts
				sein soll, früh und schon im Design bedacht statt am Ende ergänzt.
			</p>
			<div className="stewardship-byline">
				<p className="stewardship-credit">
					<span className="stewardship-credit-label">Entwickelt und derzeit betreut von</span>{" "}
					<span className="stewardship-name">Jorge Rumoroso</span>
				</p>
				<p className="stewardship-role">
					Fachperson für digitale Barrierefreiheit mit Berufserfahrung in Barrierefreiheits-Audits,
					Standards und Governance. Ich habe surea11y als das Werkzeug gebaut, das ich mir für meine
					eigenen Audits gewünscht habe: eines, das sagt, was es weiß, und was nicht.
				</p>
				<p className="stewardship-link">
					<a href="https://www.linkedin.com/in/jorgerumoroso/">LinkedIn-Profil</a>
				</p>
			</div>
		</section>
	);
}
