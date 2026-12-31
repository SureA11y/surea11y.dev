import React from "react";
import { CodeBlock } from "./design-system/core/CodeBlock.jsx";
import { DataTable } from "./design-system/data/DataTable.jsx";

const core = "https://github.com/SureA11y/core/blob/main";

const uncertaintyRows = [
	{ id: "not-computable", code: <code>not-computable</code>, meaning: "Die Evidenz, die die Regel brauchte, ließ sich in dieser Umgebung nicht lesen.", shape: "Ein Cross-Origin-Stylesheet, eine Hintergrundfarbe, die zu keinem Wert auflöst, ein src, das sich nicht auflösen lässt." },
	{ id: "runtime-dependent", code: <code>runtime-dependent</code>, meaning: "Das Markup kann es nicht klären, weil ein Skript zur Laufzeit entscheidet.", shape: "Ein aria-controls, das auf ein Element verweist, das das Widget erst beim Öffnen erzeugt." },
	{ id: "spec-only", code: <code>spec-only</code>, meaning: "Ein echter Verstoß gegen die Spezifikation, aber Name, Rolle und Wert bleiben trotzdem zugänglich, sodass kein Erfolgskriterium als nicht erfüllt feststeht.", shape: "Ein ARIA-Attribut, für dessen Fehlen die Spezifikation einen Standardwert vorsieht." },
	{ id: "equivalence-unknown", code: <code>equivalence-unknown</code>, meaning: "Zwei Dinge dienen womöglich demselben Zweck, womöglich nicht, und weder Markup noch Inhalt klären das.", shape: "Zwei Frames mit demselben zugänglichen Namen, die verschiedene Ressourcen einbetten." },
	{ id: "judgement-required", code: <code>judgement-required</code>, meaning: "Die Frage kann grundsätzlich nur ein Mensch beantworten.", shape: "Ob ein zu kleines Ziel unverzichtbar ist; jede Regel mit type: \"manual\"." },
	{ id: "out-of-scope", code: <code>out-of-scope</code>, meaning: "Der Befund ist real, liegt aber außerhalb des Standards, gegen den dieser Lauf prüft.", shape: "Eine Regel, die nur auf ein Kriterium abgebildet ist, das die WCAG-Zielversion entfernt hat." },
];

const rollupReasonRows = [
	{ id: "anyFail", code: <code>composite.rollup.fail.anyFail</code>, outcome: <code>fail</code>, when: <>Eine beitragende Regel ergab <code>fail</code>.</> },
	{ id: "anyCantTell", code: <code>composite.rollup.cantTell.anyCantTell</code>, outcome: <code>cantTell</code>, when: <>Keine ergab <code>fail</code>, und eine ist <code>cantTell</code>.</> },
	{ id: "notSelectedChild", code: <code>composite.rollup.cantTell.notSelectedChild</code>, outcome: <code>cantTell</code>, when: <>Keine ergab <code>fail</code> oder ist <code>cantTell</code>, und einige sind nicht gelaufen, weil der Scan sie nicht ausgewählt hat: teilweise geprüft.</> },
	{ id: "missingChild", code: <code>composite.rollup.cantTell.missingChild</code>, outcome: <code>cantTell</code>, when: <>Keine ergab <code>fail</code> oder ist <code>cantTell</code>, und einige sind aus einem anderen Grund nicht gelaufen.</> },
	{ id: "allInapplicable", code: <code>composite.rollup.notApplicable.allInapplicable</code>, outcome: <code>notApplicable</code>, when: <>Jede beitragende Regel ist <code>notApplicable</code>, und sie finden jeden Fall, für den das Kriterium gilt.</> },
	{ id: "partialCoverage", code: <code>composite.rollup.cantTell.partialCoverage</code>, outcome: <code>cantTell</code>, when: <>Jede beitragende Regel ist <code>notApplicable</code>, aber das Kriterium (oder eine mit <code>partial</code> gekennzeichnete Anforderung einer Norm) kann für Inhalte gelten, nach denen sie nicht suchen; es ist also nicht gezeigt, dass die Seite keine hat.</> },
	{ id: "emptyComposite", code: <code>composite.rollup.cantTell.emptyComposite</code>, outcome: <code>cantTell</code>, when: "Die Zusammenfassung hat keine Regeln." },
	{ id: "partialCheck", code: <code>composite.rollup.cantTell.partialCheck</code>, outcome: <code>cantTell</code>, when: <>Keine ergab <code>fail</code> oder ist <code>cantTell</code>, und nicht alle sind <code>notApplicable</code>, aber die Regeln prüfen nur einen Teil dessen, was das Kriterium (oder eine mit <code>partial</code> gekennzeichnete Anforderung einer Norm) verlangt: Den Rest prüft eine Person.</> },
	{ id: "otherwise", code: <code>composite.rollup.pass.otherwise</code>, outcome: <code>pass</code>, when: "Sonst." },
];

const severityRows = [
	{ id: "critical", severity: <code>critical</code>, impact: "Eine Person kann den Inhalt überhaupt nicht wahrnehmen oder die Aufgabe überhaupt nicht erledigen, ohne erreichbare Ausweichmöglichkeit: ein Steuerelement, das sich nicht per Tastatur bedienen lässt, Inhalt, der vor assistiven Technologien verborgen ist, ein Link oder eine Schaltfläche ohne zugänglichen Namen." },
	{ id: "serious", severity: <code>serious</code>, impact: "Eine Person kann den Inhalt oder die Funktion nur mit erheblichem Aufwand oder fremder Hilfe wie vorgesehen nutzen: ein Formularfeld ohne Beschriftung, Text deutlich unter seinem Kontrast-Schwellenwert, ganze Wörter, die bei größeren Textabständen verloren gehen." },
	{ id: "moderate", severity: <code>moderate</code>, impact: "Der Inhalt oder die Funktion bleibt nutzbar, mit Reibung oder einem teilweisen Verlust, den der Kontext meist ausgleicht: das abgeschnittene Ende eines Wortes, Kontrast unter seinem Schwellenwert, der aber den niedrigeren erreicht, den die WCAG an anderer Stelle setzen, eine übersprungene Überschriftenebene." },
	{ id: "minor", severity: <code>minor</code>, impact: "Eine Unannehmlichkeit oder eine Abweichung von guter Praxis mit wenig praktischer Wirkung auf den Zugang: eine veraltete, aber noch unterstützte Rolle, redundante Textalternativen." },
];

const outcomeRows = [
	{ id: "fail", outcome: <code>fail</code>, meaning: "Die Regel meldet, dass die geprüfte Anforderung nicht erfüllt ist. Zur Einordnung des Befunds lesen Sie seine Zuordnung, Konfidenz und Vorkommen.", manual: "Nein, unter der Standard-Policy (zu cantTell umgewandelt)" },
	{ id: "pass", outcome: <code>pass</code>, meaning: "Die Ziele, auf die die Regel anwendbar ist, existieren, und keines wurde markiert.", manual: "Ja" },
	{ id: "cantTell", outcome: <code>cantTell</code>, meaning: "Erfordert menschliches Urteil: entweder wirklich mehrdeutig oder ein Hinweis einer manuellen Regel.", manual: "Ja" },
	{ id: "notApplicable", outcome: <code>notApplicable</code>, meaning: "Die Regel hat auf dieser Seite bzw. in diesem Bereich keine Elemente gefunden, auf die sie anwendbar ist.", manual: "Ja" },
];

export function OutputSchemaContent() {
	return (
		<>
			<p>
				Dies ist die genaue Struktur des Objekts, das <code>runDomRulesInPage(...)</code> /{" "}
				<code>runa11yCoreInPage(...)</code> zurückgibt. Welche davon Sie aufrufen, steht in{" "}
				<a href={`${core}/docs/INTEGRATION.md`}><code>INTEGRATION.md</code></a>. Jedes Beispiel auf
				dieser Seite ist echte Ausgabe der aktuellen Engine (<code>schemaVersion: "1.0.0"</code>),
				nicht von Hand geschrieben.
			</p>
			<p>
				<code>runa11yCoreAcrossFrames</code> gibt eine andere, rekursive Struktur zurück, die diese
				umschließt. Siehe <a href="#cross-frame-result">Frame-übergreifendes Ergebnis</a> unten.
			</p>

			<h2 id="top-level-result">Ergebnis auf oberster Ebene</h2>
			<CodeBlock
				lines={[
					"{",
					"  engine: {",
					"    tag: string,",
					"    version: string,       // the @surea11y/core release that produced the result",
					"    schemaVersion: string,",
					"    locale: { requested: string, resolved: string, reason: string },",
					'    wcagVersion: "2.0" | "2.1" | "2.2",',
					'    wcagLevel?: "A" | "AA" | "AAA",',
'    profile?: string,      // "wcag20-a" … "wcag22-aaa" (wcag<version>-<level>), the deprecated "en301549-v4.1.1", "en301549-v3.2.1" and "section508", or a pack\'s own',
					"    profiles?: string[],   // a scan of several profiles only: the profiles that ran",
					"    profilesNotRun?: { profile: string, reason: string }[],  // a scan of several profiles only",
					'    mappings?: string[],   // e.g. ["en301549"] or ["en301549:V3.2.1"]',
					"    profileExcludes?: { rules: string[], criteria: string[], requirements?: string[] },",
					"    law?: { id: string, name: string, jurisdiction: string, lang: string },",
					"    optInRules?: string[],",
					'    outputDetail?: "findings",',
					"    packs?: string[],      // name@version",
					'    incomplete?: { reason: "timeBudget", timeBudgetMs: number, rulesNotRun: number, profilesNotRun?: number, styleSheetsNotRead?: string[] },',
					"    occurrenceCap?: { maxOccurrencesPerRule: number, occurrencesOmitted: number, rulesCapped: number },",
					"    environment: {",
					"      layout: boolean,",
					"      viewport?: { width: number, height: number },  // CSS px",
					"      devicePixelRatio?: number,",
					'      colorScheme?: "light" | "dark",',
					'      forcedColors?: "active" | "none",',
					"      forcedColorsCss?: true,          // under forced colors, when the page's own CSS reacts to them",
					'      fonts?: "loaded" | "loading",',
					'      images?: "loaded" | "loading",',
					"      animationsSettled?: number,",
					"      contentVisibilitySkipped?: number, // elements whose content-visibility: auto content was skipped",
					'      internalsHook?: "early" | "late",  // only where the page runs the internals hook',
					'      listenerHook?: "early" | "late",   // only where the page runs the listener hook',
					'      liveRegionHook?: "early" | "late"  // only where the page runs the live-region hook',
					"    }",
					"  },",
					"  url: string | null,",
					"  title: string | null,",
					"  timestamp: string | null,",
					"  perfStats: object | null,",
					"  contextSelector: string | string[] | null,",
					"  contextMatch: { elementCount: number, unmatchedSelectors: string[] } | null,",
					"  checksResults: CheckResult[],",
					"  rulesResults: CompositeResult[],",
					"  standards?: Array<{ key: string, standard: string, titleLang?: string, note?: string }>,",
					"  overriddenBuiltinIds: string[],",
					"  skippedCustomRules: Array<{ id: string | null, reason: string, excluded?: true }>,",
					"  skippedPacks?: Array<{ name: string | null, reason: string }>,",
					'  notRun?: Array<{ ruleId: string, reason: "timeBudget", profile?: string }>,',
					"  profiles?: { [profile: string]: { wcagVersion, wcagLevel?, standards, rulesResults } }  // a scan of several profiles only",
					"}",
				]}
			/>

			<h3 id="engine-fields">Felder der Engine</h3>
			<dl>
				<dt><code>engine.tag</code></dt>
				<dd>
					Das Identitäts-Tag der Engine, derzeit <code>"a11ycore"</code>. Jede Regel, eingebaut oder
					eigene, trägt es in <code>meta.tags</code>. Die <code>ruleId</code>s der Regeln selbst
					stehen ohne Präfix.
				</dd>

				<dt><code>engine.version</code></dt>
				<dd>
					Das Release von <code>@surea11y/core</code>, das das Ergebnis erzeugt hat, etwa{" "}
					<code>"1.11.1"</code>. Geben Sie es in einem Fehlerbericht an, und unterscheiden Sie daran
					Ergebnisse aus zwei Releases.
				</dd>
				<dd>
					Ein Ergebnis kann sich zwischen Releases ändern, ohne dass sich seine Struktur ändert,
					deshalb ist das nicht <code>schemaVersion</code>. Die Reporter für{" "}
					<a href="/results-reports/sarif-report/">SARIF</a> und{" "}
					<a href="/results-reports/earl-report/">EARL</a> verwenden es als Tool-Version, wenn Sie
					keine angeben.
				</dd>

				<dt><code>engine.schemaVersion</code></dt>
				<dd>
					Die Version des Ergebnisschemas (<code>"1.0.0"</code>). Sie ändert sich, falls sich die
					Struktur dieses Dokuments je inkompatibel ändert: Fixieren Sie sie, wenn Sie die Ausgabe
					programmatisch parsen. Siehe{" "}
					<a href={`${core}/docs/API_STABILITY.md`}><code>API_STABILITY.md</code></a> für die
					vollständige Liste stabiler und instabiler Felder und die Regeln für Versionssprünge.
				</dd>

				<dt><code>engine.locale</code></dt>
				<dd>
					Welches Wörterbuch der Lauf tatsächlich verwendet hat. <code>requested</code> ist Ihr{" "}
					<code>engineOptions.locale</code> nach dem Trimmen (<code>"en"</code>, wenn Sie nichts
					oder keinen String übergeben haben). <code>resolved</code> ist die Locale, deren
					Wörterbuch verwendet wurde. <code>reason</code> erklärt die Zuordnung.
				</dd>
				<dd>
					Der Locale-Rückfall erfolgt stufenweise und pro String, daher{" "}
					<strong>führt die Anfrage nach einer Sprache, die der Build nicht mitbringt, zu
					englischem Text statt zu einem Fehler</strong>. An diesem Feld erkennen Sie das, ohne die
					Strings zu lesen. Es wird einmal pro Ergebnis gemeldet: Ein Lauf verwendet durchgehend ein
					Wörterbuch.
				</dd>

				<dt><code>engine.locale.reason</code></dt>
				<dd>
					Warum der Lauf dieses Wörterbuch bekam. Behandeln Sie die Menge als offen; spätere
					Releases können Werte hinzufügen.
				</dd>
				<dd>
					<code>"ok"</code>: Sie haben das angeforderte Wörterbuch bekommen, und es enthält jeden
					Key.
				</dd>
				<dd>
					<code>"primary-subtag"</code>: Ihr Code hatte ein Subtag ohne eigenes Wörterbuch, daher
					wurde die Basissprache verwendet. <code>"de-DE"</code> wird zu <code>"de"</code>{" "}
					aufgelöst.
				</dd>
				<dd>
					<code>"dictionary-not-loaded"</code>: Das Projekt liefert diese Sprache aus, aber dieser
					Build bringt sie nicht mit, und es wurde keine übergeben (das eigenständige Browser-Bundle
					ohne seine Locale-Zusatzdatei).
				</dd>
				<dd>
					<code>"unknown-locale"</code>: Das Projekt hat überhaupt keine solche Übersetzung.
				</dd>
				<dd>
					<code>"partial-dictionary"</code>: Das Wörterbuch wurde verwendet, ihm fehlen aber Keys,
					die es im Englischen gibt, sodass diese Strings auf Englisch zurückgefallen sind.
				</dd>

				<dt><code>engine.wcagVersion</code></dt>
				<dd>
					Gegen welche WCAG-Version dieser Lauf geprüft hat: Ihr{" "}
					<code>engineOptions.wcagVersion</code>, die <code>wcagVersion</code> des Pack-Profils, das
					der Lauf angewendet hat, die Version, die sich aus Ihren Versionsursprungs-Tags ergab, oder
					sonst der Standard <code>"2.2"</code>. Sie wird einmal pro Ergebnis gemeldet: Ein Lauf hat
					durchgehend ein Ziel.
				</dd>
				<dd>
					Für Erfolgskriterium 4.1.1 „Syntaxanalyse“ erklärt sie, warum{" "}
					<strong>eine Regel, die nur darauf abgebildet ist, nicht <code>fail</code> ergeben
					kann</strong>: 2.2 hat es entfernt, und die Errata von 2023 zu 2.0 und 2.1 werten es als
					immer erfüllt. Siehe <code>wcagVersionScope</code> unter{" "}
					<a href="#check-result">Ein Prüfergebnis</a>.
				</dd>

				<dt><code>engine.wcagLevel</code></dt>
				<dd>
					Die WCAG-Stufe, nach der die gemeldeten Kriterien begrenzt wurden: <code>"A"</code>,{" "}
					<code>"AA"</code> oder <code>"AAA"</code>. Sie ist <code>engineOptions.wcagLevel</code>,
					wenn es angegeben und gültig ist. Sonst ist sie die Stufe, die sich aus der Auswahl ergibt:{" "}
					<code>runOnly.wcag.level</code> oder die höchste Stufe, die ihre Versions- und Stufen-Tags
					nennen, die Tags eines Profils eingeschlossen.
				</dd>
				<dd>
					WCAG-Zusammenfassungen oberhalb dieser Stufe stehen nicht in <code>rulesResults</code>,
					obwohl ihre Regeln gelaufen sind und in <code>checksResults</code> stehen. Eine
					Zusammenfassung, die die Auswahl per ID nennt, wird gemeldet, gleich was{" "}
					<code>engineOptions.wcagLevel</code> sagt. Die Reporter begrenzen die Kriterien, die sie
					nennen, nach diesem Wert.
				</dd>
				<dd>
					Fehlt, wenn der Scan keine Stufe hatte, etwa bei einem vollständigen Scan oder einem, der
					nur Regeln nennt; der meldet jede Stufe. Siehe{" "}
					<a href="/configuration/engine-options/#giving-the-level-of-a-scan-that-names-checks-wcaglevel">
						Die Stufe eines Scans angeben, der Prüfungen benennt
					</a>
					.
				</dd>

				<dt><code>engine.profile</code></dt>
				<dd>
					Das Profil, das die Regeln dieses Laufs ausgewählt hat (<code>engineOptions.profile</code>
					), in Kleinbuchstaben. In einem Scan mehrerer Profile das erste, das gelaufen ist.
				</dd>
				<dd>
					Fehlt, wenn keines angefordert wurde. Fehlt auch, wenn eines angefordert, aber nicht
					angewendet wurde: ein unbekannter Name, oder ein include in <code>runOnly</code> oder{" "}
					<code>engineOptions</code> hat stattdessen die Regeln gewählt. Sein Vorhandensein bestätigt
					also, dass ein Lauf wirklich dieses Profil als Ziel hatte. Siehe{" "}
					<a href="/configuration/engine-options/#conformance-profiles">Konformitätsprofile</a>.
				</dd>

				<dt><code>engine.profiles</code></dt>
				<dd>
					Nur bei einem Scan mehrerer Profile (<code>engineOptions.profile</code> als Liste): die
					Profile, die gelaufen sind, in der angeforderten Reihenfolge. <code>engine.profile</code>{" "}
					ist dann das erste davon. Siehe <a href="#several-profiles">Mehrere Profile</a>.
				</dd>

				<dt><code>engine.profilesNotRun</code></dt>
				<dd>
					Nur bei einem Scan mehrerer Profile, und nur, wenn eines davon nicht gelaufen ist:{" "}
					<code>{"[{ profile, reason }]"}</code>. Die Menge der Gründe ist offen:
				</dd>
				<dd>
					<code>unknown-profile</code>: kein solches Profil.
				</dd>
				<dd>
					<code>pack-skipped</code>: Sein Pack wurde übersprungen; siehe <code>skippedPacks</code>.
				</dd>
				<dd>
					<code>timeBudget</code>: Das Zeitbudget des Scans war aufgebraucht, bevor es startete;
					siehe <a href="#incomplete-scan">Ein unvollständiger Scan</a>.
				</dd>
				<dd>
					<code>overridden-by-selection</code>: Ein include in <code>runOnly</code> oder Regel-IDs
					oder Tags in <code>engineOptions</code> wählen stattdessen die Regeln, wie sie es bei einem
					Profil täten. Das gilt für den Scan jedes Profils.
				</dd>

				<dt><code>engine.profileExcludes</code></dt>
				<dd>
					Nur vorhanden, wenn das angewendete Profil Regeln auslässt:{" "}
					<code>{"{ rules, criteria, requirements }"}</code>. <code>rules</code> sind die genannten
					Regeln, <code>criteria</code> die WCAG-Kriterien, die es auslässt.{" "}
					<code>requirements</code> sind die Anforderungen seiner Norm, die das Gesetz, dem es dient,
					nicht verlangt, nur vorhanden, wenn es welche gibt (siehe{" "}
					<a href="/configuration/packs/#laws">Das Gesetz, für das ein Profil verwendet wird</a>).
				</dd>
				<dd>
					Die genannten Regeln, die Regeln, deren sämtliche Kriterien es auslässt, die
					WCAG-Zusammenfassungen dieser Kriterien und die Zusammenfassungen dieser Anforderungen sind
					nicht gelaufen. Eine Regel, die auch ein Kriterium prüft, das das Profil behält, ist
					gelaufen und zählt für dieses Kriterium.
				</dd>
				<dd>
					Das schränkt den Scan ein, ohne zu ändern, was die WCAG verlangen. Kein eingebautes Profil
					lässt etwas aus.
				</dd>

				<dt><code>engine.law</code></dt>
				<dd>
					Nur vorhanden, wenn das angewendete Profil ein Gesetz nennt, das, nach dem die Norm eines
					Packs bewertet wird: <code>{"{ id, name, jurisdiction, lang }"}</code>, wobei{" "}
					<code>lang</code> die Sprache ist, in der <code>name</code> steht. Core nennt das Gesetz;
					es entscheidet nie, für wen das Gesetz gilt. Stabil seit core 1.18.0.
				</dd>
				<dd>
					Bei einem Scan mehrerer Profile nur vorhanden, wenn alle demselben Gesetz dienen. Das
					jedes Profils steht in <code>profiles[name].law</code>. Siehe{" "}
					<a href="/configuration/packs/#laws">Das Gesetz, für das ein Profil verwendet wird</a>.
				</dd>

				<dt><code>engine.optInRules</code></dt>
				<dd>
					Nur vorhanden, wenn <code>engineOptions.optInRules</code> mindestens eine Opt-in-Regel
					ausgeführt hat, die die übrige Auswahl nicht ausgeführt hätte. Listet ihre Tags auf. Sein
					Vorhandensein bedeutet, dass das Ergebnis Regeln für Anforderungen jenseits der Zielnorm
					enthält, ein <code>fail</code> also kein WCAG-Verstoß sein muss. Siehe{" "}
					<a href="/configuration/engine-options/#running-every-rule-optinrules">Alle Regeln ausführen</a>.
				</dd>

				<dt><code>engine.mappings</code></dt>
				<dd>
					Nur vorhanden, wenn der Lauf in <code>meta.normativeMappings</code> eine andere Norm als
					WCAG nennt, über <code>engineOptions.mappings</code> oder das Profil einer Norm. Listet sie
					in kanonischer Schreibweise: <code>"en301549"</code> für alle Versionen,{" "}
					<code>"en301549:V3.2.1"</code> für eine. Fehlt es, nennt jedes Ergebnis nur WCAG. Siehe{" "}
					<a href="/configuration/engine-options/#other-standards-mappings">Andere Normen</a>.
				</dd>

				<dt><code>engine.packs</code></dt>
				<dd>
					Nur vorhanden, wenn der Scan mit <code>engineOptions.packs</code> lief: jedes Pack, das
					gelaufen ist, als <code>name@version</code>, nach Namen sortiert. Siehe{" "}
					<a href="/configuration/packs/">Packs</a>.
				</dd>

				<dt><code>engine.outputDetail</code></dt>
				<dd>
					Nur vorhanden, wenn <code>engineOptions.output.detail</code> den Wert{" "}
					<code>'findings'</code> hat, als <code>"findings"</code>. Jedes <code>pass</code>- oder{" "}
					<code>notApplicable</code>-Prüfergebnis, das keine Vorkommen auflistet, ist dann kompakt:{" "}
					<code>{"{ ruleId, outcome, type }"}</code>, dazu seine <code>margin</code> oder sein{" "}
					<code>error</code>, falls vorhanden. Das Ergebnis einer leeren Seite schrumpft von etwa
					263 KB auf 90 KB.
				</dd>
				<dd>
					Titel, Beschreibung und <code>meta</code> fehlen: Sie stammen aus dem Katalog und sind auf
					jeder Seite gleich. <code>fail</code>- und <code>cantTell</code>-Ergebnisse, die
					Zusammenfassungen und <code>engine</code> bleiben vollständig, sodass sich kein Urteil
					ändert.
				</dd>
				<dd>
					Die Reporter (SARIF, JUnit, der HTML-Bericht, EARL, die Baseline-Funktionen) lesen ein
					kompaktes Ergebnis als das vollständige und ergänzen es aus dem Katalog von core. Ein
					Ergebnis, das der Katalog nicht ergänzen könnte, bleibt vollständig: jedes Prüfergebnis
					eines Scans mit <code>packs</code>, das einer eigenen Regel und eines, dessen Titel oder
					Beschreibung die <code>messages</code> des Scans geändert haben.
				</dd>

				<dt><code>engine.incomplete</code></dt>
				<dd>
					Nur vorhanden, wenn <code>engineOptions.timeBudgetMs</code> aufgebraucht war, bevor der
					Scan jede ausgewählte Regel ausgeführt oder jedes Stylesheet gelesen hatte, das er abruft:{" "}
					<code>{"{ reason, timeBudgetMs, rulesNotRun }"}</code>. <code>reason</code> ist{" "}
					<code>"timeBudget"</code>, <code>timeBudgetMs</code> das angegebene Budget und{" "}
					<code>rulesNotRun</code> die Zahl der Einträge in <code>notRun</code>. Siehe{" "}
					<a href="#incomplete-scan">Ein unvollständiger Scan</a>.
				</dd>
				<dd>
					Bei einem Scan mehrerer Profile zählt <code>profilesNotRun</code> die nicht gestarteten
					Profile. Aus <code>runa11yCoreInPageAsync</code> des Browser-Bundles listet{" "}
					<code>styleSheetsNotRead</code> die Stylesheets, die noch nicht abgerufen waren, als die
					Hälfte des Budgets, die das Abrufen brauchen darf, aufgebraucht war.{" "}
					<code>rulesNotRun</code> ist dann <code>0</code>, wenn jede Regel lief.
				</dd>
				<dd>
					Ein solches Ergebnis ist nie eines ohne Befunde: Die Regeln in <code>notRun</code> haben
					nichts geprüft, und die Zusammenfassungen, die sie gruppieren, sind <code>cantTell</code>.
				</dd>

				<dt><code>engine.occurrenceCap</code></dt>
				<dd>
					Nur vorhanden, wenn <code>engineOptions.output.maxOccurrencesPerRule</code> Vorkommen aus
					dem Ergebnis weggelassen hat:{" "}
					<code>{"{ maxOccurrencesPerRule, occurrencesOmitted, rulesCapped }"}</code>, die
					Obergrenze, wie viele Vorkommen sie insgesamt weggelassen hat und bei wie vielen Regeln.
					Jedes betroffene Prüfergebnis nennt seine eigenen (<code>occurrencesOmitted</code>). Kein
					Ergebnis, keine Zusammenfassung und keine Zählung ändert sich; siehe{" "}
					<a href="#occurrence-cap">Ein begrenztes Ergebnis</a>.
				</dd>

				<dt><code>engine.environment</code></dt>
				<dd>
					Die Bedingungen, unter denen die Seite dargestellt wurde, beim Start des Scans gelesen,
					bevor irgendeine Regel läuft. Regeln, die das Layout messen, etwa{" "}
					<a href="/rules/text-spacing-content-loss/">
						<code>text-spacing-content-loss</code>
					</a>
					, können für dasselbe Markup bei einer anderen Viewport-Breite oder während Webfonts laden
					ein anderes Ergebnis liefern. Das hier brauchen Sie, um einen Lauf zu reproduzieren. Siehe{" "}
					<a href="#rendering-conditions">Darstellungsbedingungen</a>.
				</dd>
			</dl>

			<h3 id="rendering-conditions">Darstellungsbedingungen</h3>
			<p>
				Die Felder von <code>engine.environment</code>. Ein Feld, das die Seite nicht liefern kann,
				fehlt. Das Auslesen bringt keinen Nichtdeterminismus mit sich: Wie das DOM sind diese Werte
				Eingabe. Jeder Frame in einem{" "}
				<a href="#cross-frame-result">Frame-übergreifenden Ergebnis</a> trägt seine eigenen.
			</p>
			<p>
				Für Ergebnisse, die sich zwischen Läufen vergleichen lassen, warten Sie vor dem Scan auf{" "}
				<code>document.fonts.ready</code> und auf das <code>load</code>-Event der Seite.
			</p>
			<dl>
				<dt><code>layout</code></dt>
				<dd>
					Ob die Seite ein Layout hatte: <code>false</code> in jsdom und anderen DOM-Emulatoren.
					Dann fehlen der Viewport und die übrigen Darstellungsfelder, da sie nichts Gemessenes
					beschreiben. Nur <code>internalsHook</code>, <code>listenerHook</code> und{" "}
					<code>liveRegionHook</code> können daneben stehen, wo die Seite die Hooks ausführt.
				</dd>

				<dt><code>viewport</code></dt>
				<dd>
					<code>innerWidth</code> und <code>innerHeight</code>, in CSS-Pixeln.
				</dd>

				<dt><code>devicePixelRatio</code></dt>
				<dd>Der Wert der Seite. Auch der Browser-Zoom zeigt sich hier.</dd>

				<dt><code>colorScheme</code></dt>
				<dd>
					Das, worauf <code>prefers-color-scheme</code> passt.
				</dd>

				<dt><code>forcedColors</code></dt>
				<dd>
					Ob <code>forced-colors: active</code> zutrifft: <code>"active"</code> unter dem
					Windows-Kontrastmodus oder den emulierten Forced Colors von Chromium, sonst{" "}
					<code>"none"</code>. Die Regeln messen in beiden Fällen die eigenen Farben der Seite; siehe{" "}
					<a href={`${core}/docs/LAYOUT_MEASUREMENT.md#forced-colors`}><span lang="en">Forced colors</span></a>.
				</dd>

				<dt><code>forcedColorsCss</code></dt>
				<dd>
					Unter Forced Colors <code>true</code>, wenn das eigene CSS der Seite auf sie reagiert,
					und zwar so, dass der Scan es nicht zurückhalten kann: eine{" "}
					<code>forced-colors</code>-Media-Query, die weiterhin zutrifft, oder eine Systemfarbe wie{" "}
					<code>GrayText</code>, die weiterhin die der erzwungenen Palette annimmt. Die
					Kontrastergebnisse können dann von einem Scan ohne Forced Colors abweichen.
				</dd>

				<dt><code>fonts</code></dt>
				<dd>
					<code>"loading"</code>, solange noch eine der Schriften der Seite lädt, sonst{" "}
					<code>"loaded"</code>.
				</dd>

				<dt><code>images</code></dt>
				<dd>
					<code>"loading"</code>, solange noch ein Bild lädt, sonst <code>"loaded"</code>. Ein Bild,
					das später ankommt, kann verschieben, was Layout-Regeln gemessen haben. Ein Bild mit{" "}
					<code>loading="lazy"</code> wird nicht berücksichtigt, da es wartet, bis gescrollt wird.
				</dd>

				<dt><code>animationsSettled</code></dt>
				<dd>
					Wie viele laufende Animationen und Transitions der Scan angehalten hat. Eine endliche (ein
					Einblenden) wird an ihrem Ende gelesen, eine, die sich endlos wiederholt (ein Laufband, ein
					Ladekreisel), an ihrem Anfang.
				</dd>
				<dd>
					Jede wird danach genau dorthin zurückgesetzt, wo sie war. So ergibt eine Seite, die während
					eines Einblendens gescannt wird, dasselbe Ergebnis wie eine danach gescannte. Der Browser
					zeichnet den angehaltenen Zustand nie, da der Scan eine einzige synchrone Aufgabe ist.
				</dd>

				<dt><code>contentVisibilitySkipped</code></dt>
				<dd>
					Bei wie vielen Elementen mit <code>content-visibility: auto</code> der Browser den Inhalt
					übersprungen hatte, wie er es außerhalb des Bildschirms tut. Der Scan legt diesen Inhalt so
					aus, wie er nahe am Viewport ist, und lässt den Browser ihn danach wieder überspringen.
					Fehlt, wenn es keine gab. Siehe{" "}
					<a href={`${core}/docs/LAYOUT_MEASUREMENT.md#skipped-content`}><code>LAYOUT_MEASUREMENT.md</code></a>{" "}
					auf GitHub.
				</dd>

				<dt><code>internalsHook</code></dt>
				<dd>
					Nur vorhanden, wo die Seite den optionalen Internals-Hook (
					<code>internalsHookScript()</code>, siehe{" "}
					<a href={`${core}/docs/INTEGRATION.md#reading-private-elementinternals-the-internals-hook`}>
						<code>INTEGRATION.md</code>
					</a>
					) im gescannten Dokument ausführt, mit oder ohne Layout. Ohne Hook fehlt das Feld.
				</dd>
				<dd>
					<code>"early"</code>: vor den Skripten der Seite installiert und noch das{" "}
					<code>attachInternals</code> der Seite. Der Scan hat die <code>ElementInternals</code>{" "}
					jedes Custom Elements gelesen, ein Element ohne welche ist also keine offene Frage.
				</dd>
				<dd>
					<code>"late"</code>: nach ihnen installiert, oder die Seite hat{" "}
					<code>attachInternals</code> danach ersetzt. Nur danach angehängte Internals wurden
					gelesen.
				</dd>

				<dt><code>listenerHook</code></dt>
				<dd>
					Entsprechend für den optionalen Listener-Hook (<code>listenerHookScript()</code>, siehe{" "}
					<a href={`${core}/docs/INTEGRATION.md#seeing-listeners-added-from-script-the-listener-hook`}>
						<code>INTEGRATION.md</code>
					</a>
					).
				</dd>
				<dd>
					<code>"early"</code>: vor den Skripten der Seite installiert und noch das{" "}
					<code>addEventListener</code> der Seite. Die Tastaturregeln haben jeden Listener gesehen,
					den die Seite per Skript hinzugefügt hat, ein fehlender beweist also, dass es keinen gibt.
				</dd>
				<dd>
					<code>"late"</code>: nach ihnen installiert, oder die Seite hat{" "}
					<code>addEventListener</code> danach ersetzt.
				</dd>

				<dt><code>liveRegionHook</code></dt>
				<dd>
					Nur vorhanden, wo die Seite den optionalen Live-Region-Hook ausführt (
					<code>liveRegionHookScript()</code>, siehe{" "}
					<a href={`${core}/docs/INTEGRATION.md#seeing-what-live-regions-are-given-the-live-region-hook`}>
						<code>INTEGRATION.md</code>
					</a>
					).
				</dd>
				<dd>
					<code>"early"</code>: installiert, bevor das Dokument fertig geladen war, sodass er seitdem
					jede Änderung an den Live-Regionen der Seite gesehen hat. Sonst <code>"late"</code>.
				</dd>
			</dl>

			<h3 id="result-fields">Felder des Ergebnisses</h3>
			<dl>
				<dt><code>url</code></dt>
				<dd>
					Das übergebene Argument <code>pageUrl</code>. Haben Sie <code>null</code> übergeben, es
					weggelassen oder etwas anderes als einen String übergeben (was zusätzlich ein{" "}
					<code>console.warn</code> protokolliert), <code>document.location.href</code>.{" "}
					<code>null</code>, wenn keins von beiden verfügbar ist.
				</dd>

				<dt><code>title</code></dt>
				<dd>
					<code>document.title</code> zum Zeitpunkt des Scans, oder <code>null</code>.
				</dd>

				<dt><code>timestamp</code></dt>
				<dd>
					<strong>Wird nicht automatisch erzeugt.</strong> Nur gesetzt, wenn Sie{" "}
					<code>engineOptions.timestamp</code> als Datum und Uhrzeit nach ISO 8601 übergeben (
					<code>new Date().toISOString()</code>); anderer Text wird mit einer Warnung verworfen. Die
					Engine hat bewusst keine eingebaute Uhr, damit sie deterministisch bleibt. Wenn Sie einen
					Zeitstempel für den Scan im Ergebnis haben möchten, liefern Sie ihn selbst.
				</dd>

				<dt><code>perfStats</code></dt>
				<dd>
					<code>null</code>, außer bei <code>engineOptions.perfStats: true</code>. Interne
					Laufzeiten und Zähler. Ihre Struktur wird in diesem Dokument nicht beschrieben: Behandeln
					Sie sie als reines Debug-Werkzeug.
				</dd>

				<dt><code>contextSelector</code></dt>
				<dd>
					Das übergebene Argument <code>contextSelector</code>, getrimmt: ein String, ein Array von
					Strings (Scan mehrerer Bereiche, siehe{" "}
					<a href="/configuration/engine-options/">Engine-Optionen</a>) oder <code>null</code>, wenn
					keins oder ein leeres übergeben wurde.
				</dd>

				<dt><code>contextMatch</code></dt>
				<dd>
					Wie der <code>contextSelector</code> aufgelöst wurde, oder <code>null</code>, wenn keiner
					angegeben war. <code>elementCount</code> ist die Zahl der verschiedenen Elemente, auf die
					er gepasst hat: die Wurzeln des Scans. <code>unmatchedSelectors</code> listet jeden
					Selektor so, wie Sie ihn angegeben haben, der auf kein Element gepasst hat. Ein
					kommagetrennter String ist hier ein einziger Selektor, so wie er ein einziger Aufruf von{" "}
					<code>querySelectorAll</code> ist.
				</dd>
				<dd>
					<strong>Ein <code>elementCount</code> von 0 bedeutet, dass nichts gescannt wurde</strong>:
					Die Seite hat keinen solchen Bereich, jeder Eintrag in <code>checksResults</code> und{" "}
					<code>rulesResults</code> ist <code>notApplicable</code>, und das Ergebnis sagt nichts über
					die Seite aus. Melden Sie es als nicht gefundenen Bereich, nicht als Scan ohne Befunde.
				</dd>
				<dd>
					Ein Selektor, den der Browser nicht parsen kann, erreicht nie ein Ergebnis: Der Scan wirft
					einen Fehler mit <code>code: 'INVALID_CONTEXT_SELECTOR'</code> (siehe{" "}
					<a href="/configuration/engine-options/">Engine-Optionen</a>).
				</dd>

				<dt><code>checksResults</code></dt>
				<dd>
					Ein Eintrag pro <strong>atomarer Regel</strong>, die gelaufen ist: jede Regel, die nicht
					durch <code>runOnly</code> herausgefiltert wurde (siehe{" "}
					<a href="/configuration/engine-options/">Engine-Optionen</a>).{" "}
					<strong>Jede geladene Regel erzeugt einen Eintrag, auch solche, die{" "}
					<code>notApplicable</code> ergeben</strong>: Das ist keine Liste nur mit Verstößen.
				</dd>

				<dt><code>rulesResults</code></dt>
				<dd>
					Ein Eintrag pro <strong>zusammengesetzter Regel (Zusammenfassung)</strong>, die gelaufen
					ist; siehe <a href="#composite-result">Ein zusammengesetztes Ergebnis</a> und{" "}
					<a href="/conformance/wcag-mapping/">WCAG-Konformitätszuordnung</a>. Normalerweise eine
					pro WCAG-Erfolgskriterium. Ein Lauf unter dem Profil einer Norm mit eigenen
					Zusammenfassungen erhält auch diese (mit <code>meta.standard</code>).
				</dd>
				<dd>
					Es enthält die Zusammenfassungen, die die Auswahl auswählt. Es enthält auch die
					Zusammenfassungen der Kriterien, die eine Regel prüft, die die Auswahl einzeln nennt (etwa
					per ID); diese können <a href="#partly-checked">teilweise geprüft</a> sein, siehe{" "}
					<a href="/configuration/engine-options/#which-criteria-a-scan-reports">Welche Kriterien ein Scan meldet</a>.
					Ein leeres Array, wenn keins von beiden welche ergibt.
				</dd>

				<dt><code>standards</code></dt>
				<dd>
					Nur vorhanden, wenn das Ergebnis eine andere Norm als WCAG nennt, in einem Eintrag von{" "}
					<code>meta.normativeMappings</code> oder im <code>meta.standard</code> einer
					Zusammenfassung. Ein <code>{"{ key, standard, titleLang?, note? }"}</code> pro
					registrierter Norm, die es nennt, auch die eines Packs, in der Reihenfolge des Registers.
				</dd>
				<dd>
					<code>key</code> ist der Schlüssel der Norm (<code>"en301549"</code>).{" "}
					<code>standard</code> ist der Name, den ihre Einträge tragen (<code>"EN 301 549"</code>).{" "}
					<code>titleLang</code> ist die Sprache, in der die Titel ihrer eigenen Zusammenfassungen
					geschrieben sind, wenn es nicht die des Scans ist. <code>note</code> ist der Text über
					ihren eigenen Zusammenfassungen im HTML-Bericht, in der Sprache des Scans.
				</dd>
				<dd>
					Die Reporter lesen dieses Feld statt des Registers, sodass ein gespeichertes Ergebnis
					überall gleich dargestellt wird, ob die jeweilige Installation die Norm kennt oder nicht.
					Eine Norm, die nur eine eigene Regel nennt, wird nicht aufgeführt.
				</dd>

				<dt><code>skippedPacks</code></dt>
				<dd>
					Nur vorhanden, wenn ein Pack in <code>engineOptions.packs</code> nicht ausgeführt wurde:
					jeweils <code>{"{ name, reason }"}</code>, wobei <code>name</code> <code>null</code> ist,
					wenn das Pack keinen hatte. Jeder Eintrag wird zusätzlich mit <code>console.warn</code>{" "}
					protokolliert.
				</dd>
				<dd>
					In einer Seite (<code>runa11yCoreInPage</code>) ist <code>name</code> das angegebene{" "}
					<code>name@version</code>, und der Grund sagt, warum die Seite es nicht ausgeführt hat:
					Kein Aufruf von <code>packScript</code> hat genau die genannte Menge registriert, oder das
					Script wurde mit einer anderen core-Version vorbereitet.
				</dd>

				<dt><code>notRun</code></dt>
				<dd>
					Nur vorhanden, wenn das Zeitbudget des Scans (<code>engineOptions.timeBudgetMs</code>)
					aufgebraucht war, bevor jede ausgewählte Regel gestartet war. Jede Regel, die er nicht
					gestartet hat, steht hier als <code>{'{ ruleId, reason: "timeBudget" }'}</code>, bei einem
					Scan mehrerer Profile mit <code>profile</code>. Eine solche Regel hat keinen Eintrag in{" "}
					<code>checksResults</code>. <code>engine.incomplete</code> ist dann gesetzt.
				</dd>
				<dd>
					Ein Profil, das das Budget nicht mehr starten ließ (<code>engine.profilesNotRun</code>,
					Grund <code>timeBudget</code>), hat jede Regel, die es auswählt, mit seinem{" "}
					<code>profile</code> hier stehen. Eine davon, die ein anderes Profil ausgeführt hat,
					behält den Eintrag dieses Profils in <code>checksResults</code>.
				</dd>

				<dt><code>overriddenBuiltinIds</code></dt>
				<dd>
					Regel-IDs, bei denen ein Eintrag in <code>engineOptions.customRules</code> dieselbe{" "}
					<code>id</code> wie eine eingebaute Regel hatte, sodass die eigene Implementierung die
					eingebaute für diesen Scan ersetzt hat (siehe{" "}
					<a href="/configuration/engine-options/">Engine-Optionen</a>). Immer ein Array; leer, wenn
					keine Kollision auftrat.
				</dd>
				<dd>
					Wird beim Scan zusätzlich mit <code>console.warn</code> protokolliert, da eine
					gleichnamige eigene Regel genauso gut eine versehentliche Kollision wie ein gewolltes
					Überschreiben sein kann.
				</dd>

				<dt><code>skippedCustomRules</code></dt>
				<dd>
					Die Einträge in <code>engineOptions.customRules</code>, die nicht ausgeführt wurden,
					jeweils als <code>{"{ id, reason }"}</code>; <code>id</code> ist <code>null</code>, wenn
					der Eintrag keine hatte. Immer ein Array; leer, wenn jede eigene Regel ausgeführt wurde.
					Eine hier aufgeführte Regel steht in keinem Ergebnis, so lässt sich ein Scan, der sie
					ausgelassen hat, von einem unterscheiden, in dem sie <code>pass</code> ergab.
				</dd>
				<dd>
					Ungültige Einträge: keine ID, ein <code>runInPage</code>, das keine Funktion ist oder sich
					nicht aus seinem Quelltext wiederherstellen lässt, ein <code>meta</code>, das die
					Validierung nicht besteht, eine ID, die schon eine andere eigene Regel hat, oder die ID
					einer zusammengesetzten Regel.
				</dd>
				<dd>
					Nicht ausgewählte Regeln: eine gültige Regel, die die Auswahl des Laufs nicht auswählt,
					etwa unter einem Profil oder einem WCAG-Ziel eine Regel mit dem Tag{" "}
					<code>best-practice</code> oder ohne WCAG-Tag. Ihr <code>reason</code> sagt, wie sie sich
					auswählen lässt.
				</dd>
				<dd>
					Ausgeschlossene Regeln: eine Regel, die die Ausschlüsse der Auswahl auslassen (
					<code>excludeRuleIds</code>, <code>excludeTestIds</code>, <code>excludeTags</code>,{" "}
					<code>rules.exclude</code>…). Ihr <code>reason</code> lautet{" "}
					<code>excluded by the selection.</code>, und sie trägt <code>excluded: true</code>, sodass
					ein Tool die Entscheidung des Aufrufers von einer Lücke unterscheiden kann, ohne den Grund
					zu lesen.
				</dd>
				<dd>
					Jeder Eintrag wird zusätzlich mit <code>console.warn</code> protokolliert, außer einer
					ausgeschlossenen Regel, deren Auslassen der Aufrufer verlangt hat.
				</dd>
			</dl>

			<h2 id="several-profiles">Mehrere Profile</h2>
			<p>
				Ist <code>engineOptions.profile</code> eine Liste aus zwei oder mehr (
				<code>['wcag22-aa', 'wai-aria-1.2']</code>, siehe{" "}
				<a href="/configuration/engine-options/#several-profiles">Mehrere Profile zugleich</a>),
				beurteilt jedes Profil die Seite so, wie es ein Scan nur mit ihm täte. Das Ergebnis liest
				sich wie der Scan eines einzigen Profils mit den Regeln aller. Ab core 1.15.0.
			</p>
			<p>
				Ein einzelner Name oder eine Liste mit einem Eintrag ergibt genau das Ergebnis wie immer,
				ohne eines der Felder unten.
			</p>
			<dl>
				<dt><code>checksResults</code></dt>
				<dd>
					Jede Regel einmal. <code>verdicts</code> ist das Ergebnis jedes Profils für sie, nach
					Profil, für die Profile, die sie ausgeführt haben (
					<code>{"{ 'wcag22-aa': 'cantTell', 'wai-aria-1.2': 'fail' }"}</code>).
				</dd>
				<dd>
					<code>outcome</code> ist das schlechteste davon: <code>fail</code>, dann{" "}
					<code>cantTell</code>, dann <code>pass</code>, dann <code>notApplicable</code>. Ein
					Reporter, der <code>outcome</code> liest, zählt den Scan wie dieses eine Profil.
				</dd>
				<dd>
					<code>checkOutcome</code> ist das eigene Ergebnis der Regel, bevor ein Standard ihre
					Befunde nach Reason-Code beurteilt. Das lesen ihre WCAG-Kriterien, da das{" "}
					<code>fail</code> eines Standards für einen Befund, nach dem WCAG nur fragt, kein
					WCAG-Fehlschlag ist.
				</dd>

				<dt>Jedes Vorkommen</dt>
				<dd>
					Wird einmal aufgeführt, mit <code>verdicts</code>: was jedes Profil daraus macht. Das ist
					seine Stufe, außer die Zusammenfassungen eines Standards beurteilen die Regel nach den
					Reason-Codes ihrer Befunde. Dann ist es das, was sie daraus machen (ein
					WCAG-<code>cantTell</code>, dessen sich ein Standard sicher ist, ist dort{" "}
					<code>fail</code>), oder <code>notApplicable</code>, wo der Standard es nicht zählt.
				</dd>
				<dd>
					Ein Befund, der unter einem Profil <code>fail</code> ergibt und für ein anderes eine Frage
					ist, sagt beides. <code>occurrenceOutcome</code> ist das schlechteste davon, wo es von dem
					der Prüfung abweicht.
				</dd>

				<dt><code>rulesResults</code></dt>
				<dd>
					Die Zusammenfassungen jedes Profils, jede einmal, mit <code>profiles</code>, den Profilen,
					die sie geben. Eine, die zwei Profile mit unterschiedlichen Ergebnissen geben (etwa zwei
					WCAG-Versionen), ist das schlechteste davon.
				</dd>

				<dt><code>profiles</code></dt>
				<dd>
					Pro gelaufenem Profil <code>{"{ wcagVersion, wcagLevel, standards, rulesResults }"}</code>
					. <code>wcagLevel</code> steht nur bei einem Profil, das eine WCAG-Stufe zum Ziel hat.{" "}
					<code>rulesResults</code> ist das Ergebnis jeder seiner Zusammenfassungen nach ID: das,
					was ein Scan nur mit diesem Profil gemeldet hätte. Ein Profil, das ein Gesetz nennt, hat
					auch <code>law</code>, wie <code>engine.law</code>.
				</dd>

				<dt>Ein Profil, das keinen Befund einer Regel zählt</dt>
				<dd>
					Es wählt die Regel aus, aber seine Norm ordnet die Befunde keiner Anforderung zu. Es gibt
					der Prüfung das Ergebnis, das ihr ein Scan nur mit diesem Profil gibt, das eigene der
					Regel, nicht <code>pass</code>.
				</dd>

				<dt>Die <code>policy</code> des Scans</dt>
				<dd>
					Sie (oder <code>policyContract</code>) gilt für jedes Urteil. Wo sie <code>fail</code>{" "}
					nicht zulässt, ist eine Prüfung, die eine Norm nicht bestehen lässt, <code>cantTell</code>,
					mit <code>policyOutcome: 'fail'</code>, bei einem Scan eines Profils wie mehrerer.
				</dd>

				<dt>Das Zeitbudget</dt>
				<dd>
					<code>engineOptions.timeBudgetMs</code> gilt für den ganzen Scan, nicht für jedes Profil.
					Jedes Profil nach dem ersten erhält, was davon übrig ist. Eines, das ohne Rest starten
					würde, steht in <code>engine.profilesNotRun</code> als <code>timeBudget</code>: in SARIF
					und JUnit ein Fehler, auch mit <code>allowProfilesNotRun</code>.
				</dd>
				<dd>
					Die Regeln, die der Scan eines Profils nicht gestartet hat, stehen in <code>notRun</code>,
					jede mit ihrem <code>profile</code>. Ein nicht gestartetes Profil hat dort alle seine
					Regeln.
				</dd>

				<dt><code>severity</code></dt>
				<dd>
					Der höchste, den ein Profil, das die Regel scheitern lässt oder nach ihr fragt, ihr gibt,
					gleich in welcher Reihenfolge die Profile aufgeführt sind.
				</dd>
			</dl>
			<DataTable
				label="Was ein Ergebnis mehrerer Profile liest"
				rowKey="id"
				columns={[
					{ key: "reader", label: "Leser", width: "22%" },
					{ key: "does", label: "Was er mit mehreren Profilen macht", wrap: true },
				]}
				rows={[
					{
						id: "gates",
						reader: "SARIF, JUnit",
						does: (
							<>
								Steuern nach <code>outcome</code>: Der Fehlschlag irgendeines Profils lässt den Build
								scheitern. Ein angefordertes und nicht gelaufenes Profil ist ein Fehler, außer mit{" "}
								<code>allowProfilesNotRun</code> (
								<a href="/results-reports/sarif-report/#options">SARIF</a>,{" "}
								<a href="/results-reports/junit-report/#options">JUnit</a>).
							</>
						),
					},
					{
						id: "earl",
						reader: "EARL",
						does: (
							<>
								Meldet jede Regel gegenüber ihren WCAG-Kriterien nach <code>checkOutcome</code>,
								sodass das <code>fail</code> eines Standards nie als WCAG-Fehlschlag gemeldet wird (
								<a href="/results-reports/earl-report/#several-profiles">EARL-Bericht</a>).
							</>
						),
					},
					{
						id: "html",
						reader: "Der HTML-Bericht",
						does: (
							<>
								Nennt jedes Profil in seiner Überschrift und zeigt das Urteil jedes Profils auf der
								Karte eines Befunds (<code>wai-aria-1.2: Nicht bestanden</code>) neben seinen
								WCAG-Kriterien (<a href="/results-reports/html-report/">HTML-Bericht</a>).
							</>
						),
					},
					{
						id: "baselines",
						reader: "Baselines",
						does: (
							<>
								Ordnen Befunde nach Regel, Reason-Code und Markup zu, wie bei jedem Ergebnis: Ein
								Befund ist ein Eintrag, gleich welche Urteile er hat (
								<a href="/conformance/baseline/#several-profiles">Baseline</a>).
							</>
						),
					},
					{
						id: "bindings",
						reader: "Bindings",
						does: (
							<>
								Reichen <code>engineOptions</code> durch; mit Frames ist das Ergebnis jedes Frames ein
								zusammengeführtes. Ein nicht gelaufenes Profil ist eine Scan-Lücke{" "}
								<code>profile-not-run</code>.
							</>
						),
					},
				]}
			/>

			<h2 id="incomplete-scan">Ein unvollständiger Scan</h2>
			<p>
				Mit <code>engineOptions.timeBudgetMs</code> (siehe{" "}
				<a href="/configuration/engine-options/#a-time-budget-timebudgetms">Ein Zeitbudget</a>)
				startet ein Scan keine weiteren Regeln mehr, sobald er so viele Millisekunden verbraucht hat.
				Die Regeln, die er nicht gestartet hat, stehen in <code>notRun</code>, und{" "}
				<code>engine.incomplete</code> sagt, dass der Scan abgebrochen wurde.
			</p>
			<p>
				<strong>Ein solches Ergebnis gilt nie als bestanden.</strong> Die Zusammenfassungen, die
				diese Regeln gruppieren, sind <code>cantTell</code>, und jeder Reporter sagt, dass der Scan
				abgebrochen wurde:
			</p>
			<ul>
				<li>
					der <a href="/results-reports/html-report/">HTML-Bericht</a> sagt, dass der Scan
					unvollständig ist;
				</li>
				<li>
					<a href="/results-reports/sarif-report/">SARIF</a> gibt je nicht ausgeführter Regel eine
					Fehlerbenachrichtigung aus (<code>executionSuccessful: false</code>);
				</li>
				<li>
					<a href="/results-reports/junit-report/">JUnit</a> gibt einen Fehler je Regel aus;
				</li>
				<li>
					<a href="/results-reports/earl-report/">EARL</a> gibt <code>earl:untested</code> aus;
				</li>
				<li>
					<code>matchBaseline</code> ergänzt <code>incomplete</code> (siehe{" "}
					<a href="/conformance/baseline/#incomplete-scan">Baseline</a>).
				</li>
			</ul>

			<h2 id="occurrence-cap">Ein begrenztes Ergebnis</h2>
			<p>
				Mit <code>engineOptions.output.maxOccurrencesPerRule</code> (siehe{" "}
				<a href="/configuration/engine-options/#a-cap-on-occurrences-outputmaxoccurrencesperrule">Eine Obergrenze für Vorkommen</a>)
				behält jedes Prüfergebnis höchstens so viele Vorkommen. Es behält zuerst die nicht
				bestandenen, dann die offenen mit Tendenz zu <code>fail</code>, dann die übrigen, in der
				Reihenfolge der Regel.
			</p>
			<p>
				Jedes Prüfergebnis zählt die weggelassenen in <code>occurrencesOmitted</code>,{" "}
				<code>occurrencesOmittedByOutcome</code> und <code>occurrencesOmittedLeaningFail</code>{" "}
				(siehe <a href="#check-result">Ein Prüfergebnis</a>). <code>engine.occurrenceCap</code>{" "}
				summiert sie für den Scan.
			</p>
			<p>
				<code>outcome</code>, <code>severity</code>, die Zusammenfassungen, ihre Zählungen und die
				Gates, auch die für Befunde mit Tendenz zu <code>fail</code>, zählen alle Vorkommen, die die
				Regel gefunden hat, die weggelassenen eingeschlossen. Die Reporter zeigen „+N weitere“. Gegen
				eine Baseline zählt ein nicht bestandenes Vorkommen, das die Obergrenze weggelassen hat, als
				neu (siehe <a href="/conformance/baseline/#incomplete-scan">Baseline</a>).
			</p>

			<h2 id="cross-frame-result">Frame-übergreifendes Ergebnis (<code>runa11yCoreAcrossFrames</code>)</h2>
			<p>
				<code>runa11yCoreAcrossFrames</code> (siehe{" "}
				<a href={`${core}/docs/INTEGRATION.md#cross-frame-scanning-including-cross-origin`}>
					<code>INTEGRATION.md</code>
				</a>
				) gibt statt eines einfachen Ergebnisses auf oberster Ebene eine andere, rekursive Struktur
				zurück:
			</p>
			<CodeBlock
				lines={[
					"{",
					"  topFrame: <the normal top-level result shape above>,",
					"  frames: Array<",
					"    | { url: string | null, selector: string | null, title: string | null,",
					"        topFrame: <top-level result>, frames: [...same shape, recursively] }",
					"    | { url: string | null, selector: string | null, title: string | null, error: string }",
					"  >",
					"}",
				]}
			/>
			<ul>
				<li>
					<code>topFrame</code> hat genau die Struktur des{" "}
					<a href="#top-level-result">Ergebnisses auf oberster Ebene</a>, für den Frame, in dem die
					Funktion aufgerufen wurde.
				</li>
				<li>
					<code>frames</code> hat einen Eintrag pro direktem Kind-<code>&lt;iframe&gt;</code>/
					<code>&lt;frame&gt;</code> im gescannten Bereich, offene Shadow Roots eingeschlossen, und
					den Bereich selbst, wenn er ein Frame ist. Ein Frame, den die Seite nicht zeigt, und ein
					Frame, den <code>excludeSelectors</code> ausschließt, werden mit ihrem ganzen Dokument
					weggelassen.
				</li>
				<li>
					Jeder Eintrag benennt sein Frame-Element. <code>selector</code> ist ein CSS-Selektor für
					das <code>&lt;iframe&gt;</code>/<code>&lt;frame&gt;</code> im Dokument des Eltern-Frames.{" "}
					<code>title</code> ist das <code>title</code>-Attribut des Elements oder{" "}
					<code>null</code>, sodass sich Frames, die dasselbe Dokument laden, unterscheiden lassen.{" "}
					<code>url</code> ist das Dokument, das der Frame zeigt, oder bei einem Frame, der noch
					nicht navigiert hat, sein <code>src</code>.
				</li>
				<li>
					Ein erreichbares Kind (eines, das <code>a11yCoreEnableFrameResponder()</code> aufgerufen
					hat) liefert sein eigenes vollständiges <code>{"{ url, topFrame, frames }"}</code>. Das
					schließt <em>seine eigenen</em> verschachtelten <code>frames</code> ein, rekursiv, denn ein
					tiefer verschachteltes Enkel-Frame ist nur über sein unmittelbares Eltern-Frame
					erreichbar.
				</li>
				<li>
					Ein nicht erreichbares Kind liefert stattdessen <code>{"{ url, error }"}</code> und bricht
					den Rest des Scans nicht ab. Das ist der Normalfall bei den meisten Einbettungen von
					Drittanbietern: kein kooperierender Responder, oder er hat das Zeitlimit überschritten.
				</li>
				<li>
					Das ist ein <strong>Baum, keine flache Liste</strong>, ein bewusster Unterschied zu{" "}
					<code>.frames(true)</code> im Binding <code>@surea11y/playwright</code>. Jenes{" "}
					<em>kann</em> abflachen, weil <code>page.frames()</code> in Playwright ohnehin jedes Frame
					unabhängig von der Verschachtelungstiefe liefert. Ein <code>postMessage</code>-Relay hat
					keine solche Gesamtsicht, deshalb wird die Verschachtelung stattdessen strukturell
					abgebildet.
				</li>
				<li>
					<strong>Die Reporter nehmen den Baum, wie er ist.</strong>{" "}
					<code>renderHtmlReport</code>, <code>renderSarifReport</code>,{" "}
					<code>renderJunitReport</code>, <code>buildBaselineEntries</code>,{" "}
					<code>matchBaseline</code> und <code>renderEarlReport</code> melden jeden Frame darin. Jeder
					Frame, der geantwortet hat, liefert seine eigenen Befunde, verortet in seinem eigenen
					Dokument. Jeder, der nicht geantwortet hat, erscheint als nicht gescannt, sodass eine Lücke
					in der Abdeckung nicht wie ein Bestehen aussieht.
				</li>
				<li>
					Ein Frame wird über seinen <strong>Pfad</strong> benannt: die <code>selector</code>s der
					Frame-Elemente, die von der Seite zu ihm führen, das äußerste zuerst (
					<code>#checkout → iframe:nth-of-type(2)</code>).
				</li>
				<li>
					Die Reporter werfen einen <code>TypeError</code> bei allem, was weder ein Scan-Ergebnis
					noch ein Frame-übergreifendes Ergebnis ist (ein Array, <code>null</code> oder{" "}
					<code>undefined</code> aus einem fehlgeschlagenen Scan), statt es als Scan ohne Befunde
					darzustellen.
				</li>
				<li>
					<strong>Sie nehmen auch den Frame-Scan eines Bindings.</strong>{" "}
					<code>.frames(true)</code> der Browser-Bindings gibt <code>{"{ topFrame, frames }"}</code>{" "}
					zurück, wobei jeder Frame ein einfaches Ergebnis (oder <code>{"{ url, error }"}</code>)
					statt eines verschachtelten Eintrags ist. Die Reporter, <code>getMargins</code> und{" "}
					<code>flattenCrossFrameResult</code> lesen jeden solchen Frame als gescannt, benannt mit
					dem Pfad <code>['iframe']</code>, da er keinen <code>selector</code> trägt.
				</li>
				<li>
					<code>flattenCrossFrameResult(result)</code> aus <code>@surea11y/core</code> listet die
					Frames so, wie die Reporter sie lesen:{" "}
					<code>{"[{ frame: { path, title, url }, result }]"}</code>, oder <code>error</code> statt{" "}
					<code>result</code> bei einem Frame, der nicht geantwortet hat. Die Seite kommt zuerst, und
					jeder Frame vor den Frames darin. Der <code>path</code> der Seite ist <code>[]</code>. Ein
					einfaches Scan-Ergebnis ist ein einziger Eintrag.
				</li>
			</ul>

			<h2 id="check-result">Ein Prüfergebnis (<code>checksResults[i]</code>)</h2>
			<CodeBlock
				lines={[
					"{",
					"  ruleId: string,",
					'  outcome: "pass" | "fail" | "cantTell" | "notApplicable",',
					'  outcomeNormalized: "pass" | "fail" | "cantTell" | "inapplicable",',
					'  severity: "minor" | "moderate" | "serious" | "critical",',
					'  ruleSeverity?: "minor" | "moderate" | "serious" | "critical", // the rule\'s own, when a profile gave it another',
					"  verdicts?: { [profile: string]: string },  // a scan of several profiles only: each profile's outcome",
					"  checkOutcome?: string,   // a scan of several profiles only: the rule's own outcome, which its WCAG criteria read",
					'  policyOutcome?: "pass" | "fail" | "cantTell" | "notApplicable", // what the rule found, when the policy made it cantTell',
					'  confidence: "high" | "medium" | "low",',
					'  type: "automatic" | "manual",',
					"  occurrences: Occurrence[],",
					"  title: string,",
					"  description: string,",
					"  i18n: { titleKey: string, descriptionKey: string, variantOfTitleKey?: string } | null,",
					"  meta: {",
					"    ruleId: string,",
					"    ruleInterfaceVersion: string,",
					"    ruleVersion: string,",
					"    normative: boolean,",
					"    atomic: boolean,",
					"    deprecated: boolean,",
					"    deprecation: object | null,",
					'    category: "perceivable" | "operable" | "understandable" | "robust" | null,',
					"    helpUrl: string,       // where to read how to fix it; \"\" when there is none",
					"    tags: string[],        // the rule's tags, its own and the engine's",
					"    normativeMappings: Array<{ standard: string, version: string, requirement: string, title: string,",
					"      conformanceLevel?: string, wcagSc?: string[], url?: string, understandingUrl?: string }>,",
					"    standard: string | null,",
					"    applicability: string,",
					"    expectation: string,",
					"    references: string[],",
					"    requirements: object | null,",
					"    mappings: object | null",
					"  },",
					"  engineOptions: object,   // the resolved engineOptions this rule actually ran under",
					"  schemaVersion: string,",
					"  rollupIds: string[],     // the rulesResults entries that group this rule in this run; [] if none",
					"  occurrencesOmitted?: number,  // output.maxOccurrencesPerRule only: how many occurrences were left out",
					"  occurrencesOmittedByOutcome?: { fail?: number, cantTell?: number, pass?: number, notApplicable?: number },",
					"  occurrencesOmittedLeaningFail?: number,  // of the cantTell ones left out, those that lean fail",
					"  variantOf?: string,      // a pack's variant only: the id of the rule it runs at other settings; i18n.variantOfTitleKey is that rule's titleKey",
					"  data?: object,           // page-level data a rule reports whatever its outcome; see below",
					"  margin?: {               // the closest a measurement came to its threshold while meeting it; see below",
					'    measure: string,       // "contrast-ratio" | "overflow-px" | "target-size-px" | ... (open set)',
					'    unit: "px" | "ratio",  // open set',
					'    limit: "min" | "max",',
					"    threshold: number,",
					"    value: number,",
					"    headroom: number,      // >= 0",
					"    measuredCount: number,",
					"    selector?: string,",
					"    shadowHostSelectors?: string[],  // as on an occurrence",
					"    structuralPath?: number[],",
					"    context?: object       // rule-specific; not a stable contract",
					"  },",
					"  wcagVersionScope?: {     // present only when the target WCAG version changed this outcome",
					'    target: "2.0" | "2.1" | "2.2",',
					"    removedSc: string[],",
					'    coercedFrom: "fail",',
					'    by?: "errata"         // 2.0 or 2.1: their errata count the criterion as always satisfied',
					"  },",
					"  ancestorWalkLimit?: {    // present only when a failed element is nested deeper than the engine walks up from it",
					"    limit: number,         // 10000: the ancestors read, the element included",
					"    occurrences: number,   // the fail-tier occurrences made cantTell-tier",
					'    coercedFrom?: "fail"   // no fail-tier occurrence was left, so the outcome went from fail to cantTell',
					"  },",
					"  excludedOccurrences?: {  // present only when the rule reported on elements left out with excludeSelectors",
					"    dropped: number,       // the occurrences dropped",
					'    coercedFrom?: "fail" | "cantTell" | "pass"  // the outcome changed; notApplicable when none was left',
					"  },",
					"  error?: string           // present when the rule did not complete, or the engine noted a change — see below",
					"}",
				]}
			/>
			<p>Hinweise zu seinen Feldern:</p>
			<dl>
				<dt><code>outcome</code> und <code>outcomeNormalized</code></dt>
				<dd>
					Identisch, nur dass <code>notApplicable</code> in <code>outcomeNormalized</code> zu{" "}
					<code>"inapplicable"</code> wird. Beide werden geliefert, damit Sie entweder Ihr eigenes
					Vokabular oder das interne der Engine abgleichen können.
				</dd>

				<dt>Manuelle Regeln (<code>type: "manual"</code>)</dt>
				<dd>
					<strong>Unter der Standard-Policy <code>a11y</code> melden sie <code>cantTell</code>{" "}
					statt <code>fail</code>.</strong> Würde die eigene Logik einer manuellen Regel{" "}
					<code>fail</code> ergeben, wandelt die Engine das zu <code>cantTell</code> um und hängt
					einen erklärenden Hinweis an <code>error</code> an.
				</dd>
				<dd>
					Das wird zentral durchgesetzt und muss nicht von jeder Regel selbst beachtet werden:{" "}
					<code>policy.coerceManualFailToCantTell</code>, im Policy-Vertrag <code>a11y</code>{" "}
					standardmäßig aktiv (siehe <a href={`${core}/docs/POLICY.md`}><code>POLICY.md</code></a>).
					Unter dieser Policy ist <code>fail</code> ausschließlich deterministischen Befunden mit{" "}
					<code>type: "automatic"</code> vorbehalten.
				</dd>

				<dt><code>meta.normativeMappings</code></dt>
				<dd>
					Verknüpft ein Prüfergebnis mit einem WCAG-Erfolgskriterium. Wie diese zusammengefasst
					werden, steht unter{" "}
					<a href="/conformance/wcag-mapping/">WCAG-Konformitätszuordnung</a>.
				</dd>
				<dd>
					Eine leere Liste bedeutet, dass die Regel in diesem Ergebnis keine formale Zuordnung hat.
					Ob die Regel automatisch oder manuell ist, sagt sie nicht: Das zeigt <code>type</code>.{" "}
					<code>aria-allowed-role</code> etwa ist automatisch und hat keine WCAG-Zuordnung.
				</dd>
				<dd>
					<strong>Die Liste enthält nicht nur WCAG.</strong> Fordert der Scan eine andere Norm an (
					<code>engineOptions.mappings</code> oder das Profil einer Norm), folgt auf jedes
					WCAG-Kriterium die entsprechende Anforderung dieser Norm. Bei EN 301 549 ist das die
					Klausel, die es wiedergibt, ein Eintrag pro Version, die das Kriterium enthält:{" "}
					<code>{'{ standard: "EN 301 549", version: "V3.2.1" | "V4.1.1", requirement: "9.1.1.1", title, wcagSc: ["1.1.1"] }'}</code>
					.
				</dd>
				<dd>
					Eine Regel kann außerdem die Understanding-Dokumente der WCAG zitieren (
					<code>type: "Understanding"</code>). Filtern Sie nach <code>standard</code> und nach
					fehlendem <code>type</code>, bevor Sie <code>requirement</code> als Erfolgskriterium lesen.
					Der WCAG-Eintrag einer zusammengesetzten Regel steht immer zuerst. Siehe{" "}
					<a href="/conformance/wcag-mapping/#en-301-549">EN 301 549</a>.
				</dd>

				<dt><code>rollupIds</code></dt>
				<dd>
					Die zusammengesetzten Regeln in <code>rulesResults</code>, die diese Regel in diesem Lauf
					gruppieren, einschließlich derer, die gemeldet werden, weil die Auswahl die Regel einzeln
					genannt hat. Eine leere Liste bedeutet, dass die Befunde der Regel in keiner
					Zusammenfassung erscheinen; wer nur <code>rulesResults</code> liest, sieht sie also nie.{" "}
					<code>heading-order</code> gehört zum Beispiel zu keiner WCAG-Zusammenfassung.
				</dd>

				<dt><code>wcagVersionScope</code></dt>
				<dd>
					Nur vorhanden, wenn die WCAG-Zielversion des Laufs das <code>fail</code> dieser Regel in
					ein <code>cantTell</code> verwandelt hat. Das betrifft eine auf Erfolgskriterium 4.1.1
					„Syntaxanalyse“ abgebildete Regel (<code>duplicate-id</code>): unter 2.2, das dieses
					Kriterium entfernt hat, und unter 2.0 und 2.1, deren Errata von 2023 es für HTML und XML
					als immer erfüllt werten (<code>by: "errata"</code>).
				</dd>
				<dd>
					Ein Profil, dessen Norm den Text von 4.1.1 beibehält (<code>en301549-v3.2.1</code> oder
					das Profil eines Packs mit <code>keepsParsing</code>), wird nicht umgewandelt.
				</dd>
				<dd>
					<code>removedSc</code> listet die betroffenen Kriterien, <code>target</code> ist die
					Version des Laufs, und <code>coercedFrom</code> ist das Ergebnis, das die Regel selbst
					gemeldet hat. Die Vorkommen sind die der Regel, unverändert: Nichts wurde verworfen, nur
					das Konformitätsurteil.
				</dd>
				<dd>
					Fehlt bei jedem anderen Ergebnis und wird <strong>nie</strong> über <code>error</code>{" "}
					gemeldet: Es ist nichts schiefgegangen. Siehe{" "}
					<a href="/configuration/engine-options/#filtering-by-wcag-version">Filtern nach WCAG-Version</a>.
				</dd>

				<dt><code>ancestorWalkLimit</code></dt>
				<dd>
					Ab core 1.16.0. Die Engine liest jeden Vorfahren eines Elements, durch Shadow Roots und
					Slots hindurch, um zu erkennen, ob etwas um es herum es verbirgt. Sie liest bis zu 10.000
					davon: weit tiefer, als irgendein Browser darstellt.
				</dd>
				<dd>
					Ein Fehlschlag an einem tiefer verschachtelten Element ist nicht sicher, da ein Element,
					das die Engine nicht gelesen hat, es verbergen kann. Sein Vorkommen kommt daher in die{" "}
					<code>cantTell</code>-Stufe und behält seinen Reason-Code, mit{" "}
					<code>uncertainty.code: "not-computable"</code> und eigenen Schritten der Engine, die
					fragen, ob das Element zugänglich ist.
				</dd>
				<dd>
					Das Urteil der Regel über jedes andere Element bleibt bestehen. Das Ergebnis bleibt{" "}
					<code>fail</code>, solange ein Vorkommen der <code>fail</code>-Stufe übrig ist, und wird
					sonst <code>cantTell</code> (<code>coercedFrom: "fail"</code>). Wie{" "}
					<code>wcagVersionScope</code> wird es nicht über <code>error</code> gemeldet: Die Regel
					wurde abgeschlossen.
				</dd>

				<dt><code>data</code></dt>
				<dd>
					Nur bei einer Regel vorhanden, die unabhängig von ihrem Ergebnis etwas über die ganze
					Seite meldet. Keine Core-Regel tut das. Wie <code>data.details</code> bei einem Vorkommen
					ist es kein stabiler Vertrag.
				</dd>

				<dt id="margin"><code>margin</code></dt>
				<dd>
					Nur bei einer Regel vorhanden, die im Katalog eine deklariert (
					<code>getChecksCatalog()[i].margin</code>, <code>{"{ measure, unit, limit, band? }"}</code>
					). Es nennt das Element, das dem Schwellenwert am nächsten kam und ihn dabei erfüllte. So
					lässt sich ein <code>pass</code> mit 4,52:1 bei geforderten 4,5:1 oder 0,4 px vor
					abgeschnittenem Text von einem mit reichlich Abstand unterscheiden.
				</dd>
				<dd>
					Es wird gemeldet, wenn mindestens ein Element den Schwellenwert der Regel erfüllt hat und,
					falls die Deklaration ein <code>band</code> hat, innerhalb davon lag. Das gilt auch für{" "}
					<code>fail</code>- und <code>cantTell</code>-Ergebnisse, wenn einige Elemente bestanden
					haben. Text mit 21:1 oder ein 48-px-Button ist nirgends knapp, und keine Marge sagt etwas
					anderes.
				</dd>
				<dd>
					<code>band.relative</code> ist ein Bruchteil des Schwellenwerts.{" "}
					<code>contrast-minimum</code>, <code>contrast-enhanced</code> und{" "}
					<code>link-in-text-block</code> melden mit <code>0.1</code> eine Marge nur für ein
					Verhältnis innerhalb von 10 % des geforderten: 4,5 bis 4,95 bei 4,5:1, 3 bis 3,3 bei 3:1.
				</dd>
				<dd>
					<code>band.absolute</code> ist ein Betrag in <code>unit</code>.{" "}
					<code>target-size-minimum</code> meldet mit <code>6</code> ein Ziel nur bis 30 px.{" "}
					<code>text-spacing-content-loss</code> meldet mit <code>8</code> eine Zeile nur ab 6 px
					innerhalb des Rands ihrer Box.
				</dd>
				<dd>
					Eine Marge steht neben dem Ergebnis und ist kein Befund. Sie fügt nie ein Vorkommen hinzu,
					entfernt oder ändert keines, und Baselines, SARIF, JUnit und EARL ignorieren sie.
				</dd>
				<dd>
					<code>limit</code> ist <code>min</code>, wenn der Wert den Schwellenwert erreichen muss
					(Kontrast, Größe), und <code>max</code>, wenn er darunter bleiben muss (Überlauf).{" "}
					<code>headroom</code> ist der verbleibende Abstand in <code>unit</code>:{" "}
					<code>value - threshold</code> bei <code>min</code> und <code>threshold - value</code> bei{" "}
					<code>max</code>, nie negativ.
				</dd>
				<dd>
					<code>threshold</code> ist der Schwellenwert, an dem dieses Element gemessen wurde; er kann
					sich zwischen Elementen unterscheiden (3:1 für großen Text). Pixel werden mit einer
					Nachkommastelle angegeben: CSS-Pixel und Schwellenwerte wie die Hälfte einer 15px-Schrift
					sind Bruchzahlen, und eine Anzeige rundet sie für Menschen. Ein Verhältnis wird nicht
					gerundet, da WCAG Kontrast nicht rundet.
				</dd>
				<dd>
					Bei Gleichstand gewinnt das in der Dokumentreihenfolge erste Element, sodass eine Seite
					jedes Mal denselben Wert ergibt. <code>measure</code> und <code>unit</code> sind offene
					Mengen, die in einem Minor-Release wachsen können. <code>context</code> ist
					regelspezifisch und, wie <code>data.details</code>, kein stabiler Vertrag.
				</dd>
				<dd>
					<code>getMargins(result)</code> gibt alle Werte eines Ergebnisses als{" "}
					<code>{"[{ ruleId, ...margin }]"}</code> zurück, sortiert nach <code>ruleId</code>. Bei
					einem Frame-übergreifenden Ergebnis gibt es die Werte jedes Frames zurück, die eines
					Kind-Frames mit <code>frame</code>, dem Pfad zu ihm.
				</dd>

				<dt><code>excludedOccurrences</code></dt>
				<dd>
					Elemente, die mit <code>excludeSelectors</code> ausgelassen werden (global oder die
					eigenen der Regel unter <code>rules[ruleId]</code>), überspringt jede Regel, und die Engine
					hält jede Regel daran. Ein Vorkommen auf einem solchen Element wird verworfen, wie auch
					immer die Regel es gefunden hat: ob es das Element nennt, einen Textknoten darin oder nur
					seinen Selektor. Ebenso eines auf einem Element im Dokument eines Frames in einem
					ausgelassenen Bereich.
				</dd>
				<dd>
					Die Regeln von core melden nie eines. Die Regel eines Packs oder eine eigene Regel, die
					das Dokument selbst durchläuft und <code>helpers.isExcluded</code> vergisst, schon.{" "}
					<code>dropped</code> zählt sie, und dasselbe steht in <code>error</code>, damit die Person,
					die die Regel geschrieben hat, davon erfährt.
				</dd>
				<dd>
					Ein Ergebnis, dem kein Vorkommen bleibt, hat außerhalb dieser Bereiche nichts gefunden. Es
					wird <code>notApplicable</code>, da die Engine nicht sagen kann, ob der Rest der Seite
					bestanden hat oder die Regel dort nichts zu beurteilen hatte.
				</dd>
				<dd>
					Ein Ergebnis, dem Vorkommen bleiben, nimmt das Ergebnis an, das sie ergeben. Ein{" "}
					<code>fail</code>, dessen Vorkommen der <code>fail</code>-Stufe alle verworfen wurden, wird{" "}
					<code>cantTell</code>, solange eines der <code>cantTell</code>-Stufe bleibt, und{" "}
					<code>pass</code>, wenn nur solche der <code>pass</code>-Stufe bleiben. Ein{" "}
					<code>cantTell</code>, dem nur bestandene bleiben, wird <code>pass</code>.
				</dd>
				<dd>
					<code>coercedFrom</code> sagt, was die Regel ergab, wann immer sich das Ergebnis änderte.
					Fehlt, wenn nichts verworfen wurde, wie bei jedem Scan ohne Ausschlüsse.
				</dd>

				<dt><code>error</code></dt>
				<dd>
					Vorhanden, wenn die Regel nicht abgeschlossen wurde oder wenn die Engine einen Teil dessen,
					was die Regel zurückgegeben hat, geändert oder ignoriert hat.
				</dd>
				<dd>
					Eine Regel, die eine Exception geworfen oder etwas zurückgegeben hat, das kein Ergebnis
					ist, erscheint immer als <code>outcome: "cantTell"</code> mit{" "}
					<code>occurrences: []</code> und der Exception-Meldung in <code>error</code>. An{" "}
					<code>cantTell</code> ohne Vorkommen und mit einem <code>error</code> erkennen Sie also
					eine Regel, die nicht abgeschlossen wurde. Die Engine lässt nie zu, dass eine einzelne
					defekte Regel den ganzen Scan zum Absturz bringt.
				</dd>
				<dd>
					Sonst enthält <code>error</code> die Hinweise der Engine, mit <code>|</code> verbunden nach
					einem <code>error</code>, den die Regel selbst zurückgegeben hat. Diese Ergebnisse behalten
					ihre übrigen Vorkommen: Die Regel wurde abgeschlossen.
				</dd>
				<dd>
					Die Engine vermerkt:
					<ul>
						<li>die oben beschriebene Umwandlung manueller <code>fail</code>-Ergebnisse;</li>
						<li>ein <code>outcome</code> oder eine <code>severity</code> außerhalb ihrer Menge;</li>
						<li>einen <code>type</code>, der von dem in ihrem meta abweicht;</li>
						<li>Vorkommen, die keine Objekte sind (weggelassen);</li>
						<li>
							ein <code>policyOutcome</code> oder eine <code>ruleSeverity</code>, die die Regel
							zurückgegeben hat (nicht übernommen: Die Engine setzt beide);
						</li>
						<li>einen <code>uncertainty.code</code> außerhalb der geschlossenen Menge;</li>
						<li>ein <code>occurrenceOutcome</code>, das keine Stufe ist;</li>
						<li>
							Vorkommen auf ausgelassenen Elementen (verworfen; siehe{" "}
							<code>excludedOccurrences</code>).
						</li>
					</ul>
				</dd>
				<dd>
					Ein Ergebnis von core vor 1.16.0 vermerkte hier auch ein <code>fail</code>, vor dem der
					Durchlauf über die Vorfahren nach 200 Schritten abbrach; siehe{" "}
					<code>ancestorWalkLimit</code>.
				</dd>

				<dt><code>occurrencesOmitted</code>, <code>occurrencesOmittedByOutcome</code></dt>
				<dd>
					Nur vorhanden, wenn <code>engineOptions.output.maxOccurrencesPerRule</code> weniger
					Vorkommen behalten hat, als die Regel gefunden hat (siehe{" "}
					<a href="#occurrence-cap">Ein begrenztes Ergebnis</a>). Wie viele weggelassen wurden und
					wie viele davon zu jeder Stufe gehören: <code>fail</code>, <code>cantTell</code>,{" "}
					<code>pass</code>, <code>notApplicable</code>, jede nur, wenn es welche gibt.
				</dd>

				<dt><code>occurrencesOmittedLeaningFail</code></dt>
				<dd>
					Nur wenn es welche gibt: die weggelassenen offenen Vorkommen, deren <code>lean</code> zu{" "}
					<code>fail</code> weist. Die Gates für Tendenzen zählen sie (<code>leanFailAs</code>,{" "}
					<code>leanFail</code> von <code>matchBaseline</code>). <code>leaningFailures</code> listet
					nur die behaltenen.
				</dd>

				<dt><code>policyOutcome</code></dt>
				<dd>
					Vorhanden, wenn <code>allowedOutcomes</code> der Policy das Ergebnis, das die Regel
					gefunden hat, nicht zulässt. Das Ergebnis ist dann <code>cantTell</code>, mit dem eigenen
					Ergebnis der Regel hier und ohne <code>error</code>, sodass die Reporter es nicht als
					Regel lesen, die nicht abgeschlossen wurde.
				</dd>

				<dt><code>engineOptions</code></dt>
				<dd>
					Das <em>aufgelöste</em> Optionsobjekt, nach Anwendung der Standardwerte für Locale und
					Kontrast, nicht wörtlich das, was Sie übergeben haben. Damit prüfen Sie, was eine
					bestimmte Regel tatsächlich gesehen hat, insbesondere die aufgelöste <code>locale</code>{" "}
					und <code>contrast.mode</code>/<code>contrast.rootCanvasFallback</code>.
				</dd>
				<dd>
					<code>contrast.rootCanvasFallback</code> ist Weiß, wenn der Aufruf keine Farbe angegeben
					hat. <code>contrast.rootCanvasFallbackSet</code> sagt, welcher Fall vorliegt:{" "}
					<code>true</code> für eine angegebene Farbe, <code>false</code> für den Standardwert.
				</dd>
				<dd>
					Es lässt <code>messages</code> weg, die Wörterbücher, mit denen der Lauf übersetzt hat
					(eine separate Locale-Datei im Browser-Bundle oder Ihre eigenen Strings). Sie sind Daten,
					keine Einstellung, und eine Kopie in jedem Ergebnis würde einen Scan zig Megabyte groß
					machen. <code>engine.locale</code> gibt an, welches Wörterbuch verwendet wurde.
				</dd>
				<dd>
					Drei weitere Optionen werden so wiedergegeben, wie die Regeln sie gesehen haben, damit das
					Ergebnis einfache Daten bleibt, die <code>JSON.stringify</code> und{" "}
					<code>structuredClone</code> (<code>postMessage</code>) transportieren können:
					<ul>
						<li><code>probes</code> als die gekappte Kopie, die die Regeln lesen;</li>
						<li>
							<code>customRules</code> als <code>{"[{ id }]"}</code>: ein Eintrag je eigener Regel
							mit ID, ohne ihre Funktionen;
						</li>
						<li>
							<code>styleSheetTexts</code> als <code>{"[{ href }]"}</code>: ein Eintrag je
							übergebenem Stylesheet, ohne seinen Text, da das CSS einer Seite in jedem Ergebnis mit
							der Zahl der Regeln multipliziert würde.
						</li>
					</ul>
				</dd>
			</dl>

			<h2 id="occurrence">Ein Vorkommen (<code>occurrences[i]</code>)</h2>
			<p>
				Ein <code>fail</code> hat immer mindestens ein Vorkommen. Das <code>fail</code> einer eigenen
				Regel, das kein Element nennt, erhält eines am Dokumentelement (<code>selector: "html"</code>,
				Reason-Code <code>FAIL_WITHOUT_OCCURRENCE</code>).
			</p>
			<p>
				Sonst sind Vorkommen normalerweise nur vorhanden, wenn <code>outcome</code>{" "}
				<code>fail</code> oder <code>cantTell</code> ist. Ein <code>pass</code>-Ergebnis hat{" "}
				<code>occurrences: []</code>, da diese Engine nicht die Elemente aufzählt, die bestanden
				haben, sondern nur die markierten.
			</p>
			<p>
				Die Kontrastregeln sind die Ausnahme: Ihr <code>pass</code> trägt ein Vorkommen, das den Scan
				beschreibt (wie viel Text in Frage kam und berechenbar war), mit leerem{" "}
				<code>selector</code>. So lässt sich ein <code>pass</code> ohne jeden Text von einem über
				eine Seite voller Text unterscheiden.
			</p>
			<p>
				Ein <code>notApplicable</code> von core nennt kein Vorkommen. Wenn die Kontrastregeln{" "}
				<code>notApplicable</code> sind, weil kein Text einen berechenbaren Hintergrund hatte, geben
				sie in <code>data.details</code> des Ergebnisses selbst an, wie viel Text sie betrachtet
				haben (<code>eligibleTextCount</code>, <code>computableTextCount</code>).{" "}
				<code>contrast-computable</code> meldet jeden Text, den sie nicht messen konnte, als{" "}
				<code>cantTell</code>.
			</p>
			<p>
				Den Unterschied zwischen „geprüft, nichts zu melden“ und „konnte nicht prüfen“ meldet diese
				Engine, statt ihn zu verbergen. Eine Regel eines Packs oder eine eigene Regel, die nichts zu
				beurteilen hatte, kann weiterhin ein einzelnes Vorkommen mit der Begründung anhängen. Ein
				solches Vorkommen beschreibt den Scan, kein Element, deshalb ist sein <code>selector</code>{" "}
				leer.
			</p>
			<p>
				<strong>Lesen Sie <code>occurrences.length</code> nicht als Anzahl der Verstöße, ohne vorher{" "}
				<code>outcome</code> zu prüfen.</strong>
			</p>
			<CodeBlock
				lines={[
					"{",
					"  selector: string,",
					"  html: string,",
					"  structuralPath: number[] | null,",
					"  shadowHostSelectors?: string[],",
					"  summary: string,",
					"  hint: string,",
					"  i18n: { summaryKey: string, hintKey: string, params: object } | null,",
					'  occurrenceOutcome?: "fail" | "cantTell" | "pass",   // present when the rule graded its findings into tiers; "pass" marks one that passes',
					"  verdicts?: { [profile: string]: string },  // a scan of several profiles only",
					"  uncertainty?: {          // present only on a cantTell-tier occurrence",
					'    code: "not-computable" | "runtime-dependent" | "spec-only"',
					'        | "equivalence-unknown" | "judgement-required" | "out-of-scope",',
					"    needed?: string,       // what would settle the question",
					"    evidence?: object      // what the rule did establish, rule-specific",
					"  },",
					"  lean?: {                 // present only on a cantTell-tier occurrence, and only with evidence",
					'    toward: "pass" | "fail",',
					"    why: string,           // localized: what in the page points that way",
					"    signals: { signal: string, value: string | number | boolean | null }[],",
					"    caution?: string,      // localized: what could make it wrong",
					"    measured?: { agreed: number, cases: number, corpus?: string, coreVersion?: string },",
					"    i18n?: { whyKey?: string, cautionKey?: string, params?: object }",
					"  },",
					"  howToCheck?: {           // present only on a cantTell-tier occurrence, when the rule says",
					"    steps: string[],       // localized: what a person does, in order",
					"    passWhen: string,      // localized: what they see if it passes",
					"    failWhen: string       // localized: what they see if it fails",
					"  },",
					'  severity?: "minor" | "moderate" | "serious" | "critical",  // a fail- or cantTell-tier finding of a rule that grades them',
					'  ruleSeverity?: "minor" | "moderate" | "serious" | "critical",  // its rule\'s, when the applied profile gave another',
					"  severityBasis?: {        // with severity: which of the rule's severities the finding meets",
					"    key: string,",
					"    why: string,           // localized: why it has that severity",
					"    i18n?: { whyKey: string }",
					"  },",
					"  data?: {               // absent on manual-review's page-level finding",
					"    visibilityFilter?: { eligible?: boolean, targetSet: string, accEligible: boolean | null, reasons: string[] },",
					"    details?: object   // rule-specific, non-normative — see below",
					"  }",
					"}",
				]}
			/>
			<dl>
				<dt><code>selector</code></dt>
				<dd>
					Ein nach bestem Bemühen erzeugter CSS-Selektor, der wieder auf das markierte Element
					auflösen soll (siehe <code>helpers.buildSelector</code> in <code>RULE_AUTHORING.md</code>
					). Eine id, eine Test-ID, <code>name</code> oder <code>aria-label</code> dient nur dann als
					Anker, wenn kein anderes Element im Dokument denselben Wert hat, verborgene,
					ausgeschlossene und außerhalb des Bereichs liegende Elemente eingeschlossen, da{" "}
					<code>querySelector</code> ihn gegen das ganze Dokument auflöst. Sonst ist der Selektor ein
					Pfad.
				</dd>
				<dd>
					Ein Wert, der länger als 256 Zeichen ist, dient ebenfalls nicht als Anker, sodass ein
					Selektor kurz bleibt, was immer die Seite in ein Attribut schreibt. Ein Steuerzeichen in
					einem Wert wird so maskiert, wie CSS es liest (<code>\a </code> für einen Zeilenumbruch).
				</dd>
				<dd>
					Er ist nicht in jeder DOM-Struktur garantiert eindeutig. Ein Element in einer Shadow Root
					wird innerhalb seines eigenen Baums benannt (<code>shadowHostSelectors</code> führt dorthin), und
					der Pfad eines sehr tief liegenden Elements wird von oben her gekürzt. Auf 255 Test- und
					echten Seiten benannten 15 von 39.857 Selektoren nicht genau ihr Element, alle von diesen
					Arten.
				</dd>
				<dd>
					Bei einem Element in einem Shadow Tree löst <code>selector</code> innerhalb seiner Shadow
					Root auf, und <code>shadowHostSelectors</code> gibt an, wie man dorthin gelangt.
				</dd>
				<dd>
					Eine Ausnahme ist eine Regel, deren Befund ein <em>fehlendes</em> Element ist.{" "}
					<code>page-title-present</code> meldet ein fehlendes <code>&lt;title&gt;</code> mit dem
					Selektor von <code>&lt;head&gt;</code>, wo es hingehört (<code>&lt;html&gt;</code> ohne{" "}
					<code>&lt;head&gt;</code>), und dem <code>html</code>{" "}
					<code>&lt;title&gt;(missing)&lt;/title&gt;</code>, das nicht auf der Seite steht.
				</dd>
				<dd>
					Dieses <code>html</code> ist eine Konstante, der daraus gebildete Fingerprint bleibt also
					stabil. Aber{" "}
					<strong>behandeln Sie es nicht als echtes Markup, ohne zu prüfen, dass die Regel etwas
					Existierendes gemeldet hat</strong>.
				</dd>

				<dt><code>shadowHostSelectors</code></dt>
				<dd>
					Nur bei einem Element in einem Shadow Tree vorhanden: die Selektoren der Shadow Hosts, die
					zu ihm führen, vom äußersten an, jeder in dem Baum aufgelöst, der ihn enthält. So findet{" "}
					<code>document.querySelector(s[0]).shadowRoot.querySelector(s[1])…shadowRoot.querySelector(selector)</code>{" "}
					das Element.
				</dd>
				<dd>
					Zwei Komponenten mit gleichem Inhalt ergeben denselben <code>selector</code> und
					unterscheiden sich hier. Wie <code>selector</code> gehört es nicht zur Identität eines
					Befunds.
				</dd>
				<dd>
					Der <a href="/results-reports/html-report/">HTML-Bericht</a>,{" "}
					<a href="/results-reports/sarif-report/">SARIF</a> (<code>logicalLocations</code>),{" "}
					<a href="/results-reports/junit-report/">JUnit</a> und Baseline-Einträge zeigen beides als
					eine Fundstelle: die Hosts und dann den Selektor, verbunden mit <code>{" >>> "}</code> (
					<code>{"#card >>> img"}</code>).
				</dd>

				<dt><code>html</code></dt>
				<dd>
					Ein Outer-HTML-Ausschnitt des markierten Elements, nach 2.000 Zeichen abgeschnitten.
					Nützlich, um das Element zu zeigen, und bei einem Element in einem Shadow Tree zusammen mit{" "}
					<code>shadowHostSelectors</code> zu lesen.
				</dd>
				<dd>
					Bei <code>&lt;html&gt;</code>, <code>&lt;head&gt;</code> und <code>&lt;body&gt;</code>,
					die die ganze Seite enthalten, ist es nur das Start-Tag (
					<code>&lt;html class="x"&gt;</code>), sodass ein Befund auf Seitenebene seine Identität
					behält, wenn sich anderer Inhalt ändert.
				</dd>

				<dt><code>structuralPath</code></dt>
				<dd>
					Der Pfad aus Geschwister-Indizes von <code>documentElement</code> hinunter zum markierten
					Element (z. B. <code>[1, 0, 2]</code>). <code>[]</code>, wenn das Element selbst{" "}
					<code>documentElement</code> <em>ist</em>. <code>null</code>, wenn er sich nicht bestimmen
					ließ, was für jedes Element in einem Shadow Tree gilt: Verwenden Sie dort{" "}
					<code>shadowHostSelectors</code> und <code>selector</code>.
				</dd>
				<dd>
					Ein robusterer Mechanismus zur Identifizierung von Elementen als <code>selector</code>{" "}
					allein. Er übersteht DOM-Änderungen, an denen ein Selektor-String scheitern würde (etwa
					eine umbenannte ID oder Klasse), um{" "}
					<strong>den Preis, dass er sich nicht als echter CSS-Selektor verwenden lässt</strong>.
				</dd>

				<dt><code>summary</code></dt>
				<dd>
					Für Menschen lesbar, bereits lokalisiert („
					<span lang="en">This button has no accessible name.</span>“). Text der Seite, den sie
					zitiert (eine ID, eine Rolle, eine Beschriftung), wird nach 120 Zeichen abgeschnitten, und
					eine zitierte Liste endet nach fünf Einträgen mit <code>…</code>.
				</dd>
				<dd>
					Eine Dezimalzahl darin steht mit dem Dezimaltrennzeichen der Sprache der Meldung, nicht
					ihrer Region: „2,85:1“ auf Französisch, Deutsch und Spanisch, „2.85:1“ auf Englisch und
					Japanisch. Ab core 1.18.0.
				</dd>

				<dt><code>hint</code></dt>
				<dd>Für Menschen lesbare Hinweise zur Behebung, bereits lokalisiert.</dd>

				<dt><code>i18n</code></dt>
				<dd>
					Die rohen Übersetzungs-Keys hinter <code>summary</code>/<code>hint</code>, falls Sie sie
					selbst in einer anderen Locale neu rendern möchten, ohne den Scan zu wiederholen.{" "}
					<code>null</code>, wenn das Vorkommen keine Key-basierte i18n verwendet hat.
				</dd>
				<dd>
					<code>params</code> behält jeden Wert unformatiert, eine Dezimalzahl mit Punkt (
					<code>ratio: "2.85"</code>, ein String). <code>data.details</code> und{" "}
					<code>metrics</code> behalten Zahlen: Nur der Text der Meldung folgt der Sprache.
				</dd>

				<dt><code>data.visibilityFilter</code></dt>
				<dd>
					Bei den meisten Vorkommen vorhanden: warum die Engine dieses Element nach dem
					Eignungsmodell der jeweiligen Regel als geeignet (oder nicht) eingestuft hat.
				</dd>
				<dd>
					<code>eligible</code> ist dieses Ergebnis. Es fehlt bei den Befunden auf Seitenebene von{" "}
					<code>bypass-blocks-present</code>, <code>html-lang-attr-present</code> und{" "}
					<code>page-title-present</code>.
				</dd>
				<dd>
					<code>targetSet</code> gibt an, welches Modell es erzeugt hat: <code>'dom'</code> ist
					reine DOM/CSS-Sichtbarkeit, bei den meisten Regeln; <code>'acc'</code> ist die Eignung laut
					Accessibility Tree. <code>accEligible</code> spiegelt <code>eligible</code> nur, wenn{" "}
					<code>targetSet</code> <code>'acc'</code> ist, sonst <code>null</code>.{" "}
					<code>reasons</code> ist bei <code>eligible: false</code> eine Liste maschinenlesbarer
					Ausschlusscodes.
				</dd>

				<dt><code>data.details</code></dt>
				<dd>
					Regelspezifische strukturierte Daten (berechnete Metriken, aufgelöste Referenzen). Sie
					sind <strong>nicht normativ</strong>: nützlich für eine reichhaltigere UI oder zum
					Debuggen, ändern aber nie, was <code>outcome</code>/<code>severity</code> bedeuten. Die
					Struktur variiert je nach Regel; behandeln Sie sie als zusätzlichen Kontext ohne Gewähr,
					nicht als stabilen Vertrag.
				</dd>
				<dd>
					Die einzige Ausnahme ist <code>data.details.reasonCode</code>, das{" "}
					<strong>sehr wohl</strong> stabil ist. Es gibt an, <em>welcher</em> der Befunde einer Regel
					das ist, und bildet zusammen mit <code>ruleId</code> und <code>html</code> den
					Fingerprint, an dem Baselines und SARIF festgemacht sind. Eine Regel kann in einem
					Minor-Release einen neuen Reason-Code erhalten oder einen nach Ursache aufteilen; siehe{" "}
					<a href={`${core}/docs/API_STABILITY.md#finding-identity`}>
						<code>API_STABILITY.md</code>
					</a>
					.
				</dd>
				<dd>
					Einige weitere Felder sind ebenfalls stabil; siehe{" "}
					<a href="#stable-detail-fields">Stabile Detailfelder</a>. Die Seite jeder Regel listet unter
					„Was ein Befund meldet“ die Felder auf, die ihre Befunde mitführen.
				</dd>

				<dt><code>occurrenceOutcome</code></dt>
				<dd>
					Zu welcher Stufe dieses Vorkommen gehört, bei einer Regel, die ihre Befunde in eine sichere{" "}
					<code>fail</code>-Stufe und eine prüfbedürftige <code>cantTell</code>-Stufe eingeteilt
					hat. Eine Regel, die nur eine Stufe meldet, lässt das Feld weg; dann ist das{" "}
					<code>outcome</code> des Ergebnisses selbst die Stufe des Vorkommens.
				</dd>
				<dd>
					<code>occurrenceOutcome(check, occurrence)</code> aus <code>@surea11y/core</code> liefert
					die Stufe so, wie jeder Reporter sie liest, in beiden Fällen. Es liefert{" "}
					<code>'pass'</code> für ein Vorkommen einer bestandenen Prüfung und für ein als{" "}
					<code>'pass'</code> markiertes Vorkommen in einer nicht bestandenen oder offenen Prüfung.
					SARIF, JUnit, der HTML-Bericht und Baselines zählen ein solches Vorkommen nicht als
					Fehler.
				</dd>
				<dd>
					Ein vollständiges <code>switch</code> darüber braucht einen Fall <code>'pass'</code>. Vor
					core 1.16.0 lieferte es <code>null</code> für ein Vorkommen einer bestandenen Prüfung, und
					vor 1.18.0 das Ergebnis der Prüfung für ein als <code>'pass'</code> markiertes Vorkommen.
				</dd>
				<dd>
					Das Ergebnis stimmt immer mit den Stufen überein, sodass SARIF, JUnit, EARL und Baselines
					eine einzige Antwort geben. Jedes Vorkommen der <code>fail</code>-Stufe macht es zu{" "}
					<code>fail</code>, und ein <code>fail</code>, dessen Vorkommen alle zur{" "}
					<code>cantTell</code>-Stufe gehören, ist <code>cantTell</code>. Unter der Standard-Policy
					ist eine manuelle Regel nie <code>fail</code>.
				</dd>
				<dd>
					Die Engine gleicht eine eigene Regel oder eine Regel eines Packs an, die sie
					widersprüchlich zurückgibt, und liest die Stufe, die sie angibt, ohne Rücksicht auf Groß-
					und Kleinschreibung (<code>'FAIL'</code> ist <code>fail</code>). Jeder andere Wert (
					<code>'bogus'</code>) wird verworfen, sodass das Vorkommen das Ergebnis der Regel
					übernimmt, und der <code>error</code> des Ergebnisses vermerkt das.
				</dd>
				<dd>
					Ein Ergebnis, das gespeichert wurde, bevor die Engine das tat, lesen die Reporter nach
					derselben Regel, unter der Policy, die seine <code>engineOptions</code> festhalten, und
					fassen seine WCAG-Zusammenfassungen aus dem Gelesenen neu zusammen.
				</dd>

				<dt><code>uncertainty</code></dt>
				<dd>
					Warum sich dieser Befund nicht entscheiden ließ. Siehe{" "}
					<a href="#uncertainty-codes">Unsicherheitscodes</a> unten.
				</dd>

				<dt><code>lean</code></dt>
				<dd>
					In welche Richtung dieser offene Befund weist, wenn die Seite Anhaltspunkte dafür liefert.
					Siehe <a href="#leans">Tendenzen</a> unten.
				</dd>

				<dt><code>howToCheck</code></dt>
				<dd>
					Wie eine Person diesen offenen Befund beantwortet. Siehe{" "}
					<a href="#how-to-check">So prüfen Sie es</a> unten.
				</dd>

				<dt><code>severity</code>, <code>severityBasis</code>, <code>ruleSeverity</code></dt>
				<dd>
					Der eigene Schweregrad des Befunds, bei einem Befund, der <code>fail</code> ergibt oder
					offen bleibt, einer Regel, die ihre Befunde einstuft, und welche Stufe seiner Regel er
					erfüllt, mit Grund. Sonst fehlt er: Der <code>severity</code> des Ergebnisses ist dann der
					des Befunds. Siehe{" "}
					<a href="#severity-and-confidence-values">Werte für Schweregrad und Konfidenz</a> unten.
				</dd>
			</dl>

			<h3 id="stable-detail-fields">Stabile Detailfelder</h3>
			<p>
				Neben <code>reasonCode</code> sind diese Felder von <code>data.details</code> stabil, damit
				ein Bericht oder ein Pack erkennen kann, welche Art von Text, Liste, Widget, Link oder
				Meldung betroffen ist:
			</p>
			<ul>
				<li>
					die Größen- und Verhältnisfelder eines Kontrastfehlers: <code>metrics.ratio</code>,{" "}
					<code>metrics.threshold</code> und in <code>typography</code> <code>fontSizePx</code>,{" "}
					<code>fontSizePt</code>, <code>fontWeight</code>, <code>isBold</code> und{" "}
					<code>isLargeText</code>;
				</li>
				<li>
					<code>element</code> in Befunden von <code>list-children-valid</code>,{" "}
					<code>parentElement</code> in Befunden von <code>listitem-parent-valid</code> und{" "}
					<code>role</code> in Befunden von <code>aria-role-name-present</code>;
				</li>
				<li>
					dieselben <code>typography</code>-Felder bei einem Befund von{" "}
					<code>contrast-computable</code>, dem Text, dessen Kontrast sich nicht berechnen ließ, mit{" "}
					<code>isLargeText</code> nach der Definition von core: 24px, oder 14pt und fett (ab core
					1.16.0);
				</li>
				<li>
					<code>linkKind</code> in Befunden von <code>link-name-quality</code> und{" "}
					<code>identical-links-same-purpose</code>, woraus der Link besteht: <code>text</code>,{" "}
					<code>image</code>, <code>composite</code> oder <code>svg</code> (ab core 1.16.0);
				</li>
				<li>
					<code>messageKind</code> in Befunden von <code>live-region-announcements</code>, die Art
					von Meldung, die die Region nach eigener Angabe trägt: <code>status</code>,{" "}
					<code>alert</code>, <code>log</code>, <code>progress</code> oder <code>unknown</code>. Es
					wird aus ihrer Rolle und ihren Live-Region-Attributen gelesen, nie aus ihrem Text (ab core
					1.16.0);
				</li>
				<li>
					<code>data.details.evidenceState</code> (ab core 1.15.0), bei einem Befund, der sich nur in
					einem Zustand zeigt, in den die Regel die Seite versetzt und aus dem sie sie wieder
					herausgeholt hat, bevor der Browser zeichnete. Es nennt diesen Zustand:{" "}
					<code>text-spacing</code>, bei den Befunden von <code>text-spacing-content-loss</code> zu
					abgeschnittenem, überlappendem oder am Scrollen gehindertem Text.
				</li>
			</ul>
			<p>
				<code>linkKind</code> und <code>messageKind</code> können in einem Minor-Release neue Werte
				erhalten. Mit <code>evidenceState</code> kann ein Tool die Seite über{" "}
				<code>evidenceState()</code> wieder in diesen Zustand versetzen, um den Befund abzubilden, wie
				es <code>.screenshots()</code> der Bindings tut.
			</p>

			<h3 id="uncertainty-codes">Unsicherheitscodes</h3>
			<p>
				Ein <code>cantTell</code> besagt, dass die Engine nicht entschieden hat.{" "}
				<code>uncertainty</code> sagt <strong>warum</strong>, aus einem geschlossenen Vokabular,
				sodass ein Konsument nach dem Grund verzweigen kann, statt einen Zusammenfassungs-String zu
				parsen.
			</p>
			<p>
				Es ist nur bei einem Vorkommen der <code>cantTell</code>-Stufe vorhanden: Ein Vorkommen der{" "}
				<code>fail</code>-Stufe würde behaupten, dass die Regel zugleich entschieden und nicht
				entschieden hat, daher entfernt die Engine es dort. Eine Unsicherheit, deren{" "}
				<code>code</code> keiner der Codes unten ist, wird ebenfalls weggelassen, und der{" "}
				<code>error</code> der Regel nennt den Code.
			</p>
			<DataTable
				label="Unsicherheitscodes"
				rowKey="id"
				columns={[
					{ key: "code", label: "code", width: "20%" },
					{ key: "meaning", label: "Bedeutung", wrap: true, width: "40%" },
					{ key: "shape", label: "Typischer Fall", wrap: true },
				]}
				rows={uncertaintyRows}
			/>
			<p>
				<code>needed</code> nennt in einem Satz, was die Frage klären würde: das, was eine prüfende
				Person nachsehen muss. <code>evidence</code> enthält, was die Regel <em>tatsächlich</em>{" "}
				festgestellt hat, damit die Prüfung auf der Arbeit der Engine aufbaut, statt sie zu
				wiederholen. Die Struktur ist regelspezifisch und, wie <code>data.details</code>, kein
				stabiler Vertrag.
			</p>
			<p>
				Der <code>code</code> ist stabil. Neue Codes können in einem Minor-Release hinzukommen, aber
				ein bestehender ändert seine Bedeutung nicht. Verzweigen Sie nach den Codes, die Sie kennen,
				und{" "}
				<strong>behandeln Sie einen unbekannten als „muss geprüft werden“, nicht als
				Fehler</strong>.
			</p>
			<p>
				Jede automatische Regel, die <code>cantTell</code> melden kann, liefert dieses Feld, und ein
				Test stellt das sicher, damit keine neue Regel ohne es hinzukommt. Den Code{" "}
				<code>out-of-scope</code> hängt die Engine an, nicht eine Regel, und zwar an genau die
				Vorkommen, die auf Ergebnisebene ein <code>wcagVersionScope</code> erzeugen.
			</p>
			<p>
				Manuelle Regeln liefern es nicht: <code>judgement-required</code> ist genau das, was{" "}
				<code>type: "manual"</code> bereits bedeutet. Eine Wiederholung pro Vorkommen würde also
				nichts sagen, was das Ergebnis nicht schon sagt.
			</p>

			<h3 id="leans">Tendenzen</h3>
			<p>
				Ein <code>cantTell</code> kann trotzdem in eine Richtung weisen. <code>lean</code> gibt an,
				in welche, wenn die Seite Anhaltspunkte dafür liefert.{" "}
				<strong>Das Ergebnis bleibt <code>cantTell</code></strong>: Eine Tendenz ist ein Hinweis,
				kein Urteil, und nichts, was Ergebnisse oder Stufen liest, ändert sich durch sie.
			</p>
			<dl>
				<dt><code>toward</code></dt>
				<dd>Die Antwort, die die Anhaltspunkte wahrscheinlich machen.</dd>

				<dt><code>why</code></dt>
				<dd>Worin die Anhaltspunkte bestehen.</dd>

				<dt><code>signals</code></dt>
				<dd>
					Die Fakten, die die Regel gelesen hat, jeweils ein Name in Kebab-Case und ein einfacher
					Wert, damit ein Tool sie anzeigen oder gewichten kann.
				</dd>

				<dt><code>caution</code></dt>
				<dd>
					Was die Tendenz falsch machen könnte, wenn das nicht schon aus{" "}
					<code>uncertainty.needed</code> hervorgeht.
				</dd>

				<dt><code>measured</code></dt>
				<dd>
					Erscheint, sobald eine Tendenz an mindestens fünf Fällen mit bekannter Antwort gezählt
					wurde: wie oft sie richtig lag (<code>agreed</code>), von wie vielen (<code>cases</code>),
					aus welchem Korpus die Fälle stammen (<code>corpus</code>, mit dem Datum, an dem er
					gelesen wurde) und welche core-Version sie gezählt hat (<code>coreVersion</code>).
				</dd>

				<dt><code>i18n</code></dt>
				<dd>
					Die Schlüssel und Parameter von <code>why</code> und <code>caution</code>, wie das{" "}
					<code>i18n</code> eines Vorkommens für <code>summary</code> und <code>hint</code>.{" "}
					<code>why</code> und <code>caution</code> selbst stehen in der Locale des Scans.
				</dd>
			</dl>
			<p>
				<a href={`${core}/docs/LEANS.md`}><code>LEANS.md</code></a> ist der Leitfaden für alle, die
				Berichte lesen oder Tools bauen: welche Befunde eine Tendenz haben und warum, wie eine
				Tendenz gemessen wird und wie weit man ihr trauen kann.
			</p>
			<p>
				<code>lean</code> ist nur vorhanden, wo die Regel Anhaltspunkte hat.{" "}
				<strong>Auch das Fehlen ist eine Information</strong>: Diesen Befund kann nur eine Person
				beurteilen. Wie <code>uncertainty</code> ist es nur bei einem Vorkommen der{" "}
				<code>cantTell</code>-Stufe vorhanden. Die Engine entfernt es bei einem entschiedenen
				Vorkommen. Ein fehlerhaftes (ein <code>toward</code> außer <code>pass</code> oder{" "}
				<code>fail</code>, oder kein <code>why</code>) entfernt sie, ohne den Befund anzutasten.
			</p>
			<p>
				Die Zahlen in <code>measured</code> gelten je Regel, Reason-Code und Richtung, anhand der
				Testfälle der W3C ACT Rules. Die Engine führt sie mit, sodass ein Ergebnis aus jedem
				Einstiegspunkt sie hat. Eine nie oder an weniger Fällen gezählte Tendenz hat keine; eine
				Konfidenzzahl gibt es nicht. Bisher hat noch keine eine: Die erste Zählung, in jsdom, sah 9
				Tendenzen, keine an fünf Fällen.
			</p>
			<p>
				Die Engine selbst gibt einem Befund eine Tendenz. Eine Regel, die nur auf ein Kriterium
				abgebildet ist, das die WCAG-Zielversion entfernt hat oder das die Errata von 2023 als
				erfüllt werten, tendiert zu <code>pass</code>, neben ihrer Unsicherheit{" "}
				<code>out-of-scope</code>.
			</p>
			<p>
				<code>reviewGroupOf(check, occurrence)</code> aus <code>@surea11y/core</code> gibt an, wohin
				ein Vorkommen in einer Prüfung gehört: <code>'fail'</code>, <code>'leanFail'</code>,{" "}
				<code>'leanPass'</code> oder <code>'open'</code> (nur eine Person kann es beurteilen). Das
				sind die Gruppen des <a href="/results-reports/html-report/">HTML-Berichts</a>.{" "}
				<code>leaningFailures(result, {"{ wcagOnly }"})</code> listet die Befunde, die zu{" "}
				<code>fail</code> tendieren, also die, die eine Schranke mit <code>leanFailAs</code> zählt (
				<a href="/results-reports/junit-report/#options">JUnit</a>,{" "}
				<a href="/results-reports/sarif-report/#options">SARIF</a>).
			</p>
			<p>
				Neue Tendenzen kommen in Minor-Releases hinzu, Regel für Regel, und eine Tendenz kann
				entfernt werden, wenn die Messung zeigt, dass sie zu oft falsch liegt. Behandeln Sie eine
				Tendenz als Hinweis, der da sein kann oder nicht,{" "}
				<strong>nie als Teil der Identität eines Befunds</strong>. Sie geht nicht in den Fingerprint
				ein.
			</p>
			<p>
				Die Zuordnung einer Norm verteilt Befunde nach ihren <code>data.details</code> (siehe{" "}
				<a href="/configuration/packs/#sending-findings-to-requirements">Befunde Anforderungen zuweisen</a>),
				und eine Tendenz steht außerhalb davon. Daher kopiert <code>skip-link</code> die Richtung
				seiner Tendenz auch dorthin: <code>data.details.lean</code> ist <code>fail</code> oder{" "}
				<code>pass</code>, dasselbe wie <code>lean.toward</code>, und fehlt, wenn der Befund keine
				Tendenz hat. Core 1.16.0, stabil seit 1.18.0.
			</p>
			<p>
				Das Feld ist stabil. Bei welchen Befunden <code>skip-link</code> eine Tendenz angibt, und in
				welche Richtung, kann sich in einem Minor-Release noch ändern, wie bei jeder Tendenz.
			</p>

			<h3 id="how-to-check">So prüfen Sie es</h3>
			<p>
				Ein <code>cantTell</code> übergibt eine Frage an eine Person. <code>howToCheck</code> sagt
				ihr, wie sie sie beantwortet:
			</p>
			<dl>
				<dt><code>steps</code></dt>
				<dd>
					Einige Handlungen der Reihe nach, beginnend bei dem Element, das der Befund nennt („Gehen
					Sie mit der Tabulatortaste zum Element.“, „Achten Sie darauf, ob der Fokusindikator darauf
					bleibt.“).
				</dd>

				<dt><code>passWhen</code></dt>
				<dd>Was sie sieht, wenn die Anforderung erfüllt ist.</dd>

				<dt><code>failWhen</code></dt>
				<dd>Was sie sieht, wenn sie nicht erfüllt ist, mit dem Kriterium, das dann nicht erfüllt ist.</dd>
			</dl>
			<p>
				Core hat diese Texte für jeden Reason-Code jeder Core-Regel, die <code>cantTell</code> melden
				kann. Sie werden bei den <a href="/conformance/procedures/">Prüfverfahren</a> von core
				aufbewahrt und als Prüf-Wörterbücher veröffentlicht (
				<code>{"@surea11y/core/review/<locale>"}</code>). Jedes Vorkommen der{" "}
				<code>cantTell</code>-Stufe erhält den Eintrag seines Codes, in der Locale des Scans. Der
				Befund einer Variante (<code>variantOf</code>) erhält den ihrer Basisregel, wo sie keinen
				eigenen hat.
			</p>
			<p>
				Eine Regel eines Packs kann sie ebenfalls schreiben, auf Englisch, und die Wörterbücher ihres
				Packs können sie übersetzen (siehe{" "}
				<a href="/configuration/packs/#review-steps">Wie eine Person ein cantTell prüft</a>). Ihre
				Befunde erhalten sie, wenn die Packs bekannt sind, wie sie <code>runDomRulesInPage</code> mit{" "}
				<code>engineOptions.packs</code> und <code>addHowToCheck(result, {"{ packs }"})</code>{" "}
				kennen.
			</p>
			<p>
				<code>howToCheck</code> fehlt bei einem entschiedenen Vorkommen, beim Befund einer eigenen
				Regel, bei dem einer Überschreibung (einer eigenen Regel oder Regel eines Packs in{" "}
				<code>overriddenBuiltinIds</code>) und bei dem einer Pack-Regel, die keine schreibt.
			</p>
			<p>
				<strong>Die Schritte werden nach dem Scan in Node hinzugefügt, nicht von der Engine in der
				Seite.</strong> Die Engine wird in jede Seite und jeden Frame eingefügt, die ein Scan öffnet,
				und hat keine Verwendung für tausend Sätze, die keine Regel liest.
			</p>
			<p>
				<code>runDomRulesInPage</code> fügt sie seinem Ergebnis hinzu. Ein Ergebnis von{" "}
				<code>runa11yCoreInPage</code>, in einer Seite ausgeführt (das eines Bindings, einer
				Erweiterung), kommt ohne sie zurück. <code>addHowToCheck(result)</code> gibt eine Kopie mit
				ihnen zurück, und <code>howToCheckFor(ruleId, reasonCode, locale)</code> liefert die eines
				einzelnen Befunds. Beide lesen die Prüf-Wörterbücher von core von der Festplatte und brauchen
				daher Node.
			</p>
			<p>
				Ein Binding, dessen Code im Browser läuft (Cypress), ruft{" "}
				<code>applyHowToCheck(result, {"{ en, fr }"})</code> aus{" "}
				<code>@surea11y/core/how-to-check</code> mit den Wörterbüchern auf, die es aus{" "}
				<code>{"@surea11y/core/review/<locale>"}</code> importiert, und erhält dieselben Schritte.{" "}
				<a href={`${core}/docs/BINDING_AUTHORS_GUIDE.md`}><code>BINDING_AUTHORS_GUIDE.md</code></a>{" "}
				zeigt, wie ein Binding das macht.
			</p>
			<p>
				Der <a href="/results-reports/html-report/">HTML-Bericht</a> (<code>renderHtmlReport</code>)
				fügt sie in Node einem Ergebnis hinzu, das ohne sie kommt. Im Browser (
				<code>surea11y.report.js</code>) zeigt er die, die das Ergebnis mitführt.
			</p>
			<p>
				Ein Tool, das ein Ergebnis in einer anderen Sprache als der des Scans anzeigt, übergibt{" "}
				<code>{"{ locale }"}</code> an <code>addHowToCheck</code> oder <code>applyHowToCheck</code>:{" "}
				<code>{"addHowToCheck(result, { locale: 'de' })"}</code> oder eine Liste von Locales, die
				gewünschteste zuerst. Die Schritte kommen in dieser Sprache, auch die bereits vorhandenen,
				mit Englisch für jeden Schritt, der in der Locale fehlt. <code>renderHtmlReport</code> nimmt
				keine.
			</p>
			<p>
				Die Schritte setzen einen Browser voraus, seine Entwicklerwerkzeuge (den Accessibility Tree),
				eine Tastatur und für manche einen Screenreader. Anders als <code>uncertainty.needed</code>,
				das in einem Satz sagt, was die Frage klären würde, sagen sie, wie man sie klärt. Wie eine
				Tendenz sind sie eine Anleitung, nicht Teil der Identität eines Befunds, und ihr Wortlaut
				kann sich in jedem Release verbessern.
			</p>
			<p id="steps-that-name-the-case">
				<strong>Schritte, die den Fall nennen.</strong> Ein Schritt, <code>passWhen</code> oder{" "}
				<code>failWhen</code> kann nennen, was sein Befund gefunden hat (ab core 1.15.0).{" "}
				<code>{"{{name|text}}"}</code> wird als der Wert des Befunds für <code>name</code> gelesen,
				aus seinen <code>i18n.params</code> oder seinen <code>data.details</code>, und als{" "}
				<code>text</code>, wo er keinen hat.
			</p>
			<p>
				So wird ein Schritt „Open the popup, which aria-haspopup says is a {"{{expectedRole|menu}}"}“
				bei einem Befund, dessen Details <code>expectedRole: 'listbox'</code> angeben, zu „…is a
				listbox“. In <code>howToCheckFor</code>, das keinen Befund hat, und auf einer Seite mit
				Prüfverfahren wird er zu „…is a menu“.
			</p>
			<p>
				Ein Wert ist eine Zeile von höchstens 120 Zeichen und kommt aus der Seite: Zeigen Sie ihn als
				Text an, wie es der HTML-Bericht tut.{" "}
				<code>howToCheckFor(ruleId, code, locale, {"{ values }"})</code> füllt sie aus den
				übergebenen Werten.
			</p>
			<p>
				<strong>Der eigene Wortlaut eines Standards.</strong> Der Standard eines Packs kann eigene
				Schritte für den Code einer Core-Regel mitbringen (<code>standard.review</code>). Ein Befund,
				nach dem nur die Profile des Standards fragen, liest sie anstelle derer von core, auf
				Englisch, sodass die Frage eines WAI-ARIA-Scans WAI-ARIA nennt, nicht WCAG 4.1.2. Wo in einem
				Scan mehrerer Profile auch ein WCAG-Profil fragt, liest der Befund die von core.
			</p>

			<h3 id="questions-asked-once">Fragen, die nur einmal gestellt werden</h3>
			<p>
				Viele offene Befunde können dieselbe Frage stellen: Vierzig Links mit dem Namen „<span lang="en">Read more</span>“ fragen einmal, ob sie demselben Zweck dienen. <code>questionGroups(result)</code> gruppiert sie (ab core 1.21):
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"const { questionGroups } = require('@surea11y/core');",
					"",
					"for (const q of questionGroups(result)) {",
					"  console.log(q.ruleId, q.reviewGroup, `${q.occurrences.length} element(s)`);",
					"}",
				]}
			/>
			<p>
				Jede Gruppe ist <code>{"{ ruleId, reasonCode, reviewGroup, occurrences, frame? }"}</code>. Jeder offene Befund ist in genau einer Gruppe, und das Ergebnis selbst ändert sich nicht. Der HTML-Bericht zählt seine Fragen so.
			</p>
			<p>
				Eine Antwort passt meist für die ganze Gruppe, aber nicht immer: Ein Icon kann an einer Stelle schmücken und an einer anderen etwas bedeuten. Lassen Sie die prüfende Person eine Gruppe öffnen und für ein Element einzeln antworten.
			</p>

			<h3 id="checks-as-tasks">Prüfungen als Aufgaben</h3>
			<p>
				Eine Seite mit 28 Bildern kann 28-mal fragen, ob der Text eines Bildes stimmt. <code>reviewTasks(result)</code> macht aus den Fragen eine kurze Liste (ab core 1.22). Bild- und Kontrastprüfungen stehen in höchstens sechs Aufgaben, alles andere in einem Eintrag je Regel und Tendenz:
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"const { reviewTasks } = require('@surea11y/core');",
					"",
					"for (const { task, ruleId, questions, complete } of reviewTasks(result)) {",
					"  const elements = questions.reduce((n, q) => n + q.occurrences.length, 0);",
					"  console.log(task || ruleId, `${elements}${complete ? '' : ' or more'} element(s)`);",
					"}",
				]}
			/>
			<p>
				Jeder Eintrag ist <code>{"{ task, ruleId, reviewGroup, questions, complete }"}</code>, und <code>questions</code> enthält Gruppen, wie <code>questionGroups</code> sie liefert. Das Ergebnis selbst ändert sich nicht.
			</p>
			<ul>
				<li><code>task</code> nennt die Art der Prüfung, etwa <code>images-described</code> oder <code>text-over-image</code>. Beim eigenen Eintrag einer Regel ist es <code>null</code>, und <code>ruleId</code> nennt die Regel.</li>
				<li>Jedes Element braucht weiterhin eine eigene Antwort. Zeigen Sie daher, wie viele ein Eintrag enthält.</li>
				<li><code>complete</code> ist <code>false</code>, wenn eine Regel nur einen Teil ihrer Befunde aufgelistet hat.</li>
			</ul>
			<p>
				Alle sechs Aufgaben stehen in <a href="https://github.com/SureA11y/core/blob/main/docs/OUTPUT_SCHEMA.md#checks-as-tasks"><code>OUTPUT_SCHEMA.md</code></a> (auf GitHub, auf Englisch).
			</p>

			<h2 id="composite-result">Ein zusammengesetztes Ergebnis (<code>rulesResults[i]</code>)</h2>
			<p>
				Zusammengesetzte Regeln fassen mehrere atomare Regeln zu einem WCAG-Erfolgskriterium zusammen
				(z. B. fasst <code>wcag-1.1.1-non-text-content</code> 21 atomare Regeln zusammen). Unter dem
				Profil einer Norm mit eigenen Zusammenfassungen gibt es zusätzlich diese, mit dem Wortlaut der
				Norm als <code>title</code> und ihrem Namen als <code>meta.standard</code>. Die Struktur ist
				dieselbe Hülle wie bei einem Prüfergebnis, mit spezifischen <code>data.details</code> für
				zusammengesetzte Regeln:
			</p>
			<CodeBlock
				lines={[
					"{",
					'  ruleId: string,              // e.g. "wcag-1.1.1-non-text-content"',
					'  outcome: "pass" | "fail" | "cantTell" | "notApplicable",',
					"  severity, confidence, type, title, description, meta, engineOptions, schemaVersion,  // as on a check result, except that",
					"                                // meta.normativeMappings names the criterion in a shorter form:",
					"                                // { standard, requirement, level }",
					"  occurrences: [],              // always empty — composites are rollups, not element-level findings",
					"  data: {",
					"    details: {",
					'      reasonCode: string,       // e.g. "composite.rollup.fail.anyFail"',
					"      standard?: string,        // a standard's own rollup only, with version and criterion",
					"      version?: string,",
					"      criterion?: string,",
					"      checksIds: string[],      // every atomic ruleId it rolls up, custom rules mapped to its criteria included",
					"      customChecksIds?: string[], // the custom rules among them; absent when none",
					"      restatesWcag?: string[],  // a standard's rollup that restates WCAG criteria (applicability: 'wcag'): those criteria",
					"      partial?: true,           // a standard's requirement its rules don't check in full (partial: true)",
					"      contributors: Array<{ testId: string, outcome: string, severity?: string | null, custom?: true, notSelected?: true,",
					"                            byReasonCode?: true, checkOutcome?: string, requirements?: string[] }>,",
					"      metrics: { failCount, cantTellCount, notApplicableCount, passCount, missingCount }",
					"    }",
					"  }",
					"}",
				]}
			/>
			<p>Der Vorrang bei der Zusammenfassung ist deterministisch, in dieser Reihenfolge:</p>
			<ol>
				<li>
					<strong>Irgendein Beitrag <code>fail</code> → zusammengesetzt <code>fail</code>.</strong>
				</li>
				<li>
					Sonst <strong>irgendein <code>cantTell</code> oder eine beitragende Regel, die gar nicht
					gelaufen ist (<code>missingCount &gt; 0</code>) → zusammengesetzt{" "}
					<code>cantTell</code></strong>.
				</li>
				<li>
					Sonst <strong>alle Beiträge <code>notApplicable</code> → zusammengesetzt{" "}
					<code>notApplicable</code></strong>, wo die Regeln jeden Fall finden, für den das
					Kriterium gilt, und sonst <code>cantTell</code> (<code>partialCoverage</code>).
				</li>
				<li>
					Sonst <strong><code>pass</code></strong>, wo die Regeln alles prüfen, was das Kriterium
					verlangt, und sonst <code>cantTell</code> (<code>partialCheck</code>).
				</li>
			</ol>
			<p>
				<strong>Noch ist kein WCAG-Kriterium als vollständig geprüft geführt, daher ergibt keine
				WCAG-Zusammenfassung <code>pass</code>.</strong> Was das für eine Gesamtaussage zur
				Konformität bedeutet, steht unter{" "}
				<a href="/conformance/wcag-mapping/">WCAG-Konformitätszuordnung</a>.
			</p>
			<p>
				Die eigene Zusammenfassung einer Norm kann eine Regel nach ihren Befunden statt als Ganzes
				beurteilen (siehe <a href="/configuration/packs/">Packs</a>). Ihre beitragende Regel gibt
				dann <code>byReasonCode: true</code> an. <code>outcome</code> ist das Ergebnis der Regel in
				dieser Zusammenfassung (ein <code>fail</code>, dessen Befunde alle woandershin gehören, ist
				hier ein <code>pass</code>), und <code>checkOutcome</code> das eigene Ergebnis der Regel.
			</p>
			<p>
				Nennen die Befunde, die für die Zusammenfassung zählen, zu welcher ihrer Anforderungen sie
				gehören, listet <code>requirements</code> diese auf. Die{" "}
				<code>meta.normativeMappings</code> der Zusammenfassung nennen dann für diese Regel genau
				diese, nicht jede Anforderung, die die Regel prüft.
			</p>
			<p>
				Die Regeln einer WCAG-Zusammenfassung sind ihre eigene Liste und jede Regel aus{" "}
				<code>engineOptions.customRules</code>, die gelaufen ist und einem ihrer Kriterien zugeordnet
				ist (über <code>meta.wcagSc</code> oder einen WCAG-Eintrag in{" "}
				<code>meta.normativeMappings</code>). Diese sind unter den beitragenden Regeln mit{" "}
				<code>custom: true</code> gekennzeichnet und in <code>customChecksIds</code> aufgeführt,
				sodass eine lesende Person sieht, wann eine eigene Regel das Ergebnis entschieden hat. Die
				eigenen Zusammenfassungen einer Norm behalten ihre Listen.
			</p>
			<p id="partly-checked">
				<strong>Ein teilweise geprüftes Kriterium.</strong> Ein Scan, der Regeln statt Kriterien
				nennt (<code>{"includeRuleIds: ['link-name-present']"}</code>), erhält auch die
				Zusammenfassungen der Kriterien, die diese Regeln prüfen, wenn die Auswahl sie nicht selbst
				auswählt (siehe{" "}
				<a href="/configuration/engine-options/#which-criteria-a-scan-reports">Welche Kriterien ein Scan meldet</a>
				).
			</p>
			<p>
				Die obige Rangfolge entscheidet sie wie jede andere: Eine Regel mit <code>fail</code> lässt
				das Kriterium scheitern, und Regeln, die der Scan nicht ausgewählt hat, verhindern, dass es{" "}
				<code>pass</code> ergibt. Jede davon ist eine beitragende Regel mit{" "}
				<code>outcome: "missing"</code> und <code>notSelected: true</code>, in{" "}
				<code>missingCount</code> gezählt.
			</p>
			<p>
				Wenn sie es sind, die die Zusammenfassung zu <code>cantTell</code> machen, ist ihr{" "}
				<code>reasonCode</code> <code>composite.rollup.cantTell.notSelectedChild</code>, und der{" "}
				<a href="/results-reports/html-report/">HTML-Bericht</a> zeigt „Teilweise geprüft: 1 von 2
				Prüfungen war für diesen Scan nicht ausgewählt“.{" "}
				<code>composite.rollup.cantTell.missingChild</code> steht für eine Regel, die aus einem
				anderen Grund nicht gelaufen ist, etwa eine, die das Profil ausschließt (
				<code>engine.profileExcludes</code>); sie ist nie mit <code>notSelected</code> markiert.
			</p>
			<DataTable
				label="Grundcodes der Zusammenfassungen"
				rowKey="id"
				columns={[
					{ key: "code", label: "reasonCode", width: "40%" },
					{ key: "outcome", label: "Ergebnis", width: "16%" },
					{ key: "when", label: "Wann", wrap: true },
				]}
				rows={rollupReasonRows}
			/>

			<h2>Ergebniswerte</h2>
			<DataTable
				label="Ergebniswerte"
				rowKey="id"
				columns={[
					{ key: "outcome", label: "Ergebnis", width: "16%" },
					{ key: "meaning", label: "Bedeutung", wrap: true },
					{ key: "manual", label: 'Bei type: "manual" möglich?', width: "22%" },
				]}
				rows={outcomeRows}
			/>
			<p>
				In den eingebauten Regeln von core ist <code>fail</code> bewusst das engste Ergebnis mit der
				höchsten Hürde: deterministischen, normativen Verstößen vorbehalten;{" "}
				<strong>das Streben nach mehr Regelabdeckung darf es nie verwässern</strong>.
			</p>

			<h2 id="severity-and-confidence-values">Werte für Schweregrad und Konfidenz</h2>
			<h3 id="severity-scale">Die Schweregrad-Skala</h3>
			<p>
				Eine Skala gilt für jede Regel, sodass sich Befunde verschiedener Regeln gegeneinander
				einordnen lassen. Der Schweregrad eines Befunds sind seine Auswirkungen auf eine Person, die
				auf das angewiesen ist, was die Regel prüft, falls der Befund zutrifft.
			</p>
			<p>
				Er ist weder, wie sicher sich die Regel ist (das ist <code>confidence</code>), noch der
				Aufwand der Behebung, wie viele Elemente ihn teilen, oder die WCAG-Stufe des Kriteriums.
			</p>
			<DataTable
				label="Die Schweregrad-Skala"
				rowKey="id"
				columns={[
					{ key: "severity", label: "Schweregrad", width: "18%" },
					{ key: "impact", label: "Auswirkung", wrap: true },
				]}
				rows={severityRows}
			/>
			<p>
				Derselbe Verlust hat in jeder Regel denselben Schweregrad. Wo zwei Stufen nah beieinander
				liegen, wird die gewählt, die zur am stärksten betroffenen Gruppe von Nutzenden passt:
				Screenreader, Tastatur, Sehbehinderung oder kognitive Einschränkungen.
			</p>
			<p>
				Ein Befund, dessen Verlust die Regel nicht messen konnte, etwa Text, den sie nicht gelesen
				hat, erhält die schlimmste Stufe der Regel. Ob ein Verlust überhaupt besteht, sagt{" "}
				<code>cantTell</code>, nicht der Schweregrad.
			</p>

			<h3 id="severity-per-finding">Ein Schweregrad pro Befund</h3>
			<p>
				Jede Regel von core stuft ihre Befunde ein, die Regel eines Packs oder eine eigene Regel
				kann es. Jeder Befund, der <code>fail</code> ergibt oder offen bleibt, trägt dann seinen
				eigenen <code>severity</code> und eine <code>severityBasis</code>: die Stufe, die er erfüllt
				(<code>key</code>), und warum diese Stufe diesen Schweregrad hat (<code>why</code>, in der
				Sprache des Scans). Jede Regelseite führt die Stufen ihrer Regel unter „Schweregrad“ auf.
			</p>
			<p>
				Der <code>severity</code> des Ergebnisses ist der höchste unter den Befunden seiner eigenen
				Ebene: seinen Fehlschlägen, oder seinen Fragen, wenn keiner fehlschlägt. Eine
				zusammengesetzte Regel nimmt den höchsten ihrer Regeln. Auf einer Seite kann der
				Schweregrad eines Ergebnisses also unter dem Standard seiner Regel liegen.
			</p>
			<ul>
				<li>
					<code>text-spacing-content-loss</code> stuft eine Zeile, die nur am Ende ihres letzten
					Wortes abgeschnitten ist, als <code>moderate</code> ein, anderen verlorenen Text als{" "}
					<code>serious</code>.
				</li>
				<li>
					<code>contrast-minimum</code> stuft Text ab 3:1 bis zu seinem Schwellenwert als{" "}
					<code>moderate</code> ein, unter 3:1 als <code>serious</code>.
				</li>
			</ul>
			<p>
				Eine Regel, die höchstens eine bestimmte Zahl von Befunden aufführt, rechnet die
				ausgelassenen ebenfalls in den Schweregrad des Ergebnisses ein.{" "}
				<code>occurrenceSeverity(check, occurrence)</code> aus <code>@surea11y/core</code> liest
				den Schweregrad eines Befunds, ob seine Regel sie einstuft oder nicht.{" "}
				<code>leaningFailures</code> gibt jedem seinen <code>severity</code>.
			</p>
			<p>
				Der Regelkatalog führt die Stufen jeder Regel auf (<code>severities</code> von{" "}
				<code>getChecksCatalog()</code>), sodass ein Werkzeug sie ohne Scan zeigen kann. Welche
				Regeln ihre Befunde einstufen, und wonach, kann sich in einem Minor-Release ändern. Der{" "}
				<code>key</code> einer Stufe behält seine Bedeutung; der Wortlaut von <code>why</code> kann
				sich in jedem Release verbessern.
			</p>

			<h3 id="severity-and-confidence">Die beiden Felder</h3>
			<dl>
				<dt><code>severity</code></dt>
				<dd>
					<code>minor</code> &lt; <code>moderate</code> &lt; <code>serious</code> &lt;{" "}
					<code>critical</code>: die Auswirkungen auf eine Person, auf der Skala oben, unabhängig
					von <code>confidence</code>.
				</dd>
				<dd>
					Ein Profil kann einer Regel einen anderen Schweregrad geben (die <code>severity</code>{" "}
					eines Profils in einer Norm oder in der Checkliste eines Packs). Darunter zeigen das
					Ergebnis und jeder Befund den des Profils und behalten den eigenen der Regel als{" "}
					<code>ruleSeverity</code> (nur dann vorhanden), den die <code>severityBasis</code> des
					Befunds erklärt. Die Zusammenfassungen übernehmen den des Profils.
				</dd>
				<dd>
					In einem Scan mehrerer Profile ist es der höchste Schweregrad, den ein Profil, das die
					Regel scheitern lässt oder nach ihr fragt, ihr gibt (der höchste von allen, wo keines das
					tut), gleich in welcher Reihenfolge die Profile aufgeführt sind.
				</dd>

				<dt><code>confidence</code></dt>
				<dd>
					<code>low</code> &lt; <code>medium</code> &lt; <code>high</code>: wie sicher die Engine
					ist, dass ein <code>fail</code>/<code>cantTell</code>-Urteil stimmt.
				</dd>
			</dl>
			<p>
				Beides sind informative Metadaten zur Priorisierung; keins von beiden ändert die Bedeutung
				von <code>outcome</code>.
			</p>
			<p>
				<strong>Ein <code>fail</code> hat nicht immer <code>confidence: "high"</code>, und das ist
				kein Widerspruch.</strong> Das Ergebnis beschreibt das Entscheidungsverfahren: Es hat die
				Frage ohne Raten beantwortet. <code>confidence</code> beschreibt das Modell, gegen das
				entschieden wurde.
			</p>
			<p>
				Einige automatische Regeln entscheiden deterministisch gegen etwas, das selbst eine Näherung
				ist: die kuratierten WAI-ARIA-Rollentabellen, die Zuordnungen nativer Rollen, ein aus
				statischem Markup abgeleiteter Accessibility Tree. Sie melden <code>medium</code>:
			</p>
			<ul>
				<li><code>aria-required-children</code></li>
				<li><code>aria-prohibited-children</code></li>
				<li><code>aria-required-parent</code></li>
				<li><code>aria-allowed-attr</code></li>
				<li><code>form-control-programmatic-label-present</code></li>
				<li><code>identical-iframes-same-purpose</code></li>
				<li><code>svg-image-text-alternative-present</code></li>
				<li><code>target-size-minimum</code></li>
				<li><code>text-spacing-content-loss</code></li>
			</ul>
			<p>
				<code>confidence</code> steht in jedem Ergebnis, sodass ein Konsument, der nur die sichersten
				Verstöße will, direkt danach filtern kann. <code>policy.allowedConfidence</code> erledigt das
				nicht für Sie: Ein nicht zulässiger Wert wird durch den <code>defaultConfidence</code> der
				Regel ersetzt, statt das Ergebnis zu ändern (siehe{" "}
				<a href={`${core}/docs/POLICY.md`}><code>POLICY.md</code></a>).
			</p>

			<h2>Durchgerechnetes Beispiel</h2>
			<p>
				Scan von <code>&lt;img src="logo.png"&gt;</code> (ohne <code>alt</code>) und{" "}
				<code>&lt;button&gt;&lt;/button&gt;</code> (ohne zugänglichen Namen), eingegrenzt auf genau
				diese beiden Regeln über <code>runOnly: {"{ includeRuleIds: [...] }"}</code> (siehe{" "}
				<a href="/configuration/engine-options/">Engine-Optionen</a>). Ein reines Array von Regel-IDs
				bewirkt dasselbe, ab core 1.10.0.
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"const result = runDomRulesInPage(",
					"  'https://example.test/',",
					"  null,",
					"  {},",
					"  { includeRuleIds: ['img-alt-present', 'button-name-present'] }",
					");",
				]}
			/>
			<CodeBlock
				lang="json"
				lines={[
					"{",
					'  "engine": {',
					'    "tag": "a11ycore",',
					'    "version": "1.22.0",',
					'    "schemaVersion": "1.0.0",',
					'    "locale": { "requested": "en", "resolved": "en", "reason": "ok" },',
					'    "wcagVersion": "2.2",',
					'    "environment": { "layout": false }',
					"  },",
					'  "url": "https://example.test/",',
					'  "title": "Example",',
					'  "timestamp": null,',
					'  "perfStats": null,',
					'  "contextSelector": null,',
					'  "contextMatch": null,',
					'  "checksResults": [',
					"    {",
					'      "ruleId": "button-name-present",',
					'      "outcome": "fail",',
					'      "severity": "serious",',
					'      "confidence": "high",',
					'      "type": "automatic",',
					'      "occurrences": [',
					"        {",
					'          "selector": "html > body > button",',
					'          "html": "<button></button>",',
					'          "structuralPath": [1, 1],',
					'          "summary": "This button has no accessible name.",',
					'          "hint": "Give the button visible text, or name it with aria-label, so screen reader users know what it does.",',
					'          "data": {',
					'            "visibilityFilter": { "eligible": true, "reasons": [], "targetSet": "acc", "accEligible": true },',
					'            "details": { "reasonCode": "name_missing" }',
					"          }",
					"        }",
					"      ]",
					"    },",
					"    {",
					'      "ruleId": "img-alt-present",',
					'      "outcome": "fail",',
					'      "severity": "serious",',
					'      "confidence": "high",',
					'      "type": "automatic",',
					'      "occurrences": [',
					"        {",
					'          "selector": "html > body > img",',
					'          "html": "<img src=\\"logo.png\\">",',
					'          "structuralPath": [1, 0],',
					'          "summary": "This <img> has no alt attribute.",',
					'          "hint": "Add an alt attribute that says what the image shows, or alt=\\"\\" if the image is purely decorative.",',
					'          "data": {',
					'            "details": { "reasonCode": "TEXT_ALTERNATIVE_MISSING" },',
					'            "visibilityFilter": { "eligible": true, "reasons": [], "targetSet": "acc", "accEligible": true }',
					"          }",
					"        }",
					"      ]",
					"    }",
					"  ],",
					'  "rulesResults": [',
					"    {",
					'      "ruleId": "wcag-1.1.1-non-text-content",',
					'      "outcome": "fail",',
					'      "severity": "serious",',
					'      "title": "Non-text content: text alternatives",',
					'      "occurrences": [],',
					'      "data": {',
					'        "details": {',
					'          "reasonCode": "composite.rollup.fail.anyFail",',
					'          "checksIds": ["area-alt-present", "img-alt-decorative", "img-alt-quality", "..."],',
					'          "contributors": [',
					'            { "testId": "area-alt-present", "outcome": "missing", "notSelected": true },',
					'            "...",',
					'            { "testId": "img-alt-present", "outcome": "fail", "severity": "serious" },',
					'            "..."',
					"          ],",
					'          "metrics": { "failCount": 1, "cantTellCount": 0, "notApplicableCount": 0, "passCount": 0, "missingCount": 20 }',
					"        }",
					"      }",
					"    },",
					"    {",
					'      "ruleId": "wcag-4.1.2-name",',
					'      "outcome": "fail",',
					'      "severity": "serious",',
					'      "title": "Name, role, value: accessible name",',
					'      "occurrences": [],',
					'      "data": {',
					'        "details": {',
					'          "reasonCode": "composite.rollup.fail.anyFail",',
					'          "metrics": { "failCount": 1, "cantTellCount": 0, "notApplicableCount": 0, "passCount": 0, "missingCount": 23 }',
					"        }",
					"      }",
					"    }",
					"  ],",
'  "overriddenBuiltinIds": [],',
					'  "skippedCustomRules": []',
					"}",
				]}
			/>
			<p>
				Zur besseren Lesbarkeit gekürzt. Das echte Ergebnis enthält laut der vollständigen Struktur
				oben in jedem Eintrag zusätzlich <code>title</code>, <code>description</code>,{" "}
				<code>i18n</code>, <code>meta</code>, <code>engineOptions</code> und{" "}
				<code>schemaVersion</code>, und jede beitragende Regel jeder Zusammenfassung.
			</p>
			<p>
				<code>rulesResults</code> enthält die Kriterien, die die beiden genannten Regeln prüfen: 1.1.1
				für <code>img-alt-present</code> und 4.1.2 für <code>button-name-present</code>, beide{" "}
				<code>fail</code>, weil ihre Regel <code>fail</code> ergab. Die übrigen Regeln dieser
				Kriterien wurden nicht ausgewählt und sind daher <code>missing</code> mit{" "}
				<code>notSelected: true</code>. Ohne eine Regel mit <code>fail</code> wären die Kriterien{" "}
				<code>cantTell</code> (<code>notSelectedChild</code>),{" "}
				<a href="#partly-checked">teilweise geprüft</a>. Die <code>rollupIds</code> jedes
				Prüfergebnisses nennen seine Zusammenfassung.
			</p>
		</>
	);
}
