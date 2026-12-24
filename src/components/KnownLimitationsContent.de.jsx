import React from "react";
import { DataTable } from "./design-system/data/DataTable.jsx";

const core = "https://github.com/SureA11y/core/blob/main";

const remedyRows = [
	{
		id: "interaction",
		situation: "Inhalt erscheint erst nach einem Klick, einem Hover oder dem Laden von Daten",
		remedy: "Bringen Sie die Seite selbst in diesen Zustand und scannen Sie sie dann. Scannen Sie jeden Zustand, der zählt.",
	},
	{
		id: "layout",
		situation: "Eine Prüfung braucht Layout: Zielgröße, Textabstand, Kontrast gegen das, was unter dem Text gezeichnet wird",
		remedy: (
			<>
				Scannen Sie in einem echten Browser. jsdom hat kein Layout (im Ergebnis ist{" "}
				<code>engine.environment.layout</code> <code>false</code>), daher messen diese Regeln
				dort weniger oder melden <code>notApplicable</code>, wie die Abschnitte unten beschreiben.
			</>
		),
	},
	{
		id: "keyboard",
		situation: "Eine Anforderung betrifft die Bedienung per Tastatur, etwa eine Tastaturfalle",
		remedy: "Testen Sie sie mit einer Tastatur. Kein Scan deckt sie ab.",
	},
	{
		id: "canttell",
		situation: (
			<>
				Ein Ergebnis ist <code>cantTell</code>
			</>
		),
		remedy: (
			<>
				Folgen Sie den Schritten in <code>howToCheck</code> des Vorkommens und entscheiden Sie von
				Hand. <code>uncertainty</code> sagt, was fehlte, und <code>lean</code>, wohin die Hinweise
				der Seite deuten (siehe{" "}
				<a href="/results-reports/output-schema/#how-to-check">Ausgabeschema</a>).
			</>
		),
	},
	{
		id: "responsive",
		situation: "Die Seite ist responsiv",
		remedy: "Scannen Sie bei jeder Breite, die Ihnen wichtig ist.",
	},
	{
		id: "differ",
		situation: "Zwei Läufe derselben Seite weichen voneinander ab",
		remedy: (
			<>
				Vergleichen Sie <code>engine.version</code> und <code>engine.environment</code> (Viewport,
				noch ladende Schriften und Bilder), und laden Sie die Seite zwischen Scans neu.
			</>
		),
	},
	{
		id: "no-failures",
		situation: "Ein Scan meldet keine Verstöße",
		remedy: (
			<>
				Das ist keine Konformitätsaussage. Siehe{" "}
				<a href="/conformance/wcag-mapping/">WCAG-Konformitätszuordnung</a>.
			</>
		),
	},
];


export function KnownLimitationsContent() {
	return (
		<>
			<p>
				Was die Engine nicht bewertet, was davon abhängt, wo ein Scan läuft (jsdom, ein Browser oder
				die eigenen Skripte der Seite), und was eine Person prüfen muss. Lesen Sie das, bevor Sie
				sich auf ein Ergebnis ohne Befunde verlassen.
			</p>
			<p>
				Manche Punkte sind Designentscheidungen, jede mit ihrer Begründung. Jeder Punkt sagt, was ein
				Scan nicht feststellen kann, und, wo es etwas gibt, was dagegen zu tun ist.
			</p>

			<h2>Was dagegen zu tun ist</h2>
			<DataTable
				label="Was gegen jede Einschränkung zu tun ist"
				rowKey="id"
				columns={[
					{ key: "situation", label: "Wenn …", width: "40%" },
					{ key: "remedy", label: "Dann …" },
				]}
				rows={remedyRows}
			/>
			<p>Die Abschnitte unten nennen die Gründe.</p>

			<h2 id="outside-what-one-scan-can-see">Außerhalb dessen, was ein Scan sehen kann</h2>
			<p>
				Ein Scan liest die Seite zu einem Zeitpunkt, in einem Zustand, bei einem Viewport: das DOM,
				seine berechneten Styles und, in einem echten Browser, sein Layout. Er benutzt die Seite
				nicht so, wie eine Person es tut. Er bewegt sich nicht per Tastatur durch sie, öffnet keine
				Menüs, wartet nicht auf ihre Daten und ändert nicht ihre Größe.
			</p>
			<p>
				Im Browser fokussieren einige Regeln ein Element oder fügen für die Dauer ihrer Prüfung ein
				Stylesheet hinzu und setzen es danach zurück. Siehe{" "}
				<a href="#rules-that-change-the-page">Prüfungen, die die Seite verändern, im Browser</a>.
			</p>
			<p>
				Die Punkte hier brauchen Interaktion über die Zeit, daher kann keine weitere Regel sie
				schließen. Sie brauchen einen Interaktionstest oder eine Person.
			</p>
			<dl>
				<dt>Erkennung von Tastaturfallen (WCAG 2.1.2)</dt>
				<dd>
					Dafür muss man den Fokus über die Seite bewegen und beobachten, wo er landet, was kein
					einzelnes Lesen des DOM leisten kann. Nichts im statischen Markup ersetzt das.
				</dd>
				<dd>
					Eine Technik, die funktionieren würde, ist konzipiert, aber nicht gebaut. Siehe den
					Abschnitt zu Tastaturfallen in{" "}
					<a href={`${core}/docs/ACT_RULE_MAPPING.md#keyboard-trap-detection-scoping-notes`}>
						<code>ACT_RULE_MAPPING.md</code>
					</a>{" "}
					auf GitHub. Ein Scan erkundet keine Benutzerinteraktionen und nicht die Zustände, zu denen
					sie führen. Keine der Prüfungen, die die Seite kurz verändern, bewegt den Fokus so durch
					sie, wie es die Erkennung von Tastaturfallen täte.
				</dd>

				<dt>Die Seite zoomen (WCAG 1.4.4, 1.4.10)</dt>
				<dd>
					Die Engine zoomt die Seite nicht und ändert die Größe des Viewports nicht.{" "}
					<code>reflow-horizontal-scroll</code> und <code>resize-text-content-loss</code> messen eine
					Seite, die bei 320 und 640 CSS-Pixeln Breite dargestellt ist, und nur, wenn sie in dieser
					Breite gescannt wird. Siehe <a href="#reflow">Umfluss</a> und{" "}
					<a href="#resize-text">Textgröße ändern</a>. Ob dort Inhalt oder eine Funktion verloren
					geht, entscheidet weiterhin eine Person.
				</dd>

				<dt>Dynamischer Zustand nach einer Interaktion</dt>
				<dd>
					Alles, was erst nach einem Klick, einem Hover oder dem asynchronen Laden von Daten
					existiert, ist für einen Scan des <em>aktuellen</em> DOM der Seite unsichtbar: der Inhalt
					eines Modals, die Optionen eines Dropdowns, Fehlermeldungen der Formularvalidierung.
				</dd>
				<dd>
					Rendert Ihr Framework es vorab, auch außerhalb des sichtbaren Bereichs oder mit{" "}
					<code>hidden</code>, lässt es sich scannen. Existiert es erst nach einer Interaktion, lösen
					Sie diese vor dem Scan selbst aus: Button klicken, <em>dann</em> scannen.
				</dd>
				<dd>
					Ein Scan des geöffneten Zustands prüft, was darin ist. Er prüft nicht, ob Personen mit
					Tastatur oder Screenreader ihn öffnen, bedienen und schließen können.
				</dd>
			</dl>

			<h2>Umgebungsabhängig: hängt davon ab, wie Sie sie ausführen</h2>
			<p>
				Was ein Scan messen kann, hängt davon ab, wo er läuft: jsdom in Node, ein echter Browser oder
				die CLI. Dieser Abschnitt behandelt, was für alle gilt. Die Abschnitte danach behandeln jsdom,
				den Browser, Kontrast, die eigenen Skripte der Seite und Shadow DOM.
			</p>

			<h3>jsdom hat keine Layout-Engine</h3>
			<p>
				jsdom, in Node ohne echten Browser, hat kein CSS-Layout. Regeln, die echte Geometrie
				brauchen, melden unter reinem jsdom <code>notApplicable</code>, statt zu raten. Allen voran{" "}
				<code>target-size-minimum</code> (WCAG 2.5.8), das ein echtes{" "}
				<code>getBoundingClientRect()</code> braucht.
			</p>
			<p>
				Verwenden Sie einen echten Browser, mit Puppeteer oder Playwright, um von diesen Regeln echte
				Befunde zu bekommen. <span lang="en">Pattern 2</span> in{" "}
				<a href={`${core}/docs/INTEGRATION.md`}>
					<code>INTEGRATION.md</code>
				</a>{" "}
				auf GitHub zeigt, wie.
			</p>

			<h3>Statisches Markup und die geladene, hydrierte Seite</h3>
			<p>
				Die Regellogik wertet das DOM aus, das sie bekommt. Das kann von jsdom geparstes statisches
				HTML sein (<span lang="en">Pattern 1</span>) oder ein bereits geladener, bereits hydrierter
				Browser-Tab (<span lang="en">Pattern 2</span>, siehe{" "}
				<a href={`${core}/docs/INTEGRATION.md`}>
					<code>INTEGRATION.md</code>
				</a>
				).
			</p>
			<p>
				Die CLI mit <code>npx @surea11y/cli scan &lt;url&gt;</code> holt dagegen ausschließlich
				statisches HTML, ohne JavaScript auszuführen. Siehe{" "}
				<a href="https://github.com/SureA11y/cli/blob/main/docs/CLI.md">die CLI-Dokumentation</a>.
			</p>
			<p>
				Manche Framework-Widgets liefern serverseitig gerendertes Markup in einem Zustand aus, bevor
				Client-JavaScript es synchronisiert. Zum Beispiel wird{" "}
				<code>&lt;input type="checkbox" aria-checked="true"&gt;</code> ausgeliefert, bevor
				Client-Code bei der Hydration die native Eigenschaft <code>checked</code> passend setzt. Das
				ist ein verbreitetes und völlig legitimes Muster.
			</p>
			<p>
				Ein CLI-Scan sieht nur das Markup vor der Hydration. Ein Scan in einem geladenen Browser-Tab
				sieht den Zustand danach. Die beiden können sich genau bei dieser Art von Element
				widersprechen, aus Gründen, die nichts mit der Korrektheit der Regeln zu tun haben.
			</p>
			<p>
				Deshalb ist <code>aria-checked-state-mismatch</code> auf <code>manual</code>/
				<code>cantTell</code> begrenzt statt auf ein hartes <code>fail</code>. Für die Genauigkeit des
				Live-DOM bei solchen Prüfungen führen Sie die Bibliothek über{" "}
				<span lang="en">Pattern 2</span> gegen eine bereits geladene Seite aus, nicht über die CLI mit
				statischem Abruf.
			</p>

			<h3>Ob Text umbricht, erfordert Layout</h3>
			<p>
				Deshalb werden Befunde zum Textabstand bei Text, der nicht umbricht, zur Prüfung gemeldet.
				WCAG 1.4.12 und die zugehörigen ACT-Regeln gelten nur für Text mit einem weichen
				Zeilenumbruch, was ein statischer Scan nicht feststellen kann.
			</p>
			<p>
				<code>avoid-inline-spacing</code> behandelt Text standardmäßig als umbrechend, ein
				gewöhnlicher erzwungener Wert unter dem Grenzwert ergibt also weiterhin <code>fail</code>. Sie
				meldet stattdessen <code>cantTell</code>, wo aus einem Grund, der <em>ohne</em> Layout
				erkennbar ist, kein Umbruch möglich ist:
			</p>
			<ul>
				<li>Text, der nicht umbrechen darf;</li>
				<li>ein Element mit fester Breite in einem horizontal scrollenden Vorfahren.</li>
			</ul>
			<p>Text, der aus einem anderen Grund nie umbricht, wird weiterhin als Verstoß gemeldet.</p>

			<h3>Ein Layout wird bei einem Viewport gemessen, mit den Schriften dieses Moments</h3>
			<p>
				Regeln, die messen, was der Browser zeichnet, gelten für den Viewport, bei dem die Seite
				gescannt wurde:
			</p>
			<ul>
				<li>
					<a href="/rules/text-spacing-content-loss/">
						<code>text-spacing-content-loss</code>
					</a>
				</li>
				<li>
					<a href="/rules/target-size-minimum/">
						<code>target-size-minimum</code>
					</a>
				</li>
				<li>
					<a href="/rules/reflow-horizontal-scroll/">
						<code>reflow-horizontal-scroll</code>
					</a>
				</li>
				<li>
					<a href="/rules/resize-text-content-loss/">
						<code>resize-text-content-loss</code>
					</a>
				</li>
				<li>
					<a href="/rules/skip-link/">
						<code>skip-link</code>
					</a>
				</li>
			</ul>
			<p>
				Eine responsive Seite kann bei einer Breite Text abschneiden oder ein Ziel verkleinern und bei
				einer anderen nicht. Text, der gemessen wird, bevor seine Webfont geladen ist, hat eine andere
				Breite.
			</p>
			<p>
				Das Ergebnis hält beides in <code>engine.environment</code> fest (siehe{" "}
				<a href="/results-reports/output-schema/">Ausgabeschema</a>). Die Befunde dieser Regeln
				wiederholen ihren Viewport und nennen, was gemessen wurde: wie weit Text über den Rand
				hinausging, wie groß ein Ziel ist und wie nah sein Nachbar liegt. So lässt sich ein Befund,
				der zwischen Läufen abweicht, auf die Bedingungen zurückführen.
			</p>
			<p>
				Scannen Sie bei jeder Breite, die Ihnen wichtig ist, und warten Sie vor dem Scan, bis die
				Seite fertig ist. <code>waitForPageReady()</code> wartet auf das load-Ereignis, die Webfonts
				und die Bilder.{" "}
				<a href={`${core}/docs/INTEGRATION.md#waiting-for-the-page-before-a-scan`}>
					<code>INTEGRATION.md</code>
				</a>{" "}
				auf GitHub zeigt, wie es vor einem Scan aufgerufen wird. Das Ergebnis hält in{" "}
				<code>engine.environment</code> fest, ob noch Schriften oder Bilder geladen wurden.
			</p>

			<h3>Ein Stylesheet von einem anderen Ursprung lässt sich von der Seite aus nicht lesen</h3>
			<p>
				Das Skript einer Seite kann die Regeln eines Stylesheets, das ein anderer Ursprung
				ausliefert, etwa ein CDN oder ein Schriftendienst, nicht auflisten. Daher fragt{" "}
				<code>css-orientation-lock</code> dazu nach (<code>STYLESHEETS_NOT_READABLE</code>), und{" "}
				<code>css-hidden-focus</code> und <code>css-focus-indicator-suppressed</code> sehen keine
				Fokusregel darin.
			</p>
			<p>
				Übergeben Sie seinen Text in <code>engineOptions.styleSheetTexts</code>.{" "}
				<code>preloadStyleSheets()</code> lädt die, die der Server freigibt (CORS). Ein Werkzeug, das
				den Browser steuert, kann die übrigen von außerhalb der Seite laden. Siehe{" "}
				<a href={`${core}/docs/INTEGRATION.md#style-sheets-from-another-origin`}>
					<code>INTEGRATION.md</code>
				</a>{" "}
				auf GitHub.
			</p>

			<h3>Verborgener Inhalt bleibt standardmäßig außen vor</h3>
			<p>
				Diese werden <strong>standardmäßig von der Regelauswertung ausgeschlossen</strong>:
			</p>
			<ul>
				<li>
					<code>&lt;dialog&gt;</code> und andere Elemente, die das Standard-Stylesheet des Browsers
					ausblendet (kein <code>open</code>-Attribut, laut Spezifikation{" "}
					<code>display: none</code>);
				</li>
				<li>
					jeder andere Teilbaum, der über <code>display:none</code>, <code>visibility:hidden</code>,{" "}
					<code>[hidden]</code> oder ein geschlossenes <code>&lt;details&gt;</code> verborgen ist;
				</li>
				<li>
					ein <code>[inert]</code>-Teilbaum. Regeln zum Aussehen von Inhalt, etwa Kontrast und
					Textabstand, beurteilen ihn weiterhin, da er gezeichnet wird.
				</li>
			</ul>
			<p>
				Das ist ein bewusster Standard (<code>engineOptions.includeHiddenElements: false</code>), kein
				Versehen. Verborgener Inhalt ist für assistive Technologien und die Tastatur erst erreichbar,
				wenn er angezeigt wird. Einen Markup-Fehler darin standardmäßig zu melden, wäre daher oft nur
				Rauschen.
			</p>
			<p>
				Setzen Sie <code>engineOptions.includeHiddenElements: true</code>, um verborgene und
				eingeklappte Teilbäume trotzdem auszuwerten. Zum Beispiel, um eine kaputte ARIA-ID-Referenz
				zu finden, bevor ein Dialog je geöffnet wird. Die Option und genau welche Mechanismen zum
				Verbergen sie abdeckt, beschreibt{" "}
				<a href="/configuration/engine-options/">Engine-Optionen</a>.
			</p>

			<h3>
				Ein <code>aria-details</code>, das verborgenen Inhalt nennt, wird nicht gemeldet
			</h3>
			<p>
				<a href="/rules/aria-valid-attr-value/">
					<code>aria-valid-attr-value</code>
				</a>{" "}
				prüft, dass die ID ein Element nennt, nicht, dass das Element angezeigt wird.
			</p>
			<p>
				Chromium lässt die Beziehung aus seinem Accessibility Tree heraus, solange das Element
				verborgen ist, und nimmt sie wieder auf, sobald es angezeigt wird. Details, die sich auf
				Anforderung öffnen, werden also angesagt, wenn sie offen sind, und mehr verlangt WCAG nicht.
				Um die Beziehung so zu prüfen, wie assistive Technologien sie bekommen, scannen Sie die Seite
				mit angezeigten Details.
			</p>

			<h3>Ein Scan bei geöffnetem modalem Dialog sieht den Dialog, nicht die Seite</h3>
			<p>
				Ein mit <code>showModal()</code> geöffneter <code>&lt;dialog&gt;</code> macht den Rest des
				Dokuments inert. Browser geben assistiven Technologien nur den Dialog.
			</p>
			<p>
				Ein Dialog, der mit dem Attribut <code>open</code> oder mit <code>show()</code> geöffnet
				wurde, ist nicht modal, auch mit <code>aria-modal="true"</code>. Die Seite dahinter bleibt
				erreichbar, und die Engine beurteilt sie.
			</p>
			<p>
				Die Engine folgt dem modalen Dialog. Inhalt dahinter bleibt bei jeder Regel außen vor, wie
				anderer verborgener Inhalt, und erhält keinen Fokus. Von mehreren modalen Dialogen wird nur
				der oberste beurteilt.
			</p>
			<p>
				Die Regeln zur Struktur der Seite selbst melden <code>notApplicable</code>, da der Scan diese
				Struktur nicht sehen kann:
			</p>
			<ul>
				<li>
					<a href="/rules/page-has-heading-one/">
						<code>page-has-heading-one</code>
					</a>
				</li>
				<li>
					<a href="/rules/landmark-one-main/">
						<code>landmark-one-main</code>
					</a>
				</li>
				<li>
					<a href="/rules/bypass-blocks-present/">
						<code>bypass-blocks-present</code>
					</a>
				</li>
				<li>
					<a href="/rules/region/">
						<code>region</code>
					</a>
				</li>
			</ul>
			<p>Scannen Sie die Seite mit geschlossenem Dialog erneut, um zu beurteilen, was dahinter liegt.</p>
			<p>
				Ein eigenes Modal, ein angezeigtes Element mit <code>role="dialog"</code> oder{" "}
				<code>role="alertdialog"</code> und <code>aria-modal="true"</code>, macht diese
				Strukturregeln ebenfalls <code>notApplicable</code>. <code>aria-modal</code> macht nichts
				inert, daher beurteilen alle anderen Regeln die Seite dahinter weiterhin.
			</p>
			<p>
				Ein eigenes Modal ohne <code>aria-modal="true"</code> wird nur über das <code>inert</code>{" "}
				oder <code>aria-hidden</code> behandelt, das die Seite auf den Rest setzt. Das verbirgt die
				Seite, teilt den Strukturregeln aber nicht mit, dass ein Dialog offen ist.
			</p>
			<p>
				Ein modaler Dialog in einem offenen Shadow Root zählt wie einer im Dokument. Einer in einem
				geschlossenen Shadow Root lässt sich nicht finden.
			</p>
			<p>
				jsdom hat keinen Top Layer und kann keinen modalen Dialog öffnen, unter jsdom liegt also
				nichts hinter einem. Dasselbe Markup erhält dieselben Ergebnisse wie im Browser (core 1.16.0
				oder neuer).
			</p>
			<p>
				Ein jsdom-Test, der <code>showModal()</code> nachbildet, indem er <code>open</code> und{" "}
				<code>aria-modal="true"</code> auf den Dialog setzt, setzt{" "}
				<a href="/configuration/engine-options/">
					<code>engineOptions.assumeModal: true</code>
				</a>
				. Ein solcher Dialog gilt dann als modal.
			</p>

			<h3 id="framed-documents">Ein in einem Frame angezeigtes Dokument wird nicht als eigene Seite beurteilt</h3>
			<p>
				In einem Frame sind die Regeln zur Seite <code>notApplicable</code>:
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
					<code>page-has-heading-one</code>, <code>landmark-one-main</code>,{" "}
					<code>bypass-blocks-present</code>, <code>region</code>.
				</li>
			</ul>
			<p>
				Die Seite um den Frame hat den Titel, die Sprache und die Landmarks, die Menschen nutzen. Ein
				Browser ignoriert das Viewport-<code>&lt;meta&gt;</code> eines Dokuments in einem Frame.
			</p>
			<p>
				Ein Test-Runner, der die getestete Seite in einem eigenen Frame anzeigt, setzt{" "}
				<code>engineOptions.topLevelDocument: true</code>, damit diese Seite als die Seite beurteilt
				wird. <a href="/getting-started/cypress/">@surea11y/cypress</a> tut das.
			</p>
			<p>
				<code>runa11yCoreAcrossFrames</code> liest einen Frame unter <code>aria-hidden="true"</code>{" "}
				als aria-hidden-Inhalt und einen unter <code>[inert]</code> als inerten Inhalt, bei denen nur
				beurteilt wird, wie Inhalte aussehen. Einen Frame hinter einem offenen modalen Dialog lässt es
				weg.
			</p>
			<p>
				Ein Binding, das Frames einzeln scannt, setzt <code>embeddedAriaHidden</code> und{" "}
				<code>embeddedInert</code> selbst. Siehe{" "}
				<a href="/configuration/engine-options/">Engine-Optionen</a>. Das erfordert core 1.15.0 oder
				neuer.
			</p>

			<h2>Unter jsdom</h2>
			<p>
				jsdom berechnet kein Layout und hat eigene Lücken und Fehler. Wo sie ein Urteil ändern würden,
				umgeht die Engine sie oder fragt nach, statt zu raten. Scannen Sie eine Seite, die von einem
				dieser Punkte abhängt, in einem echten Browser.
			</p>

			<h3>jsdom hat keine Popover</h3>
			<p>
				Es bringt die HTML-Regel mit, die ein geschlossenes <code>[popover]</code> verbirgt, aber kein{" "}
				<code>showPopover()</code>, und liest <code>:popover-open</code> uneinheitlich.
			</p>
			<p>
				Wo das DOM kein <code>showPopover</code> hat, behandelt die Engine jedes{" "}
				<code>[popover]</code> außer einem geöffneten <code>&lt;dialog&gt;</code> als geschlossen und
				verborgen, sein Inhalt wird also nicht geprüft. Auch ein Popover, das das CSS der Seite
				sichtbar hält, wird unter jsdom nicht geprüft.
			</p>
			<p>
				Im Browser liest die Engine, was angezeigt wird. Um den Inhalt eines Popovers zu prüfen,
				scannen Sie die Seite in einem Browser mit geöffnetem Popover.
			</p>

			<h3>
				Text aus CSS-<code>content</code> benennt nichts
			</h3>
			<p>
				jsdom berechnet keinen Style für <code>::before</code> und <code>::after</code>. Ein Button
				oder Link, dessen einziger Text generiert ist (<code>content: "Save"</code>,{" "}
				<code>content: attr(data-label)</code>), hat im Browser einen Namen und unter jsdom keinen.
			</p>
			<p>
				Dort lassen <code>button-name-present</code>, <code>link-name-present</code> und die anderen
				Namensregeln ihn fehlschlagen. Scannen Sie solche Seiten im Browser.
			</p>

			<h3 id="jsdom-font-size">jsdom 29 und älter behalten eine Schriftgröße so, wie sie geschrieben ist</h3>
			<p>
				Ein Browser meldet eine berechnete Schriftgröße in px, jsdom 31 ebenso. jsdom 29 behält ein Schlüsselwort oder ein{" "}
				<code>calc()</code> so, wie es geschrieben ist.
			</p>
			<p>
				Die Engine liest die Schlüsselwörter mit den Größen eines Browsers bei einem Standard von
				16px (<code>xx-large</code> ist 32px) und <code>calc()</code> aus Längen und Zahlen. So wird
				großer Text wie im Browser erkannt.
			</p>
			<p>
				<code>larger</code> und <code>smaller</code>, die von der Größe des Elternelements abhängen,
				werden unter jsdom 29 nicht aufgelöst. Solcher Text wird am Verhältnis für normalen Text
				gemessen, und seine Meldung gibt seine Größe mit 0px an. Ein Browser und jsdom 31 lösen beide auf.
			</p>

			<h3>Die eigenen Stylesheets eines Shadow Root werden ignoriert</h3>
			<p>
				Bestätigt in jsdom 29.1.1: Weder ein <code>&lt;style&gt;</code> in einem Shadow Root noch
				seine <code>adoptedStyleSheets</code> erreichen den berechneten Style der Elemente darin.
				Unter jsdom werden dort gesetzte Farben, Größen und <code>display: none</code> oder{" "}
				<code>visibility: hidden</code> also nicht gesehen.
			</p>
			<p>
				Die Regeln beurteilen den Inhalt einer Komponente dann wie ungestylt. Kontrast wird an
				Standardfarben gemessen, und Inhalt, den ihr CSS verbirgt, wird als angezeigt beurteilt. Die
				einzige Ausnahme ist die Farbe eines Links, die die Kontrast-Helfer selbst aus den
				Stylesheets des Shadow Root ermitteln.
			</p>
			<p>Scannen Sie Seiten aus gestylten Web Components im Browser.</p>

			<h3>
				Das berechnete <code>text-shadow</code> hängt davon ab, was vorher gelesen wurde
			</h3>
			<p>
				Bestätigt in jsdom 29.1.1: Der Wert, den jsdom für ein Element liefert, kann sich von einem
				Lesen zum nächsten ändern. Das gilt über jeden Accessor und aus einer frisch angeforderten{" "}
				<code>CSSStyleDeclaration</code>.
			</p>
			<p>
				Bei den meisten Elementen ist das erste Lesen der deklarierte Wert und ein späteres ein
				falsches „kein Schatten“.
			</p>
			<p>
				Bei einem <code>button</code>, <code>input</code>, <code>select</code> oder{" "}
				<code>textarea</code> in einem Element mit Schatten ist es umgekehrt. Das erste Lesen liefert
				keinen Schatten, ein späteres den geerbten. Ein Browser zeichnet diesen Schatten nie: Sein
				eigenes Stylesheet gibt Bedienelementen <code>text-shadow: none</code>.
			</p>
			<p>
				Die Engine liest <code>text-shadow</code> jedes Elements einmal pro Scan und behält ihn (siehe{" "}
				<code>__textShadowInfoEl</code> in <code>src/core/contrast-helpers.js</code>). Unter jsdom
				nimmt sie den eines Formularelements aus den eigenen Regeln der Seite: seinem style-Attribut
				oder einer passenden Regel (<code>inherit</code> nimmt den des Elternelements). Ohne beides
				nimmt sie keinen.
			</p>
			<p>
				So liest ein Scan dieselben Schatten wie Chromium und ein zweiter Scan desselben DOM dieselben
				wie der erste. Wo sich ein Stylesheet oder Selektor nicht lesen lässt, wird der berechnete
				Wert des Formularelements wie bei jedem Element gelesen.
			</p>
			<p>
				Der Fehler tritt nur auf, wenn Sie <code>getComputedStyle(el).textShadow</code> selbst mehr als
				einmal am selben von jsdom geparsten Element lesen. Ein echter Browser hat diesen Fehler
				nicht.
			</p>

			<h3>Ein zweiter Scan desselben DOM kann einen Style verlieren, der eine Kurzschreibweise überschreibt</h3>
			<p>
				jsdom behält den berechneten Style eines Elements nach dem ersten Lesen, bis sich das DOM das
				nächste Mal ändert. Der Kopie, die es aus diesem Cache zurückgibt, fehlt eine
				Einzeleigenschaft, die eine Kurzschreibweise aus einer weniger spezifischen Regel
				überschreibt.
			</p>
			<p>
				Mit <code>{"*{background:#888}"}</code> und{" "}
				<code>style="background-image:url(hero.png)"</code> liefert das erste Lesen das Bild und jedes
				weitere <code>none</code>.
			</p>
			<p>
				Ein Scan behält den zuerst gelesenen Style und ist daher nicht betroffen. Aber ein zweiter
				Scan desselben unveränderten DOM kann das Bild übersehen und Text bestehen lassen, zu dem der
				erste nachgefragt hat (<code>contrast-computable</code>).
			</p>
			<p>
				Scannen Sie ein frisch geparstes DOM, oder ändern Sie das DOM zwischen den Scans, was den
				Cache von jsdom leert. <code>@surea11y/core/testing</code> tut das für seinen eigenen zweiten
				Scan. Ein echter Browser hat diesen Fehler nicht.
			</p>

			<h3 id="jsdom-synchronous-loop">
				jsdom behält jede Seite, die in einem synchronen Durchlauf erzeugt wurde, bis die Event-Loop
				weiterläuft
			</h3>
			<p>
				Bestätigt in jsdom 29.1.1: Ein neues <code>JSDOM</code> stellt seine Arbeit für{" "}
				<code>DOMContentLoaded</code> und <code>load</code> als Promise-Jobs ein. Diese halten das
				Dokument und sein Fenster fest, bis sie laufen, und sie laufen erst, wenn der Code, der es
				erzeugt hat, die Kontrolle abgibt. <code>window.close()</code> gibt sie nicht frei.
			</p>
			<p>
				Scans nacheinander in einer einfachen <code>for</code>-Schleife, ohne <code>await</code>{" "}
				dazwischen, halten daher jede Seite am Leben. Mit <code>runa11yCoreOnHtml</code> auf Seiten von
				75 KB sind das etwa 80 MB pro Scan, bis Node der Speicher ausgeht. Core hält nichts davon.
			</p>
			<p>
				Geben Sie zwischen den Scans die Kontrolle ab,{" "}
				<code>{"await new Promise((r) => setImmediate(r))"}</code>, und der Speicher bleibt gleich: 20
				Scans derselben Seite blieben bei etwa 210 MB. Ein Test-Runner gibt zwischen Tests die
				Kontrolle ab, das betrifft also eine Schleife innerhalb eines Tests oder ein Skript.
			</p>

			<h3>Die Scan-Dauer wächst mit dem Quadrat der DOM-Tiefe, nicht mit der Anzahl der Elemente</h3>
			<p>
				jsdom löst geerbtes CSS auf, indem es bei jedem Aufruf von <code>getComputedStyle</code> die
				Kette der Vorfahren eines Elements durchläuft. Ein Aufruf pro Element kostet also
				O(Elemente x Tiefe).
			</p>
			<p>
				Gemessen mit jsdom 29.1.1 ohne jeglichen Engine-Code: 4000 Elemente in einer Kette brauchen
				allein für <code>getComputedStyle</code> 8,3 s, gegenüber 0,25 s für dieselben 4000 als
				Geschwister.
			</p>
			<p>
				Die Engine liest die Vorfahren jedes Elements bis zur Wurzel, einmal pro Scan, auch wenn die
				Kontrastregeln jeden Text gegen jeden Hintergrund darüber messen. Der größte Teil der Zeit
				entfällt weiterhin auf jsdom.
			</p>
			<p>
				jsdom löst einen geerbten Wert außerdem auf, indem es rekursiv die Elemente darüber
				hinaufsteigt. Das erschöpft etwa tausend Ebenen tief den Stack. Die Engine liest eine
				Eigenschaft eines Elements, das mehr als 100 Ebenen tief liegt, erst, nachdem die Elemente
				darüber aufgelöst sind, sodass jeder Scan denselben Wert liest.
			</p>
			<p>
				Betroffen sind <code>runDomRulesInPage</code> und alles, was darauf aufbaut, einschließlich{" "}
				<code>@surea11y/test-matchers</code>. Ein echter Browser berechnet geerbte Styles nativ und
				zeigt dieses Verhalten nicht. Komponenten-Frameworks verschachteln üblicherweise 100 bis 300
				Ebenen tief, was problemlos schnell ist. Spürbar wird es ab etwa 1000.
			</p>

			<h3>Die Scan-Dauer wächst auch mit der Größe des Stylesheets</h3>
			<p>
				jsdom berechnet einen Style, indem es jede CSS-Regel gegen das Element abgleicht. Die Engine
				ändert das DOM während eines Scans nicht, daher wird jedes Element einmal berechnet, aber
				dieses eine Mal kostet O(Regeln).
			</p>
			<p>
				Auf einer gespeicherten Nachrichtenseite (7.916 Elemente, 2.683 CSS-Regeln, jsdom 29.1.1)
				braucht die erste Berechnung von 5.735 Elementen etwa 224 s eines Scans von 243 s. Das sind
				die Kosten von jsdom. Ein echter Browser berechnet dieselbe Seite in einem Bruchteil einer
				Sekunde.
			</p>
			<p>
				jsdom setzt außerdem Custom Properties nicht ein, daher ist eine mit <code>var()</code>{" "}
				gesetzte Farbe dort nicht lesbar. Zum Text oder Hintergrund wird nachgefragt (
				<code>contrast-computable</code>), statt ihn zu messen. Verwenden Sie für große
				Produktionsseiten einen echten Browser.
			</p>

			<h3 id="jsdom-contrast-asks">
				Kontrast wird nicht gemessen, wo sich der Hintergrund nur mit einem Layout platzieren lässt;
				zum Text wird nachgefragt
			</h3>
			<p>
				jsdom hat keine Geometrie, und die Engine schätzt keine. Siehe die Kontrast-Richtlinie in{" "}
				<a href={`${core}/docs/RULE_AUTHORING.md#87-contrast-edge-cases`}>
					<code>RULE_AUTHORING.md</code>
				</a>{" "}
				auf GitHub.
			</p>
			<p>
				<code>contrast-computable</code> fragt nach (<code>BACKGROUND_OVERLAP</code>, mit{" "}
				<code>blockerNoLayout</code> und einer Meldung, dass kein Layout zum Messen da war), bei:
			</p>
			<ul>
				<li>
					SVG-Text, der nach einer Form in seinem <code>&lt;svg&gt;</code> gezeichnet wird, die füllt
					oder eine Kontur hat und gezeichnet wird (nicht durch <code>display</code> oder{" "}
					<code>visibility</code> verborgen, als Attribut oder in CSS), auch ein{" "}
					<code>&lt;rect&gt;</code>, das den Text zu bedecken scheint. Im Browser wird ein deckendes{" "}
					<code>&lt;rect&gt;</code>, <code>&lt;circle&gt;</code> oder <code>&lt;ellipse&gt;</code>, das
					den ganzen Text bedeckt, aus dem Layout gemessen.
				</li>
				<li>
					Text, dessen eigenes Element oder das Element, das ihm seinen Hintergrund gibt (der nächste
					Vorfahr mit einem eigenen deckenden Hintergrund), ein <code>::before</code> oder{" "}
					<code>::after</code> hat, dem die Stylesheets Inhalt, eine Position <code>absolute</code>{" "}
					oder <code>fixed</code> und einen Hintergrund geben und das sie nicht verbergen (
					<code>display: none</code>, <code>visibility: hidden</code>).
				</li>
			</ul>
			<p>
				Im zweiten Fall werden Größe und Versätze des Pseudo-Elements nicht gelesen, daher macht auch
				ein kleines Eck-Badge an diesen Elementen den Text zu einer Frage. Ein Pseudo-Element an einem
				anderen Vorfahren dazwischen wird nicht betrachtet. Text in einem Overlay-Host ohne eigenen
				Hintergrund wird gegen den Hintergrund dahinter gemessen, was falsch sein kann.
			</p>
			<p>Im Browser wird die Box des Pseudo-Elements gemessen.</p>

			<h3 id="jsdom-link-underline">Unter jsdom 29 und älter lässt link-line-contrast die meisten unterstrichenen Links aus</h3>
			<p>
				jsdom 29 liefert <code>text-decoration-line: none</code> für einen Link, der standardmäßig oder über die Kurzschreibweise <code>text-decoration</code> unterstrichen ist, und eine Unterstreichung für einen, den ein Stylesheet auf <code>none</code> setzt. <a href="/rules/link-line-contrast/"><code>link-line-contrast</code></a> kann nicht erkennen, ob ein solcher Link eine Linie hat, und meldet ihn daher nicht. Ein Browser und jsdom 31 berechnen beides.
			</p>

			<h3 id="jsdom-currency-sign">Unter jsdom 29 und älter wird ein Währungszeichen in einem Flex- oder Grid-Element, einem Float oder einer positionierten Box mit dem Text daneben gelesen</h3>
			<p>
				Ein Browser berechnet das <code>display</code> eines Flex- oder Grid-Elements, eines Floats
				und einer absolut positionierten Box als Block. Ein Zeichen dort steht also nicht auf
				derselben Zeile wie die Ziffern daneben, und{" "}
				<a href="/rules/symbol-graphic-contrast/">
					<code>symbol-graphic-contrast</code>
				</a>{" "}
				beurteilt es als Grafik.
			</p>
			<p>
				jsdom 29 berechnet kein solches <code>display</code>, und die Engine leitet keine Boxen aus{" "}
				<code>flex</code>, <code>grid</code>, <code>float</code> oder <code>position</code> ab. Nur
				Block-Elemente, <code>&lt;br&gt;</code> und der Text eines Links (außer wenn sein nächstes
				Zeichen eine Ziffer ist) beenden einen Abschnitt.
			</p>
			<p>
				Daher ist <code>{'<div style="display:flex"><span>$</span><span>45.00</span></div>'}</code>{" "}
				dort Text und wird von <code>contrast-minimum</code> am Verhältnis für Text gemessen. jsdom 31
				berechnet diese Boxen wie ein Browser als Block. Scannen Sie im Browser oder unter jsdom 31,
				um die Antwort des Layouts zu erhalten.
			</p>

			<h3 id="jsdom-layered-css">Unter jsdom 29 und älter wird geschichtetes und bedingtes CSS darauf angewendet, was ein Element verbirgt, mit den Medien von jsdom</h3>
			<p>
				<code>getComputedStyle</code> von jsdom 29 liest keine Regel innerhalb von <code>@layer</code>,{" "}
				<code>@supports</code> oder <code>@container</code>. Daher verbargen <code>hidden</code> und{" "}
				<code>sr-only</code> auf einer Seite mit Tailwind v4 dort nichts.
			</p>
			<p>
				Die Engine wendet diese Regeln selbst auf die Eigenschaften an, die sie liest, um zu
				erkennen, ob ein Element angezeigt wird (core 1.16.0 oder neuer). Sie nimmt{" "}
				<code>@media</code> so, wie jsdom es tut: Nur <code>all</code> und <code>screen</code> gelten.
			</p>
			<p>
				Eine Regel unter <code>(width &gt;= 48rem)</code> zählt also in einer Ebene so wenig wie
				außerhalb. Tailwinds <code>hidden md:block</code> bleibt unter jsdom verborgen, wo ein
				Desktop-Browser es zeigt.
			</p>
			<p>
				<code>@supports</code> gilt für jeden Eigenschaftstest und für ein <code>selector()</code>,
				das sich parsen lässt. <code>@container</code> gilt nicht. Ein Wert <code>revert</code>,{" "}
				<code>revert-layer</code> oder <code>var()</code> belässt den von jsdom. Andere Eigenschaften,
				darunter Farben, sind weiterhin die von jsdom.
			</p>
			<p>
				jsdom 31 wendet <code>@layer</code>, <code>@supports</code> und <code>@media</code> selbst an
				und misst Breitenabfragen an seinem Fenster (standardmäßig 1024px breit). Die Engine
				überlässt sie ihm.
			</p>
			<p>Scannen Sie eine Seite, die je nach Viewport ändert, was sie zeigt, im Browser.</p>

			<h3>Die Farbe eines Links wird aus den Regeln der Seite ermittelt</h3>
			<p>
				jsdom ordnet sein eigenes <code>{":link { color: #0000EE }"}</code> mit den Regeln der Seite
				nur nach Spezifität ein. Daher unterliegt ihm das <code>{"a { color: #fff }"}</code> einer
				Seite, wo ein Browser die Regel der Seite anwendet.
			</p>
			<p>
				Unter jsdom ermittelt die Engine die Farbe eines Links und des Texts darin aus den Regeln der
				Seite, wie es die Kaskade eines Browsers tut. Ein Link, den keine Regel der Seite färbt,
				behält die Linkfarbe des Browsers. Ein Link gilt als nicht besucht.
			</p>
			<p>
				Wo das nicht geht, wird zum Text nachgefragt (<code>contrast-computable</code>,{" "}
				<code>FOREGROUND_UNPARSABLE</code>), statt ihn im Blau von jsdom zu messen. Das betrifft ein
				Stylesheet, das sich nicht lesen lässt, ein <code>var()</code> oder eine Regel unter{" "}
				<code>@supports</code>, <code>@layer</code>, <code>@container</code> oder in einer anderen
				verschachtelt.
			</p>
			<p>Im Browser wird die berechnete Farbe gelesen, wie sie ist.</p>

			<h3>
				Text wird nach seinem berechneten <code>font-size</code> beurteilt
			</h3>
			<p>
				Im Browser beurteilen die Kontrastregeln und <code>p-as-heading</code> Text in der Größe, in
				der er gezeichnet wird. Das schließt CSS-<code>zoom</code>, eine gleichmäßige Skalierung per
				Transform, eine SVG-Transformation und <code>font-size-adjust</code> ein, Letzteres aus den
				Metriken der Schrift selbst. (<code>font-size: 24px; font-size-adjust: 0.3</code> zeichnet
				Arial bei etwa 14px, was kein großer Text ist.)
			</p>
			<p>
				jsdom berechnet kein Layout und liest keine Schrift, daher wird <code>font-size</code> dort
				genommen, wie es ist. Scannen Sie eine Seite, die ihren Text so skaliert, im Browser.
			</p>

			<h3>Text wird in den Farben des Schemas der Seite gemessen, wo sie sich ermitteln lassen</h3>
			<p>
				jsdom berechnet die Farben des hellen Schemas und wendet keine{" "}
				<code>prefers-color-scheme</code>-Regel an.
			</p>
			<p>
				Auf einer dunkel gezeichneten Seite (<code>color-scheme: dark</code> an der Wurzel oder in{" "}
				<code>&lt;meta name="color-scheme"&gt;</code>) nimmt Text, den das Schema färbt, die Farben
				des dunklen Schemas an (die von Chromium). Eine als <code>light-dark()</code>,{" "}
				<code>CanvasText</code>, <code>LinkText</code> oder <code>Canvas</code> angegebene Textfarbe
				wird für dunkel ermittelt.
			</p>
			<p>
				Zu Text, dessen Farben in diesem Schema sich nicht ermitteln lassen, wird nachgefragt, statt
				ihn in den hellen Farben zu messen: <code>contrast-computable</code> mit{" "}
				<code>COLOR_SCHEME_NOT_RENDERED</code>, <code>link-in-text-block</code> mit{" "}
				<code>COLOR_NOT_COMPUTABLE</code>. Im Browser sind die Farben die, die er zeichnet.
			</p>

			<h2 id="rules-that-change-the-page">Prüfungen, die die Seite verändern, im Browser</h2>
			<p>
				In einem echten Browser verändern einige Regeln die Seite für die Dauer ihrer Prüfung, um zu
				messen, was der Browser zeichnet. Die eigenen Skripte der Seite können darauf reagieren.
			</p>

			<h3>Was die Regeln verändern</h3>
			<ul>
				<li>
					<code>css-hidden-focus</code> fokussiert Elemente wie die Tastatur und schaltet Übergänge an
					dem Element ab, das es misst.
				</li>
				<li>
					<code>aria-hidden-focus</code> fokussiert ein Element in einem <code>aria-hidden</code>
					-Teilbaum, um zu sehen, ob die Seite den Fokus sofort wegbewegt (ein Wächterelement einer
					Fokusfalle).
				</li>
				<li>
					<code>text-spacing-content-loss</code> fügt ein Stylesheet mit den Abständen aus WCAG 1.4.12
					hinzu.
				</li>
				<li>
					<code>focus-not-obscured-minimum</code> und <code>-enhanced</code> scrollen die Seite so,
					dass ein Element unter einer fixierten oder sticky positionierten Box liegt, um dort einen
					Hit-Test auszuführen.
				</li>
				<li>
					Die Kontrastregeln fügen einen leeren Frame hinzu, einen pro Scan, um die eigenen Farben
					des Browsers für einen Platzhalter oder ein Aufklapp-<code>&lt;select&gt;</code> zu lesen.
				</li>
				<li>
					Sie fügen außerdem ein verborgenes Element hinzu, mit dem sie eine Farbe, eine Schrift oder
					die Canvas messen, und entfernen es sofort wieder.
				</li>
			</ul>
			<p>
				Auf einer Seite, die das Scrollen verhindert, etwa einer, deren <code>scrollTo</code> nichts
				tut, lässt sich kein Hit-Test ausführen. Zu jeder fixierten oder sticky positionierten Box wird
				dann ohne Tendenz nachgefragt, mit <code>notScrolled: true</code>.
			</p>
			<p>
				Die Ereignisse <code>scroll</code> und <code>scrollend</code>, die der Browser für dieses
				Scrollen auslöst, werden von den Listenern der Seite ferngehalten. Nur ein Capture-Listener,
				den die Seite vor dem Scan am Fenster registriert hat, erhält sie. Ein Widget, das eine Seite
				beim ersten Scrollen lädt, bleibt also ungeladen.
			</p>
			<p>
				Der Frame der Kontrastregeln liegt in einem geschlossenen Shadow Root eines verborgenen{" "}
				<code>&lt;surea11y-probe&gt;</code>-Elements am Ende von <code>&lt;html&gt;</code>, sodass
				keine Regel ihn findet. Sein <code>load</code>-Ereignis verlässt den Shadow Root nicht und
				erreicht daher keinen Listener der Seite, auch keinen Capture-Listener.
			</p>
			<p>
				Ein <code>MutationObserver</code> der Seite sieht diese Hinzufügungen: den Container des Frames
				einmal, hinzugefügt und entfernt, und das <code>&lt;style&gt;</code> von{" "}
				<code>text-spacing-content-loss</code>, hinzugefügt und entfernt. Er wird mit diesen Einträgen
				aufgerufen, sobald der Scan zurückkehrt. Ein Skript, das auf jede Änderung im Dokument
				reagiert, etwa neu rendert oder seine Knoten zählt, läuft dann.
			</p>
			<p>
				Der Scan setzt außerdem jede laufende Animation für die Dauer der Regeln auf einen festen
				Punkt: eine endliche an ihr Ende, eine endlose an ihren Anfang. So wird ein Einblenden im
				Endzustand gemessen. Das gilt auch für Animationen von Elementen in offenen Shadow Roots, außer
				wenn <code>includeShadowDom</code> aus ist. Eine Animation in einem geschlossenen Shadow Root
				wird nicht erreicht.
			</p>

			<h3>Was zurückgesetzt wird</h3>
			<p>All das wird zurückgesetzt, bevor die Regel oder der Scan endet:</p>
			<ul>
				<li>der Fokus;</li>
				<li>die Auswahl der Seite und die Einfügemarke, im Dokument und in einem fokussierten Textfeld;</li>
				<li>die Scrollposition;</li>
				<li>style-Attribute;</li>
				<li>Animationen;</li>
				<li>das hinzugefügte Stylesheet und der Frame.</li>
			</ul>
			<p>
				Der Fokus wird in offene Shadow Roots und Frames gleichen Ursprungs verfolgt und dort
				zurückgesetzt. Fokus in einem geschlossenen Shadow Root ist die einzige Stelle, an der das nicht
				ginge. Die Engine sieht nur den Host, und den Fokus wegzubewegen würde verlieren, wo im Root er
				war.
			</p>
			<p>
				Daher probt <code>aria-hidden-focus</code> dann nicht. Der Fokus bleibt, wo er ist, und die
				verborgenen fokussierbaren Elemente werden ohne die Probe beurteilt. Sie werden gemeldet, wie
				sie ohne zu findendes Wächterelement gemeldet würden, nie als solches zur Prüfung
				weitergegeben.
			</p>
			<p>
				Ein fokussiertes Custom Element, dessen Shadow Root die Engine nicht lesen kann, gilt als ein
				solcher Host, auch eines mit <code>tabindex</code>, das selbst fokussiert ist, da sich beides
				nicht unterscheiden lässt. Ebenso ein fokussiertes <code>&lt;div&gt;</code>,{" "}
				<code>&lt;span&gt;</code> oder anderes Element, das einen Shadow Root tragen kann und von sich
				aus keinen Fokus annimmt.
			</p>

			<h3>Was die Skripte der Seite daraufhin tun</h3>
			<p>
				Das lässt sich nicht zurücksetzen. Das Fokussieren eines Elements löst seine{" "}
				<code>focus</code>- und <code>focusin</code>-Handler aus. Ein Karussell springt vielleicht zur
				fokussierten Folie und verschiebt dabei <code>aria-hidden</code>, oder es aktiviert einen
				Button.
			</p>
			<p>
				Die Befunde dieses Scans sind die der Seite, wie sie vorgefunden wurde.{" "}
				<code>aria-hidden-focus</code> liest, welche Teilbäume verborgen sind, und das Markup, das es
				meldet, bevor es irgendetwas fokussiert.
			</p>
			<p>
				Die Seite bleibt aber so, wie ihre Skripte sie hinterlassen haben, daher kann ein zweiter Scan
				derselben Seite etwas anderes finden. Wenn Sie eine Seite scannen, die Sie weiter benutzen,
				oder eine Seite zweimal scannen, laden Sie sie dazwischen neu.
			</p>
			<p>
				Da der Abstand wieder entfernt wird, zeigt ein Screenshot nach dem Scan Text, den{" "}
				<code>text-spacing-content-loss</code> abgeschnitten fand, als passend. Ein solcher Befund nennt
				den Zustand, in dem er entstand (<code>data.details.evidenceState: 'text-spacing'</code>).{" "}
				<code>evidenceState()</code> aus <code>@surea11y/core</code> versetzt die Seite für das Bild
				wieder in diesen Zustand, wie es <code>.screenshots()</code> der Bindings tut.
			</p>

			<h2>In einem echten Browser</h2>
			<p>
				Ein Browser stellt die Seite dar, daher messen diese Regeln, was er zeichnet. Jede misst auf
				eine festgelegte Weise, mit Grenzen.
			</p>

			<h3 id="reflow">Umfluss (1.4.10) wird nur bei der Breite geprüft, die das Kriterium nennt</h3>
			<p>
				<a href="/rules/reflow-horizontal-scroll/">
					<code>reflow-horizontal-scroll</code>
				</a>{" "}
				gilt für eine Seite, die mit 320 CSS-Pixeln Breite oder weniger dargestellt wird. Bei jedem
				breiteren Viewport ist sie <code>notApplicable</code>.
			</p>
			<p>
				Scannen Sie die Seite bei dieser Breite, um den Umfluss zu prüfen: der Viewport eines
				Smartphones, oder ein 320 Pixel breiter Frame, dessen Dokument der Host mit{" "}
				<code>topLevelDocument</code> als die Seite benennt.
			</p>
			<p>
				Die Regel misst seitliches Scrollen und fragt nach dem, was der Rand abschneidet, wo die Seite
				ihre Seiten beschneidet. Ob Inhalt oder eine Funktion verloren geht, wenn ein Menü
				zusammenklappt oder ein Bedienelement sich verschiebt, entscheidet weiterhin eine Person. Siehe{" "}
				<a href={`${core}/docs/LAYOUT_MEASUREMENT.md#reflow`}>
					<code>LAYOUT_MEASUREMENT.md</code>
				</a>{" "}
				auf GitHub.
			</p>
			<p>Vertikaler Text, den 1.4.10 bei 256 Pixeln Höhe misst, wird nicht geprüft.</p>

			<h3 id="resize-text">
				Textgröße ändern (1.4.4) wird auf abgeschnittenen Text nur bei 640 CSS-Pixeln Breite oder
				weniger geprüft
			</h3>
			<p>
				<a href="/rules/resize-text-content-loss/">
					<code>resize-text-content-loss</code>
				</a>{" "}
				gilt für eine Seite, die in einem Viewport von 640 CSS-Pixeln Breite oder weniger dargestellt
				wird, wie ein 1280 Pixel breites Fenster sie bei 200 % Zoom zeigt. Bei jedem breiteren
				Viewport ist sie <code>notApplicable</code>.
			</p>
			<p>
				Scannen Sie die Seite bei dieser Breite: ein 640 Pixel breiter Frame, dessen Dokument der
				Host mit <code>topLevelDocument</code> als die Seite benennt, oder ein Fenster dieser Größe.
			</p>
			<p>
				Die Engine zoomt die Seite nicht und ändert die Größe des Viewports nicht selbst. Das Skript
				einer Seite kann beides nicht, und CSS-<code>zoom</code> auf dem Root würde Media Queries
				nicht so treffen wie der Browser-Zoom.
			</p>
			<p>
				Die Regel fragt nach Text, den eine Box mit verborgenem Überlauf abschneidet oder kürzt
				(Auslassungspunkte, Line Clamp), und scheitert nie. Ob der vollständige Text auf anderem Weg
				angeboten wird, entscheidet eine Person.
			</p>
			<p>
				Nicht gemessen werden Text, den nur der eigene Überlauf des Viewports abschneidet, Text, der
				beim Zoomen nicht wächst, und Bedienelemente, die bei 200 % nicht mehr funktionieren. Siehe{" "}
				<a href={`${core}/docs/LAYOUT_MEASUREMENT.md#resize-text`}>
					<code>LAYOUT_MEASUREMENT.md</code>
				</a>{" "}
				auf GitHub.
			</p>

			<h3>Die Zielgröße wird aus dem Layout ermittelt, nicht durch Hit-Testing</h3>
			<p>
				<a href="/rules/target-size-minimum/">
					<code>target-size-minimum</code>
				</a>{" "}
				ermittelt die Trefferfläche aus dem Layout. Daher:
			</p>
			<ul>
				<li>
					Ziele unterhalb des sichtbaren Bereichs oder in einer scrollenden Box werden ganz gemessen,
					als wären sie in den sichtbaren Bereich gescrollt.
				</li>
				<li>
					Was über ein Ziel gezeichnet wird (ein Overlay, eine feste oder sticky Box), nimmt ihm nichts
					weg.
				</li>
				<li>
					3D-Transformationen, die meisten <code>clip-path</code>-Formen und die abgerundete
					Beschneidung eines Vorfahren werden als umgebende Box gemessen.
				</li>
				<li>
					Links, die nur durch Trennzeichen getrennt sind („<span lang="en">Edit | Delete</span>“) und
					einander zu nahe kommen, werden nachgefragt statt ausgenommen.
				</li>
			</ul>
			<p>
				Unter jsdom ist die Regel <code>notApplicable</code>. Details:{" "}
				<a href={`${core}/docs/LAYOUT_MEASUREMENT.md#target-size`}>
					<code>LAYOUT_MEASUREMENT.md</code>
				</a>{" "}
				auf GitHub.
			</p>

			<h3>Ob Inhalt ein fokussiertes Element verdeckt, wird für fixierte und sticky positionierte Boxen ermittelt</h3>
			<p>
				<a href="/rules/focus-not-obscured-minimum/">
					<code>focus-not-obscured-minimum</code>
				</a>{" "}
				(2.4.11) und{" "}
				<a href="/rules/focus-not-obscured-enhanced/">
					<code>focus-not-obscured-enhanced</code>
				</a>{" "}
				(2.4.12) brauchen einen Browser. Unter jsdom sind sie <code>notApplicable</code> (
				<code>data.reason: 'noLayout'</code>).
			</p>
			<p>
				Im Browser fragen sie, welche Elemente in der Tab-Reihenfolge eine Box mit{" "}
				<code>position: fixed</code> oder <code>sticky</code> verbergen kann, bei dem Fenster, das der
				Scan verwendet, und dem <code>scroll-padding</code> der Seite. Sie bestätigen das per
				Hit-Test an einigen davon. Eine solche Box zählt, wenn sie etwas zeichnet:
			</p>
			<ul>
				<li>einen Hintergrund oder ein Bild;</li>
				<li>
					einen inneren <code>box-shadow</code>, der sie füllt;
				</li>
				<li>
					ein <code>::before</code> oder <code>::after</code> mit Hintergrund, das über ihr positioniert
					ist.
				</li>
			</ul>
			<p>
				Eine fixierte Box in einem Vorfahren, der ihr umgebender Block ist, scrollt mit diesem
				Vorfahren und zählt nicht. Dieser Vorfahr kann ihr umgebender Block sein durch eine
				Transformation, einen Filter, <code>perspective</code>, Containment, einen Container-Typ oder{" "}
				<code>will-change</code>.
			</p>
			<p>Nicht berücksichtigt:</p>
			<ul>
				<li>
					ein Element in einer Box, die selbst scrollt, oder in einer fixierten oder sticky
					positionierten Box;
				</li>
				<li>horizontales Scrollen;</li>
				<li>
					anderer Inhalt, der über einem Element liegt: eine absolut positionierte Box, ein nicht
					modales Pop-up, das nicht fixiert ist;
				</li>
				<li>
					eine Box mit <code>pointer-events: none</code>, durch die der Hit-Test des Browsers
					hindurchgeht;
				</li>
				<li>
					was später erscheint (eine Chat-Blase nach einer Verzögerung) oder bei einer anderen
					Fenstergröße.
				</li>
			</ul>
			<p>
				Auch wer eine Box geöffnet hat, ist nicht zu erkennen. Die Kriterien erlauben Inhalt, den
				Nutzende geöffnet haben und schließen können, ohne den Fokus zu verschieben. Daher wird nach
				einer Box, die ein Bedienelement als aufgeklappt markiert (<code>aria-expanded="true"</code>{" "}
				mit <code>aria-controls</code>), ohne Tendenz gefragt, und nach jeder anderen mit einem
				Hinweis, der das sagt.
			</p>

			<h3>
				<code>text-spacing-content-loss</code> ist auf einer sehr großen Seite mit vielen defekten
				Bildern oder Bildern ohne <code>src</code> langsam
			</h3>
			<p>
				Die Regel fügt die Abstände aus WCAG 1.4.12 als Stylesheet hinzu und misst den Text erneut. Die
				folgende Neuberechnung der Styles ist die von Chromium. Für ein Bild, das statt eines Bildes
				seinen Alternativtext zeigt (eines, dessen <code>src</code> fehlt oder nicht lädt), wächst ihre
				Dauer mit dem Quadrat der Anzahl solcher Bilder.
			</p>
			<p>
				Gemessen: etwa 1,3 s für 4.000 davon, 5,4 s für 8.000. Eine Seite mit einigen Hundert ist
				nicht betroffen.
			</p>
			<p>
				Lassen Sie die Regel bei einem solchen Scan weg (
				<code>{"runOnly.excludeRuleIds: ['text-spacing-content-loss']"}</code> oder{" "}
				<code>engineOptions.rules.exclude</code>), oder den Bereich mit den Bildern (
				<code>excludeSelectors</code>).
			</p>

			<h2>Kontrast</h2>
			<p>
				Wie die Kontrastregeln messen, im Browser und unter jsdom, und wo sie stattdessen nachfragen.{" "}
				<a href={`${core}/docs/LAYOUT_MEASUREMENT.md#contrast`}>
					<code>LAYOUT_MEASUREMENT.md</code>
				</a>{" "}
				auf GitHub erklärt die Messung Schritt für Schritt.
			</p>

			<h3>Im Browser wird Kontrast gegen das gemessen, was unter dem Text gezeichnet wird</h3>
			<p>
				Gemessen wird die Seite, wie sie in diesem Moment ist. Zu Text über einem Bild, über einem Verlauf, von dem nur manche Farben ihm genug Kontrast geben, oder über einer Fläche, die ihn nur teilweise abdeckt, wird nachgefragt (
				<a href="/rules/contrast-computable/">
					<code>contrast-computable</code>
				</a>
				, <code>reasonCode</code> <code>BACKGROUND_OVERLAP</code>), statt ihn zu messen.
			</p>
			<p>
				Text, den eine Box mit <code>overflow: hidden</code> vollständig außer Sicht hält, etwa eine
				Karussellfolie außerhalb ihrer Spur, bleibt außen vor, bis er sichtbar ist. Scannen Sie die
				Seite in diesem Zustand, um ihn zu prüfen.
			</p>
			<p>
				Feste und sticky Boxen über Text werden ignoriert. Unter jsdom wird Text nur gegen seine
				Vorfahren gemessen.
			</p>
			<p>
				Bei einem Scan unter Forced Colors (Windows-Kontrastdesign oder ein emuliertes{" "}
				<code>forced-colors: active</code>) behält die Seite beim Messen ihre eigenen Farben. Die
				Ergebnisse sind also die ohne Forced Colors.
			</p>
			<p>
				Die Ausnahme ist eine Seite, deren eigenes CSS auf Forced Colors reagiert: eine Media Query{" "}
				<code>forced-colors</code> oder eine Systemfarbe wie <code>GrayText</code>. Der Scan meldet das
				in <code>engine.environment.forcedColorsCss</code>.
			</p>
			<p>
				Manchmal kann die Seite ihre eigenen Farben nicht behalten: Eine Content Security Policy
				blockiert das <code>&lt;style&gt;</code> der Engine in einem Browser, der kein Stylesheet
				übernehmen kann. Dann stammen die gemessenen Farben teils vom Browser, und jedes
				Kontrast-Vorkommen sagt das (<code>details.forcedColors</code>).
			</p>

			<h3>Text auf einer Seite ohne Hintergrund wird auf der Leinwand gemessen, wo sie bekannt ist</h3>
			<p>
				Der Browser malt seine Leinwand hinter eine Seite, die keinen deckenden Hintergrund malt. Er
				verwendet die Farbe <code>Canvas</code> des Farbschemas, in dem die Seite gezeichnet wird; das
				entscheidet das <code>color-scheme</code> der Seite.
			</p>
			<p>
				Das ist Weiß für eine Seite, die keines angibt, gleich, was die Person bevorzugt, und die
				dunkle Leinwand für eine, die dunkel gezeichnet wird. Die Kontrastregeln messen Text dort in
				beiden Modi.
			</p>
			<p>
				Nicht gemessen, und von <code>contrast-computable</code> nachgefragt (
				<code>BACKGROUND_NOT_OPAQUE_AT_ROOT</code>):
			</p>
			<ul>
				<li>Text in einem Frame, dessen Leinwand die umgebende Seite durchscheinen lassen kann;</li>
				<li>Text unter Forced Colors, wo die Leinwand die Palette der Person ist.</li>
			</ul>

			<h3>Auf einer Seite mit Hell und Dunkel wird das andere Schema nur gemessen, wo sich die Farben nicht ändern können</h3>
			<p>
				Ein Scan sieht das Schema, das der Browser bevorzugt (jsdom: hell). Text auf der Leinwand wird
				auch im anderen Schema gemessen, außer:
			</p>
			<ul>
				<li>
					wo eine <code>prefers-color-scheme</code>-Regel, ein <code>light-dark()</code>-Wert oder
					eine Systemfarbe, die die Seite setzt, die Textfarbe oder einen Hintergrund dahinter
					erreicht;
				</li>
				<li>wo sich ein Stylesheet nicht lesen lässt;</li>
				<li>
					bei Text, der durch eine Kontur, einen Schatten, <code>::first-line</code> oder ein
					Pseudoelement gezeichnet wird;
				</li>
				<li>bei Text, der über anderer Farbe gemessen wird.</li>
			</ul>
			<p>
				<code>data.details.colorSchemesChecked</code> listet die gemessenen Schemata. Scannen Sie mit
				dem Browser im anderen Schema erneut, um es zu prüfen.
			</p>

			<h3>Generierter Text wird nur im Browser gemessen, und nur dort, wo er sich lesen lässt</h3>
			<p>
				Der Text, den ein <code>content</code> in <code>::before</code> oder <code>::after</code>{" "}
				schreibt, und der <code>::marker</code> eines Listeneintrags werden in Farbe und Schrift des
				Pseudo-Elements gemessen. Marker werden nur an <code>&lt;li&gt;</code> gesucht.
			</p>
			<p>
				Stattdessen nachgefragt (<code>contrast-computable</code>): Inhalt, der sich nicht lesen
				lässt, etwa ein Zähler in einem eigenen <code>@counter-style</code> der Seite; und ein{" "}
				<code>::before</code> oder <code>::after</code>, das ohne eigenen Hintergrund aus dem Fluss
				positioniert ist.
			</p>
			<p>
				Unter jsdom, das keine Styles für Pseudo-Elemente berechnet, bleibt generierter Text außen vor.
			</p>

			<h3>Text und Platzhalter eines Formularfelds werden so gemessen, wie das Feld sie zeichnet, mit Lücken</h3>
			<ul>
				<li>
					Der Text, den ein Browser in ein leeres Datums- oder Zeitfeld zeichnet, sowie Button und
					Dateiname eines Dateifelds werden nicht gemessen.
				</li>
				<li>
					Ein Dropdown-<code>&lt;select&gt;</code> wird so gemessen, wie das geschlossene
					Bedienelement es zeichnet: seine angezeigte Option, in den eigenen Farben des select.
				</li>
				<li>
					Eine andere Option mit eigenen Farben erscheint nur in der Liste, die die Plattform beim
					Öffnen zeichnet. Sie ist <code>cantTell</code> (<code>SELECT_OPTION_COLOR</code>).
				</li>
				<li>
					Ein Platzhalter unter seinem Verhältnis ergibt <code>fail</code> (
					<code>PLACEHOLDER_BELOW_THRESHOLD</code>), wenn die Seite seine Farben gewählt hat. Er
					erfüllt das Verhältnis, wenn alle Farben die des Browsers sind (Technik G148), und ist{" "}
					<code>cantTell</code>, wenn sich das nicht erkennen lässt.
				</li>
				<li>Unter jsdom werden Platzhalter gar nicht gemessen.</li>
			</ul>
			<p>
				Details:{" "}
				<a href={`${core}/docs/LAYOUT_MEASUREMENT.md#form-fields`}>
					<code>LAYOUT_MEASUREMENT.md</code>
				</a>{" "}
				auf GitHub.
			</p>

			<h3>Kontrast wird in sRGB berechnet</h3>
			<p>
				Farben in <code>oklch()</code>, <code>oklab()</code>, <code>lab()</code>, <code>lch()</code>{" "}
				oder <code>color()</code> werden nach sRGB umgerechnet, wie ein Standardbildschirm sie zeigt.
				Das schließt die berechnete Form von <code>color-mix()</code> und relativen Farben ein.
			</p>
			<p>
				Eine Farbe außerhalb von sRGB, etwa ein gesättigtes <code>display-p3</code>-Rot, wird auf
				dessen Rand beschnitten, so wie Chromium sie auf einem sRGB-Bildschirm zeichnet. Ein
				Wide-Gamut-Bildschirm kann diese Farbe gesättigter zeigen, als das Verhältnis annimmt.
			</p>
			<p>
				Eine Hintergrundfarbe, die die Engine nicht umrechnen kann, ein <code>color()</code> in einem
				ihr unbekannten Farbraum, wird nicht als transparent behandelt.{" "}
				<code>contrast-computable</code> fragt zu diesem Text mit dem <code>reasonCode</code>{" "}
				<code>BACKGROUND_UNPARSABLE</code> nach, und die anderen Kontrastregeln lassen ihn aus.
			</p>

			<h2>Die eigenen Skripte der Seite</h2>
			<p>
				Die Engine läuft in der Seite, neben ihren Skripten. Was diese Skripte verändern und was sie
				hinzufügen, ohne eine Spur im Markup zu hinterlassen, begrenzt, was ein Scan lesen kann.
			</p>

			<h3>Die Engine läuft auf den eigenen JavaScript-Built-ins der Seite</h3>
			<p>
				Eine Seite, deren Skripte ein Built-in beschädigen, auf das sich die Engine verlässt, beendet
				den Scan mit einem Fehler mit dem Code <code>PAGE_BUILTINS_BROKEN</code>, der jedes davon
				nennt. Das ist besser als ein Ergebnis, das sich gut liest und falsch ist. Zu den Built-ins
				gehören:
			</p>
			<ul>
				<li>
					<code>Array.prototype.filter</code>, <code>Array.prototype.shift</code>,{" "}
					<code>Array.isArray</code>, <code>Map</code>, <code>WeakMap.prototype.has</code>;
				</li>
				<li>
					<code>JSON.stringify</code>, <code>String.prototype.split</code>,{" "}
					<code>String.prototype.indexOf</code>, <code>RegExp.prototype.test</code>;
				</li>
				<li>
					<code>Math.round</code>, <code>Math.max</code> mit mehr als zwei Werten,{" "}
					<code>parseFloat</code>, <code>parseInt</code>;
				</li>
				<li>
					<code>URL</code>, <code>NodeFilter</code> und weitere.
				</li>
			</ul>
			<p>Ebenso endet der Scan bei:</p>
			<ul>
				<li>
					einem Getter, den ein Skript auf <code>Object.prototype</code> gesetzt hat und der einen
					Fehler wirft oder einen Wert liefert (<code>Object.prototype.type</code>);
				</li>
				<li>
					einem Built-in, das so stark beschädigt ist, dass die Prüfung selbst einen Fehler wirft.
					Ihre Liste <code>broken</code> ist dann leer.
				</li>
			</ul>
			<p>
				Ist eines schon beschädigt, bevor das Bundle eingefügt wird (<code>Object.keys</code>), lädt das
				Bundle nicht.
			</p>
			<p>Manche Änderungen halten ihn nicht auf:</p>
			<ul>
				<li>
					Eine Seite, die <code>Object.prototype</code> um <code>then</code> ergänzt, wird wie jede
					andere gescannt.
				</li>
				<li>
					Eine Seite, die <code>Array.from</code> ersetzt, wie es Prototype und MooTools tun, wird
					ebenfalls gescannt (core 1.16.0 oder neuer): Der eigene Code von core verwendet es nicht.
					Eine Regel eines Packs oder eine eigene Regel, die es verwendet, beendet den Scan dort, mit{" "}
					<code>PAGE_BUILTINS_BROKEN</code>, das <code>Array.from</code> nennt, es sei denn, die
					Auswahl lässt die Regel weg.
				</li>
			</ul>
			<p>
				DOM-Methoden, die eine Seite ersetzt (<code>getComputedStyle</code>,{" "}
				<code>querySelectorAll</code>, <code>getBoundingClientRect</code>), werden nicht geprüft:
				Regeln lesen, was sie zurückgeben.
			</p>

			<h3>Per Skript hinzugefügte Event-Listener lassen sich nicht auflisten</h3>
			<p>
				Ein Listener, der mit <code>addEventListener</code> hinzugefügt oder als Eigenschaft gesetzt
				wird (<code>el.onclick = fn</code>), hinterlässt nichts im Markup, und kein Skript kann ihn
				zurücklesen. Die Tastaturregeln (
				<a href="/rules/click-handler-keyboard-operable/">
					<code>click-handler-keyboard-operable</code>
				</a>
				,{" "}
				<a href="/rules/mouse-only-event-handlers/">
					<code>mouse-only-event-handlers</code>
				</a>
				) beurteilen daher nur Inline-Handler-Attribute. Das heißt:
			</p>
			<ul>
				<li>
					Ein fokussierbares <code>role="button"</code>, das seinen Klick-Listener per Skript bekommt,
					wird nicht gemeldet. Nach einem, das keinen Fokus annehmen kann, fragt trotzdem{" "}
					<a href="/rules/widget-keyboard-focusable/">
						<code>widget-keyboard-focusable</code>
					</a>
					.
				</li>
				<li>
					Ein per Skript hinzugefügter Tasten-Listener kann ein Inline-<code>onclick</code> nicht
					entschuldigen.
				</li>
				<li>
					<code>password-paste-enabled</code> kann nicht erkennen, ob ein per Skript hinzugefügter
					Einfüge-Listener den Text zurückgibt, den ein Inline-<code>onpaste</code> verwirft.
				</li>
			</ul>
			<p>
				Installieren Sie den optionalen Listener-Hook (<code>listenerHookScript()</code>), bevor die
				Skripte der Seite laufen. Dann beurteilen die Regeln auch die Listener, die er aufzeichnet. Wo
				er gar keinen Tasten-Listener gesehen hat, lassen sie ein Bedienelement fehlschlagen, das sich
				mit Enter und Leertaste nicht bedienen lässt.
			</p>
			<p>
				Ein Klick-Listener, den ein Framework an sein Wurzelelement hängt, bedient Elemente, die nichts
				benennt. Auch mit dem Hook werden diese nach ihrem Markup beurteilt.
			</p>
			<p>
				<a href={`${core}/docs/INTEGRATION.md#seeing-listeners-added-from-script-the-listener-hook`}>
					<code>INTEGRATION.md</code>
				</a>{" "}
				auf GitHub zeigt, wo der Hook installiert wird.
			</p>

			<h3>Wie eine Live-Region gefüllt wurde, ist im Nachhinein nicht zu sehen</h3>
			<p>
				Eine Statusmeldung wird angesagt, wenn sich eine Live-Region ändert, während assistive
				Technologien sie erreichen können (4.1.3). Ein Scan sieht die Seite zu einem Zeitpunkt.
			</p>
			<p>
				Ohne Hilfe beurteilt{" "}
				<a href="/rules/live-region-announcements/">
					<code>live-region-announcements</code>
				</a>{" "}
				nur, was da ist. Sie findet eine Live-Region, die:
			</p>
			<ul>
				<li>
					durch <code>aria-hidden</code> oder <code>inert</code> vor assistiven Technologien verborgen
					ist;
				</li>
				<li>
					hinter einem offenen modalen <code>&lt;dialog&gt;</code> liegt;
				</li>
				<li>
					auf <code>aria-busy</code> stehen geblieben ist.
				</li>
			</ul>
			<p>
				Mit dem optionalen Live-Region-Hook (<code>liveRegionHookScript()</code>) fragt die Regel auch
				nach einer Region, die die Seite schon mit ihrem Text eingefügt oder in einem Zug angezeigt
				und gefüllt hat. <code>getAnnouncements()</code> listet, was die Seite zur Ansage bereitgestellt
				hat.
			</p>
			<p>
				Keines von beiden sagt, was ein Screenreader gesprochen hat: Das hängt vom Screenreader ab. Der
				Hook sieht nicht in Shadow Roots hinein. Details:{" "}
				<a href={`${core}/docs/INTEGRATION.md#seeing-what-live-regions-are-given-the-live-region-hook`}>
					<code>INTEGRATION.md</code>
				</a>{" "}
				auf GitHub.
			</p>

			<h2>Shadow DOM und Custom Elements</h2>
			<p>
				Was eine Komponente vor den Skripten der Seite verbirgt, kann auch die Engine nicht lesen. Wo
				das ein Urteil entscheiden würde, fragt sie nach.
			</p>

			<h3>Inhalt in einem geschlossenen Shadow Root lässt sich nicht lesen</h3>
			<p>
				Kein Skript gelangt in <code>{"attachShadow({ mode: 'closed' })"}</code> oder ein deklaratives{" "}
				<code>shadowrootmode="closed"</code>. Daher kann die Engine nicht sehen, was ein Browser von
				dort als Namen ermittelt.
			</p>
			<p>
				<code>button-name-present</code> und <code>link-name-present</code> sowie die Namensregeln für
				Menüeinträge, Optionen, Tabs, Baumeinträge, summary und Tooltips fragen bei einem Element
				nach, dessen Name von einem Custom Element stammen könnte, das gerendert wird, aber keinen
				lesbaren Inhalt zeigt. Sie lassen es nicht scheitern.
			</p>
			<p>
				Ein geschlossener Root an einem eingebauten Element (einem <code>&lt;span&gt;</code>) sieht aus
				wie ein leerer, etwa ein per CSS gezeichnetes Icon. Ein Button darüber scheitert weiterhin.
			</p>
			<p>
				Nichts in einem geschlossenen Root wird geprüft: Keine Regel findet seine Elemente, seinen Text
				oder seine Formularfelder.
			</p>
			<p>
				Was die Seite in einen solchen Root einfügt (Slots), wird geprüft, aber die eigene Struktur des
				geschlossenen Root darum herum wird nicht gesehen. Radiobuttons, die in ein{" "}
				<code>&lt;fieldset&gt;</code> mit einer <code>&lt;legend&gt;</code> innerhalb eines geschlossenen
				Root geslottet sind, werden von{" "}
				<a href="/rules/form-group-name-present/">
					<code>form-group-name-present</code>
				</a>{" "}
				weiterhin nachgefragt (<code>RADIO_GROUP_NO_NAME</code>). Der Accessibility Tree von Chromium
				benennt ihre Gruppe trotzdem.
			</p>
			<p>
				Prüfen Sie von Hand, was eine solche Komponente bereitstellt, etwa mit einem Screenreader. Oder
				öffnen Sie die Roots für den Scan: siehe{" "}
				<a href="#opening-closed-shadow-roots">Geschlossene Shadow Roots für einen Scan öffnen</a>.
			</p>

			<h3 id="opening-closed-shadow-roots">Geschlossene Shadow Roots für einen Scan öffnen</h3>
			<p>
				Core bietet keinen Hook für geschlossene Roots, aber ein Host, der den Browser steuert, kann
				sie für einen Scan öffnen. Führen Sie vor den eigenen Skripten der Seite ein Skript aus, das{" "}
				<code>Element.prototype.attachShadow</code> so umhüllt, dass jeder Root offen erzeugt wird (
				<code>{"{ ...init, mode: 'open' }"}</code>).
			</p>
			<p>
				<code>addInitScript</code> von Playwright oder{" "}
				<code>Page.addScriptToEvaluateOnNewDocument</code> von CDP kann es ausführen. Die Engine liest
				diese Roots dann wie offene. Geprüft in Chromium: Mit dem Hook bestehen die Radiobuttons oben{" "}
				<code>form-group-name-present</code>.
			</p>
			<p>Zwei Grenzen:</p>
			<ul>
				<li>
					Ein deklarativer Root mit <code>shadowrootmode="closed"</code> wird vom HTML-Parser erzeugt,
					nicht von <code>attachShadow</code>, und bleibt daher geschlossen.
				</li>
				<li>
					Der Hook verändert die Seite. Auch ihre eigenen Skripte erreichen die Roots dann (
					<code>host.shadowRoot</code> ist nicht mehr <code>null</code>), verwenden Sie ihn also für
					einen Scan, nicht für die Seite, die Menschen benutzen.
				</li>
			</ul>

			<h3>
				Ein Name oder Zustand, den ein Custom Element über <code>ElementInternals</code> setzt, lässt
				sich nicht lesen
			</h3>
			<p>
				<code>{"this.attachInternals().ariaLabel = 'Save'"}</code> benennt das Element in jedem
				Browser, aber kein Skript kann das zurücklesen.
			</p>
			<p>
				Wo eine Komponente ihre Internals in einer Eigenschaft hält (<code>_internals</code>,{" "}
				<code>internals</code>, <code>internals_</code>, <code>__internals</code>), liest die Engine sie
				darüber. Sie lässt das Element nach dem bestehen oder scheitern, was sie sagen.
			</p>
			<p>
				Bei jedem anderen definierten Custom Element ohne Namen (oder ohne erforderlichen Zustand)
				fragen die Namensregeln und{" "}
				<a href="/rules/aria-required-attr/">
					<code>aria-required-attr</code>
				</a>{" "}
				nach (<code>name_internals</code>, <code>state_internals</code>), statt es scheitern zu lassen.
			</p>
			<p>
				Prüfen Sie solche Elemente im Accessibility Tree des Browsers, oder installieren Sie den
				optionalen Internals-Hook, bevor die Skripte der Seite laufen:
			</p>
			<ul>
				<li>
					<code>installInternalsHook()</code> in jedem Binding (siehe{" "}
					<a href="/getting-started/">Erste Schritte</a>) und in test-matchers;
				</li>
				<li>
					<code>internalsHookScript()</code> aus core für eine eigene Seite.
				</li>
			</ul>
			<p>
				<a href={`${core}/docs/INTEGRATION.md#reading-private-elementinternals-the-internals-hook`}>
					<code>INTEGRATION.md</code>
				</a>{" "}
				auf GitHub zeigt, wo er zu installieren ist. Der Hook zeichnet für den Scan die Internals jedes
				Elements auf und erkennt so auch ein Element, das nie welche angehängt hat.
			</p>
			<p>
				Eine Rolle, die nur über Internals gesetzt ist (<code>internals.role</code>), wird dort gelesen,
				wo die Internals lesbar sind, über eine Eigenschaft oder den Hook, als Standardrolle des
				Elements. Liegt sie ohne Hook in einem privaten Feld, wird sie nicht gesehen. Zum Element wird
				dann nicht nachgefragt, da fast jede Komponente eine haben könnte.
			</p>
			<p>Eingebaute Elemente und nicht definierte Custom Elements werden wie üblich beurteilt.</p>

			<h3>Ein Custom Element, das DOM-Member überschreibt, wird so gelesen, wie es antwortet</h3>
			<p>
				Die Engine liest die Eigenschaften und Methoden eines Elements so, wie die eigenen Skripte der
				Seite es täten. Nur bei einem Formular oder dem Dokument liest sie an den benannten
				Bedienelementen vorbei, die an ihre Stelle treten.
			</p>
			<p>
				Eine Custom-Element-Klasse, die ihr eigenes <code>tagName</code>, <code>parentNode</code>,{" "}
				<code>getAttribute</code>, <code>textContent</code> oder ein anderes Member definiert, an der
				Klasse oder an der Instanz, wird daher über dieses Member gelesen.
			</p>
			<p>
				Wo eines etwas anderes zurückgibt als das DOM, beurteilen die Regeln, was es zurückgibt. Wo
				eines einen Fehler wirft, meldet eine Regel, die es liest, den Fehler (<code>error</code> in
				ihrem Ergebnis, Ergebnis <code>cantTell</code>) statt eines Urteils. Die anderen Regeln laufen
				weiter.
			</p>

			<h3>Ein Name wird nicht aus Inhalt ermittelt, der mehr als 256 Ebenen tief verschachtelt ist</h3>
			<p>Der Durchlauf endet dort. Chrome ergibt aus Inhalt 100 Ebenen tiefer keinen Namen.</p>
			<p>
				Bei einem Element, dessen einziger Name tiefer liegt, fragen{" "}
				<a href="/rules/button-name-present/">
					<code>button-name-present</code>
				</a>
				,{" "}
				<a href="/rules/link-name-present/">
					<code>link-name-present</code>
				</a>
				, die Namensregeln für Menüeinträge, Optionen, summary, Tabs, Tooltips und Baumeinträge sowie{" "}
				<a href="/rules/empty-heading/">
					<code>empty-heading</code>
				</a>{" "}
				nach (<code>name_contentTooDeep</code>). Andere Regeln, die Namen aus Inhalt bilden, lesen
				solchen Inhalt als leer.
			</p>

			<h2>Nicht versucht: Ermessensfragen, die sich nicht sicher automatisieren lassen</h2>
			<p>
				Hierfür gibt es keine vergleichbar sichere Heuristik auf dem Niveau dieser Engine:{" "}
				<code>fail</code> bleibt deterministischen Verstößen vorbehalten, Punkt. Sie trotzdem zu bauen,
				würde entweder fast nichts finden (zu eng, um nützlich zu sein) oder echte Falsch-Positive
				riskieren (zu breit, um ihnen zu trauen).
			</p>
			<dl>
				<dt>„Ist dieser Überschriften- oder Beschriftungstext aussagekräftig?“</dt>
				<dd>
					Echte Überschriften und Beschriftungen sind enorm vielfältig und oft zu Recht kurz („FAQ“,
					„Name“, „Übersicht“ sind alle in Ordnung). Am Markup lässt sich nicht entscheiden, ob eine
					Überschrift den Abschnitt darunter beschreibt oder eine Beschriftung das Feld daneben.
				</dd>
				<dd>
					Entscheidbar <em>ist</em>, dass manche Strings gar nichts beschreiben können.{" "}
					<code>heading-quality</code> und <code>form-control-label-quality</code> markieren übrig
					gebliebene Platzhalter, nummerierte Vorlagen-Slots, Dateinamen und URLs anhand kuratierter
					Listen exakter Treffer. Das ist derselbe Kompromiss aus Präzision vor Vollständigkeit, den
					auch <code>link-name-quality</code> eingeht.
				</dd>
				<dd>
					Beide sind <code>manual</code>-Regeln, begrenzt auf <code>cantTell</code>. Sie melden einen
					Kandidaten zur Prüfung; sie behaupten nie, dass der Text falsch ist.
				</dd>

				<dt>„Beschreibt diese Fehlermeldung das Problem?“</dt>
				<dd>
					Was einen Validierungsfehler auslöst und was er enthält, wird fast immer von JavaScript oder
					einer Validierungsbibliothek gesteuert. Für einen statischen Scan ist das von vornherein
					unsichtbar, es ist also nicht nur eine Frage des Heuristik-Designs.
				</dd>

				<dt>Feinere Teilprüfungen für zeitbasierte Medien</dt>
				<dd>
					WCAG 1.2.x hat 13 ACT-Regeln ohne Regel hier. Siehe den Abschnitt zu den Lücken in{" "}
					<a href={`${core}/docs/ACT_RULE_MAPPING.md#gaps-no-corresponding-rule`}>
						<code>ACT_RULE_MAPPING.md</code>
					</a>{" "}
					auf GitHub.
				</dd>
				<dd>
					Audio- und Videoinhalte selbst lassen sich aus statischem Markup grundsätzlich nicht
					überprüfen. Die zwei breitesten, sichersten Fälle sind abgedeckt (
					<code>media-alternative-transcript-evidence</code>, <code>video-caption</code>). Die engeren
					bewusst nicht.
				</dd>

				<dt>Inhaltsanalyse von Schriftgrafiken (WCAG 1.4.5/1.4.9)</dt>
				<dd>
					Ob ein Bild Text enthält, steckt in seinen Pixeln, was ein Bildverständnis auf OCR-Niveau
					erfordern würde.
				</dd>
				<dd>
					<a href="/rules/image-of-text/">
						<code>image-of-text</code>
					</a>{" "}
					fragt nur dort, wo das Markup ein Anzeichen zeigt: bei einem{" "}
					<code>&lt;input type="image"&gt;</code> und einem <code>&lt;img&gt;</code>, das eine
					SVG-Data-URL zeigt, deren Markup <code>&lt;text&gt;</code> enthält.
				</dd>
				<dd>
					Das Foto eines Satzes, ein Banner mit eingebranntem Text oder ein CSS-Hintergrundbild mit
					Text gibt kein Anzeichen, und dazu wird nicht gefragt. 1.4.9, das keine Ausnahmen zulässt,
					hat keine Regel.
				</dd>

				<dt>Betätigung durch Bewegung (WCAG 2.5.4)</dt>
				<dd>Nischig, in der Praxis selten. Nicht priorisiert, aber nicht strukturell unmöglich.</dd>

				<dt>
					Die zwei ACT-Randfälle von <code>img-alt-decorative</code>
				</dt>
				<dd>
					Die Anwendbarkeit nach ACT nimmt beide aus: ein <code>&lt;img&gt;</code>, dessen aktueller
					Netzwerkstatus nicht „vollständig verfügbar“ ist (lädt noch oder ist defekt), und ein
					vollständig transparentes <code>&lt;canvas&gt;</code> (auf dem tatsächlich nichts gezeichnet
					ist).
				</dd>
				<dd>
					Keins von beiden lässt sich aus einem statischen DOM-Scan entscheiden: kein Dekodieren von
					Bildern, kein Auslesen von Canvas-Pixeln. Daher bleiben beide im Umfang, statt ausgenommen zu
					werden. Ein seltenes Falsch-Positiv, das eine prüfende Person auf einen Blick verwirft, ist
					sicherer, als ein echtes ausgeschlossenes oder nicht dekoratives Element stillschweigend zu
					übersehen.
				</dd>
			</dl>

			<h2>Was das in der Praxis bedeutet</h2>
			<p>
				Das meiste davon ist nicht spezifisch für surea11y. Jedes Tool, das einen Zustand des DOM
				beurteilt, teilt die Grenzen aus{" "}
				<a href="#outside-what-one-scan-can-see">Außerhalb dessen, was ein Scan sehen kann</a>. Die
				meisten automatischen Tools überlassen die Ermessensfragen ebenfalls einer Person. Tools
				unterscheiden sich darin, wie sie laufen, was sie prüfen und wie sie melden, was sie nicht
				entscheiden können.
			</p>
			<p>
				Der Grund, es hier ausdrücklich zu sagen:{" "}
				<strong>
					Ein <code>pass</code> dieser Engine (oder jedes anderen automatischen Tools) ersetzt nie die
					manuelle Prüfung, die WCAG selbst für die oben genannten Kriterien verlangt.
				</strong>
			</p>
			<p>
				Was das <code>pass</code> einer Regel genau aussagt und was nicht, steht in{" "}
				<a href="/conformance/wcag-mapping/">WCAG-Konformitätszuordnung</a>. Dort steht auch, warum ein
				WCAG-Kriterium, dessen Regeln alle <code>pass</code> ergeben, trotzdem <code>cantTell</code>{" "}
				ist.
			</p>
		</>
	);
}
