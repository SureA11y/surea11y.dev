import React from "react";
import engine from "../data/engine.generated.json";
import { CodeBlock } from "./design-system/core/CodeBlock.jsx";
import { Callout } from "./design-system/feedback/Callout.jsx";
import {
	AtAGlance,
	CaseList,
	FacetBar,
	FacetExample,
	FindingExample,
	NextSteps,
	Statement,
	UnseenCriteria,
	WayCards,
	rule,
} from "./ArticleParts.jsx";

const { procedures } = engine;
const facetTotal = procedures.facets.full + procedures.facets.partial + procedures.facets.manual;
const example = procedures.example;
const exampleTotal = example.facets.full + example.facets.partial + example.facets.manual;

const caseLabels = { whyLabel: "Warum ein Scan es besteht", engineLabel: "Wie ein Tool helfen kann" };

const inSurea11y = (...ids) => (
	<span className="article-ref">
		In surea11y:{" "}
		{ids.map((id, i) => (
			<React.Fragment key={id}>
				{i ? ", " : ""}
				{rule(id)}
			</React.Fragment>
		))}
	</span>
);

const presentRows = [
	{
		id: "link-text",
		case: <>Ein Link lautet „<span lang="en">Read more</span>“ („Mehr lesen“)</>,
		why: "Der Link hat einen Namen. Ob der Name sagt, wohin er führt, ist eine Ermessensfrage.",
		engine: (
			<>
				Ein Tool kann generische Formulierungen in mehreren Sprachen erkennen und nachfragen, statt sie
				bestehen zu lassen.
				{inSurea11y("link-name-quality")}
			</>
		),
	},
	{
		id: "alt-text",
		case: <>Der Alternativtext eines Bildes lautet „image“ oder ist ein Dateiname</>,
		why: "Ein alt-Attribut ist vorhanden. Nur wer das Bild ansieht, weiß, ob es das Bild beschreibt.",
		engine: (
			<>
				Ein Tool kann einen Dateinamen oder ein Platzhalterwort als wahrscheinlichen Fehler markieren und
				beim Rest nachfragen.
				{inSurea11y("img-alt-quality")}
			</>
		),
	},
	{
		id: "label-source",
		case: "Die einzige Beschriftung eines Feldes ist sein Platzhalter",
		why: "Das Feld hat einen Namen. Doch der Platzhalter verschwindet, sobald jemand tippt.",
		engine: (
			<>
				Ein Tool kann immer dann fragen, wenn der Name eines Feldes nur aus einem Platzhalter, einem
				title oder verborgenem Text stammt.
				{inSurea11y("form-control-programmatic-label-quality")}
			</>
		),
	},
	{
		id: "errors",
		case: <>Ein Formular meldet „<span lang="en">Invalid input</span>“ („Ungültige Eingabe“), weit weg vom Feld</>,
		why: "Eine Fehlermeldung ist vorhanden. Ob sie hilft und ob sie angesagt wird, entscheidet eine Person.",
		engine: (
			<>
				Ein Tool kann prüfen, ob die Meldung mit dem Feld verknüpft ist, und fragen, ob sie angesagt wird.
				{inSurea11y("invalid-field-error-message", "live-region-announcements")}
			</>
		),
	},
	{
		id: "contrast",
		case: "Text über einem Foto oder einem Farbverlauf",
		why: "Ein Tool, das CSS liest, sieht eine Farbe, nicht das, was unter dem Text gezeichnet ist.",
		engine: (
			<>
				In einem echten Browser kann ein Tool messen, was gezeichnet ist. Wo das nicht geht, sollte es das
				sagen und die Ursache nennen, statt ein Verhältnis zu raten.
				{inSurea11y("contrast-computable")}
			</>
		),
	},
];

const stateRows = [
	{
		id: "stateful-label",
		case: (
			<>
				Ein Umschalter lautet immer „<span lang="en">Switch to dark mode</span>“ („Zum dunklen Modus
				wechseln“), auch im dunklen Modus
			</>
		),
		why: "Jeder Zustand hat einen gültigen Namen. Der Fehler liegt im Wechsel, und ein Scan liest einen Zustand.",
		engine: "Kein Tool entscheidet das. Scannen Sie jeden Zustand und prüfen Sie dann von Hand, ob der Name folgt.",
	},
	{
		id: "keyboard",
		case: "Ein Dialog setzt den Fokus nicht in sich hinein oder gibt ihn nicht zurück",
		why: "Ein Scan der geladenen Seite öffnet den Dialog nicht und drückt keine Taste.",
		engine: (
			<>
				Ein Tool kann prüfen, ob Widgets mit Tab erreichbar sind und ob Klick-Handler eine
				Tastaturentsprechung haben. Was ein Tastendruck bewirkt, braucht weiterhin eine Person.
				{inSurea11y("widget-keyboard-focusable", "click-handler-keyboard-operable")}
			</>
		),
	},
	{
		id: "focus-style",
		case: "Ein Fokusstil, der verschwindet",
		why: "Ein Fokusstil wird erst gezeichnet, wenn eine Taste den Fokus dorthin setzt.",
		engine: (
			<>
				Ein Tool kann fragen, wenn ein Stylesheet die Umrandung entfernt und nichts sie ersetzt.
				{inSurea11y("css-focus-indicator-suppressed")}
			</>
		),
	},
];

const unseenGroups = [
	{
		key: "watch",
		title: "Jemand muss zusehen oder zuhören",
		why: "Video, Audio und Blitze geschehen über die Zeit, nicht im Code der Seite.",
		ids: ["1.2.3", "1.2.4", "1.2.5", "2.3.1"],
	},
	{
		key: "interact",
		title: "Es geschieht nur, wenn jemand handelt",
		why: "Ein Tastendruck, eine Geste, ein Hover oder ein geänderter Wert. Ein Scan löst nichts davon aus.",
		ids: ["1.4.13", "2.1.2", "2.1.4", "2.5.1", "2.5.2", "2.5.4", "2.5.7", "3.2.1", "3.2.2"],
	},
	{
		key: "pages",
		title: "Es vergleicht Seiten",
		why: "Konsistenz über eine Website hinweg. Ein Scan liest eine Seite nach der anderen.",
		ids: ["2.4.5", "3.2.3", "3.2.4", "3.2.6"],
	},
	{
		key: "understand",
		title: "Es braucht Verständnis",
		why: "Ob Reihenfolge, Anweisungen oder Aufgabe für Lesende Sinn ergeben.",
		ids: ["1.3.2", "1.3.3", "3.3.3", "3.3.4", "3.3.7"],
	},
];

const facetNotes = {
	"img-alt-attr-present": (
		<>
			Vollständig entschieden: {rule("img-alt-present")} lässt ein Bild ohne alt-Attribut nicht bestehen.
		</>
	),
	"text-alternative-quality": "Teilweise entschieden: Regeln fragen nach auffälligem Text, den Rest beurteilt eine Person.",
	"decorative-null": "Von keiner Regel entschieden: Nur eine Person kann erkennen, dass ein Bild rein dekorativ ist.",
};

export function AutomationLimitsContent() {
	return (
		<>
			<p>
				Automatisierte Barrierefreiheitstests lohnen sich, und sie sind kein Audit. Das eigentliche
				Problem ist nicht, dass Tools etwas übersehen. Sondern dass ein grüner Scan nicht sagt,{" "}
				<em>was</em> er übersehen hat.
			</p>
			<p>
				Diese Seite erklärt, was ein Scan entscheiden kann und was nicht, und wie Sie den Rest planen.
				Sie gilt für jedes Tool. Ihre Beispiele stammen aus surea11y, der Open-Source-Engine, die diese
				Website dokumentiert.
			</p>

			<AtAGlance
				id="at-a-glance"
				title="Auf einen Blick"
				columns={[
					{
						key: "can",
						title: "Ein Scan kann",
						items: [
							"finden, was fehlt: Alternativtext, eine Beschriftung, einen Seitentitel;",
							"prüfen, was exakten Regeln folgt, etwa eindeutige ids;",
							"Kontrast, Zielgröße und Textabstände messen;",
							"bei jeder Änderung laufen und Regressionen erkennen;",
							"zeigen, was eine Person braucht.",
						],
					},
					{
						key: "cannot",
						title: "Ein Scan kann nicht",
						items: [
							"beurteilen, ob ein Text das Richtige sagt;",
							"Tasten drücken, hovern oder einen Dialog öffnen;",
							"ein Video ansehen oder Audio anhören;",
							"eine Seite mit einer anderen vergleichen;",
							"Ihnen sagen, dass eine Seite WCAG-konform ist.",
						],
					},
				]}
			/>

			<h2 id="three-ways">Drei Arten, wie ein grüner Scan täuscht</h2>
			<p>
				Ein Scan wendet Regeln auf den Code der Seite an und, in einem echten Browser, auf ihr Layout.
				Die Regeln prüfen die Erfolgskriterien der WCAG: die testbaren Anforderungen der <span lang="en">Web Content Accessibility Guidelines</span>. Sie
				sind schnell und exakt, deshalb gehören sie in die CI. Sie greifen trotzdem auf drei Arten zu
				kurz.
			</p>
			<WayCards
				items={[
					{
						href: "#present-not-right",
						title: "Vorhanden, aber nicht richtig",
						text: "Er bestätigt, dass ein Alternativtext existiert, nicht, dass er das Bild beschreibt.",
					},
					{
						href: "#one-state",
						title: "Ein Zustand, kein Verhalten",
						text: "Er liest die Seite, wie sie ist. Er öffnet nie den Dialog und drückt keine Taste.",
					},
					{
						href: "#no-rule",
						title: "Gar nicht betrachtet",
						text: "Für manche Kriterien gibt es keine Regel, und ein grüner Scan sagt nichts über sie.",
					},
				]}
			/>
			<Statement>Die dritte kostet am meisten, weil sie stumm ist.</Statement>

			<h2 id="present-not-right">Vorhanden, aber nicht richtig</h2>
			<p>
				Die meisten Regeln prüfen, ob etwas da ist, oder messen es an einem Grenzwert. In jedem Fall unten
				besteht die Prüfung. Ob das Ergebnis für eine Person richtig ist, ist eine Ermessensfrage.
			</p>
			<CaseList rows={presentRows} {...caseLabels} />

			<h2 id="one-state">Ein Zustand, kein Verhalten</h2>
			<p>
				Ein Scan liest die Seite so, wie sie ist, wenn er läuft. Was erst nach einem Klick, einem
				Tastendruck oder einem Absenden geschieht, sieht er nicht.
			</p>
			<CaseList rows={stateRows} {...caseLabels} />
			<h3 id="scan-each-state">Jeden wichtigen Zustand scannen</h3>
			<p>Bringen Sie die Seite in jeden Zustand und scannen Sie erneut. Mit surea11y und Playwright etwa:</p>
			<CodeBlock
				lines={[
					"await page.goto('https://example.com/account');",
					"const atLoad = await new A11yCoreBuilder({ page }).analyze();",
					"",
					"// Open the menu, then scan what it shows.",
					"await page.getByRole('button', { name: 'Menu' }).click();",
					"const menuOpen = await new A11yCoreBuilder({ page }).analyze();",
				]}
			/>
			<p>
				Für den dunklen Modus und schmale Bildschirme erledigt das <code>.conditions()</code> für Sie.
				Siehe <a href="/getting-started/playwright/">Playwright</a>. Was ein Tastendruck bewirkt,
				braucht weiterhin eine Person mit Tastatur.
			</p>

			<h2 id="no-rule">Was keine Regel betrachtet</h2>
			<p>
				Das ist eine Liste, keine Schätzung. {procedures.criteriaWithoutRules.length} der{" "}
				{procedures.criteria} Erfolgskriterien der WCAG 2.2 auf den Stufen A und AA haben in surea11y{" "}
				{engine.version} keine automatisierte Regel. Die meisten brauchen etwas, das kein Scan einer
				geladenen Seite hat. Für sie bedeutet das Schweigen eines Scans nichts.
			</p>
			<UnseenCriteria
				locale="de"
				groups={unseenGroups}
				other={{ title: "Sonstige", why: "Kriterien, die noch keine Regel prüft." }}
				level={(level) => `(${level})`}
			/>
			<p>
				Ein gutes Tool führt sie als Arbeit für eine Person auf, damit die Liste nicht nur in jemandes
				Kopf existiert. surea11y liefert für jedes ein Verfahren: siehe{" "}
				<a href="/conformance/procedures/">Prüfverfahren</a>.
			</p>

			<h2 id="how-much">Wie viel erkennt Automatisierung?</h2>
			<p>
				Veröffentlichte Prozentwerte widersprechen sich, weil sie Verschiedenes zählen. Eine Zählung
				hängt von keiner Stichprobe ab: Jedes Kriterium wird in <em>Facetten</em> zerlegt, die einzelnen
				Dinge, die es verlangt, und für jede wird markiert, wie weit Regeln sie entscheiden können.
				surea11y veröffentlicht diese Aufschlüsselung für jedes Kriterium.
			</p>
			<h3 id="one-criterion">Ein Kriterium, zerlegt</h3>
			<p>
				{example.id} {example.title.de} hat {exampleTotal} Facetten: {example.facets.full} vollständig
				entschieden, {example.facets.partial} teilweise, {example.facets.manual} nur durch eine Person.
				Drei davon:
			</p>
			<FacetExample locale="de" notes={facetNotes} />
			<h3 id="across-wcag">Über WCAG 2.2 A und AA</h3>
			<FacetBar
				labels={{
					full: "vollständig von Regeln entschieden",
					partial: "teilweise entschieden",
					manual: "von keiner Regel entschieden",
				}}
				caption={`Die ${facetTotal} Facetten der ${procedures.criteria} Kriterien, in surea11y ${engine.version}.`}
			/>
			<p>
				{procedures.facets.partial + procedures.facets.manual} von {facetTotal} Facetten überlassen
				einer Person etwas.{" "}
				{procedures.criteriaAllFull === 0
					? "Kein Kriterium wird allein von Regeln entschieden."
					: `Nur ${procedures.criteriaAllFull} Kriterien werden allein von Regeln entschieden.`}
			</p>

			<h2 id="what-to-expect">Was Sie von einem Tool erwarten können</h2>
			<p>
				Ein Tool, das nicht entscheiden kann, hat drei Möglichkeiten: schweigen, raten oder es sagen.
				Nur die letzte ist sicher. Stellen Sie jedem Tool diese Fragen, auch diesem:
			</p>
			<dl>
				<dt>Sagt es, wenn es nicht entscheiden kann?</dt>
				<dd>
					In einem Bericht sieht ein stummes Bestehen genauso aus wie ein echtes. In surea11y meldet
					eine Regel, die nicht entscheiden kann, <code>cantTell</code>: „das muss eine Person
					entscheiden“.
				</dd>
				<dt>Sagt es, wie man prüft?</dt>
				<dd>
					Eine Frage nützt nur mit den Schritten, sie zu beantworten. In surea11y bringt jeder Befund
					Schritte unter <a href="/results-reports/output-schema/#how-to-check">So prüfen Sie es</a> mit.
				</dd>
				<dt>Sagt es, was Sie zuerst ansehen sollten?</dt>
				<dd>
					Manche Belege weisen in eine Richtung. In surea11y hat ein Befund eine Tendenz zu pass oder
					fail (<a href="/results-reports/output-schema/#leans">Tendenzen</a>), sodass wahrscheinliche
					Fehler zuerst kommen.
				</dd>
				<dt>Verweigert es das Bestehen, wo es nur teilweise geprüft hat?</dt>
				<dd>
					In surea11y ergibt ein Kriterium, dessen Regeln alle bestehen, die aber nicht alles abdecken,
					was es verlangt, <code>cantTell</code>, nicht <code>pass</code>. Siehe{" "}
					<a href="/conformance/wcag-mapping/">WCAG-Konformitätszuordnung</a>.
				</dd>
			</dl>
			<h3 id="a-real-finding">So sieht eine gute Antwort aus</h3>
			<p>Hier ist eine, für ein Bild, dessen Alternativtext ein Dateiname ist.</p>
			<FindingExample
				locale="de"
				labels={{
					summary: "Was er sagt",
					lean: "Wohin er neigt",
					steps: "So prüfen Sie es",
					pass: "Bestanden, wenn",
					fail: "Nicht bestanden, wenn",
				}}
				summary={
					<>
						Die Textalternative dieses <code>{"<img>"}</code>, „IMG_2041.jpg“, sieht wie ein Dateiname aus.
					</>
				}
				lean="Wahrscheinlich nicht erfüllt: Ein Dateiname, eine Webadresse oder ein allgemeines Wort sagt nicht, was das Bild zeigt."
				caption={
					<>
						Ein echter Befund aus dem <a href="/sample-report.html">Beispielbericht</a> von surea11y.
					</>
				}
			/>
			<Callout tone="unknown" title="Ein Scan ohne Befunde ist keine Konformitätsaussage">
				<p>
					Null Fehler heißt: Die Prüfungen, die liefen, haben nichts gefunden. Die offenen Fragen und
					das, was keine Regel prüft, bleiben zu tun.
				</p>
			</Callout>

			<h2 id="with-a-person">Was bei einer Person bleibt</h2>
			<p>Manche Prüfungen brauchen immer eine Person, eine Tastatur, einen Screenreader und Urteilsvermögen:</p>
			<ul>
				<li>ob Texte, Beschriftungen und Meldungen bedeuten, was sie sollen;</li>
				<li>Tastaturbedienung: Tab-Reihenfolge, Fallen, Fokus in Dialogen und Menüs;</li>
				<li>was ein Screenreader ansagt, wenn sich die Seite ändert;</li>
				<li>Zoom auf 400 %, geänderte Textabstände, erzwungene Farben;</li>
				<li>ob die Seite verständlich ist.</li>
			</ul>
			<p>
				Schriftliche Schritte machen diese Arbeit wiederholbar. surea11y liefert sie für jedes
				Kriterium, in fünf Sprachen: siehe <a href="/conformance/procedures/">Prüfverfahren</a>.
			</p>
			<Statement>Automatisierung verkleinert die manuelle Arbeit. Sie ersetzt sie nicht.</Statement>

			<h2 id="process">Ein Prozess, der beides nutzt</h2>
			<ol>
				<li>
					Scannen Sie jede Änderung in der CI, in den wichtigen Zuständen (<a href="/getting-started/">Erste Schritte</a>).
				</li>
				<li>
					Lassen Sie den Build nur bei neuen Problemen scheitern (<a href="/conformance/baseline/">Baseline / Allowlist</a>).
				</li>
				<li>
					Prüfen Sie die Fragen, wahrscheinliche Fehler zuerst (<a href="/results-reports/html-report/">HTML-Bericht</a>).
				</li>
				<li>Testen Sie von Hand, was keine Regel abdeckt.</li>
				<li>Lassen Sie ein Audit machen: vor einem Launch, nach einem Redesign oder für eine Konformitätserklärung.</li>
			</ol>

			<h2 id="next">Wie es weitergeht</h2>
			<NextSteps
				items={[
					{
						key: "try",
						title: "Probieren Sie es an Ihren Seiten aus",
						children: (
							<p>
								surea11y ist kostenlos und Open Source. Es läuft in Ihren Tests, in der CI oder auf der
								Kommandozeile und sagt, was es nicht entscheiden kann. Siehe{" "}
								<a href="/getting-started/">Erste Schritte</a>.
							</p>
						),
					},
					{
						key: "person",
						title: "Eine Person für das, was kein Tool beantwortet",
						children: (
							<p>
								Ich habe surea11y entwickelt und pflege es, und ich arbeite im Bereich digitale
								Barrierefreiheit: Audits, manuelle Prüfungen und Schulungen. Schreiben Sie mir auf{" "}
								<a href="https://www.linkedin.com/in/jorgerumoroso/">LinkedIn</a>.
							</p>
						),
					},
				]}
			/>
		</>
	);
}
