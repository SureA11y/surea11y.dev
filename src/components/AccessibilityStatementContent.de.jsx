import React from "react";
import { formatDate, manualTest, released } from "./statementDates.js";

const core = "https://github.com/SureA11y/core";

export function AccessibilityStatementContent() {
	return (
		<>
			<p>
				Diese Erklärung gilt für <strong>surea11y.dev</strong>, die Website, die Sie gerade lesen.
				Sie gilt nicht für die Befunde, die ein Scan Ihrer eigenen Website liefert: Diese
				behandelt <a href="/conformance/wcag-mapping/">Konformität</a>.
			</p>

			<h2>Konformitätsziel</h2>
			<p>
				Diese Website soll{" "}
				<a href="https://www.w3.org/TR/WCAG22/">WCAG 2.2</a> auf Stufe AA erfüllen. Sie folgt
				denselben Markenregeln, die für jede Produktoberfläche von SureA11y gelten:
			</p>
			<ul>
				<li>
					Farbe ist nie das einzige Signal. Status- und Aktiv-Zustände kombinieren Farbe immer mit
					einem zweiten Hinweis: einer Unterstreichung, einem Symbol, einem Wort.
				</li>
				<li>
					Jedes interaktive Bedienelement hat einen sichtbaren Fokusrahmen und eine Zielgröße von
					mindestens 44 px.
				</li>
				<li>Jedes Icon, das nicht rein dekorativ ist, hat eine Textalternative.</li>
			</ul>

			<h2>Wie diese Website getestet wird</h2>
			<p>
				Diese Website wird vom selben Team gebaut, das <code>@surea11y/core</code> entwickelt. Es
				wäre seltsam, gerade hier auf Tests mit der eigenen Engine zu verzichten. Das SureA11y-Team ist für die Barrierefreiheit dieser Website verantwortlich.
			</p>
			<p>
				Jede Änderung wird mit <code>@surea11y/core</code> selbst gescannt, in einem echten
				Browser (Chromium, über <code>@surea11y/playwright</code>), gegen WCAG 2.2 AA bei 375 und
				1280 px Breite. Nichts wird veröffentlicht, solange dieser Scan ein <code>fail</code>{" "}
				meldet. Jeder echte Befund wird behoben, nicht wegdiskutiert.
			</p>
			<p>
				Jede Änderung läuft über einen <span lang="en">Pull Request</span>, und ein <span lang="en">Pull Request</span> kann nicht gemergt werden, solange eine Prüfung fehlschlägt, auch dieser Scan.
			</p>
			<p>
				Dieser Scan hat eigene, ehrliche Grenzen. Er sieht einen Zustand jeder Seite, bei diesen
				beiden Breiten. Was er nicht entscheiden kann, meldet er als <code>cantTell</code>, damit
				eine Person es prüft. Siehe{" "}
				<a href="/help/known-limitations/">Bekannte Einschränkungen</a>.
			</p>
			<p>
				<a href="/tested/">
					<img
						src="/badge/surea11y-tested-light-32.svg"
						alt="SureA11y tested"
						lang="en"
						width="204"
						height="32"
					/>
				</a>
			</p>
			<p>
				<strong>Automatisierte Scans sind immer nur eine Untergrenze, keine Obergrenze</strong>, deshalb sind sie
				nicht die einzige Prüfung, die diese Website erhält. Auf dieser Haltung baut das ganze
				Projekt auf: Automatisierte Werkzeuge können Ihnen nicht alles sagen. Änderungen werden
				außerdem manuell auf Barrierefreiheit getestet:
			</p>
			<ul>
				<li>Navigation nur mit der Tastatur;</li>
				<li>ein Durchgang mit einem Screenreader;</li>
				<li>
					eine Prüfung der Dinge, die kein automatisiertes Werkzeug überhaupt beurteilen kann: ob
					eine Überschrift tatsächlich beschreibt, was folgt, ob die Fokusreihenfolge der
					visuellen Reihenfolge entspricht, ob Inhalte, die erst nach einer Interaktion
					erscheinen, trotzdem erreichbar sind.
				</li>
			</ul>
			<p>
				Die letzten manuellen Tests fanden am <time dateTime={manualTest}>{formatDate(manualTest, "de")}</time> statt. Diese Version der Website wurde am <time dateTime={released}>{formatDate(released, "de")}</time> veröffentlicht.
			</p>

			<h2>Bekannte Lücken</h2>
			<ul>
				<li>
					Das Inhaltsverzeichnis „Auf dieser Seite“ hebt Ihre aktuelle Scroll-Position nicht
					hervor — dafür wäre clientseitiges JavaScript nötig, und diese Website liefert bewusst
					keines aus. Die Links selbst funktionieren mit Tastatur und Screenreader ganz normal;
					es fehlt nur die „Sie sind hier“-Hervorhebung beim Scrollen.
				</li>
				<li>
					Codebeispiele werden absichtlich auf dunklem Hintergrund dargestellt, obwohl der Rest
					der Website hell ist — dieselbe Ausnahme „ein Terminal ist ein Terminal“, die im
					Designsystem dieser Website dokumentiert ist. Wenn diese Kontrastkombination für Sie
					schwer lesbar ist: Der Text jedes Codebeispiels lässt sich vollständig als reiner Text
					markieren und kopieren.
				</li>
			</ul>

			<h2>Ein Problem melden</h2>
			<p>
				Wenn sich etwas auf dieser Website mit Tastatur, Screenreader oder einer anderen
				assistiven Technologie schwer bedienen lässt,{" "}
				<a href={`${core}/issues`}>eröffnen Sie bitte ein Issue auf GitHub</a>. Geben Sie die URL
				der Seite an, was Sie tun wollten und was stattdessen passiert ist — dieselben Details,
				die Sie von jeder Person erwarten würden, die einen Fehler in der Engine selbst meldet.
			</p>
		</>
	);
}
