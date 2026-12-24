import React from "react";
import { CodeBlock } from "./design-system/core/CodeBlock.jsx";
import { DataTable } from "./design-system/data/DataTable.jsx";
import { Callout } from "./design-system/feedback/Callout.jsx";

const core = "https://github.com/SureA11y/core/blob/main";
const pack = "/configuration/packs/#en-301-549-pack";

export function EngineOptionsContent() {
	return (
		<>
			<p>
				Jeder Runner (<code>runDomRulesInPage</code>, <code>runa11yCoreInPage</code>) nimmt dieselben vier Argumente entgegen: <code>(pageUrl, contextSelector, engineOptions, runOnly)</code>. Diese Seite dokumentiert <code>engineOptions</code> und <code>runOnly</code> vollständig. Um eine Seite gegen eine WCAG-Version und -Stufe zu prüfen, beginnen Sie mit <a href="#selecting-by-wcag-target-runonlywcag"><code>runOnly.wcag</code></a>.
			</p>

			<h2 id="selecting-which-rules-run">Auswählen, welche Regeln laufen</h2>
			<p>
				Nennen Sie, wogegen Sie prüfen, und die Engine wählt die Regeln. Ohne Auswahl läuft jede WCAG-Regel. Die Best-Practice-Regeln laufen nur auf Anforderung (ab core 1.21), die Opt-in-Regeln einer Norm oder eines Packs erst, wenn sie freigeschaltet sind (siehe <a href="#opt-in-rules">Opt-in-Regeln</a>).
			</p>
			<DataTable
				label="Auswählen, was läuft"
				rowKey="id"
				columns={[
					{ key: "run", label: "Um auszuführen", wrap: true },
					{ key: "pass", label: "Übergeben Sie", wrap: true },
				]}
				rows={[
					{ id: "all", run: "Jede WCAG-Regel, auf jeder Stufe, außer nicht freigeschalteten Opt-in-Regeln", pass: <>nichts: <code>runOnly</code> <code>null</code></> },
					{ id: "every", run: "Dieselben und die Best-Practice-Regeln", pass: <><code>{"runOnly: { tags: ['a11ycore'] }"}</code>, das Tag, das jede Regel von core trägt</> },
					{
						id: "wcag",
						run: "Ein WCAG-Konformitätsziel: die Regeln für die Kriterien einer Version auf einer Stufe und darunter",
						pass: <code>{"runOnly: { wcag: { version: '2.2', level: 'AA' } }"}</code>,
					},
					{
						id: "wcag-bp",
						run: "Dasselbe, und die Best-Practice-Regeln, die kein WCAG-Kriterium prüfen",
						pass: <code>{"runOnly: { wcag: { version: '2.2', level: 'AA' }, bestPractices: true }"}</code>,
					},
					{ id: "bp", run: "Nur die Best-Practice-Regeln", pass: <code>{"runOnly: { bestPractices: true }"}</code> },
					{
						id: "profile-wcag",
						run: "Eine WCAG-Version und -Stufe über ihren Namen",
						pass: <code>{"engineOptions: { profile: 'wcag21-aa' }"}</code>,
					},
					{
						id: "profile",
						run: "Eine auf WCAG aufbauende Norm, aus einem Pack (EN 301 549)",
						pass: <code>{"engineOptions: { packs: [en301549], profile: 'en301549-v4.1.1' }"}</code>,
					},
					{
						id: "profile-bp",
						run: "Dasselbe, und die Best-Practice-Regeln",
						pass: (
							<>
								<code>{"engineOptions: { packs: [en301549], profile: 'en301549-v4.1.1' }"}</code>,{" "}
								<code>{"runOnly: { bestPractices: true }"}</code>
							</>
						),
					},
				]}
			/>
			<CodeBlock
				lang="js"
				lines={[
					"// WCAG 2.2 AA, with the best practices:",
					"runDomRulesInPage(url, null, {}, {",
					"  wcag: { version: '2.2', level: 'AA' },",
					"  bestPractices: true",
					"});",
				]}
			/>
			<p>
				Jede Regel prüft entweder WCAG-Kriterien oder ist eine Best Practice. Daher führt <code>{"{ wcag: { version: '2.2', level: 'AAA' }, bestPractices: true }"}</code> jede Regel aus außer denen für 4.1.1 Syntaxanalyse, das WCAG 2.2 entfernt hat.
			</p>
			<p>
				Für alles Feinere, etwa ein einzelnes Kriterium, eine Liste von Regeln oder einen Ausschluss, siehe <a href="#advanced-selection-tags-and-rule-ids">„Erweiterte Auswahl: Tags und Regel-IDs“</a>. Diese Felder lassen sich mit den obigen kombinieren. Ein Scan, der Regeln benennt, meldet auch die Kriterien, die sie prüfen: siehe <a href="#which-criteria-a-scan-reports">„Welche Kriterien ein Scan meldet“</a>.
			</p>

			<h3 id="selecting-by-wcag-target-runonlywcag">Auswahl nach WCAG-Ziel (<code>runOnly.wcag</code>)</h3>
			<p>
				<code>runOnly.wcag</code> nennt eine WCAG-Version und eine Konformitätsstufe und wählt die Regeln für die Kriterien dieses Ziels aus:
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"// WCAG 2.2 Level A and AA:",
					"runDomRulesInPage(url, null, {}, { wcag: { version: '2.2', level: 'AA' } });",
				]}
			/>
			<ul>
				<li>
					<code>version</code> ist <code>'2.0'</code>, <code>'2.1'</code> oder <code>'2.2'</code>; <code>level</code> ist <code>'A'</code>, <code>'AA'</code> oder <code>'AAA'</code> (unabhängig von Groß- und Kleinschreibung).
				</li>
				<li>
					Eine Regel wird ausgewählt, wenn eines der Kriterien, die sie nennt, zum Ziel gehört. Das heißt: in dieser Version gültig (in ihr oder davor eingeführt und weder in ihr noch davor entfernt), auf der Stufe des Ziels oder darunter, nach der Stufe, die das Kriterium <strong>in dieser Version</strong> hat. Die Stufen stammen aus <code>WCAG_CRITERIA</code> in <code>@surea11y/core/wcag</code>, das eine Stufe pro Version enthält.
				</li>
				<li>
					4.1.1 Syntaxanalyse, das 2.2 entfernt hat, gehört also zu Zielen mit <code>{"{ version: '2.1' }"}</code>, nicht aber zu solchen mit <code>{"{ version: '2.2' }"}</code>. <code>duplicate-id</code> läuft beim ersten und nicht beim zweiten, wo die Versions-Tags es ausführen würden.
				</li>
				<li>
					Eine Regel, die kein Kriterium nennt (eine Best-Practice-Regel), gehört zu keinem Ziel. Ergänzen Sie diese mit <code>bestPractices: true</code> (nächster Abschnitt) oder einzelne Regeln mit <code>tags</code> oder <code>includeRuleIds</code>. Neben <code>wcag</code> wählen sie alle <strong>zusätzlich</strong> Regeln aus: die Vereinigung aus den Regeln des Ziels und dem, was die anderen auswählen. <code>excludeTags</code>, <code>excludeRuleIds</code> und <code>excludeTestIds</code> wirken wie immer danach.
				</li>
				<li>
					Die Version des Ziels ist das WCAG-Ziel des Laufs (<code>engine.wcagVersion</code>), sofern <code>engineOptions.wcagVersion</code> nicht gesetzt ist. Seine Stufe entscheidet, welche WCAG-Zusammenfassungen gemeldet werden, wie es ein Stufen-Tag tut, sofern <code>engineOptions.wcagLevel</code> nicht gesetzt ist (siehe <a href="#giving-the-level-of-a-scan-that-names-checks-wcaglevel">„Die Stufe eines Scans angeben, der Prüfungen benennt“</a>).
				</li>
				<li>
					Ein Ziel schließt Regeln ein, wählt sie also anstelle von <code>engineOptions.profile</code> aus, wie es <code>tags</code> tun. <code>getProfileWcagTarget(profile)</code> liefert das Ziel, auf das ein Profil hinausläuft (siehe <a href="#conformance-profiles">„Konformitätsprofile“</a>). <code>getChecksForRunOnly(runOnly, engineOptions)</code> listet die Regeln, die ein <code>runOnly</code> mit <code>wcag</code> ausführt, und <code>getRulesForRunOnly(runOnly, engineOptions)</code> die Zusammenfassungen, die es meldet.
				</li>
				<li>
					Alles andere wirft <code>INVALID_RUN_ONLY</code> und nennt, was falsch ist: <code>runOnly.wcag.version must be "2.0", "2.1" or "2.2", not "3.0".</code>
				</li>
			</ul>
			<CodeBlock
				lang="js"
				lines={[
					"// WCAG 2.1 AA, plus the best-practice rules, without one of them:",
					"{ wcag: { version: '2.1', level: 'AA' }, tags: ['best-practice'], excludeRuleIds: ['region'] }",
				]}
			/>

			<h3 id="adding-the-best-practices-runonlybestpractices">Best Practices ergänzen (<code>runOnly.bestPractices</code>)</h3>
			<p>
				<code>bestPractices: true</code> wählt die Best-Practice-Regeln aus: die Regeln, die kein WCAG-Kriterium nennen, etwa <code>region</code>, <code>landmark-one-main</code>, <code>heading-order</code>, <code>page-has-heading-one</code>, <code>skip-link</code>, <code>tabindex</code> und <code>image-redundant-alt</code>. Es sind die Regeln mit dem Tag <code>best-practice</code>, daher ist es dasselbe, wie dieses Tag hinzuzufügen.
			</p>
			<p>
				Ein Befund einer dieser Regeln ist gute Praxis, kein WCAG-Verstoß: Keine WCAG-Zusammenfassung zählt ihn. Was die Seite selbst belegt, ist ein <code>fail</code>: keine <code>main</code>-Landmark, eine übersprungene Überschriftenebene, zwei Banner. Was eine Person beurteilen muss, ist <code>cantTell</code>: zwei Landmarks mit demselben Namen, ein <code>alt</code>, das den Text daneben wiederholt.
			</p>
			<p>
				Kein Scan führt eine davon aus, wenn seine Auswahl sie nicht anfordert: mit dieser Option, einem Tag der Regel oder ihrer id. Ein Profil führt die aus, denen seine Norm zugeordnet ist.
			</p>
			<ul>
				<li>
					Neben <code>wcag</code>, <code>tags</code> oder Regel-IDs fügt es diese Regeln dem hinzu, was jene auswählen. Ausschlüsse wirken danach, daher lässt <code>excludeRuleIds: ['region']</code> <code>region</code> weiterhin weg.
				</li>
				<li>Allein angegeben wählt es nur die Best-Practice-Regeln aus.</li>
				<li>
					<code>false</code> oder das Weglassen fügt nichts hinzu. Allein ist <code>{"{ bestPractices: false }"}</code> eine leere Auswahl, daher läuft jede WCAG-Regel, wie bei <code>{"{}"}</code>.
				</li>
				<li>
					Jeder andere Wert wirft <code>INVALID_RUN_ONLY</code>: <code>runOnly.bestPractices must be true or false, not "yes".</code>
				</li>
				<li>
					Neben <code>engineOptions.profile</code> fügt es die Best-Practice-Regeln denen des Profils hinzu, und das Profil gilt weiterhin: seine Regeln, seine Zusammenfassungen, seine Zuordnungen und <code>engine.profile</code>, wie ohne die Option. <code>{"{ bestPractices: true }"}</code> mit <code>profile: 'en301549-v4.1.1'</code> führt diese Norm und die Best Practices aus. Die Best-Practice-Regeln zählen in keiner der Zusammenfassungen des Profils, da sie kein WCAG-Kriterium prüfen.
				</li>
			</ul>
			<CodeBlock
				lang="js"
				lines={[
					"// WCAG 2.1 AA and the best practices, without one of them:",
					"{ wcag: { version: '2.1', level: 'AA' }, bestPractices: true, excludeRuleIds: ['region'] }",
				]}
			/>

			<h3 id="conformance-profiles">Konformitätsprofile</h3>
			<p>
				<code>engineOptions.profile</code> benennt ein Konformitätsziel, statt dessen Tag-Set auszuschreiben. Jede WCAG-Version hat ein Profil pro Stufe, benannt als <code>{"wcag<version>-<level>"}</code>:
			</p>
			<DataTable
				label="Konformitätsprofile"
				rowKey="profile"
				columns={[
					{ key: "profile", label: "Profil", width: "20%" },
					{ key: "tags", label: "Führt die Regeln mit den Tags aus", wrap: true },
					{ key: "target", label: "WCAG-Ziel", width: "12%" },
					{ key: "wcagTarget", label: "getProfileWcagTarget", wrap: true },
					{ key: "why", label: "Warum", wrap: true },
				]}
				rows={[
					{
						profile: <code>wcag20-a</code>,
						tags: <code>wcag2a</code>,
						target: "2.0",
						wcagTarget: <code>{"{ version: '2.0', level: 'A' }"}</code>,
						why: "WCAG 2.0 Stufe A",
					},
					{
						profile: <code>wcag20-aa</code>,
						tags: (
							<>
								<code>wcag2a</code>, <code>wcag2aa</code>
							</>
						),
						target: "2.0",
						wcagTarget: <code>{"{ version: '2.0', level: 'AA' }"}</code>,
						why: "WCAG 2.0 Stufe A und AA",
					},
					{
						profile: <code>wcag20-aaa</code>,
						tags: (
							<>
								<code>wcag2a</code>, <code>wcag2aa</code>, <code>wcag2aaa</code>
							</>
						),
						target: "2.0",
						wcagTarget: <code>{"{ version: '2.0', level: 'AAA' }"}</code>,
						why: "WCAG 2.0 Stufe A, AA und AAA",
					},
					{
						profile: <code>wcag21-a</code>,
						tags: (
							<>
								<code>wcag2a</code>, <code>wcag21a</code>
							</>
						),
						target: "2.1",
						wcagTarget: <code>{"{ version: '2.1', level: 'A' }"}</code>,
						why: "WCAG 2.1 Stufe A",
					},
					{
						profile: <code>wcag21-aa</code>,
						tags: (
							<>
								<code>wcag2a</code>, <code>wcag2aa</code>, <code>wcag21a</code>, <code>wcag21aa</code>
							</>
						),
						target: "2.1",
						wcagTarget: <code>{"{ version: '2.1', level: 'AA' }"}</code>,
						why: "WCAG 2.1 Stufe A und AA",
					},
					{
						profile: <code>wcag21-aaa</code>,
						tags: (
							<>
								die Tags von <code>wcag21-aa</code> und <code>wcag2aaa</code>, <code>wcag21aaa</code>
							</>
						),
						target: "2.1",
						wcagTarget: <code>{"{ version: '2.1', level: 'AAA' }"}</code>,
						why: "WCAG 2.1 Stufe A, AA und AAA",
					},
					{
						profile: <code>wcag22-a</code>,
						tags: (
							<>
								<code>wcag2a</code>, <code>wcag21a</code>, <code>wcag22a</code>
							</>
						),
						target: "2.2",
						wcagTarget: <code>{"{ version: '2.2', level: 'A' }"}</code>,
						why: "WCAG 2.2 Stufe A",
					},
					{
						profile: <code>wcag22-aa</code>,
						tags: (
							<>
								<code>wcag2a</code>, <code>wcag2aa</code>, <code>wcag21a</code>, <code>wcag21aa</code>,{" "}
								<code>wcag22a</code>, <code>wcag22aa</code>
							</>
						),
						target: "2.2",
						wcagTarget: <code>{"{ version: '2.2', level: 'AA' }"}</code>,
						why: "WCAG 2.2 Stufe A und AA",
					},
					{
						profile: <code>wcag22-aaa</code>,
						tags: (
							<>
								die Tags von <code>wcag22-aa</code> und <code>wcag2aaa</code>, <code>wcag21aaa</code>,{" "}
								<code>wcag22aaa</code>
							</>
						),
						target: "2.2",
						wcagTarget: <code>{"{ version: '2.2', level: 'AAA' }"}</code>,
						why: "WCAG 2.2 Stufe A, AA und AAA",
					},
					{
						profile: <code>en301549-v4.1.1</code>,
						tags: (
							<>
								wie <code>wcag22-aa</code>
							</>
						),
						target: "2.2",
						wcagTarget: <code>{"{ version: '2.2', level: 'AA' }"}</code>,
						why: (
							<>
								Veraltet seit 1.13.0, entfällt in 2.0.0: Verwenden Sie <code>@surea11y/pack-en301549</code>{" "}
								oder <code>wcag22-aa</code> für WCAG allein. Kapitel 9 der EN 301 549 V4.1.1 gibt WCAG
								2.2 A und AA wieder
							</>
						),
					},
					{
						profile: <code>en301549-v3.2.1</code>,
						tags: (
							<>
								wie <code>wcag21-aa</code>
							</>
						),
						target: "2.1",
						wcagTarget: <code>{"{ version: '2.1', level: 'AA' }"}</code>,
						why: (
							<>
								Veraltet seit 1.13.0, entfällt in 2.0.0: Verwenden Sie <code>@surea11y/pack-en301549</code>{" "}
								oder <code>wcag21-aa</code> für WCAG allein (das 4.1.1 Syntaxanalyse als erfüllt
								zählt, wie es die Errata von WCAG 2.1 tun). Kapitel 9 der EN 301 549 V3.2.1 gibt WCAG
								2.1 A und AA wieder, einschließlich 4.1.1 Syntaxanalyse
							</>
						),
					},
					{
						profile: <code>section508</code>,
						tags: (
							<>
								wie <code>wcag20-aa</code>
							</>
						),
						target: "2.0",
						wcagTarget: <code>{"{ version: '2.0', level: 'AA' }"}</code>,
						why: (
							<>
								Veraltet seit 1.16.0, entfällt in 2.0.0: Verwenden Sie <code>wcag20-aa</code>, das
								dieselben Regeln ausführt und dieselben Ergebnisse liefert. Ein Scan, der es nennt,
								weist einmal pro Prozess darauf hin
							</>
						),
					},
				]}
			/>
			<p>
				<code>getProfileWcagTarget(profile)</code> liefert das <code>runOnly.wcag</code>-Ziel, auf das das Tag-Set eines Profils hinausläuft, oder <code>null</code> für einen Namen, der kein Profil ist.
			</p>
			<p>
				Jede WCAG-Stufe schließt die darunter ein, wie es die Stufen von WCAG tun: <code>wcag22-aaa</code> führt jede Regel von <code>wcag22-aa</code> aus und fügt die der Stufe AAA hinzu. Ein Scan nennt also eine Stufe, nicht mehrere.
			</p>
			<p>
				Jedes WCAG-Profil führt aus, was <code>{"runOnly: { wcag: { version, level } }"}</code> ausführt, und lässt sich anders als <code>runOnly</code> neben dem Profil eines Packs scannen. <code>wcag22-a</code> und <code>wcag22-aaa</code> brauchen core 1.15.0 oder neuer, die Profile für WCAG 2.0 und 2.1 core 1.16.0.
			</p>
			<p>
				Ein Profil wählt weiterhin über seine Tags aus, wie in der Tabelle. Unter <code>wcag22-aa</code> (und <code>wcag22-a</code> und <code>wcag22-aaa</code>) läuft <code>duplicate-id</code> (4.1.1) und kann kein <code>fail</code> ergeben, während <code>{"{ wcag: getProfileWcagTarget('wcag22-aa') }"}</code> die Regel weglässt.
			</p>
			<CodeBlock lang="js" lines={["runDomRulesInPage(url, null, { profile: 'wcag21-aa' }, null);"]} />
			<Callout tone="note" title="Veraltet">
				<p>
					<code>en301549-v4.1.1</code> und <code>en301549-v3.2.1</code> ziehen in das Pack der EN 301 549 um, <a href={pack}><code>@surea11y/pack-en301549</code></a>, und entfallen in core 2.0.0. Sie funktionieren wie bisher, mit einem <code>console.warn</code> pro Prozess. Mit dem Pack (<code>{"packs: [en301549]"}</code>) übernimmt ein Scan dieselben Namen daraus und zeigt keinen Hinweis. Die Profile des Packs melden ein Ergebnis pro Klausel anstelle der WCAG-Zusammenfassungen.
				</p>
				<p>
					Auch <code>section508</code> entfällt in core 2.0.0, veraltet seit 1.16.0. Es war nur WCAG 2.0 A und AA unter anderem Namen, verwenden Sie also <code>wcag20-aa</code>, das dieselben Regeln ausführt. Siehe <a href={`${core}/docs/API_STABILITY.md#deprecating-a-standard-a-profile-or-an-entry-point`}>wie core eine Norm abkündigt</a>.
				</p>
			</Callout>
			<p>
				Die eigenen Profile von core sind die von WCAG. Sobald die veralteten in 2.0.0 entfallen, kommt das Profil jeder anderen Norm aus einem <a href="/configuration/packs/">Pack</a>. Eine Norm mit eigenen Anforderungen oder die Checkliste einer Organisation kommt auf diesem Weg in die Engine und bringt eigene Profilnamen, Regeln und Zusammenfassungen mit. Die Engine selbst liefert keine solche Norm mit.
			</p>
			<p>
				Das WCAG-Ziel ergibt sich aus den Tags wie bei einem von Hand geschriebenen Set (siehe <a href="#filtering-by-wcag-version">„Filtern nach WCAG-Version“</a> unten). Daher zielt <code>en301549-v3.2.1</code> auf WCAG 2.1 und <code>en301549-v4.1.1</code> auf WCAG 2.2. Eine doppelte id kann unter <code>en301549-v3.2.1</code> noch <code>fail</code> ergeben, weil sein Profil den Text von 4.1.1 beibehält (<code>keepsParsing</code>; siehe <a href="#parsing-errata">4.1.1 unter den Errata</a>). Unter <code>en301549-v4.1.1</code> nicht.
			</p>
			<p>
				Das Profil eines Packs kann seine Version stattdessen mit <code>wcagVersion</code> nennen (siehe <a href="/configuration/packs/#profiles">Packs</a>): Ein Profil, das nur die Regeln ausführt, die seine Norm zuordnet, hat keine WCAG-Tags, aus denen sich eine ergäbe. Bei Namen spielt Groß- und Kleinschreibung keine Rolle. Ein Lauf, der ein Profil verwendet hat, meldet es als <code>engine.profile</code> zurück.
			</p>
			<p>
				<strong>Ein Profil wählt nur aus, welche Regeln laufen.</strong> Es sagt nichts darüber aus, ob das Bestehen dieser Regeln die namensgebende Norm erfüllt. Die meisten Erfolgskriterien erfordern menschliches Urteil, das keine automatisierte Regel abdeckt (siehe <a href="/conformance/wcag-mapping/#what-this-engine-cannot-tell-you">was diese Engine nicht aussagen kann</a>).
			</p>
			<h4>Vorrang</h4>
			<p>
				Alles, was Regeln <em>einschließt</em>, wählt sie anstelle des Profils aus:
			</p>
			<ul>
				<li>
					ein <code>runOnly</code> mit <code>wcag</code>, <code>tags</code>, <code>includeRuleIds</code> oder <code>includeTestIds</code>;
				</li>
				<li>
					ein <code>include</code> in <code>engineOptions.rules</code>/<code>.tags</code>/<code>.tests</code>.
				</li>
			</ul>
			<p>Ausschlüsse gelten weiterhin zusätzlich zum Profil:</p>
			<ul>
				<li>
					aus <code>runOnly</code> (<code>excludeTags</code>, <code>excludeRuleIds</code>, <code>excludeTestIds</code>), sodass das <code>disableTags()</code> eines Bindings das Profil einschränkt, statt es zu ersetzen;
				</li>
				<li>
					oder, ohne <code>runOnly</code>-Filter, aus <code>engineOptions</code> (<code>tags.exclude</code>, <code>rules.exclude</code>, <code>tests.exclude</code>).
				</li>
			</ul>
			<p>
				Ein explizites <code>engineOptions.wcagVersion</code> hat weiterhin Vorrang vor der Version, die das Profil impliziert oder nennt.
			</p>
			<p>
				Ein Profil ohne Wirkung (ein unbekannter Name oder eines, das wie oben übersteuert wird) ist kein Fehler. Der Lauf geht weiter, als wäre keines angegeben, schreibt ein <code>console.warn</code> mit dem Grund und enthält kein <code>engine.profile</code>.
			</p>
			<p>
				<code>runOnly.bestPractices: true</code> ist kein solches Einschließen. Es fügt die Best-Practice-Regeln denen des Profils hinzu, und das Profil gilt (siehe <a href="#adding-the-best-practices-runonlybestpractices">„Best Practices ergänzen“</a>).
			</p>
			<h4>Regeln, die ein Profil weglässt oder hinzufügt</h4>
			<p>
				Das Profil einer Norm kann auch Regeln weglassen, wenn seine Norm auf ein WCAG-Kriterium verzichtet oder eine WCAG-Prüfung durch eine eigene ersetzt. Die Regeln, die es nennt, die Regeln, auf deren sämtliche Kriterien es verzichtet, und die WCAG-Zusammenfassungen der erlassenen Kriterien laufen nicht, und der Regelkatalog lässt sie ebenfalls weg.
			</p>
			<p>
				Eine Regel, die auch ein Kriterium prüft, das das Profil behält, läuft weiterhin: <code>link-name-present</code>, das 2.4.4 und 4.1.2 prüft, läuft unter einem Profil, das auf 2.4.4 verzichtet. <code>engine.profileExcludes</code> nennt, was weggelassen wurde. Derzeit schließt kein eingebautes Profil etwas aus.
			</p>
			<p>
				Ein EN-301-549-Profil schaltet außerdem die EN-301-549-Klauseln der angepeilten Version ein, als wäre <code>mappings: ['en301549:V4.1.1']</code> (oder <code>V3.2.1</code>) übergeben worden; siehe <a href="#other-standards-mappings">„Andere Normen“</a> unten. Das Profil jeder Norm schaltet auf dieselbe Weise seine eigene Version ein.
			</p>
			<p>
				Ein Profil mit <code>mappedRules</code> führt außerdem, unabhängig von ihren Tags, die Regeln aus, denen seine Norm zugeordnet ist. Die ohne WCAG-Zuordnung, etwa <code>heading-order</code> und <code>skip-link</code>, haben kein WCAG-Tag, über das sie ausgewählt werden könnten.
			</p>
			<h4 id="several-profiles">Mehrere Profile zugleich</h4>
			<p>
				<code>profile</code> nimmt auch eine Liste, mit den Packs, die sie mitbringen, in <code>packs</code>. Ein Scan beurteilt die Seite dann nach WCAG und nach WAI-ARIA, nach EN 301 549 und Ihrer eigenen Richtlinie oder nach zwei Versionen eines Standards, während Sie von der einen zur anderen wechseln. Ab core 1.15.0.
			</p>
			<p>
				Jedes Profil beurteilt die Seite so, wie es ein Scan nur mit ihm täte. Das Ergebnis liest sich wie ein einziges Profil mit den Regeln aller: Das <code>outcome</code> einer Prüfung ist das schlechteste, das ihre Profile ihr geben, und die <code>verdicts</code> jedes Befunds sagen, was jedes Profil daraus macht. Siehe <a href="/results-reports/output-schema/#several-profiles">Ausgabeschema</a>.
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"const waiAria = require('@surea11y/pack-wai-aria');",
					"",
					"const result = runDomRulesInPage(url, null, {",
					"  packs: [waiAria],",
					"  profile: ['wcag22-aa', 'wai-aria-1.2']",
					"});",
					"// <div role=\"group\" aria-checked=\"true\">: an attribute the role doesn't",
					"// support, a question for WCAG 4.1.2 and a failure of WAI-ARIA.",
					"result.checksResults.find((c) => c.ruleId === 'aria-allowed-attr').verdicts;",
					"// { 'wcag22-aa': 'cantTell', 'wai-aria-1.2': 'fail' }",
				]}
			/>
			<p>
				Jedes Profil wird nacheinander gescannt, auf derselben Seite, der Scan dauert also etwa so lange wie einer pro Profil. Eine Liste mit einem Namen scannt genau wie dieser Name allein. Das <a href="/configuration/packs/#wai-aria-pack">WAI-ARIA-Pack</a> ist der Fall, für den das gebaut wurde.
			</p>
			<p>
				Ein Profil, das nicht greift, steht mit dem Grund in <code>engine.profilesNotRun</code>, und die anderen laufen trotzdem. Das kann ein Name sein, den kein Profil hat, ein übersprungenes Pack oder ein <code>runOnly</code>-Include, das stattdessen die Regeln wählt. SARIF, JUnit, die CLI und die Test-Matcher behandeln einen solchen Scan als Fehler, da er weniger beurteilt hat, als von ihm verlangt war.
			</p>

			<h3 id="opt-in-rules">Opt-in-Regeln</h3>
			<p>
				Manche Regeln prüfen eigene Anforderungen einer Norm, die WCAG nicht stellt: Eine nationale Norm verlangt vielleicht einen Doctype oder verbietet präsentationale Attribute wie <code>bgcolor</code>. Ein <code>fail</code> einer solchen Regel ist ein Verstoß gegen diese Norm, nicht gegen WCAG, daher sind diese Regeln <strong>standardmäßig aus</strong>. Jede trägt das Regel-Tag ihrer Norm und läuft nur, wenn die Auswahl sie anfordert:
			</p>
			<ul>
				<li>über das Profil der Norm, das das Tag enthält,</li>
				<li>
					über dieses Tag (<code>{"tags: { include: '<tag>' }"}</code>, allein oder mit anderen),
				</li>
				<li>
					über ihre id (<code>{"rules: { include: '<rule id>' }"}</code> oder <code>runOnly.includeRuleIds</code>),
				</li>
				<li>
					über die id einer eigenen Zusammenfassung ihrer Norm, die sie gruppiert (<code>{"rules: { include: '<rollup id>' }"}</code> führt die Regeln dieser Zusammenfassung aus, ob Opt-in oder nicht), oder
				</li>
				<li>
					indem sie mit <code>engineOptions.optInRules</code> freigeschaltet wird, siehe unten.
				</li>
			</ul>
			<p>
				Nichts anderes wählt sie aus: kein Standardlauf, kein WCAG-Tag-Set, kein WCAG- oder EN-301-549-Profil, keine WCAG-Zusammenfassungs-id. Ausschlüsse gelten für sie wie für jede Regel.
			</p>
			<p>
				Wird nur das Tag ausgewählt, laufen die eigenen Regeln dieser Norm, nicht die WCAG-Regeln, denen sie ebenfalls zugeordnet ist. Das beantwortet „was verlangt die Norm über WCAG hinaus“ und ist keine Prüfung gegen sie. Für eine Prüfung verwenden Sie das Profil der Norm: Unter einem Tag allein melden ihre eigenen Zusammenfassungen <code>cantTell</code> für jede Anforderung, deren Regeln nicht gelaufen sind.
			</p>
			<p>
				Eine über <code>customRules</code> hinzugefügte Regel, die das Tag trägt, unterliegt derselben Sperre. Keine der eingebauten Normen der Engine hat derzeit Opt-in-Regeln; das Namensraum-Tag eines Packs funktioniert auf diese Weise.
			</p>

			<h3 id="running-every-rule-optinrules">Alle Regeln ausführen (<code>optInRules</code>)</h3>
			<p>
				Um jede Regel der Engine außer den Best Practices auszuführen, gleich zu welcher Norm sie gehört, lassen Sie das Profil weg und schalten die Opt-in-Regeln frei:
			</p>
			<CodeBlock lang="js" lines={["runDomRulesInPage(url, null, { optInRules: 'all' }, null);"]} />
			<p>
				<code>'all'</code> schaltet die Opt-in-Regeln aller Normen frei; eine Liste von Tags nur diese. Die Option hebt die Sperre auf und sonst nichts: Die übrige Auswahl entscheidet weiterhin, welche Regeln laufen.
			</p>
			<p>
				Ohne Filter und ohne Profil wie oben deckt der Lauf also jede Regel außer den Best Practices und die Zusammenfassungen aller Normen ab. Unter <code>profile: 'wcag22-aa'</code> laufen weiterhin nur die WCAG-Regeln, da Opt-in-Regeln kein WCAG-Tag tragen. Ausschlüsse gelten wie üblich. Ein Tag, das kein Opt-in-Tag ist, wird mit einem <code>console.warn</code> ignoriert.
			</p>
			<p>
				Nur diese Engine-Option schaltet frei. <code>runOnly</code> hat keinen Schlüssel <code>optInTags</code>, einer dort ist also ein unbekannter Schlüssel. Allein wirft er <code>INVALID_RUN_ONLY</code>; neben Schlüsseln, die <code>runOnly</code> liest, wird er mit einer Warnung ignoriert. Die Meldung verweist auf <code>engineOptions.optInRules</code>.
			</p>
			<p>
				Das ist dafür gedacht, alles zu sehen, was die Engine melden kann, während der Entwicklung oder beim Erkunden einer Website. <strong>Es ist kein Konformitätsziel</strong>: Ein solcher Lauf lässt eine Seite an Dingen scheitern, die WCAG erlaubt und nur eine andere Norm verbietet.
			</p>
			<p>
				Das Ergebnis weist darauf hin: <code>engine.optInRules</code> listet die Tags, deren Regeln gelaufen sind, und HTML-Bericht, SARIF und JUnit zeigen es neben dem Profil. Es fügt den Ergebnissen keine Nummern anderer Normen hinzu. Übergeben Sie dafür <code>mappings</code>, zum Beispiel <code>{"{ optInRules: 'all', mappings: ['<key>'] }"}</code>.
			</p>

			<h3 id="other-standards-mappings">Andere Normen (<code>mappings</code>)</h3>
			<p>
				Das <code>meta.normativeMappings</code> jedes Ergebnisses nennt die WCAG-Erfolgskriterien, die es prüft. <code>engineOptions.mappings</code> fügt die entsprechende Anforderung einer anderen Norm zu jedem hinzu. Standardmäßig fügt es keine hinzu: Eine Klausel einer Norm, gegen die Sie nicht prüfen, ist Rauschen in jedem SARIF-Tag, jeder JUnit-Eigenschaft und jedem Bericht.
			</p>
			<DataTable
				label="Werte von mappings"
				rowKey="value"
				columns={[
					{ key: "value", label: "Wert", width: "34%" },
					{ key: "adds", label: "Fügt hinzu", wrap: true },
				]}
				rows={[
					{
						value: <code>'en301549'</code>,
						adds: "Die Klausel aus Kapitel 9 der EN 301 549 für jedes Kriterium, in jeder Version, die sie enthält (V3.2.1 und V4.1.1)",
					},
					{
						value: (
							<>
								<code>'en301549:V3.2.1'</code>, <code>'en301549:V4.1.1'</code>
							</>
						),
						adds: "Dasselbe, nur für diese Version",
					},
				]}
			/>
			<CodeBlock lang="js" lines={["runDomRulesInPage(url, null, { mappings: ['en301549:V3.2.1'] }, null);"]} />
			<Callout tone="note" title="Veraltet">
				<p>
					Die <code>en301549</code>-Zuordnungen ziehen in das Pack der EN 301 549 um, <a href={pack}><code>@surea11y/pack-en301549</code></a>, und entfallen in core 2.0.0. Sie funktionieren wie bisher, mit einem <code>console.warn</code> pro Prozess. Mit dem Pack übernimmt <code>mappings: ['en301549']</code> denselben Namen und gibt jedem Ergebnis dieselben Einträge, ohne Hinweis.
				</p>
			</Callout>
			<p>
				Die Option nimmt ein Array oder einen kommagetrennten String; bei Namen und Versionen spielt Groß- und Kleinschreibung keine Rolle. Ein Name oder eine Version ohne Tabelle in der Engine wird mit einem <code>console.warn</code> ignoriert.
			</p>
			<p>
				Unter <code>profile: 'en301549-v4.1.1'</code> sind die V4.1.1-Klauseln ohne Anforderung vorhanden, und <code>mappings</code> kann weitere hinzufügen. Ein Lauf, der eine andere Norm enthält, meldet welche in <code>engine.mappings</code>, in kanonischer Schreibweise (<code>["en301549:V3.2.1"]</code> oder <code>["en301549"]</code> für alle Versionen).
			</p>
			<p>
				Sie ändert nur, was ein Ergebnis nennt, nie welche Regeln laufen oder ihre Ergebnisse. Eine über <code>customRules</code> hinzugefügte Regel behält genau die Zuordnungen, die sie deklariert. Was die Klauseln sind und wie sich die beiden Versionen unterscheiden, steht unter <a href="/conformance/wcag-mapping/#en-301-549">WCAG-Konformitätszuordnung</a>.
			</p>
			<p>
				Der Regelkatalog folgt derselben Option, sodass Katalogeintrag und Ergebnis immer übereinstimmen. Diese Funktionen nennen die Normen, die ein Scan mit diesen Optionen nennen würde, ein Profil eingeschlossen, wenn es greifen würde:
			</p>
			<ul>
				<li><code>getChecksCatalog(engineOptions)</code></li>
				<li><code>getCheckDefById(ruleId, engineOptions)</code></li>
				<li><code>getChecksForRunOnly(runOnly, engineOptions)</code></li>
				<li><code>getRulesCatalog(engineOptions)</code></li>
				<li><code>getRulesForRunOnly(runOnly, engineOptions)</code></li>
				<li><code>getCompositeRuleById(id, engineOptions)</code></li>
			</ul>
			<p>Ohne Optionen nennen sie nur WCAG.</p>

			<h2 id="advanced-selection-tags-and-rule-ids">Erweiterte Auswahl: Tags und Regel-IDs</h2>
			<p>
				Die folgenden Felder wählen nach den Tags aus, die Regeln tragen, und nach Regel-IDs. Greifen Sie zu ihnen für das, was ein WCAG-Ziel und <code>bestPractices</code> nicht ausdrücken: ein einzelnes Kriterium (<code>tags: ['wcag1412']</code>), eine Liste von Regeln, einen Ausschluss oder ein eigenes Tag-Set. Sie lassen sich mit <code>wcag</code> und <code>bestPractices</code> kombinieren: Was sie einschließen, kommt zu dem hinzu, was jene auswählen, und was sie ausschließen, wird danach abgezogen.
			</p>
			<p>
				Es gibt <strong>zwei voneinander unabhängige Wege</strong>, sie anzugeben: das 4. Argument (<code>runOnly</code>) oder <code>engineOptions.rules</code>/<code>.tags</code>/<code>.tests</code>/<code>.includeMode</code>. Enthält <code>runOnly</code> irgendeinen Filter, gewinnt es vollständig; andernfalls greift die Engine auf <code>engineOptions</code> zurück. <strong>Mischen Sie beide nicht in der Erwartung, dass beide gelten. Entscheiden Sie sich für einen.</strong>
			</p>
			<p>
				Ein Filter in <code>rules</code>, <code>tags</code> oder <code>tests</code> neben einem <code>runOnly</code>-Filter wird nicht gelesen, und der Scan sagt es: <code>[surea11y] engineOptions.tags: runOnly has a filter, which wins over it; ignored.</code> Unter <code>strictOptions</code> wirft er <code>INVALID_ENGINE_OPTIONS</code>. Ein Eintrag in <code>rules</code> mit den Einstellungen einer Regel ist kein Filter und wird in jedem Fall gelesen.
			</p>
			<p>
				<code>engineOptions.rules</code>, <code>.tags</code> und <code>.tests</code> nehmen <code>{"{ include, exclude }"}</code> an; eine einfache Liste oder ein String ist die Include-Liste.
			</p>

			<h3 id="via-runonly-4th-argument">Über <code>runOnly</code> (4. Argument)</h3>
			<CodeBlock
				lang="js"
				lines={[
					"runDomRulesInPage(url, null, {}, {",
					"  includeRuleIds: ['img-alt-present', 'button-name-present'],",
					"  excludeRuleIds: ['region'],",
					"  tags: ['wcag412'],",
					"  excludeTags: ['best-practice'],",
					"  includeMode: 'and'   // 'and' (default) | 'or' — see below",
					"});",
				]}
			/>
			<p>
				Ein einfaches Array oder ein String funktioniert als Kurzform. <code>runOnly: ['img-alt-present', 'button-name-present']</code> führt diese Regeln aus (eine Composite-ID bringt ihre Regeln mit), und <code>runOnly: ['wcag2a', 'wcag2aa']</code> ist dasselbe wie <code>{"{ tags: ['wcag2a', 'wcag2aa'] }"}</code>. Verwenden Sie die Objektform, um IDs und Tags zu kombinieren oder um auszuschließen.
			</p>
			<p>
				Ein Array kann Regel-IDs und Tags nicht mischen. Jeder Wert muss eine Regel (eingebaut, Composite oder eine aus <code>engineOptions.customRules</code>) oder einen Tag benennen. Alles andere wirft einen Fehler, damit ein Tippfehler nicht unbemerkt jede Regel oder keine ausführt.
			</p>
			<DataTable
				label="Felder von runOnly"
				rowKey="field"
				columns={[
					{ key: "field", label: "Feld", width: "22%" },
					{ key: "type", label: "Typ", width: "16%" },
					{ key: "meaning", label: "Bedeutung", wrap: true },
				]}
				rows={[
					{
						field: <code>wcag</code>,
						type: <code>{"{ version, level }"}</code>,
						meaning: "Ein WCAG-Konformitätsziel: die Regeln für die Kriterien dieser Version auf dieser Stufe und darunter. Siehe „Auswahl nach WCAG-Ziel“ oben.",
					},
					{
						field: <code>bestPractices</code>,
						type: <code>boolean</code>,
						meaning: "true ergänzt die Best-Practice-Regeln. Siehe „Best Practices ergänzen“ oben.",
					},
					{ field: <code>includeRuleIds</code>, type: <code>string[]</code>, meaning: "Nur diese Regel-IDs ausführen (bei einer zusammengesetzten ID zusätzlich ihre atomaren Kindregeln)." },
					{ field: <code>excludeRuleIds</code>, type: <code>string[]</code>, meaning: "Diese nie ausführen; wird nach dem Einschließen angewendet." },
					{
						field: (
							<>
								<code>includeTestIds</code> / <code>excludeTestIds</code>
							</>
						),
						type: <code>string[]</code>,
						meaning: "Gleicher Abgleich wie oben. Als eigenes Feld geführt, weil Regeln intern „Tests“ heißen (die atomare ausführbare Einheit); funktional derzeit identisch mit includeRuleIds/excludeRuleIds.",
					},
					{ field: <code>tags</code>, type: <code>string[]</code>, meaning: "Nur Regeln ausführen, die mindestens eines dieser Tags tragen (z. B. wcag412, wcag2aa, best-practice)." },
					{ field: <code>excludeTags</code>, type: <code>string[]</code>, meaning: "Regeln mit einem dieser Tags nie ausführen; wird nach dem Einschließen angewendet." },
					{
						field: <code>includeMode</code>,
						type: (
							<>
								<code>'and'</code> | <code>'or'</code>
							</>
						),
						meaning: "Wenn sowohl ein ID-Include als auch ein Tag-Include angegeben ist: 'and' (Standard) verlangt, dass eine Regel beide erfüllt; 'or' führt eine Regel aus, wenn sie eines davon erfüllt. Irrelevant, wenn Sie nur eine Dimension verwenden.",
					},
				]}
			/>
			<p>
				Jedes dieser Felder akzeptiert entweder ein Array oder einen kommagetrennten String, passend zur <code>engineOptions</code>-Form weiter unten. <code>includeRuleIds: 'img-alt-present, button-name-present'</code> und <code>includeRuleIds: ['img-alt-present', 'button-name-present']</code> sind gleichwertig.
			</p>
			<p>
				Namen werden geprüft, hier und in <code>engineOptions.rules</code>/<code>.tags</code> weiter unten:
			</p>
			<ul>
				<li>
					Eine Include-Liste (<code>includeRuleIds</code>, <code>includeTestIds</code>, <code>tags</code>, das ältere <code>values</code>, <code>rules.include</code>, <code>tags.include</code>), in der kein Wert eine Regel oder einen Tag benennt, wirft einen Fehler. Er hat <code>code: 'INVALID_RUN_ONLY'</code> und eine Meldung, die das Feld und die Werte nennt: Eine solche Liste würde nichts auswählen, und ein Lauf ohne Regeln liest sich wie ein Scan ohne Befunde.
				</li>
				<li>
					Ein Tag ist bekannt, wenn eine Regel oder eine Zusammenfassung es trägt. Das Tag einer Norm ist also bekannt, auch wenn nur ihre Zusammenfassungen es tragen.
				</li>
				<li>
					Ein Wert, der nichts benennt, neben anderen, die etwas benennen, oder in einer Exclude-Liste wird mit einem <code>console.warn</code> ignoriert.
				</li>
				<li>
					Eine Auswahl, deren Namen alle existieren, deren Teile sich aber gegenseitig aufheben, führt ebenfalls keine Regel aus: eine Regel, die zugleich eingeschlossen und ausgeschlossen ist, oder Regeln und Tags ohne gemeinsame Regel unter <code>includeMode: 'and'</code>. Der Scan warnt und nennt die Teile, und unter <code>strictOptions</code> wirft er <code>INVALID_RUN_ONLY</code>.
				</li>
				<li>
					<code>includeMode</code> ist <code>'and'</code> oder <code>'or'</code>. Ein anderer Wert wird als <code>'and'</code> gelesen, mit einer Warnung, und wirft unter <code>strictOptions</code> einen Fehler. In einem Browser-Binding setzt ihn <code>.includeMode('or')</code>.
				</li>
			</ul>
			<p>
				Die neun WCAG-Tags für Version und Stufe, <code>wcag2a</code> bis <code>wcag22aaa</code>, sind immer bekannt, ob eine Regel eines davon trägt oder nicht. Einige tragen derzeit keine (<code>wcag21aaa</code>, <code>wcag22a</code>, <code>wcag22aaa</code>): Für ihre Kriterien gibt es keine automatische Regel, und das ist kein Tippfehler. In einer Include-Liste neben anderen Werten wird ein solches Tag mit einem <code>console.info</code> vermerkt, nicht mit einer Warnung:
			</p>
			<CodeBlock
				lines={['[surea11y] runOnly.tags: no rules for WCAG 2.2 Level A ("wcag22a"); its criteria need manual review.']}
			/>
			<p>
				<code>engineOptions.logUntestedWcag: false</code> lässt diese Zeile weg. Ist jeder Wert einer Include-Liste ein solches Tag, würde nichts laufen, daher wirft sie weiterhin <code>INVALID_RUN_ONLY</code> und sagt, warum. Neben einem <code>runOnly.wcag</code>-Ziel oder <code>bestPractices: true</code>, die eigene Regeln auswählen, wird es nur vermerkt. In einer Exclude-Liste bleibt es unbeachtet.
			</p>
			<p>
				Regel-IDs stehen ohne Präfix (kein Engine-Präfix), z. B. <code>'img-alt-present'</code>. Aus Gründen der Abwärtskompatibilität akzeptiert der Abgleich auch eine ältere, mit <code>a11ycore-</code> präfixierte Form derselben ID (<code>'a11ycore-img-alt-present'</code>).
			</p>
			<p>
				IDs werden wie Tags unabhängig von Groß- und Kleinschreibung abgeglichen: <code>'IMG-ALT-PRESENT'</code> wählt <code>img-alt-present</code> aus. Das gilt in jeder Liste, die Regeln nennt: <code>runOnly</code> in jeder Form, <code>engineOptions.rules</code> und <code>engineOptions.tests</code>, Ein- und Ausschluss. Keine zwei Regeln haben IDs, die sich nur in der Schreibweise unterscheiden, so kann das nicht die falsche auswählen.
			</p>
			<p>
				Als gesamter <code>runOnly</code>-Wert wird außerdem die <strong><code>{"{ type, values }"}</code>-Form</strong> akzeptiert:
			</p>
			<ul>
				<li>
					<code>{"{ type: 'tag', values: ['wcag2a', 'wcag2aa'] }"}</code> ist <code>{"{ tags: ['wcag2a', 'wcag2aa'] }"}</code>, und <code>{"{ type: 'rule', values: ['img-alt-present'] }"}</code> ist <code>{"{ includeRuleIds: ['img-alt-present'] }"}</code>. <code>'tags'</code> und <code>'rules'</code> funktionieren auch.
				</li>
				<li>
					<code>values</code> kann ein kommagetrennter String sein, und seine Namen werden wie alle Regel-IDs oder Tags geprüft. Die anderen Schlüssel daneben (<code>excludeTags</code>, <code>excludeRuleIds</code>...) gelten weiterhin.
				</li>
				<li>
					Ein <code>Set</code> von Namen wird als die Liste gelesen, die es enthält.
				</li>
				<li>
					Ein Schlüssel, den die Objektform nicht liest, neben solchen, die sie liest, wird mit einer Warnung ignoriert. <code>includeTestIds</code> und <code>excludeTestIds</code> werden wie <code>includeRuleIds</code> geprüft.
				</li>
				<li>
					Eine Composite-ID darf das alte Präfix <code>a11ycore-</code> der Engine tragen, wie eine Regel-ID.
				</li>
			</ul>
			<p>
				Jeder andere <code>type</code> wirft <code>INVALID_RUN_ONLY</code>. Ebenso ein <code>runOnly</code>, das eine Zahl oder ein Boolean ist, oder ein Objekt, von dessen Keys die Engine keinen liest (<code>{"{ includeRuleId: [...] }"}</code>).
			</p>
			<p>
				Ein leeres Objekt (<code>{"{}"}</code>) bedeutet weiterhin die Standardauswahl. Ebenso eine leere Regel- oder Tag-Liste (<code>[]</code>, <code>''</code>, ein leeres <code>Set</code>, <code>{"{ type: 'rule', values: [] }"}</code>, <code>{"{ tags: [] }"}</code>, <code>{"{ includeRuleIds: [] }"}</code>) und ein <code>type</code> ohne <code>values</code> (<code>{"{ type: 'tag' }"}</code>).
			</p>
			<p>
				Bei einer leeren Liste sagt der Scan es, da eine Liste, die ein Filter erstellt hat, versehentlich leer sein kann: <code>[surea11y] runOnly.values is an empty list: it selects no rule, so every rule runs.</code>
			</p>
			<p>
				Dasselbe gilt für eine leere Include-Liste in <code>engineOptions.rules</code>, <code>.tags</code> oder <code>.tests</code> (<code>rules: []</code>, <code>tags: []</code>, <code>{"tags: { include: [] }"}</code>), wenn <code>runOnly</code> keinen Filter hat. Unter <code>strictOptions</code> wirft jeder dieser Fälle <code>INVALID_ENGINE_OPTIONS</code>. Core 1.18.0 und später.
			</p>

			<h3 id="which-criteria-a-scan-reports">Welche Kriterien ein Scan meldet</h3>
			<p>
				Ein Scan meldet die Zusammenfassung eines Kriteriums (<code>rulesResults</code>), wenn die Auswahl sie auswählt: ein WCAG-Ziel oder ein Tag für Version und Stufe, ein Profil, die eigene ID der Zusammenfassung oder gar keine Auswahl. Außerdem meldet er die Zusammenfassung jedes Kriteriums, das eine von der Auswahl <strong>eigens benannte</strong> Regel prüft, wenn diese Regel gelaufen ist:
			</p>
			<ul>
				<li>
					über ihre ID (<code>includeRuleIds</code>, <code>includeTestIds</code>, <code>rules.include</code> oder die eigene Regelliste eines Profils),
				</li>
				<li>
					über ein Tag, das kein WCAG-Tag ist (das einer eigenen Regel, eines Packs oder einer Norm). Die Tags der WCAG sind die Tags für Version und Stufe, die Kriteriums-Tags wie <code>wcag244</code> und <code>wcag22-removed</code>; ein eigenes Tag wie <code>wcagteam</code> ist also keines,
				</li>
				<li>
					über <code>optInRules</code> oder
				</li>
				<li>
					als Best-Practice-Regel (<code>bestPractices</code>).
				</li>
			</ul>
			<p>
				Eine Regel, die das Profil einer Norm nur ausführt, weil ihre Norm sie zuordnet (<code>mappedRules</code>), ist für diese Norm benannt, nicht eigens. Sie ergänzt die Anforderungen der Norm und keines ihrer WCAG-Kriterien. Ein Profil, das nur ausführt, was seine Norm verlangt, meldet also nur diese Norm (siehe <a href="/configuration/packs/#profiles">Packs</a>). Eine Regel, die seine <code>rules</code>-Liste nennt, ergänzt auch ihre WCAG-Kriterien.
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"// The unnamed link fails link-name-present, and with it 2.4.4 and 4.1.2:",
					"runDomRulesInPage(url, null, {}, { includeRuleIds: ['link-name-present'] });",
					"// rulesResults: wcag-2.4.4-link-purpose-in-context: fail, wcag-4.1.2-name: fail",
				]}
			/>
			<dl>
				<dt>Das Ergebnis ist das der Zusammenfassung</dt>
				<dd>
					Eine fehlschlagende Regel lässt das Kriterium fehlschlagen. Eine bestandene Regel lässt es nicht bestehen, wenn der Scan die übrigen Regeln des Kriteriums weggelassen hat. Es ist <code>cantTell</code>, mit <code>reasonCode</code> <code>composite.rollup.cantTell.notSelectedChild</code>, und jede Regel, die der Scan nicht ausgewählt hat, steht unter den Beitragenden als <code>missing</code> mit <code>notSelected: true</code>.
				</dd>
				<dd>
					Sind alle ausgewählt und bestanden, bleibt ein WCAG-Kriterium dennoch <code>cantTell</code> (<code>composite.rollup.cantTell.partialCheck</code>): Die Regeln noch keines Kriteriums prüfen alles, was es verlangt (siehe <a href="/conformance/wcag-mapping/">WCAG-Konformitätszuordnung</a>). Der HTML-Bericht zeigt darunter „Teilweise geprüft: 1 von 2 Prüfungen war für diesen Scan nicht ausgewählt“. Siehe <a href="/results-reports/output-schema/#partly-checked">„Teilweise geprüft“ im Ausgabeschema</a>.
				</dd>
				<dt>Ein Kriteriums-Tag benennt sein eigenes Kriterium</dt>
				<dd>
					<code>tags: ['wcag244']</code> meldet 2.4.4, nicht die anderen Kriterien, die seine Regeln prüfen (4.1.2 bei <code>link-name-present</code>).
				</dd>
				<dd>
					Eine Regel, die über die ID einer Zusammenfassung, ein WCAG-Ziel, ein Tag für Version oder Stufe oder ein WCAG-Profil hinzukommt, ergänzt kein Kriterium: Dort benennt die Auswahl die Kriterien bereits.
				</dd>
				<dt>WCAG-Version und -Stufe des Laufs gelten</dt>
				<dd>
					Ein Kriterium kommt nur hinzu, wenn es in <code>engine.wcagVersion</code> gilt: <code>duplicate-id</code> allein ergänzt unter 2.2 kein 4.1.1, unter <code>wcagVersion: '2.1'</code> schon.
				</dd>
				<dd>
					Es muss außerdem auf der Stufe des Laufs oder darunter liegen, wie bei einem Ziel. Diese Stufe ist <code>engineOptions.wcagLevel</code>, wenn angegeben (nächster Abschnitt), sonst die Stufe, die die Auswahl vorgibt (<code>runOnly.wcag.level</code> oder die Tags für Version und Stufe neben den Regel-IDs). Gibt es keines von beiden, wird jede Stufe gemeldet.
				</dd>
				<dt>Ausschlüsse gelten</dt>
				<dd>
					Eine Zusammenfassung, die die Auswahl ausschließt (<code>{"excludeRuleIds: ['wcag-4.1.2-name']"}</code> oder ein Tag), kommt nicht hinzu. Eine Regel, die Sie ausgeschlossen haben, gilt als nicht ausgewählt. Eine Regel, die ein Profil ausschließt, schränkt das Kriterium ein: Sie ist <code>missing</code> ohne <code>notSelected</code>, und ein Kriterium, auf das das Profil verzichtet, kommt nie hinzu.
				</dd>
				<dt>Die eigenen Zusammenfassungen einer Norm</dt>
				<dd>
					Sie kommen ebenso hinzu, eine pro Anforderung, aber nur, solange die Norm im Spiel ist: Das angewendete Profil zielt auf sie, die Auswahl nennt ihr Tag, oder <code>optInRules</code> schaltet sie frei. Ein WCAG-Scan zeigt nie die Anforderungen einer Norm, nach der niemand gefragt hat. Ein Profil ohne Wirkung und <code>mappings</code> allein bringen keine Norm ins Spiel.
				</dd>
				<dd>
					Unter ihrem Profil kommt nur die Version des Profils hinzu. Freigeschaltet ohne Profil kommt jede Version hinzu, so wie ein über ihr Tag ausgewählter Scan sie meldet. Das gilt für eine Norm oder Checkliste aus einem Pack wie für eine eingebaute: Ein Checklistenprofil, das seine Regeln nennt (<code>tags: []</code>, <code>{"rules: [...]"}</code>), erhält deren WCAG-Kriterien und seine eigenen Punkte.
				</dd>
				<dt>Die Liste vor dem Scan</dt>
				<dd>
					<code>getRulesForRunOnly(runOnly, engineOptions)</code> listet die Zusammenfassungen, die ein Scan mit dieser Auswahl und diesen Optionen meldet, die hinzugekommenen eingeschlossen, als Einträge von <code>getRulesCatalog</code>. Sie ermittelt sie mit dem eigenen Zusammenfassungsschritt des Scans, sodass beide übereinstimmen. <code>getChecksForRunOnly</code> listet die Regeln.
				</dd>
				<dd>
					<code>getRulesCatalog(engineOptions)</code> listet jede Zusammenfassung, die die Optionen verfügbar machen, unabhängig von der Auswahl. Ein Tool kann so festhalten, was ein Scan prüft, bevor es ihn ausführt. Die Builder der Browser-Bindings liefern dieselben Listen als <code>plannedChecks()</code> und <code>plannedCriteria()</code>.
				</dd>
			</dl>

			<h3 id="giving-the-level-of-a-scan-that-names-checks-wcaglevel">
				Die Stufe eines Scans angeben, der Prüfungen benennt (<code>wcagLevel</code>)
			</h3>
			<p>
				Ein Scan, der als WCAG 2.2 AA gemeint ist und nur einige Prüfungen ausführt, benennt diese und gibt die Version in <code>engineOptions.wcagVersion</code> an. Damit ist keine Stufe gesagt, also werden die Kriterien dieser Prüfungen auf jeder Stufe gemeldet: <code>contrast-computable</code> prüft 1.4.3 (AA) und 1.4.6 (AAA), und beide werden gemeldet. <code>engineOptions.wcagLevel</code> gibt die Stufe an:
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"// Only the contrast checks of a WCAG 2.2 AA scan: 1.4.3 is reported, 1.4.6 is not.",
					"runDomRulesInPage(url, null,",
					"  { wcagVersion: '2.2', wcagLevel: 'AA' },",
					"  { includeRuleIds: ['contrast-computable'] });",
				]}
			/>
			<dl>
				<dt>Werte</dt>
				<dd>
					<code>'A'</code>, <code>'AA'</code> oder <code>'AAA'</code>, in beliebiger Schreibweise. Ein anderer Wert wird mit einem <code>console.warn</code> ignoriert (<code>engineOptions.wcagLevel: ignoring "AA+"; use "A", "AA" or "AAA". ...</code>) und wirft unter <code>strictOptions</code> <code>INVALID_ENGINE_OPTIONS</code>.
				</dd>
				<dd>
					Der Lauf meldet eine gültige Stufe als <code>engine.wcagLevel</code>, geschrieben als <code>'A'</code>, <code>'AA'</code> oder <code>'AAA'</code>. Ohne die Option ist <code>engine.wcagLevel</code> die Stufe, die sich aus der Auswahl ergibt, und fehlt, wenn sich keine ergibt.
				</dd>
				<dt>Sie entscheidet, was gemeldet wird, nie, was läuft</dt>
				<dd>
					Was läuft, entscheidet die Auswahl, wie ohne die Option. Eine Prüfung oberhalb der Stufe, die die Auswahl benennt, läuft weiterhin und meldet ihr eigenes Ergebnis; nur ihre Kriterien oberhalb der Stufe fehlen in <code>rulesResults</code>.
				</dd>
				<dt>Sie gilt für jede WCAG-Zusammenfassung, nicht nur für die Kriterien, die für benannte Prüfungen hinzukommen</dt>
				<dd>
					<code>wcagLevel: 'AA'</code> bei einem vollständigen Scan, einem Profil oder einer Tag-Auswahl lässt die AAA-Kriterien aus <code>rulesResults</code> weg, während ihre Prüfungen weiterhin laufen und in <code>checksResults</code> melden.
				</dd>
				<dd>
					Das unterscheidet sie von <code>wcagVersion</code>, das nie eine Zusammenfassung entfernt, die die Auswahl auswählt: Ein 2.2-Scan meldet weiterhin 4.1.1, mit seinen Regeln zu <code>cantTell</code> umgewandelt.
				</dd>
				<dt>Sie hat Vorrang vor der Stufe, die sich aus der Auswahl ergibt</dt>
				<dd>
					Diese Stufe ist <code>runOnly.wcag.level</code> oder die höchste Stufe, die ihre Tags für Version und Stufe nennen. Ebenso hat ein explizites <code>wcagVersion</code> Vorrang vor der Version, die sich aus ihnen ergibt. Vor einem Widerspruch zwischen beiden wird nicht gewarnt, ebenso wenig wie zwischen <code>wcagVersion</code> und der Version eines Ziels; <code>engine.wcagLevel</code> zeigt die Stufe, nach der die Kriterien gefiltert wurden.
				</dd>
				<dt>Eine per ID benannte Zusammenfassung wird wie benannt gemeldet</dt>
				<dd>
					<code>{"includeRuleIds: ['wcag-1.4.6-contrast-enhanced']"}</code> mit <code>wcagLevel: 'AA'</code> meldet 1.4.6: Die Option sagt, welche Kriterien gemeldet werden, nicht, dass eines wegfällt, nach dem Sie gefragt haben. Eine Stufe, die sich aus den eigenen Tags der Auswahl ergibt, filtert eine benannte Zusammenfassung weiterhin, wie ohne die Option.
				</dd>
				<dt>Die eigenen Zusammenfassungen einer Norm</dt>
				<dd>
					Sie haben keine WCAG-Stufe und werden von ihr nicht gefiltert. Das Profil eines Packs kann keine Stufe angeben (seine Tags ergeben eine); wer es aufruft, kann <code>wcagLevel</code> übergeben.
				</dd>
				<dt>Die Liste vor dem Scan</dt>
				<dd>
					<code>getRulesForRunOnly(runOnly, engineOptions)</code> berücksichtigt sie, listet also, was der Scan meldet. Sie warnt bei einer ungültigen Stufe wie der Scan oder wirft unter <code>strictOptions</code> einen Fehler.
				</dd>
			</dl>
			<p>
				Ohne die Option ergeben auch Tags für Version und Stufe neben den Regel-IDs eine Stufe, denn der Standard <code>includeMode: 'and'</code> behält die benannten Regeln, die eines davon tragen. <code>{"{ includeRuleIds: ['contrast-computable'], tags: wcagTags('2.2') }"}</code> führt <code>contrast-computable</code> aus und meldet nur 1.4.3.
			</p>
			<p>
				Die Tags entscheiden aber auch, was läuft. Eine benannte Regel ohne WCAG-Tag (eine Best-Practice-Regel wie <code>region</code>, eine eigene Regel ohne WCAG-Tags) oder eine, die nur AAA-Kriterien prüft, fällt aus dem Lauf. Ein Tag für Version und Stufe, das keine Regel trägt (<code>wcag22a</code>), wird mit einem <code>console.info</code> vermerkt.
			</p>
			<p>
				<code>wcagLevel</code> gibt die Stufe an, ohne zu ändern, was läuft. In einem Browser-Binding setzt sie die Builder-Methode <code>.wcagLevel('AA')</code>.
			</p>

			<h3 id="filtering-by-wcag-version">Filtern nach WCAG-Version (2.0, 2.1, 2.2)</h3>
			<p>Jede Regel und jede zusammengesetzte Regel trägt genau ein Level-Tag für ihre WCAG-Ursprungsversion:</p>
			<ul>
				<li>
					<code>wcag2a</code>/<code>wcag2aa</code>/<code>wcag2aaa</code> für ein Erfolgskriterium, das schon zur Basis von WCAG 2.0 gehört;
				</li>
				<li>
					<code>wcag21a</code>/<code>wcag21aa</code>/<code>wcag21aaa</code> für eines, das mit WCAG 2.1 neu hinzukam (z. B. <code>1.3.5</code> <span lang="en">Identify Input Purpose</span>);
				</li>
				<li>
					<code>wcag22a</code>/<code>wcag22aa</code>/<code>wcag22aaa</code> für eines, das mit WCAG 2.2 neu hinzukam (z. B. <code>2.5.8</code> <span lang="en">Target Size Minimum</span>).
				</li>
			</ul>
			<p>
				Eine Regel erhält <strong>nur</strong> das Tag der tatsächlichen Ursprungsversion ihres Kriteriums. Ein in 2.1 eingeführtes Kriterium trägt nie zusätzlich <code>wcag2aa</code>, da es bei einem Konformitätsziel WCAG 2.0 gar nicht existiert.
			</p>
			<p>
				<code>runOnly.wcag</code> wählt ein Konformitätsziel in einem einzigen Feld aus (<a href="#selecting-by-wcag-target-runonlywcag">oben</a>) und lässt 4.1.1 unter 2.2 weg. Mit Tags wählen Sie, da die Versionen kumulativ sind (2.1 = 2.0 + Neues; 2.2 = 2.0 + 2.1 + Neues), ein Konformitätsziel für eine WCAG-Version durch Kombinieren von Tag-Sets aus. Den Rest erledigt der ODER-Abgleich der Engine auf <code>tags</code> (ein einziger Treffer schließt die Regel ein):
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"// WCAG 2.0 AA only (excludes every 2.1/2.2-introduced SC, even at level AA):",
					"{ tags: ['wcag2a', 'wcag2aa'] }",
					"",
					"// WCAG 2.1 AA conformance (2.0 baseline + everything 2.1 added, both at A and AA):",
					"{ tags: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'] }",
					"",
					"// WCAG 2.2 AA conformance (2.0 baseline + 2.1 additions + 2.2 additions):",
					"{ tags: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22a', 'wcag22aa'] }",
					"",
					"// Just the SCs 2.2 introduced, nothing else:",
					"{ tags: ['wcag22a', 'wcag22aa', 'wcag22aaa'] }",
				]}
			/>
			<p>
				<strong>Ein Kriterium geht den umgekehrten Weg.</strong> WCAG 2.2 hat Erfolgskriterium 4.1.1 „Syntaxanalyse“ entfernt, das einzige Kriterium, das je gestrichen statt hinzugefügt wurde. Eine darauf abgebildete Regel trägt wie jede andere Basisregel ihr 2.0-Ursprungs-Tag (<code>wcag2a</code>) und zusätzlich <code>wcag22-removed</code>. Die obigen Versions-Tag-Sets schließen sie deshalb auch bei einem 2.2-Ziel ein, wo sie nicht hingehört.
			</p>
			<p>
				Sie müssen dafür nichts tun. Die Engine ermittelt für jeden Lauf eine <strong>WCAG-Zielversion</strong>. Ist dieses Ziel 2.2, kann eine Regel mit <code>wcag22-removed</code> kein <code>fail</code> melden. Ebenso wenig eine Regel, deren WCAG-Kriterien alle von 2.2 entfernt wurden, etwa eine eigene Regel oder die eines Packs, die nur auf 4.1.1 abgebildet ist, ohne den Tag.
			</p>
			<p>
				Eine solche Regel läuft weiterhin und meldet weiterhin jedes gefundene Vorkommen, aber ihr Ergebnis wird zu <code>cantTell</code> umgewandelt. Das Ergebnis enthält ein Feld <code>wcagVersionScope</code>, das den Grund nennt (siehe <a href="/results-reports/output-schema/">Ausgabeschema</a>). Nichts fällt stillschweigend weg, und ein 2.2-Lauf wird nicht durch ein Kriterium blockiert, das es in 2.2 nicht gibt.
			</p>
			<p id="parsing-errata">
				Bei einem 2.0- oder 2.1-Ziel gilt dasselbe. Die Errata des W3C von 2023 zu WCAG 2.0 und 2.1 werten 4.1.1 für Inhalte in HTML oder XML als immer erfüllt, daher fragt die Regel nach, statt fehlzuschlagen, und <code>wcagVersionScope.by</code> ist <code>"errata"</code>. Core 1.14.0 und später.
			</p>
			<p>
				Die einzige Ausnahme ist ein Profil, dessen Norm den Text von 4.1.1 beibehält, etwa <code>en301549-v3.2.1</code> (<code>keepsParsing</code> im Profil der Norm; siehe <a href="/configuration/packs/#profiles">Packs</a>). Dort kann eine doppelte id noch <code>fail</code> ergeben.
			</p>
			<p>Die Zielversion wird in dieser Reihenfolge ermittelt:</p>
			<ol>
				<li>
					<code>engineOptions.wcagVersion</code>: <code>'2.0'</code>, <code>'2.1'</code> oder <code>'2.2'</code>, sofern Sie es setzen.
				</li>
				<li>
					Das <code>wcagVersion</code> des Pack-Profils, das der Lauf anwendet, falls es eines nennt. Eine Norm auf Basis von WCAG 2.1, deren Profil nur die Regeln ausführt, die sie zuordnet, wählt kein WCAG-Tag aus und nennt die Version daher selbst. Es hat Vorrang vor der Version, die sich aus den eigenen Tags des Profils ergibt. Ein Profil ohne Wirkung (von einer eigenen Auswahl übersteuert) bringt keine Version mit.
				</li>
				<li>Die Version eines <code>runOnly.wcag</code>-Ziels.</li>
				<li>
					Die Versionsursprungs-Tags in Ihrem eigenen Filter. Ein Set, das bei <code>wcag21a</code>/<code>wcag21aa</code> endet, gilt als 2.1-Ziel, eines mit irgendeinem <code>wcag22*</code>-Tag als 2.2, eines nur mit <code>wcag2*</code>-Tags als 2.0. Nur diese neun Tags zählen: Ein Kriteriums-Tag (<code>wcag411</code>) oder <code>best-practice</code> sagt nichts über eine Version aus.
				</li>
				<li>
					Andernfalls <code>'2.2'</code>, das Standardziel dieser Engine.
				</li>
			</ol>
			<CodeBlock
				lang="js"
				lines={[
					"// Nothing to declare: a plain run already targets 2.2, so a duplicate id",
					"// comes back cantTell rather than fail.",
					"runDomRulesInPage(url, null, {}, null);",
					"",
					"// Conformance-testing against 2.1, where SC 4.1.1 still exists:",
					"runDomRulesInPage(url, null, { wcagVersion: '2.1' }, null);",
					"",
					"// Same thing, implied by the tag set — no extra option needed:",
					"runDomRulesInPage(url, null, {}, { tags: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'] });",
				]}
			/>
			<p>
				Die ermittelte Zielversion steht in jedem Ergebnis als <code>engine.wcagVersion</code>, sodass Sie prüfen können, welche ein Lauf tatsächlich verwendet hat.
			</p>
			<p>
				Wenn Sie die Regel unter 2.2 lieber gar nicht sehen möchten, schließen Sie sie ausdrücklich aus. Genau dafür ist das Tag da:
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"// WCAG 2.2 AA conformance, with the removed criterion left out entirely:",
					"{",
					"  tags: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22a', 'wcag22aa'],",
					"  excludeTags: ['wcag22-removed']",
					"}",
				]}
			/>
			<p>
				<code>duplicate-id</code> ist derzeit die einzige Regel mit diesem Tag. Bleibt sie drin, meldet sie weiterhin etwas Reales: Eine doppelte ID macht <code>&lt;label for&gt;</code>, Fragment-Links und <code>getElementById</code> kaputt, ganz gleich, was der Standard sagt. Es ist nur kein Konformitätsverstoß gegen 2.2.
			</p>

			<h3>Über <code>engineOptions</code> (ohne <code>runOnly</code>)</h3>
			<p>Dieselbe Filterung, ausgedrückt als kommagetrennte Strings (oder Arrays) innerhalb von <code>engineOptions</code>:</p>
			<CodeBlock
				lang="js"
				lines={[
					"runDomRulesInPage(url, null, {",
					"  rules: { include: 'img-alt-present, button-name-present', exclude: 'region' },",
					"  tags: { include: 'wcag412', exclude: 'best-practice' },",
					"  includeMode: 'and'",
					"}, null);",
				]}
			/>
			<p>
				<code>rules.include</code>/<code>.exclude</code>, <code>tags.include</code>/<code>.exclude</code>, <code>tests.include</code>/<code>.exclude</code> (Alias von <code>rules</code>) und <code>includeMode</code> auf oberster Ebene entsprechen genau den <code>runOnly</code>-Feldern oben. Kommagetrennte Strings werden automatisch getrimmt, dedupliziert und von leeren Einträgen befreit. Eine einfache Liste oder ein String, etwa <code>rules: ['img-alt-present']</code>, wird als Include-Liste gelesen.
			</p>

			<h2><code>engineOptions</code>: der Rest</h2>
			<CodeBlock
				lang="js"
				lines={[
					"const engineOptions = {",
					"  strictOptions: false,            // default false — true throws on an unknown option or a value of the wrong type",
					"  locale: 'en',                    // default 'en'; de-DE falls back to de, then to en per string",
					"  wcagVersion: '2.2',              // default '2.2' — the conformance target",
					"  wcagLevel: 'AA',                 // optional — the level of the criteria reported",
					"  profile: 'wcag22-aa',            // optional — a named conformance target, or a list of them",
					"  mappings: ['en301549'],          // optional — standards besides WCAG to name on each result",
					"  optInRules: 'all',               // optional — also run rules other standards add beyond WCAG",
					"  messages: { de: { /* key: text */ } },  // optional caller-supplied dictionaries; win over built-in ones",
					"  includeHiddenElements: false,    // default false — set true to evaluate hidden/collapsed subtrees too",
					"  includeShadowDom: true,          // default true — opt OUT with false to skip open shadow roots",
					"  fragment: false,                 // default false — set true when the scan target isn't a real page",
					"  embeddedAriaHidden: false,       // default false — a frame's document shown under aria-hidden=\"true\"",
					"  embeddedInert: false,            // default false — a frame's document shown under [inert]",
					"  topLevelDocument: true,          // optional — unset, a document shown in a frame is no page of its own",
					"  assumeModal: false,              // default false — under jsdom, take an open <dialog aria-modal=\"true\"> as modal",
					"  excludeSelectors: ['#cookie-banner', '.third-party-widget'],  // array or comma-separated string",
					"  styleSheetTexts: [{ href: 'https://cdn.example/site.css', text: '/* its CSS */' }],  // sheets the page can't read",
					"  timestamp: '2026-07-20T12:00:00Z',  // optional — engine has no built-in clock",
					"  perfStats: false,                // default false — internal timing counters, debug-only shape",
					"  profileRules: false,             // default false — per-rule timings; needs perfStats",
					"  timeBudgetMs: undefined,         // optional — once the scan has spent this many ms, it starts no more rules (see below)",
					"",
					"  contrast: {",
					"    mode: 'strictConformance',     // 'strictConformance' (default) | 'auditorAssist'",
					"    rootCanvasFallback: '#ffffff', // a canvas to measure on in place of the page's own; unset, the page's color scheme gives it",
					"    rootCanvasFallbackSet: true    // echoed on each result: whether rootCanvasFallback was given; read back, false means the default",
					"  },",
					"  visibilityMode: undefined,       // 'styleOnly' | 'styleAndGeometry'; unset: geometry with a layout, else styles",
					"",
					"  policyContract: 'a11y',          // 'a11y' (default) | 'generic' | inline contract object",
					"  policy: {                        // optional overrides on top of policyContract",
					"    coerceManualFailToCantTell: true",
					"  },",
					"",
					"  output: {",
					"    includeSelector: true,         // set false to suppress auto-filled selectors",
					"    includeHtml: true,",
					"    detail: 'full',                // 'findings': pass/notApplicable results keep only rule, outcome, type",
					"    maxOccurrencesPerRule: undefined  // optional — keep at most this many occurrences per rule, the rest counted (see below)",
					"  },",
					"",
					"  rules: {",
					"    'some-rule-id': {",
					"      excludeSelectors: ['.some-noisy-widget']  // narrows candidates for THIS rule only",
					"    }",
					"  },",
					"",
					"  probes: { /* optional host-supplied evidence */ },",
					"",
					"  customRules: [ /* runtime-registered rules, see below */ ],",
					"  packs: [ /* rules and standards from outside core, see Packs */ ],",
					"",
					"  // Only read by runa11yCoreAcrossFrames. Ignored by runDomRulesInPage/runa11yCoreInPage.",
					"  pingWaitTime: 2000,              // ms to wait for a child frame to answer a ping",
					"  frameWaitTime: 60000             // ms to wait for a child frame's full scan result",
					"};",
				]}
			/>

			<h3>Was jede Option bewirkt</h3>
			<dl>
				<dt><code>strictOptions</code></dt>
				<dd>
					Standard <code>false</code>. <code>true</code> prüft vor dem Scan jede Option. Es wirft <code>INVALID_ENGINE_OPTIONS</code> bei einem Schlüssel, den die Engine nicht liest, oder bei einem Wert vom falschen Typ oder außerhalb seiner Menge. Siehe <a href="#catching-mistakes-in-the-options-strictoptions">„Fehler in den Optionen abfangen“</a> unten.
				</dd>

				<dt><code>locale</code></dt>
				<dd>
					Ein beliebiger String. Ein Code mit Subtag fällt zuerst auf seine Basissprache zurück, <code>de-DE</code> verwendet also <code>de</code>; gibt es die nicht, Englisch.
				</dd>
				<dd>
					Einzelne Strings fallen nach demselben Muster zurück: gewählte Locale → ihre Basissprache → <code>en</code> → der wörtliche englische Text der Regel. Auf jeder Stufe stehen Ihre <code>messages</code> vor dem eingebauten Wörterbuch. So behält <code>{"messages: { 'de-AT': { … } }"}</code> für die Strings, die es auslässt, das eingebaute Deutsch, und eine nur teilweise übersetzte Locale führt nie zu fehlendem Text.
				</dd>
				<dd>
					In den Strings selbst ist davon nichts zu sehen. Das Ergebnis meldet in <code>engine.locale</code>, was tatsächlich passiert ist: Prüfen Sie diesen Wert, wenn Sie wissen müssen, ob Sie die angeforderte Sprache bekommen haben. Siehe <a href="/configuration/locales/">Locales</a>.
				</dd>

				<dt><code>wcagVersion</code></dt>
				<dd>
					<code>'2.0'</code>, <code>'2.1'</code> oder <code>'2.2'</code>: gegen welche WCAG-Version der Lauf auf Konformität prüft. Standardmäßig gilt die Version, die das Pack-Profil des Laufs nennt (sein <code>wcagVersion</code>), sonst die Version, die sich aus Ihren Versionsursprungs-Tags ergibt, und <code>'2.2'</code>, wenn sich daraus keine ergibt.
				</dd>
				<dd>
					Sie ändert, welche Kriterien ein Scan meldet. Bei Erfolgskriterium 4.1.1 „Syntaxanalyse“ entscheidet sie außerdem, dass eine Regel mit dem Tag <code>wcag22-removed</code> kein <code>fail</code> ergeben kann: 4.1.1 wurde in 2.2 entfernt und ist in 2.0 und 2.1 laut deren Errata immer erfüllt. Die Ausnahme ist ein Profil, dessen Norm es beibehält, etwa <code>en301549-v3.2.1</code>. Siehe <a href="#filtering-by-wcag-version">„Filtern nach WCAG-Version“</a> oben.
				</dd>
				<dd>
					Jeder andere Wert, gleich welchen Typs (die Zahl <code>2.1</code>, <code>'3.0'</code>), wird mit einem <code>console.warn</code> ignoriert, das die Version nennt, auf die der Lauf stattdessen zielt.
				</dd>

				<dt><code>wcagLevel</code></dt>
				<dd>
					Optional: <code>'A'</code>, <code>'AA'</code> oder <code>'AAA'</code>, in beliebiger Schreibweise. Die WCAG-Stufe der Kriterien, die ein Lauf meldet. WCAG-Zusammenfassungen oberhalb davon fehlen in <code>rulesResults</code>, während ihre Regeln weiterhin laufen: Die Option ändert nie, was läuft.
				</dd>
				<dd>
					Sie hat Vorrang vor der Stufe, die sich aus der Auswahl ergibt; eine per ID benannte Zusammenfassung wird wie benannt gemeldet. Wird als <code>engine.wcagLevel</code> zurückgemeldet, das ohne die Option die Stufe enthält, die sich aus der Auswahl ergibt, falls es eine gibt. Jeder andere Wert wird mit einem <code>console.warn</code> ignoriert und wirft unter <code>strictOptions</code> einen Fehler. Siehe <a href="#giving-the-level-of-a-scan-that-names-checks-wcaglevel">„Die Stufe eines Scans angeben, der Prüfungen benennt“</a> oben.
				</dd>

				<dt><code>profile</code></dt>
				<dd>
					Optional: ein benanntes Konformitätsziel oder eine Liste davon, für einen Scan mehrerer Profile zugleich. Die Namen sind <code>'wcag20-a'</code>, <code>'wcag20-aa'</code>, <code>'wcag20-aaa'</code>, <code>'wcag21-a'</code>, <code>'wcag21-aa'</code>, <code>'wcag21-aaa'</code>, <code>'wcag22-a'</code>, <code>'wcag22-aa'</code>, <code>'wcag22-aaa'</code>, die veralteten <code>'en301549-v4.1.1'</code>, <code>'en301549-v3.2.1'</code> und <code>'section508'</code> oder die eines Packs.
				</dd>
				<dd>
					Wenn nichts anderes Regeln einschließt, wählt es sie über das passende Tag-Set aus, und das WCAG-Ziel ergibt sich aus diesen Tags. Es wird als <code>engine.profile</code> zurückgemeldet, wenn es gewirkt hat (bei einer Liste das erste, das gelaufen ist, mit allen in <code>engine.profiles</code>). Andernfalls wird es mit einer Konsolenwarnung ignoriert.
				</dd>
				<dd>
					Unter <code>strictOptions</code> wirft ein Name, den kein Profil hat, <code>INVALID_ENGINE_OPTIONS</code>, auch in einer Liste, mit einer Meldung, die die vorhandenen Profile nennt (auch in <code>knownProfiles</code> des Fehlers). Ohne Profil würde der Scan jede Regel ausführen.
				</dd>
				<dd>
					Ein Eintrag einer Liste, der kein Name ist (eine leere Stelle, <code>null</code>, eine Zahl oder ein leerer String wie <code>''</code>), wird mit einer Warnung ignoriert. Ebenso ein leer angegebenes Profil, als <code>''</code> oder <code>[]</code>. Beide werfen unter <code>strictOptions</code> <code>INVALID_ENGINE_OPTIONS</code>. Siehe <a href="#conformance-profiles">„Konformitätsprofile“</a> oben.
				</dd>

				<dt><code>mappings</code></dt>
				<dd>
					Optionale Normen neben WCAG, deren Anforderungen <code>meta.normativeMappings</code> nennt: <code>'en301549'</code>, <code>'en301549:V3.2.1'</code> oder <code>'en301549:V4.1.1'</code> oder der Schlüssel der Norm eines Packs, als Array oder kommagetrennter String.
				</dd>
				<dd>
					Standardmäßig keine, sodass Ergebnisse nur WCAG nennen; ein EN-301-549-Profil fügt seine eigene Version hinzu. Wird als <code>engine.mappings</code> zurückgemeldet, wenn eine greift. Siehe <a href="#other-standards-mappings">„Andere Normen“</a> oben.
				</dd>

				<dt><code>logUntestedWcag</code></dt>
				<dd>
					Standard <code>true</code>. <code>false</code> lässt den Hinweis über <code>console.info</code> weg, der zu einem WCAG-Tag für Version und Stufe erscheint, das keine Regel trägt (<code>wcag22a</code>), wenn es in einer Einschlussliste neben anderen steht. Siehe <a href="#via-runonly-4th-argument">„Über runOnly“</a> oben.
				</dd>

				<dt><code>optInRules</code></dt>
				<dd>
					Optional: <code>'all'</code> oder eine Liste von Opt-in-Regel-Tags, als Array oder kommagetrennter String. Schaltet diese Regeln außerhalb des Profils ihrer Norm frei; die übrige Auswahl entscheidet weiterhin, was läuft.
				</dd>
				<dd>
					Wird als <code>engine.optInRules</code> zurückgemeldet, wenn es eine Regel ausgeführt hat, die die Auswahl sonst nicht ausgeführt hätte. Unbekannte Tags werden mit einer Konsolenwarnung ignoriert. Siehe <a href="#running-every-rule-optinrules">„Alle Regeln ausführen“</a> oben.
				</dd>

				<dt><code>messages</code></dt>
				<dd>
					Optional <code>{"{ [locale]: { key: text } }"}</code>. Wird vor den eigenen Tabellen der Engine geprüft und kann so einzelne Strings überschreiben oder eine Sprache liefern, die der Build nicht mitbringt. Keys, die Sie weglassen, fallen normal zurück; eine teilweise Überschreibung ist also kein Problem.
				</dd>
				<dd>
					Auf diesem Weg erhält das eigenständige Browser-Bundle eine Locale-Zusatzdatei. Es ist auch die einzige Möglichkeit, ein Wörterbuch in einen Seitenkontext zu bringen, da der In-Page-Runner serialisiert wird und keine Dateien lesen kann.
				</dd>
				<dd>
					Anders als die übrigen Optionen wird es nicht im <code>engineOptions</code> jedes Ergebnisses zurückgegeben; <code>engine.locale</code> meldet das verwendete Wörterbuch. Siehe <a href="/configuration/locales/">Locales</a>.
				</dd>

				<dt><code>includeHiddenElements</code></dt>
				<dd>
					Standard <code>false</code>: Hilfsabfragen schließen Elemente aus, die durch strukturelle oder CSS-Mechanismen verborgen sind, samt ihren Nachfahren:
					<ul>
						<li><code>display:none</code> und <code>[hidden]</code>;</li>
						<li>ein geschlossenes <code>&lt;details&gt;</code>: alles außer seinem ersten <code>&lt;summary&gt;</code>, in jeder Tiefe;</li>
						<li>Inhalt mit <code>content-visibility:hidden</code> und <code>hidden="until-found"</code>;</li>
						<li>Inhalt in einem <code>[inert]</code>-Teilbaum, den Regeln zum Aussehen von Inhalt, etwa Kontrast und Textabstände, weiterhin beurteilen, da er gezeichnet wird;</li>
						<li>verborgene, nur zum Rendern dienende Host-Elemente.</li>
					</ul>
				</dd>
				<dd>
					<code>runa11yCoreAcrossFrames</code> scannt keinen Frame, der auf diese Weise verborgen ist. Setzen Sie <code>true</code>, um diese verborgenen bzw. eingeklappten Teilbäume in die Auswertung einzubeziehen (Legacy-Verhalten für statisches Markup).
				</dd>
				<dd>
					Das erweitert, was die gemeinsamen Abfragen liefern. Die meisten Regeln beurteilen dann trotzdem nur, was im Accessibility Tree steht, da ein verborgenes Element weder Namen noch Rolle hat, die sich prüfen ließen; für sie ändert sich also nichts. Wichtig ist es für Regeln zum Markup selbst, etwa eine fehlerhafte ID-Referenz.
				</dd>

				<dt><code>includeShadowDom</code></dt>
				<dd>
					Standard <code>true</code>: Regeln, die <code>helpers.queryAllSmart</code> verwenden, steigen in offene Shadow Roots ab. Setzen Sie <code>false</code>, um nur das Light DOM zu scannen.
				</dd>
				<dd>
					<strong>Geschlossene Shadow Roots sind in keinem Fall erreichbar</strong>: Keine DOM-API macht sie zugänglich. Bei einem Element, dessen Name von einem Custom Element ohne für die Engine lesbaren Inhalt stammen könnte, wird nachgefragt (<code>cantTell</code>, <code>name_closedContent</code>), statt es scheitern zu lassen. Das betrifft einen Button, Link, Menüeintrag, eine Option, einen Tab, Baumeintrag, ein summary oder einen Tooltip.
				</dd>

				<dt><code>fragment</code></dt>
				<dd>
					Standard <code>false</code>. Einige Regeln prüfen eine Eigenschaft, die es pro echter Seite genau einmal gibt: <code>page-title-present</code>, <code>html-lang-attr-present</code>, <code>html-xml-lang-mismatch</code>, <code>aria-hidden-body</code>, <code>css-orientation-lock</code>, <code>meta-refresh-no-exceptions</code>, <code>meta-refresh-timing-absent</code>, <code>meta-viewport-zoom-enabled</code>, <code>meta-viewport-large</code>, <code>page-title-patterns</code>, <code>region</code>, <code>bypass-blocks-present</code>, <code>landmark-one-main</code> und <code>page-has-heading-one</code>.
				</dd>
				<dd>
					Sie melden korrekt <code>notApplicable</code>, sobald <code>contextSelector</code> einen Lauf enger als das ganze Dokument eingegrenzt hat (<code>document.documentElement</code> gehört nicht zu den aufgelösten Wurzeln). Von einem eingegrenzten Teilbaum wurde nie erwartet, dass er ein eigenes <code>&lt;title&gt;</code>, <code>&lt;html lang&gt;</code> usw. mitbringt.
				</dd>
				<dd>
					Setzen Sie <code>fragment: true</code> für den Fall, den die Eingrenzung allein nicht erkennen kann: ein Scan-Ziel, das das <em>ganze</em> übergebene Dokument ist, aber nie eine echte Seite darstellen sollte, etwa ein für sich allein geparstes Komponenten-Snippet. Damit gilt dieselbe <code>notApplicable</code>-Sperre auch ohne Eingrenzung.
				</dd>
				<dd>
					Ein in einem Frame angezeigtes Dokument ist ebenfalls keine eigene Seite. <code>page-title-present</code>, <code>page-title-patterns</code>, <code>html-lang-attr-present</code>, <code>meta-viewport-zoom-enabled</code>, <code>meta-viewport-large</code>, <code>region</code>, <code>bypass-blocks-present</code>, <code>landmark-one-main</code> und <code>page-has-heading-one</code> sind darin <code>notApplicable</code>, was auch immer diese Option sagt, außer <code>topLevelDocument: true</code> (unten) sagt, dass es die Seite ist. Ab core 1.15.0.
				</dd>

				<dt><code>embeddedAriaHidden</code></dt>
				<dd>
					Standard <code>false</code>. <code>true</code> sagt, dass das Dokument in einem Frame unter <code>aria-hidden="true"</code> angezeigt wird, am <code>&lt;iframe&gt;</code> oder an einem Element darum. Jedes Element wird dann so gelesen wie aria-hidden-Inhalt: außerhalb des Accessibility Tree, abgesehen von dem, was das aufhebt.
				</dd>
				<dd>
					Regeln zu Namen und Rollen (<code>img-alt-present</code>, <code>button-name-present</code>, …) gelten dann nicht, die zu dem, was gesehen und bedient wird (Kontrast, Fokus, Tastatur), weiterhin.
				</dd>
				<dd>
					<code>runa11yCoreAcrossFrames</code> setzt sie für einen solchen Frame, und ein Binding, das Frames selbst scannt, setzt sie in den <code>engineOptions</code> dieses Frames. Der Fokus, den ein solcher Frame erhält, ist der Befund <code>aria-hidden-focus</code> der obersten Seite am <code>&lt;iframe&gt;</code>. Ab core 1.15.0.
				</dd>

				<dt><code>embeddedInert</code></dt>
				<dd>
					Standard <code>false</code>. <code>true</code> sagt, dass das Dokument in einem Frame unter <code>[inert]</code> angezeigt wird. Jedes Element wird so gelesen wie inerter Inhalt, außerhalb des Accessibility Tree und ohne Fokus anzunehmen, sodass nur die Regeln dazu, wie Inhalte aussehen (Kontrast, Textabstände), es beurteilen.
				</dd>
				<dd>
					<code>runa11yCoreAcrossFrames</code> setzt sie für einen solchen Frame. Es lässt einen Frame hinter einem offenen modalen Dialog weg, so wie einen verborgenen; ein Binding, das Frames selbst scannt, tut dasselbe. Ab core 1.15.0.
				</dd>

				<dt><code>topLevelDocument</code></dt>
				<dd>
					Standardmäßig nicht gesetzt: ob das Dokument eine eigene Seite ist. Nicht gesetzt ist es das, wenn es das Dokument des obersten Fensters ist. Ein in einem Frame angezeigtes Dokument ist keine eigene Seite, und die neun Regeln zur Seite, die der Eintrag <code>fragment</code> nennt, sind darin <code>notApplicable</code>.
				</dd>
				<dd>
					Ein Test-Runner, der die getestete Seite in einem eigenen Frame anzeigt, wie Cypress, setzt sie auf <code>true</code> (<code>@surea11y/cypress</code> erledigt das für Sie). <code>false</code> liest ein Dokument der obersten Ebene wie das eines Frames. <code>runa11yCoreAcrossFrames</code> gibt sie nicht an die Frames weiter, die es scannt. Ab core 1.15.0.
				</dd>

				<dt><code>assumeModal</code></dt>
				<dd>
					Standardmäßig <code>false</code>. Nur ein mit <code>showModal()</code> geöffneter <code>{"<dialog>"}</code> (einer, auf den <code>:modal</code> zutrifft) ist modal. Der Browser macht den Rest der Seite inert, und die Engine lässt ihn in jeder Regel weg und zählt nichts darin als fokussierbar.
				</dd>
				<dd>
					Ein mit dem Attribut <code>open</code> oder <code>show()</code> geöffneter Dialog ist nicht modal, auch mit <code>aria-modal="true"</code>. So erhält dasselbe Markup in jsdom und im Browser dieselben Ergebnisse.
				</dd>
				<dd>
					jsdom kann keinen modalen Dialog öffnen: Es hat kein <code>showModal()</code>. Ein Test dort, der <code>showModal()</code> nachbildet, indem er <code>open</code> und <code>aria-modal="true"</code> auf den Dialog setzt, setzt <code>assumeModal: true</code>, und ein solcher Dialog gilt dann als modal. Ein DOM, das einen modalen Dialog öffnen kann (jeder Browser), ignoriert die Option. Siehe <a href="/help/known-limitations/">Bekannte Einschränkungen</a>.
				</dd>

				<dt><code>excludeSelectors</code></dt>
				<dd>
					Elemente, auf die einer dieser Selektoren passt, erhalten von <strong>keiner</strong> Regel Befunde. Das umfasst ihre Nachfahren, was in ihren Shadow Roots liegt, und die Dokumente von Frames darunter. Nützlich für Cookie-Banner, Einbettungen von Drittanbietern oder bekanntermaßen auffällige Widgets, die Sie nicht kontrollieren.
				</dd>
				<dd>
					Sie bleiben trotzdem Teil der Seite. Eine Regel, die die Seite als Ganzes beurteilt, liest sie als Kontext: die Überschriftengliederung der Seite in <code>heading-order</code>, ihre Überschrift der ersten Ebene in <code>page-has-heading-one</code>, die Kopfzeile einer Tabelle in <code>td-has-header</code>, ihre Landmarks in <code>page-zones-landmark</code>. So erfindet das Ausschließen eines Website-Headers keine übersprungene Überschriftenebene und kein fehlendes <code>&lt;h1&gt;</code>, und in ihnen wird nichts gemeldet.
				</dd>
				<dd>
					Um etwas stattdessen nur von einer bestimmten Regel auszuschließen, verwenden Sie <code>rules[ruleId].excludeSelectors</code> weiter unten.
				</dd>
				<dd>
					Ein Array von Selektoren oder ein String mit einer Selektorliste: <code>'#cookie-banner, img:not(.a, .b)'</code> ist dasselbe wie <code>['#cookie-banner', 'img:not(.a, .b)']</code>, da der String nur an den Kommas zwischen Selektoren getrennt wird. Jeder Selektor gilt für sich: Einer, der kein gültiges CSS ist, schließt nichts aus, mit einem <code>console.warn</code>, und die anderen gelten weiterhin.
				</dd>
				<dd>
					Die Engine hält jede Regel daran, auch die eines Packs oder eine eigene. Ein Vorkommen, das eine Regel an einem ausgeschlossenen Element meldet, wird verworfen, und das Ergebnis sagt es (<code>excludedOccurrences</code>; siehe <a href="/results-reports/output-schema/#check-result">Ausgabeschema</a>). Core 1.18.0 und später.
				</dd>

				<dt><code>styleSheetTexts</code></dt>
				<dd>
					Der Text von Stylesheets, die die Seite nicht lesen kann, <code>{"[{ href, text }]"}</code>: ein Stylesheet von einem anderen Origin, mit seiner URL, und sein CSS. Die Regeln, die das CSS lesen (<code>css-orientation-lock</code>, <code>css-hidden-focus</code>, <code>css-focus-indicator-suppressed</code>), lesen ihn anstelle des Stylesheets. Das <code>engineOptions</code> jedes Ergebnisses gibt ihn als die hrefs der Stylesheets wieder, <code>{"[{ href }]"}</code>, ohne ihren Text.
				</dd>
				<dd>
					<code>preloadStyleSheets()</code> holt die, die ein Server freigibt, aus der Seite heraus, und <code>runa11yCoreInPageAsync</code> holt sie vor dem Scan. Ein Tool, das den Browser steuert, kann die übrigen von außen holen. Siehe <a href={`${core}/docs/INTEGRATION.md#style-sheets-from-another-origin`}>„Style sheets from another origin“</a> im Integrationsleitfaden von core auf GitHub. Ab core 1.14.0.
				</dd>

				<dt><code>timestamp</code></dt>
				<dd>
					Wird unverändert in das Feld <code>timestamp</code> auf oberster Ebene des Ergebnisses übernommen. Die Engine erzeugt selbst keinen: Sie ist bewusst deterministisch.
				</dd>
				<dd>
					Ein Wert, der kein String ist (ein <code>Date</code>, eine Zahl), oder Text, der kein Datum mit Uhrzeit nach ISO 8601 ist (<code>'yesterday'</code>, ein Datum allein wie <code>'2026-01-01'</code> oder ein leeres <code>''</code>), wird mit einem <code>console.warn</code> ignoriert. Unter <code>strictOptions</code> wirft er <code>INVALID_ENGINE_OPTIONS</code>. Übergeben Sie <code>new Date().toISOString()</code>.
				</dd>

				<dt><code>contrast.mode</code></dt>
				<dd>
					<code>strictConformance</code> (Standard): Kontrastregeln bleiben stumm (<code>notApplicable</code>/Überspringen), sobald sich der tatsächlich gerenderte Hintergrund nicht verlässlich berechnen lässt, um falsche <code>fail</code>-Ergebnisse zu vermeiden.
				</dd>
				<dd>
					<code>auditorAssist</code> gibt einen Teil dieser Sicherheitsmarge zugunsten von mehr Befunden auf. Gedacht für Fachleute im Audit, die markierte Fälle nachprüfen, nicht für unbeaufsichtigtes Gating in der CI.
				</dd>
				<dd>
					Eine Seite, die keinen deckenden Hintergrund zeichnet, ist kein solcher Fall: Die Fläche dahinter ergibt sich aus dem eigenen Farbschema der Seite, sodass ihr Text in beiden Modi ohne Annahme gemessen wird. Wo sich die Fläche der Seite nicht kennen lässt (in einem Frame, unter erzwungenen Farben), misst <code>auditorAssist</code> Text auf <code>contrast.rootCanvasFallback</code>, festgehalten als <code>ROOT_CANVAS_FALLBACK</code>.
				</dd>

				<dt><code>contrast.rootCanvasFallback</code></dt>
				<dd>
					Eine Flächenfarbe für eine Seite, die keinen deckenden Hintergrund zeichnet.
				</dd>
				<dd>
					Ohne Angabe messen die Kontrastregeln den Text einer solchen Seite in beiden Modi auf der Fläche, die der Browser dahinter zeichnet. Das ist die Fläche des Farbschemas, in dem die Seite gezeichnet wird, über das ihr eigenes <code>color-scheme</code> entscheidet (an der Wurzel oder die Form mit <code>&lt;meta&gt;</code>).
				</dd>
				<dd>
					Eine Seite, die keines angibt, wird hell gezeichnet, auf Weiß, gleich was die Nutzenden bevorzugen. <code>light dark</code> wird für Personen im hellen Modus auf Weiß und für Personen im dunklen Modus auf der dunklen Fläche gezeichnet. Ihr Text wird in beiden Schemata gemessen und schlägt fehl, wo er in einem davon fehlschlägt (<code>data.details.colorScheme</code> nennt welches).
				</dd>
				<dd>
					Unter jsdom, das keine Systemfarben auflöst, verwendet die Engine die von Chromium. Text, dessen Farben sie dort nicht ermitteln kann, wird als Frage gemeldet (<code>COLOR_SCHEME_NOT_RENDERED</code>).
				</dd>
				<dd>
					Ist sie angegeben, Weiß eingeschlossen, steht die Farbe in jedem Schema für die Fläche der Seite. Der Text wird einmal darauf gemessen, festgehalten als Annahme (<code>ROOT_CANVAS_FALLBACK</code>).
				</dd>
				<dd>
					Die Fläche der Seite lässt sich nicht kennen in einem Frame, dessen Fläche die übergeordnete Seite durchscheinen lassen kann, und unter erzwungenen Farben. Dort fragt <code>contrast-computable</code> nach, und die Regeln für das Kontrastverhältnis lassen den Text aus, es sei denn, <code>auditorAssist</code> misst ihn auf dieser Farbe.
				</dd>
				<dd>
					Das <code>engineOptions.contrast</code> jedes Ergebnisses gibt die verwendete Farbe wieder, Weiß, wenn keine angegeben war.
				</dd>

				<dt><code>contrast.rootCanvasFallbackSet</code></dt>
				<dd>
					Wird in jedem Ergebnis wiedergegeben: <code>true</code>, wenn <code>contrast.rootCanvasFallback</code> vom Aufrufer stammt, <code>false</code> für das Standard-Weiß (auch wenn der angegebene Wert keine verwendbare Farbe war).
				</dd>
				<dd>
					Als Eingabe wird es nicht gebraucht. Optionen, die aus der Wiedergabe eines Ergebnisses zurückgegeben werden, werden so gelesen, wie sie waren, sodass <code>false</code> das wiedergegebene Weiß als Standard belässt. Ein Wert, der weder <code>true</code> noch <code>false</code> ist, löst eine Warnung aus und gilt als nicht angegeben. Ab core 1.14.0.
				</dd>

				<dt><code>visibilityMode</code></dt>
				<dd>
					Steuert, wie streng die drei Kontrastregeln (<code>contrast-minimum</code>, <code>contrast-enhanced</code>, <code>contrast-computable</code>) entscheiden, ob ein Textknoten tatsächlich geprüft werden darf. <strong>Wird von keiner anderen Regel gelesen.</strong>
				</dd>
				<dd>
					Nicht gesetzt (der Standard), ist es <code>'styleAndGeometry'</code>, wo die Seite ein Layout hat, also bei jedem Scan im Browser, und <code>'styleOnly'</code>, wo sie keines hat (jsdom). Lesende sehen nur Text, der irgendwo sichtbar gezeichnet wird, und das kann nur das Layout feststellen.
				</dd>
				<dd>
					<code>'styleOnly'</code>: Die Eignung hängt nur von CSS ab, also <code>display</code>, <code>visibility</code>, <code>opacity</code>, Verbergen durch Vorfahren usw.
				</dd>
				<dd>
					<code>'styleAndGeometry'</code> ergänzt das um echte Layout-Prüfungen (<code>getClientRects()</code>/<code>getBoundingClientRect()</code>). Es schließt außerdem aus:
					<ul>
						<li>Text ohne Client Rects oder mit Breite oder Höhe null;</li>
						<li>Text, der ganz oberhalb oder links der Seite liegt, wo kein Scrollen hinkommt (die Technik <code>left: -9999px</code>);</li>
						<li>Text, den ein Vorfahr mit <code>overflow: hidden</code> oder <code>clip</code> vollständig abschneidet (<code>height: 0; overflow: hidden</code>, eine nicht sichtbare Karussell-Folie).</li>
					</ul>
				</dd>
				<dd>
					Ein Element mit <code>display: contents</code>, etwa ein <code>&lt;slot&gt;</code>, hat keine eigene Box und zählt nach den Rects, in denen sein Inhalt gezeichnet wird. Eine scrollbare Box (<code>auto</code>, <code>scroll</code>) schließt ihren Text nicht aus, da Lesende ihn erreichen können. Die Optionen eines <code>&lt;select&gt;</code> werden nach der Position ihres <code>&lt;select&gt;</code> auf der Seite beurteilt.
				</dd>
				<dd>
					In beiden Modi wird Text mit Schriftgröße 0 oder vollständig transparenter Farbe ausgeschlossen, da nichts gezeichnet wird. Transparenter Text, durch dessen Glyphen ein Hintergrund scheint (<code>background-clip: text</code>, an ihm oder einem Vorfahren), wird nicht ausgeschlossen. Er wird in der Farbe dieses Hintergrunds gemessen, wenn sie einfarbig ist, und als Frage gemeldet, wenn es ein Verlauf oder ein Bild ist.
				</dd>
				<dd>
					Setzen Sie im Browser <code>'styleOnly'</code>, um Text allein anhand der berechneten Styles zu prüfen. Unter reinem jsdom (<code>runDomRulesInPage</code>) gibt es keine echte Layout-Engine, dort fügt <code>'styleAndGeometry'</code> im Wesentlichen nur Nullgrößen-Prüfungen über <code>getBoundingClientRect()</code> hinzu, keine echte Erkennung von Clipping oder Overflow. Siehe <a href="/help/known-limitations/">Bekannte Einschränkungen</a>.
				</dd>

				<dt><code>policyContract</code></dt>
				<dd>
					Steuert, welche Ergebnis- und Konfidenzwerte zulässig sind und ob ein <code>fail</code>, das eine manuelle Regel ergeben würde, zu <code>cantTell</code> umgewandelt wird. Siehe <a href={`${core}/docs/POLICY.md`}><code>POLICY.md</code></a>, den Policy-Vertrag von core auf GitHub.
				</dd>

				<dt><code>output.includeSelector</code> / <code>.includeHtml</code></dt>
				<dd>
					Unterdrückt das automatische Ausfüllen von <code>selector</code>/<code>html</code> durch die Engine. Fast jede Regel meldet ihr Element und überlässt dieses Ausfüllen der Engine, daher entfernt <code>includeSelector: false</code> / <code>includeHtml: false</code> Selektoren und HTML-Snippets aus nahezu jeder Regel.
				</dd>
				<dd>
					Einige wenige setzen diese Felder weiterhin selbst in <code>runInPage</code> zusammen und sind davon nicht betroffen. Darunter sind <code>contrast-minimum</code>/<code>contrast-enhanced</code> (deren Befunde Textabschnitte sind, keine Elemente), <code>page-title-present</code> und <code>identical-links-same-purpose</code>.
				</dd>
				<dd>
					<strong>Die Ausgabe wird dadurch also deutlich schlanker, es ist aber keine Garantie, dass das Ergebnis <em>keinerlei</em> Selektoren oder HTML enthält.</strong>
				</dd>

				<dt><code>output.detail</code></dt>
				<dd>
					<code>'full'</code> (Standard) oder <code>'findings'</code>: ein kleineres Ergebnis. Es behält nur die Prüfergebnisse vollständig, die etwas melden (<code>fail</code>, <code>cantTell</code> und alle, die Vorkommen auflisten). Jedes andere <code>pass</code> und <code>notApplicable</code> behält seine <code>ruleId</code>, sein <code>outcome</code> und seinen <code>type</code> sowie seine <code>margin</code> oder seinen <code>error</code>, falls vorhanden.
				</dd>
				<dd>
					Zusammenfassungen und Urteile bleiben unverändert, und die Reporter lesen es als vollständiges Ergebnis. Eine Regel, die der Katalog von core nicht wieder ergänzen könnte, bleibt vollständig: jede Regel eines Scans mit <code>packs</code>, eine eigene Regel und eine, die die <code>messages</code> des Scans umformulieren. Siehe <a href="/results-reports/output-schema/#top-level-result"><code>engine.outputDetail</code></a> im Ausgabeschema.
				</dd>
				<dd>
					In TypeScript ist ein solches Ergebnis ein <code>CompactScanResult</code>, den die Reporter, die Baseline-Funktionen, <code>addHowToCheck</code>, <code>leaningFailures</code> und <code>getMargins</code> annehmen. Die Scan-Funktionen sind so typisiert, dass sie ein <code>ScanResult</code> zurückgeben; deklarieren Sie das Ergebnis daher als <code>CompactScanResult</code> (oder verwenden Sie <code>{"ScanResultFor<typeof options>"}</code>), um es als solches zu typisieren.
				</dd>

				<dt><code>output.maxOccurrencesPerRule</code></dt>
				<dd>
					Optional: eine ganze Zahl ab 1. Jedes Prüfergebnis behält höchstens so viele Vorkommen, die fehlschlagenden zuerst, und zählt den Rest in <code>occurrencesOmitted</code>. Ergebnisse, Zusammenfassungen und Gates bleiben wie ohne die Option. Siehe <a href="#a-cap-on-occurrences-outputmaxoccurrencesperrule">„Eine Obergrenze für Vorkommen“</a> weiter unten. Core 1.18.0 und später.
				</dd>

				<dt><code>rules[ruleId]</code></dt>
				<dd>
					Wird als <code>ctx.config</code> an die jeweilige Regel durchgereicht. Speziell <code>excludeSelectors</code> liest die Engine selbst, bevor die Regel überhaupt läuft; siehe <a href="#rule-scoped-excludeselectors">„<code>excludeSelectors</code> pro Regel“</a> unten. Jeder andere Key wird nur durchgereicht: <strong>Keine ausgelieferte Regel entnimmt daraus etwas anderes.</strong>
				</dd>
				<dd>
					Die deklarierten Einstellungen einer Regel, etwa die Schwellenwerte von <code>contrast-minimum</code>, gehören zu ihrer Norm, daher wird ein vom Aufrufer übergebener Wert verworfen: Ein Ergebnis, das WCAG 1.4.3 nennt, wird immer bei 4,5:1 entschieden. Eine Norm mit anderen Schwellenwerten hat eine eigene Regel, eine Variante, die ein <a href="/configuration/packs/">Pack</a> mitbringen kann.
				</dd>
				<dd>
					Ein Schlüssel wird wie eine Regel-ID abgeglichen, unabhängig von Groß- und Kleinschreibung oder mit dem alten Präfix <code>a11ycore-</code>. Zu einem, der keine Regel des Scans nennt, gibt es eine Warnung mit der nächstliegenden ID.
				</dd>

				<dt><code>packs</code></dt>
				<dd>
					Optionale Packs aus <code>@surea11y/core/pack</code>: Regeln, Varianten der Regeln von core, eine Norm oder eine Checkliste und Meldungen von außerhalb von core, die dem Scan beitreten.
				</dd>
				<dd>
					Eine Liste. Für <code>runDomRulesInPage</code> und die Katalogfunktionen in Node enthält sie die Pack-Objekte. Für <code>runa11yCoreInPage</code> enthält sie das <code>name@version</code> von Packs, die ein <code>packScript</code> in der Seite registriert hat.
				</dd>
				<dd>
					Alles andere führt kein Pack aus, mit einer Warnung, und wirft unter <code>strictOptions</code> einen Fehler mit <code>code: 'INVALID_ENGINE_OPTIONS'</code>. Wird als <code>engine.packs</code> zurückgemeldet. Siehe <a href="/configuration/packs/">Packs</a>.
				</dd>

				<dt><code>probes</code></dt>
				<dd>
					Ein optionales, JSON-sicheres Evidenzobjekt, das Ihre Host-Anwendung liefert. Es ist für das, was der Scan einer einzelnen Seite nicht sehen kann, etwa die anderen Seiten der Website.
				</dd>
				<dd>
					Ein einfaches Objekt, dessen Werte Strings, endliche Zahlen, <code>true</code>, <code>false</code>, <code>null</code>, Arrays und einfache Objekte sind. Alles andere (eine Funktion, ein <code>Date</code>, ein Array auf oberster Ebene, ein <code>BigInt</code>, ein zirkulärer Verweis) wird mit einem <code>console.warn</code> ignoriert und wirft unter <code>strictOptions</code> <code>INVALID_ENGINE_OPTIONS</code>.
				</dd>
				<dd>
					Die Engine begrenzt es, bevor Regeln es lesen (<code>ctx.inputs.probes</code>): sechs Ebenen tief, 200 Einträge pro Array, 50 Schlüssel pro Objekt, 2.000 Zeichen pro String.
				</dd>
				<dd>
					<code>page-title-patterns</code> liest <code>crawl.pageTitles</code> (<code>{"{ pages: [{ url, title }] }"}</code>), um websiteweit nach generischen und aus Vorlagen stammenden Titeln zu suchen. Die Regeln eines Packs können eigene Probes lesen, die das Pack dokumentiert.
				</dd>

				<dt><code>perfStats</code> / <code>profileRules</code></dt>
				<dd>
					Nur zum Debuggen. <code>perfStats: true</code> liefert interne Zähler im Feld <code>perfStats</code> des Ergebnisses; <code>profileRules: true</code> fügt dort <strong>zusätzlich</strong> eine Aufschlüsselung der Laufzeit pro Regel hinzu. <code>profileRules</code> allein bewirkt nichts: Erst <code>perfStats</code> erzeugt das Objekt, in dem die Aufschlüsselung steht.
				</dd>
				<dd>
					<strong>Die Struktur ist nicht Teil des stabilen Ausgabevertrags; bauen Sie nicht darauf auf.</strong>
				</dd>
				<dd>
					<code>profileRules</code> ist die einzige Option, die die Ausgabe nicht deterministisch macht: Die Zähler sind über identische Läufe hinweg stabil, die gemessenen Zeiten nicht. Lassen Sie sie aus, wenn Sie Ergebnisse zwischen Läufen per Diff vergleichen.
				</dd>
				<dd>
					Mit <code>profileRules</code> werden die gemeinsamen Caches (berechnete Styles und die Eignung für den Accessibility Tree) vor der ersten Regel gefüllt und getrennt als <code>perfStats.warmUpMs</code> gemessen. So werden ihre Kosten nicht der Regel angerechnet, die die Seite zuerst durchläuft.
				</dd>

				<dt><code>timeBudgetMs</code></dt>
				<dd>
					Standardmäßig aus. Eine Anzahl Millisekunden über 0 (<code>Infinity</code> heißt keine Grenze, wie das Weglassen): Hat der Scan so lange gebraucht, startet er keine Regeln mehr. Siehe <a href="#a-time-budget-timebudgetms">„Ein Zeitbudget“</a> weiter unten. Core 1.18.0 und später.
				</dd>

				<dt><code>pingWaitTime</code> / <code>frameWaitTime</code></dt>
				<dd>
					Wird nur von <code>runa11yCoreAcrossFrames</code> gelesen; <code>runDomRulesInPage</code> und <code>runa11yCoreInPage</code> ignorieren sie. Wie lange auf die Antwort eines Child-Frames auf einen Ping (Standard <code>2000</code> ms, vor 1.18.0 <code>500</code> ms) und auf eine vollständige Laufanfrage (Standard <code>60000</code> ms) gewartet wird, bevor er als nicht erreichbar gilt.
				</dd>
				<dd>
					Siehe <a href={`${core}/docs/INTEGRATION.md#cross-frame-scanning-including-cross-origin`}>„<span lang="en">Cross-frame scanning</span>“</a> im Integrationsleitfaden von core auf GitHub.
				</dd>
			</dl>

			<h3 id="a-time-budget-timebudgetms">Ein Zeitbudget (<code>timeBudgetMs</code>)</h3>
			<p>
				<code>timeBudgetMs</code> begrenzt, wie lange ein Scan weiter Regeln startet. Hat er so viele Millisekunden gebraucht, gezählt ab dem Start des Scans, startet er keine weiteren. Eine gestartete Regel läuft zu Ende. Core 1.18.0 und später.
			</p>
			<p>
				Jede von der Auswahl gewählte Regel, die noch nicht gestartet war, fehlt in <code>checksResults</code> und steht in <code>notRun</code> des Ergebnisses, <code>{"[{ ruleId, reason: 'timeBudget' }]"}</code>. <code>engine.incomplete</code> sagt dann, dass der Scan abgebrochen wurde, <code>{"{ reason: 'timeBudget', timeBudgetMs, rulesNotRun }"}</code>, und ein <code>console.warn</code> sagt, wie viele Regeln nicht liefen.
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"const result = runDomRulesInPage(url, null, { timeBudgetMs: 2000 }, null);",
					"if (result.engine.incomplete) {",
					"  // result.notRun: the rules that checked nothing",
					"}",
				]}
			/>
			<p>Ein abgebrochener Scan gilt nie als bestanden:</p>
			<ul>
				<li>
					Eine Zusammenfassung mit einer Regel, die nicht lief, ist <code>cantTell</code> (<code>composite.rollup.cantTell.missingChild</code>), ihr Beitrag mit <code>notRun: 'timeBudget'</code> markiert, wie für jede ihrer Regeln, die nicht lief.
				</li>
				<li>Der HTML-Bericht sagt, noch vor allem, was er gefunden hat, dass der Scan unvollständig ist, und nennt die Regeln.</li>
				<li>
					SARIF gibt pro Regel eine <code>error</code>-Notification und <code>executionSuccessful: false</code>.
				</li>
				<li>
					JUnit gibt pro Regel einen <code>error</code>-Testfall in einer Suite „Rules not run“.
				</li>
				<li>
					EARL weist jede als <code>earl:untested</code> aus.
				</li>
				<li>
					<code>table()</code> im Browser-Bundle listet jede als <code>notRun</code> und warnt.
				</li>
				<li>
					<code>matchBaseline</code> ergänzt <code>{"incomplete: { notRun }"}</code>, sodass ein Gate, das nur <code>newCount</code> liest, auch darauf achten muss.
				</li>
			</ul>
			<p>Das Budget gilt für den ganzen Scan:</p>
			<ul>
				<li>
					In einem <a href="#several-profiles">Scan mehrerer Profile</a> bekommt jedes Profil nach dem ersten, was vom Budget übrig ist. Ein Profil, das ohne Rest beginnen würde, läuft nicht. Es steht in <code>engine.profilesNotRun</code> mit dem Grund <code>timeBudget</code>, den <code>allowProfilesNotRun</code> nicht akzeptiert.
				</li>
				<li>
					Die Regeln dieses Profils stehen in <code>notRun</code> wie bei einem Profil, dem das Budget ausging, mit derselben Warnung. Jeder Eintrag von <code>notRun</code> nennt sein <code>profile</code>.
				</li>
				<li>
					Über Frames hinweg (<code>runa11yCoreAcrossFrames</code>) zählt das Budget ab dem Start des Scans des obersten Dokuments. Der Scan jedes Frames, verschachtelte eingeschlossen, bekommt nur, was beim Start davon übrig ist.
				</li>
				<li>
					Ein Frame, den der Scan ohne Rest erreicht, startet keine Regel. Sein Ergebnis listet jede Regel, die er auswählt, in <code>notRun</code> und hat <code>engine.incomplete</code>, unter diesem Frame, mit derselben Warnung. <code>engine.incomplete.timeBudgetMs</code> ist immer das Budget, das der Scan bekommen hat, nicht der Rest davon.
				</li>
				<li>
					Im Browser-Bundle lädt <code>runa11yCoreInPageAsync</code> vor dem Scan die Stylesheets, die die Seite nicht lesen kann, und das Budget zählt ab davor. Das Laden darf höchstens die Hälfte des Budgets brauchen. Dann wartet es nicht länger auf Stylesheets, und der Scan führt seine Regeln im Rest ohne sie aus, sodass ein langsames Stylesheet kein Ergebnis ohne jede gelaufene Regel hinterlassen kann.
				</li>
				<li>
					Ein Stylesheet, das es aufgegeben hat, wird in einer Warnung und in <code>engine.incomplete.styleSheetsNotRead</code> genannt. Das Ergebnis ist unvollständig (<code>engine.incomplete</code>, mit <code>rulesNotRun</code> 0, wenn jede Regel lief). Eine Regel, die ein solches Stylesheet gelesen hätte, fragt danach. Ohne Budget wird auf jedes Stylesheet bis zu 5 Sekunden gewartet.
				</li>
			</ul>
			<p>
				Standardmäßig aus, und die Ergebnisse eines Scans innerhalb seines Budgets sind wie ohne. Welche Regeln laufen, bevor das Budget aufgebraucht ist, hängt vom Rechner und seiner Last ab, daher ist ein Scan mit Budget nicht deterministisch. Verwenden Sie es, um den Scan einer schweren Seite innerhalb eines CI-Zeitlimits zu halten, nicht für Ergebnisse, die Sie per Diff vergleichen.
			</p>
			<p>
				<code>Infinity</code> heißt keine Grenze, wie das Weglassen, und wird ohne Warnung akzeptiert. Alles außer einer Zahl über 0 wird mit einem <code>console.warn</code> ignoriert und wirft unter <code>strictOptions</code> <code>INVALID_ENGINE_OPTIONS</code>. Es funktioniert gleich in Node, in jsdom und im Browser-Bundle.
			</p>

			<h3 id="a-cap-on-occurrences-outputmaxoccurrencesperrule">
				Eine Obergrenze für Vorkommen (<code>output.maxOccurrencesPerRule</code>)
			</h3>
			<p>
				Eine Seite mit einem Mangel, der sich in jeder Zeile einer langen Tabelle wiederholt, gibt einer Regel Hunderte von Vorkommen und ein Ergebnis von zig Megabyte. <code>output.maxOccurrencesPerRule</code> behält von den Vorkommen jeder Regel höchstens so viele im Ergebnis und zählt die übrigen. Core 1.18.0 und später.
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"runDomRulesInPage(url, null, { output: { maxOccurrencesPerRule: 20 } }, null);",
					"// checksResults[i]: occurrences (20 at most), occurrencesOmitted: 412,",
					"//   occurrencesOmittedByOutcome: { fail: 412 }",
				]}
			/>
			<dl>
				<dt>Nichts wird nach dem Behaltenen entschieden</dt>
				<dd>
					Die Obergrenze greift, nachdem der Scan alles entschieden hat: <code>outcome</code> und <code>severity</code> jeder Regel, die Zusammenfassungen und ihre Zählungen und in einem Scan mehrerer Profile die Urteile jedes Profils sind die aller Vorkommen, die die Regel gefunden hat. <code>engine.occurrenceCap</code> sagt, dass der Scan begrenzt wurde: <code>{"{ maxOccurrencesPerRule, occurrencesOmitted, rulesCapped }"}</code>.
				</dd>
				<dt>Die Fehlschläge werden zuerst behalten</dt>
				<dd>
					Dann die offenen Befunde mit Tendenz zu <code>fail</code>, dann die übrigen offenen, dann der Rest, jeweils in der Reihenfolge, in der die Regel sie geliefert hat. So zeigt eine fehlschlagende Regel immer mindestens einen Fehlschlag.
				</dd>
				<dt>Die Reporter zählen, was fehlt</dt>
				<dd>
					Der HTML-Bericht zählt es in der Summe und auf der Karte der Regel („+412 weitere, nicht aufgeführt“). SARIF ergänzt pro begrenzter Regel eine Notiz. JUnit zählt es in der Meldung des Fehlschlags und schreibt „+412 more“ in seinen Text. <code>table()</code> im Browser-Bundle gibt eine Zeile „+412 more“.
				</dd>
				<dt>Gates bleiben genau</dt>
				<dd>
					Eine begrenzte fehlschlagende Regel schlägt weiterhin fehl. Gegen eine Baseline kann ein weggelassener Fehlschlag nicht abgeglichen werden und zählt daher als neu. <code>matchBaseline</code> rechnet ihn zu <code>totalFail</code> und <code>newCount</code> (und sagt es in <code>incomplete.occurrencesOmitted</code>), und JUnit lässt die Regel fehlschlagen. SARIF gibt der Regel dafür ein <code>error</code>-Ergebnis, wenn die Baseline jeden behaltenen Fehlschlag kannte.
				</dd>
				<dd>
					Die offenen Befunde mit Tendenz zu <code>fail</code> werden getrennt gezählt (<code>occurrencesOmittedLeaningFail</code>). Sie wirken genauso, wo ein Gate auf die Tendenz verlangt ist: <code>leanFail</code> von <code>matchBaseline</code>, <code>leanFailAs: 'failure'</code> von JUnit und <code>leanFailAs: 'error'</code> von SARIF.
				</dd>
				<dd>
					Ein begrenztes Ergebnis kann keine vollständige <a href="/conformance/baseline/#incomplete-scan">Baseline</a> schreiben: <code>buildBaselineEntries</code> warnt.
				</dd>
			</dl>
			<p>
				Ohne die Option wird jedes Vorkommen behalten. Alles außer einer ganzen Zahl ab 1 wird mit einem <code>console.warn</code> ignoriert und wirft unter <code>strictOptions</code> <code>INVALID_ENGINE_OPTIONS</code>.
			</p>

			<h3 id="catching-mistakes-in-the-options-strictoptions">Fehler in den Optionen abfangen (<code>strictOptions</code>)</h3>
			<p>
				Eine Option, die die Engine nicht liest, wird durchgereicht: Eine eigene Regel kann eigene Einstellungen aus <code>ctx.engineOptions</code> lesen, und eine in einem späteren Release entfernte Option bricht keinen Scan. Standardmäßig wird eine falsch geschriebene Option daher ignoriert, und der Scan läuft, als wäre sie nicht da. Fehler werden auf zwei Wegen gemeldet:
			</p>
			<dl>
				<dt>Immer: ein Schlüssel nahe an einem bekannten</dt>
				<dd>
					Zu einem Schlüssel, der ein oder zwei Buchstaben von einem bekannten entfernt ist (unabhängig von Groß- und Kleinschreibung), gibt es eine Warnung, verschachtelte Schlüssel eingeschlossen. <code>lcoale</code> erhält <code>[surea11y] engineOptions: unknown option "lcoale" (did you mean "locale"?); ignored.</code>
				</dd>
				<dt>Immer: ein Wert vom falschen Typ</dt>
				<dd>
					Es gibt eine Warnung, und er wird als nicht angegeben gelesen (<code>perfStats: 'maybe'</code>: <code>[surea11y] engineOptions: perfStats must be true or false, not "maybe"; ignored.</code>). Ebenso ein <code>engineOptions</code>, das kein Objekt ist.
				</dd>
				<dd>
					Ein/Aus-Optionen (<code>includeShadowDom</code>, <code>includeHiddenElements</code>, <code>fragment</code>, <code>perfStats</code>, <code>profileRules</code>, <code>output.includeHtml</code>, <code>output.includeSelector</code>) nehmen <code>true</code> oder <code>false</code> an. Zur Laufzeit lesen sie auch <code>'true'</code>, <code>'false'</code>, <code>'1'</code>, <code>'0'</code>, <code>1</code> und <code>0</code>, für untypisierten Code, der einen Wert so übergibt, wie ihn ein Kommandozeilen-Flag, ein Query-String oder eine Umgebungsvariable schreibt.
				</dd>
				<dd>
					<code>perfStats: 'false'</code> ist also aus. Die TypeScript-Typen nehmen nur Booleans an, typisierter Code übergibt also <code>true</code> oder <code>false</code>.
				</dd>
				<dd>
					Zu einem Schlüssel in <code>rules[ruleId]</code>, der keine Regel des Scans nennt, gibt es eine Warnung mit der nächstliegenden ID, und unter <code>strictOptions</code> wirft er.
				</dd>
				<dd>
					<code>contrast.rootCanvasFallback</code> wird gelesen, wie CSS eine Farbe liest (im Browser vom Browser selbst), und muss eine deckende Farbe sein. Ein anderer Wert (<code>inherit</code>, <code>currentColor</code>) wird als Weiß gemessen, was das Ergebnis zurückgibt, mit einer Warnung, und wirft unter <code>strictOptions</code>.
				</dd>
				<dt>Mit <code>strictOptions: true</code></dt>
				<dd>
					Jede Option wird vor dem Scan geprüft, und jeder Fehler wirft einen Fehler mit <code>code: 'INVALID_ENGINE_OPTIONS'</code>, der jeden davon nennt. Zur Laufzeit schalten auch <code>'true'</code>, <code>'1'</code> oder <code>1</code> die Option ein, für untypisierten Code; die TypeScript-Typen nehmen ein Boolean an.
				</dd>
				<dd>
					<code>problems</code> des Fehlers listet die Fehler als <code>{"{ path, kind, message, suggestion }"}</code> auf. Ein unbekannter Schlüssel, in <code>engineOptions</code> oder in einem seiner Objekte, ist <code>kind: 'unknown'</code>. Ein Wert vom falschen Typ oder außerhalb seiner Menge, etwa <code>includeHiddenElements: 'yes'</code> oder <code>contrast.mode: 'strict'</code>, ist <code>kind: 'invalid'</code>.
				</dd>
				<dd>
					Ein Filter in <code>rules</code>, <code>tags</code> oder <code>tests</code> neben einem <code>runOnly</code>-Filter wirft ebenfalls, da <code>runOnly</code> gewinnt und er nicht gelesen würde.
				</dd>
			</dl>
			<CodeBlock
				lang="js"
				lines={[
					"runDomRulesInPage(url, null, { strictOptions: true, lcoale: 'de' }, null);",
					"// Error: engineOptions: unknown option \"lcoale\" (did you mean \"locale\"?). (strictOptions)",
				]}
			/>
			<p>
				Unter <code>strictOptions</code> lehnt der Scan mit demselben Code auch ab, was sonst erst beim Start eine Warnung erhielte. Das sind ein Profil, ein <code>mappings</code>-Standard oder ein <code>optInRules</code>-Tag, die es nicht gibt, und ein Selektor in <code>excludeSelectors</code> (oder in <code>rules[ruleId].excludeSelectors</code> einer Regel), der kein gültiges CSS ist und nichts ausschließen würde. Eine leere Stelle in einer Liste (<code>{"excludeSelectors: [, 'main']"}</code>) wird wie ein <code>null</code> abgelehnt.
			</p>
			<p>
				Die Katalogfunktionen, die <code>engineOptions</code> entgegennehmen (<code>getChecksCatalog</code>, <code>getRulesCatalog</code>, <code>getCheckDefById</code>, <code>getCompositeRuleById</code>, <code>getChecksForRunOnly</code>, <code>getRulesForRunOnly</code>, <code>getTestsForRunOnly</code>), prüfen sie auf dieselbe Weise und mit denselben Worten.
			</p>
			<p>
				<code>{"getRulesForRunOnly(runOnly, { wcagLevel: 'AA+' })"}</code> warnt, behandelt die Stufe als nicht angegeben und listet, was ein Scan mit diesen Optionen meldet. Mit <code>strictOptions: true</code> wirft sie <code>INVALID_ENGINE_OPTIONS</code>, wie der Scan.
			</p>
			<p>Unter <code>strictOptions</code> lehnen sie auch ab, was der Scan vor dem Lauf ablehnt:</p>
			<ul>
				<li>
					ein <code>profile</code>, einen <code>optInRules</code>-Tag oder einen <code>mappings</code>-Standard, die nichts benennen;
				</li>
				<li>
					Einstellungen in <code>rules</code> für eine Regel, die es nicht gibt;
				</li>
				<li>
					einen unbekannten <code>policyContract</code>;
				</li>
				<li>
					ein <code>contrast.rootCanvasFallback</code>, das keine deckende Farbe ist;
				</li>
				<li>
					ein <code>excludeSelectors</code> (global oder das einer Regel), das kein gültiges CSS ist.
				</li>
			</ul>
			<p>
				Selektoren werden am globalen <code>document</code> getestet, wo es eines gibt (ein als global gesetztes jsdom-Window). Ohne eines testet sie nur der Scan, ebenso eine benannte Farbe wie <code>black</code>, die nur eine Seite lesen kann.
			</p>
			<p>
				Eine Auswahl, die sich selbst aufhebt (eine Regel zugleich ein- und ausgeschlossen, Teile ohne gemeinsame Regel), wird so gemeldet, wie der Scan sie meldet: mit einer Warnung und unter <code>strictOptions</code> mit <code>INVALID_RUN_ONLY</code>.
			</p>
			<p>
				Die Optionen, die ein Objekt annehmen (<code>contrast</code>, <code>output</code>, <code>policy</code>, <code>policyContract</code>, <code>rules</code>, <code>tags</code>, <code>tests</code>, <code>messages</code>), nehmen ein einfaches an, wie es ein Literal oder <code>JSON.parse</code> schreibt. Ein <code>Date</code>, eine <code>Map</code> oder eine Klasseninstanz wird wie jeder andere Wert vom falschen Typ abgelehnt.
			</p>
			<p>
				Nicht geprüft werden: die eigenen Einstellungen einer Regel (<code>rules[ruleId]</code>) und die Schlüssel von <code>messages</code>, die die Engine ungelesen weitergibt, sowie die eigenen Regeln, die eigene Prüfungen haben (<code>skippedCustomRules</code>). <code>probes</code> wird als JSON-sichere Daten geprüft, nicht nach Schlüsseln.
			</p>
			<p>
				In TypeScript ist <code>StrictEngineOptions</code> dieselbe Menge von Optionen ohne die Index-Signatur, mit der jeder Schlüssel kompiliert, daher ist eine falsch geschriebene Option auch dort ein Fehler. Ein Objekt, das im Aufruf selbst mit <code>strictOptions: true</code> geschrieben ist, wird als solches geprüft: <code>{"runDomRulesInPage(url, null, { strictOptions: true, lcoale: 'de' })"}</code>, eine Katalogfunktion oder <code>engineOptions</code> von <code>runa11yCoreOnHtml</code>.
			</p>

			<h3 id="rule-scoped-excludeselectors"><code>excludeSelectors</code> pro Regel</h3>
			<p>
				Das <code>excludeSelectors</code> auf oberster Ebene gilt für <em>jede</em> Regel: Damit lässt sich ein Element nicht von nur einer Regel ausschließen, während alle anderen Regeln weiterhin dagegen laufen. <code>rules[ruleId].excludeSelectors</code> schließt diese Lücke. Es grenzt die Kandidaten <strong>nur für diese eine Regel</strong> ein, zusätzlich zur globalen Liste (nie an ihrer Stelle).
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"const engineOptions = {",
					"  excludeSelectors: ['#cookie-banner'],   // applies to every rule, as always",
					"  rules: {",
					"    'aria-required-children': {",
					"      excludeSelectors: ['mat-select', 'mat-stepper', 'mat-horizontal-stepper', 'mat-vertical-stepper']",
					"    },",
					"    'aria-allowed-attr': {",
					"      excludeSelectors: ['mat-progress-spinner']",
					"    }",
					"  }",
					"};",
				]}
			/>
			<p>
				Wozu das gut ist: <code>&lt;mat-select&gt;</code> aus <span lang="en">Angular Material</span> baut seine interne ARIA-Struktur so auf, dass speziell bei <code>aria-required-children</code> ein falsch positives Ergebnis entsteht, obwohl die Komponente ansonsten in Ordnung ist.
			</p>
			<p>
				Mit nur dem globalen <code>excludeSelectors</code> lässt sich dieses falsch positive Ergebnis nur über <code>excludeSelectors: ['mat-select']</code> unterdrücken. Das verbirgt <code>mat-select</code> aber auch vor <em>allen anderen Regeln</em>, darunter <code>contrast-minimum</code> und <code>aria-allowed-attr</code>, und lässt damit stillschweigend echte Abdeckung wegfallen, mit der diese Prüfungen nie ein Problem hatten. Das Beispiel oben hält <code>mat-select</code> für jede Regel vollständig sichtbar, außer für die eine, die dort fälschlich anschlägt.
			</p>
			<p>
				Die wirksamen Ausschlüsse für eine Regel sind die <strong>Vereinigung</strong> aus der globalen Liste und der eigenen Liste der Regel: Ein Element, auf das eine der beiden passt, fällt aus den Kandidaten dieser Regel heraus.
			</p>
			<p>
				Eine Regel, deren einzige Elemente, die sonst <code>fail</code> ergeben würden, alle auf diese Weise ausgeschlossen sind, meldet <code>outcome: 'pass'</code> oder <code>'notApplicable'</code> (je nach eigener Konvention der Regel für den Fall ohne Kandidaten) mit <code>occurrences: []</code>. Sie meldet nie <code>outcome: 'fail'</code> mit leerem <code>occurrences</code>-Array, denn das <code>fail</code> einer eingebauten Regel nennt immer, was fehlgeschlagen ist.
			</p>
			<p>
				Eine Regel, die eine Exception wirft, ist ein anderer Fall: Sie meldet <code>cantTell</code> mit gesetztem <code>error</code> (siehe <a href="/results-reports/output-schema/">Ausgabeschema</a>).
			</p>
			<p>
				Akzeptiert dieselben Formen wie die globale Option: ein Array (<code>['mat-select', 'mat-stepper']</code>) oder einen kommagetrennten String (<code>'mat-select, mat-stepper'</code>).
			</p>
			<p>
				Wenn Sie ein Binding-Paket verwenden (<code>@surea11y/binding-base</code> und seine Wrapper für Playwright/Puppeteer), prüfen Sie in der README des jeweiligen Bindings, ob dessen Builder-Methode <code>.exclude()</code> schon eine Form pro Regel hat. Diese <code>engineOptions</code>-Struktur ist hier auf Engine-Ebene dokumentiert; nicht jedes Binding hat sie bereits übernommen.
			</p>

			<h2>Rezepte: Optionen für reale Szenarien kombinieren</h2>
			<p>
				<strong>CI-Gate: nur WCAG 2.2 AA, ein Drittanbieter-Widget ignorieren, das Sie nicht kontrollieren</strong>
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"runDomRulesInPage(url, null, {",
						"  excludeSelectors: ['#cookie-banner', '.intercom-launcher']",
						"}, { wcag: { version: '2.2', level: 'AA' } });",
					]}
				/>
			<p>
				Ergänzen Sie <code>bestPractices: true</code> neben <code>wcag</code>, um auch die Best-Practice-Regeln auszuführen. Viele davon ergeben <code>fail</code>, sodass ein Gate, das bei jedem <code>fail</code> scheitert, auch an ihnen scheitert. Um sie nur zu melden, stützen Sie das Gate auf die Ergebnisse, deren <code>meta.normativeMappings</code> nicht leer ist.
			</p>
			<p>
				<strong>Manuelles Audit: gründliche Kontrastprüfung im echten Browser</strong>: etwas Schutz vor falsch positiven Ergebnissen gegen mehr Befunde eintauschen. Im echten Browser prüfen die Kontrastregeln bereits das Layout, nicht nur die berechneten Styles, daher muss nur der Kontrastmodus gesetzt werden.
			</p>
			<p>
				Gezeigt mit <code>page.evaluate</code> von Puppeteer (akzeptiert mehrere Argumente). Mit Playwright fassen Sie die vier Positionsargumente zuerst in einem einzigen Objekt zusammen; siehe <a href={`${core}/docs/INTEGRATION.md`}><code>INTEGRATION.md</code></a>, den Integrationsleitfaden von core auf GitHub:
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"const result = await page.evaluate(runa11yCoreInPage, url, null, {",
					"  contrast: { mode: 'auditorAssist' }",
					"}, null);",
				]}
			/>
			<p>
				<strong>Eingegrenzter erneuter Scan eines Bereichs nach einer UI-Änderung, ohne Shadow DOM</strong>: nützlich in einem Komponententest, bei dem Sie nur das gerade geänderte Widget interessiert:
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"runDomRulesInPage(url, '#checkout-form', {",
					"  includeShadowDom: false",
					"}, { includeRuleIds: ['form-control-programmatic-label-present', 'button-name-present'] });",
				]}
			/>
			<p>
				<strong>Ausgabe für Snapshot-Tests</strong>: Legen Sie einen <code>timestamp</code> fest, damit sich der Zeitstempel des Ergebnisses zwischen Läufen nicht ändert. Lassen Sie <code>perfStats</code> und <code>profileRules</code> aus: Ihre Laufzeiten schwanken, und ihre Form gehört nicht zur stabilen Ausgabe.
			</p>
			<p>
				Ein Snapshot braucht außerdem bei jedem Lauf dasselbe DOM, dieselben Optionen und dieselben Rendering-Bedingungen (Browser, Viewport, Schriften). Der Zeitstempel allein macht zwei Ergebnisse nicht identisch.
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"runDomRulesInPage(url, null, {",
					"  timestamp: '2026-01-01T00:00:00Z'",
					"}, null);",
				]}
			/>
			<p>
				<strong>Eine eigene, organisationsspezifische Regel neben den eingebauten</strong>, nur für diesen einen Aufruf:
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"runDomRulesInPage(url, null, {",
					"  customRules: [{",
					"    id: 'org-no-inline-onclick',",
					"    meta: { title: 'No inline onclick handlers', defaultSeverity: 'moderate' },",
					"    runInPage(ctx) {",
					"      // queryAllSmart applies excludeSelectors, the scope's shadow roots and",
					"      // the hidden-content filter; queryAll is the plain light-DOM query.",
						"      // ctx.helpers.dom reads the DOM so the page's markup can't redirect it.",
						"      const dom = ctx.helpers.dom;",
						"      const els = ctx.helpers.queryAllSmart('[onclick]');",
					"      const occurrences = els.map((el) => ({",
					"        selector: ctx.helpers.buildSelector(el),",
					"        html: dom.outerHTML(el),",
					"        summary: 'Inline onclick handler found.',",
					"        hint: 'Move event handling into an external script.'",
					"      }));",
					"",
					"      return { ruleId: ctx.rule.ruleId, outcome: occurrences.length ? 'fail' : 'pass', severity: 'moderate', occurrences };",
					"    }",
					"  }]",
					"}, null);",
				]}
			/>

			<h2><code>customRules</code>: zur Laufzeit registrierte Regeln</h2>
			<p>
				Jede ausgelieferte Regel wird beim Build fest in <code>src/core.js</code> eingebaut. <code>engineOptions.customRules</code> ist der Ausweg zur Laufzeit: ein Array von Regel-Deskriptoren, die nur für diesen einen Aufruf registriert werden. Dem statischen Katalog wird nichts hinzugefügt, und zwischen Aufrufen bleibt nichts erhalten.
			</p>
			<p>
				Das ist Absicht und keine Einschränkung, die es zu umgehen gilt: surea11y nimmt ohnehin bei jedem Aufruf frische <code>engineOptions</code> entgegen, ohne veränderbare globale Konfiguration, und eigene Regeln folgen demselben Modell pro Aufruf.
			</p>
			<p>
				Die Katalogfunktionen nehmen dieselben <code>engineOptions</code> entgegen und listen, was ein Scan mit ihnen enthält:
			</p>
			<ul>
				<li>
					<code>getChecksCatalog(engineOptions)</code> listet die gültigen eigenen Regeln, jede Überschreibung an der Stelle ihrer eingebauten Regel;
				</li>
				<li>
					<code>getCheckDefById(id, engineOptions)</code> findet sie;
				</li>
				<li>
					<code>getChecksForRunOnly(runOnly, engineOptions)</code> wählt sie so aus wie der Scan;
				</li>
				<li>
					<code>getRulesForRunOnly(runOnly, engineOptions)</code> listet die Zusammenfassungen, die sie ergänzen.
				</li>
			</ul>
			<p>
				Die Bibliothek direkt aufzurufen ist ein Weg. Die CLI bietet das auch über <code>--custom-rules &lt;path&gt;</code> (eine lokale Datei, einmal pro Scan geladen); siehe <a href="https://github.com/SureA11y/cli/blob/main/docs/CLI.md#custom-rules">„<span lang="en">Custom rules</span>“ in der CLI-Dokumentation</a>.
			</p>
			<p>
				Eine eigene Regel läuft, wie die eines Packs, nach den eingebauten Regeln. Die <code>ctx.helpers</code>, <code>ctx.engineOptions</code> und <code>ctx.inputs.probes</code>, die sie erhält, sind schreibgeschützt: Etwas darauf zu setzen oder zu löschen wirft einen Fehler (die Regel wird mit diesem Fehler als <code>cantTell</code> gemeldet), sodass sie nicht ändern kann, was andere Regeln sehen.
			</p>
			<p>
				Sie darf die Seite nicht verändern: Eine, die es tut, wird in einem <code>console.warn</code> genannt. Die Ergebnisse behalten die Reihenfolge des Katalogs. Was immer sie wirft oder zurückgibt, der Scan liefert ein Ergebnis, und das Ergebnis der Regel wird zu einfachen Daten gemacht, sodass sich das Ergebnis des Scans als JSON schreiben und klonen lässt.
			</p>
			<p>
				Ein Deskriptor hat <em>dieselbe Form wie der Export eines internen Regelmoduls</em>. Wenn Sie schon wissen, wie man eine Regeldatei für diese Engine schreibt, kennen Sie diese API bereits:
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"{",
					"  id: 'my-org-custom-rule',          // required",
					"  meta: { title, description, tags, defaultSeverity, defaultConfidence, /* same fields as a rule module's meta */ },",
					"  runInPage(ctx) { /* same ctx shape and same return contract as any built-in rule */ },",
					"  applicability(ctx) { return true; }, // optional, same contract as a built-in rule's applicability",
					"  data: { /* optional, JSON-serializable */ }",
					"}",
				]}
			/>
			<h3>Funktionen oder Quelltext-Strings</h3>
			<ul>
				<li>
					<code>runInPage</code>/<code>applicability</code> kann eine <strong>echte Funktion</strong> oder ein <strong>Funktionsquelltext als String</strong> sein (also <code>fn.toString()</code>). Übergeben Sie eine echte Funktion, wenn <code>engineOptions</code> den aktuellen JS-Realm nie verlässt (reine Nutzung mit Node/jsdom).
				</li>
				<li>
					Übergeben Sie einen String, wenn es ihn verlässt, z. B. bei einem Aufruf <code>page.evaluate(runa11yCoreInPage, {"{ engineOptions }"})</code> in Playwright. Dort überquert <code>engineOptions</code> eine JSON- bzw. Structured-Clone-Grenze, die keine lebende <code>Function</code>-Referenz transportieren kann, wohl aber einen String.
				</li>
				<li>
					Die Engine rekonstruiert einen String über <code>new Function</code>, denselben Mechanismus, mit dem der Build den Quelltext jeder eingebauten Regel in den In-Page-Runner einbettet. Der Quelltext jeder Funktion funktioniert: eine Pfeilfunktion, eine <code>function</code>-Deklaration oder eine Methode in Kurzschreibweise wie im Beispiel oben (<code>{"runInPage(ctx) {…}"}</code>, auch <code>async</code>), deren <code>toString()</code> für sich allein kein Ausdruck ist.
				</li>
				<li>
					Die Rekonstruktion setzt voraus, dass <code>eval</code> erlaubt ist. Eine Seite, deren Content Security Policy <code>'unsafe-eval'</code> verbietet, überspringt eine als String übergebene Regel, und deren Grund in <code>skippedCustomRules</code> nennt die Policy als Ursache; übergeben Sie dort eine echte Funktion.
				</li>
			</ul>
			<h3>Validierung und Überschreibungen</h3>
			<ul>
				<li>
					<code>meta</code> erhält dieselben Standardwerte und dieselbe Validierung wie eine Regel aus dem Build, lassen Sie also weg, was Sie nicht brauchen. <code>defaultSeverity</code> ist standardmäßig <code>moderate</code>, <code>defaultConfidence</code> <code>medium</code>, <code>type</code> <code>automatic</code> usw.
				</li>
				<li>
					Ein Wert außerhalb seiner Menge (<code>minor</code>/<code>moderate</code>/<code>serious</code>/<code>critical</code>; <code>high</code>/<code>medium</code>/<code>low</code>; <code>automatic</code>/<code>manual</code>, Groß- und Kleinschreibung egal) ist ein <code>meta</code>, das die Validierung nicht besteht, und die Regel wird übersprungen. Eine <code>severity</code>, die eine Regel außerhalb der Menge zurückgibt, wird durch ihren Standardwert ersetzt, mit einem Hinweis in <code>error</code>.
				</li>
				<li>
					Ein ungültiger Deskriptor wird mit einem <code>console.warn</code> übersprungen, das die Regel und den Grund nennt, und im <code>skippedCustomRules</code> des Ergebnisses aufgeführt. Der Rest des Scans, einschließlich jeder eingebauten Regel, läuft ganz normal weiter.
				</li>
				<li>
					Ein Deskriptor ist ungültig mit einer fehlenden oder nicht als String angegebenen <code>id</code>, einem <code>runInPage</code>, das weder eine Funktion noch ein rekonstruierbarer Quelltext-String ist, oder einer <code>applicability</code>, die sich nicht in eine Funktion umwandeln lässt. Ebenso einer mit einer ID, die schon eine andere eigene Regel in der Liste hat, oder mit der ID einer Composite-Regel.
				</li>
				<li>
					Ebenso einer mit einem <code>meta</code>, das die Validierung nicht besteht, etwa <code>deprecated: true</code> ohne <code>deprecation</code> oder ein Eintrag in <code>wcagSc</code>, der kein WCAG-Kriterium nennt (<code>'9.9.9'</code>).
				</li>
				<li>
					Das ist keine zu schließende Validierungslücke. Eine eigene Regel ist beliebiger, vom Aufrufer gelieferter Code, daher ist „nur diesen einen Eintrag verwerfen, den Scan nicht abbrechen“ der sicherere Standard. Das entspricht dem Umgang mit einer <em>eingebauten</em> Regel, die eine Exception wirft: Sie wird auf ein <code>cantTell</code> für diese Regel begrenzt, statt den Lauf abstürzen zu lassen.
				</li>
				<li>
					Eine eigene Regel, deren <code>id</code> mit einer eingebauten kollidiert, <strong>überschreibt diese für den jeweiligen Scan</strong>, statt dass beide laufen. Da eine gleichnamige eigene Regel genauso gut eine versehentliche Kollision wie ein gewolltes Überschreiben sein kann, wird jede Kollision auf zwei Wegen sichtbar gemacht: durch ein <code>console.warn</code> mit der oder den IDs und durch ein Array <code>overriddenBuiltinIds</code> auf oberster Ebene des Ergebnisses, leer, wenn es keine Kollision gibt (siehe <a href="/results-reports/output-schema/">Ausgabeschema</a>).
				</li>
				<li>
					IDs werden unabhängig von Groß- und Kleinschreibung abgeglichen: Eine eigene Regel <code>IMG-ALT-PRESENT</code> überschreibt <code>img-alt-present</code> und übernimmt dessen ID, und eine zweite Warnung nennt beide Schreibweisen.
				</li>
			</ul>
			<h3>Auswahl und Zusammenfassungen</h3>
			<ul>
				<li>
					Eine eigene Regel wird wie eine eingebaute ausgewählt, über ihre ID und ihre <code>meta.tags</code>. Ein <code>runOnly</code>, das eine eigene Regel nennt, die der Scan übersprungen hat, wirft <code>INVALID_RUN_ONLY</code> mit dem Grund, aus dem sie übersprungen wurde. Eine Überschreibung läuft überall dort, wo ihre eingebaute Regel gelaufen wäre.
				</li>
				<li>
					<code>customRules</code> ist eine Liste: Eine einzelne, allein übergebene Regel wird nicht ausgeführt und in <code>skippedCustomRules</code> aufgeführt.
				</li>
				<li>
					Unter einem Profil oder einem WCAG-Ziel gehört eine Regel mit dem Tag <code>best-practice</code> oder ohne WCAG-Tag nicht zum Lauf. Sie wird mit einem <code>console.warn</code> in <code>skippedCustomRules</code> aufgeführt. Sie läuft, wenn Sie ihr die Tags der Kriterien geben, die sie prüft (<code>'wcag111'</code>), oder <code>runOnly.bestPractices: true</code> ergänzen.
				</li>
				<li>
					Eine eigene Regel, die die Auswahl ausschließt (<code>{"excludeRuleIds: ['org-b']"}</code>, <code>rules.exclude</code> …), steht dort ebenfalls, mit dem Grund <code>excluded by the selection.</code> und <code>excluded: true</code>, ohne Warnung.
				</li>
				<li>
					Eine eigene Regel, die gelaufen ist, zählt für die WCAG-Zusammenfassung (<code>rulesResults</code>) jedes Kriteriums, dem sie über <code>meta.wcagSc</code> oder einen WCAG-Eintrag in <code>meta.normativeMappings</code> zugeordnet ist, genau wie eine eingebaute Regel: Schlägt sie fehl, schlägt die Zusammenfassung fehl. Die Zusammenfassung kennzeichnet sie unter ihren beitragenden Regeln mit <code>custom: true</code> und listet sie in <code>data.details.customChecksIds</code>.
				</li>
				<li>
					Eine eigene Regel, die die Auswahl eigens benennt (über ihre ID oder eines ihrer Tags) und die gelaufen ist, meldet die Zusammenfassungen ihrer Kriterien, auch wenn die Auswahl keines davon nennt (siehe <a href="#which-criteria-a-scan-reports">„Welche Kriterien ein Scan meldet“</a>).
				</li>
				<li>
					Eine Überschreibung zählt dort, wo ihre eigene Zuordnung es sagt: an der Stelle ihrer eingebauten Regel, wenn sie diesem Kriterium zugeordnet ist, und in keiner Zusammenfassung, wenn sie keinem zugeordnet ist, mit einer Warnung, die die verlassenen Zusammenfassungen nennt.
				</li>
			</ul>
			<h3>Was eine eigene Regel zurückgibt</h3>
			<ul>
				<li>
					Eine eigene Regel kann wie eine eingebaute eine Marge melden: Deklarieren Sie <code>meta.margin</code> (<code>{"{ measure, unit, limit }"}</code>) und geben Sie <code>marginCandidates</code> zurück. Siehe <a href={`${core}/docs/RULE_AUTHORING.md#metamargin`}><code>RULE_AUTHORING.md</code>, <code>meta.margin</code></a>, die Anleitung zum Schreiben von Regeln auf GitHub. Ein fehlerhaftes <code>meta.margin</code> wird ignoriert, diese Regel meldet dann keine Marge; der Scan läuft weiter.
				</li>
				<li>
					Regeln laufen synchron. Ein <code>runInPage</code> oder <code>applicability</code>, das ein Promise zurückgibt (eine <code>async</code>-Funktion), wird als <code>cantTell</code> gemeldet, mit einem <code>error</code>, der das sagt.
				</li>
				<li>
					Ebenso eine <code>applicability</code>, die etwas anderes als <code>true</code>, <code>false</code> oder <code>{"{ applicable: true | false }"}</code> zurückgibt (<code>undefined</code> aus einem vergessenen <code>return</code>, <code>0</code>, <code>null</code>, <code>'false'</code>), und ein <code>runInPage</code>, das etwas anderes als ein Ergebnisobjekt zurückgibt.
				</li>
				<li>
					Ein <code>outcome</code> außerhalb von <code>pass</code>, <code>fail</code>, <code>cantTell</code> und <code>notApplicable</code> (etwa <code>'failed'</code>) wird zu <code>cantTell</code>, und <code>error</code> nennt den zurückgegebenen Wert. Der <code>type</code> einer Regel stammt aus ihrem <code>meta</code>: Ein <code>type</code> in ihrer Rückgabe wird ignoriert, mit einem Hinweis in <code>error</code>.
				</li>
				<li>
					Ergebnisse erscheinen in <code>checksResults</code> genau wie die jeder anderen Regel. Das schließt das automatische Ausfüllen von <code>selector</code>/<code>html</code>/<code>structuralPath</code> für <code>fail</code>/<code>cantTell</code>-Vorkommen ein, die nur <code>{"{ __node }"}</code> anhängen (siehe <a href="/results-reports/output-schema/">Ausgabeschema</a>).
				</li>
				<li>
					Ein <code>fail</code> nennt, was fehlgeschlagen ist. Das <code>fail</code> einer eigenen Regel ohne Vorkommen (ein Fehlschlag der ganzen Seite) wird mit einem Vorkommen am Dokumentelement gemeldet (<code>selector: 'html'</code>, Reason-Code <code>FAIL_WITHOUT_OCCURRENCE</code>). So zeigen JUnit, SARIF, Baselines und der HTML-Bericht es als den Fehlschlag, der es ist.
				</li>
			</ul>

			<h2 id="packs">Packs: Regeln und Normen von außerhalb von core</h2>
			<p>
				Ein Pack bringt Regeln, Varianten der Regeln von core, eine Norm oder eine Checkliste und die Meldungen, die sie verwenden, aus einem eigenen Paket mit, ohne einen Build von core. Übergeben Sie Packs einem Scan in <code>engineOptions.packs</code>.
			</p>
			<p>
				Der Scan läuft auf einer Engine, die mit ihnen vorbereitet wurde, in denselben Schritten, die der Build für die eigenen Regeln von core verwendet, sodass sich Norm, Profile, Zusammenfassungen und Opt-in-Regeln eines Packs wie eingebaute verhalten. Die Engine wird für den nächsten Scan mit denselben Pack-Objekten behalten, sodass ein Crawl, der jeder Seite dieselben Packs übergibt, sie nur einmal vorbereitet.
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"const { runDomRulesInPage, getChecksCatalog } = require('@surea11y/core');",
					"const acmePolicy = require('./acme-policy-pack');",
					"",
					"const result = runDomRulesInPage(url, null, { packs: [acmePolicy], profile: 'acme-web-2026' });",
					"result.engine.packs; // ['@acme/a11y-policy@1.0.0']",
					"getChecksCatalog({ packs: [acmePolicy] }); // core's rules and the pack's",
				]}
			/>
			<p>
				Ein Pack, das nicht zu core passt, wird mit einem <code>console.warn</code> übersprungen und im <code>skippedPacks</code> des Ergebnisses als <code>{"{ name, reason }"}</code> aufgeführt; der Scan läuft ohne es. Das betrifft einen <code>core</code>-Bereich, der diese Version ausschließt, eine Regel-ID ohne den Namensraum oder einen Wörterbuchschlüssel, den core hat.
			</p>
			<p>
				Unter <code>strictOptions</code> wirft ein solches Pack einen Fehler mit <code>code: 'INVALID_ENGINE_OPTIONS'</code>. Packs, die miteinander kollidieren, werfen einen Fehler.
			</p>
			<p>
				In einer Seite wird ein Pack zuerst mit <code>packScript(packs)</code> registriert und in <code>engineOptions.packs</code> als <code>name@version</code> genannt. Was ein Pack enthält, wie man eines aus jedem Binding, den Test-Matchern und der CLI verwendet und wie man eines schreibt, steht unter <a href="/configuration/packs/">Packs</a>.
			</p>

			<h2><code>contextSelector</code> (2. Runner-Argument, kein Feld von <code>engineOptions</code>)</h2>
			<p>
				Ein CSS-Selektor (oder ein Array von Selektoren), der den Scan auf einen oder mehrere Teilbäume eingrenzt, aufgelöst über <code>document.querySelectorAll</code> (alle Treffer, nicht nur der erste). Übergeben Sie <code>null</code>, um das ganze Dokument zu scannen.
			</p>
			<dl>
				<dt>Ein Selektor ohne Treffer scannt nichts</dt>
				<dd>
					Jede Regel meldet <code>notApplicable</code>, auch die seitenweiten, und das <code>contextMatch</code> des Ergebnisses sagt es: <code>{"{ elementCount: 0, unmatchedSelectors: ['#mian'] }"}</code> (siehe <a href="/results-reports/output-schema/#top-level-result">Ausgabeschema</a>). Der Lauf gibt außerdem ein <code>console.warn</code> aus.
				</dd>
				<dd>
					Ein Scope, den die Seite nicht hat, wird nicht auf die ganze Seite ausgeweitet. Ein Ergebnis für Inhalte, nach denen Sie nie gefragt haben, darunter ein seitenweites <code>pass</code>, würde sich wie ein Ergebnis für den Teil lesen, nach dem Sie gefragt haben.
				</dd>
				<dd>
					In einem Array wird ein Selektor ohne Treffer in <code>unmatchedSelectors</code> aufgeführt, während die anderen wie gewohnt gescannt werden. Inhalte, die nur manchmal auf der Seite sind, etwa ein Cookie-Banner, können also in der Liste stehen.
				</dd>
				<dt>Ein Selektor, den der Browser nicht parsen kann, wirft einen Fehler</dt>
				<dd>
					Er wirft allein oder in einem Array, bevor irgendeine Regel läuft: <code>contextSelector: "#main[" is not a valid CSS selector.</code> Der Fehler trägt <code>code: 'INVALID_CONTEXT_SELECTOR'</code> und <code>selector</code>, den fehlgeschlagenen Selektor. Anders als ein Selektor ohne Treffer ist er immer ein Fehler im Aufruf.
				</dd>
				<dd>
					<code>runa11yCoreAcrossFrames</code> lehnt mit demselben Fehler ab. Ein Fehler, der <code>page.evaluate</code> (Playwright, Puppeteer) überquert, behält nur seine Meldung; deshalb nennt die Meldung die Option und den Selektor.
				</dd>
				<dt>Alles außer einem Selektor, einem Array von Selektoren oder <code>null</code> wirft denselben Fehler</dt>
				<dd>
					Der Fehler nennt, was übergeben wurde: ein Element, eine NodeList, ein Objekt <code>{"{ include, exclude }"}</code>, eine Zahl oder ein Array-Eintrag, der kein String ist (<code>contextSelector[1] must be a CSS selector, not the number 5.</code>). Übergeben Sie stattdessen einen Selektor, der auf das Element passt, und setzen Sie, was ein <code>exclude</code> weglassen würde, in <code>engineOptions.excludeSelectors</code>.
				</dd>
				<dt>Ein leerer Selektor oder eine leere Liste scannt die ganze Seite und sagt es</dt>
				<dd>
					<code>''</code>, <code>'   '</code>, <code>[]</code> und eine Liste leerer Strings bezeichnen keinen Teil der Seite. Also deckt der Scan alles ab, wie bei <code>null</code>, und gibt ein <code>console.warn</code> aus. <code>contextMatch</code> im Ergebnis ist <code>null</code>, wie ohne Selektor. Ab core 1.16.0.
				</dd>
				<dd>
					Unter <code>strictOptions</code> wirft er stattdessen <code>INVALID_CONTEXT_SELECTOR</code>, da eine versehentlich leer gebaute Liste als „nichts zu scannen“ gemeint gewesen sein kann. Übergeben Sie <code>null</code> für die ganze Seite.
				</dd>
				<dt>Ein einzelner String</dt>
				<dd>
					Er kann selbst eine kommagetrennte Selektorliste sein (normale CSS-Vereinigungssemantik): <code>'#a, #b'</code> scannt sowohl <code>#a</code> als auch <code>#b</code>.
				</dd>
				<dt>Ein Array von Strings</dt>
				<dd>
					Es scannt die Vereinigung der Treffer aller Selektoren: <code>['#a', '.card']</code> verhält sich genauso wie <code>'#a, .card'</code>. Die Array-Form gibt es für Aufrufer, die die Liste programmatisch aufbauen.
				</dd>
				<dt>Shadow DOM</dt>
				<dd>
					Mit <code>includeShadowDom</code> (Standard) umfasst ein Scope die Shadow Roots in ihm, und ein Scope, der selbst ein Shadow Host ist, umfasst seine eigene Shadow Root. Der Selektor wird gegen das Dokument abgeglichen, kann also kein Element <em>innerhalb</em> einer Shadow Root auswählen; grenzen Sie stattdessen auf ihren Host ein.
				</dd>
				<dt>Überlappende Bereiche</dt>
				<dd>
					Überlappende bzw. verschachtelte Bereiche werden automatisch dedupliziert: Ein Element, das von mehr als einer gefundenen Wurzel aus erreichbar ist, wird nur einmal gemeldet, nicht einmal pro Bereich.
				</dd>
				<dt>Was ein eingegrenztes Ergebnis bedeutet</dt>
				<dd>
					Die meisten Regeln beurteilen jedes Element für sich und beurteilen die Elemente im Scope genau wie in einem Scan der ganzen Seite. Zwei Arten von Regeln hängen von der Seite um sie herum ab.
				</dd>
				<dd>
					Seitenweite Regeln (<code>page-title-present</code>, <code>landmark-one-main</code> und die übrigen, die oben unter <code>fragment</code> aufgeführt sind) melden <code>notApplicable</code>.
				</dd>
				<dd>
					Regeln, die Elemente über die Seite hinweg vergleichen, melden weiterhin, was sie im Scope finden, denn zwei Landmarks, die dort einen Namen teilen, teilen ihn auf jeder Seite. Sie melden aber <code>notApplicable</code> statt <code>pass</code>: Der Scan hat nur einen Teil der Seite gesehen und kann daher nicht sagen, dass die Seite in Ordnung ist.
				</dd>
				<dd>
					Diese Regeln sind <code>landmark-unique</code>, <code>landmark-no-duplicate-banner</code>, <code>-contentinfo</code> und <code>-main</code>, <code>landmark-banner-is-top-level</code>, <code>-complementary-</code>, <code>-contentinfo-</code> und <code>-main-is-top-level</code>, <code>accesskeys</code>, <code>heading-order</code>, <code>identical-links-same-purpose</code> und <code>identical-iframes-same-purpose</code>.
				</dd>
				<dd>
					<code>duplicate-id</code> und <code>duplicate-id-aria</code> vergleichen jedes Element im Scope mit dem ganzen Dokument, da sein Duplikat außerhalb des Scopes liegen kann. Sie melden ein Element im Scope, dessen ID irgendwo sonst vorkommt.
				</dd>
				<dd>
					Ihr <code>pass</code> bedeutet, dass kein Element im Scope seine ID mit einem anderen Element der Seite teilt. Ein Duplikatpaar ganz außerhalb des Scopes wird, wie bei jeder Regel, nicht gemeldet; es sagt also nicht, dass die ganze Seite frei von Duplikaten ist.
				</dd>
				<dd>
					<code>target-size-minimum</code> beurteilt die Ziele im Scope gegen Nachbarn irgendwo im Dokument, da die Abstands-Ausnahme davon abhängt, was die Seite neben ein Ziel setzt. <code>text-spacing-content-loss</code> beurteilt den Text im Scope und prüft, ob er Text irgendwo auf der Seite zu überlappen beginnt.
				</dd>
			</dl>
		</>
	);
}
