import React from "react";
import { CodeBlock } from "./design-system/core/CodeBlock.jsx";

export function HtmlReportContent() {
	return (
		<>
			<p>
				Ein eigenständiger HTML-Bericht, den Sie nach einem Scan im Browser öffnen können: ohne
				Server, ohne externe Ressourcen, ohne Netzwerkanfragen. Er ist für Personen in QA und
				manueller Prüfung gedacht, die die Ergebnisse eines Scans durchblättern möchten, statt rohes
				JSON oder eine Zusammenfassung im Terminal zu lesen.
			</p>
			<p>
				<a href="/sample-report.html">Öffnen Sie einen Beispielbericht</a>, um einen zu sehen. Es
				ist eine kleine Bezahlseite, gescannt mit dem Listener- und dem Live-Region-Hook, mit einem
				Befund in jeder Gruppe und dem, was der Scan einer Person überlässt.
			</p>
			<CodeBlock lines={[{ text: "surea11y scan ./dist/index.html --html report.html", command: true }]} />
			<p>
				Öffnen Sie <code>report.html</code> direkt von der Festplatte. <code>--html</code>{" "}
				funktioniert zusammen mit jedem anderen Ausgabemodus. Es ersetzt weder <code>--json</code>{" "}
				noch die Standardzusammenfassung, sondern schreibt eine zusätzliche Datei unter den
				angegebenen Pfad.
			</p>

			<h2>Was er zeigt</h2>
			<ul>
				<li id="incomplete-scan">
					<strong>Unvollständiger Scan</strong>: nur wenn das Zeitbudget des Scans aufgebraucht
					war, bevor jede Regel lief, die er ausgewählt hatte (<code>engine.incomplete</code>, ab
					core 1.18.0; siehe{" "}
					<a href="/configuration/engine-options/#a-time-budget-timebudgetms">Ein Zeitbudget</a>).
					<ul>
						<li>
							Ein Hinweis vor allem anderen nennt das Budget und die Regeln (und Profile), die nicht
							gelaufen sind. Er sagt, dass nichts im Bericht sie als bestanden wertet.
						</li>
						<li>
							Die Meta-Leiste zählt sie („Regeln nicht ausgeführt“). Sie zählt auch die Stylesheets,
							die ein Scan im Browser nicht gelesen hat, weil das Budget aufgebraucht war, während
							er sie abrief.
						</li>
					</ul>
				</li>
				<li>
					<strong>Ein begrenzter Scan</strong> (
					<a href="/configuration/engine-options/#a-cap-on-occurrences-outputmaxoccurrencesperrule"><code>engineOptions.output.maxOccurrencesPerRule</code></a>,
					ab core 1.18.0): Die Gesamtzahl in der Meta-Leiste zählt die weggelassenen Vorkommen mit,
					und ein Chip sagt, wie viele nicht aufgeführt sind. Die erste Karte einer Regel zählt sie
					ebenfalls und sagt „+N weitere, nicht aufgeführt“.
				</li>
				<li>
					<strong>Kopfbereich</strong>: eine Schlagzeile in einfacher Sprache („N von M
					anwendbaren Prüfungen bestanden“) und ein gestapelter Balken, aufgeschlüsselt nach
					Ergebnis (<code>fail</code>/<code>cantTell</code>/<code>pass</code>/
					<code>notApplicable</code>). Seine Legende zeigt für jedes Ergebnis ein Icon, eine
					Bezeichnung und eine Anzahl, sodass der Status nie nur über Farbe vermittelt wird.
					<p>
						Ist keine Regel fehlgeschlagen und waren einige anwendbar, sagt ein Hinweis unter der
						Schlagzeile, dass das keine Aussage über die Konformität der Seite ist. Er nennt, was
						eine Person weiterhin prüft:
					</p>
					<ul>
						<li>die Befunde, die eine Prüfung brauchen;</li>
						<li>die Bedienung per Tastatur;</li>
						<li>wie ein Screenreader die Seite vorliest;</li>
						<li>die Inhalte selbst.</li>
					</ul>
				</li>
				<li>
					<strong>Prüfenswert</strong>: eine Karte pro Regel mit <code>fail</code>- oder{" "}
					<code>cantTell</code>-Vorkommen, nicht eine pro Vorkommen. Eine Regel mit vielen
					identischen Vorkommen ist eine Sache, die Aufmerksamkeit verdient, nicht viele. Jede
					Karte zeigt:
					<ul>
						<li>den Schweregrad der Regel und Chip(s) für das WCAG-Erfolgskriterium;</li>
						<li>
							wo die Regel ihre Befunde einstuft, den eigenen Schweregrad des repräsentativen
							Befunds und warum er ihn hat (seine{" "}
							<a href="/results-reports/output-schema/#severity-per-finding"><code>severityBasis</code></a>);
						</li>
						<li>
							in einem Scan mehrerer Profile, was jedes Profil daraus macht, seine{" "}
							<code>verdicts</code> („wai-aria-1.2: Nicht bestanden“ neben „wcag22-aa: Prüfung
							nötig“);
						</li>
						<li>ein repräsentatives Vorkommen;</li>
						<li>die Gesamtzahl der Vorkommen.</li>
					</ul>
					<p>
						Regeln mit dem Ergebnis <code>fail</code> stehen zuerst. Die Befunde, die eine Prüfung
						brauchen, folgen in drei Gruppen, so wie <code>reviewGroupOf(check, occurrence)</code>{" "}
						aus <code>@surea11y/core</code> sie einordnet, damit ein Tool, das eine Prüfliste
						sortiert, sie genauso sortiert:
					</p>
					<dl>
						<dt>„Wahrscheinlich nicht erfüllt: bitte bestätigen“</dt>
						<dd>Die Anhaltspunkte weisen auf einen Fehler.</dd>
						<dt>„Wahrscheinlich erfüllt: bitte bestätigen“</dt>
						<dd>Die Anhaltspunkte weisen auf ein Bestehen.</dd>
						<dt>„Muss eine Person prüfen“</dt>
						<dd>Nur eine Person kann es beurteilen.</dd>
					</dl>
					<p>
						Jede Karte der ersten beiden Gruppen sagt, warum sie in diese Richtung tendiert (das{" "}
						<a href="/results-reports/output-schema/#leans"><code>lean</code></a> des Vorkommens).
						Eine Regel, deren Befunde in verschiedene Richtungen tendieren, hat in jeder Gruppe eine
						Karte.
					</p>
					<p>
						Jede dieser Karten hat einen Abschnitt „So prüfen Sie es“, standardmäßig eingeklappt.
						Er nennt die Schritte, um die Frage zu beantworten, und was als erfüllt und was als nicht
						erfüllt gilt (das{" "}
						<a href="/results-reports/output-schema/#how-to-check"><code>howToCheck</code></a> des
						Vorkommens).
					</p>
					<p>
						Übliche Bild- und Kontrastprüfungen teilen sich bis zu sechs Karten, eine je Aufgabe, anstelle der Karten ihrer Regeln (ab core 1.22). Jede listet auf, was anzusehen ist, bis zu 100 Zeilen: ein Bild mit seiner Beschreibung oder einen Text mit dem, was dahinter liegt. Eine Zeile über den Karten nennt die Zahl der Fragen und der betroffenen Elemente. Siehe <a href="/results-reports/output-schema/#checks-as-tasks">Prüfungen als Aufgaben</a>.
					</p>
					<p>
						Innerhalb jeder Gruppe steht der höchste Schweregrad zuerst (von kritisch bis gering).
						Bei gleichem Schweregrad steht die Regel mit mehr Vorkommen zuerst. Die Liste ist auf
						die 24 Regeln mit der höchsten Priorität begrenzt, darüber hinaus mit einem Hinweis auf
						weitere.
					</p>
					<p>
						Eine Regel, die nicht abgeschlossen wurde (sie hat eine Ausnahme geworfen), erhält
						ebenfalls eine Karte, die das mit ihrem Fehler sagt, da die Seite nicht gegen sie
						geprüft wurde.
					</p>
					<p>
						Eine Regel mit einem <code>http(s)</code>-Hilfelink (<code>meta.helpUrl</code>, auch
						bei einer eigenen Regel) erhält auf ihrer Karte einen Link „
						<span lang="en">How to fix &lt;rule&gt;</span>“. Eine Regel ohne einen solchen
						verlinkt das Understanding-Dokument des WCAG-Kriteriums, das sie prüft („
						<span lang="en">Understanding 1.1.1 Non-text Content</span>“).
					</p>
					<p>
						Dieser Link nennt das Kriterium in der Sprache des Berichts („1.1.1 Nicht-Text-Inhalt
						verstehen“), wo die Verfahrenswörterbücher von core seinen Titel übersetzen. Der eigene
						Titel einer früheren Version („<span lang="en">Parsing</span>“ in WCAG 2.1) oder jeder
						Titel in <code>surea11y.report.js</code> im Browser bleibt Englisch, in einem Bericht
						in einer anderen Sprache mit <code>lang="en"</code> markiert.
					</p>
				</li>
				<li>
					<strong>Frames</strong>: nur bei einem Frame-übergreifenden Ergebnis
					(<code>runa11yCoreAcrossFrames</code> oder <code>.frames(true)</code> eines Bindings).
					Die Karten oben gehören zur Seite selbst, und der Rest des Berichts beschreibt die Seite
					selbst.
					<ul>
						<li>
							Dieser Abschnitt hat eine Überschrift pro Frame, benannt nach seinem Pfad: den
							Selektoren der Frame-Elemente, die zu ihm führen.
						</li>
						<li>Darunter stehen Titel und URL des Frames und seine Karten.</li>
						<li>Ein Frame, der nicht geantwortet hat, zeigt „Nicht gescannt“ samt Grund.</li>
					</ul>
				</li>
				<li>
					<strong>Am nächsten an der Grenze</strong>: erscheint, wenn der Scan Abstandswerte enthält
					(<a href="/results-reports/output-schema/#margin"><code>margin</code> bei einem Prüfergebnis</a>).
					Eine Zeile je Regel, deren knappstes bestandenes Element ihrem Schwellenwert nahe kam:
					innerhalb des Bands der Regel, etwa 10 % eines Kontrastverhältnisses, wie der Hinweis
					über der Tabelle sagt.
					<ul>
						<li>Jede Zeile nennt den knappsten bestandenen Wert, die Grenze, den verbleibenden Abstand und das Element.</li>
						<li>Pixel werden auf ganze Zahlen gerundet, unter einem Pixel steht „weniger als 1 px“; Verhältnisse zeigen zwei Nachkommastellen.</li>
					</ul>
					<p>
						Eine Regel, die nur knapp bestanden hat, kann schon durch eine kleine Änderung
						scheitern.
					</p>
				</li>
				<li>
					<strong>WCAG-Zusammenfassung</strong>: gruppiert nach Konformitätsstufe (A / AA / AAA),
					direkt aus den zusammengesetzten Zusammenfassungen der Engine in{" "}
					<code>rulesResults[]</code> (siehe{" "}
					<a href="/conformance/wcag-mapping/">WCAG-Konformitätszuordnung</a>). Eine Zeile pro
					Erfolgskriterium, mit:
					<ul>
						<li>
							den Anforderungen jeder anderen Norm in <code>standards</code> des Ergebnisses, auf die
							seine Regeln abgebildet sind, etwa der EN-301-549-Klausel, die es wiedergibt, sofern es
							eine gibt und der Scan EN-301-549-Klauseln angefordert hat;
						</li>
						<li>seinem Ergebnis;</li>
						<li>einer Aufschlüsselung nach bestanden/nicht bestanden/zu prüfen/nicht anwendbar;</li>
						<li>den atomaren Regeln, die dazu beigetragen haben, einschließlich einer eigenen Regel, die dem Kriterium zugeordnet ist.</li>
					</ul>
					<p>
						Die Aufschlüsselung trägt in zwei Fällen eine Zeile „Teilweise geprüft“ (siehe{" "}
						<a href="/results-reports/output-schema/#partly-checked">Ein teilweise geprüftes
						Kriterium</a>):
					</p>
					<ul>
						<li>
							Die Regeln des Kriteriums prüfen nur einen Teil dessen, was es verlangt, sodass eine
							Person den Rest prüft: „Teilweise geprüft: Die Prüfungen decken nur einen Teil dieses
							Kriteriums ab, den Rest prüft ein Mensch“.
						</li>
						<li>
							Der Scan hat nur einen Teil seiner Regeln ausgewählt: „Teilweise geprüft: 1 von 2
							Prüfungen war für diesen Scan nicht ausgewählt“.
						</li>
					</ul>
					<p>
						Das sind echte Engine-Daten, keine erfundene Gruppierung: dieselbe Zusammenfassung, die
						Sie auch aus <code>rulesResults</code> im rohen JSON erhalten.
					</p>
				</li>
				<li>
					<strong>Eigene Zusammenfassung einer Norm</strong>: nur wenn der Scan die Regeln einer
					Norm mit eigenen Zusammenfassungen ausgeführt hat (über ihr Profil oder{" "}
					<code>engineOptions.optInRules</code>). Es gibt eine Tabelle pro Norm, und pro Version
					davon, wenn ein Scan mehrerer Profile die Seite nach zweien beurteilt hat (EN 301 549
					V3.2.1 mit V4.1.1, jede nach ihrer Version benannt). Jede Zeile ist eine Zusammenfassung,
					mit:
					<ul>
						<li>dem Wortlaut der Norm;</li>
						<li>den Anforderungen der Regeln, die das Ergebnis entschieden haben;</li>
						<li>der Aufschlüsselung;</li>
						<li>den beitragenden Regeln.</li>
					</ul>
					<p>
						Das umfasst die Norm eines <a href="/configuration/packs/">Packs</a> und die Checkliste
						eines Packs, deren Punkte ihre Zusammenfassungen sind.
					</p>
					<p>
						Jede solche Norm ist in <code>standards</code> des Ergebnisses aufgeführt, sodass ein
						gespeichertes Ergebnis überall gleich dargestellt wird. Fehlt diese Liste oder ist sie
						beschädigt, sagt der Bericht das über der WCAG-Zusammenfassung.
					</p>
				</li>
				<li id="whats-left-for-a-person">
					<strong>Was ein Mensch noch prüfen muss</strong> (ab core 1.15.0): was der Scan in den
					Anforderungen, die seine Regeln bewerten, nicht entscheiden kann. Er listet jede
					Anforderung des gescannten Standards mit einer Prüfung, die keine Regel vollständig
					entscheidet. Daneben steht ihr Ergebnis im Scan: „Scan: Nicht bestanden“, „Scan:
					Bestanden“ oder „Keine Regel prüft sie“. Darunter, standardmäßig eingeklappt, stehen diese
					Prüfungen, jede mit:
					<ul>
						<li>was sie bewertet;</li>
						<li>wie viel davon Regeln entscheiden;</li>
						<li>welche Werkzeuge sie braucht;</li>
						<li>den Schritten;</li>
						<li>
							was als bestanden und was als nicht bestanden gilt (die{" "}
							<a href="/conformance/procedures/">Prüfverfahren</a> von core).
						</li>
					</ul>
					<p>
						Ein Satz darüber nennt, wie viele Prüfungen und Anforderungen es sind. Er sagt auch,
						dass eine Anforderung, deren Regeln alle <code>pass</code> ergeben, erst erfüllt ist,
						wenn auch ihre Prüfungen bestanden sind.
					</p>
					<p>
						Der Standard ist WCAG, in der Version, auf die der Scan zielte, und mit den Stufen, die
						er gemeldet hat. Wo der Scan das Profil eines Packs ausgeführt hat und das Pack,
						übergeben in <code>options.packs</code>, Prüfverfahren mitbringt, ist es der Standard
						dieses Packs, unter seinen eigenen Nummern. Ein Scan mehrerer Profile hat einen Teil für
						jeden Standard und jede Version.
					</p>
					<p>
						Ein Hinweis darunter sagt, wie sich daraus ein Arbeitsblatt erstellen lässt, um für jede
						ein Ergebnis festzuhalten: <code>renderProcedures</code> oder{" "}
						<code>--manual-checks</code> der CLI. Der Abschnitt wird in Node geschrieben; der
						Browser-Bericht (<code>surea11y.report.js</code>) hat keinen.
					</p>
				</li>
				<li>
					<strong>Vollständige technische Daten</strong> (standardmäßig eingeklappt): eine
					Übersicht (Kacheln pro Ergebnis) und eine durchsuchbare, paginierte Tabelle aller
					einzelnen Vorkommen des gesamten Scans, filterbar nach Ergebnis. Ein Befund, der eine
					Prüfung braucht und eine Tendenz hat, zeigt sie unter seiner Zusammenfassung
					(„Wahrscheinlich nicht erfüllt: …“), und die Suche findet sie. Zeigt die Tabelle kein
					Vorkommen, enthält sie eine Zeile, die das sagt: Der Scan hat keine erfasst, oder die
					Filter blenden alle aus.
				</li>
			</ul>

			<h3>Elemente in einem Shadow Tree</h3>
			<p>
				Ein Element in einem Shadow Tree wird über die Selektoren der Shadow Hosts und dann seinen
				eigenen verortet, verbunden mit <code>{" >>> "}</code>:{" "}
				<code>{"html > body > main > x-card >>> button"}</code>. Die Karten, die Tabelle der
				Abstandswerte und die Tabelle der Vorkommen zeigen es alle so, ebenso{" "}
				<a href="/results-reports/sarif-report/#field-mapping">SARIF</a> und{" "}
				<a href="/results-reports/junit-report/#outcomes">JUnit</a>.
			</p>

			<h3>Farbe und Umbruch</h3>
			<p>
				Der Bericht folgt dem Farbschema der lesenden Person, und sein eigener Text erfüllt WCAG
				1.4.3 in beiden. Jede Statusfarbe hat mindestens 4,5:1 auf ihrem Chip und ihrer Kachel, und
				die eigenen Kontrastregeln der Engine bestehen auf dem dargestellten Bericht im hellen und
				im dunklen Modus.
			</p>
			<p>
				Der Bericht bricht bei 320 CSS-Pixeln um (WCAG 1.4.10): Die Seite scrollt nie seitwärts.
				Eine Tabelle, die breiter als das Fenster ist, scrollt in einem eigenen Kasten. Dieser
				Kasten ist ein nach der Überschrift der Tabelle benannter Bereich und nimmt den
				Tastaturfokus an, sodass er sich mit den Pfeiltasten scrollen lässt.
			</p>

			<h3>Die Meta-Leiste</h3>
			<p>Die Meta-Leiste unter dem Kopf enthält:</p>
			<ul>
				<li>die Anzahl der Regeln und die Anzahl der Vorkommen;</li>
				<li>das Engine-Tag und die Schema-Version;</li>
				<li>
					die Packs, mit denen der Scan lief, wenn er welche ausgeführt hat (
					<code>engine.packs</code>), jedes mit Name und Version, etwa{" "}
					<code>@surea11y/pack-en301549 1.5.0</code>;
				</li>
				<li>die WCAG-Version, auf die der Scan zielte;</li>
				<li>
					das verwendete <code>engineOptions.profile</code>, falls es eines gab: bei einem Scan
					mehrerer jedes Profil, mit <code>+</code> verbunden, und die, die nicht gelaufen sind;
				</li>
				<li>
					neben dem Profil das Gesetz, nach dem es bewertet wird, wenn das Profil eines Packs eines
					nennt (ab core 1.16.0);
				</li>
				<li>
					die Tags der Opt-in-Regeln, die <code>engineOptions.optInRules</code> hinzugefügt hat,
					falls welche;
				</li>
				<li>die Bedingungen, unter denen die Seite dargestellt wurde;</li>
				<li>die Locale, auf die der Scan aufgelöst wurde.</li>
			</ul>
			<p>
				Die Bedingungen sind der Viewport (mit dem Gerätepixelverhältnis, wenn es nicht 1 ist), das
				Farbschema und die Webfonts, wenn sie noch luden. Ein Scan ohne Layout, in jsdom, sagt
				stattdessen genau das. Ein layoutabhängiger Befund kann je nach Viewport-Breite auftauchen
				oder verschwinden, daher nennt der Chip die Breite, die der Bericht beschreibt.
			</p>

			<h3>Sprache</h3>
			<p>
				Der Fallback der Locale erfolgt pro String und ist im Text selbst nicht sichtbar. Daher{" "}
				<strong>liest sich ein Bericht, der in einer Sprache angefordert wurde, die die Engine
				nicht mitbringt, wie ein gewöhnlicher englischer</strong>. Der Chip nennt die angeforderte
				Locale neben der aufgelösten, wenn sich beide unterscheiden. Siehe{" "}
				<a href="/configuration/locales/">Locales</a>.
			</p>
			<p>
				Die ganze Seite ist in der Locale geschrieben, auf die der Scan aufgelöst wurde:
				Überschriften, Tabellenspalten, Namen von Ergebnissen und Schweregraden, die Kopfzeile, die
				Seitennavigation und das Datumsformat. <code>&lt;html lang&gt;</code> nennt diese Locale. Die
				Ergebniscodes in den Filtern für Vorkommen (<code>fail</code>, <code>cantTell</code>, …)
				bleiben unverändert, da es die Werte sind, nach denen man im JSON-Ergebnis sucht.
			</p>
			<p>
				Ein Fall behält englische Beschriftungen: ein Scan in einer Sprache, die die Engine nicht
				mitbringt, mit einem selbst bereitgestellten Wörterbuch in <code>engineOptions.messages</code>.
				Dieses Wörterbuch ist nicht Teil des Ergebnisses, daher kann der Bericht keine
				Beschriftungen daraus lesen. Seine Befunde werden dann mit ihrer eigenen Sprache
				ausgezeichnet (zum Beispiel <code>lang="nl"</code>), damit ein Screenreader sie mit der
				richtigen Stimme vorliest.
			</p>

			<h3>Kompakte Ergebnisse</h3>
			<p>
				Ein kompaktes Ergebnis (<code>engineOptions.output.detail: 'findings'</code>, siehe{" "}
				<a href="/results-reports/output-schema/#top-level-result">Ausgabeschema</a>) wird als das
				vollständige Ergebnis gelesen, für das es steht, und daher genauso gemeldet.
			</p>

			<h2>Verwendung als Bibliothek</h2>
			<CodeBlock
				lang="js"
				lines={[
					"const { renderHtmlReport } = require('@surea11y/core/report');",
					"const { runDomRulesInPage } = require('@surea11y/core');",
					"",
					"const result = runDomRulesInPage(url, null, {}, null);",
					"const html = renderHtmlReport(result, { title: 'My scan report' });",
					"",
					"require('fs').writeFileSync('report.html', html);",
				]}
			/>
			<p>
				<code>renderHtmlReport(result, options)</code> gibt einen String zurück und{" "}
				<strong>greift selbst nie auf das Dateisystem zu</strong>. Das Schreiben übernimmt das
				CLI-Flag <code>--html</code>.
			</p>
			<p>
				Die Seite trägt das Datum aus dem <code>timestamp</code> des Ergebnisses (gesetzt mit{" "}
				<code>engineOptions.timestamp</code>), in UTC angezeigt, sodass dasselbe Ergebnis immer
				dieselbe Seite ergibt. Ein Ergebnis ohne Zeitstempel erhält das Datum der Erzeugung.
			</p>
			<dl>
				<dt><code>options.title</code></dt>
				<dd>
					Optional. Standardwert ist der Titel in der Sprache des Berichts, auf Deutsch{" "}
					<code>"surea11y-Scanbericht"</code>.
				</dd>
				<dt><code>options.packs</code></dt>
				<dd>
					Die Liste der Packs, die der Scan ausgeführt hat (<code>engineOptions.packs</code>),
					falls er welche ausgeführt hat. Mit den Packs folgt „Was ein Mensch noch prüfen muss“
					auch dem Standard eines Packs, wo der Scan dessen Profil ausgeführt hat.
				</dd>
				<dd>
					In Node fügt der Bericht Befunden, die eine Prüfung brauchen und ohne sie kommen, die
					Schritte „So prüfen Sie es“ hinzu. Die einer Core-Regel und der Basisregel einer
					Variante fügt er immer hinzu. Die eigenen Schritte einer Pack-Regel (ihr{" "}
					<code>meta.review</code>, auf Englisch oder so, wie die Wörterbücher ihres Packs sie
					übersetzen) fügt er nur hinzu, wenn er die Packs erhält. Siehe{" "}
					<a href="/configuration/packs/#review-steps">Wie eine Person ein <code>cantTell</code> prüft</a>.
				</dd>
				<dd>
					Im Browser (<code>surea11y.report.js</code>) zeigt der Bericht die Schritte, die das
					Ergebnis bereits mitführt.
				</dd>
				<dt><code>options.manualChecks</code></dt>
				<dd><code>options.manualChecks: false</code> lässt „Was ein Mensch noch prüfen muss“ weg.</dd>
			</dl>

			<h3>Wie die Optionen gelesen werden</h3>
			<p>Ab core 1.18.0:</p>
			<ul>
				<li>
					<code>manualChecks</code>, so angegeben, wie eine Kommandozeile oder eine
					Umgebungsvariable es schreibt (<code>'false'</code>, <code>'0'</code>, <code>0</code>,{" "}
					<code>'true'</code>, <code>'1'</code>, <code>1</code>), wird als dieser Wert gelesen, mit
					einer Warnung.
				</li>
				<li>Ein numerischer <code>title</code> wird als Text geschrieben, mit einer Warnung.</li>
				<li>
					Ein Wert, der sich nicht lesen lässt (ein <code>BigInt</code>, ein Objekt), wirft einen{" "}
					<code>TypeError</code>.
				</li>
				<li>
					Unter <code>options.strictOptions: true</code> wirft auch ein <code>manualChecks</code>,
					der weder <code>true</code> noch <code>false</code> ist, oder ein <code>title</code>, der
					kein String ist, einen <code>TypeError</code>.
				</li>
				<li><code>null</code> als Optionen gilt als keine Optionen.</li>
				<li>
					Ein Schlüssel, den der Bericht nicht liest und der wie ein Tippfehler eines Schlüssels
					aussieht, den er liest (<code>titel</code>), wird mit einem <code>console.warn</code>{" "}
					ignoriert, das die gemeinte Option nennt. Ein Scan warnt bei <code>engineOptions</code>{" "}
					genauso; siehe{" "}
					<a href="/configuration/engine-options/#catching-mistakes-in-the-options-strictoptions">Fehler
					in den Optionen abfangen</a>.
				</li>
			</ul>

			<h2>Umfang</h2>
			<p>
				<strong>Das ist ein Bericht über einen einzelnen Scan: eine Momentaufnahme, kein
				Dashboard, das Ergebnisse über viele Scans hinweg verfolgt.</strong>
			</p>
			<p>
				Ergebnisse über viele Läufe hinweg zu verfolgen ist ein eigenes, größeres Thema und nicht
				Teil dieses Werkzeugs. Bewahren Sie das JSON jedes Scans auf und vergleichen Sie es selbst,
				oder speisen Sie SARIF in ein Dashboard ein, das bereits eine Historie führt. Siehe{" "}
				<a href="/results-reports/sarif-report/">SARIF-Bericht</a>.
			</p>
		</>
	);
}
