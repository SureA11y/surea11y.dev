import React from "react";
import { CodeBlock } from "./design-system/core/CodeBlock.jsx";
import { DataTable } from "./design-system/data/DataTable.jsx";

const core = "https://github.com/SureA11y/core/blob/main";
const pack = "https://github.com/SureA11y/pack-en301549#readme";
const ariaPack = "https://github.com/SureA11y/pack-wai-aria";
const aria = "https://www.w3.org/TR/wai-aria-1.2/";

const ariaRequirementRows = [
	{ id: "name-required", req: <code>name-required</code>, title: <a href={`${aria}#namecalculation`}>Rollen, die einen zugänglichen Namen verlangen, haben einen</a> },
	{ id: "roles", req: <code>roles</code>, title: <a href={`${aria}#roles`}>Rollen sind konkret und aktuell</a> },
	{ id: "required-states", req: <code>required-states</code>, title: <a href={`${aria}#requiredState`}>Erforderliche Zustände und Eigenschaften sind vorhanden</a> },
	{ id: "supported-attributes", req: <code>supported-attributes</code>, title: <a href={`${aria}#supportedState`}>Zustände und Eigenschaften werden von der Rolle unterstützt</a> },
	{ id: "prohibited-attributes", req: <code>prohibited-attributes</code>, title: <a href={`${aria}#prohibitedattributes`}>Verbotene Zustände und Eigenschaften fehlen</a> },
	{ id: "attribute-values", req: <code>attribute-values</code>, title: <a href={`${aria}#propcharacteristic_value`}>Zustände und Eigenschaften haben gültige Werte</a> },
	{ id: "owned-elements", req: <code>owned-elements</code>, title: <a href={`${aria}#mustContain`}>Container besitzen die Elemente, die ihre Rolle verlangt, jedes mit einem Besitzer</a> },
	{ id: "context-roles", req: <code>context-roles</code>, title: <a href={`${aria}#scope`}>Elemente stehen in dem Kontext, den ihre Rolle verlangt</a> },
];

const procedureFormRows = [
	{ id: "restates", form: <code>{"{ wcag: '1.1.1' }"}</code>, means: "Sie gibt ein WCAG-Kriterium wieder und übernimmt dessen Facetten, Regeln und Prüfverfahren unverändert, in jeder Sprache, in der core sie hat." },
	{ id: "replace", form: <code>{"{ wcag: '1.4.3', replace: { <facet>: { … } } }"}</code>, means: "Sie gibt ein Kriterium wieder, prüft aber einen Teil davon auf eigene Weise: Die Facetten, die sie nennt, zeigen ihr Prüfverfahren statt dem von core." },
	{ id: "own", form: <code>{"{ facets: [ … ] }"}</code>, means: "Sie gehört der Norm selbst: die Prüfziele, die eine Person prüft, jedes mit seinem Prüfverfahren." },
	{ id: "note", form: <code>{"{ note: '…' }"}</code>, means: "Es gibt nichts zu bewerten, etwa bei einer Klausel, die eine Version streicht: Sie wird mit ihrem Hinweis aufgeführt, sodass eine Person, die sie sucht, erfährt, warum." },
];

// The example pack each binding ships as examples/acme-policy-pack.js.
const examplePack = [
	"'use strict';",
	"",
	"// A small pack: one house rule, a checklist profile and two checklist items.",
	"// A real pack is a package of its own; `npx surea11y-pack new <folder>` writes one.",
	"",
	"const { definePack, wcagTags } = require('@surea11y/core/pack');",
	"",
	"module.exports = definePack({",
	"  name: '@acme/a11y-policy',",
	"  title: 'Acme web policy',",
	"  version: '1.0.0',",
	"  namespace: 'acme',",
	"  core: '^1.11.1',",
	"  rules: [",
	"    {",
	"      id: 'acme-no-autoplay',",
	"      meta: {",
	"        title: 'Videos do not play sound on their own',",
	"        description: 'A video that starts with sound talks over a screen reader.',",
	"        tags: ['acme'],",
	"        defaultSeverity: 'serious'",
	"      },",
	"      runInPage(ctx) {",
	"        // defaultMuted reflects the muted attribute where muted isn't set from it yet (jsdom).",
	"        const loud = [...ctx.document.querySelectorAll('video[autoplay]')].filter((v) => !(v.muted || v.defaultMuted));",
	"        return loud.length",
	"          ? {",
	"              outcome: 'fail',",
	"              occurrences: loud.map((v) =>",
	"                ctx.helpers.reportOccurrence(v, { summary: 'This video plays with sound as the page opens.', hint: 'Remove autoplay, or add muted.' })",
	"              )",
	"            }",
	"          : { outcome: 'pass', occurrences: [] };",
	"      }",
	"    }",
	"  ],",
	"  profiles: {",
	"    'acme-web-2026': { tags: wcagTags('2.2', ['A', 'AA']), rules: ['region', 'acme-no-autoplay'] }",
	"  },",
	"  rollups: [",
	"    { id: 'acme-images', title: 'Images have a text alternative', checksIds: ['img-alt-present'] },",
	"    { id: 'acme-media', title: 'Media stays quiet until asked', checksIds: ['acme-no-autoplay'] }",
	"  ]",
	"});",
];

const kindRows = [
	{
		id: "checklist",
		have: "Die Barrierefreiheitsrichtlinie einer Organisation: „WCAG 2.2 AA, dazu diese Regeln, ohne jene, mit diesen Punkten in unserem Bericht“",
		kind: <strong>Checkliste</strong>,
		holds: "Profile, die Regeln von core und eigene auswählen, und Zusammenfassungen als Punkte der Checkliste.",
	},
	{
		id: "standard",
		have: "Eine Norm mit eigenen Anforderungen (eine nationale Norm wie RGAA, die einer Branche): nummerierte Anforderungen, die jeweils von einigen Regeln geprüft werden",
		kind: <strong>Norm</strong>,
		holds: "Eine Anforderungstabelle, die Regeln, die jede Anforderung prüfen, ein Ergebnis pro Anforderung und Profile.",
	},
	{
		id: "rules",
		have: "Ein paar Regeln, die jedem Scan hinzugefügt werden sollen, ohne Profil",
		kind: "nur Regeln",
		holds: "Regeln sowie Varianten oder Überschreibungen der Regeln von core. Beginnen Sie mit einer Checkliste und löschen Sie deren Profile und Zusammenfassungen.",
	},
];

const fileRows = [
	{ id: "index", file: <code>index.js</code>, what: <>Das Pack, geschrieben mit <code>definePack()</code> aus <code>@surea11y/core/pack</code>.</> },
	{ id: "auto", file: <code>rules/automatic/&lt;ns&gt;-link-text-specific.js</code>, what: "Eine Regel, die entscheidet, mit den Helfern von core." },
	{ id: "variant", file: <code>rules/automatic/&lt;ns&gt;-contrast-enhanced.js</code>, what: <>Eine Variante von <code>contrast-minimum</code> aus core bei 7:1.</> },
	{ id: "manual", file: <code>rules/manual/&lt;ns&gt;-new-window-review.js</code>, what: <>Eine manuelle Regel, die eine manuelle Prüfung verlangt, mit ihren Reason-Codes und den Schritten, mit denen eine Person sie beantwortet (<code>meta.reasonCodes</code>, <code>meta.review</code>).</> },
	{ id: "i18n", file: <code>i18n/en.json</code>, what: "Die Meldungen." },
	{ id: "tests", file: <><code>tests/rules/*.test.js</code>, <code>tests/profiles.test.js</code></>, what: "Ein Test pro Regel und dafür, was jedes Profil ausführt." },
	{ id: "examples", file: <code>docs/RULE_EXAMPLES.md</code>, what: "Beispiele für die Ergebnisse jeder Regel." },
	{ id: "eslint", file: <code>eslint.config.js</code>, what: "Die Lint-Regeln von core für Regeln." },
	{ id: "standard", file: <><code>requirements.js</code>, <code>rule-map.js</code></>, what: "Nur bei einer Norm: die Anforderungen und die Regeln, die jede prüfen." },
	{ id: "procedures", file: <><code>procedures.js</code>, <code>tests/procedures.test.js</code></>, what: "Nur bei einer Norm: wie eine Person jede Anforderung von Hand bewertet, und ein Test, dass jede Anforderung für jede ihrer Facetten ein Prüfverfahren hat." },
	{ id: "package", file: <code>package.json</code>, what: <><code>private</code>, mit <code>@surea11y/core</code> als Peer-Dependency in der Version, die es geschrieben hat (<code>^1.20.0</code>), und eslint, jsdom und Playwright als Entwicklungsabhängigkeiten.</> },
	{ id: "derived", file: <><code>standard-data.js</code>, <code>tests/standard.test.js</code></>, what: <>Nur bei einem abgeleiteten Pack, und neben <code>index.js</code>, <code>README.md</code>, <code>package.json</code>, <code>eslint.config.js</code> und <code>.gitignore</code> seine einzigen Dateien: die aus den Daten der Basis abgeleitete Norm, die Basis unverändert, bis Sie sie ändern, und ihre Tests (<a href="#a-pack-built-on-another-pack">Ein Pack, das auf einem anderen aufbaut</a>).</> },
	{ id: "readme", file: <><code>README.md</code>, <code>.gitignore</code></>, what: "Die eigene Anleitung des Packs zu diesen Dateien, und was git auslässt." },
];

const profileFieldRows = [
	{ id: "tags", field: <code>tags</code>, what: <>Regeln, die eines dieser Tags tragen. <code>wcagTags(version, levels)</code> aus <code>@surea11y/core/pack</code> liefert die WCAG-Tags von core (<code>wcagTags('2.1')</code> sind 2.0 und 2.1, A und AA).</> },
	{ id: "rules", field: <code>rules</code>, what: <>Regeln nach ID, aus core oder dem Pack: eine Best-Practice-Regel, die kein WCAG-Tag auswählt, oder, mit <code>tags: []</code>, die Regeln von core, die das Profil neben den eigenen des Packs ausführt.</> },
	{ id: "exclude", field: <code>exclude</code>, what: <><code>{"{ rules: [...] }"}</code> lässt Regeln aus dem Scan weg; <code>{"{ criteria: ['2.5.8'] }"}</code> erlässt diese Kriterien: Ihre Zusammenfassungen entfallen, ebenso jede Regel, deren Kriterien alle erlassen sind; eine Regel, die auch ein Kriterium prüft, das das Profil behält, läuft weiter. Das schränkt ein, was der Scan prüft: Die Anforderungen der WCAG bleiben, wie sie sind.</> },
	{ id: "severity", field: <code>severity</code>, what: <><code>{"{ ruleId: level }"}</code>: ein anderer Schweregrad unter dem Profil. Ergebnisse zeigen ihn und behalten den ursprünglichen Schweregrad der Regel als <code>ruleSeverity</code>; Baselines und Befund-IDs ändern sich nicht.</> },
	{ id: "wcagVersion", field: <code>wcagVersion</code>, what: <><code>'2.0'</code>, <code>'2.1'</code> oder <code>'2.2'</code>: die WCAG-Version, nach der die Scans des Profils beurteilt werden (<code>engine.wcagVersion</code>). Ohne das Feld ergibt sich die Version aus den WCAG-Tags in <code>tags</code>, und ein Profil ohne solche Tags wird nach 2.2 beurteilt. Eine eigene <code>engineOptions.wcagVersion</code> des Scans hat weiterhin Vorrang. Ab core 1.12.0.</> },
	{ id: "keepsParsing", field: <code>keepsParsing</code>, what: <><code>true</code>, wenn die Norm 4.1.1 „Syntaxanalyse“ im Wortlaut verlangt, wie EN 301 549 V3.2.1: Ein Fehlschlag dort bleibt dann bei einem 2.0- oder 2.1-Ziel ein Fehlschlag. Unter einem Profil ohne dieses Feld werten die Errata von 2023 zu WCAG 2.0 und 2.1 das Kriterium 4.1.1 für HTML und XML als erfüllt, und <code>duplicate-id</code> fragt stattdessen nach (unter 2.2, das 4.1.1 entfernt hat, fragt es nach, gleich was das Profil sagt). Nur das eigene Feld des Profils zählt: Das Profil eines Packs, das an die Stelle eines Profils von core tritt, erbt es nicht. <code>engineOptions.mappings</code> ändert nie ein Ergebnis; ein Scan, der nach einer Norm beurteilt wird, die 4.1.1 beibehält, führt daher deren Profil aus. Ab core 1.14.0.</> },
	{ id: "version", field: <><code>version</code>, <code>mappedRules</code></>, what: <>Nur beim Profil einer Norm: die Version der Norm, auf die es zielt, und <code>mappedRules: true</code>, um jede Regel auszuführen, die die Norm für diese Version zuordnet.</> },
];

export function PacksContent() {
	return (
		<>
			<p>
				Ein <strong>Pack</strong> bringt Regeln, Varianten der Regeln von core, eine Norm oder eine
				Checkliste samt ihren Profilen und Meldungen zu <code>@surea11y/core</code>. Es kommt als
				eigenes Paket, ohne einen Fork oder einen Build von core. Eine nationale Norm wie RGAA kann ein
				Pack sein, ebenso die Barrierefreiheitsrichtlinie Ihrer Organisation.
			</p>
			<p>
				Ein Scan nimmt Packs in <code>engineOptions.packs</code> entgegen und führt sie so aus wie die
				eigenen Regeln und Normen von core. Das funktioniert in Node und im Browser, aus der CLI, den
				Bindings und den Test-Matchern. Ergebnisse, Zusammenfassungen und Berichtseinträge haben
				dasselbe Format wie die von core. Packs erfordern <code>@surea11y/core</code> 1.11.1 oder
				neuer.
			</p>
			<p>
				Zwei Norm-Packs der SureA11y-Familie sind installationsbereit:{" "}
				<a href="#en-301-549-pack">EN 301 549</a> und <a href="#wai-aria-pack">WAI-ARIA 1.2</a>.
			</p>

			<h2 id="which-kind-of-pack">Welche Art von Pack</h2>
			<DataTable
				label="Arten von Packs"
				rowKey="id"
				columns={[
					{ key: "have", label: "Sie haben", wrap: true },
					{ key: "kind", label: "Art", width: "16%" },
					{ key: "holds", label: "Was es enthält", wrap: true },
				]}
				rows={kindRows}
			/>
			<p>
				Die Regeln und Profile eines Packs können jede Regel von core verwenden: Eine Checkliste oder
				eine Norm besteht größtenteils aus Regeln von core, ausgewählt und gruppiert, plus den
				wenigen Regeln, die core nicht hat. Die Beispiele auf dieser Seite verwenden{" "}
				<code>acme-policy-pack.js</code>, das kleine Pack, das jedes Binding in seinem Ordner{" "}
				<code>examples/</code> mitliefert: eine hauseigene Regel, ein Checklistenprofil (WCAG 2.2 A
				und AA, <code>region</code> und die hauseigene Regel) und zwei Checklistenpunkte.{" "}
				<a href="#start-from-the-example">Sein Quelltext</a> steht weiter unten.
			</p>

			<h2 id="en-301-549-pack">Das EN-301-549-Pack</h2>
			<p>
				<a href={pack}><code>@surea11y/pack-en301549</code></a> ist ein Normen-Pack der
				SureA11y-Familie, fertig zur Installation. Es deckt Kapitel 9 (Web) der EN 301 549 ab, in
				V3.2.1 und V4.1.1.
			</p>
			<dl>
				<dt>Ein Profil pro Version</dt>
				<dd>
					<code>en301549-v4.1.1</code> und <code>en301549-v3.2.1</code> melden jeweils ein Ergebnis
					pro Klausel.
				</dd>
				<dt>Klauseln in jedem Scan</dt>
				<dd>
					<code>mappings: ['en301549']</code> nennt die Klauseln in den Ergebnissen jedes Scans,
					auch eines WCAG-Scans.
				</dd>
				<dt>Prüfverfahren</dt>
				<dd>
					Es sagt, wie eine Person jede Klausel von Hand prüft. Wo eine Regel von core eine Klausel
					bewertet, sind das die <a href="/conformance/procedures/">Prüfverfahren</a> des
					WCAG-Kriteriums, das sie wiedergibt, gelesen als die Klausel („which fails EN 301 549
					9.1.4.3“).
				</dd>
				<dt>Reihenfolge und Sprachen der Norm</dt>
				<dd>
					Es führt die Klauseln in der eigenen Reihenfolge der Norm auf, unter den Prinzipien und
					Richtlinien von Kapitel 9. Die Norm ist ins Französische, Deutsche, Spanische und
					Japanische übersetzt. Eine Liste oder ein Arbeitsblatt ihrer Prüfverfahren und die
					Klauseltitel eines Scans sind durchgehend in diesen Sprachen zu lesen.
				</dd>
				<dt>Normdaten</dt>
				<dd>
					Es baut die Norm aus Daten (<code>standard-data.js</code>, im Format{" "}
					<code>surea11y-standard/1</code> von core) und exportiert diese Daten. Eine auf der EN 301
					549 aufbauende Norm, die ihre Klauseln in Schritte aufteilt oder eigene Anforderungen
					hinzufügt, geht mit <code>deriveStandard</code> davon aus, statt die Tabellen des Packs zu
					kopieren. Siehe{" "}
					<a href="#standards-as-data">Eine Norm als Daten oder auf anderen aufgebaut</a>.
				</dd>
			</dl>
			<p>
				Kapitel 9 ist alles, was das Pack abdeckt. Die übrigen Anforderungen der Norm haben darin
				keine Regel, kein Ergebnis und kein Prüfverfahren: die funktionalen Leistungsmerkmale in
				Kapitel 4, Kapitel 12 und die Kapitel für das, was keine Webseite ist.
			</p>
			<p>
				Jede Klausel wird so beurteilt, wie core das WCAG-Kriterium beurteilt, das sie wiedergibt.
				Daher besteht keine Klausel: Wo alle ihre Regeln bestehen, ist eine Klausel{" "}
				<code>cantTell</code>, damit eine Person den Rest prüft, wie ihr Kriterium. Siehe{" "}
				<a href="/conformance/wcag-mapping/">WCAG-Konformitätszuordnung</a>. Das Profil{" "}
				<code>en301549-v3.2.1</code> behält 4.1.1 „Syntaxanalyse“ bei, sodass eine doppelte id dort
				9.4.1.1 nicht erfüllt.
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"// npm install @surea11y/core @surea11y/pack-en301549",
					"const en301549 = require('@surea11y/pack-en301549');",
					"",
					"runDomRulesInPage(url, null, { packs: [en301549], profile: 'en301549-v4.1.1' });",
					"runDomRulesInPage(url, null, { packs: [en301549], profile: 'wcag22-aa', mappings: ['en301549:V4.1.1'] });",
				]}
			/>
			<p>
				Es ist auch ein vollständiges Beispiel für eine eigene Norm. Es hat keine Regeln: Kapitel 9
				gibt die WCAG wieder, also prüfen die Regeln von core für das jeweilige Kriterium jede
				Klausel.
			</p>
			<ul>
				<li>
					Seine Profile wählen diese Regeln (<code>tags</code>, <code>mappedRules: true</code>).
				</li>
				<li>
					Sie nennen die WCAG-Version, nach der jede Version der Norm beurteilt wird (
					<code>wcagVersion</code>), und behalten für V3.2.1 4.1.1 „Syntaxanalyse“ bei (
					<code>keepsParsing</code>).
				</li>
				<li>
					Seine Klauseln geben WCAG-Kriterien eins zu eins wieder (<code>applicability: 'wcag'</code>).
				</li>
				<li>
					Seine Regelzuordnung wird aus dem Katalog des installierten core abgeleitet, sodass eine
					Regel, die core hinzufügt, ohne Änderung am Pack abgedeckt ist. So sind 1.4.0 und 1.5.0 zu
					ihren Klauseln gekommen.
				</li>
			</ul>
			<p>
				Eine Norm mit Anforderungen, die die WCAG nicht hat, folgt derselben Form und bringt eigene
				Regeln mit. Der Quelltext des Packs ist kurz und lohnt sich neben{" "}
				<a href="#writing-a-pack">Ein Pack schreiben</a>.
			</p>
			<p>
				Core hatte EN 301 549 bis 1.13.0 eingebaut; diese Version kündigt das zugunsten dieses Packs
				ab. Siehe <a href="/conformance/wcag-mapping/#en-301-549">WCAG-Konformitätszuordnung</a>.
				Wie jedes Profil wählen die des Packs, was läuft: Eine Konformitätserklärung braucht
				weiterhin eine Person, die jede Klausel prüft.
			</p>

			<h3 id="en-301-549-releases">Welches Release für welches core</h3>
			<dl>
				<dt>1.5.0, das neueste: core 1.18 oder neuer</dt>
				<dd>
					Es gibt <code>^1.18.0</code> an. Seine Norm ist aus{" "}
					<a href="#standards-as-data">Normdaten</a> gebaut, die in core ab 1.18.0 stabil sind, daher
					lässt es spätere Minors zu und nutzt keine experimentelle API.
				</dd>
				<dd>
					Es bewertet 9.1.4.10 „Umfluss“ in beiden Versionen über{" "}
					<code>reflow-horizontal-scroll</code>. Das ist eine manuelle Regel: Sie misst den Umfluss,
					befragt eine Person zu dem, was sie findet, und scheitert nie.
				</dd>
				<dd>
					Die anderen manuellen Regeln von core 1.18 fügen Klauseln, die andere Regeln schon prüfen,
					Fragen hinzu, keine Fehlschläge: <code>form-group-name-present</code> 9.1.3.1,{" "}
					<code>symbol-graphic-contrast</code> 9.1.4.11 und <code>resize-text-content-loss</code>{" "}
					9.1.4.4.
				</dd>
				<dt>Releases 1.4: core 1.17</dt>
				<dd>
					Sie bewerten zwei weitere Klauseln mit den Regeln von core: 9.1.4.11
					„Nicht-Text-Kontrast“, in beiden Versionen, über{" "}
					<code>css-focus-indicator-suppressed</code>, und 9.2.4.11 „Fokus nicht verdeckt
					(Minimum)“ von V4.1.1 über <code>focus-not-obscured-minimum</code>.
				</dd>
				<dt>Releases 1.3: core 1.16</dt>
				<dd>Die ersten aus Normdaten gebauten, mit denselben Ergebnissen wie zuvor.</dd>
				<dt>Releases 1.2: core 1.13 bis 1.15</dt>
				<dd>Die Prüfverfahren, die Reihenfolge der Klauseln und die Übersetzungen, mit core 1.15.0 oder neuer.</dd>
				<dt>1.1.0: gebaut auf core 1.14.0</dt>
				<dd>
					Das erste, das jede Klausel so beurteilt, wie core ihr WCAG-Kriterium beurteilt. 9.1.4.5,
					9.3.3.1 und 9.4.1.3 bekamen ihre ersten Regeln (<code>image-of-text</code>,{" "}
					<code>invalid-field-error-message</code>, <code>live-region-announcements</code>). Mit core
					1.13 verhält es sich wie seine Versionen 1.0.
				</dd>
			</dl>

			<h2 id="wai-aria-pack">Das WAI-ARIA-Pack</h2>
			<p>
				<a href={ariaPack}><code>@surea11y/pack-wai-aria</code></a> ist WAI-ARIA 1.2 als Norm: ein
				Ergebnis pro Anforderung an Autorinnen und Autoren, die die Regeln prüfen können, aus den
				ARIA-Regeln von core, beurteilt nach dem eigenen Wortlaut von WAI-ARIA. Sein Profil,{" "}
				<code>wai-aria-1.2</code>, führt die ARIA-Regeln von core und die eigenen des Packs aus, und
				sonst nichts. Sein neuestes Release, 1.2.0, erfordert <code>@surea11y/core</code> 1.20.0
				oder neuer (<code>^1.20.0</code>). Für core 1.15 bis 1.19 verwenden Sie 1.1.
			</p>
			<p>
				Mit 1.2.0 stuft jede Regel des Packs ihre Befunde auf der Schweregrad-Skala von core ein.
				Eine Radiogroup, die ein anderes Element als ein Radio besitzt, ergibt bei{" "}
				<code>owned-elements</code> <code>fail</code>: WAI-ARIA 1.2, das das Pack prüft, nennt
				radio als einzige besessene Rolle. Die WCAG-Regeln von core fragen stattdessen nach einem
				solchen Kind, da WAI-ARIA 1.3 einer Radiogroup weiteren Inhalt erlaubt.
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"// npm install @surea11y/core @surea11y/pack-wai-aria",
					"const waiAria = require('@surea11y/pack-wai-aria');",
					"",
					"runDomRulesInPage(url, null, { packs: [waiAria], profile: 'wai-aria-1.2' });",
				]}
			/>
			<h3>Warum eine eigene Norm</h3>
			<p>
				Die ARIA-Regeln von core sind WCAG-Regeln. Ein WCAG-Scan meldet jede WAI-ARIA-Verletzung, die
				sie finden, als WCAG-Fehlschlag oder als Frage an eine Person.
			</p>
			<p>
				Die beiden können sich unterscheiden. Ein <code>role="grid"</code> ohne Namen verletzt
				„<span lang="en">Accessible Name Required</span>“ von WAI-ARIA mit Sicherheit. Ob es WCAG
				4.1.2 nicht erfüllt, hängt davon ab, was die Seite zeigt, also fragt WCAG. Mit core 1.15.0
				oder neuer lässt ein WCAG-Scan nur dort scheitern, wo WCAG scheitert; siehe{" "}
				<a href="/help/faq/#results-changed-1-15">„Meine Ergebnisse haben sich nach dem Update auf core 1.15 geändert“</a>.
				Dieses Pack liest dieselben Befunde nach WAI-ARIA, wo das Grid scheitert.
			</p>
			<DataTable
				label="Anforderungen von WAI-ARIA 1.2 im Pack"
				rowKey="id"
				columns={[
					{ key: "req", label: "Anforderung", width: "30%" },
					{ key: "title", label: "Titel", wrap: true },
				]}
				rows={ariaRequirementRows}
			/>
			<p>
				Jede Anforderung ist ein Ergebnis, <code>{"wai-aria-1.2-<requirement>"}</code>:
			</p>
			<dl>
				<dt><code>fail</code></dt>
				<dd>
					Eine Regel hat gefunden, was WAI-ARIA nach eigener Aussage von Autorinnen und Autoren
					verlangt (MUST) oder verbietet (MUST NOT).
				</dd>
				<dt><code>cantTell</code></dt>
				<dd>
					Sonst: ein Befund, von dem WAI-ARIA nur abrät (SHOULD, „not recommended“), oder gar kein
					Befund. Die Regeln prüfen, was das Markup angibt, nicht alles, was eine Anforderung abdeckt,
					etwa was ein Script ändert oder was ein Browser berechnet.
				</dd>
			</dl>
			<p>Eine Anforderung ergibt nie allein aufgrund der Regeln <code>pass</code>.</p>
			<p>
				Neben den Regeln von core hat das Pack elf eigene. Sie prüfen Anforderungen, die keine Regel
				von core prüft, weil diese keine plausible Auswirkung auf WCAG haben:
			</p>
			<ul>
				<li>das <code>aria-controls</code> einer Scrollbar</li>
				<li>die Artikel eines Feeds</li>
				<li>den Kontext einer Bildunterschrift</li>
				<li>das Popup einer Combobox</li>
				<li>die besessenen Elemente eines Spinbuttons</li>
				<li>Tabellenindizes</li>
				<li><code>aria-setsize</code></li>
				<li><code>aria-keyshortcuts</code></li>
				<li>die Namen von Toolbars</li>
				<li>präsentationale Elemente</li>
				<li>
					<code>wai-aria-role-name-present</code>, eine Variante von{" "}
					<code>aria-role-name-present</code> aus core, die jede Rolle abdeckt, für die WAI-ARIA
					einen Namen verlangt (application, marquee, table, tabpanel und treegrid zusätzlich zu denen
					von core)
				</li>
			</ul>
			<p>Der eigene Text des Packs ist englisch.</p>
			<h3>Mit WCAG oder einer anderen Norm</h3>
			<p>
				Ein Scan kann die Seite zugleich nach WAI-ARIA und WCAG beurteilen (siehe{" "}
				<a href="#with-other-profiles">Neben anderen Profilen</a>) oder mit beiden Packs nach EN 301
				549 und WAI-ARIA:
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"const result = runDomRulesInPage(url, null, {",
					"  packs: [waiAria],",
					"  profile: ['wcag22-aa', 'wai-aria-1.2']",
					"});",
					"",
					"// <div role=\"group\" aria-checked=\"true\">: an attribute the role doesn't",
					"// support, a question for WCAG 4.1.2 and a failure of WAI-ARIA.",
					"const check = result.checksResults.find((c) => c.ruleId === 'aria-allowed-attr');",
					"check.verdicts;     // { 'wcag22-aa': 'cantTell', 'wai-aria-1.2': 'fail' }",
					"check.outcome;      // 'fail', the worst of them, which SARIF and JUnit gate on",
					"check.checkOutcome; // 'cantTell', the rule's own, which WCAG's criteria read",
					"",
					"result.profiles['wai-aria-1.2'].rulesResults; // this standard's results, by id",
				]}
			/>
			<p>
				Eine Regel, die beide Profile ausführen, ist eine Prüfung mit einem Urteil von jedem. Namen
				sind die Ausnahme: Unter <code>wai-aria-1.2</code> prüft sie die Variante des Packs. Ein{" "}
				<code>role="grid"</code> ohne Namen sind also zwei Prüfungen:{" "}
				<code>aria-role-name-present</code> von core (<code>{"{ 'wcag22-aa': 'cantTell' }"}</code>)
				und die Variante (<code>{"{ 'wai-aria-1.2': 'fail' }"}</code>).
			</p>
			<p>
				Mit core 1.18 ergibt ein Scan nur des Profils <code>wai-aria-1.2</code> dasselbe: Die Prüfung
				der Variante scheitert, wie die Anforderung <code>name-required</code>. Mit core 1.17 war die
				Prüfung <code>cantTell</code>, und nur die Anforderung scheiterte. Siehe{" "}
				<a href="#sending-findings-to-requirements">Befunde Anforderungen zuweisen</a>.
			</p>
			<h3>Wie eine Person eine Frage beantwortet</h3>
			<p>
				Unter <code>wai-aria-1.2</code> stehen die Schritte der Fragen von core, die diese Norm
				stellt, im Wortlaut von WAI-ARIA. Sie nennen, was der Befund gefunden hat („When the page was
				scanned, the element it controls had role dialog“). Ein Scan, der auch ein WCAG-Profil
				ausführt, behält die Schritte von core, die das WCAG-Kriterium nennen.
			</p>
			<p>
				<code>{"proceduresFor('name-required', { packs: [waiAria], standard: 'wai-aria' })"}</code>{" "}
				liefert die Checkliste jeder Anforderung. Sie führt die gültigen Rollen, Zustände und Werte
				vollständig auf, aus den Tabellen der Empfehlung.
			</p>
			<p>
				<code>docs/COVERAGE.md</code> des Packs führt jede Anforderung von WAI-ARIA 1.2 an
				Autorinnen und Autoren auf, die eine Regel aus dem Markup prüfen kann, ein Fall pro Rolle,
				Zustand oder Eigenschaft, und was das Profil aus jedem macht.
			</p>
			<p>
				Ab Version 1.1.0 des Packs nennen die Meldungen seiner Regeln, was einen Befund verursacht.
				Wo ein Wert beinahe richtig ist, nennen sie den beinahe richtigen: eine falsch geschriebene
				Rolle oder ein falsch geschriebenes Attribut oder die Größe, die die meisten Elemente einer
				Gruppe angeben.
			</p>
			<p>
				Es ist auch das ausgearbeitete Beispiel einer Norm, die sich sicher ist, wo WCAG fragt:{" "}
				<code>rule-map.js</code> führt für jede ARIA-Regel von core auf, was jeder Reason-Code unter
				WAI-ARIA bedeutet, mit <code>outcome: 'fail'</code> für ein MUST (siehe{" "}
				<a href="#sending-findings-to-requirements">Befunde Anforderungen zuweisen</a>).
			</p>

			<h2 id="using-a-pack">Ein Pack verwenden</h2>

			<h3 id="from-node">Aus Node</h3>
			<CodeBlock
				lang="js"
				lines={[
					"const { runDomRulesInPage, getChecksCatalog } = require('@surea11y/core');",
					"const acmePolicy = require('./acme-policy-pack');",
					"",
					"const result = runDomRulesInPage(url, null, { packs: [acmePolicy], profile: 'acme-web-2026' }, null);",
					"result.engine.packs;   // ['@acme/a11y-policy@1.0.0']",
					"getChecksCatalog({ packs: [acmePolicy] }); // core's rules and the pack's",
				]}
			/>
			<p>
				Das Pack wird einmal vorbereitet und für den nächsten Scan mit demselben Pack-Objekt
				behalten. Ein Crawl, der jeder Seite dieselben Packs übergibt, bereitet sie nur einmal vor.
			</p>
			<p>
				<code>definePack</code> friert das Pack-Objekt ein: Behandeln Sie es als unveränderlich, und
				verwenden Sie zwischen Scans dasselbe Objekt wieder. Mit core 1.18.0 oder neuer wird ein Pack,
				das als einfaches Objekt ohne <code>definePack</code> übergeben wird, nicht eingefroren. Der
				Scan verwendet eine eingefrorene Kopie seiner Daten, mit seinen Funktionen, wie sie sind. Das
				Pack und jedes Ihrer Objekte, die es erreicht, bleiben, wie sie waren, und der nächste Scan
				sieht eine spätere Änderung am Pack.
			</p>
			<p>Ein übergebenes Pack wird für den Scan registriert; seine Regeln wählt das nicht aus.</p>
			<ul>
				<li>
					Eine Regel des Packs, die das Namensraum-Tag des Packs trägt, ist eine Opt-in-Regel. Ohne
					eines der Profile des Packs läuft sie nur, wenn sie über ihre ID oder über dieses Tag
					ausgewählt wird. Siehe <a href="#names">Namen</a>.
				</li>
				<li>
					Eine Regel des Packs ohne das Tag wird ausgewählt wie die Regeln von core, sodass ein
					Standard-Scan mit dem Pack sie ausführt.
				</li>
			</ul>
			<p>
				Ergänzen Sie <code>{"runOnly: { bestPractices: true }"}</code> neben dem Profil, um auch die
				Best Practices auszuführen.
			</p>

			<h3 id="with-a-browser-binding">Mit einem Browser-Binding</h3>
			<p>
				Playwright, Puppeteer, Selenium und WebdriverIO nehmen das Pack-Objekt in{" "}
				<code>.withPacks()</code> entgegen und registrieren es vor dem Scan in der Seite, mit{" "}
				<code>.frames(true)</code> auch in jedem Frame:
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"const { A11yCoreBuilder, getScanGaps } = require('@surea11y/playwright');",
					"const acmePolicy = require('./acme-policy-pack');",
					"",
					"const results = await new A11yCoreBuilder({ page })",
					"  .withPacks(acmePolicy)",
					"  .options({ profile: 'acme-web-2026' })",
					"  .analyze();",
					"",
					"results.engine.packs;   // ['@acme/a11y-policy@1.0.0']",
					"",
					"// A checklist's items, each one result, beside core's WCAG rollups:",
					"results.rulesResults.filter((r) => r.meta && r.meta.standard === 'Acme web policy');",
				]}
			/>
			<p>
				Übergeben Sie ein Array oder rufen Sie <code>.withPacks()</code> erneut auf, um mit mehreren
				Packs zu scannen. Die Bindings teilen sich <code>.withPacks()</code>, aber jeder Builder
				nimmt sein eigenes Treiberobjekt (<code>{"{ page }"}</code>, <code>{"{ driver }"}</code>{" "}
				oder <code>{"{ browser }"}</code>) und braucht seine eigene Einrichtung. Siehe{" "}
				<a href="/getting-started/playwright/">Playwright</a>,{" "}
				<a href="/getting-started/puppeteer/">Puppeteer</a>,{" "}
				<a href="/getting-started/selenium/">Selenium</a> und{" "}
				<a href="/getting-started/webdriverio/">WebdriverIO</a>.
			</p>

			<h3 id="with-cypress">Mit Cypress</h3>
			<p>
				Ein Pack wird in Node vorbereitet, und eine Cypress-Spec läuft im Browser. Daher nimmt{" "}
				<code>.withPacks()</code> in Cypress den Modulnamen jedes Packs entgegen (einen Paketnamen
				oder einen Pfad ab dem Projektverzeichnis), und das Plugin des Bindings bereitet das Pack in
				Node vor. Registrieren Sie das Plugin einmal:
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"// cypress.config.js",
					"const { defineConfig } = require('cypress');",
					"const surea11y = require('@surea11y/cypress/plugin');",
					"",
					"module.exports = defineConfig({",
					"  e2e: {",
					"    setupNodeEvents(on, config) {",
					"      surea11y(on, config);",
					"    }",
					"  }",
					"});",
				]}
			/>
			<CodeBlock
				lang="js"
				lines={[
					"new A11yCoreBuilder()",
					"  .withPacks('./examples/acme-policy-pack.js') // or a package name, '@acme/a11y-policy'",
					"  .options({ profile: 'acme-web-2026' })",
					"  .analyze()",
					"  .then((results) => {",
					"    expect(results.engine.packs).to.deep.equal(['@acme/a11y-policy@1.0.0']);",
					"  });",
				]}
			/>
			<p>
				<code>.analyze()</code> fragt das Plugin über <code>cy.task</code> nach dem Script, das die
				Packs registriert, und führt es in der Seite aus, mit <code>.frames(true)</code> auch in
				jedem Frame desselben Ursprungs. Das Plugin behält ein Pack für den Rest des Laufs, daher
				zeigt sich eine Änderung an der Datei eines Packs beim nächsten <code>cypress run</code>{" "}
				oder nach einem Neustart von <code>cypress open</code>. Ein Pack-Objekt, wie es die anderen
				Bindings annehmen, wirft bei <code>.withPacks()</code> einen Fehler: Es lässt sich nicht im
				Browser vorbereiten.
			</p>

			<h3 id="with-the-test-matchers">Mit den Test-Matchern</h3>
			<p>
				<code>@surea11y/test-matchers</code> scannt in Node, daher wird ein Pack als das Objekt
				selbst übergeben:
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"const acmePolicy = require('./acme-policy-pack');",
					"const policy = { packs: [acmePolicy], profile: 'acme-web-2026' };",
					"",
					"test(\"a page that breaks the pack's house rule fails the assertion\", () => {",
					"  document.body.innerHTML = '<main><h1>Welcome</h1><video autoplay src=\"intro.mp4\"></video></main>';",
					"  expect(document).not.toHaveNoA11yViolations(policy);",
					"});",
				]}
			/>
			<p>
				Halten Sie die Pack-Objekte an einer Stelle (einer Setup-Datei oder einem Modul), sodass
				jeder Test dieselben übergibt. Ein Pack, das nicht gelaufen ist, lässt die Assertion
				scheitern. Siehe <a href="/getting-started/test-matchers/#packs">test-matchers</a>.
			</p>

			<h3 id="from-the-cli">Aus der CLI</h3>
			<CodeBlock
				lines={[
					{ text: "surea11y scan ./dist/index.html --pack ./acme-policy-pack.js --profile acme-web-2026", command: true },
					{ text: "surea11y scan ./dist/index.html --pack @acme/a11y-policy --profile acme-web-2026", command: true },
				]}
			/>
			<p>
				<code>--pack</code> nimmt einen Paketnamen, aufgelöst aus dem Projekt des
				Arbeitsverzeichnisses, oder einen Pfad entgegen und lässt sich für mehrere Packs
				wiederholen. Das Pack lädt <code>@surea11y/core/pack</code>, das neben der CLI installiert
				wird, wenn Sie <code>@surea11y/cli</code> im Projekt installieren. Siehe{" "}
				<a href="/getting-started/cli/#packs">CLI</a>.
			</p>

			<h3 id="in-a-page-of-your-own">In einer eigenen Seite</h3>
			<p>
				Für eine Browser-Erweiterung oder ein eigenes <code>page.evaluate</code> fügen Sie{" "}
				<code>packScript([acmePolicy])</code> aus <code>@surea11y/core/pack</code> nach dem
				Browser-Bundle von core ein. Oder Sie liefern eine einzige Datei aus, die mit{" "}
				<code>buildBrowserBundle({"{ packs: [acmePolicy] }"})</code> gebaut wurde. Nennen Sie das
				Pack als <code>name@version</code>. Siehe{" "}
				<a href="/getting-started/standalone/#packs-in-a-page">Standalone</a>.
			</p>
			<p>
				Für eine Seite, die ihre Scripts als Dateien lädt, eignet sich die eine Datei aus{" "}
				<code>buildBrowserBundle</code> am besten: Das Script eines Packs läuft nur mit dem core, der
				es geschrieben hat.
			</p>
			<p>
				Eine Seite mit dem Bundle eines anderen core überspringt das Pack, und <code>skippedPacks</code>{" "}
				nennt die beiden Versionen. Erzeugen Sie diese Datei daher für jede Version von core oder des
				Packs neu.
			</p>

			<h3 id="with-other-profiles">Neben anderen Profilen</h3>
			<p>
				Das Profil eines Packs kann in einem Scan neben dem von WCAG oder neben dem eines anderen
				Packs laufen. Mit core 1.15.0 oder neuer nimmt <code>profile</code> eine Liste, und jedes
				Profil beurteilt die Seite so, wie es das allein täte. Siehe{" "}
				<a href="/configuration/engine-options/#several-profiles">Engine-Optionen</a>.
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"const result = runDomRulesInPage(url, null, {",
					"  packs: [acmePolicy, en301549],",
					"  profile: ['acme-web-2026', 'en301549-v4.1.1']",
					"});",
					"result.engine.profiles; // ['acme-web-2026', 'en301549-v4.1.1']",
					"result.profiles['acme-web-2026'].rulesResults; // the policy's items, by id",
				]}
			/>
			<p>
				Ein Befund, dessen sich eine Norm sicher ist, wo WCAG fragt (<code>outcome: 'fail'</code>{" "}
				in ihrer Regelzuordnung), lässt den Scan scheitern. Seine <code>verdicts</code> sagen, was
				jedes Profil daraus macht.
			</p>
			<ul>
				<li>
					Die <code>policy</code> eines Scans gilt für jedes Urteil. Wo sie <code>fail</code> nicht
					zulässt, ist eine Prüfung, die eine Norm scheitern lässt, <code>cantTell</code>, mit{" "}
					<code>policyOutcome: 'fail'</code>.
				</li>
				<li>
					Ein Profil, dessen Norm keinen der Befunde einer Regel zählt, gibt der Prüfung das eigene
					Ergebnis der Regel, nicht <code>pass</code>, wie ein Scan nur dieses Profils.
				</li>
				<li>
					Ein Profil, dessen Pack übersprungen wird, steht in <code>engine.profilesNotRun</code>,
					und die anderen laufen trotzdem.
				</li>
			</ul>
			<p>
				Die Bindings nehmen die Liste in <code>.options({"{ profile }"})</code>, die Test-Matcher in
				ihren Optionen und die CLI als wiederholtes <code>--profile</code>.
			</p>

			<h2 id="what-a-scan-reports">Was ein Scan meldet</h2>
			<ul>
				<li>
					<code>engine.packs</code> nennt jedes Pack, das gelaufen ist, als{" "}
					<code>name@version</code>, und <code>engine.profile</code> das Profil, das angewendet
					wurde. Mit core 1.18.0 oder neuer nennen auch die Berichte sie: der HTML-Bericht neben der
					Engine, SARIF in <code>tool.extensions</code> und <code>runs[0].properties.packs</code>,
					JUnit als Property <code>packs</code> und EARL als <code>dct:hasPart</code> des
					Prüfwerkzeugs.
				</li>
				<li>
					Die Regeln eines Packs erscheinen in <code>checksResults</code> wie die von core, mit IDs,
					die mit seinem Namensraum beginnen (<code>acme-no-autoplay</code>). Eine Überschreibung
					zählt anstelle der Regel von core, die sie ersetzt, dort, wohin ihre eigene Zuordnung sie
					stellt.
				</li>
				<li>
					Eine Regel eines Packs, die einem WCAG-Kriterium zugeordnet ist, zählt für die
					Zusammenfassung dieses Kriteriums, es sei denn, sie trägt das Opt-in-Namensraum-Tag des
					Packs. Solche Regeln prüfen, was die WCAG nicht verlangen, und zählen daher nur in den
					eigenen Zusammenfassungen des Packs. Ihr <code>wcagSc</code> nennt trotzdem die
					WCAG-Kriterien, die sie prüfen, für die Berichte. Keine andere Norm beansprucht sie, auch
					nicht EN 301 549, die jede Regel über ihre WCAG-Kriterien zuordnet.
				</li>
				<li>
					Mit core 1.18.0 oder neuer hält die Engine die Regeln eines Packs wie die von core an{" "}
					<code>excludeSelectors</code>: Ein Vorkommen an einem ausgeschlossenen Element wird
					verworfen und in <code>excludedOccurrences</code> gezählt, und ein Ergebnis, dem kein
					Vorkommen bleibt, ist <code>notApplicable</code>.
				</li>
				<li>
					Die Punkte einer Checkliste oder die Anforderungen einer Norm sind Zusammenfassungen in{" "}
					<code>rulesResults</code>, mit dem Namen der Checkliste oder Norm als{" "}
					<code>meta.standard</code>. Der <a href="/results-reports/html-report/">HTML-Bericht</a>{" "}
					zeigt sie in einem eigenen Abschnitt, <a href="/results-reports/sarif-report/">SARIF</a>{" "}
					taggt jede Regel mit den Punkten, zu denen sie gehört (<code>acme-images</code>), und{" "}
					<a href="/results-reports/junit-report/">JUnit</a> führt sie als Eigenschaften auf.{" "}
					<code>standards</code> des Ergebnisses nennt die Checkliste, sodass ein gespeichertes
					Ergebnis überall gleich dargestellt wird.
				</li>
				<li>
					Ändert ein Profil über sein Feld <code>severity</code> den Schweregrad einer Regel, zeigen
					die betroffenen Ergebnisse den neuen Schweregrad, und der ursprüngliche Schweregrad der
					Regel bleibt als <code>ruleSeverity</code> erhalten.
				</li>
				<li>
					In einem Scan mehrerer Profile führt <code>engine.profiles</code> die auf, die gelaufen
					sind, <code>profiles[id]</code> enthält die Zusammenfassungen jedes einzelnen, und die{" "}
					<code>verdicts</code> jedes Befunds sagen, was jedes Profil daraus macht (
					<a href="/results-reports/output-schema/#several-profiles">Ausgabeschema</a>).
				</li>
				<li>
					„Was ein Mensch noch prüfen muss“ im HTML-Bericht folgt der Norm des Packs, unter ihren
					eigenen Nummern, wo der Scan ihr Profil ausgeführt hat und die Norm{" "}
					<a href="#procedures">Prüfverfahren</a> mitbringt.
				</li>
			</ul>

			<h2 id="when-a-pack-doesnt-run">Wenn ein Pack nicht läuft</h2>
			<p>
				Ein Scan überspringt ein Pack, das er nicht ausführen kann. Er läuft ohne es, warnt und
				listet es in <code>skippedPacks</code> als <code>{"{ name, reason }"}</code>. Ein Pack wird
				übersprungen, wenn:
			</p>
			<ul>
				<li>
					sein <code>core</code>-Bereich das installierte core ausschließt.
				</li>
				<li>es nicht gültig ist.</li>
				<li>
					es nicht zu core passt: eine Regel-ID außerhalb seines Namensraums, ein
					Wörterbuchschlüssel, den core hat, eine Variante einer Regel, die es nicht gibt.
				</li>
				<li>
					es in einer Seite in <code>engineOptions.packs</code> genannt ist, aber kein Aufruf von{" "}
					<code>packScript</code> es registriert hat oder es mit einer anderen core-Version
					registriert wurde.
				</li>
				<li>
					es auf einem anderen Pack aufbaut und die Packs, die es nutzt, nicht in der Version im Scan
					sind, mit der es erstellt wurde. Die Packs, die es nutzen, werden ebenfalls übersprungen. Ab
					core 1.17.0; siehe{" "}
					<a href="#a-pack-built-on-another-pack">Ein Pack, das auf einem anderen aufbaut</a>.
				</li>
				<li>
					es beim Lesen einen Fehler wirft: ein Getter oder eine Proxy-Trap auf seinem{" "}
					<code>name</code>, <code>version</code>, <code>standard</code> oder sonst etwas. Ab core
					1.18.0; ein älteres core warf den Fehler.
				</li>
				<li>
					sein Bereich kein späteres Minor zulässt (<code>~1.17</code>, <code>~1.18</code>) und das
					core des Scans ein späteres ist, bis das Pack ihn erweitert. Siehe{" "}
					<a href="#experimental">Experimentelle APIs</a>.
				</li>
			</ul>
			<p>
				Unter <code>strictOptions</code> wirft ein übersprungenes Pack stattdessen einen Fehler mit{" "}
				<code>code: 'INVALID_ENGINE_OPTIONS'</code>, wie jeder Fehler in{" "}
				<code>engineOptions.packs</code>. Zwei Packs, die miteinander kollidieren (ein
				Wörterbuchschlüssel, den beide definieren, zwei Normen mit einem Schlüssel), werfen immer einen
				Fehler. Jede Art, zwischen ihnen zu wählen, hinge von der Reihenfolge ab, in der sie übergeben
				wurden.
			</p>
			<p>
				Ein Scan kann also ohne die Prüfungen enden, für die Sie das Pack hinzugefügt haben. Ein Tool,
				das von einem Pack abhängt, sollte <code>skippedPacks</code> prüfen, bevor es den Scan als
				vollständig behandelt.
			</p>
			<p>Jedes Tool macht aus einem übersprungenen Pack einen sichtbaren Fehlschlag:</p>
			<ul>
				<li>
					Die Browser-Bindings prüfen jedes Pack beim Aufruf von <code>.withPacks()</code> und werfen
					vor dem Scan einen Fehler bei einem Pack, das core nicht ausführen kann. Ein Pack, das die
					Seite dann nicht ausführt, ist eine Lücke <code>'pack-skipped'</code> in{" "}
					<code>getScanGaps(results)</code>, und <code>.analyze()</code> warnt davor, sodass ein
					Test, der die Lücken prüft, fehlschlägt.
				</li>
				<li>Die Test-Matcher lassen die Assertion scheitern und nennen das Pack und den Grund.</li>
				<li>
					Die CLI endet mit Exit-Code <code>2</code>, ohne einen Bericht oder eine Baseline zu
					schreiben, bei einem Pack, das sie nicht finden oder laden kann, oder einem, das die Engine
					überspringt.
				</li>
			</ul>
			<p>
				Installieren Sie das Pack neben <code>@surea11y/core</code> und dem Paket, das es
				ausführt, damit alle drei dieselbe Kopie von core nutzen.
			</p>

			<h2 id="writing-a-pack">Ein Pack schreiben</h2>

			<h3 id="start-from-the-example">Vom Beispiel ausgehen</h3>
			<p>
				Ein Pack ist ein Objekt, das mit <code>definePack</code> aus{" "}
				<code>@surea11y/core/pack</code> erstellt wird. Das ist <code>acme-policy-pack.js</code>,
				das Beispiel, das die Bindings mitliefern:
			</p>
			<CodeBlock lang="js" lines={examplePack} />
			<p>
				Sein Profil, <code>acme-web-2026</code>, führt die Regeln für WCAG 2.2 A und AA aus core
				aus, die Best-Practice-Regel <code>region</code>, die kein WCAG-Tag auswählt, und die
				hauseigene Regel. Seine zwei Zusammenfassungen sind die Punkte der Checkliste: Jede
				gruppiert Regeln, aus core oder dem Pack, zu einem Ergebnis.
			</p>

			<p>
				Für eine Norm ist das <a href="#en-301-549-pack">EN-301-549-Pack</a> ein vollständiges,
				veröffentlichtes Beispiel.
			</p>

			<h3 id="create-one">Eines mit <code>surea11y-pack new</code> erstellen</h3>
			<p>Für ein eigenes Pack gehen Sie von einem erzeugten Paket aus:</p>
			<CodeBlock
				lines={[
					{ text: "npx -p @surea11y/core surea11y-pack new acme-a11y --name @acme/a11y-pack", command: true },
					"# or, for a standard:",
					{ text: "npx -p @surea11y/core surea11y-pack new city-standard --name @city/a11y-standard --kind standard --title \"City Standard\"", command: true },
					"# or, for a standard built on another pack's (installed first, here EN 301 549):",
					{ text: "npx -p @surea11y/core surea11y-pack new city-en301549 --name @city/a11y-en301549 --kind derived --from @surea11y/pack-en301549", command: true },
					"",
					{ text: "cd acme-a11y", command: true },
					{ text: "npm install", command: true },
					{ text: "npx playwright install chromium   # once, for npm run docs", command: true },
					{ text: "npm test && npm run lint && npm run docs", command: true },
				]}
			/>
			<p>
				Das Pack funktioniert direkt nach dem Erzeugen: Seine Tests bestehen, seine Regeln bestehen
				den Lint ohne Befunde, seine Beispiele stimmen mit seinen Regeln überein. Ändern Sie es von
				dort aus Schritt für Schritt und führen Sie dabei <code>npm test</code> aus.
			</p>
			<p>
				<code>surea11y-pack new</code> prüft das Pack vor dem Schreiben so, wie ein Scan es täte. Es
				lehnt einen Namen, Namensraum oder Titel ab, der es ungültig machen würde, und sagt, warum. Ein
				Titel <code>WCAG</code> etwa gibt seine Norm als eine von core aus.
			</p>
			<p>
				Ein abgeleitetes Pack (<code>--kind derived</code>, ab core 1.17.0) ist die Basis
				unverändert, ohne eigene Regeln, bis Sie es ändern. Siehe{" "}
				<a href="#a-pack-built-on-another-pack">Ein Pack, das auf einem anderen aufbaut</a>.
			</p>
			<p>Die erzeugte README geht jede Datei durch:</p>
			<DataTable
				label="Dateien eines erzeugten Packs"
				rowKey="id"
				columns={[
					{ key: "file", label: "Datei", width: "40%", wrap: true },
					{ key: "what", label: "Was sie enthält", wrap: true },
				]}
				rows={fileRows}
			/>

			<h3 id="names">Namen</h3>
			<dl>
				<dt>Paketname und Version</dt>
				<dd>
					Ein npm-Paketname und eine vollständige Version (<code>1.0.0</code>). Ein Scan meldet sie
					in <code>engine.packs</code>.
				</dd>
				<dt>Der Namensraum</dt>
				<dd>
					<code>namespace: 'acme'</code> hält die IDs des Packs von denen von core und anderer Packs
					getrennt. Jede Regel-, Zusammenfassungs- und Profil-ID beginnt mit ihm und <code>-</code>.
				</dd>
				<dd>
					Er darf kein Präfix von Regel-IDs aus core sein: <code>img</code>, <code>aria</code> oder{" "}
					<code>link</code> wären es, wie in <code>img-alt-present</code>. Er darf nicht mit{" "}
					<code>wcag</code> beginnen, und zwei Packs in einem Scan können ihn nicht teilen.
				</dd>
				<dd>
					Er ist außerdem das Tag, das die eigenen Regeln des Packs zu Opt-in-Regeln macht. Eine Regel
					mit diesem Tag läuft nur unter einem der Profile des Packs, über ihre ID oder über das Tag (
					<code>optInRules: ['acme']</code>). Standardmäßig führt ein Scan, der auf WCAG zielt, sie
					also nicht aus.
				</dd>
				<dd>
					Das Freischalten des Tags mit <code>optInRules</code> entfernt weder das Profil noch die
					Filter des Scans. Unter einem WCAG-Profil läuft eine freigeschaltete Regel nur, wenn ihre
					Tags auch zu diesem Profil passen.
				</dd>
				<dd>
					Lassen Sie das Tag bei einer Regel weg, die in jedem Scan mit dem Pack laufen soll. Sie wird
					dann ausgewählt wie die Regeln von core: Ein Scan, der auf WCAG zielt, kann sie ausführen
					und ihre Fehlschläge melden, wenn ihre Tags passen.
				</dd>
				<dt><code>core</code></dt>
				<dd>
					Der Bereich der core-Versionen, mit denen das Pack funktioniert (<code>'^1.11.1'</code>),
					gelesen so, wie npm Bereiche liest. Ein Scan mit einem core außerhalb davon überspringt das
					Pack, mit dem Grund in <code>skippedPacks</code>. Beginnen Sie neue Packs mit 1.11.1: Dem
					Paket 1.11.0 fehlte eine Datei, die Packs in Node brauchen.
				</dd>
				<dd>
					<code>surea11y-pack new</code> schreibt die Version, die das Pack erzeugt hat (
					<code>^1.20.0</code>). Behalten Sie einen Bereich, der bei 1.14 beginnt, wenn das Pack
					nutzt, was 1.14 hinzugefügt hat: <code>meta.review</code>, Zeilen mit{" "}
					<code>reasonCodes</code> und <code>findings</code>, <code>meta.contributions</code>,{" "}
					<code>applicability</code>, <code>partial</code> oder <code>keepsParsing</code>. Lassen Sie
					ihn bei 1.15 beginnen, wenn das Pack <code>outcome: 'fail'</code> nutzt.
				</dd>
				<dd>
					Was 1.15 sonst liest, ignoriert ein älteres core: die Prüfverfahren, Gruppen und
					Übersetzungen einer Norm und ihre eigenen Prüfschritte.
				</dd>
				<dd>
					Lassen Sie ihn bei 1.20 beginnen, wenn eine Regel ihre Befunde einstuft (
					<code>meta.severities</code>): Ein älteres core gibt jedem Befund einer solchen Regel ihren{" "}
					<code>defaultSeverity</code>.
				</dd>
				<dd>
					Ein Pack, das eine API nutzt, die core als experimentell kennzeichnet, gibt einen Bereich an,
					der kein späteres Minor zulässt (<code>'~1.20.0'</code>). Siehe{" "}
					<a href="#experimental">Experimentelle APIs</a>.
				</dd>
				<dt><code>title</code></dt>
				<dd>Der Name, unter dem Ergebnisse und Berichte eine Checkliste führen.</dd>
				<dt><code>description</code></dt>
				<dd>
					Ein Satz dazu, was das Pack prüft, für Tools, in denen Nutzende Packs auswählen können (
					<code>describePacks</code> gibt ihn zurück).
				</dd>
			</dl>

			<h3 id="profiles">Profile</h3>
			<p>
				Ein Profil ist eine benannte Auswahl, ausgeführt mit <code>engineOptions.profile</code>. Eine
				Regel läuft darunter, wenn sie eines seiner <code>tags</code> trägt oder ihre ID in{" "}
				<code>rules</code> steht und sie nicht in <code>exclude</code> steht; die Regeln des Packs,
				die das Tag seines Namensraums tragen, laufen unter jedem Profil des Packs.
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"profiles: {",
					"  'acme-policy': {",
					"    tags: wcagTags('2.2', ['A', 'AA']),               // core's WCAG 2.2 A and AA rules",
					"    rules: ['region', 'heading-order'],               // and these, by id",
					"    exclude: { rules: ['contrast-minimum'] },         // but not this one",
					"    severity: { 'img-alt-present': 'critical' }       // and this one is critical here",
					"  },",
					"  'acme-quick': {",
					"    tags: [],",
					"    rules: ['img-alt-present', 'link-name-present', 'page-title-present']",
					"  }",
					"}",
				]}
			/>
			<DataTable
				label="Felder eines Profils"
				rowKey="id"
				columns={[
					{ key: "field", label: "Feld", width: "22%" },
					{ key: "what", label: "Was es bewirkt", wrap: true },
				]}
				rows={profileFieldRows}
			/>
			<p>
				<strong>Ein Profil, das nur ausführt, was seine Norm verlangt.</strong> Das Profil einer
				Norm mit <code>{"tags: [<ns>]"}</code> und <code>mappedRules: true</code> führt die eigenen
				Regeln des Packs und die Regeln von core aus, die seine Zuordnung mit einer Anforderung
				verknüpft. Sonst läuft nichts: Keine Regel prüft, was die Norm nicht verlangt, und die
				Ergebnisse enthalten keine WCAG-Kriterien.
			</p>
			<p>
				Ohne WCAG-Tag sagt allerdings nichts, auf welcher WCAG-Version die Norm aufbaut, und der Lauf
				wird nach 2.2 beurteilt. Für eine Norm, die auf 2.1 aufbaut, ist das falsch: Der Lauf meldet
				Kriterien von 2.2, etwa 2.5.8, die die Norm nicht hat.
			</p>
			<p>
				Geben Sie die Version an, und <code>keepsParsing: true</code>, wenn die Norm 4.1.1
				„Syntaxanalyse“ weiterhin verlangt. Die erzeugte <code>index.js</code> liest die Version aus{" "}
				<code>requirements.js</code>, wo jede Version der Norm die WCAG-Version nennt, auf der sie
				aufbaut (<code>{"{ version: '1.0', wcagVersion: '2.2' }"}</code>):
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"'city-1.0': {",
					"  version: '1.0',",
					"  tags: ['city'],                      // the pack's own rules",
					"  mappedRules: true,                   // and the core rules its map links to a requirement",
					"  wcagVersion: wcagVersionOf('1.0')    // judged by the WCAG version requirements.js gives for 1.0",
					"}",
				]}
			/>
			<p>
				Die Regeln von core mit ihren IDs und Tags stehen unter <a href="/rules/">Regeln</a>.
			</p>

			<h3 id="checklist-items-and-requirements">Checklistenpunkte und Anforderungen</h3>
			<p>
				<strong>Die Punkte einer Checkliste</strong> sind ihre <code>rollups</code>:{" "}
				<code>{"{ id, title, checksIds }"}</code>, die jeweils Regeln zu einem Ergebnis gruppieren.
				Ein Punkt ergibt <code>fail</code>, wenn eine seiner Regeln <code>fail</code> ergibt, und{" "}
				<code>pass</code>, wenn alle bestehen. Ergibt keine Regel <code>fail</code>, aber eine{" "}
				<code>cantTell</code>, ist auch der Punkt <code>cantTell</code>: Er erfordert eine manuelle
				Prüfung. Ein Pack gibt
				entweder <code>profiles</code> und <code>rollups</code> an, eine Checkliste, oder einen{" "}
				<code>standard</code>, nicht beides.
			</p>
			<p>
				<strong>Die Anforderungen einer Norm</strong> stammen aus zwei Tabellen, die der Generator
				schreibt: <code>requirements.js</code> (pro Version Nummer, Wortlaut und WCAG-Kriterien jeder
				Anforderung) und <code>rule-map.js</code> (welche Anforderungen jede Regel prüft und warum).{" "}
				<code>ruleMappedStandard()</code> aus <code>@surea11y/core/pack</code> macht daraus die
				Norm: eine Zusammenfassung pro Anforderung, die Anforderungen, die das Ergebnis jeder Regel
				nennt, und Prüfungen beider Tabellen beim Vorbereiten des Packs.
			</p>

			<h3 id="sending-findings-to-requirements">Befunde Anforderungen zuweisen</h3>
			<p>
				Die Zeile einer Regel in <code>rule-map.js</code> kann ihre Befunde eines Reason-Codes
				anderswohin schicken, mit <code>{"reasonCodes: { [code]: { requirements, outcome } }"}</code>:
			</p>
			<dl>
				<dt><code>requirements</code></dt>
				<dd>
					Die Anforderungen, für die diese Befunde zählen: standardmäßig die der Zeile,{" "}
					<code>[]</code> für keine.
				</dd>
				<dt><code>outcome: 'cantTell'</code></dt>
				<dd>Macht einen fehlschlagenden Befund dort zu einer Frage.</dd>
				<dt><code>outcome: 'fail'</code></dt>
				<dd>Macht eine Frage dort zu einem Fehlschlag. Ab core 1.15.0.</dd>
			</dl>
			<p>
				Die Zusammenfassung einer Anforderung beurteilt die Regel dann nach den Befunden, die für sie
				zählen. So kann eine Norm zu einer Ursache nachfragen, wo WCAG sie fehlschlagen lässt, sich bei
				einer sicher sein, wo WCAG fragt, oder zwei Ursachen zwei Tests zuordnen:
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"'list-children-valid': {",
					"  requirements: ['9.3.1'],",
					"  reasonCodes: { LIST_ITEM_ROLE_OVERRIDDEN: { requirements: ['9.3.1', '9.3.2'], outcome: 'cantTell' } }",
					"}",
				]}
			/>
			<p>
				<code>outcome: 'fail'</code> ist für eine Norm, die sich sicher ist, wo WCAG fragt. Ein{" "}
				<code>role="grid"</code> ohne Namen ist für WCAG <code>cantTell</code>, dessen 4.1.2 davon
				abhängt, was die Seite zeigt, verletzt aber „<span lang="en">Accessible Name Required</span>“
				von WAI-ARIA mit Sicherheit, wie das <a href="#wai-aria-pack">WAI-ARIA-Pack</a> sagt:
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"'aria-role-name-present': {",
					"  requirements: ['name-required'],",
					"  reasonCodes: { name_missing: { outcome: 'fail' } }",
					"}",
				]}
			/>
			<p>
				Es lässt die Anforderung der Norm scheitern. Mit core 1.18.0 oder neuer scheitert in einem
				Scan des Profils der Norm auch der Befund und mit ihm seine Prüfung, wie in einem Scan
				mehrerer Profile: SARIF, JUnit und Baselines richten sich danach.
			</p>
			<p>
				Jede WCAG-Zusammenfassung bleibt, wie sie war. Die Prüfung behält das eigene Ergebnis der Regel
				in <code>checkOutcome</code>, nach dem EARL die WCAG-Kriterien der Regel bewertet.
			</p>
			<p>
				Führen Sie nur die Codes auf, die die Norm mit Sicherheit feststellt; ein ausgelassener Code
				wird nach dem eigenen Ergebnis der Regel beurteilt. Mit core 1.18.0 oder neuer meldet{" "}
				<code>checkPack</code> einen Eintrag für einen Code, den seine Regel nie liefert und zu dem
				daher kein Befund passen kann. Das ist nur eine Meldung: Das Pack wird trotzdem geladen.
			</p>
			<ul>
				<li>Die Codes einer Regel von core sind die, die der Regelkatalog von core aufführt.</li>
				<li>
					Die Codes einer Regel eines Packs sind die aus ihrem <code>meta.reasonCodes</code>. Eine
					Regel eines Packs, die keine angibt, wird nicht geprüft.
				</li>
			</ul>
			<p>
				Eine Norm, die ihre eigenen Zusammenfassungen schreibt, nutzt die Wirkung{" "}
				<code>'fail'</code> in <code>meta.contributions</code> auf dieselbe Weise.
			</p>
			<p>
				Eine Zeile kann Befunde auch danach zuweisen, was sie festhalten, mit{" "}
				<code>{"findings: [{ when, requirements, outcome }]"}</code>: <code>when</code> gibt Werte
				an, die Felder im <code>data.details</code> eines Befunds haben müssen, benannt über ihren
				Pfad mit Punkten. Ein Befund richtet sich nach dem ersten Eintrag, auf den er passt, sonst
				nach seinem Reason-Code, sonst nach der Zeile. So kann eine Norm die Fehlschläge einer Regel
				dem Test für ihre Textgröße zuordnen, obwohl sie einen Reason-Code teilen:
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"'contrast-minimum': {",
					"  requirements: ['3.1', '3.2'],",
					"  findings: [",
					"    { when: { 'typography.isLargeText': false }, requirements: ['3.1'] },",
					"    { when: { 'typography.isLargeText': true }, requirements: ['3.2'] }",
					"  ]",
					"}",
				]}
			/>
			<p>
				Vergleichen Sie nur Felder, die eine Regel stabil hält. Die{" "}
				<a href={`${core}/docs/API_STABILITY.md`}>API-Stabilitätsrichtlinie</a> von core auf GitHub
				nennt sie:
			</p>
			<ul>
				<li><code>reasonCode</code>, bei jeder Regel</li>
				<li>Kontrastverhältnis, Schwelle und Typografie von <code>contrast-minimum</code></li>
				<li>die Typografie von <code>contrast-computable</code></li>
				<li>
					<code>element</code> und <code>parentElement</code> der Listenregeln
				</li>
				<li>
					<code>role</code> von <code>aria-role-name-present</code>
				</li>
				<li>
					<code>linkKind</code> der Linkregeln
				</li>
				<li>
					<code>messageKind</code> von <code>live-region-announcements</code>
				</li>
				<li>
					<code>lean</code> von <code>skip-link</code>, die Richtung seiner Tendenz. Es folgt der
					Tendenz und kann sich daher in einem Minor ändern. Siehe{" "}
					<a href="/results-reports/output-schema/#occurrence">Ausgabeschema</a>.
				</li>
			</ul>
			<p>
				Die Typografie von <code>contrast-computable</code>, <code>linkKind</code>,{" "}
				<code>messageKind</code> und <code>lean</code> brauchen core 1.16.0 oder neuer. Sie dienen
				einer Norm, die Befunde unter eigenen Tests einordnet: einen Bildlink getrennt von einem
				Textlink, eine Statusmeldung getrennt von einem Alert.
			</p>
			<p>
				<code>linkKind</code> und <code>messageKind</code> können in einem Minor neue Werte erhalten:
				Nennen Sie die, die Sie zuweisen, und die übrigen richten sich nach ihrem Code oder der Zeile.
				Ein Feld, das sich ändert oder wegfällt, passt auf nichts, und der Befund richtet sich nach
				seinem Code oder der Zeile.
			</p>
			<p>
				Die Reason-Codes jeder Regel stehen unter „What a finding reports“ im{" "}
				<a href={`${core}/docs/RULE_CATALOG.md`}>Regelkatalog</a> von core auf GitHub.
			</p>
			<p>Zwei weitere Felder ändern, wie eine Anforderung beurteilt wird:</p>
			<dl>
				<dt><code>applicability: 'wcag'</code></dt>
				<dd>
					Für eine Norm, deren Anforderungen WCAG-Kriterien eins zu eins wiedergeben, wie Kapitel 9
					der EN 301 549. Übergeben Sie es an <code>ruleMappedStandard</code>. Die Zusammenfassung
					einer Anforderung ist dann nur dort <code>notApplicable</code> oder <code>pass</code>, wo es
					die WCAG-Zusammenfassung ihrer Kriterien wäre, sodass beide in einem Bericht übereinstimmen.
				</dd>
				<dt><code>partial: true</code></dt>
				<dd>
					In der Anforderungstabelle, für eine Anforderung, die die Regeln von core nicht vollständig
					prüfen, ohne ein Kriterium wiederzugeben. Ihre Zusammenfassung ist dann{" "}
					<code>cantTell</code>, wo alle ihre Regeln bestehen oder nichts finden, da sie nur einen
					Teil geprüft haben.
				</dd>
			</dl>
			<p>
				Eine Norm, die ihre eigenen Zusammenfassungen schreibt, gibt beides im <code>meta</code> jeder
				Zusammenfassung an und weist Befunde in <code>meta.contributions</code> zu.{" "}
				<code>StandardRollup</code> in <code>pack.d.ts</code> gibt die Form vor, und die{" "}
				<a href={`${core}/docs/PACKS.md`}>Pack-Anleitung</a> von core auf GitHub führt Schritt für
				Schritt durch. All das braucht core 1.14.0.
			</p>
			<h3>Tests unter Anforderungen</h3>
			<p>
				Eine Norm kann Tests unter ihren Anforderungen beurteilen, wie RGAA Tests unter jedem
				Kriterium beurteilt. Sie gibt <code>ruleMappedStandard</code> eine dritte Tabelle,{" "}
				<code>tests</code>, pro Version: den <code>title</code> jedes Tests und die{" "}
				<code>requirements</code>, zu denen er gehört. Ab core 1.16.0; stabil ab 1.18.0.
			</p>
			<p>
				Eine Zeile der Regelzuordnung nennt dann Tests und kann mit <code>asks</code> angeben, wo ihre
				Befunde nur Fragen sind. <code>asks</code> wird nur mit Tests gelesen:{" "}
				<code>definePack</code> lehnt es bei einer Norm ohne Tests ab, wo es nichts bewirken würde.
			</p>
			<p>
				Es gibt weiterhin eine Zusammenfassung pro Anforderung, die die Regeln ihrer Tests bündelt.
				Jeder Befund zählt für den Test, an dem er scheitert. Die Ergebnisse nennen jeden Test mit der
				Anforderung, zu der er gehört: Ein Eintrag für einen Test hat die ID des Tests in{" "}
				<code>requirement</code> und seine Anforderung in <code>criterion</code> (
				<code>{"{ requirement: '4.2.1', criterion: '4.2' }"}</code>).
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"requirements: { '1.0': { '4.2': { title: 'Images have a text alternative', wcagSc: ['1.1.1'], tests: ['4.2.1', '4.2.2'] } } },",
					"tests: { '1.0': {",
					"  '4.2.1': { title: 'Each image has an alt attribute', requirements: ['4.2'] },",
					"  '4.2.2': { title: 'Each alternative describes the image', requirements: ['4.2'] }",
					"} },",
					"ruleMap: { '1.0': {",
					"  'img-alt-present': { requirements: ['4.2.1'] },",
					"  'img-alt-quality': { requirements: [], asks: ['4.2.2'] }",
					"} }",
				]}
			/>

			<h3 id="standards-as-data">Eine Norm als Daten oder auf anderen aufgebaut</h3>
			<p>
				Dieselben Tabellen, mit den Versionen, Gruppen, Profilen und Texten der Norm, können ein
				einziges JSON-Objekt im Format <code>surea11y-standard/1</code> sein.{" "}
				<code>@surea11y/core/schemas/standard.schema.json</code> beschreibt es, sodass jedes Werkzeug
				die Norm lesen kann, ohne das Pack auszuführen. Ab core 1.16.0; stabil ab 1.18.0.
			</p>
			<dl>
				<dt><code>checkStandardData(data)</code></dt>
				<dd>Listet auf, was an den Daten falsch ist, Zeilen der Regelzuordnung eingeschlossen.</dd>
				<dt><code>standardFromData(data, extras)</code></dt>
				<dd>
					Macht daraus das <code>standard</code> des Packs. <code>extras</code> ergänzt, was die
					Daten nicht angeben, und kann nicht ersetzen, was sie angeben.
				</dd>
				<dt><code>standardDataOf(standard)</code></dt>
				<dd>Gibt die Daten zurück.</dd>
			</dl>
			<p>
				Das <a href="#en-301-549-pack">EN-301-549-Pack</a> ist ab seinem Release 1.3.0 so gebaut.
				Seine Daten sind der Ausgangspunkt einer Norm, die auf der EN 301 549 aufbaut.
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"const { definePack, standardFromData } = require('@surea11y/core/pack');",
					"const data = require('./standard.json');   // { format: 'surea11y-standard/1', key: 'city', ... }",
					"",
					"module.exports = definePack({ name, version, namespace: 'city', core: '^1.18.0',",
					"  standard: standardFromData(data) });",
				]}
			/>
			<p>
				Manche nationalen Normen bauen auf der EN 301 549 auf oder teilen ihre Klauseln in Schritte
				auf. Eine Norm, die auf einer oder mehreren anderen aufbaut, gibt nur an, was sie behält und
				ändert. <code>deriveStandard(bases, own)</code> vervollständigt sie aus den Daten der Basen.
			</p>
			<ul>
				<li>
					Jede ihrer Versionen, Anforderungen und Tests sagt, worauf sie beruht (
					<code>basedOn</code>). Sie übernimmt die Felder, Tests und Zeilen der Regelzuordnung
					dessen, worauf sie beruht.
				</li>
				<li>Ihre eigenen Zeilen ersetzen oder entfernen geerbte.</li>
				<li>
					Ein <code>basedOn</code>, das die Basen nicht beantworten können, wirft einen Fehler. Ändert
					sich eine Basis, schlagen also die Tests des abgeleiteten Packs fehl statt seiner
					Ergebnisse.
				</li>
				<li>
					Jeder Eintrag in einem Ergebnis trägt das <code>basedOn</code> seiner Anforderung oder
					seines Tests, sodass das Ergebnis eines Schritts die Klausel nennt, aus der er stammt.
				</li>
			</ul>
			<p>
				Der <a href={`${core}/docs/PACKS.md`}>Pack-Leitfaden</a> von core auf GitHub enthält das
				Format und jede Regel der Ableitung.
			</p>

			<h3 id="a-pack-built-on-another-pack">Ein Pack, das auf einem anderen aufbaut</h3>
			<p>
				Hat das Basis-Pack eigene Regeln, nutzt ein Pack, dessen Norm davon abgeleitet ist, diese
				Regeln, statt sie zu kopieren. Es nennt die Packs, auf denen es aufbaut, in{" "}
				<code>uses</code>, und seine Norm ordnet deren Regeln nach ID zu, wie sie die von core
				zuordnet. Ab core 1.17.0, stabil ab 1.19.0, sodass das Pack einen Bereich mit{" "}
				<code>^</code> angeben kann.
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"const base = require('@acme/pack-base');",
					"",
					"module.exports = definePack({",
					"  name: '@acme/pack-derived', version: '1.0.0', namespace: 'derived', core: '^1.19.0',",
					"  uses: [base],   // the pack itself, as installed (a dependency in package.json)",
					"  standard        // its rule map may name the base's rules, and its profiles run them",
					"});",
				]}
			/>
			<dl>
				<dt>Die Regeln bleiben, wo sie sind</dt>
				<dd>
					Ein Pack nutzt die Regeln eines anderen so wie die von core: Es gibt an, welche seiner
					Anforderungen jede prüft, und seine Profile führen sie aus. Ändern kann es sie nicht. Wo es
					anders urteilt, ordnet es ihre Befunde auf seine eigene Weise zu oder schreibt eine eigene
					Regel.
				</dd>
				<dt>Ein Scan führt es nur zusammen mit ihnen aus</dt>
				<dd>
					Die Packs, die es nutzt, gehören in denselben Scan, in der Version, mit der es erstellt
					wurde (<code>packs: [base, derived]</code>; in einer Seite ein einziger Aufruf von{" "}
					<code>packScript</code>). Sonst überspringt der Scan es, nennt den Grund in{" "}
					<code>skippedPacks</code> und überspringt auch die Packs, die es nutzen.{" "}
					<code>packScript</code> wirft einen Fehler.
				</dd>
				<dt>Eine Kette funktioniert</dt>
				<dd>
					Ein Pack kann eines nutzen, das andere nutzt. <code>checkPack</code> lehnt einen Kreis ab,
					zwei Versionen eines Packs in der Kette und einen Eintrag, der kein gültiges Pack ist.{" "}
					<code>describePacks</code> listet auf, was jedes Pack nutzt.
				</dd>
				<dt>Ohne <code>uses</code></dt>
				<dd>
					Ordnet eine Norm nur die Regeln von core und ihre eigenen zu: Eine Regel, die zwei
					voneinander unabhängige Normen brauchen, gehört in core.
				</dd>
			</dl>
			<p>
				<code>surea11y-pack new &lt;folder&gt; --kind derived --from &lt;base&gt;</code> schreibt ein
				Pack, das die Basis unverändert ist. Führen Sie es aus, wo die Basis installiert ist und ihre
				Norm im Datenformat vorliegt. Es schreibt:
			</p>
			<ul>
				<li>
					<code>standard-data.js</code>, das jede Anforderung der neuesten Version der Basis ableitet,
					mit ihren Tests und ihrer Regelzuordnung. Es hat eine leere Tabelle der Änderungen mit einem
					Beispiel jeder Art.
				</li>
				<li>
					<code>index.js</code>, das die Basis nutzt.
				</li>
				<li>
					Einen Bereich <code>^</code> für core (<code>^1.20.0</code>) und die Basis als
					Abhängigkeit in der installierten Version.
				</li>
				<li>
					Tests, die prüfen, dass die Daten gültig sind, dass jede Zeile, die es nicht ändert, die der
					Basis ist, und dass sein Profil mit der Basis läuft und ohne sie übersprungen wird.
				</li>
			</ul>
			<p>
				Testen Sie jeden Unterschied an einer Seite. Wo die abgeleitete Norm eine Verknüpfung
				entfernt, einen Fehlschlag zu einer Frage macht oder einen Reason-Code oder einen Befund
				anderswohin leitet, geben Sie ihr eine Seite, die die Zeile der Basis falsch beurteilen würde,
				und das Ergebnis, das die abgeleitete Norm liefert.
			</p>
			<p>
				Am meisten braucht das eine Weiterleitung nach einem Feld der Befunde des Basis-Packs. Das Feld
				gehört dem Basis-Pack, es ist keines, das core stabil hält. Ändert es sich, trifft die
				Weiterleitung nichts mehr, und der Befund fällt stillschweigend an die Zeile zurück.
				Stattdessen schlägt der Seitentest fehl.
			</p>

			<h3 id="rules">Regeln</h3>
			<p>
				Eine Regel hat die Form der Regelmodule von core: <code>{"{ id, meta, runInPage }"}</code>,
				und <code>applicability</code>, wenn sie nur manchmal anwendbar ist, mit demselben{" "}
				<code>ctx</code>.
			</p>
			<p>
				<code>runInPage(ctx)</code> läuft in der Seite. Es verwendet also nur <code>ctx</code>, nie
				eine Variable oder ein Modul von außerhalb. Es liest nur: Die Regeln eines Packs laufen nach
				denen von core, und die Helfer und Optionen, die sie erhalten, sind schreibgeschützt.
			</p>
			<p>
				Schreibschutz ist eine Regel, keine Sandbox: Nichts hindert den Code einer Regel daran, mehr
				zu tun. Laden Sie nur Packs, denen Sie vertrauen. Siehe die{" "}
				<a href={`${core}/SECURITY.md`}>Sicherheitsrichtlinie</a> von core auf GitHub.
			</p>
			<p>Drei Abkürzungen brauchen wenig oder keinen Code:</p>
			<dl>
				<dt>Eine Variante</dt>
				<dd>
					Führt eine Regel von core mit anderen Einstellungen aus (
					<code>{"{ id, from: 'contrast-minimum', config: { normalTextRatio: 7 }, meta }"}</code>).
					Ein Schwellenwert nimmt eine endliche Zahl über 0, eine Auswahl einen ihrer aufgeführten
					Werte. <code>definePack</code> lehnt alles andere ab.
				</dd>
				<dd>
					Sie stuft ihre Befunde ein wie ihre Regel von core, außer sie gibt einen anderen{" "}
					<code>defaultSeverity</code>, der diesen einen Schweregrad beibehält, oder eigene{" "}
					<code>severities</code>.
				</dd>
				<dt>Eine Überschreibung</dt>
				<dd>
					Ersetzt eine Regel von core. Sie steht in <code>overrides</code> und in{" "}
					<code>overriddenBuiltinIds</code> der Ergebnisse.
				</dd>
				<dd>
					Sie übernimmt die Einstufung der Regel von core nur, wo diese Regel eine einzige Stufe hat.
					Sonst erhalten ihre Befunde den Schweregrad, den sie zurückgibt, oder ihren{" "}
					<code>defaultSeverity</code>, außer sie deklariert eigene <code>meta.severities</code>.
				</dd>
				<dt>Eine Regel von core, wie sie ist</dt>
				<dd>Braucht nur ihre ID in einem Profil oder einer Zusammenfassung.</dd>
			</dl>
			<p>
				Wie man eine Regel schreibt, steht in der{" "}
				<a href={`${core}/docs/RULE_AUTHORING.md`}>Anleitung zum Schreiben von Regeln</a> von core
				auf GitHub.
			</p>
			<p>
				Die <a href={`${core}/docs/RULE_SETTINGS.md`}>Liste der Regeleinstellungen</a> von core auf
				GitHub nennt jede Einstellung, die die Regeln von core einer Variante bieten, mit ihrem
				Standardwert, den Werten, die sie annimmt, und dem, was sie ändert.{" "}
				<code>getChecksCatalog()</code> gibt dasselbe als <code>variantSettings</code> jeder Regel
				aus. So läuft die Fassung einer Anforderung aus einer anderen Norm, oder eine Wahl, die WCAG
				der prüfenden Person überlässt, auf dem Code von core. Zum Beispiel ab core 1.14:
			</p>
			<ul>
				<li>
					<code>contrast-minimum</code> bietet Auswahlmöglichkeiten für Text, der wie ein Logo
					aussieht (<code>logoText</code>), für eine Seite mit einem Schalter zu höherem Kontrast (
					<code>contrastSwitch</code>) und für halbfetten Text (<code>semiBold</code>).
				</li>
				<li>
					<code>valid-lang</code> bietet <code>codes: 'iso639'</code> für eine Norm wie RGAA, die
					jeden Sprachcode nach ISO 639 akzeptiert.
				</li>
			</ul>

			<h3 id="severity-levels">Wie schwer jeder Befund wiegt</h3>
			<p>
				Eine Regel kann ihre Befunde einstufen, sodass jeder seinen eigenen <code>severity</code>{" "}
				und eine <code>severityBasis</code> trägt, die sagt, warum. Deklarieren Sie die Stufen in{" "}
				<code>meta.severities</code>, jede mit <code>when</code> und <code>why</code> und ihren
				Nachrichtenschlüsseln, wie es die Regeln von core tun. Das Ergebnis übernimmt dann die
				höchste Stufe unter seinen Befunden.
			</p>
			<p>
				Eine Stufe führt die <code>reasonCodes</code> auf, die sie abdeckt. Jeder Code gehört zu
				einer Stufe und ist einer der eigenen der Regel; <code>definePack</code> lehnt alles andere
				ab. Eine Regel ohne <code>meta.severities</code> behält einen Schweregrad, den, den sie
				zurückgibt, oder ihren <code>defaultSeverity</code>.
			</p>
			<p>
				Ein Pack, das für core 1.19 geschrieben wurde, meldet die Schweregrade wie bisher. Die{" "}
				<a href={`${core}/docs/RULE_AUTHORING.md#metaseverities`}>Anleitung zum Schreiben von Regeln</a>{" "}
				von core auf GitHub beschreibt die Felder. Was ein Scan meldet, steht unter{" "}
				<a href="/results-reports/output-schema/#severity-per-finding">Ein Schweregrad pro Befund</a>.
			</p>

			<h3 id="review-steps">Wie eine Person ein <code>cantTell</code> prüft</h3>
			<p>
				Eine Regel, die einen Befund offen lassen kann, kann pro Reason-Code angeben, wie eine
				Person ihn beantwortet, wie es die Regeln von core tun (siehe{" "}
				<a href="/results-reports/output-schema/#how-to-check">„So prüfen Sie es“</a> im
				Ausgabeschema): einige Schritte, ausgehend von dem Element, das der Befund nennt, und dann,
				was sie sieht, wenn er besteht und wenn er fehlschlägt.
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"meta.review = {",
					"  GENERIC_LINK_NAME: {",
					"    steps: ['Find the link the report names.', 'Read the text around it.'],",
					"    passWhen: 'The text around the link says where it goes.',",
					"    failWhen: 'Nothing near the link says where it goes, which fails WCAG 2.4.4.'",
					"  }",
					"};",
				]}
			/>
			<p>
				<code>definePack</code> prüft die Form: 1 bis 6 Schritte und ein nicht leeres{" "}
				<code>passWhen</code> und <code>failWhen</code> pro Reason-Code. Ab core 1.14.0.
			</p>
			<p>
				Eine Regel kann ihre Reason-Codes in <code>meta.reasonCodes</code> angeben (
				<code>['GENERIC_LINK_NAME']</code>). Dann gibt sie nur für einen Code Schritte an, den sie
				dort angibt oder in ihrem <code>runInPage</code> nennt, sodass ein vertippter Code abgelehnt
				wird. Sie anzugeben lohnt sich für diese Prüfung.
			</p>
			<p>
				Die Schritte werden auf Englisch geschrieben. Ab core 1.15.0 können die Wörterbücher eines
				Packs sie übersetzen; siehe <a href="#messages">Meldungen und Sprachen</a>.
			</p>
			<p>
				Die Schritte bleiben außerhalb der Seite. <code>runDomRulesInPage</code> mit{" "}
				<code>engineOptions.packs</code> fügt sie dem Ergebnis hinzu. Bei einem Ergebnis aus einer
				Seite tut es <code>{"addHowToCheck(result, { packs })"}</code>.
			</p>
			<p>
				Eine Variante hat die Schritte ihrer Regel von core, übersetzt, und braucht daher keine. Eine
				Überschreibung hat, wie eine eigene Regel, keine.
			</p>
			<p>
				Ab core 1.15.0 kann ein Schritt nennen, was der Befund gefunden hat.{" "}
				<code>{"{{role|none}}"}</code> wird als <code>role</code> des Befunds gelesen, aus seinen{" "}
				<code>i18n.params</code> oder <code>data.details</code>. Wo es keinen Befund gibt, auf einer
				Seite mit Prüfverfahren, wird es als <code>none</code> gelesen. <code>definePack</code> lehnt
				einen Platzhalter ohne seinen Text ab.
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"meta.review = {",
					"  PRESENTATIONAL_ATTRIBUTE_UNSUPPORTED: {",
					"    steps: ['Find the element the report names, and read its {{attributes|aria-* attributes}}.'],",
					"    passWhen: 'The element is only for layout, and {{attributes|the attribute}} can be removed.',",
					"    failWhen: 'The element stands for a control, which role {{role|none}} hides.'",
					"  }",
					"};",
				]}
			/>
			<p>
				Eine Regel gibt in <code>meta.coverage.facetsBySc</code> an, welche Facetten eines
				Kriteriums sie testet (<code>{"{ '2.4.4': ['link-text-descriptive-evidence'] }"}</code>).
				Ihre Schritte kommen dann zu den <a href="/conformance/procedures/">Prüfverfahren</a> dieses
				Kriteriums hinzu, wie die von core.
			</p>
			<p>
				Eine Norm, die die Regeln von core nach Reason-Code beurteilt, kann auch eigene Schritte für
				den Code einer Regel von core mitbringen, in <code>standard.review</code>. Ein Befund, nach dem
				nur ihre Profile fragen, liest sie anstelle derer von core, die WCAG nennen.
			</p>
			<p>
				Ab core 1.16.0 liest{" "}
				<code>{"howToCheckFor(ruleId, code, locale, { packs, profile })"}</code> sie auf dieselbe
				Weise ohne Befund. <code>reviewByVersion</code> gibt jeder Version der Norm eigene Schritte,
				sodass Schritte, die eine Anforderung nennen, der Nummerierung der Version folgen können.
			</p>

			<h3 id="procedures">Wie eine Person es bewertet: Prüfverfahren</h3>
			<p>
				Core sagt, wie eine Person jedes WCAG-Kriterium, das seine Regeln bewerten, von Hand
				bewertet, Facette für Facette (siehe <a href="/conformance/procedures/">Prüfverfahren</a>).
				Ab core 1.15.0 bringt ein Norm-Pack dasselbe für seine eigenen Anforderungen mit, in{" "}
				<code>standard.procedures</code>. Sie stehen nach Version und Anforderung, jede mit ihrem{" "}
				<code>title</code>, in einer von vier Formen:
			</p>
			<DataTable
				label="Formen der Prüfverfahren einer Anforderung"
				rowKey="id"
				columns={[
					{ key: "form", label: "Form", width: "38%", wrap: true },
					{ key: "means", label: "Was sie bedeutet", wrap: true },
				]}
				rows={procedureFormRows}
			/>
			<CodeBlock
				lang="js"
				lines={[
					"standard: {",
					"  // ...",
					"  procedures: {",
					"    '1.0': {",
					"      '4.2': { title: 'Images have a text alternative', wcag: '1.1.1' },",
					"      '7.1': {",
					"        title: 'Every form has a text version',",
					"        facets: [{",
					"          id: 'text-version',",
					"          label: 'Each form can be had as a text document',",
					"          automation: 'manual',              // full, partial or manual (the default)",
					"          tools: ['keyboard'],               // keyboard, pointer, screen-reader, zoom, contrast-theme, devtools",
					"          steps: ['Find each form on the page.', 'Look next to it for a link to a text version.'],",
					"          passWhen: 'Every form has a text version.',",
					"          failWhen: 'A form has no text version, which fails {{requirement}}.'",
					"        }]",
					"      }",
					"    }",
					"  }",
					"}",
				]}
			/>
			<p>
				Schreiben Sie ein Prüfverfahren für die ganze Seite und für jemanden ohne Schulung in
				Barrierefreiheit. Geben Sie ein bis acht kurze Schritte in einem Browser an, mit seinen
				Entwicklerwerkzeugen, einer Tastatur und, wo es darauf ankommt, einem Screenreader. Sagen Sie
				dann, was die Person sieht, wenn es bestanden ist und wenn nicht.
			</p>
			<p>
				<code>{"{{requirement}}"}</code> wird mit dem Namen der Norm und der Anforderung gefüllt, als
				die es gelesen wird („City Standard 7.1“).
			</p>
			<p>
				<code>surea11y-pack new --kind standard</code> schreibt <code>procedures.js</code> mit einem
				Beispiel jeder Form. Es schreibt außerdem einen Test, dass jede Anforderung jeder Version für
				jede ihrer Facetten ein Prüfverfahren hat. Eine Norm, die WCAG eins zu eins wiedergibt, erhält
				die erste Form für jede Anforderung aus <code>ruleMappedStandard</code>.
			</p>
			<p>
				Ab core 1.16.0 listet eine Facette auch die Regeln von core auf, die die Zuordnung der Norm dem
				zuweist, was sie bewertet, in ihren <code>rules</code> und ihren <code>mappedRules</code>. So
				sieht ein Test, den nur Regeln von core prüfen, nicht ungeprüft aus.
			</p>
			<p>
				Die Zuordnung einer Norm kann Regeln mit etwas Feinerem verknüpfen als den Anforderungen ihrer
				Prüfverfahren, etwa den Tests eines Kriteriums. Dann nennt sie in jeder Facette die IDs, die
				ihre Zuordnung verwendet, in <code>mappedRequirements</code>.
			</p>
			<p>Eine Norm kann außerdem angeben:</p>
			<dl>
				<dt><code>groups</code></dt>
				<dd>Ihre Themen oder Kapitel, nach Version.</dd>
				<dt><code>relatesTo</code></dt>
				<dd>
					Bei einer eigenen Anforderung: die WCAG-Kriterien, auf die sie sich bezieht, ohne sie
					wiederzugeben.
				</dd>
				<dt><code>notes</code></dt>
				<dd>
					Was eine lesende Person wissen sollte, bevor sie die Prüfverfahren einer Version verwendet.
				</dd>
				<dt><code>lang</code>, <code>translations</code></dt>
				<dd>
					Ihr eigener Text ist in einer Sprache geschrieben, <code>lang</code>, standardmäßig
					Englisch. <code>translations</code> gibt ihn in anderen an, nach dem Text geschlüsselt, den
					er übersetzt, sodass eine Übersetzung nie den Text überdauert, aus dem sie entstand.
				</dd>
			</dl>
			<p>
				Eine Norm, die ihre Sprachen angibt, wird durchgehend in einer davon gelesen, die
				Prüfverfahren von core eingeschlossen, sodass eine Seite nie zwei mischt.{" "}
				<code>packTranslationCoverage(pack)</code> sagt, wie weit jede Übersetzung reicht.
			</p>
			<p>
				Der <a href={`${core}/docs/PACKS.md#how-a-person-assesses-it-procedures`}>Pack-Leitfaden</a>{" "}
				von core auf GitHub enthält jedes Feld und was <code>definePack</code> prüft.
			</p>

			<h3 id="messages">Meldungen und Sprachen</h3>
			<p>
				Jeder Text, den eine Regel zeigt, hat einen Schlüssel, pro Locale in{" "}
				<code>i18n/&lt;locale&gt;.json</code> abgelegt und in den <code>dictionaries</code> des
				Packs aufgeführt. Ein Scan mit <code>engineOptions.locale: 'fr'</code> zeigt die
				französischen; eine Locale, für die das Pack kein Wörterbuch hat, zeigt Englisch. Die
				Schlüssel eines Packs sind seine eigenen und beginnen mit seinem Namensraum: Ein Pack kann
				keine Meldung von core in einer Locale ändern, die core mitliefert.
			</p>
			<p>
				Ab core 1.15.0 werden die Schritte einer Regel auf dieselbe Weise übersetzt, unter den
				Schlüsseln, die die Schritte von core verwenden: das Präfix der Regel (ihr{" "}
				<code>titleKey</code> ohne <code>_title</code>), <code>_review_</code>, der Reason-Code,
				dann <code>{"step<n>"}</code>, <code>pass</code> oder <code>fail</code>:
			</p>
			<CodeBlock
				lang="json"
				lines={[
					"{",
					"  \"acmeLinkTextSpecific_review_GENERIC_LINK_NAME_step1\": \"Trouvez le lien que le rapport désigne.\",",
					"  \"acmeLinkTextSpecific_review_GENERIC_LINK_NAME_pass\": \"Le texte autour du lien dit où il mène.\",",
					"  \"acmeLinkTextSpecific_review_GENERIC_LINK_NAME_fail\": \"Rien près du lien ne dit où il mène, ce qui enfreint le critère 2.4.4 des WCAG.\"",
					"}",
				]}
			/>
			<p>
				Der <code>howToCheck</code> eines Befunds und die Prüfverfahren zeigen sie in dieser Locale
				und auf Englisch jeden Text, der der Locale fehlt.
			</p>
			<p>
				Ab core 1.16.0 meldet <code>checkPack</code> ein Wörterbuch, das nur einen Teil eines Eintrags
				übersetzt: einige seiner Schritte und andere nicht. Das ließe eine Person seine Schritte in
				zwei Sprachen lesen.
			</p>
			<p>
				Für eine Locale, die core nicht mitliefert (<code>pt</code>), kann das Wörterbuch eines Packs
				auch die Schlüssel von core angeben. Das übersetzt die Regeln von core und ihre Prüfverfahren
				dort.
			</p>
			<p>
				Die eigenen Schritte einer Norm für die Codes von core (<code>standard.review</code>) werden
				unter Schlüsseln übersetzt, die aus dem <code>key</code> der Norm,{" "}
				<code>_standardReview_</code>, der ID der Regel von core und dem Reason-Code bestehen, dann{" "}
				<code>{"step<n>"}</code>, <code>pass</code> oder <code>fail</code>{" "}
				(<code>acme_standardReview_aria-valid-attr-value_ARIA_HASPOPUP_ROLE_MISMATCH_step1</code>).
				Ein Befund liest sie nur dort, wo das Wörterbuch den ganzen Eintrag übersetzt, und sonst das
				Englische. Stabil ab core 1.18.0.
			</p>
			<p>
				Die Schlüssel nennen keine Version der Norm: Sie übersetzen <code>standard.review</code>. Eine
				Version, deren eigene Schritte einen Eintrag ersetzen (<code>reviewByVersion</code>), wird
				dort auf Englisch gelesen, nie mit den Worten einer anderen Version. Die Ausnahme ist ein nach
				ID übersetzter Text (<code>{"review.<rule>.<CODE>.*"}</code> in <code>standard.texts</code>).{" "}
				<code>checkPack</code> meldet einen Schlüssel, dessen Eintrag eine Version ersetzt.
			</p>
			<h3>Übersetzungen nach ID</h3>
			<p>
				<code>standard.texts</code> übersetzt eine Norm pro Version danach, was jeder Text ist, statt
				nach seinem Wortlaut (<code>requirements.4.2.title</code>, <code>groups.4.title</code>,{" "}
				<code>review.&lt;rule&gt;.&lt;CODE&gt;.steps</code>). So können zwei gleich lautende Texte
				verschieden übersetzt werden, und eine Version kann eine ID auf ihre eigene Weise formulieren.
				Ab core 1.16.0; stabil ab 1.18.0.
			</p>
			<p>
				Ein Text, dessen Schlüssel in <code>texts</code> steht, wird von dort gelesen; einer ohne, aus{" "}
				<code>translations</code>. So kann eine Norm Text für Text von einem zum anderen wechseln.
			</p>
			<p>
				Schlüssel verbinden IDs mit Punkten. Daher lehnt <code>definePack</code> eine Norm mit{" "}
				<code>texts</code> ab, bei der zwei IDs dieselben Schlüssel ergäben: eine ID mit einem
				Segment <code>facets</code> oder <code>replace</code>.
			</p>

			<h3 id="laws">Das Gesetz, für das ein Profil verwendet wird</h3>
			<p>
				Ein Profil kann das Gesetz nennen, für das es verwendet wird (<code>law</code>), eines aus{" "}
				<code>standard.laws</code> seiner Norm. Ergebnisse und Bericht sagen dann, für welches Gesetz
				ein Scan ausgeführt wurde. Ab core 1.16.0; stabil ab 1.18.0.
			</p>
			<p>
				Core prüft die Anforderungen einer Norm; es benennt das Gesetz und dokumentiert es nicht. Ein
				Gesetz hat seinen <code>name</code> und seine <code>jurisdiction</code>, beide erforderlich,
				und <code>sources</code>, Links zu seinem amtlichen Text (nur https). Sonst nichts: core
				1.17.0 hat <code>appliesTo</code>, <code>exemptions</code>, <code>since</code> und{" "}
				<code>enforcement</code> entfernt und lehnt sie ab. <code>standard.lawTexts</code> übersetzt
				den Namen eines Gesetzes nach ID.
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"laws: {",
					"  'city-public': {",
					"    name: 'City Accessibility Act, section 4',",
					"    jurisdiction: 'DE-BY',                 // 'FR', 'DE-BY', 'EU'…",
					"    sources: [{ title: 'Official journal', url: 'https://example.org/act' }]",
					"  }",
					"},",
					"profiles: { 'city-1.0': { version: '1.0', tags: ['city'], mappedRules: true, law: 'city-public' } }",
				]}
			/>
			<p>
				<strong>Core entscheidet nie, für wen ein Gesetz gilt.</strong> Es nennt das Gesetz:
			</p>
			<ul>
				<li>
					Ergebnisse nennen das Gesetz des Profils in <code>engine.law</code>. In einem Scan mehrerer
					Profile nennen sie es nur, wenn alle Profile demselben Gesetz dienen. Siehe{" "}
					<a href="/results-reports/output-schema/">Ausgabeschema</a>.
				</li>
				<li>
					Der <a href="/results-reports/html-report/">HTML-Bericht</a> zeigt es neben dem Profil.
				</li>
				<li>
					<code>{"listProcedures({ profile })"}</code> listet nur die Anforderungen auf, die dieses
					Gesetz verlangt.
				</li>
				<li>
					<code>describePacks</code> listet die Gesetze jeder Norm mit den Profilen auf, die sie
					verwenden.
				</li>
				<li>
					<code>lawOf(standard, id, locale)</code> aus <code>@surea11y/core/pack</code> gibt ein
					Gesetz mit seinem Namen in einer Sprache an.
				</li>
			</ul>
			<p>
				Eine von einer anderen abgeleitete Norm nennt ihre eigenen Gesetze; sie erbt sie nicht.
			</p>
			<p>
				Eine Norm kann mehreren Gesetzen dienen, und eine Anforderung kann nur von einigen davon
				verlangt werden. Die Anforderung nennt sie dann in <code>laws</code> in ihrem Eintrag in{" "}
				<code>standard.procedures</code>, stabil ab core 1.20.0. Eine Anforderung ohne{" "}
				<code>laws</code> verlangen alle.
			</p>
			<p>
				Ab core 1.18.0 wird eine Anforderung unter einem Profil, dessen Gesetz nicht unter ihren{" "}
				<code>laws</code> ist oder das keinem dient, weder aufgeführt noch beurteilt. Der Scan lässt
				ihre Zusammenfassung weg und nennt sie in <code>engine.profileExcludes.requirements</code>.
			</p>

			<h3 id="experimental">Experimentelle APIs</h3>
			<p>
				Core kennzeichnet einige APIs als experimentell. Sie können sich in einem Minor-Release ändern,
				nie in einem Patch, und werden innerhalb von zwei Minors stabil oder entfernt. In core 1.20
				ist keine experimentell.
			</p>
			<p>
				Core 1.20.0 hat <code>laws</code> einer Anforderung stabil gemacht, die der Scan ab 1.18.0
				beachtet. Ein Pack, das sie nutzt, kann einen Bereich mit <code>^</code> angeben.
			</p>
			<p>
				Core 1.19.0 hat <code>uses</code> eines Packs und{" "}
				<code>surea11y-pack new --kind derived</code> stabil gemacht, die ab 1.17.0 experimentell
				waren.
			</p>
			<p>Core 1.18.0 hat die APIs stabil gemacht, die ab 1.16.0 experimentell waren:</p>
			<ul>
				<li>Normen als Daten</li>
				<li>Tests unter Anforderungen</li>
				<li>
					auf anderen aufbauende Normen (<code>deriveStandard</code> und <code>basedOn</code>)
				</li>
				<li>
					Übersetzungen nach ID und <code>reviewByVersion</code>
				</li>
				<li>Gesetze</li>
				<li>
					die Wörterbuchschlüssel <code>_standardReview_</code>
				</li>
				<li>
					<code>data.details.lean</code> von <code>skip-link</code>
				</li>
			</ul>
			<p>Was experimentell bedeutet, haben die Gesetze gezeigt: 1.17.0 hat vier ihrer Felder entfernt.</p>
			<p>
				Ein Pack, das eine experimentelle API nutzt, gibt einen <code>core</code>-Bereich an, der
				kein späteres Minor zulässt (<code>'~1.20.0'</code>), da das nächste Minor sie ändern kann.{" "}
				<code>checkPack</code> meldet einen weiteren, auch einen, der zusätzlich das nächste Major
				zulässt (<code>{"'~1.20.0 || ^2.0.0'"}</code>). <code>describePacks</code> listet auf, was
				jedes Pack nutzt.
			</p>
			<p>
				Ein Pack, das für die von 1.18.0 stabil gemachten APIs <code>~1.16</code> oder{" "}
				<code>~1.17</code> angegeben hat, wird von core 1.18.0 übersprungen, mit dem Grund in{" "}
				<code>skippedPacks</code>. Es läuft wieder, sobald es seinen Bereich auf{" "}
				<code>'^1.18.0'</code> erweitert, wie es Release 1.5.0 des{" "}
				<a href="#en-301-549-pack">EN-301-549-Packs</a> getan hat.
			</p>
			<p>
				Ein abgeleitetes Pack, das von core 1.17 oder 1.18 geschrieben wurde, gibt{" "}
				<code>~1.17.0</code> oder <code>~1.18.0</code> an, daher überspringt core 1.19.0 es. Es läuft
				wieder, sobald es seinen Bereich auf <code>'^1.19.0'</code> erweitert.
			</p>
			<p>
				Alles andere auf dieser Seite ist über 1.x hinweg stabil. Die{" "}
				<a href={`${core}/docs/API_STABILITY.md#experimental-may-change-in-a-minor`}>API-Stabilitätsrichtlinie</a>{" "}
				von core auf GitHub führt die Liste.
			</p>

			<h3 id="test-lint-document">Testen, linten und dokumentieren</h3>
			<dl>
				<dt>Tests</dt>
				<dd>
					Sie verwenden <code>@surea11y/core/testing</code>, das, was die eigenen Regeltests von core
					verwenden. <code>runa11yCoreOnHtml(html, {"{ engineOptions }"})</code> scannt HTML in jsdom,
					und <code>assertRule(result, ruleId, outcome)</code> prüft eine Regel. Dafür ist jsdom als
					Dev-Dependency nötig.
				</dd>
				<dd>
					Mit Packs führt der Scan sie sowohl aus den Pack-Objekten aus als auch so, wie eine Seite sie
					hat. So scheitert eine Regel, die eine Variable von außerhalb ihrer Funktion liest, an ihrem
					Test.
				</dd>
				<dt>Prüfungen</dt>
				<dd>
					<code>definePack</code> wirft einen Fehler, der jedes Problem nennt, sodass die eigenen Tests
					des Packs fehlschlagen. <code>checkPack(pack)</code> gibt dieselbe Liste zurück, ohne zu
					werfen, und prüft dabei auch die installierte Version von core.
				</dd>
				<dd>
					Beide führen die eigenen Prüfungen einer Norm für ihre Tabellen (<code>validate</code>) gegen
					die Regeln von core und des Packs aus, wie es ein Scan tut. Eine Version ohne ihr{" "}
					<code>wcagVersion</code> oder ein Befund, der einer in der Tabelle fehlenden Anforderung
					zugewiesen ist, wird schon dort abgelehnt, statt dass jeder Scan das Pack überspringt. Ab
					core 1.14.0.
				</dd>
				<dd>
					Ab core 1.18.0 bereiten beide das Pack außerdem wie ein Scan vor, mit den Packs, die es
					nutzt. Sie lehnen ab, wofür ein Scan es überspringen würde, wie unten aufgeführt.
				</dd>
			</dl>
			<ul>
				<li>
					Eine Variante, deren <code>from</code> keine Regel oder eine Regel ohne Einstellungen nennt.
				</li>
				<li>
					<code>rules</code>, <code>severity</code> oder <code>exclude.rules</code> eines Profils, die
					keine Regel nennen, oder eine <code>severity</code>, die keine Stufe ist.
				</li>
				<li>
					<code>checksIds</code> einer Zusammenfassung, die keine Regel nennen.
				</li>
				<li>
					Eine Schweregrad-Stufe, deren Reason-Code auch in einer anderen Stufe steht oder nicht unter
					den <code>meta.reasonCodes</code> der Regel ist.
				</li>
				<li>Eine Norm, die als eine von core benannt ist.</li>
			</ul>
			<p>
				<code>checkPack</code> meldet außerdem ein Profilfeld, das kein Profil hat (<code>rule</code>{" "}
				statt <code>rules</code>). Es meldet ein Tag in den <code>tags</code> eines Profils, das keine
				Regel und keine Zusammenfassung trägt und daher nichts auswählt. Das Pack wird trotzdem
				geladen.
			</p>
			<dl>
				<dt>Lint</dt>
				<dd>
					<code>npm run lint</code> (<code>@surea11y/core/eslint-plugin</code>) misst die Regeln des
					Packs an denselben Lint-Regeln wie die von core.
				</dd>
				<dt>Docs</dt>
				<dd>
					<code>npm run docs</code> (<code>surea11y-pack docs</code>) schreibt{" "}
					<code>docs/RULE_CATALOG.md</code> des Packs. Es führt jedes Beispiel aus seinem{" "}
					<code>docs/RULE_EXAMPLES.md</code> in Chromium aus; <code>CHROMIUM_EXECUTABLE_PATH</code>{" "}
					nennt einen anderen Chromium-Build. <code>--check</code> schlägt fehl, wenn eines davon
					veraltet ist, für die CI des Packs.
				</dd>
			</dl>

			<h3 id="publish">Veröffentlichen</h3>
			<p>
				Das erzeugte Paket ist <code>private</code>. Wählen Sie seine Lizenz, setzen Sie{" "}
				<code>license</code> und entfernen Sie <code>private</code> in <code>package.json</code>, und
				führen Sie <code>npm publish</code> aus. Behalten Sie <code>@surea11y/core</code> als Peer
				Dependency, mit dem Bereich aus <code>core</code>.
			</p>
			<p>
				Semver deckt ab, worauf ein Pack aufbaut: Ein für core 1.11 geschriebenes Pack funktioniert
				mit späteren 1.x-Versionen weiter. Für Ihre eigenen Nutzenden sind die ID einer Regel und ihre
				Reason-Codes das, was deren Baselines enthalten: Benennen Sie eine davon nur in einer
				Major-Version des Packs um oder entfernen Sie sie nur dann.
			</p>
			<p>
				Die vollständige Anleitung, von einem leeren Ordner bis zu einem veröffentlichten Pack, ist{" "}
				<a href={`${core}/docs/PACKS.md`}>
					<code>PACKS.md</code>
				</a>{" "}
				von core auf GitHub, und jedes Feld steht in der Pack-Referenz von{" "}
				<a href={`${core}/docs/ENGINE_OPTIONS.md#packs--rules-and-standards-from-outside-core`}>
					<code>ENGINE_OPTIONS.md</code>
				</a>
				.
			</p>
		</>
	);
}
