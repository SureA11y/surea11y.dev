import React from "react";
import { CodeBlock } from "./design-system/core/CodeBlock.jsx";

const core = "https://github.com/SureA11y/core/blob/main";

export function FaqContent() {
	return (
		<>
			<article>
				<h2 id="results-changed-1-18">„Meine Ergebnisse haben sich nach dem Update auf core 1.18 geändert“</h2>
				<p>
					1.18 fügt fünf Regeln hinzu, die fragen, macht aus einigen Fehlschlägen Fragen, wo die
					Hinweise der Seite sie nicht entscheiden können, und misst mehr von dem, was ein Browser
					zeichnet. Die Änderungen, die sich am ehesten in einer Pipeline zeigen:
				</p>
				<ul>
					<li>
						<strong>Neue Fragen, nie neue Fehlschläge.</strong>{" "}
						<a href="/rules/form-group-name-present/">
							<code>form-group-name-present</code>
						</a>{" "}
						(1.3.1) fragt nach Radiobuttons und Checkboxen, die einen Namen teilen, aber in keiner
						benannten Gruppe stehen, und{" "}
						<a href="/rules/symbol-graphic-contrast/">
							<code>symbol-graphic-contrast</code>
						</a>{" "}
						(1.4.11) nach Symbolen wie ★ unter 3:1; beide laufen in einem Scan nach WCAG 2.2 AA.{" "}
						<a href="/rules/reflow-horizontal-scroll/">
							<code>reflow-horizontal-scroll</code>
						</a>{" "}
						(1.4.10) und{" "}
						<a href="/rules/resize-text-content-loss/">
							<code>resize-text-content-loss</code>
						</a>{" "}
						(1.4.4) gelten nur für eine Seite, die 320 bzw. 640 CSS-Pixel breit oder schmaler
						dargestellt wird, im Browser; ein Scan bei üblicher Breite bleibt also unverändert
						(siehe <a href="/help/known-limitations/">Bekannte Einschränkungen</a>).{" "}
						<a href="/rules/link-name-quality-link-only/">
							<code>link-name-quality-link-only</code>
						</a>{" "}
						(2.4.9) läuft nur in einem Scan, der AAA anstrebt. Alle fünf melden{" "}
						<code>cantTell</code>, einige mit einer Tendenz zu <code>fail</code>.
					</li>
					<li>
						<strong>Einige Fehlschläge werden zu Fragen.</strong> Ein Video ohne Namen mit einem
						Poster (
						<a href="/rules/video-poster-text-alternative-present/">
							<code>video-poster-text-alternative-present</code>
						</a>
						, dessen Meldungsschlüssel von <code>_fail</code> zu <code>_cantTell</code> wechseln) und
						ein Listeneintrag, dessen Liste eine Landmark- oder Strukturrolle hat, die die Liste
						ersetzt, etwa <code>&lt;ul role="navigation"&gt;</code> (
						<a href="/rules/listitem-parent-valid/">
							<code>listitem-parent-valid</code>
						</a>
						, unter einer Widget-Rolle wie <code>tablist</code> oder <code>menu</code> weiterhin ein
						Fehlschlag). Beide haben eine Tendenz zu <code>fail</code>.
					</li>
					<li>
						<strong>Die Zielgröße misst mehr und nimmt native Bedienelemente so aus, wie Browser
						sie zeichnen.</strong>{" "}
						<a href="/rules/target-size-minimum/">
							<code>target-size-minimum</code>
						</a>{" "}
						und{" "}
						<a href="/rules/target-size-enhanced/">
							<code>target-size-enhanced</code>
						</a>{" "}
						messen jedes interaktive Widget (Checkbox, Combobox, Option, Slider, Tab und
						dergleichen), nicht nur Buttons und Links, daher können neue Fehlschläge auftreten. Ein
						nicht gestaltetes natives Bedienelement fällt unter die User-Agent-Ausnahme, sodass
						übliche Resets (normalize.css, <code>{"* { padding: 0 }"}</code>, Bootstrap Reboot)
						Listen von Checkboxen und Radiobuttons nicht mehr scheitern lassen; ein Textfeld mit
						eigener Höhe oder eine Checkbox, deren Größe außerhalb von 12 bis 16 Pixeln geändert
						wurde, kann weiterhin scheitern. Ein fixiertes oder klebendes Ziel wird nur gegen die
						Ziele gemessen, die sich mit ihm bewegen.
					</li>
					<li>
						<strong>Der Kontrast ändert sich an drei Stellen.</strong> Ein Währungszeichen neben
						seinen Ziffern (<code>&lt;span&gt;€&lt;/span&gt;45,00</code>) wird als Text beurteilt,
						mit 4,5:1, von <code>contrast-minimum</code>. <code>aria-disabled</code> nimmt Text nur
						an einem Bedienelement, einer Widget-Rolle oder einem fokussierbaren Element aus, oder
						darin; an einem einfachen <code>&lt;span&gt;</code> oder <code>&lt;div&gt;</code> nimmt
						es nichts aus. Unter jsdom werden SVG-Text nach einer gezeichneten Form und Text unter
						einem positionierten <code>::before</code> oder <code>::after</code> mit Hintergrund
						erfragt (<code>contrast-computable</code>, <code>BACKGROUND_OVERLAP</code>), statt mit
						einer geschätzten Geometrie gemessen; in Chromium bleibt alles unverändert.
					</li>
					<li>
						<strong>Kleinere Tabellen werden geprüft.</strong>{" "}
						<a href="/rules/td-has-header/">
							<code>td-has-header</code>
						</a>{" "}
						prüft Tabellen ab 2 mal 2 Zellen, wo sie nur ab 4 mal 4 geprüft hat: Nach einer
						kleinen Tabelle ohne Kopfzelle wird gefragt, und eine Datenzelle ohne Kopfzelle in einer
						Tabelle, die einige hat, scheitert.
					</li>
					<li>
						<strong>Einige Befunde wechseln zu einer anderen Regel oder einem anderen
						Code.</strong> <code>button-name-present</code> überlässt einen{" "}
						<code>&lt;button role="tab"&gt;</code> oder eine andere benannte Rolle der Regel dieser
						Rolle, sodass er einmal gemeldet wird. <code>aria-prohibited-attr</code> nennt die Rolle
						eines <code>&lt;p&gt;</code>, <code>&lt;strong&gt;</code> und dergleichen (
						<code>ARIA_ATTR_PROHIBITED</code>, ohne Tendenz), daher ist ein Baseline-Eintrag, der mit{" "}
						<code>leanFail: true</code> für den alten Code geschrieben wurde, veraltet. Zwei Codes
						werden nach Ursache geteilt (<code>MARQUEE_STOPS_ONLY_ON_HOVER</code> von{" "}
						<code>deprecated-elements-not-used</code>, <code>placeholderTitle</code> von{" "}
						<code>page-title-patterns</code>), und eine Baseline aus 1.17 passt weiter auf die
						verschobenen Befunde (siehe <a href="#baseline-after-upgrade">den Eintrag unten</a>).
					</li>
					<li>
						<strong>Ausgeschlossene Bereiche sind Kontext.</strong> <code>heading-order</code>,{" "}
						<code>page-has-heading-one</code>, <code>landmark-one-main</code> und{" "}
						<code>bypass-blocks-present</code> lesen die Überschriften und die Main-Landmark eines
						mit <code>excludeSelectors</code> ausgelassenen Bereichs, sodass das Ausschließen eines
						Seitenkopfs kein fehlendes <code>&lt;h1&gt;</code> und keine übersprungene Ebene mehr
						erfindet.
					</li>
					<li>
						<strong>Ein mit <code>pass</code> markiertes Vorkommen zählt als solches.</strong>{" "}
						<code>occurrenceOutcome()</code> gibt dafür <code>'pass'</code> zurück, auch in einer
						fehlschlagenden Prüfung, sodass SARIF, JUnit, der HTML-Bericht und Baselines es nicht
						mehr als Fehlschlag zählen. Ein erschöpfendes <code>switch</code> darüber braucht einen
						Fall <code>'pass'</code>.
					</li>
					<li>
						<strong>Packs für 1.17 werden womöglich übersprungen.</strong> Ein Pack, dessen
						Bereich <code>core</code> 1.18 auslässt, etwa <code>~1.17.0</code>, wird übersprungen,
						und <code>skippedPacks</code> sagt, warum (siehe{" "}
						<a href="#pack-did-not-run">den Eintrag unten</a>): Das{" "}
						<a href="/configuration/packs/#en-301-549-pack">EN-301-549-Pack</a> braucht 1.5.0. Die
						Pack-APIs, die seit 1.16 experimentell waren, sind jetzt stabil, ein Pack kann seinen
						Bereich also auf <code>^1.18.0</code> erweitern.
					</li>
					<li>
						<strong>Frames bekommen mehr Zeit zum Antworten.</strong>{" "}
						<code>runa11yCoreAcrossFrames</code> wartet 2 Sekunden auf den Ping eines untergeordneten
						Frames, nicht 500 ms, sodass ein ausgelasteter Frame nicht mehr als unerreichbar
						übersprungen wird; eine Seite mit einer Einbettung, die nie antwortet, braucht bis zu
						1,5 s länger pro Ebene von Frames. Setzen Sie <code>engineOptions.pingWaitTime</code>,
						um die alte Wartezeit zu behalten.
					</li>
					<li>
						<strong>Meldungen schreiben Dezimalzahlen wie ihre Sprache</strong>: „2,85:1“ auf
						Französisch, Deutsch und Spanisch, „2.85:1“ auf Englisch und Japanisch. Ein Test, der
						Meldungstexte vergleicht, muss angepasst werden; <code>data.details</code> und{" "}
						<code>i18n.params</code> behalten die Zahlen wie bisher (siehe{" "}
						<a href="/configuration/locales/">Locales</a>).
					</li>
					<li>
						<strong>Optionen werden genauer geprüft.</strong> Eine leere Liste{" "}
						<code>runOnly</code>, ein Filter <code>rules</code> oder <code>tags</code> neben{" "}
						<code>runOnly</code> oder ein <code>timestamp</code>, der kein Datum nach ISO 8601 ist,
						erzeugt eine Warnung und wird unter <code>strictOptions</code> abgelehnt (siehe{" "}
						<a href="#invalid-engine-options">den Eintrag unten</a>). Werte, die 1.17 akzeptiert
						hat, funktionieren weiter.
					</li>
					<li>
						<strong>1.18.1 ändert zwei Regeln.</strong>{" "}
						<a href="/rules/p-as-heading/">
							<code>p-as-heading</code>
						</a>{" "}
						fragt auch nach einer fetten Zeile auf einer Seite, deren Fließtext 18px oder größer ist,
						wenn die Zeile nicht größer ist als der Text danach, nur schwerer, wie manche Themes{" "}
						<code>&lt;strong&gt;</code> setzen; 1.18.0 fragte nur unter 18px.{" "}
						<a href="/rules/link-in-text-block/">
							<code>link-in-text-block</code>
						</a>{" "}
						vergleicht einen Link mit seinem Textblock, dem nächsten als Block dargestellten
						Vorfahren, nicht mit einem Inline-Element daneben. Ein unterstrichener Link neben einem
						unterstrichenen <code>&lt;abbr&gt;</code> schlägt nicht mehr fehl; ein schlichter Link
						neben einer fetten Beschriftung oder einem span in anderer Farbe hebt sich dadurch nicht
						mehr ab, sodass er dort, wo das der einzige Unterschied war, jetzt fehlschlägt oder ab
						3:1 nachgefragt wird, wo er vorher bestand.
					</li>
					<li>
						<strong>1.18.2 liest das Abschneiden durch Overflow wie Browser.</strong> Eine Box, die
						ihren Overflow verbirgt, schneidet nur ab, was in ihr angeordnet ist: Eine absolut
						positionierte Box, die an einer äußeren Box ausgerichtet ist, eine fixierte Box und ein
						modaler Dialog entkommen ihr, Overflow auf einer Inline-Box schneidet nichts ab, ein{" "}
						<code>&lt;svg&gt;</code> schneidet ab, was es zeichnet, und eine Box ohne Höhe zeichnet
						weiterhin, was über sie hinausragt. Das betrifft Zielgröße, Kontrast, Reflow,
						Textabstände, Textgröße, verdeckten Fokus und acht weitere Regeln. Inhalt eines Ziels,
						den sein eigener Overflow verbirgt, zählt nicht mehr zu seiner Größe, sodass ein
						Icon-Button als das Icon gemessen wird und manche bei{" "}
						<a href="/rules/target-size-minimum/">
							<code>target-size-minimum</code>
						</a>{" "}
						fehlschlagen, die vorher bestanden; Text, der über eine Box ohne Höhe hinausragt, wird
						auf Kontrast geprüft; und ein Absatz in einer Box, die nur vertikal scrollt, schlägt bei{" "}
						<a href="/rules/avoid-inline-spacing/">
							<code>avoid-inline-spacing</code>
						</a>{" "}
						fehl, statt nachgefragt zu werden.
					</li>
				</ul>
				<p>
					Neu, und ohne Änderung, solange Sie es nicht nutzen: ein Zeitbudget für einen Scan (
					<code>engineOptions.timeBudgetMs</code>, das in <code>notRun</code> auflistet, was nicht
					gelaufen ist, und nie als bestanden gilt) und eine Obergrenze für die pro Regel behaltenen
					Vorkommen (<code>engineOptions.output.maxOccurrencesPerRule</code>, die kein Ergebnis
					ändert), beide unter <a href="/configuration/engine-options/#a-time-budget-timebudgetms">Engine-Optionen</a>;
					die Bindings, die CLI (<a href="/getting-started/cli/#time-budget"><code>--time-budget</code></a>
					) und test-matchers unterstützen beides seit 1.7.0. Eine
					Seite, die Werte auf <code>Object.prototype</code> setzt, verändert einen Scan nicht mehr
					(siehe <a href="#page-builtins-broken">den Eintrag unten</a>). Ein vollständiger Scan in
					Chromium ist etwa 9 % langsamer als mit 1.17.0, der Preis der neuen Prüfungen, und das
					Browser-Bundle wächst von 1.829 auf 2.088 KB. Die vollständige Liste steht im{" "}
					<a href={`${core}/CHANGELOG.md`}>
						<code>CHANGELOG.md</code>
					</a>{" "}
					von core.
				</p>
			</article>

			<article>
				<h2 id="runonly-threw">
					„<code>runOnly</code> hat einen Fehler geworfen: <span lang="en">no rule or tag named …</span>,
					oder <span lang="en">either rule ids or tags</span>“
				</h2>
				<p>
					Seit 1.10.0 wird ein <code>runOnly</code>, das als nacktes Array oder als String übergeben
					wird, als Regel-IDs oder als Tags gelesen (siehe{" "}
					<a href="/configuration/engine-options/"><code>ENGINE_OPTIONS.md</code></a>). In zwei
					Fällen wirft es einen Fehler:
				</p>
				<ul>
					<li>
						<strong>Ein Wert, der weder eine Regel noch einen Tag benennt</strong>, meist ein
						Tippfehler: <code>runOnly: ['img-alt-presnt']</code>. Prüfen Sie die ID gegen{" "}
						<code>getChecksCatalog()</code>. An der Groß- und Kleinschreibung liegt es nicht:
						Regel-IDs und Tags werden unabhängig davon erkannt, <code>IMG-ALT-PRESENT</code> wählt
						also <code>img-alt-present</code> aus.
					</li>
					<li>
						<strong>Regel-IDs und Tags in einem Array</strong>:{" "}
						<code>runOnly: ['img-alt-present', 'wcag2a']</code>. Verwenden Sie die Objektform, um
						sie zu kombinieren:
					</li>
				</ul>
				<CodeBlock
					lang="js"
					lines={[
						"runOnly: {",
						"  includeRuleIds: ['img-alt-present'],",
						"  tags: ['wcag2a'],",
						"  includeMode: 'or',",
						"}",
					]}
				/>
				<p>Vor 1.10.0 wurde ein nacktes Array ignoriert, und alle Regeln liefen.</p>
				<p>
					Die Objektform, <code>{"{ includeRuleIds }"}</code>, <code>{"{ tags }"}</code> oder{" "}
					<code>{"{ type: 'tag', values }"}</code>, sowie <code>engineOptions.rules.include</code> /{" "}
					<code>.tags.include</code> werfen ebenfalls einen Fehler, mit{" "}
					<code>code: 'INVALID_RUN_ONLY'</code>, wenn kein Wert in der Liste eine Regel oder einen
					Tag benennt (<code>runOnly.tags: no tag named "wcag2.2aa".</code>). Früher liefen dann gar
					keine Regeln, was sich wie ein Scan ohne Befunde liest. Ein einzelner unbekannter Wert
					neben bekannten, oder in einer Ausschlussliste, erzeugt nur ein{" "}
					<code>console.warn</code>.
				</p>
			</article>

			<article>
				<h2 id="tags-and-rules-run-nothing">
					„Ich habe Tags und Regel-IDs ausgewählt, und der Scan hat keine Regel ausgeführt, sieht aber
					ohne Befunde aus“
				</h2>
				<p>
					Unter dem Standard <code>includeMode: 'and'</code> führt eine Auswahl aus Tags und
					Regel-IDs nur die Regeln aus, die zu beidem passen.{" "}
					<code>.withTags('wcag2a').withRules('region')</code> führt nichts aus, da{" "}
					<code>region</code> eine Best Practice ohne den Tag <code>wcag2a</code> ist, und ein Scan
					ohne Regeln hat keine Verstöße. Die Engine warnt in der Konsole der Seite, die ein
					Testlauf nicht zeigt, und wirft <code>INVALID_RUN_ONLY</code> nur unter{" "}
					<code>strictOptions</code>. Um beides auszuführen, fordern Sie es an:{" "}
					<code>.includeMode('or')</code> in den Bindings, <code>includeMode: 'or'</code> in{" "}
					<code>runOnly</code> (oben) oder <code>--include-mode or</code> in der{" "}
					<a href="/getting-started/cli/">CLI</a>. Ab Version 1.3.0 beendet sich die CLI mit{" "}
					<code>2</code> und diesem Hinweis, wenn die beiden keine gemeinsame Regel haben.
				</p>
				<p>
					Um eine Auswahl, die nichts trifft, vor dem Lauf zu erkennen, prüfen Sie{" "}
					<code>plannedChecks()</code> des Builders, die Regeln, die der Scan ausführen wird,
					ermittelt ohne Seite (in Cypress ein Chainable):
				</p>
				<CodeBlock
					lang="js"
					lines={[
						"const builder = new A11yCoreBuilder({ page })",
						"  .withTags('wcag2a')",
						"  .withRules('region')",
						"  .includeMode('or'); // the wcag2a rules, plus region",
						"",
						"if (builder.plannedChecks().length === 0) {",
						"  throw new Error('This selection runs no rule.');",
						"}",
					]}
				/>
				<p>
					Wie sich die Teile einer Auswahl kombinieren, steht in{" "}
					<a href="/configuration/engine-options/#via-runonly-4th-argument">Engine-Optionen</a>.
				</p>
			</article>

			<article>
				<h2 id="untested-wcag-tag">
					„<code>runOnly.tags: no rules for WCAG 2.2 Level A ("wcag22a")</code>“
				</h2>
				<p>
					Die neun WCAG-Tags für Version und Stufe, <code>wcag2a</code> bis <code>wcag22aaa</code>,
					sind immer bekannt, aber drei davon tragen keine Regel: <code>wcag21aaa</code>,{" "}
					<code>wcag22a</code> und <code>wcag22aaa</code>, deren Kriterien keine automatische
					Prüfung haben. Wird eines davon neben anderen Tags genannt, protokolliert{" "}
					<code>console.info</code> diese Zeile: Der Rest der Liste läuft, und diese Kriterien
					brauchen eine manuelle Prüfung. Übergeben Sie <code>engineOptions.logUntestedWcag: false</code>,
					um die Zeile wegzulassen, oder wählen Sie stattdessen nach Ziel aus, was kein Tag nennt:{" "}
					<code>{"runOnly: { wcag: { version: '2.2', level: 'AA' } }"}</code> (siehe{" "}
					<a href="/configuration/engine-options/#selecting-by-wcag-target-runonlywcag">
						Auswahl nach WCAG-Ziel
					</a>
					). Eine Liste nur aus solchen Tags würde nichts ausführen, daher wirft sie{" "}
					<code>INVALID_RUN_ONLY</code> mit derselben Erklärung.
				</p>
			</article>

			<article>
				<h2 id="invalid-wcag-target">
					„<code>runOnly.wcag.version must be …</code>“ oder „
					<code>runOnly.bestPractices must be true or false …</code>“
				</h2>
				<p>
					<code>runOnly.wcag</code> nimmt <code>{"{ version, level }"}</code> an, mit{" "}
					<code>version</code> als <code>'2.0'</code>, <code>'2.1'</code> oder <code>'2.2'</code>{" "}
					(ein String: <code>2.2</code> als Zahl wird abgelehnt) und <code>level</code> als{" "}
					<code>'A'</code>, <code>'AA'</code> oder <code>'AAA'</code>;{" "}
					<code>runOnly.bestPractices</code> nimmt <code>true</code> oder <code>false</code> an.
					Alles andere wirft <code>INVALID_RUN_ONLY</code> mit dem Feld und dem Wert, statt eine
					Auswahl auszuführen, die Sie nicht gemeint haben.
				</p>
			</article>

			<article>
				<h2 id="invalid-engine-options">
					„<code>engineOptions: unknown option "lcoale" (did you mean "locale"?)</code>“, oder ein
					Scan hat <code>INVALID_ENGINE_OPTIONS</code> geworfen
				</h2>
				<p>
					Zu einem Optionsschlüssel, der ein oder zwei Buchstaben von einem bekannten entfernt ist,
					unabhängig von Groß- und Kleinschreibung, gibt es eine Warnung, und er wird ignoriert: Der
					Scan läuft, als wäre er nicht da, korrigieren Sie also die Schreibweise. Andere
					unbekannte Schlüssel bleiben stumm, da eine eigene Regel eigene Einstellungen aus{" "}
					<code>ctx.engineOptions</code> lesen kann. Mit <code>engineOptions.strictOptions: true</code>{" "}
					wirft der Scan stattdessen einen Fehler mit <code>code: 'INVALID_ENGINE_OPTIONS'</code>,
					bei jedem Schlüssel, den die Engine nicht liest (verschachtelte eingeschlossen), und bei
					einem Wert vom falschen Typ oder außerhalb seiner Menge, und nennt jeweils den nächsten
					bekannten Schlüssel; <code>problems</code> des Fehlers listet sie auf. Siehe{" "}
					<a href="/configuration/engine-options/#catching-mistakes-in-the-options-strictoptions">
						Fehler in den Optionen abfangen
					</a>
					.
				</p>
			</article>

			<article>
				<h2 id="custom-rule-rollup">
					„Meine eigene Regel schlägt fehl, die WCAG-Zusammenfassung aber nicht“
				</h2>
				<p>
					Eine eigene Regel zählt für die WCAG-Zusammenfassung (<code>rulesResults</code>) jedes
					Kriteriums, dem sie zugeordnet ist: Geben Sie ihr <code>meta.wcagSc: ['1.1.1']</code> oder
					einen WCAG-Eintrag in <code>meta.normativeMappings</code>. Ohne beides steht sie in keiner
					Zusammenfassung. Eine eigene Regel, die nicht gelaufen ist (aufgeführt in{" "}
					<code>skippedCustomRules</code>), zählt ebenfalls nicht. Eine Überschreibung einer
					eingebauten Regel zählt nur dort, wo ihre eigene Zuordnung es sagt; eine, die keine
					angibt, verlässt also die Zusammenfassungen, für die ihre eingebaute Regel gezählt hat,
					und eine Warnung (
					<code>customRules: "…" overrides a built-in rule but maps to none of the criteria of …</code>
					) nennt sie; geben Sie ihr die Kriterien der eingebauten Regel, damit sie dort bleibt.
				</p>
			</article>

			<article>
				<h2 id="contextselector-matched-nothing">
					„Mein eingegrenzter Scan meldet alles als <code>notApplicable</code>“ oder „
					<code>contextSelector</code> hat einen Fehler geworfen:{" "}
					<span lang="en">… is not a valid CSS selector</span>“
				</h2>
				<p>
					Seit 1.10.0 scannt ein <code>contextSelector</code>, der auf kein Element passt, nichts,
					und einer, den der Browser nicht parsen kann, wirft einen Fehler (siehe{" "}
					<a href="/configuration/engine-options/"><code>ENGINE_OPTIONS.md</code></a>).
				</p>
				<ul>
					<li>
						<strong>Alles ist <code>notApplicable</code></strong>: Sehen Sie sich{" "}
						<code>result.contextMatch</code> an. <code>elementCount: 0</code> bedeutet, dass der
						Selektor auf nichts gepasst hat, also nichts gescannt wurde: Das ist kein Ergebnis ohne
						Befunde. <code>unmatchedSelectors</code> nennt den Selektor. Prüfen Sie ihn auf Tippfehler, oder ob das Element beim Scan schon auf der Seite ist (etwa
						Inhalt, den ein Skript erst nach dem Laden rendert).
					</li>
					<li>
						<strong>
							Der Scan hat mit <code>code: 'INVALID_CONTEXT_SELECTOR'</code> einen Fehler geworfen
						</strong>
						: Der Selektor in der Meldung und in der Eigenschaft <code>selector</code> des Fehlers
						ist kein gültiges CSS, zum Beispiel <code>'#main['</code> oder ein{" "}
						<code>&gt;&gt;&gt;</code>-Kombinator. Oder der Bereich ist gar kein Selektor, etwa ein
						Element oder ein Objekt <code>{"{ include, exclude }"}</code>, und die Meldung sagt,
						was übergeben wurde: Übergeben Sie einen Selektor, der auf das Element passt, und
						Ausschlüsse in <code>engineOptions.excludeSelectors</code>.
					</li>
				</ul>
				<p>
					In jedem dieser Fälle wurde früher stattdessen die ganze Seite gescannt: bei einem
					Selektor, der auf nichts passte oder sich nicht parsen ließ, bis 1.10.0, und bei einem
					Bereich, der kein Selektor ist, auch noch in 1.10.0.
				</p>
			</article>

			<article>
				<h2 id="page-builtins-broken">„Ein Scan hat <code>PAGE_BUILTINS_BROKEN</code> geworfen“</h2>
				<p>
					Die eigenen Skripte der Seite haben ein JavaScript-Built-in verändert, auf das sich die
					Engine verlässt (<code>Array.prototype.filter</code>, <code>Map</code>,{" "}
					<code>JSON.stringify</code> und weitere, oder einen Getter auf{" "}
					<code>Object.prototype</code>), daher könnte ein Scan der Seite ein Ergebnis liefern, das
					sich gut liest und falsch ist. Die Meldung des Fehlers und seine Liste{" "}
					<code>broken</code> nennen jedes davon; die Liste ist leer, wenn ein Built-in so stark
					beschädigt ist, dass die Prüfung selbst einen Fehler geworfen hat. Scannen Sie die Seite,
					bevor ihre Skripte sie verändern (fügen Sie das Bundle früher ein, oder scannen Sie einen
					Build ohne das Skript, das es tut). Siehe{" "}
					<a href="/help/known-limitations/">Bekannte Einschränkungen</a>.
				</p>
				<p>
					Ein einfacher Wert, den ein Skript auf <code>Object.prototype</code> gesetzt hat (
					<code>Object.prototype.type = 'x'</code>, schreibgeschützt oder nicht), hält den Scan
					seit core 1.18 nicht auf: Die Engine definiert die Schlüssel, die sie auf ihren eigenen
					Objekten setzt, statt sie zuzuweisen, und liest ihre Optionen, die Ergebnisse der Regeln
					und die Datensätze, von denen Ergebnisse abhängen, als eigene Schlüssel, sodass ein
					solcher Wert sie nicht verändert. Noch nicht jeder interne Datensatz wird so gelesen,
					daher kann ein Wert mit einem solchen Namen ein Ergebnis noch verändern; die Namen, von
					denen das bekannt ist, werden in jsdom und in Chromium getestet. Ein Wert auf einer
					Eigenschaft, die die DOM-Objekte der Seite erben (<code>disabled</code>,{" "}
					<code>getAttribute</code>), verändert diese Objekte, und die Engine liest sie so, wie die
					Seite sie hinterlassen hat. Der Scan verändert <code>Object.prototype</code> auch nie,
					sodass der eigene Code der Seite, der währenddessen läuft, es so sieht, wie die Seite es
					hinterlassen hat. Ein dort gesetzter Getter, der einen Fehler wirft oder einen Wert
					liefert, hält den Scan weiterhin auf, wie oben beschrieben.
				</p>
				<p>
					Wenn <code>broken</code> nur <code>Array.from</code> ist, hat die Seite es ersetzt (Prototype
					und MooTools tun das), und eine Regel eines Packs oder eine eigene Regel im Scan verwendet
					es: Die eigenen Regeln von core tun das seit 1.16 nicht mehr. Schreiben Sie diese Regel mit
					Spread (<code>[...x]</code>, <code>[...x].map(f)</code>), oder lassen Sie sie aus der
					Auswahl weg. Das <a href="/configuration/packs/#wai-aria-pack">WAI-ARIA-Pack</a> tat das
					bis zu seinem Release 1.0.2: Aktualisieren Sie es.
				</p>
			</article>

			<article>
				<h2 id="scan-never-returns">„Mein Scan kehrt nie zurück“</h2>
				<p>
					Etwas in der Seite blockiert den Scan: ein Getter oder ein Skript, das nie zurückkehrt,
					oder eine Schleife in einer Regel eines Packs oder einer eigenen Regel. Nichts innerhalb der
					Seite kann einen Scan anhalten, sobald er begonnen hat; setzen Sie das Zeitlimit also dort,
					wo Sie ihn starten, und geben Sie den Tab auf, wenn es überschritten ist.{" "}
					<a href="/getting-started/standalone/#a-time-limit-on-a-scan">Standalone</a> zeigt, wie das
					mit Playwright und Puppeteer geht; in jsdom führen Sie den Scan in einem Worker-Thread oder
					einem Kindprozess aus.
				</p>
			</article>

			<article>
				<h2 id="scan-time">„Ein Scan dauert nach einem Update länger“</h2>
				<p>
					Den Großteil eines Scans machen Style- und Layout-Berechnungen im Browser aus; seine Dauer
					hängt deshalb ebenso von der Seite, dem Rechner und dem Browser ab wie von der Engine. Ein
					Release kann sie trotzdem ändern: Eine Regel, die jetzt mehr von der Seite prüft, kostet
					mehr, und das <a href={`${core}/CHANGELOG.md`}><code>CHANGELOG.md</code></a> von core sagt,
					wann ein Release ändert, was eine Regel kostet. <a href={`${core}/docs/PERFORMANCE.md`}><code>PERFORMANCE.md</code></a>{" "}
					auf GitHub hält fest, wie lange ein Scan von Release zu Release dauert, als Verhältnis zu
					einem früheren Release auf denselben Seiten, und wie das gemessen wird. Eine Regel, die
					langsamer ist und mehr findet, zahlt womöglich für das, was sie jetzt findet; eine, die bei
					gleichen Ergebnissen langsamer ist, ist eine Regression, die es wert ist, <a href="https://github.com/SureA11y/core/issues">gemeldet</a>{" "}
					zu werden.
				</p>
				<p>
					Ein Scan mehrerer Profile zugleich (<code>profile: ['wcag22-aa', 'wai-aria-1.2']</code>)
					scannt die Seite einmal pro Profil und dauert daher etwa so lange wie entsprechend viele
					Scans.
				</p>
			</article>

			<article>
				<h2 id="profile-not-run">
					„Ein Profil ist nicht gelaufen“, oder <code>engine.profilesNotRun</code> ist nicht leer
				</h2>
				<p>
					In einem Scan mehrerer Profile steht ein Profil, das nicht laufen konnte, mit seinem Grund
					in <code>engine.profilesNotRun</code>, und die anderen laufen trotzdem:{" "}
					<code>unknown-profile</code> (kein solches Profil: Das Profil eines Packs braucht sein Pack
					in <code>packs</code>), <code>pack-skipped</code> (sein Pack ist nicht gelaufen, siehe{" "}
					<a href="#pack-did-not-run">den Eintrag weiter unten</a>) oder{" "}
					<code>overridden-by-selection</code> (ein <code>runOnly</code>-Include oder Regel-IDs oder
					Tags in <code>engineOptions</code> haben stattdessen die Regeln gewählt, für jedes
					Profil). Ein solcher Scan hat weniger beurteilt, als von ihm verlangt war; daher melden
					SARIF und JUnit einen Fehler, außer mit <code>allowProfilesNotRun: true</code>, die CLI
					endet mit Exit-Code <code>2</code>, außer mit <code>--allow-profiles-not-run</code>, die
					Bindings melden eine Lücke <code>'profile-not-run'</code>, und die Test-Matcher lassen die
					Assertion scheitern. Siehe{" "}
					<a href="/configuration/engine-options/#several-profiles">Engine-Optionen</a>.
				</p>
			</article>
			<article>
				<h2 id="pack-did-not-run">„Ein Pack ist nicht gelaufen“, oder <code>skippedPacks</code> ist nicht leer</h2>
				<p>
					Ein Pack, dessen <code>core</code>-Bereich das installierte core ausschließt, das nicht
					gültig ist oder das nicht zu core passt (eine Regel-ID außerhalb seines Namensraums, ein
					Wörterbuchschlüssel, den core hat), wird übersprungen: Der Scan läuft ohne es, warnt und
					listet es mit dem Grund in <code>result.skippedPacks</code>; unter{" "}
					<code>strictOptions</code> wirft er einen Fehler. In einer Seite wird ein in{" "}
					<code>engineOptions.packs</code> genanntes Pack, das kein Aufruf von{" "}
					<code>packScript</code> registriert hat oder das mit einer anderen core-Version registriert
					wurde, genauso aufgeführt. Die Bindings melden es als Lücke{" "}
					<code>'pack-skipped'</code>, die Test-Matcher lassen die Assertion scheitern, und die CLI
					endet mit Exit-Code <code>2</code>. Installieren Sie das Pack neben <code>@surea11y/core</code> und dem
					Paket, das es ausführt, damit alle drei dieselbe Kopie von core nutzen. Siehe{" "}
					<a href="/configuration/packs/#when-a-pack-doesnt-run">Packs</a>.
				</p>
			</article>

			<article>
				<h2>„Meine eigene Regel liefert immer <code>cantTell</code> ohne erkennbaren Grund“</h2>
				<p>
					Prüfen Sie zuerst das Feld <code>error</code> des Ergebnisses — steht dort{" "}
					<code>"&lt;something&gt; is not defined"</code>, verweist Ihr <code>runInPage</code> auf
					eine Variable außerhalb des Funktionskörpers (eine <code>const</code> auf Modulebene,
					einen importierten Helfer, alles, was nicht über <code>ctx.*</code> erreicht wird). Das
					ist eine echte, häufige Falle: <code>runInPage</code> wird zu Quelltext serialisiert und
					später im Seitenkontext erneut ausgewertet, daher <strong>fängt der Build das nie ab —
					erst das Ausführen der Regel zeigt es</strong>, und der Fehler sieht aus wie ein normales
					(wenn auch wenig aussagekräftiges) Ergebnis, nicht wie ein Absturz. Siehe{" "}
					<a href={`${core}/docs/RULE_AUTHORING.md`}><code>RULE_AUTHORING.md</code></a>{" "}
					§1.1 für die vollständige Erklärung und die Lösung (den Wert in <code>runInPage</code>{" "}
					verschieben oder über <code>ctx.rule</code>/<code>ctx.helpers</code> durchreichen).
				</p>
			</article>

			<article>
				<h2>
					„Eine geometrieabhängige Regel (z. B. <code>target-size-minimum</code>) meldet immer{" "}
					<code>notApplicable</code>“
				</h2>
				<p>
					Reines jsdom (ohne echten Browser) implementiert kein CSS-Layout —{" "}
					<code>getBoundingClientRect()</code> liefert immer eine Geometrie von null. <strong>Regeln, die echtes
					Layout brauchen, melden unter jsdom <code>notApplicable</code>, statt zu raten.</strong> Führen Sie
					den Scan stattdessen in einem echten Browser aus (Puppeteer/Playwright — siehe{" "}
					<a href={`${core}/docs/INTEGRATION.md`}><code>INTEGRATION.md</code></a> <span lang="en">Pattern 2</span>), um
					von diesen Regeln echte Befunde zu erhalten. Siehe{" "}
					<a href="/help/known-limitations/"><code>LIMITATIONS.md</code></a>.
				</p>
			</article>

			<article>
				<h2 id="framed-page-rules">
					„Die Regeln zu Titel, Sprache und Landmarks sind in einem Frame <code>notApplicable</code>“
				</h2>
				<p>
					Seit 1.15 ist ein in einem Frame angezeigtes Dokument keine eigene Seite:{" "}
					<code>page-title-present</code>, <code>page-title-patterns</code>,{" "}
					<code>html-lang-attr-present</code>, <code>meta-viewport-zoom-enabled</code>,{" "}
					<code>meta-viewport-large</code>, <code>region</code>,{" "}
					<code>bypass-blocks-present</code>, <code>landmark-one-main</code> und{" "}
					<code>page-has-heading-one</code> sind darin <code>notApplicable</code>. Die Seite um den
					Frame ist das, was den Titel, die Sprache und die Landmarks hat, die Menschen nutzen, und
					ein Browser ignoriert das Viewport-<code>&lt;meta&gt;</code> eines Dokuments in einem
					Frame. Ein Test-Runner, der die getestete Seite in einem eigenen Frame anzeigt, setzt{" "}
					<code>engineOptions.topLevelDocument: true</code>;{" "}
					<a href="/getting-started/cypress/">@surea11y/cypress</a> 1.6.0 erledigt das für Sie.
					Siehe <a href="/configuration/engine-options/">Engine-Optionen</a>.
				</p>
			</article>

			<article>
				<h2 id="web-component-canttell">
					„Eine Web Component ergibt <code>cantTell</code> (<code>name_internals</code>)“
				</h2>
				<p>
					Ein Custom Element, das sich über ein in einem privaten Feld (<code>#internals</code>)
					gehaltenes <code>ElementInternals</code> benennt, seine Zustände setzt oder sich eine
					Rolle gibt, wird vom Browser bereitgestellt, aber kein Skript der Seite kann das
					zurücklesen. Seit 1.12 liest die Engine Internals, die in einer Eigenschaft liegen (
					<code>_internals</code>, <code>internals</code>, …), und fragt bei jedem anderen
					definierten Custom Element ohne lesbaren Namen oder erforderlichen Zustand nach (
					<code>name_internals</code>, <code>state_internals</code>), statt es scheitern zu lassen.
				</p>
				<p>
					Damit der Scan solche Elemente beurteilen kann, installieren Sie den Internals-Hook, bevor
					die Skripte der Seite laufen: <code>installInternalsHook()</code> in jedem Binding (an der
					Seite oder dem Kontext in <a href="/getting-started/playwright/">Playwright</a>, an der
					Seite in <a href="/getting-started/puppeteer/">Puppeteer</a>, am Driver in{" "}
					<a href="/getting-started/selenium/">Selenium</a>, am Browser in{" "}
					<a href="/getting-started/webdriverio/">WebdriverIO</a>, in der Support-Datei oder in{" "}
					<code>onBeforeLoad</code> in <a href="/getting-started/cypress/">Cypress</a>) und in der
					Setup-Datei von <a href="/getting-started/test-matchers/">test-matchers</a>, oder{" "}
					<code>internalsHookScript()</code> aus core für eine eigene Seite.{" "}
					<code>engine.environment.internalsHook</code> im Ergebnis sagt, ob er gelaufen ist (
					<code>'early'</code> oder <code>'late'</code>). Der Hook lässt jedes Skript der Seite die
					Internals jeder Komponente lesen und ist daher für Test- und Audit-Läufe gedacht. Siehe{" "}
					<a href="/help/known-limitations/">Bekannte Einschränkungen</a>.
				</p>
			</article>

			<article>
				<h2>
					„Ich sehe nur <code>fail</code>-/<code>cantTell</code>-Vorkommen — wo ist die Liste der
					Elemente, die bestanden haben?“
				</h2>
				<p>
					<strong>Diese Engine listet absichtlich nie die Elemente auf, die eine Regel <em>bestanden</em> haben —
					nur die gemeldeten.</strong> Ein Gesamtergebnis <code>outcome: 'pass'</code> einer Regel bedeutet
					„anwendbare Ziele waren vorhanden, und keines wurde gemeldet“, und{" "}
					<code>occurrences</code> ist <code>[]</code>. Die Ausnahme sind die Kontrastregeln: Ihr{" "}
					<code>pass</code> trägt ein Vorkommen mit leerem <code>selector</code>, das den Scan
					beschreibt (wie viel Text in Frage kam und berechenbar war), kein Element. Wenn Sie wissen müssen,
					welche Elemente konkret geprüft und für in Ordnung befunden wurden: Das wird derzeit
					nicht bereitgestellt — siehe{" "}
					<a href="/results-reports/output-schema/"><code>OUTPUT_SCHEMA.md</code></a>.
				</p>
			</article>

			<article>
				<h2>
					„Eine Regel, die eigentlich anschlagen sollte, liefert <code>notApplicable</code> bzw.
					findet nichts auf einer Seite, von der ich weiß, dass sie das Problem hat“
				</h2>
				<p>Zwei häufige Ursachen, nach Wahrscheinlichkeit geordnet:</p>
				<ol>
					<li>
						<strong>Das Element ist aus dem Accessibility Tree ausgeschlossen</strong> —{" "}
						<code>aria-hidden="true"</code>, <code>display: none</code>,{" "}
						<code>visibility: hidden</code>, <code>hidden</code> oder ein <code>inert</code>-Vorfahre.
						Die meisten Regeln überspringen Inhalte, die für assistive Technologien ohnehin
						unsichtbar sind, denn ein verborgenes Element zu prüfen wäre sinnlos und könnte ein
						irreführendes <code>fail</code> für Inhalte erzeugen, auf die niemand trifft.
						Einige Regeln setzen diese Einschränkung ausdrücklich aus, wo sie keinen Sinn ergäbe
						(z. B. <code>no-autoplay-audio</code> — verborgenes Audio spielt trotzdem Ton ab) —
						prüfen Sie den Kopfkommentar der jeweiligen Regeldatei (
						<code>@applicability</code>) in <code>src/checks/</code>.
					</li>
					<li>
						<strong><code>excludeSelectors</code></strong> — wenn Sie das konfiguriert haben (direkt
						oder geerbt aus einer gemeinsamen Konfiguration), stellen Sie sicher, dass das
						betreffende Element nicht davon erfasst wird. Denken Sie daran, dass sich das auch
						über <code>engineOptions.rules[ruleId].excludeSelectors</code> auf eine einzelne Regel
						beschränken lässt (siehe{" "}
						<a href="/configuration/engine-options/#rule-scoped-excludeselectors"><code>ENGINE_OPTIONS.md</code></a>) — wenn eine Regel, die
						anschlagen sollte, nur für ein Element immer wieder <code>notApplicable</code>/
						<code>pass</code> liefert, prüfen Sie, ob gerade für diese Regel eine eigene
						Ausschlussliste konfiguriert ist, nicht nur die globale.
					</li>
				</ol>
			</article>

			<article>
				<h2 id="why-criterion-canttell">
					„Alle Prüfungen ergeben <code>pass</code>, warum ist dann jedes WCAG-Kriterium{" "}
					<code>cantTell</code>?“
				</h2>
				<p>
					Seit 1.14 ergibt eine zusammengesetzte WCAG-Regel in <code>rulesResults</code> nur dann{" "}
					<code>pass</code>, wenn die Regeln des Kriteriums alles prüfen, was es verlangt, und noch
					ist kein Kriterium so aufgeführt (<code>COMPLETE_CHECK</code> in{" "}
					<code>src/coverage/complete-applicability.js</code>). Ergeben alle Regeln eines Kriteriums{" "}
					<code>pass</code>, ist seine zusammengesetzte Regel <code>cantTell</code> mit dem{" "}
					<code>reasonCode</code> <code>composite.rollup.cantTell.partialCheck</code>: Die Teile, die
					die Regeln prüfen, sind erfüllt, den Rest prüft eine Person.{" "}
					<a href="/rules/html-lang-attr-present/"><code>html-lang-attr-present</code></a> stellt
					fest, dass <code>{'<html lang="fr">'}</code> eine Sprache nennt, nicht, dass die Seite auf
					Französisch ist. Ebenso ist ein Kriterium, dessen Regeln alle nichts gefunden haben, nur
					dann <code>notApplicable</code>, wenn sie jeden Fall finden, für den es gilt, sonst{" "}
					<code>cantTell</code> mit <code>composite.rollup.cantTell.partialCoverage</code>. Eine Regel
					mit <code>fail</code> lässt ihr Kriterium weiterhin fehlschlagen. Zeigen Sie diese als
					„Prüfungen bestanden, Prüfung durch eine Person nötig“ und „nichts zu prüfen gefunden“,
					nie als erfüllt; siehe{" "}
					<a href="/conformance/wcag-mapping/#when-a-criterion-passes">WCAG-Konformitätszuordnung</a>.
				</p>
			</article>

			<article>
				<h2>„Bedeutet ein Scan ohne Fehlschläge, dass die Seite WCAG-konform ist?“</h2>
				<p>
					Nein — siehe <a href="/conformance/wcag-mapping/"><code>WCAG_CONFORMANCE.md</code></a>.{" "}
					<strong>
						Das <code>pass</code> einer Regel bedeutet, dass die gelaufenen Prüfungen in dem Teil der Seite,
						den sie gescannt haben, ohne Befund blieben.
					</strong>{" "}
					Ein Scan, der auf einen Teil der Seite begrenzt ist, auf einige Regeln beschränkt ist
					oder unter jsdom läuft, prüft weniger, als er könnte. Ein
					nennenswerter Teil der WCAG erfordert menschliches Urteil (zutreffende Alternativtexte,
					verständliche Fehlermeldungen) oder dynamische Tests, die die Architektur dieser Engine
					überhaupt nicht leisten kann (Tastaturfallen, Reflow beim Zoomen) — siehe{" "}
					<a href="/help/known-limitations/"><code>LIMITATIONS.md</code></a> für die explizite,
					bewusst nicht erschöpfende Liste. Was bleibt, prüft eine Person, und die{" "}
					<a href="/conformance/procedures/">Prüfverfahren</a> von core sagen, wie, Kriterium für
					Kriterium.
				</p>
			</article>

			<article>
				<h2>„Sollte ich <code>cantTell</code> als Fehler behandeln?“</h2>
				<p>
					<strong>Behandeln Sie es als „ein Mensch muss draufschauen“ — es ist bewusst weder bestanden noch
					nicht bestanden.</strong> Häufig werden <code>cantTell</code>-Befunde protokolliert, ohne
					die CI daran scheitern zu lassen, denn wenn ein Build an etwas scheitert, das die Engine
					ausdrücklich nicht bestimmen konnte, gewöhnen sich die Beteiligten schnell daran, das
					Gate zu ignorieren. Ein Team, das jeden Befund vor einem Merge geprüft haben will, kann
					stattdessen daran scheitern lassen; so oder so sollten Sie sie von Verstößen getrennt
					halten. Dazwischen kann ein Build nur an den Befunden scheitern, die zu <code>fail</code>{" "}
					tendieren, wo die Hinweise der Seite auf einen Fehlschlag deuten:{" "}
					<code>leanFailAs</code> im <a href="/results-reports/junit-report/#options">JUnit</a>- und
					im <a href="/results-reports/sarif-report/#options">SARIF</a>-Bericht oder{" "}
					<code>leaningFailures(result)</code> (siehe{" "}
					<a href="/results-reports/output-schema/#leans">Ausgabeschema</a>). Jeder{" "}
					<code>cantTell</code>-Befund einer Core-Regel sagt in <code>howToCheck</code>, wie er zu
					beantworten ist. Siehe <a href={`${core}/docs/POLICY.md`}><code>POLICY.md</code></a>,
					wenn Sie dieses Verhalten anpassen möchten (z. B. über einen eigenen Policy-Vertrag),
					und{" "}
					<a href={`${core}/docs/INTEGRATION.md#ci-gating-a-build-on-the-result`}>
						<code>INTEGRATION.md</code>
					</a>{" "}
					für ein konkretes Beispiel für CI-Gating.
				</p>
			</article>

			<article>
				<h2>„Was passiert, wenn eine Locale nur teilweise übersetzt ist?“</h2>
				<p>
					<strong>Fehlende Schlüssel fallen einzeln auf den englischen Text zurück (nie ein leeres oder
					kaputtes Ergebnis): Wo in einer unvollständigen Locale eine Übersetzung fehlt, erscheint
					die englische Meldung, statt dass die Ausgabe ganz fehlschlägt.</strong> Siehe <a href="/configuration/locales/"><code>I18N.md</code></a> für
					den Mechanismus und die aktuelle Abdeckung. Die Gleichheit der Schlüssel wird im
					eigenen Build von core erzwungen, nicht erhofft: Jeder neue oder umbenannte englische
					Schlüssel wird in alle anderen Locale-Dateien übertragen und enthält den englischen
					Text, bis ihn jemand übersetzt — eine Locale kann also bei den Formulierungen
					hinterherhinken, aber nie bei den Schlüsseln.
				</p>
			</article>

			<article>
				<h2>
					„<code>runDomRulesInPage</code> oder <code>runa11yCoreInPage</code> — welche brauche ich?“
				</h2>
				<p>
					<code>runDomRulesInPage</code>, wenn Sie die Funktion direkt im selben Node-Prozess
					aufrufen (jsdom).{" "}
					<code>runa11yCoreInPage</code>, wenn Sie die <em>Funktion selbst</em> an einen anderen
					JS-Realm übergeben — fast immer <code>page.evaluate</code> in Puppeteer/Playwright, das
					die Funktion zu Quelltext serialisiert und im Browser-Tab erneut ausführt (der keinen
					Zugriff auf den Modul-Scope Ihres Node-Prozesses hat). Siehe{" "}
					<a href={`${core}/docs/INTEGRATION.md`}><code>INTEGRATION.md</code></a>{" "}
					für beide Muster vollständig ausgearbeitet.
				</p>
			</article>

			<article>
				<h2 id="baseline-after-upgrade">
					„Nach dem Update meldet meine Baseline bekannte Befunde als neu und ihre Einträge als
					veraltet“
				</h2>
				<p>
					Die Identität eines Befunds enthält seinen Reason-Code, und 1.14 hat siebzehn Regeln, die
					keinen hatten, Codes gegeben und einige Codes nach Ursache geteilt. Eine von 1.13
					geschriebene Baseline passt unter 1.14.x über <code>src/baseline-moves.json</code> weiter
					auf diese Befunde, nicht aber unter 1.15, das diese Verschiebungen entfernt hat: Dort ist
					ein Eintrag unter einem alten Code veraltet, und sein Befund ist neu. Schreiben Sie die
					Codes der Datei unter 1.14.x mit <code>migrateBaselineEntries</code> aus{" "}
					<code>@surea11y/core/baseline</code> um und machen Sie dann das Update, oder erzeugen Sie
					sie unter 1.15 neu und prüfen Sie den Diff. 1.15, 1.16 und 1.17 haben keinen Code
					verschoben, eine von 1.14 geschriebene Baseline passt also bis 1.17 weiter. 1.18 teilt
					zwei Codes nach Ursache (<code>MARQUEE_STOPS_ONLY_ON_HOVER</code> von{" "}
					<code>deprecated-elements-not-used</code>, <code>placeholderTitle</code> von{" "}
					<code>page-title-patterns</code>): Eine von 1.17 geschriebene Baseline passt unter 1.18.x
					weiter auf diese Befunde, und 1.19 entfernt die Verschiebungen, schreiben Sie sie also
					unter 1.18 um oder erzeugen Sie sie neu, bevor Sie weitergehen. Ein Befund, dessen
					Ergebnis sich mit dem Update geändert hat, ist trotzdem neu oder fällt weg, und das
					Changelog sagt, warum. Siehe{" "}
					<a href="/conformance/baseline/#upgrading">Baseline / Allowlist</a>.
				</p>
			</article>

			<article>
				<h2 id="stylesheets-not-readable">
					„<code>css-orientation-lock</code> fragt mit <code>STYLESHEETS_NOT_READABLE</code>“
				</h2>
				<p>
					Das Skript einer Seite kann ein Stylesheet nicht lesen, das ein anderer Ursprung
					ausliefert (ein CDN, ein Schriftendienst), also können die Regeln, die CSS lesen, nicht
					wissen, was es enthält. Geben Sie dem Scan seinen Text in{" "}
					<code>engineOptions.styleSheetTexts</code>: <code>preloadStyleSheets()</code> oder{" "}
					<code>runa11yCoreInPageAsync</code> im Browser-Bundle lädt die, die der Server freigibt,
					und ein Werkzeug, das den Browser steuert, kann die übrigen von außerhalb der Seite laden.
					Siehe „Style sheets from another origin“ in{" "}
					<a href={`${core}/docs/INTEGRATION.md#style-sheets-from-another-origin`}>
						<code>INTEGRATION.md</code>
					</a>
					, der Integrationsanleitung auf GitHub.
				</p>
			</article>

			<article>
				<h2 id="results-changed-1-17">„Meine Ergebnisse haben sich nach dem Update auf core 1.17 geändert“</h2>
				<p>
					1.17 fügt vier Regeln hinzu, ordnet einige Regeln weiteren Kriterien zu und lässt die
					Meldungen die Ursache eines Befunds nennen. Ergebnisse und Reason-Codes der bestehenden
					Regeln bleiben ansonsten unverändert. Die Änderungen, die sich am ehesten in einer Pipeline
					zeigen:
				</p>
				<ul>
					<li>
						<strong>Ein Scan nach WCAG 2.2 AA im Browser fragt nach 2.4.11.</strong>{" "}
						<a href="/rules/focus-not-obscured-minimum/">
							<code>focus-not-obscured-minimum</code>
						</a>{" "}
						fragt (<code>cantTell</code>) nach einer fixierten oder sticky positionierten Box, etwa
						einer Kopf- oder Fußzeile oder einem Banner, hinter der Elemente in der Tab-Reihenfolge
						den Fokus verborgen erhalten können, und{" "}
						<a href="/rules/focus-not-obscured-enhanced/">
							<code>focus-not-obscured-enhanced</code>
						</a>{" "}
						tut dasselbe für 2.4.12 (AAA). Unter jsdom sind beide <code>notApplicable</code>. Ein
						solcher Scan dauert in Chromium etwa 4 % länger (siehe{" "}
						<a href="/help/known-limitations/">Bekannte Einschränkungen</a> dazu, was sie nicht
						berücksichtigen).
					</li>
					<li>
						<strong>Ein Scan, der AAA-Regeln ausführt, lässt Ziele unter 44 px fehlschlagen.</strong>{" "}
						<a href="/rules/target-size-enhanced/">
							<code>target-size-enhanced</code>
						</a>{" "}
						(2.5.5) läuft bei einem vollständigen Scan, also einem ohne WCAG-Ziel, und bei einem
						AAA-Ziel. Eine Pipeline, die bei jedem <code>fail</code> eines vollständigen Scans
						fehlschlägt, kann neue Fehlschläge sehen: Scannen Sie mit einem Ziel, etwa dem Profil{" "}
						<code>wcag22-aa</code>, um nur nach A und AA zu beurteilen (siehe{" "}
						<a href="/configuration/engine-options/">Engine-Optionen</a>). Mit Best Practices fragt{" "}
						<a href="/rules/page-zones-landmark/">
							<code>page-zones-landmark</code>
						</a>{" "}
						nach einem Kopfbereich, einer Navigation, einer Suche oder einem Fußbereich, der nicht
						seine Landmark ist.
					</li>
					<li>
						<strong>Einige Regeln zählen für weitere Kriterien.</strong>{" "}
						<code>css-focus-indicator-suppressed</code> ist auch 1.4.11 und 2.4.13 zugeordnet,
						seine Befunde erscheinen also jetzt im Ergebnis von 1.4.11;{" "}
						<code>focus-not-removed-by-script</code> ist 2.4.13 zugeordnet, und vier Regeln, die
						2.1.1 zugeordnet sind, sind auch 2.1.3 zugeordnet.
					</li>
					<li>
						<strong>Meldungen nennen die eigentliche Ursache</strong>, die die Regeln finden: warum
						ein Element keinen Namen hat (<code>data.details.nameCause</code>), einen
						wahrscheinlichen Tippfehler in einer Rolle, einem Attribut oder einem{" "}
						<code>autocomplete</code>-Wert, was ein Element ausblendet, den Kontrast bei einem{" "}
						<code>fail</code> von <code>link-in-text-block</code>, wie weit ein Ziel davon entfernt
						ist, <code>target-size-minimum</code> zu bestehen. Ein Test, der Meldungstexte
						vergleicht, oder der Hinweis-Schlüssel von <code>target-size-minimum</code> (jetzt{" "}
						<code>_centerDistance</code> oder <code>_regionDistance</code>) muss angepasst werden.
					</li>
					<li>
						<strong>Einige Befunde ändern sich.</strong> <code>css-hidden-focus</code> tendiert zu
						fail, wenn das Element außer Sicht ist und nichts bekannt ist, was es in den sichtbaren
						Bereich bringt; <code>aria-hidden-focus</code> ergibt <code>fail</code> für ein
						fokussierbares Element, das innerhalb einer verborgenen <code>aria-hidden</code>-Wurzel
						wieder auf <code>visibility: visible</code> gesetzt ist;{" "}
						<code>aria-conditional-attr</code> lässt einen <code>aria-invalid</code>-Wert außerhalb
						seiner Tokens bestehen; <code>link-in-text-block</code> zählt nur Text in der eigenen
						Zeile des Links.
					</li>
					<li>
						<strong>Für 1.16 gebaute Packs werden möglicherweise übersprungen.</strong> Ein Pack,
						das experimentelle APIs von core nutzt, akzeptiert keine spätere Minor-Version; ein Scan
						mit 1.17 überspringt es daher, bis es ein Release für 1.17 hat: Das{" "}
						<a href="/configuration/packs/#en-301-549-pack">EN-301-549-Pack</a> braucht 1.4.0. Und
						1.17 hat vier Felder der Gesetze einer Norm entfernt; ein Pack, das sie noch enthält,
						wird deshalb abgelehnt (siehe <a href="/configuration/packs/#laws">Packs</a>).
					</li>
				</ul>
				<p>
					Neu, und ohne Änderung, solange Sie es nicht nutzen: ein Pack, das auf einem anderen Pack
					aufbaut (<code>uses</code>, <code>surea11y-pack new --kind derived</code>), experimentell
					bis 1.19.0 (<a href="/configuration/packs/#a-pack-built-on-another-pack">Packs</a>). Das
					Browser-Bundle wächst von 1.565 auf 1.829 KB, vor allem durch die neuen Meldungen. Die
					vollständige Liste steht im{" "}
					<a href={`${core}/CHANGELOG.md`}>
						<code>CHANGELOG.md</code>
					</a>{" "}
					von core.
				</p>
			</article>

			<article>
				<h2 id="results-changed-1-15">„Meine Ergebnisse haben sich nach dem Update auf core 1.15 geändert“</h2>
				<p>
					1.15 lässt ein WCAG-Kriterium nur dort fehlschlagen, wo WCAG es fehlschlagen lässt, und
					liest Frames so, wie der Browser sie zeigt. Die Änderungen, die sich am ehesten in einer
					Pipeline zeigen:
				</p>
				<ul>
					<li>
						<strong>Weniger Fehlschläge bei ARIA- und HTML-Struktur.</strong> Acht ARIA-Regeln und
						die HTML-Strukturregeln lassen ein Kriterium nicht mehr fehlschlagen, wo nur WAI-ARIA
						oder das HTML-Inhaltsmodell verletzt ist: Diese Befunde sind <code>cantTell</code>, mit
						der Unsicherheit <code>spec-only</code> und Schritten zur Prüfung. Betroffen sind{" "}
						<a href="/rules/aria-role-name-present/"><code>aria-role-name-present</code></a> (grid,
						tree, radiogroup, meter, progressbar),{" "}
						<a href="/rules/dialog-name-present/"><code>dialog-name-present</code></a>,{" "}
						<a href="/rules/tooltip-name-present/"><code>tooltip-name-present</code></a>,{" "}
						<a href="/rules/aria-allowed-attr/"><code>aria-allowed-attr</code></a>,{" "}
						<a href="/rules/aria-valid-attr-value/"><code>aria-valid-attr-value</code></a> (außer
						beim Zustand, Wert oder Fokus eines Bedienelements),{" "}
						<a href="/rules/aria-prohibited-attr/"><code>aria-prohibited-attr</code></a>,{" "}
						<a href="/rules/aria-roles-valid/"><code>aria-roles-valid</code></a> (außer an einem
						fokussierbaren Element), <a href="/rules/aria-owns-valid/"><code>aria-owns-valid</code></a>{" "}
						(ein Vorfahre; es ist jetzt nur noch 1.3.1 zugeordnet),{" "}
						<a href="/rules/list-children-valid/"><code>list-children-valid</code></a> und{" "}
						<a href="/rules/listitem-parent-valid/"><code>listitem-parent-valid</code></a> (außer
						wo die Seite das fehlerhafte Element zeichnet),{" "}
						<a href="/rules/definition-list-children-valid/"><code>definition-list-children-valid</code></a>,{" "}
						<a href="/rules/dlitem-parent-valid/"><code>dlitem-parent-valid</code></a> und{" "}
						<a href="/rules/nested-interactive-controls-absent/"><code>nested-interactive-controls-absent</code></a>{" "}
						(außer innerhalb eines Bedienelements mit präsentationalen Kindern). Jeder Befund behält
						seinen Reason-Code, Baselines passen also weiterhin, aber ein Gate oder eine
						Zusammenfassung, an der nur diese scheiterten, besteht jetzt oder ist{" "}
						<code>cantTell</code>. Um dieselben Befunde nach WAI-ARIA zu beurteilen, wo sie
						scheitern, fügen Sie das <a href="/configuration/packs/#wai-aria-pack">WAI-ARIA-Pack</a>{" "}
						hinzu.
					</li>
					<li>
						<strong>Ein Dokument in einem Frame ist keine eigene Seite.</strong> In einem Frame sind{" "}
						<code>page-title-present</code>, <code>html-lang-attr-present</code> sowie die Regeln zu
						Viewport, Umgehung von Blöcken und Landmarks <code>notApplicable</code> (siehe{" "}
						<a href="#framed-page-rules">den Eintrag weiter oben</a>). Ein Frame unter{" "}
						<code>aria-hidden</code> oder <code>inert</code> wird als solcher gelesen, und einer
						hinter einem offenen modalen Dialog wird weggelassen.
					</li>
					<li>
						<strong>Rollen folgen WAI-ARIA genauer.</strong> <code>role="text"</code> nennt keine
						gültige Rolle; ein Bild mit einer präsentationalen Rolle und einem globalen
						ARIA-Attribut behält seine Rolle und lässt{" "}
						<a href="/rules/img-alt-present/"><code>img-alt-present</code></a> ohne{" "}
						<code>alt</code> fehlschlagen; die vier globalen Attribute, die WAI-ARIA 1.2 abkündigt,
						geben einem präsentationalen Element seine Rolle nicht mehr zurück.
					</li>
					<li>
						<strong>Eine übersprungene Überschriftenebene ist ein Best-Practice-Problem</strong>,
						kein Fehlschlag von 1.3.1, in den überarbeiteten{" "}
						<a href="/conformance/procedures/">Prüfverfahren</a>, die auch die Schritte „So prüfen
						Sie es“ von sechs neuen Fragen liefern.
					</li>
					<li>
						<strong>Eine Baseline aus 1.13 muss zuerst aktualisiert werden.</strong> 1.15 hat keinen
						Reason-Code verschoben und die Verschiebungen von 1.13 zu 1.14 entfernt (siehe{" "}
						<a href="#baseline-after-upgrade">den Eintrag weiter oben</a>).
					</li>
				</ul>
				<p>
					Neu, und ohne Änderung, solange Sie es nicht nutzen: Scans mehrerer Profile zugleich (
					<a href="/configuration/engine-options/#several-profiles">Engine-Optionen</a>), die Profile{" "}
					<code>wcag22-a</code> und <code>wcag22-aaa</code>, Prüfverfahren für die Bewertung von
					Hand und „Was ein Mensch noch prüfen muss“ im HTML-Bericht. Die vollständige Liste steht im{" "}
					<a href={`${core}/CHANGELOG.md`}>
						<code>CHANGELOG.md</code>
					</a>{" "}
					von core.
				</p>
			</article>
		</>
	);
}
