import React from "react";
import { CodeBlock } from "./design-system/core/CodeBlock.jsx";
import { DataTable } from "./design-system/data/DataTable.jsx";

// Official asset location (Q-5). These URLs are permanent.
const badge = "https://surea11y.dev/badge";
// What this page shows and offers to download is served by the site itself.
const ownBadge = "/badge";

const variants = ["light", "dark", "mono-light", "mono-dark"];

const sizeRows = [
	{ id: "20", size: "20", use: "Neben anderen Badges in einer README", dims: "128 × 20" },
	{ id: "26", size: "26", use: "Die Standardgröße", dims: "166 × 26" },
	{ id: "32", size: "32", use: "Erklärungen zur Barrierefreiheit und Dokumentation", dims: "204 × 32" },
];

function Downloads(_, row) {
	return variants.map((variant, i) => (
		<React.Fragment key={variant}>
			{i > 0 && " · "}
			<a href={`${ownBadge}/surea11y-tested-${variant}-${row.size}.svg`} download>
				{`${variant}-${row.size}.svg`}
			</a>
		</React.Fragment>
	));
}

export function TestedContent() {
	return (
		<>
			<p>
				{/* Decorative here: the <h1> above already says "surea11y · tested". */}
				<img
					src={`${ownBadge}/surea11y-tested-light-32.svg`}
					alt=""
					width="204"
					height="32"
				/>
			</p>
			<p>
				<strong>
					<code>surea11y · tested</code> bedeutet, dass SureA11y regelmäßig dazu gehört, wie ein
					Projekt auf Barrierefreiheit getestet wird.
				</strong>{" "}
				Einfach gesagt: <em>mit SureA11y getestet</em>.
			</p>
			<p>
				Mehr bedeutet es nicht. Es beschreibt, wie die Menschen hinter einer Website, einer App
				oder einem Projekt ihre Arbeit testen. Über das Ergebnis dieser Tests sagt es nichts aus.
			</p>

			<h2>Was es nicht bedeutet</h2>
			<p>Das Badge bedeutet nicht,</p>
			<ul>
				<li>dass die Website, die App oder das Projekt barrierefrei ist;</li>
				<li>dass sie WCAG oder einer anderen Norm entspricht;</li>
				<li>dass sie eine Barrierefreiheitsprüfung oder jeden automatischen Check bestanden hat;</li>
				<li>dass SureA11y sie geprüft, zertifiziert, freigegeben oder empfohlen hat;</li>
				<li>dass sie keine Barrieren hat.</li>
			</ul>
			<p>
				„<span lang="en">Tested</span>“ beschreibt, wie ein Projekt getestet wird, nicht ein
				Ergebnis. Es bedeutet weder, dass jeder Check bestanden wurde, noch, dass jedes
				WCAG-Kriterium bewertet wurde.
			</p>

			<h2>Wer es anbringt</h2>
			<p>
				Die Menschen, die das Projekt oder die Website betreiben. Sie zeigen es selbst, als eigene
				Aussage darüber, wie sie arbeiten. SureA11y vergibt das Badge nicht, führt keine Liste
				seiner Nutzer und prüft nicht jede Verwendung. Das Badge gilt nur für das, was SureA11y
				tatsächlich testet.
			</p>
			<p>
				Wer es verwendet, wird gebeten, <a href="#rules">die Regeln weiter
				unten</a> einzuhalten. Diese öffentlichen Regeln und die Erklärung auf dieser Seite, zu
				der jedes Badge direkt oder über die Erklärung zur Barrierefreiheit seiner Website führt,
				halten die Bedeutung des Badges klar.
			</p>

			<h2>Wenn Sie dieses Badge gesehen haben</h2>
			<p>
				Die Menschen hinter dieser Website oder diesem Projekt sagen, dass sie sie mit SureA11y
				prüfen, einem automatischen Testwerkzeug für Barrierefreiheit, als Teil ihrer Tests.
			</p>
			<p>
				Automatische Checks finden manche Barrieren, nicht alle. Das Badge sagt Ihnen also, wie
				dort gearbeitet wird, nicht, dass die Website barrierefrei ist.
			</p>
			<p>
				Wenn Sie auf eine Barriere stoßen, sagen Sie es den Betreibern: Deren Erklärung zur
				Barrierefreiheit oder Kontaktseite ist der Ort, sie zu melden.
			</p>

			<h3>Was automatische Tests sagen können und was nicht</h3>
			<p>
				SureA11y prüft Seiten anhand von Barrierefreiheitsregeln. Manche Fragen lassen sich aus
				der Seite selbst beantworten, jedes Mal mit derselben Antwort. Andere hängen von
				Bedeutung, Kontext oder davon ab, wie etwas im echten Gebrauch funktioniert, und nur ein
				Mensch kann sie beurteilen.
			</p>
			<p>SureA11y hält beides auseinander. Jeder Check endet mit einem von vier Ergebnissen:</p>
			<ul>
				<li>
					<strong lang="en">pass</strong>: Der Check hat in dem, was er bestimmen kann, keinen Verstoß
					gefunden;
				</li>
				<li>
					<strong lang="en">fail</strong>: Der Check hat einen Verstoß gefunden, den er mit Sicherheit
					bestimmen kann;
				</li>
				<li>
					<strong lang="en">can't tell</strong>: Der Check hat etwas gefunden, das ein Mensch
					beurteilen muss, und sagt, worauf zu achten ist;
				</li>
				<li>
					<strong lang="en">not applicable</strong>: Der Check hatte nichts zu prüfen.
				</li>
			</ul>
			<p>
				Wo SureA11y nicht sicher sein kann, meldet es „<span lang="en">can't tell</span>“, statt
				zu raten. Diese Ehrlichkeit bedeutet auch, dass automatische Ergebnisse nie das ganze Bild
				sind. Tests durch Menschen, mit Tastatur, Screenreader, Zoom und echten Aufgaben, sind eine
				eigene Tätigkeit, und dieses Badge steht nicht für sie.
			</p>
			<p>
				Kein Werkzeug, auch nicht SureA11y, kann allein feststellen, dass eine Website barrierefrei
				ist oder WCAG entspricht.
			</p>

			<h2>Wenn Sie dieses Badge verwenden möchten</h2>
			<p>
				<strong>Zeigen Sie ehrlich, wie Sie testen.</strong> Das Badge sagt anderen, dass
				automatische Barrierefreiheits-Checks dazu gehören, wie Sie entwickeln, und verlinkt auf
				eine klare Erklärung dessen, was diese Checks finden können und was nicht. So müssen Sie
				sie nicht selbst schreiben.
			</p>
			<p>
				Außerdem gibt es Ihrer Erklärung zur Barrierefreiheit oder Ihrem Abschnitt „So testen wir“
				einen konkreten Bezugspunkt. Und es macht Barrierefreiheitstests als Teil gewöhnlicher
				Entwicklungsarbeit sichtbar, wie die Build- und Test-Badges daneben.
			</p>

			<h3>Dürfen Sie es verwenden?</h3>
			<p>
				Sie dürfen <code>surea11y · tested</code> an etwas nur zeigen, solange <strong>alle vier</strong> Bedingungen zutreffen:
			</p>
			<ol>
				<li>
					<strong>SureA11y prüft, was das Badge trägt.</strong> Es läuft auf genau diesen Seiten, Bildschirmen oder Komponenten, nicht nur auf etwas, das damit zusammenhängt. Es kann über{" "}
					<a href="/getting-started/">
						<code>@surea11y/core</code>
					</a>
					, die <a href="/getting-started/cli/">CLI</a>, eine offizielle Integration oder jedes Werkzeug laufen, das die SureA11y-Engine ausführt.
				</li>
				<li>
					<strong>Es läuft bei jeder Änderung oder in einem festen Rhythmus.</strong> Das kann in CI sein, in Ihrer Testsuite oder als Check vor jedem Release. Einmal ausprobieren zählt nicht.
				</li>
				<li>
					<strong>Jemand kümmert sich um die Ergebnisse.</strong> Ein Mensch prüft sie, oder Ihre Werkzeuge reagieren darauf, zum Beispiel indem sie einen CI-Build fehlschlagen lassen. Ergebnisse, die niemand ansieht, zählen nicht. Das Badge sagt nicht, wie die Ergebnisse waren oder was damit geschah. Das ist eine Sache zwischen Ihnen und Ihren Nutzern.
				</li>
				<li>
					<strong>Sie veröffentlichen, wie Sie mit Barrierefreiheit umgehen.</strong> Neben dem Badge, in Ihrer README oder in Ihrer Erklärung zur Barrierefreiheit veröffentlichen Sie einen kurzen Text, der sagt,
					<ul>
						<li>was SureA11y prüft, wie oft und mit welchen Regeln, und, falls es nur einen Teil dessen abdeckt, was das Badge trägt, welchen;</li>
						<li>dass automatische Checks nur manche Barrieren finden und nur ein Teil Ihres Umgangs mit Barrierefreiheit sind;</li>
						<li>was Sie sonst tun, etwa weitere Tests oder Reviews, und wer verantwortlich ist, oder dass Sie bisher nichts weiter tun;</li>
						<li>wie man Ihnen eine Barriere melden kann.</li>
					</ul>
					Ein Link auf Ihren CI-Workflow kann dazugehören, ersetzt den Text aber nicht.
				</li>
			</ol>
			<p>
				Ein Beispiel: Wenn Sie Ihre Website testen, aber nicht Ihre App, gehört das Badge nur auf die Website. Ein Badge in einer Fußzeile, die mehrere Websites teilen, deutet an, dass alle getestet werden. Stimmt das nicht, bringen Sie das Badge dort an, wo der getestete Teil ist, oder sagen Sie daneben, was getestet wird.
			</p>
			<p>Das allein reicht nicht:</p>
			<ul>
				<li>ein installiertes SureA11y-Paket;</li>
				<li>ein einmaliger Lauf;</li>
				<li>ein Zulieferer oder eine Abhängigkeit, die SureA11y für ihr eigenes Produkt nutzt.</li>
			</ul>
			<p>
				Trifft eine der vier Bedingungen nicht mehr zu, entfernen Sie das Badge.
			</p>
			<p>
				Automatische Checks finden manche Barrieren, nicht alle. Das Badge verlangt keine anderen Testarten, nur dass Sie ehrlich sagen, was Sie tun. Wir empfehlen sie, und das Beispiel für die Erklärung weiter unten zeigt, wie Sie sie beschreiben.
			</p>
			<p>
				Sie müssen weder jeden Check bestehen noch eine Punktzahl erreichen, sich registrieren
				oder uns vorher fragen. Sie dürfen das offizielle Badge <code>surea11y · tested</code>{" "}
				unverändert und gemäß diesen Regeln zeigen. Die Erlaubnis gilt für keine andere Nutzung.
				Erfüllt ein Badge die Regeln nicht mehr, erlischt die Erlaubnis dafür, und wir können Sie
				bitten, es zu entfernen.
			</p>

			<h3>So fügen Sie es ein</h3>
			<p>
				<strong>GitHub-README.</strong> Diese Version folgt dem hellen oder dunklen Theme der
				Lesenden:
			</p>
			<CodeBlock
				lang="html"
				lines={[
					'<a href="https://surea11y.dev/tested">',
					"  <picture>",
					`    <source media="(prefers-color-scheme: dark)" srcset="${badge}/surea11y-tested-dark-20.svg">`,
					`    <img src="${badge}/surea11y-tested-light-20.svg" alt="SureA11y tested" width="128" height="20">`,
					"  </picture>",
					"</a>",
				]}
			/>
			<p>
				<strong>Andere READMEs (Markdown):</strong>
			</p>
			<CodeBlock
				lines={[
					`[![SureA11y tested](${badge}/surea11y-tested-light-20.svg)](https://surea11y.dev/tested)`,
				]}
			/>
			<p>
				<strong>Website.</strong> Laden Sie die Datei herunter, die zum Hintergrund passt, und
				liefern Sie sie von Ihrer eigenen Website aus. So nehmen die Browser Ihrer Besucher keinen
				Kontakt zu surea11y.dev auf.
			</p>
			<CodeBlock
				lang="html"
				lines={[
					'<a href="https://surea11y.dev/tested">',
					'  <img src="/path/to/surea11y-tested-light-26.svg" alt="SureA11y tested" lang="en" width="166" height="26">',
					"</a>",
				]}
			/>
			<h4>Dateien</h4>
			<DataTable
				caption="Badge-Dateien"
				columns={[
					{ key: "size", label: "Größe" },
					{ key: "use", label: "Verwendung", wrap: true },
					{ key: "dims", label: "Breite × Höhe" },
					{ key: "download", label: "Download", wrap: true, render: Downloads },
				]}
				rows={sizeRows}
			/>
			<p>
				<code>light</code> und <code>dark</code> sind vollfarbig. <code>mono-light</code> und{" "}
				<code>mono-dark</code> sind einfarbig, für Graustufen-Kontexte. Verwenden Sie{" "}
				<code>light</code> oder <code>mono-light</code> auf hellen Hintergründen und{" "}
				<code>dark</code> oder <code>mono-dark</code> auf dunklen.
			</p>

			<h3>Halten Sie es barrierefrei</h3>
			<p>
				Verwenden Sie die Snippets unverändert. Der Alternativtext des Bildes,{" "}
				<code>SureA11y tested</code>, wird zum Namen des Links, mehr ist nicht nötig. Fügen Sie
				kein <code>aria-label</code> und kein <code>title</code> hinzu.
			</p>
			<p>
				Der Alternativtext verwendet die sichtbaren Wörter des Badges in derselben Reihenfolge.
				Wer den Computer per Sprache steuert, sagt, was zu sehen ist („Klick auf{" "}
				<span lang="en">SureA11y tested</span>“), und das muss übereinstimmen. Deshalb lautet er
				nicht „<span lang="en">Tested with SureA11y</span>“, auch wenn das Badge genau das
				bedeutet. Die volle Bedeutung liefert diese Seite.
			</p>
			<p>
				Lassen Sie den Alternativtext in jeder
				Sprache auf Englisch, damit er immer zum Badge passt. Auf einer Seite in einer anderen
				Sprache ergänzen Sie <code>lang="en"</code> am Bild, damit Screenreader ihn richtig
				aussprechen.
			</p>

			<h3 id="rules">Regeln</h3>
			<ul>
				<li>
					Verwenden Sie die offiziellen Badge-Dateien unverändert. Zeichnen Sie sie nicht neu,
					färben oder strecken Sie sie nicht, und setzen Sie sie nicht in ein Schild oder Siegel.
				</li>
				<li>
					Der grüne Haken ist das SureA11y-Zeichen, kein Ergebnis. Fügen Sie dem Badge oder seiner
					Umgebung niemals Punktzahlen, Prozente, Fehlerzahlen, bestanden/nicht bestanden oder
					Farben hinzu.
				</li>
				<li>
					Stellen Sie das Badge nicht als Zertifizierung, Siegel, Freigabe oder Empfehlung von
					SureA11y dar.
				</li>
				<li>
					Kombinieren Sie es nicht mit dem Namen oder Logo einer Norm zu einem Zeichen, etwa das
					Badge neben „WCAG 2.2 AA“, und stellen Sie es nicht als Nachweis der Konformität dar.
				</li>
				<li>
					Bezeichnen Sie Ihr Produkt nicht wegen des Badges als barrierefrei, konform, zertifiziert
					oder bestanden.
				</li>
				<li>
					Verlinken Sie das Badge auf diese Seite oder auf den Teil Ihrer Erklärung zur
					Barrierefreiheit, der beschreibt, wie Sie SureA11y einsetzen. Verlinken Sie dann genau
					diesen Teil, nicht den Anfang der Seite, und sorgen Sie dafür, dass er auf diese Seite
					verlinkt. Wo Sie nicht verlinken können, etwa im Druck, fügen Sie die Adresse{" "}
					<code>surea11y.dev/tested</code> als Text hinzu, wenn Platz ist.
				</li>
			</ul>

			<h3>In einer Erklärung zur Barrierefreiheit</h3>
			<p>
				Das Badge passt in den Abschnitt einer Erklärung zur Barrierefreiheit, der beschreibt, wie
				die Website getestet wird. Beschreiben Sie, was Sie tatsächlich tun, nicht das Ergebnis.
				Ihre Erklärung kann WCAG und Ihren Konformitätsstatus weiterhin in einem eigenen Abschnitt
				nennen.
			</p>
			<p>
				Beispiel zum Anpassen. Füllen Sie jede Klammer aus oder löschen Sie sie, damit alles für
				Sie zutrifft:
			</p>
			<blockquote>
				<p>
					<strong>So testen wir</strong>
				</p>
				<p>
					Wir prüfen [diese Website / <em>was Sie testen</em>] mit SureA11y, einem automatischen
					Testwerkzeug für Barrierefreiheit, [bei jedem <span lang="en">Pull Request</span> / vor
					jedem Release / <em>wie oft</em>], [mit seinen Regeln für WCAG 2.2 AA / <em>welche Regeln</em>].
				</p>
				<p>
					Automatische Checks finden manche Barrieren, nicht
					alle, daher sind sie nur ein Teil unseres Umgangs mit Barrierefreiheit. [Außerdem{" "}
					<em>beschreiben Sie, was Sie sonst tun und wer verantwortlich ist, z. B. prüft unser Designteam jede neue Funktion mit Tastatur und Screenreader</em>
					. / Wir testen bisher nicht auf andere Weise.]
				</p>
				<p>
					Wenn Sie auf eine Barriere stoßen, [sagen Sie es uns: <em>wie man sie meldet</em>].
				</p>
			</blockquote>
			<p>
				Verlinken Sie „SureA11y“ in Ihrer Erklärung auf <code>https://surea11y.dev/tested</code>,
				damit Lesende sehen, was es abdeckt.
			</p>
			<p>
				Vermeiden Sie Sätze wie diese, die aus dem Badge eine Aussage machen, die es nicht stützen
				kann:
			</p>
			<ul>
				<li>„Unsere Website ist mit SureA11y getestet und WCAG 2.2 AA-konform.“</li>
				<li>„Barrierefreiheit von SureA11y bestätigt.“</li>
				<li>„SureA11y-Barrierefreiheitstest bestanden.“</li>
			</ul>

			<h3>Nächste Schritte</h3>
			<ul>
				<li>
					<a href="/configuration/ci-integration/">SureA11y in CI ausführen</a>
				</li>
				<li>
					<a href="/results-reports/">Ergebnisse und Berichte</a>
				</li>
				<li>
					<a href="/help/known-limitations/">Bekannte Einschränkungen</a>
				</li>
			</ul>
		</>
	);
}
