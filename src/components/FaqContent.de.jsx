import React from "react";
import { CodeBlock } from "./design-system/core/CodeBlock.jsx";

const core = "https://github.com/SureA11y/core/blob/main";

export function FaqContent() {
	return (
		<>
			<article>
				<h2 id="results-changed-1-19">„Meine Ergebnisse haben sich nach dem Update auf core 1.19 geändert“</h2>
				<p>
					1.19.0 ändert kein Ergebnis. Es macht Scans über die Bindings schneller und bietet eine
					Schwelle, die nur bei Fehlschlägen scheitert. 1.19.1 und 1.19.2 korrigieren, wie einige Regeln eine
					Seite lesen. Was Ihnen auffallen kann:
				</p>
				<dl>
					<dt>Keine Schlüssel mit dem Wert <code>undefined</code></dt>
					<dd>
						Ergebnisse enthielten einige Schlüssel ohne Wert: <code>summaryKey</code> und{" "}
						<code>i18nKey</code> einer Prüfung bei drei Regeln sowie bei manchen Befunden{" "}
						<code>data.details.backgroundFillType</code> oder <code>data.details.attr</code>. Diese
						Schlüssel fehlen jetzt, sodass jeder Treiber dasselbe Ergebnis liefert.
					</dd>
					<dd>
						Die JSON-Ausgabe in Node ist unverändert. Selenium und WebdriverIO lieferten diese Werte
						als <code>null</code>, ein Test auf <code>=== null</code> trifft daher nicht mehr zu.
						Ein Test, der einen Snapshot eines Scan-Ergebnisses vergleicht, sieht diese Schlüssel
						wegfallen.
					</dd>
					<dt>Schnellere Scans mit den Bindings ab 1.8.0</dt>
					<dd>
						Die Bindings senden die Engine von core einmal pro Dokument an eine Seite, und mit 1.19
						deren kleineren Build für Treiber. Spätere Scans eines Dokuments senden nur ihre
						Argumente. Die Engine bleibt in einer nicht aufzählbaren globalen Variable in der Seite,{" "}
						<code>__surea11yEngine</code>. Auch die Scans der CLI mit <code>--browser</code> sind ab
						1.7.1 schneller.
					</dd>
					<dd>
						Die Bindings ab 1.8.1 prüfen die Stylesheets, die die Seite nicht lesen kann, im Aufruf
						des Scans selbst, ein Roundtrip weniger pro Scan und Frame. Die CLI startet ab 1.7.2
						schneller. Core 1.19.1 misst in einem eingegrenzten Scan weniger für Zielgröße und
						Textabstände, mit denselben Ergebnissen.
					</dd>
					<dt>Eine Schwelle nur für Fehlschläge</dt>
					<dd>
						<code>.failGate()</code> der Bindings und <code>{"{ failGate: true }"}</code> von
						test-matchers (1.8.0) lassen die Regeln weg, die nie <code>fail</code> ergeben können,
						bei denselben Fehlschlägen. Siehe{" "}
						<a href="/getting-started/standalone/#only-the-fails">Nur die Fehlschläge</a> unter
						Standalone.
					</dd>
					<dt>Core als Peer-Dependency ab den Bindings 2.0.0</dt>
					<dd>
						Die Bindings und test-matchers 2.0.0 nehmen <code>@surea11y/core</code> als
						Peer-Dependency, <code>^1.18.0</code>: Sie scannen mit dem core, den Ihr Projekt
						installiert. Eine <code>package.json</code>, die core aufführt, wie jede Installationszeile
						hier, braucht keine Änderung. npm und pnpm installieren eine fehlende Peer-Dependency; Yarn
						warnt nur, führen Sie core dort also selbst auf.
					</dd>
					<dt>Baselines aus 1.17</dt>
					<dd>
						1.19 entfernt die beiden Reason-Code-Verschiebungen von 1.18. Siehe{" "}
						<a href="#baseline-after-upgrade">
							„Nach dem Update meldet meine Baseline bekannte Befunde als neu“
						</a>
						.
					</dd>
					<dt>Packs auf Packs</dt>
					<dd>
						<code>uses</code> eines Packs ist stabil, ein abgeleitetes Pack kann also einen
						Bereich mit <code>^</code> angeben. Eines, das <code>~1.17.0</code> oder{" "}
						<code>~1.18.0</code> angegeben hat, wird übersprungen, bis es den Bereich erweitert.
						Siehe <a href="/configuration/packs/#experimental">Experimentelle APIs</a> unter Packs.
					</dd>

					<dt>1.19.1 beurteilt Text mit line-clamp als Ganzes</dt>
					<dd>
						<a href="/rules/text-spacing-content-loss/">
							<code>text-spacing-content-loss</code>
						</a>{" "}
						gibt einer gekürzten Box kein anderes Ergebnis mehr, wenn ihr Text auf viele Knoten
						verteilt ist, wie bei hervorgehobenem Code. Ein Clamp, der seinen Text schon kürzte, ist
						ein Auszug und ergibt <code>pass</code>, außer seine eigene Höhenbegrenzung zeigt mit dem
						Abstand weniger Zeilen; dann wird nachgefragt. Einer, der seinen ganzen Text zeigte,
						ergibt <code>fail</code>, wenn der Abstand etwas davon abschneidet.
					</dd>
					<dd>
						Die Regel misst höchstens 3.000 Texte. Bei einer Seite mit mehr wird nachgefragt (
						<code>TEXT_LIMIT_REACHED</code>), statt dass sie als bestanden gilt, und ein eingegrenzter
						Scan misst zuerst seinen eigenen Text.
					</dd>

					<dt>1.19.1 lässt Icon-Glyphen und verborgene Platzhalter weg</dt>
					<dd>
						Ein Wort, das eine Icon-Schrift als eine einzige Glyphe zeichnet, etwa{" "}
						<code>lightbulb</code>, messen die Kontrastregeln nicht mehr, und{" "}
						<a href="/rules/label-in-name/">
							<code>label-in-name</code>
						</a>{" "}
						hält es nicht mehr für Wörter der Beschriftung. Das gilt auch für die eigene Icon-Schrift
						eines Designsystems. Wo die Schrift nicht geladen wurde, ist das Wort zu sehen und wird
						gemessen.
					</dd>
					<dd>
						Ein Platzhalter, den sein <code>::placeholder</code>-Stil verbirgt, wird nicht mehr mit 1:1
						gemeldet. Ein sichtbarer Platzhalter in einem Feld, dessen eigener Text transparent ist,
						wird gemessen.
					</dd>

					<dt>
						1.19.1 folgt <code>aria-owns</code> wie Browser
					</dt>
					<dd>
						Ein Element, das das <code>aria-owns</code> eines anderen nennt, gehört samt seinem Inhalt
						zu diesem Besitzer.{" "}
						<a href="/rules/aria-prohibited-children/">
							<code>aria-prohibited-children</code>
						</a>{" "}
						meldet kein Suchfeld mehr, das ein Overlay aus einer Listbox herausnimmt.{" "}
						<a href="/rules/aria-required-parent/">
							<code>aria-required-parent</code>
						</a>{" "}
						und{" "}
						<a href="/rules/aria-required-children/">
							<code>aria-required-children</code>
						</a>{" "}
						finden einen Eintrag, der aus seiner Liste verschoben wurde.
					</dd>

					<dt>1.19.2 misst Text, der aus dem sichtbaren Bereich gescrollt ist</dt>
					<dd>
						Die Kontrastregeln messen Text, den ein Scroll-Container außerhalb des sichtbaren Bereichs
						hält, bei jeder Scrollposition. Das gilt auch für eine App-Shell:{" "}
						<code>overflow: hidden</code> an <code>&lt;html&gt;</code> oder <code>&lt;body&gt;</code>{" "}
						oder eine <code>100vh</code>-Shell um ein scrollendes <code>&lt;main&gt;</code>. Dieser
						Text blieb ohne Befund außen vor, daher kann ein Scan neue Kontrast-Fehlschläge zeigen.
					</dd>
					<dd>
						<a href="/rules/text-spacing-content-loss/">
							<code>text-spacing-content-loss</code>
						</a>{" "}
						findet Text, den die Abstände überlappen lassen, überall in seinem Scroll-Container, nicht
						nur im sichtbaren Teil. Text, den eine Box ohne Scroll-Container abschneidet, der ihn
						zurückholt, bleibt weiterhin außen vor.
					</dd>

					<dt>1.19.2 lässt mehr Beschriftungen deaktivierter Steuerelemente aus</dt>
					<dd>
						Die Kontrastregeln lassen Text aus, mit dem <code>aria-labelledby</code> nur deaktivierte
						Steuerelemente benennt, und die Beschriftung einer Gruppe, deren Steuerelemente alle
						deaktiviert sind, etwa ein <code>&lt;fieldset&gt;</code> mit deaktivierten Feldern. Eine
						Beschriftung, die sich mit einem aktiven Steuerelement geteilt wird, wird gemessen, ebenso
						der Titel eines Dialogs, eines Formulars oder einer Region. Siehe{" "}
						<a href="/rules/contrast-minimum/">
							<code>contrast-minimum</code>
						</a>
						.
					</dd>
				</dl>
				<p>
					Die vollständige Liste steht im{" "}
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
					Ein nacktes Array oder ein String in <code>runOnly</code> muss nur Regel-IDs oder nur Tags
					nennen, und jeder Wert muss existieren. Seit 1.10.0 wird es als das eine oder das andere
					gelesen (siehe <a href="/configuration/engine-options/">Engine-Optionen</a>). In zwei Fällen
					wirft es einen Fehler:
				</p>
				<dl>
					<dt>Ein Wert, der weder eine Regel noch einen Tag benennt</dt>
					<dd>
						Meist ein Tippfehler: <code>runOnly: ['img-alt-presnt']</code>. Prüfen Sie die ID gegen{" "}
						<code>getChecksCatalog()</code>. An der Groß- und Kleinschreibung liegt es nicht:
						Regel-IDs und Tags werden unabhängig davon erkannt, <code>IMG-ALT-PRESENT</code> wählt
						also <code>img-alt-present</code> aus.
					</dd>
					<dt>Regel-IDs und Tags in einem Array</dt>
					<dd>
						Zum Beispiel <code>runOnly: ['img-alt-present', 'wcag2a']</code>. Verwenden Sie die
						Objektform, um sie zu kombinieren:
					</dd>
				</dl>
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
					Auch die Objektform wirft einen Fehler, mit <code>code: 'INVALID_RUN_ONLY'</code>, wenn
					kein Wert in der Liste eine Regel oder einen Tag benennt. Das gilt für{" "}
					<code>{"{ includeRuleIds }"}</code>, <code>{"{ tags }"}</code>,{" "}
					<code>{"{ type: 'tag', values }"}</code>, <code>engineOptions.rules.include</code> und{" "}
					<code>.tags.include</code>. Die Meldung lautet etwa{" "}
					<code>runOnly.tags: no tag named "wcag2.2aa".</code>
				</p>
				<p>
					Früher liefen dann gar keine Regeln, was sich wie ein Scan ohne Befunde liest. Ein
					einzelner unbekannter Wert neben bekannten, oder in einer Ausschlussliste, erzeugt nur ein{" "}
					<code>console.warn</code>.
				</p>
			</article>

			<article>
				<h2 id="tags-and-rules-run-nothing">
					„Ich habe Tags und Regel-IDs ausgewählt, und der Scan hat keine Regel ausgeführt, sieht aber
					ohne Befunde aus“
				</h2>
				<p>
					Ihre Tags und Regel-IDs haben keine gemeinsame Regel. Unter dem Standard{" "}
					<code>includeMode: 'and'</code> führt eine Auswahl mit beidem nur die Regeln aus, die zu
					beidem passen.
				</p>
				<p>
					<code>.withTags('wcag2a').withRules('region')</code> führt nichts aus, da{" "}
					<code>region</code> eine Best Practice ohne den Tag <code>wcag2a</code> ist. Ein Scan ohne
					Regeln hat keine Verstöße. Die Engine warnt in der Konsole der Seite, die ein Testlauf
					nicht zeigt. Sie wirft <code>INVALID_RUN_ONLY</code> nur unter <code>strictOptions</code>.
				</p>
				<p>Um die Regeln auszuführen, die zu einem von beiden passen, fordern Sie es an:</p>
				<ul>
					<li>
						<code>.includeMode('or')</code> in den Bindings;
					</li>
					<li>
						<code>includeMode: 'or'</code> in <code>runOnly</code> (wie im Eintrag oben);
					</li>
					<li>
						<code>--include-mode or</code> in der <a href="/getting-started/cli/">CLI</a>. Ab Version
						1.3.0 beendet sich die CLI mit <code>2</code> und diesem Hinweis, wenn die beiden keine
						gemeinsame Regel haben.
					</li>
				</ul>
				<p>
					Um eine Auswahl, die nichts trifft, vor dem Lauf zu erkennen, prüfen Sie{" "}
					<code>plannedChecks()</code> des Builders: die Regeln, die der Scan ausführen wird,
					ermittelt ohne Seite (in Cypress ein Chainable).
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
					Dieser Tag trägt keine Regel, seine Kriterien brauchen also eine manuelle Prüfung. Der Rest
					Ihrer Liste läuft trotzdem.
				</p>
				<p>
					Die neun WCAG-Tags für Version und Stufe, <code>wcag2a</code> bis <code>wcag22aaa</code>,
					sind immer bekannt. Drei tragen keine Regel, weil ihre Kriterien keine automatische Prüfung
					haben: <code>wcag21aaa</code>, <code>wcag22a</code> und <code>wcag22aaa</code>. Wird einer
					davon neben anderen Tags genannt, protokolliert <code>console.info</code> diese Zeile.
				</p>
				<p>Um die Zeile wegzulassen:</p>
				<ul>
					<li>
						übergeben Sie <code>engineOptions.logUntestedWcag: false</code>;
					</li>
					<li>
						oder wählen Sie stattdessen nach Ziel aus, was keinen Tag nennt:{" "}
						<code>{"runOnly: { wcag: { version: '2.2', level: 'AA' } }"}</code>. Siehe{" "}
						<a href="/configuration/engine-options/#selecting-by-wcag-target-runonlywcag">
							Auswahl nach WCAG-Ziel
						</a>
						.
					</li>
				</ul>
				<p>
					Eine Liste nur aus solchen Tags würde nichts ausführen, daher wirft sie{" "}
					<code>INVALID_RUN_ONLY</code> mit derselben Erklärung.
				</p>
			</article>

			<article>
				<h2 id="invalid-wcag-target">
					„<code>runOnly.wcag.version must be …</code>“ oder „
					<code>runOnly.bestPractices must be true or false …</code>“
				</h2>
				<p>
					Ein Feld des WCAG-Ziels hat einen Wert, den es nicht annimmt. Der Scan wirft{" "}
					<code>INVALID_RUN_ONLY</code> mit dem Feld und dem Wert, statt eine Auswahl auszuführen,
					die Sie nicht gemeint haben. Die erlaubten Werte:
				</p>
				<dl>
					<dt>
						<code>runOnly.wcag.version</code>
					</dt>
					<dd>
						<code>'2.0'</code>, <code>'2.1'</code> oder <code>'2.2'</code>, als String.{" "}
						<code>2.2</code> als Zahl wird abgelehnt.
					</dd>
					<dt>
						<code>runOnly.wcag.level</code>
					</dt>
					<dd>
						<code>'A'</code>, <code>'AA'</code> oder <code>'AAA'</code>.
					</dd>
					<dt>
						<code>runOnly.bestPractices</code>
					</dt>
					<dd>
						<code>true</code> oder <code>false</code>.
					</dd>
				</dl>
			</article>

			<article>
				<h2 id="invalid-engine-options">
					„<code>engineOptions: unknown option "lcoale" (did you mean "locale"?)</code>“, oder ein
					Scan hat <code>INVALID_ENGINE_OPTIONS</code> geworfen
				</h2>
				<p>
					Ein Optionsschlüssel ist falsch geschrieben. Korrigieren Sie die Schreibweise: Der Scan
					läuft, als wäre der Schlüssel nicht da.
				</p>
				<p>
					Zu einem Schlüssel, der ein oder zwei Buchstaben von einem bekannten entfernt ist,
					unabhängig von Groß- und Kleinschreibung, gibt es eine Warnung, und er wird ignoriert.
					Andere unbekannte Schlüssel bleiben stumm, da eine eigene Regel eigene Einstellungen aus{" "}
					<code>ctx.engineOptions</code> lesen kann.
				</p>
				<p>
					Mit <code>engineOptions.strictOptions: true</code> wirft der Scan stattdessen einen Fehler
					mit <code>code: 'INVALID_ENGINE_OPTIONS'</code>. Er wirft bei jedem Schlüssel, den die
					Engine nicht liest, verschachtelte eingeschlossen, und bei einem Wert vom falschen Typ oder
					außerhalb seiner Menge. Jeder wird mit dem nächsten bekannten Schlüssel genannt, und{" "}
					<code>problems</code> des Fehlers listet sie auf. Siehe{" "}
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
					Die Regel ist keinem Kriterium zugeordnet. Eine eigene Regel zählt nur für die
					WCAG-Zusammenfassung (<code>rulesResults</code>) jedes Kriteriums, dem sie zugeordnet ist.
				</p>
				<p>
					Geben Sie ihr <code>meta.wcagSc: ['1.1.1']</code> oder einen WCAG-Eintrag in{" "}
					<code>meta.normativeMappings</code>. Ohne beides steht sie in keiner Zusammenfassung. Eine
					eigene Regel, die nicht gelaufen ist (aufgeführt in <code>skippedCustomRules</code>), zählt
					ebenfalls nicht.
				</p>
				<p>
					Eine Überschreibung einer eingebauten Regel zählt nur dort, wo ihre eigene Zuordnung es
					sagt. Eine, die keine angibt, verlässt die Zusammenfassungen, für die ihre eingebaute Regel
					gezählt hat. Eine Warnung nennt sie:{" "}
					<code>customRules: "…" overrides a built-in rule but maps to none of the criteria of …</code>
					. Geben Sie ihr die Kriterien der eingebauten Regel, damit sie dort bleibt.
				</p>
			</article>

			<article>
				<h2 id="contextselector-matched-nothing">
					„Mein eingegrenzter Scan meldet alles als <code>notApplicable</code>“ oder „
					<code>contextSelector</code> hat einen Fehler geworfen:{" "}
					<span lang="en">… is not a valid CSS selector</span>“
				</h2>
				<p>
					Ihr <code>contextSelector</code> hat auf kein Element gepasst oder ist ungültig. Seit 1.10.0
					scannt einer, der auf kein Element passt, nichts, und einer, den der Browser nicht parsen
					kann, wirft einen Fehler (siehe <a href="/configuration/engine-options/">Engine-Optionen</a>).
				</p>
				<dl>
					<dt>
						Alles ist <code>notApplicable</code>
					</dt>
					<dd>
						Sehen Sie sich <code>result.contextMatch</code> an. <code>elementCount: 0</code> bedeutet,
						dass der Selektor auf nichts gepasst hat, also nichts gescannt wurde: Das ist kein
						Ergebnis ohne Befunde. <code>unmatchedSelectors</code> nennt den Selektor.
					</dd>
					<dd>
						Prüfen Sie ihn auf Tippfehler. Prüfen Sie auch, ob das Element beim Scan schon auf der
						Seite ist, bei Inhalt, den ein Skript erst nach dem Laden rendert.
					</dd>
					<dt>
						Der Scan hat mit <code>code: 'INVALID_CONTEXT_SELECTOR'</code> einen Fehler geworfen
					</dt>
					<dd>
						Der Selektor in der Meldung und in der Eigenschaft <code>selector</code> des Fehlers ist
						kein gültiges CSS. Zum Beispiel <code>'#main['</code> oder ein{" "}
						<code>&gt;&gt;&gt;</code>-Kombinator.
					</dd>
					<dd>
						Oder der Bereich ist gar kein Selektor, etwa ein Element oder ein Objekt{" "}
						<code>{"{ include, exclude }"}</code>. Die Meldung sagt, was übergeben wurde. Übergeben
						Sie einen Selektor, der auf das Element passt, und setzen Sie Ausschlüsse in{" "}
						<code>engineOptions.excludeSelectors</code>.
					</dd>
				</dl>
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
					Engine verlässt. Ein Scan der Seite könnte ein Ergebnis liefern, das sich gut liest und
					falsch ist, daher hält die Engine an.
				</p>
				<p>
					Zu den Built-ins gehören <code>Array.prototype.filter</code>, <code>Map</code>,{" "}
					<code>JSON.stringify</code> und weitere, oder ein Getter auf <code>Object.prototype</code>.
					Die Meldung des Fehlers und seine Liste <code>broken</code> nennen jedes davon. Die Liste
					ist leer, wenn ein Built-in so stark beschädigt ist, dass die Prüfung selbst einen Fehler
					geworfen hat.
				</p>
				<p>
					Scannen Sie die Seite, bevor ihre Skripte sie verändern: Fügen Sie das Bundle früher ein,
					oder scannen Sie einen Build ohne das Skript, das es tut. Siehe{" "}
					<a href="/help/known-limitations/">Bekannte Einschränkungen</a>.
				</p>
				<h3>Einfache Werte auf Object.prototype</h3>
				<p>
					Ein einfacher Wert, den ein Skript auf <code>Object.prototype</code> gesetzt hat (
					<code>Object.prototype.type = 'x'</code>, schreibgeschützt oder nicht), hält den Scan ab
					core 1.18 nicht auf. Die Engine definiert die Schlüssel, die sie auf ihren eigenen Objekten
					setzt, statt sie zuzuweisen. Sie liest ihre Optionen, die Ergebnisse der Regeln und die
					Datensätze, von denen Ergebnisse abhängen, als eigene Schlüssel, sodass ein solcher Wert
					sie nicht verändert.
				</p>
				<p>
					Noch nicht jeder interne Datensatz wird so gelesen, daher kann ein Wert mit einem solchen
					Namen ein Ergebnis noch verändern. Die Namen, von denen das bekannt ist, werden in jsdom und
					in Chromium getestet.
				</p>
				<p>
					Ein Wert auf einer Eigenschaft, die die DOM-Objekte der Seite erben (<code>disabled</code>,{" "}
					<code>getAttribute</code>), verändert diese Objekte, und die Engine liest sie so, wie die
					Seite sie hinterlassen hat. Der Scan verändert <code>Object.prototype</code> auch nie,
					sodass der eigene Code der Seite, der währenddessen läuft, es so sieht, wie die Seite es
					hinterlassen hat.
				</p>
				<p>
					Ein dort gesetzter Getter, der einen Fehler wirft oder einen Wert liefert, hält den Scan
					weiterhin auf, wie oben beschrieben.
				</p>
				<h3>
					Wenn <code>broken</code> nur <code>Array.from</code> ist
				</h3>
				<p>
					Die Seite hat es ersetzt (Prototype und MooTools tun das), und eine Regel eines Packs oder
					eine eigene Regel im Scan verwendet es. Die eigenen Regeln von core tun das seit 1.16 nicht.
				</p>
				<p>
					Schreiben Sie diese Regel mit Spread (<code>[...x]</code>, <code>[...x].map(f)</code>),
					oder lassen Sie sie aus der Auswahl weg. Das{" "}
					<a href="/configuration/packs/#wai-aria-pack">WAI-ARIA-Pack</a> verwendete{" "}
					<code>Array.from</code> bis zu seinem Release 1.0.2: Aktualisieren Sie es.
				</p>
			</article>

			<article>
				<h2 id="scan-never-returns">„Mein Scan kehrt nie zurück“</h2>
				<p>
					Etwas in der Seite blockiert den Scan: ein Getter oder ein Skript, das nie zurückkehrt,
					oder eine Schleife in einer Regel eines Packs oder einer eigenen Regel. Nichts innerhalb der
					Seite kann einen Scan anhalten, sobald er begonnen hat.
				</p>
				<p>
					Setzen Sie das Zeitlimit dort, wo Sie den Scan starten, und geben Sie den Tab auf, wenn es
					überschritten ist.{" "}
					<a href="/getting-started/standalone/#a-time-limit-on-a-scan">Standalone</a> zeigt, wie das
					mit Playwright und Puppeteer geht. In jsdom führen Sie den Scan in einem Worker-Thread oder
					einem Kindprozess aus.
				</p>
			</article>

			<article>
				<h2 id="scan-time">„Ein Scan dauert nach einem Update länger“</h2>
				<p>
					Ein Release kann eine Regel teurer machen, meist weil sie mehr von der Seite prüft. Das{" "}
					<a href={`${core}/CHANGELOG.md`}>
						<code>CHANGELOG.md</code>
					</a>{" "}
					von core sagt, wann ein Release ändert, was eine Regel kostet.
				</p>
				<p>
					Den Großteil eines Scans machen Style- und Layout-Berechnungen im Browser aus. Seine Dauer
					hängt ebenso von der Seite, dem Rechner und dem Browser ab wie von der Engine.
				</p>
				<p>
					<a href={`${core}/docs/PERFORMANCE.md`}>
						<code>PERFORMANCE.md</code>
					</a>{" "}
					auf GitHub hält fest, wie lange ein Scan von Release zu Release dauert, als Verhältnis zu
					einem früheren Release auf denselben Seiten, und wie das gemessen wird.
				</p>
				<p>
					Eine Regel, die langsamer ist und mehr findet, zahlt womöglich für das, was sie findet.
					Eine, die bei gleichen Ergebnissen langsamer ist, ist eine Regression, die es wert ist,{" "}
					<a href="https://github.com/SureA11y/core/issues">gemeldet</a> zu werden.
				</p>
				<p>
					Ein Scan mehrerer Profile zugleich (<code>profile: ['wcag22-aa', 'wai-aria-1.2']</code>)
					scannt die Seite einmal pro Profil. Er dauert etwa so lange wie entsprechend viele Scans.
				</p>
			</article>

			<article>
				<h2 id="profile-not-run">
					„Ein Profil ist nicht gelaufen“, oder <code>engine.profilesNotRun</code> ist nicht leer
				</h2>
				<p>
					In einem Scan mehrerer Profile konnte ein Profil nicht laufen. Es steht mit seinem Grund in{" "}
					<code>engine.profilesNotRun</code>, und die anderen laufen trotzdem. Die Gründe:
				</p>
				<dl>
					<dt>
						<code>unknown-profile</code>
					</dt>
					<dd>
						Es gibt kein solches Profil. Das Profil eines Packs braucht sein Pack in{" "}
						<code>packs</code>.
					</dd>
					<dt>
						<code>pack-skipped</code>
					</dt>
					<dd>
						Sein Pack ist nicht gelaufen. Siehe{" "}
						<a href="#pack-did-not-run">„Ein Pack ist nicht gelaufen“</a>.
					</dd>
					<dt>
						<code>overridden-by-selection</code>
					</dt>
					<dd>
						Ein <code>runOnly</code>-Include oder Regel-IDs oder Tags in <code>engineOptions</code>{" "}
						haben stattdessen die Regeln gewählt, für jedes Profil.
					</dd>
				</dl>
				<p>Ein solcher Scan hat weniger beurteilt, als von ihm verlangt war, daher:</p>
				<ul>
					<li>
						melden SARIF und JUnit einen Fehler, außer mit <code>allowProfilesNotRun: true</code>;
					</li>
					<li>
						endet die CLI mit Exit-Code <code>2</code>, außer mit{" "}
						<code>--allow-profiles-not-run</code>;
					</li>
					<li>
						melden die Bindings eine Lücke <code>'profile-not-run'</code>;
					</li>
					<li>lassen die Test-Matcher die Assertion scheitern.</li>
				</ul>
				<p>
					Siehe <a href="/configuration/engine-options/#several-profiles">Engine-Optionen</a>.
				</p>
			</article>

			<article>
				<h2 id="pack-did-not-run">„Ein Pack ist nicht gelaufen“, oder <code>skippedPacks</code> ist nicht leer</h2>
				<p>
					Das Pack passt nicht zum installierten core, daher lief der Scan ohne es. Er warnt und listet
					das Pack mit dem Grund in <code>result.skippedPacks</code>. Unter{" "}
					<code>strictOptions</code> wirft er einen Fehler.
				</p>
				<p>Ein Pack wird übersprungen, wenn:</p>
				<ul>
					<li>
						sein <code>core</code>-Bereich das installierte core ausschließt;
					</li>
					<li>es nicht gültig ist;</li>
					<li>
						es nicht zu core passt: eine Regel-ID außerhalb seines Namensraums oder ein
						Wörterbuchschlüssel, den core hat;
					</li>
					<li>
						es in einer Seite in <code>engineOptions.packs</code> genannt ist, aber kein Aufruf von{" "}
						<code>packScript</code> es registriert hat, oder einer es mit einer anderen core-Version
						registriert hat.
					</li>
				</ul>
				<p>
					Die Bindings melden es als Lücke <code>'pack-skipped'</code>, die Test-Matcher lassen die
					Assertion scheitern, und die CLI endet mit Exit-Code <code>2</code>.
				</p>
				<p>
					Installieren Sie das Pack neben <code>@surea11y/core</code> und dem Paket, das es
					ausführt, damit alle drei dieselbe Kopie von core nutzen. Siehe{" "}
					<a href="/configuration/packs/#when-a-pack-doesnt-run">Packs</a>.
				</p>
			</article>

			<article>
				<h2>„Meine eigene Regel liefert immer <code>cantTell</code> ohne erkennbaren Grund“</h2>
				<p>
					Ihr <code>runInPage</code> verwendet höchstwahrscheinlich eine Variable außerhalb seines
					eigenen Körpers. Prüfen Sie das Feld <code>error</code> des Ergebnisses: Dort steht{" "}
					<code>"&lt;something&gt; is not defined"</code>.
				</p>
				<p>
					Diese Variable kann eine <code>const</code> auf Modulebene sein, ein importierter Helfer
					oder alles, was nicht über <code>ctx.*</code> erreicht wird. <code>runInPage</code> wird zu
					Quelltext serialisiert und später in der Seite erneut ausgewertet. Daher{" "}
					<strong>fängt der Build das nie ab; erst das Ausführen der Regel zeigt es</strong>. Der
					Fehler sieht aus wie ein normales, wenn auch wenig aussagekräftiges Ergebnis, nicht wie ein
					Absturz.
				</p>
				<p>
					Die Lösung: Verschieben Sie den Wert in <code>runInPage</code>, oder reichen Sie ihn über{" "}
					<code>ctx.rule</code>/<code>ctx.helpers</code> durch. Die vollständige Erklärung steht in
					§1.1 von{" "}
					<a href={`${core}/docs/RULE_AUTHORING.md`}>
						<code>RULE_AUTHORING.md</code>
					</a>{" "}
					auf GitHub.
				</p>
			</article>

			<article>
				<h2>
					„Eine geometrieabhängige Regel (z. B. <code>target-size-minimum</code>) meldet immer{" "}
					<code>notApplicable</code>“
				</h2>
				<p>
					Sie scannen unter jsdom, das kein CSS-Layout hat.{" "}
					<strong>
						Regeln, die echtes Layout brauchen, melden unter jsdom <code>notApplicable</code>, statt
						zu raten.
					</strong>{" "}
					<code>getBoundingClientRect()</code> liefert dort immer eine Geometrie von null.
				</p>
				<p>
					Führen Sie den Scan in einem echten Browser aus, mit Puppeteer oder Playwright, um von
					diesen Regeln echte Befunde zu erhalten. <span lang="en">Pattern 2</span> in{" "}
					<a href={`${core}/docs/INTEGRATION.md`}>
						<code>INTEGRATION.md</code>
					</a>{" "}
					auf GitHub zeigt, wie. Siehe auch{" "}
					<a href="/help/known-limitations/">Bekannte Einschränkungen</a>.
				</p>
			</article>

			<article>
				<h2 id="framed-page-rules">
					„Die Regeln zu Titel, Sprache und Landmarks sind in einem Frame <code>notApplicable</code>“
				</h2>
				<p>
					Ein in einem Frame angezeigtes Dokument ist ab core 1.15 keine eigene Seite. Die Seite um
					den Frame hat den Titel, die Sprache und die Landmarks, die Menschen nutzen. Ein Browser
					ignoriert außerdem das Viewport-<code>&lt;meta&gt;</code> eines Dokuments in einem Frame.
				</p>
				<p>
					Diese Regeln sind in einem Frame <code>notApplicable</code>:
				</p>
				<ul>
					<li>
						<code>page-title-present</code>, <code>page-title-patterns</code>;
					</li>
					<li>
						<code>html-lang-attr-present</code>;
					</li>
					<li>
						<code>meta-viewport-zoom-enabled</code>, <code>meta-viewport-large</code>;
					</li>
					<li>
						<code>region</code>, <code>bypass-blocks-present</code>,{" "}
						<code>landmark-one-main</code>, <code>page-has-heading-one</code>.
					</li>
				</ul>
				<p>
					Ein Test-Runner, der die getestete Seite in einem eigenen Frame anzeigt, setzt{" "}
					<code>engineOptions.topLevelDocument: true</code>.{" "}
					<a href="/getting-started/cypress/">@surea11y/cypress</a> 1.6.0 erledigt das für Sie. Siehe{" "}
					<a href="/configuration/engine-options/">Engine-Optionen</a>.
				</p>
			</article>

			<article>
				<h2 id="web-component-canttell">
					„Eine Web Component ergibt <code>cantTell</code> (<code>name_internals</code>)“
				</h2>
				<p>
					Die Komponente hält ihr <code>ElementInternals</code> in einem privaten Feld, wo kein
					Skript der Seite es lesen kann. Installieren Sie den Internals-Hook, damit der Scan sie
					beurteilen kann.
				</p>
				<p>
					Ein Custom Element kann sich über ein <code>ElementInternals</code> benennen, seine
					Zustände setzen oder sich eine Rolle geben. In einem privaten Feld (
					<code>#internals</code>) gehalten, stellt der Browser das bereit, aber es lässt sich nicht
					zurücklesen. Seit 1.12 liest die Engine Internals, die in einer Eigenschaft liegen (
					<code>_internals</code>, <code>internals</code>, …).
				</p>
				<p>
					Bei jedem anderen definierten Custom Element ohne lesbaren Namen oder erforderlichen Zustand
					fragt die Engine nach (<code>name_internals</code>, <code>state_internals</code>), statt es
					scheitern zu lassen.
				</p>
				<p>
					Installieren Sie den Hook, bevor die Skripte der Seite laufen.{" "}
					<code>installInternalsHook()</code> erhält:
				</p>
				<ul>
					<li>
						die Seite oder den Kontext in <a href="/getting-started/playwright/">Playwright</a>;
					</li>
					<li>
						die Seite in <a href="/getting-started/puppeteer/">Puppeteer</a>;
					</li>
					<li>
						den Driver in <a href="/getting-started/selenium/">Selenium</a>;
					</li>
					<li>
						den Browser in <a href="/getting-started/webdriverio/">WebdriverIO</a>;
					</li>
					<li>
						die Support-Datei oder <code>onBeforeLoad</code> in{" "}
						<a href="/getting-started/cypress/">Cypress</a>;
					</li>
					<li>
						die Setup-Datei von <a href="/getting-started/test-matchers/">test-matchers</a>.
					</li>
				</ul>
				<p>
					Für eine eigene Seite verwenden Sie <code>internalsHookScript()</code> aus core.{" "}
					<code>engine.environment.internalsHook</code> im Ergebnis sagt, ob er gelaufen ist (
					<code>'early'</code> oder <code>'late'</code>).
				</p>
				<p>
					Der Hook lässt jedes Skript der Seite die Internals jeder Komponente lesen und ist daher für
					Test- und Audit-Läufe gedacht. Siehe{" "}
					<a href="/help/known-limitations/">Bekannte Einschränkungen</a>.
				</p>
			</article>

			<article>
				<h2>
					„Ich sehe nur <code>fail</code>-/<code>cantTell</code>-Vorkommen — wo ist die Liste der
					Elemente, die bestanden haben?“
				</h2>
				<p>
					<strong>
						Es gibt keine, mit Absicht: Die Engine listet nur die Elemente auf, die eine Regel
						gemeldet hat, nie die, die sie <em>bestanden</em> haben.
					</strong>
				</p>
				<p>
					Ein Gesamtergebnis <code>outcome: 'pass'</code> einer Regel bedeutet „anwendbare Ziele
					waren vorhanden, und keines wurde gemeldet“, und <code>occurrences</code> ist{" "}
					<code>[]</code>. Welche Elemente geprüft und für in Ordnung befunden wurden, wird nicht
					bereitgestellt. Siehe <a href="/results-reports/output-schema/">Ausgabeschema</a>.
				</p>
				<p>
					Die Ausnahme sind die Kontrastregeln. Ihr <code>pass</code> trägt ein Vorkommen mit leerem{" "}
					<code>selector</code>. Es beschreibt den Scan (wie viel Text in Frage kam und berechenbar
					war), kein Element.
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
						<strong>Das Element ist aus dem Accessibility Tree ausgeschlossen</strong>: durch{" "}
						<code>aria-hidden="true"</code>, <code>display: none</code>,{" "}
						<code>visibility: hidden</code>, <code>hidden</code> oder einen <code>inert</code>-Vorfahren.
						Die meisten Regeln überspringen Inhalte, die für assistive Technologien ohnehin
						unsichtbar sind. Sie zu prüfen wäre sinnlos und könnte ein irreführendes{" "}
						<code>fail</code> für Inhalte erzeugen, auf die niemand trifft.
					</li>
					<li>
						<strong>
							<code>excludeSelectors</code>
						</strong>
						: Wenn Sie es gesetzt haben, direkt oder über eine gemeinsame Konfiguration, stellen Sie
						sicher, dass es das Element nicht erfasst.
					</li>
				</ol>
				<p>
					Einige Regeln setzen die erste Einschränkung aus, wo sie keinen Sinn ergäbe.{" "}
					<code>no-autoplay-audio</code> ist eine davon: Verborgenes Audio spielt trotzdem Ton ab. Der
					Kopfkommentar jeder Regel (<code>@applicability</code>) in <code>src/checks/</code> sagt es.
				</p>
				<p>
					<code>excludeSelectors</code> lässt sich auch für eine einzelne Regel setzen, in{" "}
					<code>engineOptions.rules[ruleId].excludeSelectors</code> (siehe{" "}
					<a href="/configuration/engine-options/#rule-scoped-excludeselectors">Engine-Optionen</a>).
					Liefert eine Regel nur für ein Element immer wieder <code>notApplicable</code>/
					<code>pass</code>, prüfen Sie die eigene Ausschlussliste dieser Regel, nicht nur die
					globale.
				</p>
			</article>

			<article>
				<h2 id="why-criterion-canttell">
					„Alle Prüfungen ergeben <code>pass</code>, warum ist dann jedes WCAG-Kriterium{" "}
					<code>cantTell</code>?“
				</h2>
				<p>
					Weil die Regeln nur einen Teil dessen prüfen, was jedes Kriterium verlangt. Eine
					zusammengesetzte WCAG-Regel in <code>rulesResults</code> ergibt nur dann <code>pass</code>,
					wenn die Regeln des Kriteriums alles davon prüfen, und noch ist kein Kriterium so aufgeführt
					(<code>COMPLETE_CHECK</code> in <code>src/coverage/complete-applicability.js</code>). Das
					gilt ab 1.14.
				</p>
				<p>
					Ergeben alle Regeln eines Kriteriums <code>pass</code>, ist seine zusammengesetzte Regel{" "}
					<code>cantTell</code> mit dem <code>reasonCode</code>{" "}
					<code>composite.rollup.cantTell.partialCheck</code>. Die Teile, die die Regeln prüfen, sind
					erfüllt, den Rest prüft eine Person. Zum Beispiel stellt{" "}
					<a href="/rules/html-lang-attr-present/">
						<code>html-lang-attr-present</code>
					</a>{" "}
					fest, dass <code>{'<html lang="fr">'}</code> eine Sprache nennt, nicht, dass die Seite auf
					Französisch ist.
				</p>
				<p>
					Ebenso ist ein Kriterium, dessen Regeln alle nichts gefunden haben, nur dann{" "}
					<code>notApplicable</code>, wenn sie jeden Fall finden, für den es gilt. Sonst ist es{" "}
					<code>cantTell</code> mit <code>composite.rollup.cantTell.partialCoverage</code>.
				</p>
				<p>
					Eine Regel mit <code>fail</code> lässt ihr Kriterium weiterhin fehlschlagen. Zeigen Sie
					diese als „Prüfungen bestanden, Prüfung durch eine Person nötig“ und „nichts zu prüfen
					gefunden“, nie als erfüllt. Siehe{" "}
					<a href="/conformance/wcag-mapping/#when-a-criterion-passes">WCAG-Konformitätszuordnung</a>.
				</p>
			</article>

			<article>
				<h2>„Bedeutet ein Scan ohne Fehlschläge, dass die Seite WCAG-konform ist?“</h2>
				<p>
					Nein.{" "}
					<strong>
						Das <code>pass</code> einer Regel bedeutet, dass die gelaufenen Prüfungen in dem Teil der
						Seite, den sie gescannt haben, ohne Befund blieben.
					</strong>{" "}
					Siehe <a href="/conformance/wcag-mapping/">WCAG-Konformitätszuordnung</a>.
				</p>
				<p>
					Ein Scan, der auf einen Teil der Seite begrenzt ist, auf einige Regeln beschränkt ist oder
					unter jsdom läuft, prüft weniger, als er könnte.
				</p>
				<p>
					Ein nennenswerter Teil der WCAG erfordert menschliches Urteil, etwa zutreffende
					Alternativtexte oder verständliche Fehlermeldungen. Manches erfordert dynamische Tests, die
					die Engine überhaupt nicht leisten kann, etwa Tastaturfallen oder Reflow beim Zoomen.{" "}
					<a href="/help/known-limitations/">Bekannte Einschränkungen</a> listet diese auf, bewusst
					nicht erschöpfend.
				</p>
				<p>
					Was bleibt, prüft eine Person. Die <a href="/conformance/procedures/">Prüfverfahren</a> von
					core sagen, wie, Kriterium für Kriterium.
				</p>
			</article>

			<article>
				<h2>„Sollte ich <code>cantTell</code> als Fehler behandeln?“</h2>
				<p>
					<strong>
						Behandeln Sie es als „ein Mensch muss draufschauen“: Es ist bewusst weder bestanden noch
						nicht bestanden.
					</strong>{" "}
					Wie auch immer Sie entscheiden, halten Sie diese Befunde von Verstößen getrennt. Drei
					übliche Möglichkeiten:
				</p>
				<dl>
					<dt>Protokollieren, ohne daran scheitern zu lassen</dt>
					<dd>
						Wenn ein Build an etwas scheitert, das die Engine ausdrücklich nicht bestimmen konnte,
						gewöhnen sich die Beteiligten schnell daran, das Gate zu ignorieren.
					</dd>
					<dt>An allen scheitern lassen</dt>
					<dd>Für ein Team, das jeden Befund vor einem Merge geprüft haben will.</dd>
					<dt>
						Nur an denen scheitern lassen, die zu <code>fail</code> tendieren
					</dt>
					<dd>
						Wo die Hinweise der Seite auf einen Fehlschlag deuten. Verwenden Sie{" "}
						<code>leanFailAs</code> im <a href="/results-reports/junit-report/#options">JUnit</a>- und
						im <a href="/results-reports/sarif-report/#options">SARIF</a>-Bericht oder{" "}
						<code>leaningFailures(result)</code>. Siehe{" "}
						<a href="/results-reports/output-schema/#leans">Tendenzen</a>.
					</dd>
				</dl>
				<p>
					Jeder <code>cantTell</code>-Befund einer Core-Regel sagt in <code>howToCheck</code>, wie er
					zu beantworten ist.
				</p>
				<p>
					Um dieses Verhalten anzupassen, etwa über einen eigenen Policy-Vertrag, siehe{" "}
					<a href={`${core}/docs/POLICY.md`}>
						<code>POLICY.md</code>
					</a>
					. Ein konkretes Beispiel für CI-Gating steht in{" "}
					<a href={`${core}/docs/INTEGRATION.md#ci-gating-a-build-on-the-result`}>
						<code>INTEGRATION.md</code>
					</a>
					. Beide liegen auf GitHub.
				</p>
			</article>

			<article>
				<h2>„Was passiert, wenn eine Locale nur teilweise übersetzt ist?“</h2>
				<p>
					<strong>
						Fehlende Texte fallen einzeln auf Englisch zurück, nie auf ein leeres oder kaputtes
						Ergebnis.
					</strong>{" "}
					Eine unvollständige Locale verschlechtert sich schrittweise, statt fehlzuschlagen. Siehe{" "}
					<a href="/configuration/locales/">Locales</a> für den Mechanismus und die aktuelle
					Abdeckung.
				</p>
				<p>
					Der eigene Build von core erzwingt die Gleichheit der Schlüssel. Jeder neue oder umbenannte
					englische Schlüssel wird in alle anderen Locale-Dateien übertragen und enthält den
					englischen Text, bis ihn jemand übersetzt. Eine Locale kann bei den Formulierungen
					hinterherhinken, nie bei den Schlüsseln.
				</p>
			</article>

			<article>
				<h2>
					„<code>runDomRulesInPage</code> oder <code>runa11yCoreInPage</code> — welche brauche ich?“
				</h2>
				<dl>
					<dt>
						<code>runDomRulesInPage</code>
					</dt>
					<dd>Wenn Sie die Funktion direkt im selben Node-Prozess aufrufen (jsdom).</dd>
					<dt>
						<code>runa11yCoreInPage</code>
					</dt>
					<dd>
						Wenn Sie die <em>Funktion selbst</em> an einen anderen JavaScript-Realm übergeben. Das ist
						fast immer <code>page.evaluate</code> in Puppeteer oder Playwright, das die Funktion zu
						Quelltext serialisiert und im Browser-Tab erneut ausführt. Der Tab hat keinen Zugriff auf
						den Modul-Scope Ihres Node-Prozesses.
					</dd>
				</dl>
				<p>
					<a href={`${core}/docs/INTEGRATION.md`}>
						<code>INTEGRATION.md</code>
					</a>{" "}
					auf GitHub arbeitet beide Muster vollständig aus.
				</p>
			</article>

			<article>
				<h2 id="baseline-after-upgrade">
					„Nach dem Update meldet meine Baseline bekannte Befunde als neu und ihre Einträge als
					veraltet“
				</h2>
				<p>
					Ein Release hat einige Reason-Codes geändert, und die Identität eines Befunds enthält
					seinen Reason-Code. Jedes Release, das Codes verschiebt, passt eine Minor-Linie lang weiter
					auf die alten und entfernt die Verschiebungen dann. Schreiben Sie die Baseline um oder
					erzeugen Sie sie neu, bevor Sie weitergehen.
				</p>
				<dl>
					<dt>Ab 1.13</dt>
					<dd>
						1.14 hat siebzehn Regeln, die keinen hatten, Codes gegeben und einige Codes nach Ursache
						geteilt. Eine von 1.13 geschriebene Baseline passt unter 1.14.x über{" "}
						<code>src/baseline-moves.json</code> weiter auf diese Befunde. Unter 1.15, das diese
						Verschiebungen entfernt hat, ist ein Eintrag unter einem alten Code veraltet, und sein
						Befund ist neu.
					</dd>
					<dd>
						Schreiben Sie die Codes der Datei unter 1.14.x mit <code>migrateBaselineEntries</code>{" "}
						aus <code>@surea11y/core/baseline</code> um und machen Sie dann das Update. Oder erzeugen
						Sie sie unter 1.15 neu und prüfen Sie den Diff.
					</dd>
					<dt>Von 1.14 bis 1.17</dt>
					<dd>
						1.15, 1.16 und 1.17 haben keinen Code verschoben. Eine von 1.14 geschriebene Baseline
						passt bis 1.17 weiter.
					</dd>
					<dt>Ab 1.17</dt>
					<dd>
						1.18 teilt zwei Codes nach Ursache: <code>MARQUEE_STOPS_ONLY_ON_HOVER</code> von{" "}
						<code>deprecated-elements-not-used</code> und <code>placeholderTitle</code> von{" "}
						<code>page-title-patterns</code>. Eine von 1.17 geschriebene Baseline passt unter 1.18.x
						weiter auf diese Befunde. 1.19 entfernt die Verschiebungen, schreiben Sie sie also unter
						1.18 um oder erzeugen Sie sie neu, bevor Sie weitergehen.
					</dd>
					<dt>Ab 1.18</dt>
					<dd>
						1.19 hat keinen Code verschoben. Eine von 1.18 geschriebene Baseline passt unter 1.19
						weiter.
					</dd>
				</dl>
				<p>
					Ein Befund, dessen Ergebnis sich mit dem Update geändert hat, ist trotzdem neu oder fällt
					weg; das Changelog sagt, warum. Siehe{" "}
					<a href="/conformance/baseline/#upgrading">Baseline / Allowlist</a>.
				</p>
			</article>

			<article>
				<h2 id="stylesheets-not-readable">
					„<code>css-orientation-lock</code> fragt mit <code>STYLESHEETS_NOT_READABLE</code>“
				</h2>
				<p>
					Die Seite verwendet ein Stylesheet eines anderen Ursprungs, etwa eines CDN oder eines
					Schriftendienstes. Das Skript einer Seite kann es nicht lesen, also können die Regeln, die
					CSS lesen, nicht wissen, was es enthält.
				</p>
				<p>
					Geben Sie dem Scan seinen Text in <code>engineOptions.styleSheetTexts</code>:
				</p>
				<ul>
					<li>
						<code>preloadStyleSheets()</code> oder <code>runa11yCoreInPageAsync</code> im
						Browser-Bundle lädt die, die der Server freigibt;
					</li>
					<li>ein Werkzeug, das den Browser steuert, kann die übrigen von außerhalb der Seite laden.</li>
				</ul>
				<p>
					Siehe „Style sheets from another origin“ in{" "}
					<a href={`${core}/docs/INTEGRATION.md#style-sheets-from-another-origin`}>
						<code>INTEGRATION.md</code>
					</a>
					, der Integrationsanleitung auf GitHub.
				</p>
			</article>

			<article>
				<h2 id="results-changed-1-18">„Meine Ergebnisse haben sich nach dem Update auf core 1.18 geändert“</h2>
				<p>
					1.18 fügt fünf Regeln hinzu, die fragen, macht aus einigen Fehlschlägen Fragen, wo die
					Hinweise der Seite sie nicht entscheiden können, und misst mehr von dem, was ein Browser
					zeichnet. Die Änderungen, die sich am ehesten in einer Pipeline zeigen:
				</p>
				<dl>
					<dt>Neue Fragen, nie neue Fehlschläge</dt>
					<dd>
						Alle fünf neuen Regeln melden <code>cantTell</code>, einige mit einer Tendenz zu{" "}
						<code>fail</code>.
					</dd>
					<dd>
						<a href="/rules/form-group-name-present/">
							<code>form-group-name-present</code>
						</a>{" "}
						(1.3.1) fragt nach Radiobuttons und Checkboxen, die einen Namen teilen, aber in keiner
						benannten Gruppe stehen. Sie läuft in einem Scan nach WCAG 2.2 AA.
					</dd>
					<dd>
						<a href="/rules/symbol-graphic-contrast/">
							<code>symbol-graphic-contrast</code>
						</a>{" "}
						(1.4.11) fragt nach Symbolen wie ★ unter 3:1. Sie läuft in einem Scan nach WCAG 2.2 AA.
					</dd>
					<dd>
						<a href="/rules/reflow-horizontal-scroll/">
							<code>reflow-horizontal-scroll</code>
						</a>{" "}
						(1.4.10) und{" "}
						<a href="/rules/resize-text-content-loss/">
							<code>resize-text-content-loss</code>
						</a>{" "}
						(1.4.4) gelten nur für eine Seite, die 320 bzw. 640 CSS-Pixel breit oder schmaler
						dargestellt wird, im Browser. Ein Scan bei üblicher Breite bleibt unverändert. Siehe{" "}
						<a href="/help/known-limitations/">Bekannte Einschränkungen</a>.
					</dd>
					<dd>
						<a href="/rules/link-name-quality-link-only/">
							<code>link-name-quality-link-only</code>
						</a>{" "}
						(2.4.9) läuft nur in einem Scan, der AAA anstrebt.
					</dd>

					<dt>Einige Fehlschläge werden zu Fragen</dt>
					<dd>
						Beide haben eine Tendenz zu <code>fail</code>:
						<ul>
							<li>
								Ein Video ohne Namen mit einem Poster (
								<a href="/rules/video-poster-text-alternative-present/">
									<code>video-poster-text-alternative-present</code>
								</a>
								). Seine Meldungsschlüssel wechseln von <code>_fail</code> zu{" "}
								<code>_cantTell</code>.
							</li>
							<li>
								Ein Listeneintrag, dessen Liste eine Landmark- oder Strukturrolle hat, die die Liste
								ersetzt, etwa <code>&lt;ul role="navigation"&gt;</code> (
								<a href="/rules/listitem-parent-valid/">
									<code>listitem-parent-valid</code>
								</a>
								). Unter einer Widget-Rolle wie <code>tablist</code> oder <code>menu</code> bleibt
								es ein Fehlschlag.
							</li>
						</ul>
					</dd>

					<dt>Die Zielgröße misst mehr und nimmt native Bedienelemente so aus, wie Browser sie zeichnen</dt>
					<dd>
						<a href="/rules/target-size-minimum/">
							<code>target-size-minimum</code>
						</a>{" "}
						und{" "}
						<a href="/rules/target-size-enhanced/">
							<code>target-size-enhanced</code>
						</a>{" "}
						messen jedes interaktive Widget (Checkbox, Combobox, Option, Slider, Tab und
						dergleichen), nicht nur Buttons und Links. Neue Fehlschläge können auftreten.
					</dd>
					<dd>
						Ein nicht gestaltetes natives Bedienelement fällt unter die User-Agent-Ausnahme. Übliche
						Resets (normalize.css, <code>{"* { padding: 0 }"}</code>, Bootstrap Reboot) lassen Listen
						von Checkboxen und Radiobuttons nicht mehr scheitern. Ein Textfeld mit eigener Höhe oder
						eine Checkbox, deren Größe außerhalb von 12 bis 16 Pixeln geändert wurde, kann weiterhin
						scheitern.
					</dd>
					<dd>
						Ein fixiertes oder klebendes Ziel wird nur gegen die Ziele gemessen, die sich mit ihm
						bewegen.
					</dd>

					<dt>Der Kontrast ändert sich an drei Stellen</dt>
					<dd>
						Ein Währungszeichen neben seinen Ziffern (<code>&lt;span&gt;€&lt;/span&gt;45,00</code>)
						wird von <code>contrast-minimum</code> als Text beurteilt, mit 4,5:1.
					</dd>
					<dd>
						<code>aria-disabled</code> nimmt Text nur an einem Bedienelement, einer Widget-Rolle oder
						einem fokussierbaren Element aus, oder darin. An einem einfachen{" "}
						<code>&lt;span&gt;</code> oder <code>&lt;div&gt;</code> nimmt es nichts aus.
					</dd>
					<dd>
						Unter jsdom werden SVG-Text nach einer gezeichneten Form und Text unter einem
						positionierten <code>::before</code> oder <code>::after</code> mit Hintergrund erfragt (
						<code>contrast-computable</code>, <code>BACKGROUND_OVERLAP</code>). Sie werden nicht mehr
						mit einer geschätzten Geometrie gemessen. In Chromium bleibt alles unverändert.
					</dd>

					<dt>Kleinere Tabellen werden geprüft</dt>
					<dd>
						<a href="/rules/td-has-header/">
							<code>td-has-header</code>
						</a>{" "}
						prüft Tabellen ab 2 mal 2 Zellen, wo sie nur ab 4 mal 4 geprüft hat. Nach einer kleinen
						Tabelle ohne Kopfzelle wird gefragt. Eine Datenzelle ohne Kopfzelle, in einer Tabelle, die
						einige hat, scheitert.
					</dd>

					<dt>Einige Befunde wechseln zu einer anderen Regel oder einem anderen Code</dt>
					<dd>
						<code>button-name-present</code> überlässt einen <code>&lt;button role="tab"&gt;</code>{" "}
						oder eine andere benannte Rolle der Regel dieser Rolle, sodass er einmal gemeldet wird.
					</dd>
					<dd>
						<code>aria-prohibited-attr</code> nennt die Rolle eines <code>&lt;p&gt;</code>,{" "}
						<code>&lt;strong&gt;</code> und dergleichen (<code>ARIA_ATTR_PROHIBITED</code>, ohne
						Tendenz). Ein Baseline-Eintrag, der mit <code>leanFail: true</code> für den alten Code
						geschrieben wurde, ist veraltet.
					</dd>
					<dd>
						Zwei Codes werden nach Ursache geteilt: <code>MARQUEE_STOPS_ONLY_ON_HOVER</code> von{" "}
						<code>deprecated-elements-not-used</code> und <code>placeholderTitle</code> von{" "}
						<code>page-title-patterns</code>. Eine Baseline aus 1.17 passt weiter auf die
						verschobenen Befunde. Siehe{" "}
						<a href="#baseline-after-upgrade">
							„Nach dem Update meldet meine Baseline bekannte Befunde als neu“
						</a>
						.
					</dd>

					<dt>Ausgeschlossene Bereiche sind Kontext</dt>
					<dd>
						<code>heading-order</code>, <code>page-has-heading-one</code>,{" "}
						<code>landmark-one-main</code> und <code>bypass-blocks-present</code> lesen die
						Überschriften und die Main-Landmark eines mit <code>excludeSelectors</code> ausgelassenen
						Bereichs. Das Ausschließen eines Seitenkopfs erfindet kein fehlendes{" "}
						<code>&lt;h1&gt;</code> und keine übersprungene Ebene mehr.
					</dd>

					<dt>
						Ein mit <code>pass</code> markiertes Vorkommen zählt als solches
					</dt>
					<dd>
						<code>occurrenceOutcome()</code> gibt dafür <code>'pass'</code> zurück, auch in einer
						fehlschlagenden Prüfung. SARIF, JUnit, der HTML-Bericht und Baselines zählen es nicht
						mehr als Fehlschlag. Ein erschöpfendes <code>switch</code> darüber braucht einen Fall{" "}
						<code>'pass'</code>.
					</dd>

					<dt>Packs für 1.17 werden womöglich übersprungen</dt>
					<dd>
						Ein Pack, dessen Bereich <code>core</code> 1.18 auslässt, etwa <code>~1.17.0</code>, wird
						übersprungen, und <code>skippedPacks</code> sagt, warum. Siehe{" "}
						<a href="#pack-did-not-run">„Ein Pack ist nicht gelaufen“</a>. Das{" "}
						<a href="/configuration/packs/#en-301-549-pack">EN-301-549-Pack</a> braucht 1.5.0.
					</dd>
					<dd>
						Die Pack-APIs, die seit 1.16 experimentell waren, sind jetzt stabil. Ein Pack kann seinen
						Bereich also auf <code>^1.18.0</code> erweitern.
					</dd>

					<dt>Frames bekommen mehr Zeit zum Antworten</dt>
					<dd>
						<code>runa11yCoreAcrossFrames</code> wartet 2 Sekunden auf den Ping eines
						untergeordneten Frames, nicht 500 ms, sodass ein ausgelasteter Frame nicht mehr als
						unerreichbar übersprungen wird. Eine Seite mit einer Einbettung, die nie antwortet,
						braucht bis zu 1,5 s länger pro Ebene von Frames. Setzen Sie{" "}
						<code>engineOptions.pingWaitTime</code>, um die alte Wartezeit zu behalten.
					</dd>

					<dt>Meldungen schreiben Dezimalzahlen wie ihre Sprache</dt>
					<dd>
						„2,85:1“ auf Französisch, Deutsch und Spanisch, „2.85:1“ auf Englisch und Japanisch. Ein
						Test, der Meldungstexte vergleicht, muss angepasst werden. <code>data.details</code> und{" "}
						<code>i18n.params</code> behalten die Zahlen wie bisher. Siehe{" "}
						<a href="/configuration/locales/">Locales</a>.
					</dd>

					<dt>Optionen werden genauer geprüft</dt>
					<dd>
						Diese erzeugen eine Warnung und werden unter <code>strictOptions</code> abgelehnt:
						<ul>
							<li>
								eine leere Liste <code>runOnly</code>;
							</li>
							<li>
								ein Filter <code>rules</code> oder <code>tags</code> neben <code>runOnly</code>;
							</li>
							<li>
								ein <code>timestamp</code>, der kein Datum nach ISO 8601 ist.
							</li>
						</ul>
						Werte, die 1.17 akzeptiert hat, funktionieren weiter. Siehe{" "}
						<a href="#invalid-engine-options">„engineOptions: unknown option“</a>.
					</dd>

					<dt>1.18.1 ändert zwei Regeln</dt>
					<dd>
						<a href="/rules/p-as-heading/">
							<code>p-as-heading</code>
						</a>{" "}
						fragt auch nach einer fetten Zeile auf einer Seite, deren Fließtext 18px oder größer ist.
						Sie fragt, wenn die Zeile nicht größer ist als der Text danach, nur schwerer, wie manche
						Themes <code>&lt;strong&gt;</code> setzen. 1.18.0 fragte nur unter 18px.
					</dd>
					<dd>
						<a href="/rules/link-in-text-block/">
							<code>link-in-text-block</code>
						</a>{" "}
						vergleicht einen Link mit seinem Textblock, dem nächsten als Block dargestellten
						Vorfahren, nicht mit einem Inline-Element daneben. Ein unterstrichener Link neben einem
						unterstrichenen <code>&lt;abbr&gt;</code> schlägt nicht mehr fehl.
					</dd>
					<dd>
						Ein schlichter Link neben einer fetten Beschriftung oder einem span in anderer Farbe hebt
						sich dadurch nicht mehr ab. Wo das der einzige Unterschied war, schlägt er jetzt fehl oder
						wird ab 3:1 nachgefragt, wo er vorher bestand.
					</dd>

					<dt>1.18.2 liest das Abschneiden durch Overflow wie Browser</dt>
					<dd>
						Eine Box, die ihren Overflow verbirgt, schneidet nur ab, was in ihr angeordnet ist:
						<ul>
							<li>
								eine absolut positionierte Box, die an einer äußeren Box ausgerichtet ist, eine
								fixierte Box und ein modaler Dialog entkommen ihr;
							</li>
							<li>Overflow auf einer Inline-Box schneidet nichts ab;</li>
							<li>
								ein <code>&lt;svg&gt;</code> schneidet ab, was es zeichnet;
							</li>
							<li>eine Box ohne Höhe zeichnet weiterhin, was über sie hinausragt.</li>
						</ul>
					</dd>
					<dd>
						Das betrifft Zielgröße, Kontrast, Reflow, Textabstände, Textgröße, verdeckten Fokus und
						acht weitere Regeln. Die sichtbaren Folgen:
						<ul>
							<li>
								Inhalt eines Ziels, den sein eigener Overflow verbirgt, zählt nicht mehr zu seiner
								Größe. Ein Icon-Button wird als das Icon gemessen, und manche scheitern bei{" "}
								<a href="/rules/target-size-minimum/">
									<code>target-size-minimum</code>
								</a>
								, die vorher bestanden.
							</li>
							<li>Text, der über eine Box ohne Höhe hinausragt, wird auf Kontrast geprüft.</li>
							<li>
								Ein Absatz in einer Box, die nur vertikal scrollt, schlägt bei{" "}
								<a href="/rules/avoid-inline-spacing/">
									<code>avoid-inline-spacing</code>
								</a>{" "}
								fehl, statt nachgefragt zu werden.
							</li>
						</ul>
					</dd>

					<dt>1.18.3 beurteilt den Top Layer so, wie Browser ihn zeichnen</dt>
					<dd>
						Ein modaler Dialog oder ein offenes Popover wird getrennt von seinen Vorfahren
						gezeichnet. Deren Deckkraft, Filter, Maske, Mischmodus, Clip, clip-path und
						Transformation gelten nicht mehr für ihn; nur <code>display: none</code> verbirgt ihn
						noch. Ein modaler Dialog in einem abgeblendeten, gefilterten oder abgeschnittenen
						Container wird also geprüft, und sein Inhalt kann scheitern.
					</dd>

					<dt>1.18.3 schneidet ab, wo Browser abschneiden</dt>
					<dd>
						<ul>
							<li>Eine Box schneidet an ihrer Padding-Box ab, nicht an ihrer Border-Box.</li>
							<li>
								<code>overflow-clip-margin</code> zeigt Inhalt nur mit{" "}
								<code>overflow: clip</code> auf beiden Achsen oder mit Paint Containment.
							</li>
							<li>
								Eine Box mit <code>overflow: clip</code> scrollt nie, also wird beurteilt, was sie
								abschneidet, wo es ist. Ein Ziel, das sie abschneidet, wird als der sichtbare Teil
								gemessen, und manche scheitern bei{" "}
								<a href="/rules/target-size-minimum/">
									<code>target-size-minimum</code>
								</a>
								.
							</li>
						</ul>
					</dd>

					<dt>1.18.3 behebt zwei Kontrastfälle und einen Link-Hinweis</dt>
					<dd>
						<ul>
							<li>
								Weißer Text auf Weiß in einem halbtransparenten Container wird als unsichtbar
								ausgelassen, statt mit 1:1 zu scheitern.
							</li>
							<li>
								Text, der in den Rahmen einer Box hineinreicht, liegt über zwei Farben.{" "}
								<a href="/rules/contrast-computable/">
									<code>contrast-computable</code>
								</a>{" "}
								fragt danach (<code>BACKGROUND_OVERLAP</code>).
							</li>
							<li>
								<a href="/rules/link-in-text-block/">
									<code>link-in-text-block</code>
								</a>{" "}
								hält einen Fokusring, der beim Scan sichtbar ist, wie beim ersten Fokus eines
								modalen Dialogs, nicht mehr für den Hinweis eines Links.
							</li>
						</ul>
					</dd>
					<dt>1.18.4 macht Scans wieder schnell</dt>
					<dd>
						1.18.3 machte Scans 6–50 % langsamer als 1.18.2, bei gleichen Ergebnissen. 1.18.4 holt die
						Zeit zurück und ändert kein Ergebnis. Siehe{" "}
						<a href="#scan-time">„Ein Scan dauert nach einem Update länger“</a>.
					</dd>
				</dl>
				<p>Neu, und ohne Änderung, solange Sie es nicht nutzen:</p>
				<ul>
					<li>
						Ein Zeitbudget für einen Scan (<code>engineOptions.timeBudgetMs</code>). Es listet in{" "}
						<code>notRun</code> auf, was nicht gelaufen ist, und gilt nie als bestanden.
					</li>
					<li>
						Eine Obergrenze für die pro Regel behaltenen Vorkommen (
						<code>engineOptions.output.maxOccurrencesPerRule</code>). Sie ändert kein Ergebnis.
					</li>
				</ul>
				<p>
					Beide stehen unter{" "}
					<a href="/configuration/engine-options/#a-time-budget-timebudgetms">Engine-Optionen</a>.
					Die Bindings, die CLI (
					<a href="/getting-started/cli/#time-budget">
						<code>--time-budget</code>
					</a>
					) und test-matchers unterstützen beides seit 1.7.0.
				</p>
				<p>
					Eine Seite, die Werte auf <code>Object.prototype</code> setzt, verändert einen Scan nicht
					mehr. Siehe{" "}
					<a href="#page-builtins-broken">„Ein Scan hat PAGE_BUILTINS_BROKEN geworfen“</a>.
				</p>
				<p>
					Ein vollständiger Scan in Chromium ist etwa 9 % langsamer als mit 1.17.0, der Preis der
					neuen Prüfungen. Das Browser-Bundle wächst von 1.829 auf 2.088 KB. Die vollständige Liste
					steht im{" "}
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
				<dl>
					<dt>Weniger Fehlschläge bei ARIA- und HTML-Struktur</dt>
					<dd>
						Acht ARIA-Regeln und die HTML-Strukturregeln lassen ein Kriterium nicht mehr
						fehlschlagen, wo nur WAI-ARIA oder das HTML-Inhaltsmodell verletzt ist. Diese Befunde sind{" "}
						<code>cantTell</code>, mit der Unsicherheit <code>spec-only</code> und Schritten zur
						Prüfung. Betroffen sind:
					</dd>
					<dd>
						<ul>
							<li>
								<a href="/rules/aria-role-name-present/">
									<code>aria-role-name-present</code>
								</a>{" "}
								(grid, tree, radiogroup, meter, progressbar);
							</li>
							<li>
								<a href="/rules/dialog-name-present/">
									<code>dialog-name-present</code>
								</a>
								, <a href="/rules/tooltip-name-present/">
									<code>tooltip-name-present</code>
								</a>
								, <a href="/rules/aria-allowed-attr/">
									<code>aria-allowed-attr</code>
								</a>
								, <a href="/rules/aria-prohibited-attr/">
									<code>aria-prohibited-attr</code>
								</a>
								;
							</li>
							<li>
								<a href="/rules/aria-valid-attr-value/">
									<code>aria-valid-attr-value</code>
								</a>{" "}
								(außer beim Zustand, Wert oder Fokus eines Bedienelements);
							</li>
							<li>
								<a href="/rules/aria-roles-valid/">
									<code>aria-roles-valid</code>
								</a>{" "}
								(außer an einem fokussierbaren Element);
							</li>
							<li>
								<a href="/rules/aria-owns-valid/">
									<code>aria-owns-valid</code>
								</a>{" "}
								(ein Vorfahre; es ist jetzt nur noch 1.3.1 zugeordnet);
							</li>
							<li>
								<a href="/rules/list-children-valid/">
									<code>list-children-valid</code>
								</a>{" "}
								und{" "}
								<a href="/rules/listitem-parent-valid/">
									<code>listitem-parent-valid</code>
								</a>{" "}
								(außer wo die Seite das fehlerhafte Element zeichnet);
							</li>
							<li>
								<a href="/rules/definition-list-children-valid/">
									<code>definition-list-children-valid</code>
								</a>
								, <a href="/rules/dlitem-parent-valid/">
									<code>dlitem-parent-valid</code>
								</a>
								;
							</li>
							<li>
								<a href="/rules/nested-interactive-controls-absent/">
									<code>nested-interactive-controls-absent</code>
								</a>{" "}
								(außer innerhalb eines Bedienelements mit präsentationalen Kindern).
							</li>
						</ul>
					</dd>
					<dd>
						Jeder Befund behält seinen Reason-Code, Baselines passen also weiterhin. Aber ein Gate
						oder eine Zusammenfassung, an der nur diese scheiterten, besteht jetzt oder ist{" "}
						<code>cantTell</code>. Um dieselben Befunde nach WAI-ARIA zu beurteilen, wo sie scheitern,
						fügen Sie das <a href="/configuration/packs/#wai-aria-pack">WAI-ARIA-Pack</a> hinzu.
					</dd>

					<dt>Ein Dokument in einem Frame ist keine eigene Seite</dt>
					<dd>
						In einem Frame sind <code>page-title-present</code>, <code>html-lang-attr-present</code>{" "}
						sowie die Regeln zu Viewport, Umgehung von Blöcken und Landmarks{" "}
						<code>notApplicable</code>. Siehe{" "}
						<a href="#framed-page-rules">
							„Die Regeln zu Titel, Sprache und Landmarks sind in einem Frame notApplicable“
						</a>
						.
					</dd>
					<dd>
						Ein Frame unter <code>aria-hidden</code> oder <code>inert</code> wird als solcher
						gelesen. Einer hinter einem offenen modalen Dialog wird weggelassen.
					</dd>

					<dt>Rollen folgen WAI-ARIA genauer</dt>
					<dd>
						<ul>
							<li>
								<code>role="text"</code> nennt keine gültige Rolle.
							</li>
							<li>
								Ein Bild mit einer präsentationalen Rolle und einem globalen ARIA-Attribut behält
								seine Rolle und lässt{" "}
								<a href="/rules/img-alt-present/">
									<code>img-alt-present</code>
								</a>{" "}
								ohne <code>alt</code> fehlschlagen.
							</li>
							<li>
								Die vier globalen Attribute, die WAI-ARIA 1.2 abkündigt, geben einem
								präsentationalen Element seine Rolle nicht mehr zurück.
							</li>
						</ul>
					</dd>

					<dt>Eine übersprungene Überschriftenebene ist ein Best-Practice-Problem</dt>
					<dd>
						Kein Fehlschlag von 1.3.1, in den überarbeiteten{" "}
						<a href="/conformance/procedures/">Prüfverfahren</a>. Sie liefern auch die Schritte „So
						prüfen Sie es“ von sechs neuen Fragen.
					</dd>

					<dt>Eine Baseline aus 1.13 muss zuerst aktualisiert werden</dt>
					<dd>
						1.15 hat keinen Reason-Code verschoben und die Verschiebungen von 1.13 zu 1.14 entfernt.
						Siehe{" "}
						<a href="#baseline-after-upgrade">
							„Nach dem Update meldet meine Baseline bekannte Befunde als neu“
						</a>
						.
					</dd>
				</dl>
				<p>Neu, und ohne Änderung, solange Sie es nicht nutzen:</p>
				<ul>
					<li>
						Scans mehrerer Profile zugleich (siehe{" "}
						<a href="/configuration/engine-options/#several-profiles">Engine-Optionen</a>);
					</li>
					<li>
						die Profile <code>wcag22-a</code> und <code>wcag22-aaa</code>;
					</li>
					<li>Prüfverfahren für die Bewertung von Hand;</li>
					<li>„Was ein Mensch noch prüfen muss“ im HTML-Bericht.</li>
				</ul>
				<p>
					Die vollständige Liste steht im{" "}
					<a href={`${core}/CHANGELOG.md`}>
						<code>CHANGELOG.md</code>
					</a>{" "}
					von core.
				</p>
			</article>
		</>
	);
}
