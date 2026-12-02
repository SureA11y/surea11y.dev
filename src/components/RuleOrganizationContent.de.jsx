import React from "react";
import rules from "../data/rules.generated.json";
import { DataTable } from "./design-system/data/DataTable.jsx";
import { ResultBadge } from "./design-system/results/ResultBadge.jsx";

const familyRows = [
	{ id: "present", ruleId: <code>img-alt-present</code>, family: <code>img</code>, intent: <code>present</code>, type: "automatisch" },
	{ id: "quality", ruleId: <code>img-alt-quality</code>, family: <code>img</code>, intent: <code>quality</code>, type: "manuell" },
	{ id: "decorative", ruleId: <code>img-alt-decorative</code>, family: <code>img</code>, intent: <code>decorative</code>, type: "manuell" },
];

export function RuleOrganizationContent() {
	return (
		<>
			<p>
				Diese Seite beschreibt, wie die {rules.length} Regeln im <a href="/rules/">Katalog</a>{" "}
				aufgebaut sind. Das hilft Ihnen, ein Ergebnis einzuordnen oder die gesuchte Regel zu finden.
				Es gibt wieder, was im Regelwerk existiert, kein abstraktes Konzept.
			</p>

			<h2>Automatisch vs. manuell</h2>
			<p>
				Der <code>type</code> jeder Regel ist eine von zwei Arten. Der Unterschied betrifft, was die
				Regel <em>entscheiden kann</em>, nicht, welches Ergebnis sie gerade meldet.
			</p>
			<dl>
				<dt>automatisch</dt>
				<dd>
					Entscheidet deterministisch, ohne Heuristiken und ohne Raten. Kann <code>fail</code>{" "}
					melden. Meldet trotzdem <code>cantTell</code> in den unten aufgeführten Situationen.
				</dd>
				<dt>manuell</dt>
				<dd>
					Zeigt an, dass eine Person entscheiden muss: Die Regel kann nicht entscheiden, ob das
					Gefundene ein Problem ist. Meldet <code>cantTell</code> oder <code>notApplicable</code>,
					und <code>pass</code> nur dann, wenn sie die Antwort findet, die keine Beurteilung
					braucht. Meldet nie <code>fail</code>.
				</dd>
			</dl>

			<h3 id="automatic-rules-that-report-canttell">Wann eine automatische Regel cantTell meldet</h3>
			<ul>
				<li>
					Es gibt einen echten Verstoß, der aber für sich allein nicht belegt, dass das zugeordnete
					WCAG-Kriterium verletzt ist. Das ist eine ARIA-Anforderung an Autoren oder das
					HTML-Inhaltsmodell, bei denen der bereitgestellte Name, die Rolle und der Wert erhalten
					bleiben. Die ARIA- und HTML-Strukturregeln kennzeichnen es mit der Unsicherheit{" "}
					<code>spec-only</code>.
				</li>
				<li>
					Die Regel entscheidet, dass eine Best Practice verletzt ist, beansprucht kein
					Erfolgskriterium, und das Gefundene muss niemandem schaden: Die Rolle oder das Element
					erreicht assistive Technologien so, wie es ist. Beispiele: <code>aria-allowed-role</code>,{" "}
					<code>landmark-role-name-present</code>, als Best Practice getaggt.
				</li>
				<li>
					Die Regel kann nur bestätigen, dass ein Mechanismus <em>vorhanden</em> ist. Ob das
					Vorhandene gültig ist, gehört einer Schwesterregel: <code>aria-required-children</code> ist
					mit <code>aria-prohibited-children</code> gepaart.
				</li>
				<li>
					Die Regel kann nicht ohne Raten entscheiden und fragt deshalb, statt fehlzuschlagen. Die
					Fälle stehen unten.
				</li>
				<li>
					Die Regel wirft eine Ausnahme. Sie wird zur Absicherung als <code>cantTell</code>{" "}
					gemeldet.
				</li>
			</ul>
			<p>Die Fälle, in denen eine Regel fragt, statt zu raten:</p>
			<ul>
				<li>
					ein Name, der aus einem geschlossenen Shadow Root, aus <code>ElementInternals</code>, die
					die Engine nicht lesen kann, oder aus zu tief verschachteltem Inhalt stammen kann (die{" "}
					<code>*-name-present</code>-Regeln);
				</li>
				<li>
					Text, der nach dem Erhöhen der Abstände abgeschnitten werden oder sich überlappen kann (
					<code>text-spacing-content-loss</code>);
				</li>
				<li>
					ein Orientierungs-Media-Block, der ein anderes Element als den Inhalt der Seite dreht (
					<code>css-orientation-lock</code>);
				</li>
				<li>
					ein Platzhalter unter seinem Verhältnis, bei dem sich nicht erkennen lässt, ob seine
					Farben die der Seite oder des Browsers sind, oder ein einzelnes Zeichen, das für den Namen
					seines Bedienelements steht, unter seinem Verhältnis (<code>contrast-minimum</code>);
				</li>
				<li>
					eine Farbe oder Größe, die sich nicht berechnen lässt (die Kontrastregeln,{" "}
					<code>target-size-minimum</code>).
				</li>
			</ul>

			<h3 id="when-a-manual-rule-reports-pass">Wann eine manuelle Regel pass meldet</h3>
			<p>
				<a href="/rules/landmark-unique/"><code>landmark-unique</code></a> kann nicht entscheiden, ob
				zwei Landmarks mit demselben Namen ein Problem sind: Die APG erlaubt das, wenn ihr Inhalt
				identisch ist. Also ergibt das <code>cantTell</code>. „Alle Namen unterscheiden sich“ ist
				dagegen eine Tatsache, also ergibt das <code>pass</code>.
			</p>
			<p>
				Eine Regel, die eine Person jedes gefundene Ziel beurteilen lässt, meldet nie{" "}
				<code>pass</code>. Ob die Textalternative eines Bildes zutrifft, ist eine solche Frage.
			</p>
			<p>
				Eine manuelle Regel, die nur dort fragt, wo eine Heuristik ein Anzeichen findet, und keines
				findet, meldet <code>notApplicable</code>, nicht <code>pass</code>. Sie gilt nur für das, was
				ihre Heuristik markiert, und dort nichts zu finden, zeigt nicht, dass alles in Ordnung ist.
			</p>
			<p>
				<a href="/rules/image-redundant-alt/"><code>image-redundant-alt</code></a> sucht
				Alternativtext, der den Text neben dem Bild wiederholt. Keinen zu finden, sagt nichts
				darüber, ob der Alternativtext stimmt. Diese Regeln arbeiten genauso:
			</p>
			<ul>
				<li><a href="/rules/form-control-label-quality/"><code>form-control-label-quality</code></a></li>
				<li><a href="/rules/password-paste-enabled/"><code>password-paste-enabled</code></a></li>
				<li><a href="/rules/scrollable-region-focusable/"><code>scrollable-region-focusable</code></a></li>
				<li><a href="/rules/image-of-text/"><code>image-of-text</code></a></li>
			</ul>

			<h3 id="best-practice-rules">Best-Practice-Regeln</h3>
			<p>
				Eine als Best Practice getaggte Regel beansprucht kein Erfolgskriterium. Sie meldet trotzdem{" "}
				<code>fail</code>, wenn das, was sie entscheidet, selbst eine Barriere ist. Eine leere
				Überschrift wird als Überschrift ohne Inhalt angesagt (
				<a href="/rules/empty-heading/"><code>empty-heading</code></a>, wie die ACT-Regel des W3C
				dafür es meldet).
			</p>
			<p>
				Ihr <code>fail</code> sagt, dass die eigene Erwartung der Regel nicht erfüllt ist, nicht die
				eines Kriteriums: Keine zusammengesetzte WCAG-Regel zählt es mit. Wo der Befund niemandem
				schaden muss, meldet sie stattdessen <code>cantTell</code>, wie oben.
			</p>

			<h3 id="two-kinds-of-canttell">Zwei Arten von cantTell</h3>
			<p>
				<strong>Ein <code>cantTell</code> einer manuellen Regel ist nicht dasselbe Ereignis wie ein{" "}
				<code>cantTell</code> einer automatischen Regel, auch wenn der Wert identisch ist.</strong>{" "}
				Die automatische Regel hat entschieden und teilt Ihnen mit, was sie gefunden hat. Die
				manuelle Regel teilt Ihnen mit, dass sich die Frage anhand des Markups überhaupt nicht
				entscheiden lässt.
			</p>
			<p>
				In beiden Fällen sagt das <code>cantTell</code> einer Core-Regel, wie es zu beantworten ist (
				<code>howToCheck</code>). Manche sagen auch, wohin die Hinweise der Seite deuten (
				<code>lean</code>). Siehe <a href="/results-reports/output-schema/#leans">Tendenzen</a>. Die
				vollständige Referenz zu Ergebnis, Schweregrad und Konfidenz finden Sie unter{" "}
				<a href="/results-reports/output-schema/">Ausgabeschema</a>.
			</p>

			<h2>Wie Regel-IDs aufgebaut sind</h2>
			<p>
				Eine Regel-ID folgt in der Regel dem Muster <code>&lt;family&gt;-&lt;intent&gt;</code>:
				zuerst, auf welche Elemente oder welchen Mechanismus die Regel zielt, dann, welche Frage sie
				dazu stellt. Die Familie der Bildalternativen (WCAG 1.1.1) ist das deutlichste Beispiel:
			</p>
			<DataTable
				label="Beispiele für Regel-IDs"
				rowKey="id"
				columns={[
					{ key: "ruleId", label: "Regel-ID", mono: true },
					{ key: "family", label: "Familie", mono: true },
					{ key: "intent", label: "Absicht", mono: true },
					{ key: "type", label: "Typ" },
				]}
				rows={familyRows}
			/>
			<dl>
				<dt><code>present</code></dt>
				<dd>Prüft, ob ein erforderlicher Mechanismus vorhanden ist. In der Regel automatisch.</dd>
				<dt><code>quality</code></dt>
				<dd>Prüft Angemessenheit, Korrektheit oder Aussagekraft. Immer manuell.</dd>
				<dt><code>decorative</code></dt>
				<dd>Prüft die korrekte Behandlung rein dekorativer Inhalte. Immer manuell.</dd>
			</dl>
			<p>
				Die Absicht bestimmt, ob eine Regel überhaupt automatisch sein <em>kann</em>. „Ist etwas
				vorhanden?“ lässt sich oft allein aus dem Markup entscheiden, „Ist es gut?“ fast nie.
			</p>
			<p>
				Nach derselben Logik funktionieren auch die Links unter <strong>Verwandte Regeln</strong>{" "}
				auf jeder Regelseite. Dort werden Regeln derselben Familie (alles vor dem letzten{" "}
				<code>-</code>-Segment der ID) gruppiert.
			</p>
			<p>
				Das Regelwerk umfasst neben <code>img</code> Dutzende weiterer Familien:{" "}
				<code>aria-*</code>, <code>contrast-*</code>, <code>dialog-*</code>, <code>iframe-*</code>,{" "}
				<code>label-*</code>, <code>link-*</code>, <code>list-*</code>, <code>landmark-*</code> und
				mehr. Der <a href="/rules/">Katalog</a> ist die aktuelle, generierte Liste.
			</p>
			<p>
				Regeln mischen nie Familien: Jede fragt eine Art von Element ab, mit dafür geeigneten
				Helfern. Deshalb hat das Regelwerk {rules.length} eng gefasste Regeln statt eines Dutzends
				breiter.
			</p>
			<p>
				Zwei Prüfungen, die sich darin unterscheiden, was sie entscheiden, worauf sie zielen oder
				welche WCAG-Facette sie abdecken, bleiben getrennte Regeln. So muss ein Ergebnis nie
				nachträglich entwirrt werden, um zu sagen, was gefunden wurde.
			</p>

			<h2>WCAG-Facetten</h2>
			<p>
				Ein WCAG-Erfolgskriterium ist meist größer, als eine einzelne Regel deterministisch
				entscheiden kann. Intern wird jedes Erfolgskriterium in benannte „Facetten“ zerlegt.
			</p>
			<p>
				Bei 1.1.1 Nicht-Text-Inhalt etwa: ob ein <code>alt</code>-Attribut vorhanden ist, ob sein
				Text aussagekräftig ist und ob dekorative Bilder korrekt mit leerem Alternativtext
				gekennzeichnet sind. Eine Regel ist einer oder mehreren Facetten zugeordnet. Oft decken
				mehrere Regeln verschiedene Facetten desselben Erfolgskriteriums ab, wie die
				img-alt-Familie oben für 1.1.1.
			</p>
			<p>
				Das ist wichtig beim Lesen des Ergebnisses einer zusammengesetzten Regel (Zusammenfassung
				pro WCAG-Erfolgskriterium). Eine zusammengesetzte Regel ergibt nur dann <code>pass</code>,
				wenn ihre Regeln alles prüfen, was das Kriterium verlangt, und das tut noch keine. Wo also
				jede automatisierte Prüfung für ein Erfolgskriterium ohne Befund bleibt, ist die
				zusammengesetzte Regel <ResultBadge lang="en" state="unknown" size="sm" />, teilweise
				geprüft: <strong>Die Facetten, die ihre Regeln abdecken, sind erfüllt, und den Rest prüft
				eine Person</strong>.
			</p>
			<p>
				Unter <a href="/conformance/wcag-mapping/">WCAG-Konformitätszuordnung</a> finden Sie die drei
				Ebenen (atomare Regeln, Facetten, zusammengesetzte Regeln) und wie das Ergebnis einer
				zusammengesetzten Regel berechnet wird. Jede Facette eines Kriteriums, die eine Regel
				bewertet, hat ein Prüfverfahren: wie eine Person sie von Hand prüft. Siehe{" "}
				<a href="/conformance/procedures/">Prüfverfahren</a>.
			</p>
		</>
	);
}
