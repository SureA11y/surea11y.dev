import React from "react";
import { CodeBlock } from "./design-system/core/CodeBlock.jsx";

const core = "https://github.com/SureA11y/core/blob/main";

export function StandaloneUsageContent() {
	return (
		<>
			<h2>Wann Sie es verwenden</h2>
			<p>
				Für eine manuelle Prüfung einer Seite, die in einem echten Browser geöffnet ist, für ein
				Bookmarklet oder für jeden anderen Kontext ohne Automatisierungstreiber und ohne
				Build-Schritt.
			</p>

			<h2>Verwendung</h2>
			<p>
				<code>@surea11y/core</code> liefert im Paketstamm <code>surea11y.browser.js</code> mit. Das
				ist ein Bundle, das aus denselben Regelquellen erzeugt wird wie das Node-Paket. Wenn Sie es
				direkt laden, definiert es eine globale Variable, <code>a11ycore</code>:
			</p>
			<CodeBlock
				lang="html"
				lines={[
					'<script src="node_modules/@surea11y/core/surea11y.browser.js"></script>',
					"<script>",
					"  const result = a11ycore.runa11yCoreInPage(location.href, null, {}, null);",
					"  console.log(result.checksResults.filter((r) => r.outcome === 'fail'));",
					"</script>",
				]}
			/>
			<p>
				<code>a11ycore.runa11yCoreInPage</code> ist genau dieselbe Funktion, die die Bindings
				intern aufrufen. Das Bundle existiert nur, um sie ohne <code>require</code> oder
				Modulsystem zu laden; es bietet keine separate API. Die Argumente sind dieselben wie
				überall sonst.
			</p>
			<p>
				Ein Scan, der auf einen Bereich und auf WCAG 2.2 A und AA beschränkt ist und zwei störende
				Widgets auslässt:
			</p>
			<CodeBlock
				lang="html"
				lines={[
					'<script src="node_modules/@surea11y/core/surea11y.browser.js"></script>',
					"<script>",
					"  const result = a11ycore.runa11yCoreInPage(",
					"    location.href,",
					"    '#main', // contextSelector: scan only this region",
					"    {",
					"      excludeSelectors: ['#cookie-banner', '.intercom-launcher'],",
					"      contrast: { mode: 'auditorAssist' } // trade some false-positive protection for more findings",
					"    },",
					"    { wcag: { version: '2.2', level: 'AA' } } // runOnly",
					"  );",
					"</script>",
				]}
			/>

			<h3>Andere Sprachen</h3>
			<p>
				Das Bundle enthält nur Englisch. Jede andere Locale wird daneben als eigene Datei
				ausgeliefert. Laden Sie eine nach dem Bundle, und diese Sprache steht zur Verfügung:
			</p>
			<CodeBlock
				lang="html"
				lines={[
					'<script src="node_modules/@surea11y/core/surea11y.browser.js"></script>',
					'<script src="node_modules/@surea11y/core/surea11y.i18n.de.js"></script>',
					"<script>",
					"  const result = a11ycore.runa11yCoreInPage(location.href, null, { locale: 'de' }, null);",
					"</script>",
				]}
			/>
			<p>
				Wenn Sie eine Locale anfordern, deren Datei Sie nicht geladen haben, erhalten Sie
				Englisch, keinen Fehler. Siehe <a href="/configuration/locales/">Locales</a>.
			</p>

			<h3>Als Modul</h3>
			<p>
				Das Bundle lässt sich auch als Modul laden. Jede dieser Formen erhält seine API, und das
				Global ist weiterhin definiert:
			</p>
			<ul>
				<li><code>import a11ycore from '@surea11y/core/browser'</code>;</li>
				<li>ein benannter Import von <code>runa11yCoreInPage</code>;</li>
				<li><code>require()</code>.</li>
			</ul>

			<h3>Was das Bundle auslässt</h3>
			<p>
				Das Bundle lässt <code>runa11yCoreAcrossFrames</code> und{" "}
				<code>a11yCoreEnableFrameResponder</code> bewusst aus. Frameübergreifendes Scannen setzt
				voraus, dass auch der eingebettete Frame die Engine lädt und dies ausdrücklich aktiviert.
				Ein einzelnes eingefügtes Script-Tag kann das nicht. Wenn Sie es brauchen, verwenden Sie
				direkt das npm-Paket. Siehe{" "}
				<a href={`${core}/docs/INTEGRATION.md#cross-frame-scanning-including-cross-origin`}>
					frameübergreifendes Scannen in <code>INTEGRATION.md</code>
				</a>
				.
			</p>

			<h3>Ohne das Bundle</h3>
			<p>
				Der andere Standalone-Weg ist <code>require('@surea11y/core')</code> direkt, ohne Binding.{" "}
				<a href={`${core}/docs/INTEGRATION.md`}><code>INTEGRATION.md</code></a>, der
				Integrationsleitfaden auf GitHub, nennt das <span lang="en">Pattern 1</span> und{" "}
				<span lang="en">Pattern 2</span>:
			</p>
			<ul>
				<li>jsdom in Node, ohne echten Browser;</li>
				<li>Puppeteer oder Playwright selbst steuern, statt über ein Binding zu gehen.</li>
			</ul>
			<p>
				Aus einem ES-Modul lässt sich jeder Export mit Namen importieren (
				<code>{"import { runDomRulesInPage } from '@surea11y/core'"}</code>). Das setzt core 1.18.0
				oder neuer voraus.
			</p>
			<p>
				Für Tests scannt <code>runa11yCoreOnHtml(html, options)</code> aus{" "}
				<code>@surea11y/core/testing</code> einen HTML-String in jsdom und richtet das Dokument für
				Sie ein. Seine Option <code>contentType</code> (ab core 1.12) liest ein SVG- oder
				XHTML-Dokument als das, was es ist.
			</p>
			<p>Ab core 1.18.0 warnt <code>runa11yCoreOnHtml</code> bei zwei Fehlern:</p>
			<ul>
				<li>
					bei einem Schlüssel, den es nicht kennt, und nennt den nächstliegenden (
					<code>engineOption</code>: gemeint <code>engineOptions</code>?);
				</li>
				<li>
					bei einer Engine-Option, die es neben <code>engineOptions</code> nicht liest (
					<code>locale</code>: als <code>engineOptions.locale</code> übergeben).
				</li>
			</ul>
			<p>Mit gesetztem <code>engineOptions.strictOptions</code> wirft es in beiden Fällen.</p>

			<h2 id="from-the-browser-console">Aus der Browser-Konsole</h2>
			<p>
				Für einen Scan von Hand hat das Bundle einige Helfer. Laden Sie es über die Konsole des
				Browsers (den Tab „Console“ der Entwicklertools) in eine beliebige geöffnete Seite. Dann
				scannen Sie, listen die Befunde auf, markieren sie auf der Seite oder öffnen den
				HTML-Bericht:
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"// Pasted into the console of the page to check.",
					"const s = document.createElement('script');",
					"s.src = 'https://cdn.jsdelivr.net/npm/@surea11y/core/surea11y.browser.js';",
					"document.head.append(s);",
					"",
					"// Once it has loaded:",
					"a11ycore.version; // the engine's version",
					"const result = await a11ycore.run(); // scan the page",
					"a11ycore.table(result); // the findings, worst first",
					"a11ycore.highlight(result); // box each one on the page",
					"await a11ycore.openReport(result); // the HTML report, in a new tab",
					"await a11ycore.inspect('headings'); // what a person checks by hand",
				]}
			/>
			<dl>
				<dt><code>run(options)</code></dt>
				<dd>
					Scannt die Seite. Nimmt die Engine-Optionen und zwei eigene: <code>context</code> (ein
					Selektor, um nur einen Teil der Seite zu scannen) und <code>runOnly</code>. Vor dem Scan
					ruft es die Stylesheets ab, die die Seite selbst nicht lesen kann.
				</dd>
				<dt><code>table()</code></dt>
				<dd>
					Gibt eine Zeile pro Befund aus: zuerst die Fehlschläge, dann die Fragen, die zu{" "}
					<code>fail</code> tendieren, die, die zu <code>pass</code> tendieren, und die, die nur
					eine Person beurteilen kann.
				</dd>
				<dt><code>highlight()</code></dt>
				<dd>
					Zeichnet einen Rahmen um jedes Element, das ein <code>fail</code> (durchgehend rot) oder
					ein <code>cantTell</code> (gestrichelt bernsteinfarben) nennt. Die Rahmen liegen in einer
					eigenen Ebene, die die Elemente der Seite unverändert lässt.{" "}
					<code>clearHighlights()</code> entfernt sie.
				</dd>
				<dt><code>inspect()</code></dt>
				<dd>
					Zeichnet, was eine prüfende Person von Hand kontrolliert, und beurteilt nichts:{" "}
					<code>'headings'</code>, <code>'landmarks'</code>, <code>'names'</code> oder{" "}
					<code>'focus-order'</code>.
				</dd>
				<dt><code>openReport()</code></dt>
				<dd>
					Lädt beim ersten Mal <code>surea11y.report.js</code> von neben dem Bundle. Der Bericht
					zeigt, wie sich jede Frage prüfen lässt.
				</dd>
			</dl>
			<p>Ab core 1.18.0 prüft <code>run()</code> seine Optionen:</p>
			<ul>
				<li>Es lehnt Engine-Optionen ab, die in <code>engineOptions</code> verpackt sind.</li>
				<li>
					Es lehnt die ältere Auswahlform <code>{"{ type: 'tag', values }"}</code> auf oberster
					Ebene ab.
				</li>
				<li>
					Es warnt einmal bei einem naheliegenden Tippfehler wie <code>lcoale</code> oder einem
					Schlüssel, den keine Engine-Option hat.
				</li>
			</ul>
			<p>
				Vor 1.18.0 führten beide abgelehnten Formen jede Regel aus und ignorierten die Optionen.
			</p>
			<p>
				Die Content Security Policy einer Seite kann ein Skript von einem CDN blockieren. Laden Sie
				die Dateien dann vom eigenen Origin der Seite, oder scannen Sie mit einem Driver. Alle
				Optionen stehen im{" "}
				<a href={`${core}/docs/INTEGRATION.md#from-the-browser-console`}>
					Abschnitt zur Browser-Konsole in <code>INTEGRATION.md</code>
				</a>
				, dem Integrationsleitfaden auf GitHub.
			</p>

			<h2 id="packs-in-a-page">Packs in einer Seite</h2>
			<p>
				Ein <a href="/configuration/packs/">Pack</a> wird in Node vorbereitet und gelangt daher als
				Script in eine Seite. Wie Sie dieses Script bauen, hängt davon ab, ob das Bundle von core
				schon in der Seite ist.
			</p>

			<h3>Eine Datei mit core und den Packs</h3>
			<p>
				Für eine Seite, die ihre Scripts als Dateien lädt (ein <code>&lt;script&gt;</code>-Tag, ein
				Bookmarklet, eine Erweiterung), bauen Sie in Node eine einzige Datei.{" "}
				<code>buildBrowserBundle({"{ packs }"})</code> aus <code>@surea11y/core/pack</code> ist das
				Bundle, nach dem die Packs registriert werden. Nennen Sie die Packs dann in{" "}
				<code>engineOptions.packs</code> als <code>name@version</code>.
			</p>
			<p>
				Der Code der Regeln wird als Funktionen in das Script geschrieben. Daher läuft er auch dort,
				wo eine Content Security Policy <code>eval</code> verbietet.
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"// In Node, once per release of core or of a pack.",
					"const fs = require('node:fs');",
					"const { buildBrowserBundle } = require('@surea11y/core/pack');",
					"const acmePolicy = require('./acme-policy-pack');",
					"fs.writeFileSync('surea11y-acme.js', buildBrowserBundle({ packs: [acmePolicy] }));",
				]}
			/>
			<CodeBlock
				lang="html"
				lines={[
					'<script src="surea11y-acme.js"></script>',
					"<script>",
					"  const result = a11ycore.runa11yCoreInPage(location.href, null, {",
					"    packs: ['@acme/a11y-policy@1.0.0'],",
					"    profile: 'acme-web-2026'",
					"  }, null);",
					"</script>",
				]}
			/>
			<p>
				Das Script eines Packs läuft nur mit dem core, der es geschrieben hat. Es enthält den
				Katalog, den core und die Packs zusammen bilden, in Node geprüft. Eine Seite, deren Bundle
				eine andere Version von core ist, führt den Scan ohne die Packs aus. Sie führt jedes in{" "}
				<code>skippedPacks</code> auf, mit beiden Versionen.
			</p>
			<p>
				Eine einzige Datei enthält beides, also können sie nicht auseinanderlaufen. Bauen Sie sie
				neu, wenn Sie core oder ein Pack aktualisieren, und passen Sie das{" "}
				<code>name@version</code> an, das die Seite nennt.
			</p>

			<h3>Packs neben dem Bundle von core</h3>
			<p>
				Ist das Bundle von core bereits in der Seite, schreiben Sie <code>packScript(packs)</code>{" "}
				mit demselben core in eine Datei. Laden Sie sie nach dem Bundle, und in jeden Frame, den
				Sie scannen:
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"// In Node, with the core whose bundle the page loads.",
					"const fs = require('node:fs');",
					"const { packScript } = require('@surea11y/core/pack');",
					"const acmePolicy = require('./acme-policy-pack');",
					"fs.writeFileSync('acme-pack.js', packScript([acmePolicy]));",
				]}
			/>
			<CodeBlock
				lang="html"
				lines={[
					'<script src="node_modules/@surea11y/core/surea11y.browser.js"></script>',
					'<script src="acme-pack.js"></script>',
				]}
			/>
			<p>
				Die Seite führt genau die Packs aus, die ein Aufruf von <code>packScript</code> registriert
				hat, mit dem core, mit dem er vorbereitet wurde. Übergeben Sie jedes Pack, das ein Scan
				braucht, an einen einzigen Aufruf. Genannte Packs, die die Seite nicht ausführt, stehen mit
				dem Grund in <code>skippedPacks</code>.
			</p>
			<p>
				Ein eigener Treiber kann das Skript einmal pro Dokument senden (core 1.19 oder neuer). Seine
				zweite Zeile benennt es: <code>packScriptId(script)</code> liest diese ID, und{" "}
				<code>packScriptRegistered(id)</code>, als Funktion gesendet, sagt, ob die Seite es schon
				ausgeführt hat.
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"const { packScript, packScriptId, packScriptRegistered } = require('@surea11y/core/pack');",
					"const script = packScript([acmePolicy]);",
					"const id = packScriptId(script);",
					"",
					"if (!(await page.evaluate(packScriptRegistered, id))) await page.evaluate(script);",
				]}
			/>
			<p>Die Bindings erledigen all das mit <code>.withPacks()</code> für Sie.</p>

			<h2 id="waiting-for-the-page">Vor dem Scan auf die Seite warten</h2>
			<p>
				Ein Scan liest die Seite so, wie sie in diesem Moment ist. Auf einer gerade geöffneten
				Seite laden Webfonts womöglich noch, und Bilder sind vielleicht noch nicht da. Dieselbe
				Seite kann eine Sekunde später ein anderes Ergebnis liefern.
			</p>
			<p>
				Der Scan hält das in <code>engine.environment.fonts</code> und <code>.images</code> fest
				(siehe <a href="/results-reports/output-schema/">Ausgabeschema</a>). Besser ist es aber,
				erst zu scannen, wenn die Seite fertig geladen ist.
			</p>
			<p>
				<code>waitForPageReady(options)</code> übernimmt dieses Warten, und das Bundle stellt es
				auf demselben Global bereit. Der Scan ruft es nie selbst auf: Rufen Sie es direkt vor dem
				Scan auf. Es wartet höchstens <code>timeoutMs</code> lang (Standard <code>5000</code>) auf:
			</p>
			<ul>
				<li>das <code>load</code>-Event des Fensters;</li>
				<li><code>document.fonts.ready</code>;</li>
				<li>jedes Bild, das noch lädt, außer solchen mit <code>loading="lazy"</code>.</li>
			</ul>
			<p>
				Es lehnt nie ab. Läuft die Zeit ab, löst es trotzdem auf, mit <code>ready: false</code>,
				und nennt, was noch ausstand. Ob Sie trotzdem scannen, länger warten oder abbrechen,
				entscheiden Sie. Wenn Sie scannen, bewahren Sie mit dem Ergebnis auf, was noch ausstand.
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"const ready = await a11ycore.waitForPageReady({ timeoutMs: 3000 });",
					"const result = a11ycore.runa11yCoreInPage(location.href, null, {}, null);",
				]}
			/>
			<p>
				Ein Treiber, den Sie selbst steuern, kann es genauso in die Seite schicken wie{" "}
				<code>runa11yCoreInPage</code>:{" "}
				<code>page.evaluate(waitForPageReady, {"{ timeoutMs: 5000 }"})</code>. In jsdom gibt es
				nichts zu warten, es löst also sofort mit <code>ready: true</code> auf.
			</p>
			<p>
				Die übrigen Optionen (<code>quietMs</code>, <code>document</code>) und der vollständige
				Rückgabewert stehen im{" "}
				<a href={`${core}/docs/INTEGRATION.md#waiting-for-the-page-before-a-scan`}>
					Abschnitt zum Warten auf die Seite in <code>INTEGRATION.md</code>
				</a>
				, dem Integrationsleitfaden auf GitHub.
			</p>

			<h2 id="style-sheets-from-another-origin">Stylesheets von einem anderen Origin</h2>
			<p>
				Das Skript einer Seite kann die Regeln eines Stylesheets, das von einem anderen Origin
				kommt, nicht lesen, etwa von einem CDN oder einem Schriftdienst. Eine Regel, die im CSS
				nach etwas sucht, etwa <code>css-orientation-lock</code>, kann daher nicht sagen, ob es da
				ist, und stellt eine Frage.
			</p>
			<p>
				Geben Sie dem Scan ihren Text in <code>engineOptions.styleSheetTexts</code> (
				<code>{"[{ href, text }]"}</code>). Diese Regeln lesen ihn:
			</p>
			<ul>
				<li><code>css-orientation-lock</code>;</li>
				<li><code>css-hidden-focus</code>;</li>
				<li><code>css-focus-indicator-suppressed</code>.</li>
			</ul>
			<p>
				Im Bundle nimmt <code>runa11yCoreInPageAsync</code> dieselben vier Argumente wie{" "}
				<code>runa11yCoreInPage</code>. Es ruft mit <code>preloadStyleSheets()</code> die
				Stylesheets ab, die ihr Server freigibt (CORS), und scannt dann:
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"const result = await a11ycore.runa11yCoreInPageAsync(location.href, null, {}, null);",
				]}
			/>
			<p>
				Ist <code>engineOptions.timeBudgetMs</code> angegeben, bleibt es innerhalb dieses Budgets.
				Siehe <a href="#a-time-limit-on-a-scan">Ein Zeitlimit für einen Scan</a>.
			</p>
			<p>
				Ein Stylesheet, das sein Server nicht freigibt, lässt sich aus der Seite gar nicht lesen.
				Ein Werkzeug, das den Browser steuert, kann es außerhalb der Seite abrufen, wo kein CORS
				gilt, und in derselben Option übergeben. Die Bindings tun das.
			</p>
			<p>
				<code>preloadStyleSheets()</code> gibt jedes Stylesheet nach <code>timeoutMs</code>{" "}
				(Standard <code>5000</code>) auf, oder zu <code>deadline</code> (eine{" "}
				<code>Date.now()</code>-Zeit), wenn angegeben. Es nennt die abgebrochenen Stylesheets in{" "}
				<code>notRead</code> der Liste.
			</p>

			<h2 id="a-time-limit-on-a-scan">Ein Zeitlimit für einen Scan</h2>
			<p>
				Ein Scan läuft in einem Zug innerhalb der Seite, und nichts in der Seite kann ihn anhalten,
				sobald er begonnen hat. Ein Getter der Seite oder eine Regel, die nie zurückkehrt,
				blockiert diesen Tab endgültig.
			</p>
			<p>
				Begrenzen Sie die Zeit dort, wo Sie den Scan starten, und geben Sie den Tab auf, wenn das
				Limit überschritten ist. Ihr Zeitlimit beendet das Warten, nicht das Skript, das in der
				Seite läuft. 60 Sekunden liegen weit über dem, was eine normale Seite braucht, und
				erfassen daher nur die defekten:
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"// Playwright or Puppeteer: page.evaluate has no time limit of its own.",
					"async function scanWithin(page, ms, scan) {",
					"  let timer;",
					"  const late = new Promise((_, reject) => {",
					"    timer = setTimeout(() => reject(new Error(`the scan took longer than ${ms} ms`)), ms);",
					"  });",
					"  try {",
					"    return await Promise.race([scan(), late]);",
					"  } catch (err) {",
					"    // The tab may still be busy with the scan: close it, and use a new one.",
					"    await page.close().catch(() => {});",
					"    throw err;",
					"  } finally {",
					"    clearTimeout(timer);",
					"  }",
					"}",
					"",
					"const fs = require('node:fs');",
					"await page.evaluate(fs.readFileSync(require.resolve('@surea11y/core/browser'), 'utf8'));",
					"const result = await scanWithin(page, 60_000, () =>",
					"  page.evaluate(() => window.a11ycore.runa11yCoreInPage(location.href, null, {}, null))",
					");",
				]}
			/>
			<p>
				In jsdom läuft der Scan auf dem eigenen Thread von Node, daher kann ein Timer dort erst
				auslösen, wenn er endet. Führen Sie den Scan in einem Worker-Thread oder einem Kindprozess
				aus, und beenden Sie diesen, wenn das Limit überschritten ist. Das Zeitlimit des CI-Jobs
				selbst ist in beiden Fällen der letzte Ausweg.
			</p>

			<h3>Ein Zeitbudget im Scan</h3>
			<p>
				Mit <code>engineOptions.timeBudgetMs</code> (ab core 1.18.0) hört der Scan selbst auf einer
				schweren Seite rechtzeitig auf. Hat er so viele Millisekunden gebraucht, startet er keine
				Regeln mehr. Das Ergebnis listet die nicht gestarteten in <code>notRun</code> und sagt, dass
				es unvollständig ist (<code>engine.incomplete</code>). So gilt ein abgebrochener Scan nie
				als bestanden.
			</p>
			<p>
				Eine gestartete Regel läuft trotzdem zu Ende. Das Budget ersetzt also nicht das Zeitlimit
				oben für eine Seite, die hängt.
			</p>
			<ul>
				<li>
					In <code>runa11yCoreInPageAsync</code> deckt es auch das Laden der Stylesheets ab, das
					höchstens die Hälfte davon brauchen darf.
				</li>
				<li>Über Frames hinweg gilt es für den ganzen Scan: Jeder Frame bekommt, was übrig ist.</li>
			</ul>
			<p>
				Siehe <a href="/configuration/engine-options/#a-time-budget-timebudgetms">Ein Zeitbudget</a>{" "}
				in Engine-Optionen.
			</p>

			<h2 id="internals-hook">Web Components mit privaten Internals</h2>
			<p>
				Ein Custom Element kann sich über <code>ElementInternals</code> einen Namen geben, seine
				Zustände setzen und sich eine Rolle geben. Viele halten ihre Internals in einem privaten
				Feld, wo kein Skript sie zurücklesen kann. Ein Scan fragt deshalb bei einem solchen Element
				nach (<code>cantTell</code>), statt es zu beurteilen, und sieht eine so gesetzte Rolle gar
				nicht.
			</p>
			<p>
				<code>internalsHookScript()</code> aus <code>@surea11y/core</code> (nicht aus dem Bundle)
				gibt ein Skript zurück, das die Internals jedes Elements erfasst, sobald die Seite sie
				anhängt, damit der Scan sie lesen kann. Es ist optional: Core installiert es nie.
			</p>
			<p>Installieren Sie es vor den eigenen Skripten der Seite, in jedem Frame, den Sie scannen:</p>
			<ul>
				<li>mit der Init-Script-API Ihres Treibers;</li>
				<li>
					auf einer Seite, die Sie selbst bauen, als erstes <code>&lt;script&gt;</code> im{" "}
					<code>&lt;head&gt;</code>;
				</li>
				<li>
					in einer jsdom-Setup-Datei mit <code>{"{ early: true }"}</code>. Diese Datei läuft,
					nachdem das Dokument geladen ist, aber bevor eine Komponente definiert wird.
				</li>
			</ul>
			<CodeBlock
				lang="js"
				lines={[
					"const { internalsHookScript } = require('@surea11y/core');",
					"",
					"// Playwright",
					"await page.addInitScript({ content: internalsHookScript() });",
					"",
					"// Puppeteer",
					"await page.evaluateOnNewDocument(internalsHookScript());",
					"",
					"// jest.setup.js or vitest.setup.js, before any component is imported",
					"window.eval(internalsHookScript({ early: true }));",
				]}
			/>
			<p>Ob der Hook da war, zeigt das Ergebnis in <code>engine.environment.internalsHook</code>:</p>
			<dl>
				<dt><code>'early'</code></dt>
				<dd>Er wurde vor den Skripten der Seite installiert.</dd>
				<dt><code>'late'</code></dt>
				<dd>Er kam danach und sieht nur, was die Seite ab dann anhängt.</dd>
			</dl>
			<p>
				Jedes Skript der Seite kann lesen, was der Hook erfasst. Mit installiertem Hook sind private
				Internals einer Komponente also nicht privat. Installieren Sie ihn für Test- und
				Audit-Läufe, nicht in Seiten, die Sie an Nutzende ausliefern.
			</p>
			<p>
				Alle anderen Wege, ihn zu installieren, und was eine Seite davon bemerken kann, stehen im{" "}
				<a href={`${core}/docs/INTEGRATION.md#reading-private-elementinternals-the-internals-hook`}>
					Abschnitt zum Internals-Hook in <code>INTEGRATION.md</code>
				</a>
				.
			</p>

			<h2 id="listener-and-live-region-hooks">Klick-Handler und Live-Regionen</h2>
			<p>
				Zwei weitere optionale Hooks (ab core 1.14) werden wie der Internals-Hook installiert, vor
				den eigenen Skripten der Seite:
			</p>
			<dl>
				<dt><code>listenerHookScript()</code></dt>
				<dd>
					Zeichnet die Klick-, Tastatur-, Fokus-, Maus- und Einfüge-Listener auf, die eine Seite per
					Skript hinzufügt, damit die Tastaturregeln sie beurteilen. Ein{" "}
					<code>&lt;div role="button"&gt;</code> mit einem Klick-Listener und ohne
					Tastatur-Listener überall dort, wohin ein Tastaturereignis von ihm gelangt, ergibt{" "}
					<code>fail</code> (<code>CLICK_HANDLER_NO_KEY_LISTENER</code>).
				</dd>
				<dt><code>liveRegionHookScript()</code></dt>
				<dd>
					Zeichnet auf, was Live-Regionen erhalten. <code>live-region-announcements</code> stellt
					dann eine Frage zu einer Region, die schon mit ihrem Text eingefügt oder auf einmal
					eingeblendet und gefüllt wurde. Screenreader sagen solche Regionen oft nicht an.
				</dd>
			</dl>
			<p>
				<code>getAnnouncements()</code> gibt zurück, was die Seite zur Ansage bereitgestellt hat:
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"const { listenerHookScript, liveRegionHookScript, getAnnouncements } = require('@surea11y/core');",
					"",
					"// Playwright: before the page's own scripts",
					"await page.addInitScript({ content: listenerHookScript() });",
					"await page.addInitScript({ content: liveRegionHookScript() });",
					"await page.goto('https://example.com/settings');",
					"",
					"await page.click('text=Save');",
					"const said = await page.evaluate(getAnnouncements, { selectors: true });",
					"// [{ text: 'Saved', politeness: 'polite', time: 1234.5, order: 7, behindModal: false, selector: '#status' }]",
				]}
			/>
			<p>
				<code>engine.environment.listenerHook</code> und <code>.liveRegionHook</code> zeigen, ob ein
				Scan sie gesehen hat. Nur ein Listener-Hook, der vor den Skripten der Seite installiert
				wurde (<code>'early'</code>), belegt, dass ein Listener fehlt. Später installiert, stellen
				die Regeln nur eine Frage.
			</p>
			<p>
				Im Bundle liest <code>a11ycore.getAnnouncements()</code> sie in der Seite. Wie der
				Internals-Hook legen beide das, was sie aufzeichnen, dort ab, wo jedes Skript der Seite es
				lesen kann: Installieren Sie sie für Test- und Audit-Läufe.
			</p>
			<p>
				Ein Listener, der über <code>addEventListener</code> eines anderen Frames am Element dieser
				Seite hinzugefügt wird, ist sichtbar, wenn der Hook in beiden Frames läuft (ab core
				1.18.0). Ohne den Hook in jenem Frame ist er es nicht, da jeder Frame seine eigene Kopie der
				Methode hat.
			</p>

			<h3>In jsdom</h3>
			<p>
				In einer jsdom-Setup-Datei übergeben Sie <code>{"{ early: true }"}</code>. Für den
				Listener-Hook führen Sie vorher einen Selektor aus (<code>document.querySelector('*')</code>),
				weil jsdom beim ersten Selektor eigene Tastatur-Listener hinzufügt.
			</p>
			<p>
				Ein jsdom-Test kann <code>showModal()</code> nachbilden, indem er <code>open</code> und{" "}
				<code>aria-modal="true"</code> auf einen Dialog setzt. Er installiert dann den
				Live-Region-Hook mit <code>{"{ early: true, assumeModal: true }"}</code> und scannt mit{" "}
				<code>engineOptions.assumeModal: true</code> (ab core 1.16.0).
			</p>

			<h3>Mit setContent() von Playwright</h3>
			<p>
				<code>setContent()</code> von Playwright ist keine Navigation. Es schreibt das Markup in das
				aktuelle Dokument der Seite, das bereits geladen ist. Daher läuft ein Init-Skript nicht,
				während dieses Dokument lädt:
			</p>
			<ul>
				<li>
					Ein Init-Skript, das dem Kontext hinzugefügt wurde, bevor die Seite geöffnet wurde, läuft
					im ersten, leeren Dokument der Seite. Der Hook ist da, wenn <code>setContent()</code> die
					Seite schreibt, wird aber als <code>'late'</code> erfasst.{" "}
					<code>click-handler-keyboard-operable</code> fragt dann dort, wo ein früher Hook das
					Element hätte fehlschlagen lassen.
				</li>
				<li>
					Eines, das einer bereits geöffneten Seite hinzugefügt wurde, wartet auf deren nächstes
					Dokument. <code>setContent()</code> erzeugt keines, also läuft der Scan ohne Hook.
				</li>
			</ul>
			<p>
				Für eine frühe Erfassung laden Sie die Seite mit einer echten Navigation:{" "}
				<code>page.goto()</code> zu einem Server oder einer <code>file://</code>-URL, oder{" "}
				<code>page.route()</code>, um eine URL mit dem Markup zu beantworten. Dasselbe gilt für den
				Internals-Hook:
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"await context.addInitScript({ content: listenerHookScript() });",
					"const page = await context.newPage();",
					"await page.route('https://test.local/', (route) =>",
					"  route.fulfill({ body: html, contentType: 'text/html' })",
					");",
					"await page.goto('https://test.local/'); // listenerHook: 'early'",
				]}
			/>
			<p>
				Die Abschnitte zum{" "}
				<a href={`${core}/docs/INTEGRATION.md#seeing-listeners-added-from-script-the-listener-hook`}>
					Listener-Hook
				</a>{" "}
				und zum{" "}
				<a href={`${core}/docs/INTEGRATION.md#seeing-what-live-regions-are-given-the-live-region-hook`}>
					Live-Region-Hook
				</a>{" "}
				in <code>INTEGRATION.md</code>, dem Integrationsleitfaden auf GitHub, enthalten den Rest.
			</p>

			<h2 id="questions-and-steps">Tendenzen und Prüfschritte für Fragen</h2>
			<p>
				Ein <code>cantTell</code>-Vorkommen kann einen <code>lean</code> enthalten (ab core 1.14):
				in welche Richtung die Hinweise auf der Seite zeigen (<code>toward: 'fail'</code> oder{" "}
				<code>'pass'</code>), warum, und was dagegen sprechen könnte. Das Ergebnis bleibt{" "}
				<code>cantTell</code>.
			</p>
			<p>
				Jede Frage einer core-Regel enthält außerdem <code>howToCheck</code>, die Schritte, mit
				denen eine Person sie beantwortet, in der Locale des Scans. Sie werden in Node hinzugefügt,
				nicht von der Engine in der Seite:
			</p>
			<ul>
				<li><code>runDomRulesInPage</code> fügt sie hinzu;</li>
				<li>
					für ein Ergebnis, das aus einer Seite zurückkommt, gibt <code>addHowToCheck(result)</code>{" "}
					eine Kopie mit ihnen zurück.
				</li>
			</ul>
			<p>
				<code>leaningFailures(result)</code> listet die Befunde, die zu <code>fail</code> tendieren,
				für eine eigene Schwelle:
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"const { runa11yCoreInPage, addHowToCheck, leaningFailures } = require('@surea11y/core');",
					"",
					"const raw = await page.evaluate(runa11yCoreInPage, page.url(), null, {}, null);",
					"const result = addHowToCheck(raw); // a copy, with each question's steps",
					"const likelyFailures = leaningFailures(result);",
				]}
			/>
			<p>
				Ob ein Befund tendiert, und seine Texte, können sich in einer Minor-Version von core
				ändern; die Form von <code>lean</code> ist stabil. Beide Felder beschreibt{" "}
				<a href="/results-reports/output-schema/#leans">Tendenzen</a> im Ausgabeschema.
			</p>

			<h2 id="procedures-in-a-browser">Prüfverfahren im Browser</h2>
			<p>
				Die <a href="/conformance/procedures/">Prüfverfahren</a>, also wie eine Person jedes
				Kriterium von Hand bewertet, kommen auch zu Code, der im Browser läuft, aus{" "}
				<code>@surea11y/core/procedures</code> (ab core 1.15).
			</p>
			<p>
				Dieser Einstiegspunkt braucht kein Dateisystem und erreicht keine der Regeln. Eine
				Browser-Erweiterung oder eine eigene Seite kann die Prüfverfahren anzeigen oder ein
				Arbeitsblatt öffnen, mit den Wörterbüchern, die sie importiert:
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"import { procedureChecklistFrom, renderProceduresFrom } from '@surea11y/core/procedures';",
					"import en from '@surea11y/core/procedures/en';",
					"import fr from '@surea11y/core/procedures/fr';",
					"",
					"const dictionaries = { en, fr };",
					"const checklist = procedureChecklistFrom(dictionaries, { levels: ['A', 'AA'], locale: 'fr' });",
					"const html = renderProceduresFrom(dictionaries, checklist);",
					"window.open(URL.createObjectURL(new Blob([html], { type: 'text/html' })));",
				]}
			/>

			<h2 id="sending-the-engine-once">Die Engine einmal pro Dokument senden</h2>
			<p>
				Ein eigener Treiber, der <code>runa11yCoreInPage</code> mit jedem Scan sendet, schickt jedes
				Mal 5,7 Millionen Zeichen. Ab core 1.19 ist <code>@surea11y/core/in-page-engine</code>{" "}
				dieselbe Engine, zum Senden gebaut: minifiziert, nur ASCII, 2,1 Millionen Zeichen, mit
				denselben Ergebnissen.
			</p>
			<ul>
				<li>
					<code>inPageEngine.source()</code> ergibt ausgewertet <code>runa11yCoreInPage</code>.
					Behalten Sie sie in der Seite und scannen Sie nur mit Argumenten.
				</li>
				<li>
					<code>inPageEngine.id</code> benennt den Build. Eine Seite mit einer anderen ID oder ein
					neues Dokument nach einer Navigation braucht die Engine erneut.
				</li>
				<li>
					<code>inPageEngine.localeSource(locale)</code> ist das Wörterbuch einer Locale, übergeben
					als fünftes Argument.
				</li>
			</ul>
			<p>
				Ein durchgearbeitetes Beispiel steht unter „Sending the engine once per document“ in{" "}
				<a href={`${core}/docs/INTEGRATION.md#sending-the-engine-once-per-document`}>
					<code>INTEGRATION.md</code>
				</a>
				, dem Integrationsleitfaden auf GitHub. Die Bindings tun das ab 1.8.0 für Sie.
			</p>

			<h2 id="only-the-fails">Nur die Fehlschläge</h2>
			<p>
				Eine Schwelle, die nur <code>fail</code>-Ergebnisse liest, kann die Regeln weglassen, die
				ohne <code>fail</code>-Ergebnis dokumentiert sind: die manuellen Regeln und automatische
				Regeln wie <code>contrast-computable</code>. <code>@surea11y/core/rule-outcomes</code> (core
				1.19 oder neuer) listet sie auf. Geben Sie ihm die Engine-Optionen des Scans:
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"const { rulesWithoutFailOutcome } = require('@surea11y/core/rule-outcomes');",
					"",
					"const engineOptions = { profile: 'wcag22-aa' };",
					"engineOptions.rules = { exclude: rulesWithoutFailOutcome(engineOptions) };",
					"const result = runa11yCoreOnHtml(html, { engineOptions });",
				]}
			/>
			<p>
				Die Fehlschläge sind dieselben wie bei einem vollständigen Scan. Auf fünf Nachrichten- und
				Shopping-Seiten brauchte der Scan 14–29 % weniger Zeit.
			</p>
			<dl>
				<dt>Was sich ändert</dt>
				<dd>
					Die Kriterien, die diese Regeln prüfen, gelten als nicht ausgewertet, und ihre{" "}
					<code>cantTell</code>-Befunde fallen weg, Tendenzen eingeschlossen. Verwenden Sie es nicht
					für einen Bericht, eine Baseline mit <code>leanFail</code> oder eine Schwelle für Befunde
					mit Tendenz zu <code>fail</code>.
				</dd>
				<dt>Packs und eigene Regeln</dt>
				<dd>
					Die Liste lässt die Regeln aus, die die Packs des Scans überschreiben, seine eigenen Regeln
					ersetzen und der Standard eines Packs zu einem <code>fail</code> machen kann, sodass sie
					weiter laufen. Ohne die
					Engine-Optionen stimmt sie nur für einen Scan ohne Packs und ohne eigene Regeln.
				</dd>
				<dt>Mit <code>runOnly</code></dt>
				<dd>
					Ein <code>runOnly</code>-Filter lässt den Scan <code>engineOptions.rules</code>{" "}
					ignorieren. Übergeben Sie die Liste dann als <code>runOnly.excludeRuleIds</code>.
				</dd>
				<dt><code>documentedOutcomes(ruleId)</code></dt>
				<dd>
					Liefert die dokumentierten Ergebnisse jeder Regel. Das Modul braucht nur seine eigenen
					Daten und lässt sich daher für einen Browser bündeln.
				</dd>
			</dl>
			<p>Die Bindings erledigen das mit <code>.failGate()</code> für Sie.</p>

			<h2 id="what-a-scan-covers">Wissen, was ein Scan abdeckt</h2>
			<p>
				Ein Werkzeug, das nach WCAG-Kriterium berichtet und seine Nutzenden Prüfungen auswählen
				lässt, kann angeben, für welches Ziel der Scan gilt. <code>engineOptions.wcagLevel</code>{" "}
				neben <code>wcagVersion</code> lässt Kriterien oberhalb dieser Stufe aus, ohne zu ändern,
				welche Prüfungen laufen.
			</p>
			<p>
				<code>getRulesForRunOnly(runOnly, engineOptions)</code> listet die Kriterien auf, die ein
				Scan mit dieser Auswahl meldet, bevor Sie ihn ausführen, mit der Logik des Scans selbst:
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"const { getRulesForRunOnly, runDomRulesInPage } = require('@surea11y/core');",
					"",
					"const engineOptions = { wcagVersion: '2.2', wcagLevel: 'AA' };",
					"const runOnly = { includeRuleIds: ['contrast-computable'] };",
					"",
					"getRulesForRunOnly(runOnly, engineOptions).map((r) => r.id); // before the scan",
					"const result = runDomRulesInPage(url, null, engineOptions, runOnly);",
				]}
			/>
			<p>
				Ein Kriterium, von dessen Prüfungen nur einige liefen, kommt als <code>cantTell</code>{" "}
				zurück, und jede Prüfung, die nicht lief, ist mit <code>notSelected: true</code> markiert.
				Zeigen Sie es als teilweise geprüft, nie als bestanden.
			</p>
			<p>
				Überhaupt kein Kriterium wird als bestanden gemeldet (ab core 1.14). Ein Kriterium gilt nur
				dann als bestanden, wenn seine Regeln alles prüfen, was es verlangt, und noch keines ist als
				vollständig geprüft erfasst.
			</p>
			<p>
				Wie Sie ein eigenes Werkzeug auf core aufbauen, etwa eine CLI, eine CI-Integration, ein
				Dashboard oder einen Generator für Konformitätsberichte, beschreibt{" "}
				<a href={`${core}/docs/BUILDING_ON_CORE.md`}><code>BUILDING_ON_CORE.md</code></a> auf
				GitHub:
			</p>
			<ul>
				<li>worauf Sie sich verlassen können;</li>
				<li>Scans ausführen;</li>
				<li>Prüfungen auswählen;</li>
				<li>Ergebnisse ehrlich darstellen;</li>
				<li>Läufe vergleichen.</li>
			</ul>
		</>
	);
}
