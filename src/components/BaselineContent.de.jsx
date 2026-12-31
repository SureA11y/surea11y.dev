import React from "react";
import { CodeBlock } from "./design-system/core/CodeBlock.jsx";
import { DataTable } from "./design-system/data/DataTable.jsx";

const core = "https://github.com/SureA11y/core/blob/main";

const codes = (list) =>
	list.map((c, i) => (
		<React.Fragment key={c}>
			{i > 0 && ", "}
			<code>{c}</code>
		</React.Fragment>
	));

const baselineMoves = [
	{ id: "text-missing", rules: ["img-alt-present", "embed-text-alternative-present", "object-text-alternative-present", "svg-image-text-alternative-present", "svg-text-alternative-present", "video-poster-text-alternative-present"], from: ["DEFAULT"], to: ["TEXT_ALTERNATIVE_MISSING"] },
	{ id: "area-alt", rules: ["area-alt-present"], from: ["DEFAULT"], to: ["TEXT_ALTERNATIVE_MISSING", "TEXT_ALTERNATIVE_EMPTY"] },
	{ id: "canvas", rules: ["canvas-text-alternative-present"], from: ["DEFAULT"], to: ["TEXT_ALTERNATIVE_MISSING", "ROLE_IMG_NAME_MISSING"] },
	{ id: "text-review", rules: ["area-alt-quality", "canvas-text-alternative-quality", "embed-text-alternative-quality", "input-image-alt-quality", "object-text-alternative-quality"], from: ["DEFAULT"], to: ["TEXT_ALTERNATIVE_REVIEW"] },
	{ id: "img-quality", rules: ["img-alt-quality", "svg-text-alternative-quality"], from: ["DEFAULT"], to: ["TEXT_ALTERNATIVE_REVIEW", "IMAGE_ONLY_CONTROL_CONTENT"] },
	{ id: "img-decorative", rules: ["img-alt-decorative"], from: ["EXCLUDED_ELEMENT_REVIEW"], to: ["IMAGE_ONLY_CONTROL_CONTENT"] },
	{ id: "input-image", rules: ["input-image-alt-decorative"], from: ["DEFAULT"], to: ["NAME_FROM_ELSEWHERE_REVIEW"] },
	{ id: "manual-review", rules: ["manual-review"], from: ["DEFAULT"], to: ["KEYBOARD_REVIEW"] },
	{ id: "list-children", rules: ["list-children-valid"], from: ["LIST_INVALID_CHILD"], to: ["LIST_ITEM_ROLE_OVERRIDDEN"] },
	{ id: "listitem-parent", rules: ["listitem-parent-valid"], from: ["LISTITEM_INVALID_PARENT"], to: ["LIST_ROLE_OVERRIDDEN"] },
	{ id: "prohibited-children", rules: ["aria-prohibited-children"], from: ["ARIA_PROHIBITED_CHILD_ROLELESS"], to: ["ARIA_PROHIBITED_CHILD"] },
	{ id: "duplicate-id", rules: ["duplicate-id"], from: ["DUPLICATE_ID"], to: ["DUPLICATE_ID_IN_SHADOW_TREE"] },
	{ id: "valid-lang", rules: ["valid-lang"], from: ["ELEMENT_LANG_INVALID"], to: ["DEFAULT_LANG_INVALID"] },
	{ id: "p-as-heading", rules: ["p-as-heading"], from: ["BOLD_LARGE_PARAGRAPH", "BOLD_LARGE_DIV"], to: ["HEADING_LIKE_NUMBER", "HEADING_LIKE_LINK"] },
].map((row) => ({ ...row, rules: codes(row.rules), from: codes(row.from), to: codes(row.to) }));

const baselineMoves122 = [
	{
		id: "same-color-link",
		rules: <code>link-in-text-block</code>,
		from: <code>COLOR_ONLY_DIFFERENTIATION</code>,
		to: <><code>LINK_SAME_COLOR_AS_TEXT</code> (ein Link in genau der Farbe des umgebenden Texts, jetzt <code>cantTell</code>)</>,
	},
];

const baselineMoves121 = [
	{
		id: "measured-background",
		rules: <code>contrast-enhanced</code>,
		from: <code>CONTRAST_UNREACHABLE_ANY_BACKGROUND</code>,
		to: <><code>BELOW_THRESHOLD</code> (Text, dessen Hintergrund sich jetzt messen lässt, etwa ein einfacher Verlauf)</>,
	},
];

const baselineMoves120 = [
	{
		id: "radiogroup",
		rules: <code>aria-prohibited-children</code>,
		from: <><code>ARIA_PROHIBITED_CHILD</code>, <code>ARIA_PROHIBITED_CHILD_ROLELESS</code></>,
		to: <><code>ARIA_PROHIBITED_CHILD_RADIOGROUP</code> (ein Kind einer <code>role="radiogroup"</code>, das kein Radio ist, jetzt <code>cantTell</code>)</>,
	},
];

const baselineMoves118 = [
	{
		id: "marquee",
		rules: <code>deprecated-elements-not-used</code>,
		from: <code>MARQUEE_PAUSE_MECHANISM_UNKNOWN</code>,
		to: <><code>MARQUEE_STOPS_ONLY_ON_HOVER</code> (ein Marquee, das nur anhält, solange der Zeiger darüber ist)</>,
	},
	{
		id: "placeholder-title",
		rules: <code>page-title-patterns</code>,
		from: <code>titleReview</code>,
		to: <><code>placeholderTitle</code> (ein im Titel stehen gebliebener Platzhalter wie <code>undefined</code> oder <code>{"{{title}}"}</code>)</>,
	},
];

export function BaselineContent() {
	return (
		<>
			<p>
				Ein striktes CI-Gate („Build bei jedem <code>fail</code>-Ergebnis abbrechen“) blockiert die
				Einführung. Ein Team, das eine bestehende, unvollkommene Website zum ersten Mal scannt,
				kann nichts ausliefern, bis jeder bereits vorhandene Verstoß behoben ist.
			</p>
			<p>
				Mit einer Baseline kann das Team sagen: „Diese N sind bereits bekannt. Daran soll das Gate
				nicht scheitern, wohl aber sofort, sobald ein tatsächlich neuer auftaucht.“
			</p>
			<CodeBlock
				lines={[
					"# Once: record every current fail occurrence, does not fail the build.",
					{ text: "surea11y scan ./dist/index.html --write-baseline baseline.json", command: true },
					"",
					"# Commit baseline.json to git.",
					"",
					"# From then on, in CI: only a NEW (not-yet-baselined) fail occurrence gates the build.",
					{ text: "surea11y scan ./dist/index.html --baseline baseline.json", command: true },
				]}
			/>
			<p>
				Committen Sie die Baseline-Datei in git. Weitere bekannte Barrieren hinzunehmen, wird so
				zu einer expliziten, überprüfbaren Entscheidung: Ein neuer Verstoß erscheint als neue Zeile
				im Diff der Datei in einem PR, nicht als stille Änderung einer Zahl.
			</p>

			<h2>Wann das nützlich ist</h2>
			<dl>
				<dt>Scans auf einer bestehenden Website einführen</dt>
				<dd>
					Ein erster Scan einer gewachsenen Website kann Hunderte bereits vorhandener Verstöße
					zutage fördern. Werden sie einmal in die Baseline aufgenommen, ist Gating sofort möglich,
					statt „erst alles beheben“ zu verlangen.
				</dd>
				<dt>Schrittweise Behebung mit sichtbarem Burn-down</dt>
				<dd>
					Beheben Sie Verstöße in Etappen und erzeugen Sie die Baseline von Zeit zu Zeit mit{" "}
					<code>--write-baseline</code> neu. Der git-Diff jeder Neuerzeugung <em>schrumpft</em>,
					weil Einträge verschwinden. Die Datei wird zum Fortschrittsprotokoll, und ein PR, der eine
					Reihe von Problemen behebt, zeigt genau, was bereinigt wurde.
				</dd>
				<dt>Inhalte von Drittanbietern, die Sie nicht kontrollieren</dt>
				<dd>
					Eine Seite bettet ein Widget ein (Chat-Bubble, Werbefläche, Zahlungs-iframe) mit bekannten
					Verstößen, die Sie nicht beheben können. Genau diese Vorkommen in die Baseline
					aufzunehmen ist präziser, als den ganzen Teilbaum per <code>excludeSelectors</code>{" "}
					auszuschließen (siehe{" "}
					<a href="/configuration/engine-options/#rule-scoped-excludeselectors"><code>excludeSelectors</code> pro Regel</a>
					). Neue Probleme irgendwo in der Nähe, auch in Ihrem eigenen Code, lösen das Gate
					weiterhin ganz normal aus.
				</dd>
				<dt>Sicherheitsnetz gegen Regressionen während eines großen Refactorings</dt>
				<dd>
					Mitten in einer Migration können einige Regeln eine Zeit lang fehlschlagen, auf eine
					Weise, die bereits erfasst ist und über viele PRs hinweg behoben wird. Steht diese
					bekannte Menge in der Baseline, werden <em>davon unabhängige</em> neue Regressionen aus
					anderen PRs trotzdem erkannt. Sie müssen das Gate weder abschalten noch jeden PR daran
					scheitern lassen.
				</dd>
				<dt>Schrittweise Einführung einer neuen oder strengeren Regel</dt>
				<dd>
					Aktivieren Sie eine Regel, oder eine ganze WCAG-Stufe, die die Codebasis noch nicht
					erfüllt. Nehmen Sie die bestehenden Lücken in die Baseline auf und aktivieren Sie das
					Gating sofort: Kein <em>neuer</em> Verstoß gegen diese Regel kommt hinzu, während der
					Rückstand separat abgearbeitet wird. Sie müssen nicht warten, bis die Codebasis konform
					ist.
				</dd>
			</dl>

			<h2>Wie das Matching funktioniert</h2>
			<p>
				Nichts an der Form eines Vorkommens ist eine perfekte, von der Position auf der Seite
				unabhängige Identität (siehe <a href="/results-reports/output-schema/">Ausgabeschema</a>).{" "}
				<code>selector</code> und <code>structuralPath</code> werden beide aus der Position des
				Elements im DOM abgeleitet. Beide können sich verschieben, wenn sich{" "}
				<em>unabhängiges</em> Markup an anderer Stelle der Seite ändert, obwohl sich das gemeldete
				Element selbst nicht geändert hat.
			</p>
			<p>Stattdessen ist die Identität eines Baseline-Eintrags:</p>
			<CodeBlock lines={["ruleId + reasonCode + html"]} />
			<dl>
				<dt><code>reasonCode</code></dt>
				<dd>
					Der regelspezifische Code aus <code>occurrence.data.details.reasonCode</code>.
					Standardmäßig <code>"DEFAULT"</code>, wenn eine Regel keinen setzt oder etwas anderes als
					einen nicht leeren String setzt.
				</dd>
				<dt><code>html</code></dt>
				<dd>Das Outer-HTML-Snippet des Vorkommens.</dd>
			</dl>
			<p>
				Das ist inhaltsbasiert statt positionsbasiert. Es bleibt stabil, wenn sich das gemeldete
				Element auf der Seite verschiebt (eine Umsortierung, ein unabhängiges Geschwisterelement
				kommt hinzu oder fällt weg), solange sich sein eigenes Markup nicht ändert.
			</p>
			<p>
				Bei einem Befund zur Seite selbst, der an <code>&lt;html&gt;</code> oder{" "}
				<code>&lt;body&gt;</code> gemeldet wird, ist der Ausschnitt nur das Start-Tag. Eine Änderung
				am Inhalt der Seite macht den Befund also nicht neu. Beispiele:{" "}
				<a href="/rules/html-lang-attr-present/"><code>html-lang-attr-present</code></a>,{" "}
				<a href="/rules/bypass-blocks-present/"><code>bypass-blocks-present</code></a>,{" "}
				<a href="/rules/landmark-one-main/"><code>landmark-one-main</code></a>.
			</p>

			<h3 id="how-the-snippet-is-compared">Wie der Ausschnitt verglichen wird</h3>
			<ul>
				<li>
					Die Attribute jedes Tags werden nach Namen sortiert verglichen, die Klassennamen ebenfalls
					sortiert. Ein Build, der <code>class="b a" src</code> schreibt, wo der vorige{" "}
					<code>src class="a b"</code> geschrieben hat, stimmt überein. Der Vergleich erfolgt beim
					Abgleich, also stimmen ältere Baseline-Dateien genauso überein.
				</li>
				<li>
					Klassennamen werden nur an Leerzeichen, Tabulatoren und Zeilenumbrüchen getrennt, wie HTML
					sie trennt. <code>class="a&nbsp;b"</code> mit einem geschützten Leerzeichen ist eine
					Klasse und passt nicht auf <code>class="a b"</code>.
				</li>
				<li>
					Ein Start-Tag, das die Längengrenze des Ausschnitts abschneidet, wird so weit sortiert,
					wie es reicht.
				</li>
				<li>
					<code>selector</code> wird weiterhin in der Baseline-Datei gespeichert, aber nur als
					Kontext für Menschen beim Lesen eines Diffs. Für das Matching eines Befunds mit{" "}
					<code>html</code> wird er nie verwendet.
				</li>
			</ul>

			<h3 id="when-a-finding-has-no-markup">Wenn ein Befund kein Markup hat</h3>
			<p id="findings-without-markup">
				Ein Befund ohne <code>html</code> wird über seinen <code>selector</code> benannt:{" "}
				<code>ruleId + reasonCode + selector</code>. Bei einem Element in einem Shadow Root stehen
				die Selektoren der Shadow-Hosts davor. Das betrifft einen Scan mit{" "}
				<code>output.includeHtml: false</code> oder ein Vorkommen, das eine Regel ohne Markup
				meldet. Es setzt core 1.18.0 oder neuer voraus; vorher teilten sich alle Fehler einer Regel
				und eines Codes einen Schlüssel, und ein neuer Verstoß zählte als bekannt.
			</p>
			<p>
				Ein solcher Schlüssel hängt von der Position ab, er <strong>ändert sich also, wenn sich der
				Selektor ändert</strong>. Ein nicht zugehöriges Geschwisterelement vor dem Element oder ein
				Wrapper darum macht den Befund neu und seinen alten Eintrag veraltet. Ein behobenes Element,
				an dessen Stelle ein anderes fehlschlägt, gilt als bekannt. Lassen Sie{" "}
				<code>includeHtml</code> beim Erstellen einer Baseline nach Möglichkeit eingeschaltet.
			</p>
			<p>
				Ein Eintrag ohne <code>html</code> und ohne <code>selector</code> passt weiterhin auf einen
				solchen Befund, nachdem jeder Befund unter seinem eigenen Schlüssel gesucht wurde.
			</p>

			<h3 id="dynamic-markup">Dynamisches Markup</h3>
			<p>
				<strong>Bekannte Einschränkung</strong>: Ein Element, dessen <em>eigenes</em> Markup
				dynamischen Inhalt enthält (einen Zeitstempel, einen Live-Zähler, eine zufällig erzeugte
				id), stimmt zwischen zwei Scans nie mit sich selbst überein. Sein <code>html</code>-Snippet
				unterscheidet sich jedes Mal. Für diese Regeln und Elemente hilft die Baseline nicht; siehe
				„Alternative“ unten.
			</p>

			<h3 id="counts-frames-and-compact-results">Zählung, Frames und kompakte Ergebnisse</h3>
			<p>
				<strong>Das Matching zählt Vorkommen, nicht nur deren Vorhandensein.</strong> Angenommen,
				eine Seite enthält 3 Elemente mit byte-identischer{" "}
				<code>ruleId</code>+<code>reasonCode</code>+<code>html</code> (dieselbe fehlerhafte
				Komponente dreimal), und die Baseline hat nur 1 davon erfasst. Dann meldet ein neuer Scan 1
				bekanntes und 2 neue Vorkommen, nicht alle 3 als bekannt.
			</p>
			<p>
				Ein Befund in einem Frame eines Frame-übergreifenden Ergebnisses (
				<code>runa11yCoreAcrossFrames</code>) wird zusätzlich an seinem Frame unterschieden. Sein
				Eintrag speichert den <strong>Pfad</strong> des Frames: die Selektoren der Frame-Elemente,
				die zu ihm führen (<code>"frame": ["#checkout"]</code>). Er passt nur auf einen Befund im
				Frame unter diesem Pfad.
			</p>
			<p>
				Dieselbe fehlerhafte Komponente in der Seite und in einem Frame ergibt zwei Befunde.
				Einträge ohne <code>frame</code> gehören zur Seite selbst, sodass eine Baseline aus einem
				Scan eines einzelnen Dokuments weiterhin auf die Seite passt.
			</p>
			<p>
				Ein kompaktes Ergebnis (<code>engineOptions.output.detail: 'findings'</code>, siehe{" "}
				<a href="/results-reports/output-schema/#top-level-result">Ausgabeschema</a>) wird als das
				vollständige Ergebnis gelesen, für das es steht, und daher genauso gemeldet.
			</p>

			<h3 id="stale-entries">Veraltete Einträge</h3>
			<p>
				Baseline-Einträge, die in einem neuen Scan auf nichts mehr passen, werden als{" "}
				<strong>veraltet</strong> (<span lang="en">stale</span>) gemeldet. Der Verstoß wurde
				vielleicht behoben, das Markup des Elements hat sich geändert, oder der Scan hat es nicht
				erreicht (ein anderer Viewport, Bereich oder Regelsatz).
			</p>
			<p>
				Das ist rein informativ und lässt den Build nie fehlschlagen. Sehen Sie sich diese Einträge
				an und erzeugen Sie die Baseline von Zeit zu Zeit mit <code>--write-baseline</code> neu, um
				sie zu bereinigen.
			</p>

			<h2 id="findings-that-lean-fail">Befunde mit Tendenz zu <code>fail</code></h2>
			<p>
				Eine Baseline hält Fehlschläge fest. Ein unentschiedener Befund ist keiner, aber manche
				tendieren zu <code>fail</code>: Die Hinweise der Seite deuten auf einen Fehlschlag, ohne ihn
				zu beweisen. Siehe <a href="/results-reports/output-schema/#leans">Tendenzen</a>.
			</p>
			<p>
				Ein Build kann an ihnen scheitern, mit <code>leanFailAs</code> im{" "}
				<a href="/results-reports/junit-report/#options">JUnit</a>- und im{" "}
				<a href="/results-reports/sarif-report/#options">SARIF</a>-Bericht. Dann braucht er einen
				Weg, die bereits vorhandenen einer Seite zu akzeptieren, so wie er ihre Fehlschläge
				akzeptiert. Fordern Sie sie beim Erstellen der Baseline an:
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"const { buildBaselineEntries } = require('@surea11y/core/baseline');",
					"",
					"const entries = buildBaselineEntries(result, { leanFail: true });",
				]}
			/>
			<p>
				Jeder Befund, der zu <code>fail</code> tendiert und unter <code>leanFailAs</code> den Build
				scheitern lässt (<code>leaningFailures(result)</code> aus <code>@surea11y/core</code>),
				bekommt nach den Fehlschlägen einen Eintrag mit <code>"lean": "fail"</code>:
			</p>
			<CodeBlock
				lang="json"
				lines={[
					'{ "ruleId": "heading-order", "reasonCode": "HEADING_ORDER_SKIPPED_LEVEL", "selector": "html > body > main > h3", "html": "<h3>Details</h3>", "lean": "fail" }',
				]}
			/>
			<p>
				Ein solcher Eintrag passt nur auf einen Befund mit Tendenz zu <code>fail</code> und
				derselben Identität. Ein gewöhnlicher Eintrag passt nur auf einen Fehlschlag.
			</p>
			<p>Was diese Einträge bewirken:</p>
			<ul>
				<li>
					Unter <code>leanFailAs</code> scheitert JUnit nicht an einem Befund, auf den sie passen.
					Seine <code>&lt;skipped&gt;</code>-Meldung zählt ihn zu den bekannten wahrscheinlichen
					Fehlschlägen.
				</li>
				<li>Unter <code>leanFailAs</code> belässt SARIF einen solchen Befund bei <code>warning</code>.</li>
				<li>Ohne <code>leanFailAs</code> ändern die Einträge nichts.</li>
				<li>
					<code>matchBaseline</code> lässt sie aus seinen Zählungen heraus, veraltete
					eingeschlossen, außer mit <code>{"{ leanFail: true }"}</code>. Dann vergleicht es sie in{" "}
					<code>leanFail</code> (
					<code>{"{ total, knownCount, newCount, newOccurrences, staleCount }"}</code>).
				</li>
				<li><code>--write-baseline</code> schreibt nur Fehlschläge.</li>
			</ul>
			<p>
				Tendenzen kommen in Minor-Releases hinzu, ein Upgrade kann also wahrscheinliche
				Fehlschläge bringen, die die Baseline nicht enthält. Erstellen Sie sie nach einem Upgrade
				mit <code>leanFail: true</code> neu und prüfen Sie den Diff. Wie Tendenzen ausgewählt und
				gemessen werden, steht in{" "}
				<a href={`${core}/docs/LEANS.md`}>
					<code>LEANS.md</code>
				</a>{" "}
				(auf GitHub).
			</p>

			<h2 id="upgrading">Upgrade</h2>
			<p>
				Die Identität eines Befunds enthält seinen Reason-Code, und ein Minor-Release kann einem
				Befund einen neuen geben. Eine Regel, die keinen gab (<code>DEFAULT</code>), gibt einen,
				oder ein Code wird nach Ursache in zwei geteilt. Siehe{" "}
				<a href={`${core}/docs/API_STABILITY.md#finding-identity`}>Identität eines Befunds</a> in{" "}
				<code>API_STABILITY.md</code> (auf GitHub).
			</p>
			<p>
				Der Befund ist derselbe, und eine vor dem Upgrade geschriebene Baseline passt weiterhin auf
				ihn. Jede Verschiebung steht in <code>src/baseline-moves.json</code> (Regel, alter Code,
				neue Codes). Ein Eintrag unter dem alten Code passt auf den Befund unter einem neuen, wenn
				der Rest seiner Identität (die Regel, das Markup und der Frame) gleich ist.
			</p>
			<p>
				<code>matchBaseline</code> und die Option <code>baselineEntries</code> des SARIF- und des
				JUnit-Berichts lesen sie alle. Ein Eintrag wird zuerst unter dem eigenen Code des Befunds
				gesucht. Er geht also nie an einen verschobenen Befund, wenn ein anderer Befund genau diese
				Identität hat.
			</p>

			<h3 id="moves-by-release">Verschiebungen nach Release</h3>
			<p>
				Die Tabelle gilt für ein Minor-Release: Eine Verschiebung steht darin ab dem Release, mit
				dem sie kam, bis zum nächsten Minor-Release, das sie entfernt. 1.15, 1.16, 1.17 und 1.19
				haben keinen Befund verschoben. 1.22 verschiebt diesen, gegenüber 1.21:
			</p>
			<DataTable
				label="In 1.22 verschobene Reason-Codes"
				rowKey="id"
				columns={[
					{ key: "rules", label: "Regel", wrap: true, width: "30%" },
					{ key: "from", label: "Alter Code", wrap: true },
					{ key: "to", label: "Neuer Code", wrap: true },
				]}
				rows={baselineMoves122}
			/>
			<p>
				Es ist eine Teilung: Der alte Code bleibt für einen Link in einer anderen Farbe unter 3:1. Der Befund ist kein Fehler mehr, sein Eintrag in einer Baseline mit Fehlern ist also veraltet. Ein Eintrag mit <code>lean: 'fail'</code> passt weiter auf ihn.
			</p>
			<p>1.21 hat diesen verschoben, gegenüber 1.20, und 1.22 hat ihn entfernt:</p>
			<DataTable
				label="In 1.21 verschobene Reason-Codes"
				rowKey="id"
				columns={[
					{ key: "rules", label: "Regel", wrap: true, width: "30%" },
					{ key: "from", label: "Alter Code", wrap: true },
					{ key: "to", label: "Neuer Code", wrap: true },
				]}
				rows={baselineMoves121}
			/>
			<p>
				Es ist eine Teilung: Der alte Code bleibt, wo sich der Hintergrund weiterhin nicht messen lässt. Eine von 1.20 geschriebene Baseline passt unter 1.21.x weiter darauf, nicht aber unter 1.22.
			</p>
			<p>1.20 hat diese verschoben, gegenüber 1.19, und 1.21 hat sie entfernt:</p>
			<DataTable
				label="In 1.20 verschobene Reason-Codes"
				rowKey="id"
				columns={[
					{ key: "rules", label: "Regel", wrap: true, width: "30%" },
					{ key: "from", label: "Alter Code", wrap: true },
					{ key: "to", label: "Neuer Code", wrap: true },
				]}
				rows={baselineMoves120}
			/>
			<p>
				Beide sind Teilungen: Die alten Codes bleiben für die Kinder jedes anderen Containers. Eine
				von 1.19 geschriebene Baseline passt unter 1.20.x weiter auf diese, nicht aber unter 1.21.
			</p>
			<p>1.18 hat diese verschoben, gegenüber 1.17, und 1.19 hat sie entfernt:</p>
			<DataTable
				label="In 1.18 verschobene Reason-Codes"
				rowKey="id"
				columns={[
					{ key: "rules", label: "Regel", wrap: true, width: "30%" },
					{ key: "from", label: "Alter Code", wrap: true },
					{ key: "to", label: "Neuer Code", wrap: true },
				]}
				rows={baselineMoves118}
			/>
			<p>
				Beide sind Teilungen: Der alte Code bleibt für die anderen Befunde der Regel. Eine von 1.17
				geschriebene Baseline passt also unter 1.18.x weiter auf diese, nicht aber unter 1.19.
				Bringen Sie sie unter 1.18.x auf den aktuellen Stand, wie unten beschrieben, bevor Sie auf
				1.19 wechseln.
			</p>
			<p>1.14 hat diese verschoben, gegenüber 1.13, und 1.15 hat sie entfernt:</p>
			<DataTable
				label="In 1.14 verschobene Reason-Codes"
				rowKey="id"
				columns={[
					{ key: "rules", label: "Regel", wrap: true, width: "45%" },
					{ key: "from", label: "Alter Code", wrap: true },
					{ key: "to", label: "Neuer Code", wrap: true },
				]}
				rows={baselineMoves}
			/>
			<p>
				Eine von 1.13 geschriebene Baseline passt also unter 1.14.x weiter auf diese, nicht aber
				unter 1.15. Dort ist ein Eintrag unter einem alten Code veraltet, und sein Befund ist neu.
				Bringen Sie eine solche Baseline unter 1.14.x auf den aktuellen Stand, wie unten
				beschrieben, bevor Sie auf 1.15 wechseln: <code>migrateBaselineEntries</code> kennt diese
				Verschiebungen in 1.15 nicht. Eine von 1.14 geschriebene Baseline passt unter 1.15, 1.16
				und 1.17 weiter.
			</p>

			<h3 id="bringing-a-baseline-up-to-date">Eine Baseline auf den aktuellen Stand bringen</h3>
			<p>
				Die Baseline nach einem Upgrade mit <code>--write-baseline</code> (oder{" "}
				<code>buildBaselineEntries</code>) neu zu erzeugen, schreibt jeden Befund unter seinem
				aktuellen Code. Die Tabelle wird überflüssig. Es akzeptiert aber auch jeden Befund, den das
				Upgrade neu meldet; prüfen Sie also den Diff.
			</p>
			<p>
				Um die Codes zu aktualisieren, ohne etwas Neues zu akzeptieren, schreiben Sie die Datei mit{" "}
				<code>migrateBaselineEntries</code> aus <code>@surea11y/core/baseline</code> um:
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"const { migrateBaselineEntries } = require('@surea11y/core/baseline');",
					"",
					"const file = JSON.parse(fs.readFileSync('baseline.json', 'utf8'));",
					"// With the scan's result, an entry for a split code takes the code its finding has now.",
					"file.entries = migrateBaselineEntries(file, result);",
					"fs.writeFileSync('baseline.json', JSON.stringify(file, null, 2) + '\\n');",
				]}
			/>
			<p>
				Die Funktion gibt eine Kopie der Einträge zurück, jeden verschobenen unter seinem neuen
				Code und alle anderen unverändert. Ohne Ergebnis schreibt sie nur die Verschiebungen um,
				die sie ohne den Befund erkennen kann: einen Code, den die Regel nicht mehr gibt und der zu
				genau einem neuen wurde (das <code>DEFAULT</code> von <code>img-alt-present</code>), keine
				Teilung.
			</p>

			<h3 id="when-an-outcome-changes">Wenn sich ein Ergebnis ändert</h3>
			<p>
				Ein Befund, dessen Ergebnis sich mit dem Upgrade geändert hat, ist etwas anderes. Eine
				Regel, die mit <code>fail</code> bewertet, wonach sie fragte, oder nach dem fragt, was sie
				mit <code>fail</code> bewertete, gibt einen Befund, den die Baseline nicht enthielt, oder
				keinen mehr, den sie enthielt. Das <a href={`${core}/CHANGELOG.md`}>Changelog</a> sagt,
				warum.
			</p>
			<p>
				Dasselbe gilt für einen Befund, der keine Tendenz zu <code>fail</code> mehr hat. In 1.18
				beurteilt <a href="/rules/aria-prohibited-attr/"><code>aria-prohibited-attr</code></a>{" "}
				<code>&lt;p&gt;</code>, <code>&lt;strong&gt;</code>, <code>&lt;time&gt;</code> und
				ähnliche Elemente nach ihrer Rolle. So ergibt <code>&lt;p aria-label&gt;</code>{" "}
				<code>ARIA_ATTR_PROHIBITED</code> ohne Tendenz, wo es{" "}
				<code>ARIA_ATTR_PROHIBITED_ROLELESS_NEEDS_REVIEW</code> mit Tendenz zu <code>fail</code>{" "}
				ergab. Ein dafür mit <code>leanFail: true</code> geschriebener Eintrag ist unter 1.18
				veraltet.
			</p>

			<h2 id="several-profiles">Ein Scan mehrerer Profile</h2>
			<p>
				Ein Ergebnis <a href="/configuration/engine-options/#several-profiles">mehrerer Profile</a>{" "}
				(<code>engineOptions.profile</code> als Liste, ab core 1.15.0) führt jeden Befund einmal
				auf. Was jedes Profil daraus macht, steht in <code>verdicts</code>.
			</p>
			<p>
				Ein Baseline-Eintrag ist der Befund, nach Regel, Reason-Code und Markup. Ein Eintrag deckt
				ihn also unter jedem Profil ab, und eine aus dem Scan eines einzigen Profils geschriebene
				Baseline passt weiterhin auf dieselben Befunde in einem Scan mehrerer.
			</p>

			<h2 id="scanning-at-several-viewport-widths">Scannen bei mehreren Viewport-Breiten</h2>
			<p>
				Ein Baseline-Eintrag hält den Viewport nicht fest, und das Matching verwendet ihn nicht:
				Dasselbe Element mit demselben Mangel passt bei jeder Breite. Das passt zu einer Seite,
				deren Befunde nicht von ihrem Layout abhängen.
			</p>
			<p>
				Eine layoutabhängige Regel kann bei einer Breite fehlschlagen und bei einer anderen nicht.
				Beispiele sind{" "}
				<a href="/rules/text-spacing-content-loss/">
					<code>text-spacing-content-loss</code>
				</a>{" "}
				und{" "}
				<a href="/rules/target-size-minimum/">
					<code>target-size-minimum</code>
				</a>
				. Führen Sie für eine Seite, die bei mehreren Breiten gescannt wird,{" "}
				<strong>eine Baseline pro Breite</strong>: <code>a11y-baseline-390.json</code>,{" "}
				<code>a11y-baseline-1280.json</code>.
			</p>
			<p>
				Eine einzige Baseline, die aus allen Breiten geschrieben wurde, steuert den Build trotzdem
				korrekt, denn ein Befund ist nur dann neu, wenn kein Eintrag auf ihn passt. Dann meldet aber
				jeder Lauf die Befunde der anderen Breiten als veraltet, und die Zahl der veralteten
				Einträge sagt Ihnen nicht mehr, was behoben wurde.
			</p>

			<h2 id="file-format">Dateiformat</h2>
			<CodeBlock
				lang="json"
				lines={[
					"{",
					'  "version": 1,',
					'  "generatedAt": "2026-07-30T12:00:00.000Z",',
					'  "entries": [',
					'    { "ruleId": "img-alt-present", "reasonCode": "TEXT_ALTERNATIVE_MISSING", "selector": "html > body > img", "html": "<img src=\\"logo.png\\">" }',
					"  ]",
					"}",
				]}
			/>
			<p>
				<code>--baseline &lt;path&gt;</code> lehnt eine Datei, die nicht{" "}
				<code>{"{ version: 1, entries: [...] }"}</code> ist, mit einem klaren Fehler (Exit-Code 2)
				ab. Es versucht nicht, ein älteres oder anderes Format zu erraten. Seit{" "}
				<code>@surea11y/cli</code> 1.6.0 lehnt es auch eine Datei mit einem Eintrag ab, der keiner
				ist, vor dem Scan, mit Datei und Eintrag im Fehler.
			</p>
			<p>
				<code>matchBaseline</code> und die Option <code>baselineEntries</code> der SARIF- und
				JUnit-Reporter nehmen die Datei so, wie sie gespeichert ist (<code>JSON.parse</code> davon),
				oder ihre <code>entries</code>-Liste. <code>null</code> oder keine Baseline hat keine
				Einträge, also ist jeder Fehlschlag neu.
			</p>
			<p>
				Alles andere wirft einen <code>TypeError</code> mit <code>code: 'INVALID_BASELINE'</code>{" "}
				(ab core 1.16.0; frühere Versionen lasen es als leere Baseline, wodurch jeder Fehlschlag
				kommentarlos neu war). Die Meldung sagt, was falsch ist:
			</p>
			<ul>
				<li>ein String oder ein Objekt ohne <code>entries</code>-Liste;</li>
				<li>ein Eintrag, der kein Objekt ist oder keine <code>ruleId</code> hat;</li>
				<li>
					ein <code>reasonCode</code>, <code>selector</code> oder <code>html</code>, der weder ein
					String noch <code>null</code> ist;
				</li>
				<li>ein <code>frame</code>, der keine Liste von Strings ist.</li>
			</ul>
			<p>
				<code>migrateBaselineEntries</code> prüft ihn genauso.
			</p>

			<h2 id="incomplete-scan">Ein unvollständiger Scan</h2>
			<p>
				Ein Scan, der nicht alles geprüft hat, was er ausgewählt hat, kann nicht sagen, dass er
				nichts Neues gefunden hat. Sein Zeitbudget (<code>engineOptions.timeBudgetMs</code>, siehe{" "}
				<a href="/configuration/engine-options/#a-time-budget-timebudgetms">Engine-Optionen</a>)
				kann aufgebraucht sein, bevor jede Regel lief. Dann ergänzt <code>matchBaseline</code>{" "}
				seine Rückgabe um <code>{"incomplete: { notRun }"}</code>, die IDs der Regeln, die nicht
				liefen.
			</p>
			<p>
				Ein Gate, das <code>newCount</code> liest, muss auch bei <code>incomplete</code>{" "}
				fehlschlagen, wie es die Reporter für SARIF und JUnit tun (ein Fehler je nicht ausgeführter
				Regel). Schreiben Sie aus einem solchen Scan keine Baseline: Sie enthält keinen der Fehler
				der Regeln, die nicht liefen.
			</p>

			<h3 id="capped-results">Begrenzte Ergebnisse</h3>
			<p>
				Ein durch <code>engineOptions.output.maxOccurrencesPerRule</code> begrenztes Ergebnis (siehe{" "}
				<a href="/results-reports/output-schema/#occurrence-cap">Ausgabeschema</a>) listet nur einen
				Teil der Vorkommen jeder Regel. Es kann keine vollständige Baseline bilden: Die
				weggelassenen Fehler bekommen keinen Eintrag, und jeder spätere Scan findet sie neu.
			</p>
			<p>
				<code>buildBaselineEntries</code> warnt, wenn es ein solches Ergebnis erhält oder eines, das
				sein Zeitbudget abgebrochen hat. Schreiben Sie die Baseline aus einem Scan ohne Obergrenze.
			</p>
			<p>
				Beim Abgleich mit einer Baseline lässt sich ein Fehler, den die Obergrenze weggelassen hat,
				nicht mit ihren Einträgen vergleichen; er zählt also als neu. <code>matchBaseline</code>{" "}
				zählt ihn zu <code>totalFail</code> und <code>newCount</code> und nennt die Zahl in{" "}
				<code>incomplete.occurrencesOmitted</code>.
			</p>
			<p>
				Mit <code>leanFail: true</code> zählt ein weggelassener Befund mit Tendenz zu{" "}
				<code>fail</code> ebenso als neu. <code>leanFail</code> zählt ihn zu seinem{" "}
				<code>total</code> und <code>newCount</code>, und{" "}
				<code>incomplete.occurrencesOmittedLeaningFail</code> nennt die Zahl. Die Einträge, auf die
				er gepasst hätte, können dann als veraltet zählen.
			</p>

			<h2>Kombination mit <code>--json</code></h2>
			<p>
				Wenn <code>--baseline</code> oder <code>--write-baseline</code> zusammen mit{" "}
				<code>--json</code> verwendet wird, erhält das ausgegebene Objekt neben dem normalen
				Engine-Ergebnis einen Schlüssel <code>baseline</code>. Das betrifft nur die CLI-Ausgabe: Es
				ist nicht Teil des im Ausgabeschema beschriebenen Ergebnisvertrags der Engine.
			</p>
			<ul>
				<li>
					<code>--write-baseline</code>:{" "}
					<code>{'{ mode: "write", path, entries: <number written> }'}</code>
				</li>
				<li>
					<code>--baseline</code>:{" "}
					<code>
						{'{ mode: "check", totalFail, knownCount, newCount, staleCount, newOccurrences: [...] }'}
					</code>
				</li>
			</ul>

			<h2>Alternative: zwei Scans selbst vergleichen</h2>
			<p>
				Vielleicht passen Ihre Seiten nicht in dieses Modell, mit viel dynamischem Inhalt innerhalb
				der gemeldeten Elemente selbst. Als Ausweg bleibt immer, zwei vollständige{" "}
				<code>--json</code>-Ausgaben selbst zu vergleichen. Siehe{" "}
				<a href={`${core}/docs/INTEGRATION.md#ci-gating-a-build-on-the-result`}>
					<code>INTEGRATION.md</code>
				</a>{" "}
				(auf GitHub). Damit haben Sie die volle Kontrolle über die Identitäts- und Matching-Logik,
				müssen sie aber selbst schreiben.
			</p>
		</>
	);
}
