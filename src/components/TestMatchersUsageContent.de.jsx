import React from "react";
import { CodeBlock } from "./design-system/core/CodeBlock.jsx";
import { DataTable } from "./design-system/data/DataTable.jsx";

const core = "https://github.com/SureA11y/core/blob/main";

const apiRows = [
	{
		id: "received",
		param: <code>received</code>,
		type: (
			<>
				<code>Element</code>, <code>Document</code> oder Scan-Ergebnis
			</>
		),
		meaning: (
			<>
				Was geprüft wird. Ein DOM-<code>Element</code>/<code>Document</code> wird automatisch
				gescannt; bei einem Objekt der Form <code>{"{ checksResults: [...] }"}</code> wird direkt
				darauf geprüft, ohne Scan. Alles andere wirft einen <code>TypeError</code>.
			</>
		),
	},
	{
		id: "engineOptions",
		param: <code>engineOptions</code>,
		type: "Objekt (optional)",
		meaning: (
			<>
				Wird unverändert an den Scan von <code>@surea11y/core</code> durchgereicht: dasselbe
				Optionsobjekt, das überall sonst im Ökosystem verwendet wird (siehe{" "}
				<a href="/configuration/engine-options/">Engine-Optionen</a>). Wird ignoriert, wenn{" "}
				<code>received</code> bereits ein Scan-Ergebnis ist.
			</>
		),
	},
	{
		id: "runOnly",
		param: <code>runOnly</code>,
		type: "Objekt, String oder String[] (optional)",
		meaning: (
			<>
				Wird unverändert als <code>runOnly</code> des Scans durchgereicht: ein WCAG-Ziel (
				<code>{"{ wcag: { version: '2.2', level: 'AA' } }"}</code>), <code>bestPractices</code>,
				Regel-IDs oder Tags. Siehe <a href="#choosing-a-wcag-target">Ein WCAG-Ziel wählen</a>. Wird
				ignoriert, wenn <code>received</code> bereits ein Scan-Ergebnis ist.
			</>
		),
	},
	{
		id: "options",
		param: <code>options</code>,
		type: "Objekt (optional)",
		meaning: (
			<>
				<code>{"{ failOnSeverity, leanFail, wcagOnly, howToCheck, failGate }"}</code>: siehe{" "}
				<a href="#failing-only-on-serious-problems">Nur bei schwerwiegenden Problemen fehlschlagen</a>{" "}
				und <a href="#questions-that-likely-fail">Fragen, die wahrscheinlich nicht erfüllt sind</a>.
				Jede Option ersetzt den Standardwert, den <code>configureA11yMatchers()</code> setzt.
			</>
		),
	},
];

export function TestMatchersUsageContent() {
	return (
		<>
			<p>
				Für Unit- und Komponententests. Prüfen Sie Barrierefreiheit direkt in einer Jest- oder
				Vitest-Suite, gegen das DOM, das der Test ohnehin hat, statt einen echten oder
				Headless-Browser zu steuern. Wenn Sie stattdessen vollständig gerenderte Seiten testen,
				nutzen Sie <a href="/getting-started/">die browsergesteuerten Bindings</a>.
			</p>
			<p>
				<a href="https://github.com/SureA11y/test-matchers"><code>@surea11y/test-matchers</code></a>{" "}
				bietet zwei Matcher:
			</p>
			<ul>
				<li><code>toHaveNoA11yViolations()</code>;</li>
				<li><code>toHaveAnnounced()</code>, für Live-Regionen.</li>
			</ul>
			<p>
				Beide fügen sich unverändert in <code>expect.extend()</code> beider Frameworks ein, ohne
				eigenen framework-spezifischen Code. Sie scannen die jsdom-basierte Umgebung, in der Ihr
				Test ohnehin läuft. Das Paket hängt nicht selbst von <code>jsdom</code> ab und richtet auch
				keine Umgebung für Sie ein.
			</p>
			<p>
				Die Engine von surea11y ist synchron, also auch dieser Matcher. Es gibt kein{" "}
				<code>await</code>, das man vergessen könnte, und damit keinen Test, der über ein
				aufgelöstes Promise stillschweigend besteht.
			</p>
			<CodeBlock lines={[{ text: "npm install --save-dev @surea11y/core @surea11y/test-matchers", command: true }]} />
			<p>
				<code>@surea11y/core</code> ist die Engine, die der Matcher ausführt; installieren Sie sie
				wie oben zusammen mit dem Matcher. Um gebautes HTML stattdessen vom Terminal oder in einem
				CI-Schritt zu prüfen, außerhalb eines Test-Runners, siehe{" "}
				<a href="/getting-started/cli/">CLI</a>.
			</p>

			<h2>Einrichtung</h2>
			<p>
				Ihre Testumgebung muss bereits jsdom-basiert sein: Dieser Matcher scannt das{" "}
				<code>document</code>/<code>window</code>, das sie bereitstellt. Registrieren Sie den
				Matcher einmal, in der Setup-Datei, die Ihr Test-Runner ohnehin lädt:
			</p>
			<h3>Jest</h3>
			<CodeBlock
				lang="js"
				lines={[
					"// jest.setup.js",
					"expect.extend({",
					"  toHaveNoA11yViolations: require('@surea11y/test-matchers').toHaveNoA11yViolations",
					"});",
					"",
					"// jest.config.js",
					"module.exports = {",
					"  testEnvironment: 'jsdom',   // or the explicit jest-environment-jsdom package, depending on your Jest version",
					"  setupFilesAfterEnv: ['./jest.setup.js']",
					"};",
				]}
			/>
			<h3>Vitest</h3>
			<CodeBlock
				lang="js"
				lines={[
					"// vitest.setup.js",
					"import { expect } from 'vitest';",
					"import { toHaveNoA11yViolations } from '@surea11y/test-matchers';",
					"",
					"expect.extend({ toHaveNoA11yViolations });",
					"",
					"// vitest.config.js",
					"export default {",
					"  test: {",
					"    environment: 'jsdom',   // Vitest doesn't bundle jsdom -- install it as a devDependency too",
					"    setupFiles: ['./vitest.setup.js']",
					"  }",
					"};",
				]}
			/>
			<p>
				Die mitgelieferte <code>.d.ts</code> erweitert sowohl Jests globales Interface{" "}
				<code>jest.Matchers</code> als auch die Interfaces von <code>@vitest/expect</code>. Dafür ist
				kein Import von <code>@types/jest</code> oder <code>vitest</code> nötig. Wirksam wird nur die
				Erweiterung für das Framework, das tatsächlich installiert ist.
			</p>

			<h2>Verwendung</h2>
			<p>Funktioniert mit einem einfachen DOM-Knoten:</p>
			<CodeBlock
				lang="js"
				lines={[
					"test('no accessibility violations', () => {",
					"  document.body.innerHTML = '<img src=\"logo.png\">';",
					"",
					"  expect(document.body).toHaveNoA11yViolations(); // fails: missing alt",
					"});",
				]}
			/>
			<p>
				...oder mit jedem <code>container</code> einer <span lang="en">Testing Library</span>: von{" "}
				<span lang="en">React Testing Library</span>, <code>wrapper.element</code> von{" "}
				<span lang="en">Vue Test Utils</span>, <span lang="en">Angular Testing Library</span> oder{" "}
				<span lang="en">Svelte Testing Library</span>. Alle stellen ein gerendertes DOM-Element auf
				dieselbe Weise bereit:
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"const { render } = require('@testing-library/react');",
					"",
					"test('MyComponent has no accessibility violations', () => {",
					"  const { container } = render(<MyComponent />);",
					"",
					"  expect(container).toHaveNoA11yViolations();",
					"});",
				]}
			/>
			<p>
				Auch auf der Seite des Test-Runners ist das framework-unabhängig. Die Snippets oben sind
				identisch, ob sie unter Jest oder Vitest laufen, sobald der Matcher registriert ist.
			</p>

			<h3>Mit <code>.not</code> prüfen</h3>
			<CodeBlock
				lang="js"
				lines={[
					"test('a page with a violation fails the assertion', () => {",
					"  document.body.innerHTML = '<main><img src=\"logo.png\"></main>';",
					"",
					"  expect(document.body).not.toHaveNoA11yViolations();",
					"});",
				]}
			/>

			<h3>Einen Scan für mehrere Assertions wiederverwenden</h3>
			<p>
				Wenn Sie ein surea11y-Scan-Ergebnis bereits selbst berechnen, etwa um über mehrere{" "}
				<code>it()</code>-Blöcke hinweg auf bestimmte Regeln zu prüfen, ohne jedes Mal neu zu
				scannen, übergeben Sie statt eines DOM-Knotens direkt das Ergebnisobjekt:
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"const { runDomRulesInPage } = require('@surea11y/core');",
					"",
					"const result = runDomRulesInPage(null, '#main', {}, null);",
					"expect(result).toHaveNoA11yViolations();",
				]}
			/>

			<h2>Scans filtern und konfigurieren</h2>
			<p>
				Das zweite Argument akzeptiert alles, was <code>@surea11y/core</code> akzeptiert. Den vollen
				Umfang finden Sie unter <a href="/configuration/engine-options/">Engine-Optionen</a>. Einige
				häufige Fälle:
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"// Only run rules relevant to WCAG 2.0 A",
					"expect(container).toHaveNoA11yViolations({ tags: { include: 'wcag2a' } });",
					"",
					"// Skip a rule you've decided not to enforce yet",
					"expect(container).toHaveNoA11yViolations({ rules: { exclude: 'target-size-minimum' } });",
					"",
					"// Ignore a third-party widget you don't control",
					"expect(container).toHaveNoA11yViolations({ excludeSelectors: ['.intercom-launcher'] });",
					"",
					"// EN 301 549 V4.1.1 (WCAG 2.2 A and AA); 'en301549-v3.2.1' for V3.2.1 (WCAG 2.1 A and AA)",
					"expect(container).toHaveNoA11yViolations({ profile: 'en301549-v4.1.1' });",
				]}
			/>
			<p>
				<code>{"{ output: { maxOccurrencesPerRule } }"}</code> behält höchstens so viele Vorkommen
				pro Regel im Ergebnis, ohne zu ändern, was scheitert.
			</p>

			<h3 id="choosing-a-wcag-target">Ein WCAG-Ziel wählen (<code>runOnly</code>)</h3>
			<p>
				Das dritte Argument ist das <code>runOnly</code> des Scans und wird unverändert an die
				Engine übergeben.
			</p>
			<dl>
				<dt><code>runOnly.wcag</code></dt>
				<dd>
					Wählt nach Konformitätsziel aus. <code>{"{ wcag: { version: '2.2', level: 'AA' } }"}</code>{" "}
					führt die Regeln für die Kriterien der Stufen A und AA von WCAG 2.2 aus, nach der Stufe,
					die jedes Kriterium in dieser Version hat.
				</dd>
				<dt><code>bestPractices: true</code></dt>
				<dd>
					Ergänzt die Regeln, die kein WCAG-Kriterium nennen, etwa <code>region</code> und{" "}
					<code>heading-order</code>. Allein angegeben führt es nur diese aus. Neben{" "}
					<code>engineOptions.profile</code> fügt es sie den Regeln des Profils hinzu.
				</dd>
			</dl>
			<CodeBlock
				lang="js"
				lines={[
					"// WCAG 2.2 A and AA",
					"expect(container).toHaveNoA11yViolations({}, { wcag: { version: '2.2', level: 'AA' } });",
					"",
					"// The same, and the best practices",
					"expect(container).toHaveNoA11yViolations({}, { wcag: { version: '2.2', level: 'AA' }, bestPractices: true });",
				]}
			/>
			<p>
				<code>runOnly</code> nimmt auch Regel-IDs und Tags an (<code>includeRuleIds</code>,{" "}
				<code>tags</code>, <code>excludeRuleIds</code>, ...). Sie ergänzen die Regeln eines Ziels;
				die Ausschlüsse wirken danach. Regel-IDs werden ohne Rücksicht auf Groß- und
				Kleinschreibung gelesen (<code>'IMG-ALT-PRESENT'</code>).
			</p>
			<p>
				Ein <code>runOnly</code>, das irgendetwas auswählt, ersetzt die Auswahl in{" "}
				<code>engineOptions.rules</code>/<code>.tags</code> vollständig: Geben Sie eine Auswahl auf
				die eine oder die andere Weise an, nicht auf beide. Übergeben Sie <code>{"{}"}</code> oder{" "}
				<code>null</code> als <code>engineOptions</code>, wenn Sie nur <code>runOnly</code> brauchen.
			</p>
			<p>
				Ein Ziel bringt seine Stufe mit. Ein Test, der stattdessen Regeln oder Tags benennt, kann
				eine mit <code>engineOptions.wcagLevel</code> setzen (<code>@surea11y/core</code> 1.12.0 und
				neuer). Sie legt die Stufe der Kriterien fest, die der Scan meldet, ohne zu ändern, welche
				Regeln laufen.
			</p>
			<p>
				<code>contrast-computable</code> prüft 1.4.3 (AA) und 1.4.6 (AAA), daher meldet der Scan
				unten nur 1.4.3. Die Assertion entscheidet nach Ergebnissen mit <code>fail</code>, daher
				ändert das die Kriterien im Ergebnis, nicht, woran der Test scheitert.
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"expect(container).toHaveNoA11yViolations({ wcagLevel: 'AA' }, { includeRuleIds: ['contrast-computable'] });",
				]}
			/>

			<h2 id="packs">Mit Packs scannen</h2>
			<p>
				Ein <a href="/configuration/packs/">Pack</a> bringt Regeln, eine Norm oder eine Checkliste
				sowie deren Profile und Meldungen aus einem eigenen Paket mit. Der Matcher scannt in Node,
				daher wird ein Pack als das Objekt selbst in <code>engineOptions.packs</code> übergeben.
				Sein Profil wird mit <code>engineOptions.profile</code> gewählt:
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
					"",
					"// A pack's checklist profile, and the best practices",
					"expect(container).toHaveNoA11yViolations(policy, { bestPractices: true });",
				]}
			/>
			<p>
				Die eigenen Regeln eines Packs erscheinen im Ergebnis wie die von core, mit IDs, die mit
				seinem Namensraum beginnen (<code>acme-no-autoplay</code>).
			</p>
			<p>
				Halten Sie die Pack-Objekte an einer Stelle, etwa in einer Setup-Datei oder einem Modul.
				Core bereitet für jede Menge von Pack-Objekten eine Engine vor und behält sie für den
				nächsten Scan mit denselben.
			</p>
			<p>
				Ein Pack, das core nicht ausführen kann, steht in <code>skippedPacks</code> des Ergebnisses.
				Die Assertion scheitert daran, statt zu bestehen, während die Regeln des Packs nie gelaufen
				sind. Core kann ein Pack nicht ausführen, wenn:
			</p>
			<ul>
				<li>sein <code>core</code>-Bereich das installierte core ausschließt;</li>
				<li>es nicht gültig ist;</li>
				<li>sein Namensraum mit dem eines anderen Packs kollidiert.</li>
			</ul>
			<p id="several-profiles">
				Mit <code>@surea11y/core</code> 1.15 und test-matchers 1.5.0 nimmt <code>profile</code> auch
				eine Liste, um die Komponente{" "}
				<a href="/configuration/engine-options/#several-profiles">nach mehreren Profilen zugleich</a>{" "}
				zu beurteilen, etwa das eines Packs neben dem von WCAG. Jedes Profil beurteilt sie so, wie
				es das allein täte.
			</p>
			<p>Die Assertion scheitert bei:</p>
			<ul>
				<li>einem Fehlschlag unter irgendeinem der Profile;</li>
				<li>
					einem Profil in der Liste, das nicht gelaufen ist, da der Scan weniger beurteilt hat, als
					von ihm verlangt war;
				</li>
				<li>
					einem einzelnen Profil, das der Scan nicht angewendet hat und der deshalb mit den
					Standardregeln von core scannt.
				</li>
			</ul>
			<CodeBlock
				lang="js"
				lines={[
					"const waiAria = require('@surea11y/pack-wai-aria');",
					"",
					"expect(container).toHaveNoA11yViolations({ packs: [waiAria], profile: ['wcag22-aa', 'wai-aria-1.2'] });",
				]}
			/>

			<h2>API</h2>
			<DataTable
				label="Parameter der Matcher"
				rowKey="id"
				columns={[
					{ key: "param", label: "Parameter", width: "18%" },
					{ key: "type", label: "Typ", width: "26%" },
					{ key: "meaning", label: "Bedeutung", wrap: true },
				]}
				rows={apiRows}
			/>
			<p>
				Das zweite Argument kann stattdessen ein einziges Objekt mit allem sein,{" "}
				<code>{"{ engineOptions, runOnly, failOnSeverity, leanFail, wcagOnly, howToCheck, failGate }"}</code>:{" "}
				<code>{"toHaveNoA11yViolations({ leanFail: true })"}</code>. Es wird so gelesen, wenn es
				einen dieser Schlüssel hat, von denen keiner eine Engine-Option ist. Ein Objekt, das sie mit
				Engine-Optionen mischt, wirft einen <code>TypeError</code>.
			</p>
			<p>
				Der Matcher gibt die Form <code>{"{ pass, message }"}</code> zurück, die{" "}
				<code>expect.extend()</code> in beiden Frameworks erwartet. Sie rufen ihn nie direkt auf: Er
				wird einmal über <code>expect.extend()</code> eingebunden, wie oben unter Einrichtung
				gezeigt.
			</p>
			<p>Das Paket exportiert außerdem:</p>
			<ul>
				<li><code>configureA11yMatchers(options)</code> für Standardwerte in der ganzen Suite;</li>
				<li>
					<code>installInternalsHook(win?)</code> für <a href="#web-components">Web Components</a>;
				</li>
				<li>
					<code>installListenerHook(win?)</code>, <code>installLiveRegionHook(win?, options?)</code>{" "}
					und den Matcher <code>toHaveAnnounced()</code> für{" "}
					<a href="#listener-and-live-region-hooks">Klick-Handler und Live-Regionen</a>.
				</li>
			</ul>

			<h2>Was geprüft wird und was nicht</h2>

			<h3>Nur Fehlschläge lassen die Assertion scheitern</h3>
			<p>
				Das ist die Konvention jedes anderen surea11y-Bindings: <code>cantTell</code>-Ergebnisse
				gelten als Hinweis, nicht als Fehler. Jeder Befund wird nach seinem eigenen Ergebnis
				gelesen, nicht nach dem seiner Regel. Eine Regel, die bei einem Element fehlschlägt, kann zu
				einem anderen eine Frage stellen, und diese Frage zählt nicht als Fehlschlag.
			</p>
			<p>
				Ein vager Link wie <code>&lt;a href="/pricing"&gt;Click here&lt;/a&gt;</code> ist{" "}
				<code>cantTell</code>, nicht <code>fail</code>. Er lässt einen bestandenen Test allein nicht
				scheitern, außer Sie verlangen das mit <code>leanFail</code> (siehe{" "}
				<a href="#questions-that-likely-fail">Fragen, die wahrscheinlich nicht erfüllt sind</a>).
				Scheitert eine Assertion aber <em>aus anderen Gründen</em>, werden die Fragen nach den
				Fehlschlägen aufgelistet, damit sie sichtbar bleiben.
			</p>
			<p>
				Unter <a href="/help/known-limitations/">Bekannte Einschränkungen</a> steht, was diese
				Engine überhaupt nicht automatisiert.
			</p>

			<h3>Ein Scan, der nicht prüfen konnte, was er prüfen sollte, scheitert</h3>
			<p>Statt über nichts zu bestehen, scheitert die Assertion bei:</p>
			<ul>
				<li>
					einem Element, das nicht im Dokument liegt, in dem der Scan läuft (abgetrennt oder aus
					einem anderen Dokument);
				</li>
				<li>
					einer eigenen Regel, die nicht gelaufen ist (aufgeführt in{" "}
					<code>skippedCustomRules</code>);
				</li>
				<li>einem Pack, das nicht gelaufen ist (aufgeführt in <code>skippedPacks</code>);</li>
				<li>
					einem Profil, das nicht gelaufen ist (aufgeführt in <code>engine.profilesNotRun</code>),
					oder einem einzelnen Profil, das der Scan nicht angewendet hat;
				</li>
				<li>
					einem Scan, den sein Zeitbudget abgebrochen hat (<code>{"{ timeBudgetMs }"}</code>, die
					nicht begonnenen Regeln in <code>notRun</code>; test-matchers 1.7.0 und neuer).
				</li>
			</ul>
			<p>
				Die Meldung nennt jedes davon mit dem Grund. Eine eigene Regel, die der Test selbst
				ausschließt, ist keine Lücke und lässt ihn nicht scheitern.
			</p>

			<h3>Ein Aufruf ohne Auswahl führt die Best Practices aus</h3>
			<p>
				Ein Aufruf ohne Auswahl führt auch die Best Practices aus. Eine davon,{" "}
				<code>empty-heading</code>, lässt eine Überschrift ohne zugänglichen Namen scheitern (
				<code>@surea11y/core</code> 1.12 und neuer). Eine Komponente, die{" "}
				<code>&lt;h2&gt;&lt;/h2&gt;</code> rendert, oft ein Titel-Prop, das im Test leer bleibt,
				lässt daher einen Aufruf ohne Optionen scheitern.
			</p>
			<p>
				Ein Screenreader kündigt diese Überschrift ohne Inhalt an: Geben Sie dem Test echten Inhalt
				oder beheben Sie die Komponente. Ein Aufruf mit einem WCAG-Ziel lässt die Best Practices
				aus und führt diese Regel daher nicht aus.
			</p>

			<h3>WCAG scheitert nur dort, wo WCAG scheitert</h3>
			<p>
				Ab <code>@surea11y/core</code> 1.15 fragen die ARIA- und HTML-Strukturregeln (
				<code>cantTell</code>, Unsicherheit <code>spec-only</code>), statt fehlzuschlagen, wo nur
				WAI-ARIA oder das HTML-Inhaltsmodell verletzt ist. Zum Beispiel: ein Attribut, das die Rolle
				nicht unterstützt, ein Grid oder Dialog ohne Namen, eine Überschrift in einer Liste. Ein
				solcher Befund lässt die Assertion nicht scheitern.
			</p>
			<p>
				Die Fehlermeldung führt ihn mit den Fragen auf, und er behält seinen Reason-Code. Um nach
				WAI-ARIA daran zu scheitern, fügen Sie das Profil des{" "}
				<a href="/configuration/packs/#wai-aria-pack">WAI-ARIA-Packs</a> hinzu.
			</p>

			<h3>Kontrast, wo jsdom nicht messen kann</h3>
			<p>
				jsdom hat kein Layout. Ab <code>@surea11y/core</code> 1.18 ist Text über einer gezeichneten
				SVG-Form oder über einem <code>::before</code> oder <code>::after</code>, das darunter
				liegen kann, eine Frage (<code>cantTell</code>) statt einer Schätzung. Er lässt die
				Assertion nur mit <code>leanFail</code> scheitern.
			</p>

			<h3>Wenn der Scan eine Ausnahme wirft</h3>
			<p>
				Der Scan selbst kann eine Ausnahme werfen. Der Test scheitert dann mit dem Fehler der
				Engine, der einen <code>code</code> trägt:
			</p>
			<dl>
				<dt><code>INVALID_RUN_ONLY</code></dt>
				<dd>
					Eine Liste von Regeln oder Tags, in der kein Wert eine Regel oder ein Tag nennt, oder ein{" "}
					<code>runOnly.wcag</code>-Ziel, das keines ist.
				</dd>
				<dt><code>INVALID_ENGINE_OPTIONS</code></dt>
				<dd>
					Mit <code>strictOptions: true</code> eine Option, die die Engine nicht liest, oder ein
					Wert, den sie nicht verwenden kann.
				</dd>
				<dt><code>PAGE_BUILTINS_BROKEN</code></dt>
				<dd>
					Der eigene Code des Tests oder der Seite hat ein JavaScript-Built-in beschädigt, auf das
					sich die Engine verlässt.
				</dd>
			</dl>

			<h3>Ein auf ein Element beschränkter Scan</h3>
			<p>
				Ein auf ein Element beschränkter Scan meldet nur, was darin liegt. Ein Verstoß an anderer
				Stelle der Seite lässt eine auf einen <code>container</code> beschränkte Assertion nie
				scheitern. Intern wird das gescannte Element vorübergehend mit einem eindeutigen Attribut
				markiert und über diesen Selektor gescannt, für Ihren Test unsichtbar.
			</p>

			<h3>Regeln für die ganze Seite</h3>
			<p>
				Einige wenige Regeln prüfen eine Eigenschaft der ganzen Seite, nicht etwas in einem
				bestimmten Teilbaum. <code>page-title-present</code>, <code>html-lang-attr-present</code>{" "}
				und ein paar weitere prüfen direkt <code>document.title</code>/
				<code>document.documentElement</code>. Die Frage, ob <em>die Seite</em> einen Titel hat,
				ergibt für ein beliebiges Komponenten-Snippet keinen Sinn.
			</p>
			<p>
				Übergeben Sie ein <code>Element</code> (einen <code>container</code> einer{" "}
				<span lang="en">Testing Library</span>, <code>document.body</code>), melden diese Regeln{" "}
				<code>notApplicable</code> statt <code>fail</code>. Ein fehlendes <code>&lt;title&gt;</code>{" "}
				lässt also nie einen Test auf Komponentenebene scheitern. Übergeben Sie{" "}
				<code>document</code> selbst, werden sie tatsächlich ausgewertet.
			</p>
			<p>
				Wenn Sie <code>document</code> direkt scannen, setzen Sie <code>document.title</code> und{" "}
				<code>lang</code> von <code>document.documentElement</code> einmal in Ihrer Setup-Datei
				statt in jedem Test.
			</p>

			<h2 id="failing-only-on-serious-problems">Nur bei schwerwiegenden Problemen fehlschlagen</h2>
			<p>
				Jedes Regelergebnis hat einen Schweregrad: <code>critical</code>, <code>serious</code>,{" "}
				<code>moderate</code> oder <code>minor</code>. Um Tests zunächst nur bei schwerwiegenden
				Problemen scheitern zu lassen, während der Rest weiter gemeldet wird, setzen Sie eine Stufe:
			</p>
			<ul>
				<li>
					für die ganze Suite in der Setup-Datei mit <code>configureA11yMatchers()</code>;
				</li>
				<li>
					für eine Assertion in deren Optionen, die den Standardwert ersetzen (
					<code>failOnSeverity: null</code> schaltet ihn dort ab).
				</li>
			</ul>
			<CodeBlock
				lang="js"
				lines={[
					"// jest.setup.js (vitest.setup.js: the same, with import)",
					"const { toHaveNoA11yViolations, configureA11yMatchers } = require('@surea11y/test-matchers');",
					"",
					"expect.extend({ toHaveNoA11yViolations });",
					"configureA11yMatchers({ failOnSeverity: 'serious' });",
					"",
					"// one assertion",
					"expect(container).toHaveNoA11yViolations({ failOnSeverity: 'critical' });",
				]}
			/>
			<p>
				Fehlschlagende Regeln unterhalb der Stufe lassen den Test nicht scheitern. Scheitert er
				aber, listet die Meldung jeden Fehlschlag auf und markiert die unterhalb der Stufe. Es ist
				dieselbe Schwelle wie bei <code>surea11y scan --fail-on-severity</code>.
			</p>
			<p>
				Mit core 1.20 und test-matchers ab 2.1.0 wird jeder Befund nach seinem eigenen Schweregrad
				markiert und gezählt, mit dem Grund dafür (<code>Severity moderate: …</code>). Ein Befund{" "}
				<code>moderate</code> einer Regel <code>serious</code> gilt also als unterhalb einer Stufe{" "}
				<code>serious</code>. Ob die Assertion scheitert, entscheidet weiterhin der Schweregrad der
				Regel.
			</p>
			<p>
				Ein Scan, der etwas ausgelassen hat (ein Bereich, der auf nichts passte, eine eigene Regel
				oder ein Pack, die nicht gelaufen sind), lässt die Assertion unabhängig von der Stufe
				scheitern.
			</p>

			<h2 id="questions-that-likely-fail">Fragen, die wahrscheinlich nicht erfüllt sind</h2>
			<p>
				Ein <code>cantTell</code> ist eine Frage an eine Person. Eine Frage kann tendieren (ab{" "}
				<code>@surea11y/core</code> 1.14): Wo die Hinweise auf der Seite in eine Richtung zeigen,
				sagt sie, in welche (<code>fail</code> oder <code>pass</code>) und warum. Jede Frage einer
				core-Regel enthält außerdem die Schritte, mit denen sie sich beantworten lässt (
				<code>howToCheck</code>).
			</p>
			<p>Eine Fehlermeldung listet die Fragen nach den Fehlschlägen, in dieser Reihenfolge:</p>
			<ol>
				<li>die wahrscheinlich nicht erfüllten, jeweils mit Grund;</li>
				<li>die wahrscheinlich erfüllten, jeweils mit Grund;</li>
				<li>die offenen, nach Regel.</li>
			</ol>
			<p>
				<code>{"{ howToCheck: true }"}</code> listet jede Frage vollständig auf, mit ihren Schritten.
			</p>
			<p>
				Standardmäßig lässt eine Frage den Test nie scheitern. Zwei Optionen ändern, was zählt:
			</p>
			<dl>
				<dt><code>{"{ leanFail: true }"}</code></dt>
				<dd>Lässt den Test auch bei den Fragen scheitern, die wahrscheinlich nicht erfüllt sind.</dd>
				<dt><code>wcagOnly: true</code></dt>
				<dd>Lässt die Fragen von Best-Practice-Regeln weg.</dd>
			</dl>
			<CodeBlock
				lang="js"
				lines={[
					"test('the settings page has no failures or likely failures', () => {",
					"  const { container } = render(<Settings />); // an <h1>, then an <h3>",
					"  expect(container).toHaveNoA11yViolations(); // passes: heading-order is a question",
					"  expect(container).toHaveNoA11yViolations({ leanFail: true }); // fails: it leans fail",
					"  expect(container).toHaveNoA11yViolations({ leanFail: true, wcagOnly: true }); // passes: heading-order is a best practice",
					"});",
				]}
			/>
			<p>
				Das ist optional, weil eine Tendenz ein Hinweis ist, kein Beweis: Ob ein Befund tendiert,
				und in welche Richtung, kann sich in einer Minor-Version von core ändern.{" "}
				<code>{"configureA11yMatchers({ leanFail: true })"}</code> schaltet es für die ganze Suite
				ein.
			</p>

			<h2 id="fail-gate">Schnellere Assertions nur für Fehlschläge</h2>
			<p>
				Mit test-matchers 1.8.0 und core 1.19 oder neuer lässt <code>{"{ failGate: true }"}</code>{" "}
				die eingebauten Regeln aus dem Scan weg, die laut core nie <code>fail</code> ergeben.
				Dieselben Fehlschläge lassen dieselben Assertions scheitern, und jeder Scan braucht weniger
				Zeit.
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"configureA11yMatchers({ failGate: true });",
					"expect(container).toHaveNoA11yViolations({ failGate: true });",
				]}
			/>
			<ul>
				<li>
					Die Regeln, die ein Pack oder eine eigene Regel ändert, laufen weiter, ebenso eine Regel,
					die ein <code>runOnly</code>-Objekt in <code>includeRuleIds</code> nennt.
				</li>
				<li>
					Die Fragen der weggelassenen Regeln erscheinen nicht mehr in der Fehlermeldung, daher lässt
					es sich nicht mit <code>leanFail</code> kombinieren: Ein <code>TypeError</code> sagt das.
				</li>
				<li>
					Mit core 1.18, einem nur als String genannten Pack oder einem als Liste übergebenen{" "}
					<code>runOnly</code> führt der Scan jede Regel aus.
				</li>
			</ul>
			<p>
				Siehe <a href="/getting-started/standalone/#only-the-fails">Nur die Fehlschläge</a> unter
				Standalone.
			</p>

			<h2 id="web-components">Web Components</h2>
			<p>
				Viele Web Components halten ihre <code>ElementInternals</code> in einem privaten Feld und
				geben sich darüber einen Namen, setzen ihre Zustände oder geben sich eine Rolle. Kein Skript
				kann das zurücklesen.
			</p>
			<p>
				Standardmäßig fragt der Scan daher bei einem solchen Element nach (<code>cantTell</code>),
				statt es zu beurteilen. Der Test scheitert nicht, aber geprüft wird auch nichts, und eine so
				gesetzte Rolle wird gar nicht gesehen.
			</p>
			<p>
				<code>installInternalsHook(win?)</code> lässt den Scan sie lesen. Rufen Sie es einmal in der
				Setup-Datei auf, bevor eine Komponente definiert wird, damit es jeden Aufruf von{" "}
				<code>attachInternals()</code> sieht. <code>win</code> ist standardmäßig das globale{" "}
				<code>window</code>:
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"// jest.setup.js",
					"const {",
					"  toHaveNoA11yViolations,",
					"  installInternalsHook",
					"} = require('@surea11y/test-matchers');",
					"",
					"installInternalsHook();",
					"expect.extend({ toHaveNoA11yViolations });",
				]}
			/>
			<CodeBlock
				lang="js"
				lines={[
					"// vitest.setup.js",
					"import { expect } from 'vitest';",
					"import {",
					"  toHaveNoA11yViolations,",
					"  installInternalsHook",
					"} from '@surea11y/test-matchers';",
					"",
					"installInternalsHook();",
					"expect.extend({ toHaveNoA11yViolations });",
				]}
			/>
			<p>Mit installiertem Hook:</p>
			<ul>
				<li>besteht eine Komponente, die sich über ihre <code>ElementInternals</code> benennt;</li>
				<li>
					scheitert eine, die sie anhängt, aber keinen Namen setzt, wie jedes unbenannte
					Bedienelement;
				</li>
				<li>wird eine, die nur über sie ein <code>switch</code> ist, als solcher geprüft.</li>
			</ul>
			<p>
				<code>engine.environment.internalsHook</code> im Scan-Ergebnis zeigt, ob der Hook da war.
				Der Hook umhüllt <code>HTMLElement.prototype.attachInternals</code> im Testfenster. Das ist
				in einem Test harmlos, und es ist der Grund, warum er optional ist.
			</p>
			<p>
				Auch unter Vitest wird der Hook als <code>'early'</code> erfasst (ab{" "}
				<code>@surea11y/core</code> 1.14). Eine Komponente, die nie <code>ElementInternals</code>{" "}
				angehängt hat, ist dort also keine offene Frage.
			</p>
			<p>
				Eine Grenze gibt es: <code>jest-environment-jsdom</code> 30 bringt jsdom 26 mit, wo eine
				Komponente, die eine ARIA-Eigenschaft auf ihren <code>ElementInternals</code> setzt, einen
				Fehler wirft, mit oder ohne Hook. Vitest mit jsdom 29 kommt damit zurecht.
			</p>
			<p>
				Die Details stehen im{" "}
				<a href="https://github.com/SureA11y/test-matchers#web-components-names-set-through-elementinternals">
					Abschnitt zu Web Components in der README des Pakets
				</a>
				.
			</p>

			<h2 id="listener-and-live-region-hooks">Klick-Handler und Live-Regionen</h2>
			<p>
				Zwei weitere optionale Hooks (ab <code>@surea11y/core</code> 1.14) werden genauso
				installiert, in der Setup-Datei, bevor Ihr Code läuft. Installieren Sie nur die, die Sie
				brauchen; jeder ist unabhängig:
			</p>
			<dl>
				<dt><code>installListenerHook()</code></dt>
				<dd>
					Zeichnet die Klick-, Tastatur-, Fokus- und Maus-Listener auf, die von da an hinzugefügt
					werden, damit die Tastaturregeln sie beurteilen. Ein{" "}
					<code>&lt;div role="button"&gt;</code>, das nur auf <code>click</code> hört, ergibt{" "}
					<code>fail</code> (<code>CLICK_HANDLER_NO_KEY_LISTENER</code>) und besteht, sobald es
					auch auf <code>keydown</code> hört.
				</dd>
				<dt><code>installLiveRegionHook()</code></dt>
				<dd>
					Zeichnet auf, was die Live-Regionen der Seite erhalten. Der Scan stellt eine Frage zu einer
					Region, die schon mit ihrem Text eingefügt wurde und die Screenreader oft nicht ansagen.{" "}
					<code>toHaveAnnounced()</code> prüft, ob eine Aktion den Nutzenden etwas mitgeteilt hat.
				</dd>
			</dl>
			<CodeBlock
				lang="js"
				lines={[
					"// jest.setup.js (vitest.setup.js: the same, with import)",
					"const {",
					"  toHaveNoA11yViolations,",
					"  toHaveAnnounced,",
					"  installInternalsHook,",
					"  installListenerHook,",
					"  installLiveRegionHook",
					"} = require('@surea11y/test-matchers');",
					"",
					"installInternalsHook();",
					"installListenerHook();",
					"installLiveRegionHook();",
					"expect.extend({",
					"  toHaveNoA11yViolations,",
					"  toHaveAnnounced",
					"});",
				]}
			/>
			<CodeBlock
				lang="js"
				lines={[
					"test('saving says so', async () => {",
					"  const user = userEvent.setup();",
					"  const { container } = render(<SaveBar />);",
					"  await user.click(screen.getByRole('button', { name: 'Save' }));",
					"",
					"  expect(container).toHaveAnnounced('Saved');",
					"  expect(window).not.toHaveAnnounced(/error/i);",
					"});",
				]}
			/>
			<p>
				Ein String muss der ganze Text sein; ein RegExp darf auf einen Teil passen. Auf einem
				Element zählen nur die Live-Regionen, die es ist oder enthält. Auf <code>window</code> oder{" "}
				<code>document</code> zählt jede Ansage, seit der Hook installiert wurde.
			</p>
			<p>
				Es ist das, was die Seite zur Ansage bereitgestellt hat, nicht das, was ein Screenreader
				gesagt hat. <code>toHaveAnnounced()</code> wirft ohne den Hook einen Fehler.
			</p>
			<p>Zwei Dinge sollten Sie wissen:</p>
			<ul>
				<li>
					React hängt seine Listener an den Root, in den es rendert, nicht an jedes Element. Bei
					einer React-Komponente sieht der Scan die Listener des Roots und beurteilt ihre Buttons
					nach ihrem Markup, wie ohne den Hook.
				</li>
				<li>
					Der Live-Region-Hook liest Änderungen in Gruppen. Also erst rendern und dann handeln, mit
					einem <code>await</code> dazwischen (<code>await user.click()</code>), wie es echte
					Nutzende tun.
				</li>
			</ul>
			<p>
				Die Details stehen im{" "}
				<a href="https://github.com/SureA11y/test-matchers#click-handlers-added-from-script-the-listener-hook">
					Abschnitt zum Listener-Hook in der README des Pakets
				</a>
				.
			</p>
			<p id="modal-dialogs-in-jsdom">
				<strong>Modale Dialoge in jsdom.</strong> Ein mit <code>showModal()</code> geöffneter Dialog
				macht die Seite dahinter inert: Der Scan beurteilt sie nicht, und eine Live-Region dort
				bringt keine Ansage durch.
			</p>
			<p>
				jsdom hat kein <code>showModal()</code>. Ein offenes{" "}
				<code>&lt;dialog aria-modal="true"&gt;</code> gilt unter jsdom nicht als modal (ab{" "}
				<code>@surea11y/core</code> 1.16), so wenig wie in einem Browser. Ein Test, der{" "}
				<code>showModal()</code> nachbildet, indem er <code>open</code> und{" "}
				<code>aria-modal="true"</code> setzt, sagt das beiden, mit test-matchers 1.6.0 und neuer:
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"// setup file",
					"installLiveRegionHook(window, { assumeModal: true });",
					"",
					"// in a test",
					"expect(container).toHaveNoA11yViolations({ assumeModal: true });",
				]}
			/>
			<p>
				Einen Text, den eine Region hinter einem modalen Dialog erhält, zählt{" "}
				<code>toHaveAnnounced()</code> nur mit <code>{"{ includeBehindModal: true }"}</code>. Die
				Fehlermeldung listet ihn in jedem Fall auf.
			</p>
			<p>
				Eine andere Option für den Hook oder ein Wert, der kein Boolean ist, wirft einen{" "}
				<code>TypeError</code>.
			</p>

			<h2>Fehlermeldungen</h2>
			<p>
				Die Meldung listet jedes fehlschlagende Vorkommen auf, nicht nur jede Regel: Eine Regel kann
				mehrere Elemente markieren. Zu jedem Vorkommen gehören:
			</p>
			<ul>
				<li>Regel-ID und Schweregrad;</li>
				<li>eine lesbare Zusammenfassung;</li>
				<li>der Selektor des betroffenen Elements;</li>
				<li>wo vorhanden, ein Hinweis zur Behebung.</li>
			</ul>
			<p>
				Sie nennt das <code>@surea11y/core</code>-Release, das das Ergebnis erzeugt hat, zum
				Zitieren in einem Fehlerbericht. Danach listet sie die Fragen auf, die nicht als
				Fehlschläge zählen. Mit einer übersprungenen Überschriftenebene neben dem Bild:
			</p>
			<CodeBlock
				lines={[
					"expected no accessibility violations, but found 1:",
					"",
					"1) img-alt-present (serious): This <img> has no alt attribute.",
					"   at body > main > img",
					"   Add an alt attribute that says what the image shows, or alt=\"\" if the image is purely decorative.",
					"   Severity serious: A screen reader user gets no text for what the image shows, so its content is lost to them unless nearby text says the same.",
					"",
					"Scanned with @surea11y/core 1.20.1.",
					"",
					"2 findings need manual review (cantTell, not counted as failures):",
					"",
					"1) heading-order (moderate, likely fails): This level-3 heading \"Notifications\" follows the level-1 heading \"Settings\", skipping a level.",
					"   at body > main > h3",
					"   Go down one level at a time, so an <h2> is followed by an <h3> rather than an <h4>, and the outline of the page stays easy to follow.",
					"   Severity moderate: A screen reader user moving by headings may think a section is missing or misread how the sections nest, though the content can still be read.",
					"   Why it likely fails: The heading skips a level after the one before it.",
					"",
					"Open questions, which only a person can answer: manual-review.",
				]}
			/>
			<p>
				Vor der Versionszeile kann die Meldung Hinweise dazu enthalten, wie der Scan lief. Der Scan
				hat vielleicht zu Custom Elements Fragen gestellt, die er mit dem{" "}
				<a href="#web-components">Internals-Hook</a> hätte lesen können, oder Befunde beurteilt, die
				der <a href="#listener-and-live-region-hooks">Listener- oder Live-Region-Hook</a>{" "}
				entschieden hätte. Eine Zeile sagt dann, wie viele, und dass Sie den Hook installieren
				sollten.
			</p>
			<p>
				Mit <code>{"{ leanFail: true }"}</code> rücken die wahrscheinlich nicht erfüllten Fragen zu
				den Fehlschlägen auf, und die Kopfzeile zählt beides (
				<code>found 1 failure and 1 likely failure:</code>).
			</p>
			<p>Ein Pack, das nicht gelaufen ist, wird mit dem Grund genannt:</p>
			<CodeBlock
				lines={[
					"expected no accessibility violations, but the scan left out what it was asked to check:",
					"",
					"No accessibility violations found in what was scanned.",
					"",
					"Pack \"@acme/a11y-policy\" did not run: it supports core ^2.0.0, and this is core 1.20.1.",
					"",
					"Scanned with @surea11y/core 1.20.1.",
				]}
			/>

			<p>Ausführbare Beispiele für beide Frameworks nebeneinander:</p>
			<ul>
				<li>
					die Grundlagen:{" "}
					<a href="https://github.com/SureA11y/test-matchers/blob/main/examples/basic.test.js">Jest</a>{" "}
					und{" "}
					<a href="https://github.com/SureA11y/test-matchers/blob/main/examples/basic.vitest.test.js">
						Vitest
					</a>
					;
				</li>
				<li>
					dasselbe mit einem Pack:{" "}
					<a href="https://github.com/SureA11y/test-matchers/blob/main/examples/pack.test.js">Jest</a>{" "}
					und{" "}
					<a href="https://github.com/SureA11y/test-matchers/blob/main/examples/pack.vitest.test.js">
						Vitest
					</a>
					;
				</li>
				<li>
					eine kleine Komponente, geprüft mit dem Listener- und dem Live-Region-Hook,{" "}
					<code>toHaveAnnounced()</code> und <code>leanFail</code>:{" "}
					<a href="https://github.com/SureA11y/test-matchers/blob/main/examples/hooks.test.js">Jest</a>{" "}
					und{" "}
					<a href="https://github.com/SureA11y/test-matchers/blob/main/examples/hooks.vitest.test.js">
						Vitest
					</a>
					.
				</li>
			</ul>
			<p>
				Den vollständigen Umfang von <code>engineOptions</code> (Locale, Kontrastmodi, Shadow DOM,
				eigene Regeln, Tag-Kombinationen für WCAG-Versionen) finden Sie in{" "}
				<a href={`${core}/docs/ENGINE_OPTIONS.md`}><code>ENGINE_OPTIONS.md</code></a>. Dieses Paket
				reicht weiter, was Sie übergeben, statt diese Referenz zu duplizieren.
			</p>
			<p>
				Führen Sie SureA11y regelmäßig als Teil Ihrer Tests aus? Mit <a href="/tested/">SureA11y Tested</a> können Sie diese Praxis sichtbar machen.
			</p>
		</>
	);
}
