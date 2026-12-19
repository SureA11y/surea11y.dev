import React from "react";
import { CodeBlock } from "./design-system/core/CodeBlock.jsx";

const core = "https://github.com/SureA11y/core/blob/main";

export function StandaloneUsageContent() {
	return (
		<>
			<h2>Cuándo usarla</h2>
			<p>
				Para una comprobación manual contra una página abierta en un navegador real, un
				bookmarklet o cualquier otro contexto sin driver de automatización y sin paso de
				compilación al que recurrir.
			</p>

			<h2>Uso</h2>
			<p>
				<code>@surea11y/core</code> incluye <code>surea11y.browser.js</code> en la raíz del
				paquete. Es un bundle generado a partir de las mismas fuentes de reglas que el paquete de
				Node. Cargarlo directamente define una única variable global, <code>a11ycore</code>:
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
				<code>a11ycore.runa11yCoreInPage</code> es exactamente la misma función que utilizan
				internamente las integraciones. El bundle existe solo para cargarla sin{" "}
				<code>require</code> ni un sistema de módulos; no añade una API aparte. Los argumentos son
				los mismos que en cualquier otro sitio.
			</p>
			<p>
				Un análisis limitado a una región y a WCAG 2.2 A y AA, que deja fuera dos widgets ruidosos:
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

			<h3>Otros idiomas</h3>
			<p>
				El bundle solo lleva inglés. Cualquier otro idioma se distribuye junto a él como su propio
				archivo. Carga uno después del bundle y ese idioma queda disponible:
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
				Pide un idioma cuyo archivo no hayas cargado y obtienes inglés, no un error. Consulta{" "}
				<a href="/configuration/locales/">Configuración regional</a>.
			</p>

			<h3>Como módulo</h3>
			<p>
				El bundle también se carga como módulo. Cada una de estas formas obtiene su API, y el
				global sigue definido:
			</p>
			<ul>
				<li><code>import a11ycore from '@surea11y/core/browser'</code>;</li>
				<li>una importación con nombre de <code>runa11yCoreInPage</code>;</li>
				<li><code>require()</code>.</li>
			</ul>

			<h3>Lo que el bundle deja fuera</h3>
			<p>
				El bundle deja fuera deliberadamente <code>runa11yCoreAcrossFrames</code> y{" "}
				<code>a11yCoreEnableFrameResponder</code>. El análisis entre frames necesita que el frame
				incrustado también cargue el motor y se adhiera, y una única etiqueta{" "}
				<code>&lt;script&gt;</code> aislada no puede hacerlo. Si lo necesitas, usa el paquete npm
				directamente. Consulta{" "}
				<a href={`${core}/docs/INTEGRATION.md#cross-frame-scanning-including-cross-origin`}>
					el análisis entre frames en <code>INTEGRATION.md</code>
				</a>{" "}
				(en GitHub, en inglés).
			</p>

			<h3>Sin el bundle</h3>
			<p>
				La otra vía independiente es <code>require('@surea11y/core')</code> directamente, sin
				ninguna integración. <a href={`${core}/docs/INTEGRATION.md`}><code>INTEGRATION.md</code></a>,
				la guía de integración en GitHub, los llama Patrón 1 y Patrón 2:
			</p>
			<ul>
				<li>jsdom en Node, sin navegador real;</li>
				<li>manejar tú mismo Puppeteer o Playwright en lugar de pasar por una integración.</li>
			</ul>
			<p>
				Desde un módulo ES, cada export se puede importar por su nombre (
				<code>{"import { runDomRulesInPage } from '@surea11y/core'"}</code>). Esto necesita core
				1.18.0 o posterior.
			</p>
			<p>
				Para pruebas, <code>runa11yCoreOnHtml(html, options)</code> de{" "}
				<code>@surea11y/core/testing</code> analiza una cadena HTML en jsdom y prepara el documento
				por ti. Su opción <code>contentType</code> (core 1.12 o posterior) interpreta un documento
				SVG o XHTML como lo que es.
			</p>
			<p>Desde core 1.18.0, <code>runa11yCoreOnHtml</code> avisa de dos errores:</p>
			<ul>
				<li>
					una clave que no conoce, nombrando la más cercana (<code>engineOption</code>: ¿querías
					decir <code>engineOptions</code>?);
				</li>
				<li>
					una opción del motor que no lee junto a <code>engineOptions</code> (<code>locale</code>:
					pásala como <code>engineOptions.locale</code>).
				</li>
			</ul>
			<p>Con <code>engineOptions.strictOptions</code> activado, ambos casos lanzan una excepción.</p>

			<h2 id="from-the-browser-console">Desde la consola del navegador</h2>
			<p>
				Para un análisis a mano, el bundle tiene algunas ayudas. Cárgalo en cualquier página
				abierta desde la consola del navegador (la pestaña Console de las herramientas para
				desarrolladores). Después analiza, enumera los hallazgos, márcalos en la página o abre el
				informe HTML:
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
					Analiza la página. Admite las opciones del motor y dos propias: <code>context</code> (un
					selector, para analizar solo una parte de la página) y <code>runOnly</code>. Antes de
					analizar, descarga las hojas de estilo que la página no puede leer por sí misma.
				</dd>
				<dt><code>table()</code></dt>
				<dd>
					Imprime una fila por hallazgo: primero los fallos, luego las preguntas con tendencia al
					fallo, las que tienen tendencia a cumplir y las que solo puede juzgar una persona.
				</dd>
				<dt><code>highlight()</code></dt>
				<dd>
					Dibuja un recuadro sobre cada elemento que nombra un <code>fail</code> (rojo continuo) o
					un <code>cantTell</code> (ámbar discontinuo). Los recuadros van en una capa propia que no
					toca los elementos de la página. <code>clearHighlights()</code> la quita.
				</dd>
				<dt><code>inspect()</code></dt>
				<dd>
					Dibuja lo que revisa a mano una persona y no juzga nada: <code>'headings'</code>,{" "}
					<code>'landmarks'</code>, <code>'names'</code> o <code>'focus-order'</code>.
				</dd>
				<dt><code>openReport()</code></dt>
				<dd>
					Descarga <code>surea11y.report.js</code> desde junto al bundle la primera vez. El informe
					muestra cómo comprobar cada pregunta.
				</dd>
			</dl>
			<p>Desde core 1.18.0, <code>run()</code> comprueba sus opciones:</p>
			<ul>
				<li>rechaza opciones del motor envueltas en <code>engineOptions</code>;</li>
				<li>
					rechaza la forma de selección antigua <code>{"{ type: 'tag', values }"}</code> en el nivel
					superior;
				</li>
				<li>
					avisa una vez de una errata cercana como <code>lcoale</code>, o de una clave que no es
					ninguna opción del motor.
				</li>
			</ul>
			<p>Antes de 1.18.0, ambas formas rechazadas ejecutaban todas las reglas e ignoraban las opciones.</p>
			<p>
				La Content Security Policy de una página puede bloquear un script de una CDN. En ese caso
				carga los archivos desde el propio origen de la página, o analiza con un driver. Todas las
				opciones están en la{" "}
				<a href={`${core}/docs/INTEGRATION.md#from-the-browser-console`}>
					sección sobre la consola del navegador de <code>INTEGRATION.md</code>
				</a>
				, la guía de integración en GitHub.
			</p>

			<h2 id="packs-in-a-page">Packs en una página</h2>
			<p>
				Un <a href="/configuration/packs/">pack</a> se prepara en Node, así que llega a una página
				como script. Cómo generas ese script depende de si el bundle de core ya está en la página.
			</p>

			<h3>Un solo archivo con core y los packs</h3>
			<p>
				Para una página que carga sus scripts como archivos (una etiqueta <code>&lt;script&gt;</code>,
				un bookmarklet, una extensión), genera un solo archivo en Node.{" "}
				<code>buildBrowserBundle({"{ packs }"})</code>, de <code>@surea11y/core/pack</code>, es el
				bundle con los packs registrados a continuación. Luego nombra los packs en{" "}
				<code>engineOptions.packs</code> como <code>name@version</code>.
			</p>
			<p>
				El código de las reglas se escribe en el script como funciones, así que se ejecuta donde
				una Content Security Policy prohíbe <code>eval</code>.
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
				El script de un pack solo se ejecuta con el core que lo escribió. Lleva el catálogo que
				forman core y los packs, comprobado en Node. Una página cuyo bundle es de otra versión de
				core ejecuta el análisis sin los packs, y enumera cada uno en <code>skippedPacks</code>{" "}
				nombrando las dos versiones.
			</p>
			<p>
				Un solo archivo contiene ambos, así que no pueden desfasarse. Vuelve a generarlo cuando
				actualices core o un pack, y actualiza el <code>name@version</code> que nombra la página.
			</p>

			<h3>Packs junto al bundle de core</h3>
			<p>
				Si el bundle de core ya está en la página, escribe <code>packScript(packs)</code> en un
				archivo con el mismo core. Cárgalo después del bundle, y en cada frame que analices:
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
				La página ejecuta exactamente el conjunto de packs que registró una llamada a{" "}
				<code>packScript</code>, con el core con el que se preparó. Pasa a una sola llamada todos
				los packs que necesita un análisis. Los packs nombrados que la página no ejecuta se
				enumeran en <code>skippedPacks</code> con el motivo.
			</p>
			<p>
				Un driver propio puede enviar el script una vez por documento (core 1.19 o posterior). Su
				segunda línea lo nombra: <code>packScriptId(script)</code> lee ese id, y{" "}
				<code>packScriptRegistered(id)</code>, enviada como función, dice si la página ya lo ha
				ejecutado.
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
			<p>Las integraciones hacen todo esto por ti con <code>.withPacks()</code>.</p>

			<h2 id="waiting-for-the-page">Esperar a la página antes de un análisis</h2>
			<p>
				Un análisis lee la página tal como está en ese momento. En una página recién abierta, las
				fuentes web pueden seguir cargándose y las imágenes pueden no haber llegado. La misma
				página analizada un segundo después puede dar otro resultado.
			</p>
			<p>
				El análisis lo registra en <code>engine.environment.fonts</code> y <code>.images</code>{" "}
				(consulta <a href="/results-reports/output-schema/">Esquema de salida</a>). La mejor
				solución es no analizar hasta que la página se haya asentado.
			</p>
			<p>
				<code>waitForPageReady(options)</code> se encarga de esa espera, y el bundle la expone en
				el mismo global. El análisis nunca la llama por sí mismo: llámala justo antes de analizar.
				Espera como máximo <code>timeoutMs</code> (por defecto <code>5000</code>) a:
			</p>
			<ul>
				<li>el evento <code>load</code> de la ventana;</li>
				<li><code>document.fonts.ready</code>;</li>
				<li>cada imagen que siga cargándose, salvo las de <code>loading="lazy"</code>.</li>
			</ul>
			<p>
				Nunca se rechaza. Cuando se agota el tiempo, se resuelve igualmente con{" "}
				<code>ready: false</code> e indica qué seguía pendiente. Analizar de todos modos, esperar
				más o detenerse es decisión tuya. Si analizas, guarda junto al resultado lo que seguía
				pendiente.
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"const ready = await a11ycore.waitForPageReady({ timeoutMs: 3000 });",
					"const result = a11ycore.runa11yCoreInPage(location.href, null, {}, null);",
				]}
			/>
			<p>
				Un driver que manejes tú mismo puede enviarla a la página igual que{" "}
				<code>runa11yCoreInPage</code>: <code>page.evaluate(waitForPageReady, {"{ timeoutMs: 5000 }"})</code>.
				En jsdom no hay nada que esperar, así que se resuelve de inmediato con{" "}
				<code>ready: true</code>.
			</p>
			<p>
				Las demás opciones (<code>quietMs</code>, <code>document</code>) y el valor de retorno
				completo están en{" "}
				<a href={`${core}/docs/INTEGRATION.md#waiting-for-the-page-before-a-scan`}>
					la espera a la página en <code>INTEGRATION.md</code>
				</a>
				, la guía de integración en GitHub.
			</p>

			<h2 id="style-sheets-from-another-origin">Hojas de estilo de otro origen</h2>
			<p>
				El script de una página no puede leer las reglas de una hoja de estilo servida desde otro
				origen, como una CDN o un servicio de fuentes. Una regla que busca algo en el CSS, como{" "}
				<code>css-orientation-lock</code>, no puede saber entonces si está ahí, y pregunta.
			</p>
			<p>
				Da al análisis su texto en <code>engineOptions.styleSheetTexts</code> (
				<code>{"[{ href, text }]"}</code>). Estas reglas lo leen:
			</p>
			<ul>
				<li><code>css-orientation-lock</code>;</li>
				<li><code>css-hidden-focus</code>;</li>
				<li><code>css-focus-indicator-suppressed</code>.</li>
			</ul>
			<p>
				En el bundle, <code>runa11yCoreInPageAsync</code> recibe los mismos cuatro argumentos que{" "}
				<code>runa11yCoreInPage</code>. Descarga con <code>preloadStyleSheets()</code> las hojas
				cuyo servidor las comparte (CORS) y después analiza:
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"const result = await a11ycore.runa11yCoreInPageAsync(location.href, null, {}, null);",
				]}
			/>
			<p>
				Si se indica <code>engineOptions.timeBudgetMs</code>, se mantiene dentro de ese presupuesto.
				Consulta <a href="#a-time-limit-on-a-scan">Un límite de tiempo para un análisis</a>.
			</p>
			<p>
				Una hoja cuyo servidor no la comparte no se puede leer en absoluto desde la página. Una
				herramienta que controla el navegador puede descargarla desde fuera de la página, donde no
				se aplica CORS, y pasarla en la misma opción. Las integraciones lo hacen.
			</p>
			<p>
				<code>preloadStyleSheets()</code> renuncia a cada hoja tras <code>timeoutMs</code>{" "}
				(predeterminado <code>5000</code>), o en <code>deadline</code> (una hora de{" "}
				<code>Date.now()</code>) si se indica. Nombra las hojas que interrumpió en el{" "}
				<code>notRead</code> de la lista.
			</p>

			<h2 id="a-time-limit-on-a-scan">Un límite de tiempo para un análisis</h2>
			<p>
				Un análisis se ejecuta de una sola vez dentro de la página, y nada en la página puede
				detenerlo una vez iniciado. Un getter de la página o una regla que nunca termina bloquea
				esa pestaña para siempre.
			</p>
			<p>
				Limita el tiempo desde donde inicias el análisis, y abandona la pestaña cuando pase el
				límite. Tu límite de tiempo detiene la espera, no el script que se ejecuta en la página. 60
				segundos está muy por encima de lo que tarda una página normal, así que solo atrapa las que
				están rotas:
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
				En jsdom el análisis se ejecuta en el propio hilo de Node, así que un temporizador ahí no
				puede dispararse hasta que termine. Ejecuta el análisis en un worker thread o en un proceso
				hijo, y termínalo cuando pase el límite. El propio límite de tiempo de un trabajo de CI es
				el último recurso en ambos casos.
			</p>

			<h3>Un presupuesto de tiempo dentro del análisis</h3>
			<p>
				Con <code>engineOptions.timeBudgetMs</code> (core 1.18.0 o posterior), el propio análisis
				se detiene a tiempo en una página pesada. Una vez que ha consumido esa cantidad de
				milisegundos no inicia más reglas. El resultado enumera las que no inició en{" "}
				<code>notRun</code> y dice que está incompleto (<code>engine.incomplete</code>), así que un
				análisis interrumpido nunca se lee como un <code>pass</code>.
			</p>
			<p>
				Una regla que ya ha empezado termina, así que el presupuesto no sustituye al límite de
				arriba para una página que se cuelga.
			</p>
			<ul>
				<li>
					En <code>runa11yCoreInPageAsync</code> cubre también la descarga de las hojas de estilo,
					que puede consumir como máximo la mitad.
				</li>
				<li>Entre frames es el de todo el análisis: cada frame recibe lo que queda.</li>
			</ul>
			<p>
				Consulta{" "}
				<a href="/configuration/engine-options/#a-time-budget-timebudgetms">Un presupuesto de tiempo</a>{" "}
				en Opciones del motor.
			</p>

			<h2 id="internals-hook">Componentes web con internals privados</h2>
			<p>
				Un elemento personalizado puede darse un nombre, fijar sus estados y asignarse un rol a
				través de <code>ElementInternals</code>. Muchos guardan sus internals en un campo privado,
				donde ningún script puede volver a leerlos. El análisis pregunta entonces por ese elemento
				(<code>cantTell</code>) en lugar de juzgarlo, y no ve en absoluto un rol asignado así.
			</p>
			<p>
				<code>internalsHookScript()</code>, de <code>@surea11y/core</code> (no del bundle), devuelve
				un script que registra los internals de cada elemento a medida que la página los adjunta,
				para que el análisis pueda leerlos. Es opcional: core nunca lo instala.
			</p>
			<p>Instálalo antes de los scripts propios de la página, en cada frame que analices:</p>
			<ul>
				<li>con la API de scripts de inicio de tu driver;</li>
				<li>
					en una página que construyas tú, como el primer <code>&lt;script&gt;</code> de{" "}
					<code>&lt;head&gt;</code>;
				</li>
				<li>
					en un archivo de configuración de jsdom, con <code>{"{ early: true }"}</code>. Ese archivo
					se ejecuta cuando el documento ya se ha analizado, pero antes de que se defina ningún
					componente.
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
			<p>El resultado indica si estaba, en <code>engine.environment.internalsHook</code>:</p>
			<dl>
				<dt><code>'early'</code></dt>
				<dd>Se instaló antes de los scripts de la página.</dd>
				<dt><code>'late'</code></dt>
				<dd>Se instaló después, y solo ve lo que la página adjunta a partir de entonces.</dd>
			</dl>
			<p>
				Cualquier script de la página puede leer lo que registra el hook, así que, con el hook
				instalado, los internals privados de un componente no son privados. Instálalo para
				ejecuciones de prueba y de auditoría, no en páginas que sirvas a usuarios.
			</p>
			<p>
				Las demás formas de instalarlo, y lo que una página puede notar, están en{" "}
				<a href={`${core}/docs/INTEGRATION.md#reading-private-elementinternals-the-internals-hook`}>
					la sección sobre el hook de internals de <code>INTEGRATION.md</code>
				</a>
				.
			</p>

			<h2 id="listener-and-live-region-hooks">Manejadores de clic y regiones vivas</h2>
			<p>
				Dos hooks opcionales más (core 1.14 o posterior) se instalan igual que el hook de
				internals, antes de los scripts de la propia página:
			</p>
			<dl>
				<dt><code>listenerHookScript()</code></dt>
				<dd>
					Registra los listeners de clic, teclado, foco, ratón y pegado que una página añade desde
					un script, para que las reglas de teclado los juzguen. Un{" "}
					<code>&lt;div role="button"&gt;</code> con un listener de clic y sin ningún listener de
					teclado allí adonde llega un evento de teclado desde él falla (
					<code>CLICK_HANDLER_NO_KEY_LISTENER</code>).
				</dd>
				<dt><code>liveRegionHookScript()</code></dt>
				<dd>
					Registra lo que reciben las regiones vivas. <code>live-region-announcements</code>{" "}
					pregunta entonces por una región añadida con su texto ya dentro, o mostrada y rellenada a
					la vez. Los lectores de pantalla no suelen anunciarlas.
				</dd>
			</dl>
			<p>
				<code>getAnnouncements()</code> devuelve lo que la página puso a disposición para anunciar:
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
				<code>engine.environment.listenerHook</code> y <code>.liveRegionHook</code> indican si un
				análisis los vio. Solo un hook de listeners instalado antes de los scripts de la página (
				<code>'early'</code>) demuestra que falta un listener. Instalado después, las reglas solo
				preguntan.
			</p>
			<p>
				En el bundle, <code>a11ycore.getAnnouncements()</code> los lee en la página. Como el hook
				de internals, ambos guardan lo que registran donde cualquier script de la página puede
				leerlo: instálalos para ejecuciones de pruebas y auditorías.
			</p>
			<p>
				Un listener añadido mediante el <code>addEventListener</code> de otro frame, llamado sobre
				un elemento de esta página, se ve cuando el hook se ejecuta en ambos frames (core 1.18.0 y
				posteriores). Sin el hook en ese frame no se ve, ya que cada frame tiene su propia copia
				del método.
			</p>

			<h3>En jsdom</h3>
			<p>
				En un archivo de configuración de jsdom, pasa <code>{"{ early: true }"}</code>. Para el
				hook de listeners, ejecuta antes un selector (<code>document.querySelector('*')</code>),
				porque jsdom añade listeners de teclado propios la primera vez que se ejecuta un selector.
			</p>
			<p>
				Una prueba con jsdom puede sustituir <code>showModal()</code> poniendo <code>open</code> y{" "}
				<code>aria-modal="true"</code> en un diálogo. En ese caso instala el hook de regiones vivas
				con <code>{"{ early: true, assumeModal: true }"}</code> y analiza con{" "}
				<code>engineOptions.assumeModal: true</code> (core 1.16.0 y posteriores).
			</p>

			<h3>Con setContent() de Playwright</h3>
			<p>
				<code>setContent()</code> de Playwright no es una navegación. Escribe el marcado en el
				documento actual de la página, que ya se ha cargado, así que un script de inicio no se
				ejecuta mientras se carga ese documento:
			</p>
			<ul>
				<li>
					Un script de inicio añadido al contexto antes de abrir la página se ejecuta en el primer
					documento de la página, en blanco. El hook está ahí cuando <code>setContent()</code>{" "}
					escribe la página, pero se registra como <code>'late'</code>.{" "}
					<code>click-handler-keyboard-operable</code> pregunta entonces donde un hook temprano
					habría hecho fallar el elemento.
				</li>
				<li>
					Uno añadido a una página que ya está abierta espera a su siguiente documento.{" "}
					<code>setContent()</code> no crea ninguno, así que el análisis se ejecuta sin hook.
				</li>
			</ul>
			<p>
				Para una captura temprana, carga la página con una navegación real: <code>page.goto()</code>{" "}
				a un servidor o a una URL <code>file://</code>, o <code>page.route()</code> para responder
				a una URL con el marcado. Lo mismo vale para el hook de internals:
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
				Las secciones del{" "}
				<a href={`${core}/docs/INTEGRATION.md#seeing-listeners-added-from-script-the-listener-hook`}>
					hook de listeners
				</a>{" "}
				y del{" "}
				<a href={`${core}/docs/INTEGRATION.md#seeing-what-live-regions-are-given-the-live-region-hook`}>
					hook de regiones vivas
				</a>{" "}
				de <code>INTEGRATION.md</code>, la guía de integración en GitHub, tienen el resto.
			</p>

			<h2 id="questions-and-steps">Tendencias y pasos para las preguntas</h2>
			<p>
				Una ocurrencia <code>cantTell</code> puede llevar un <code>lean</code> (core 1.14 o
				posterior): hacia dónde apuntan las evidencias de la página (<code>toward: 'fail'</code> o{" "}
				<code>'pass'</code>), por qué y qué podría hacerlo erróneo. El resultado sigue siendo{" "}
				<code>cantTell</code>.
			</p>
			<p>
				Cada pregunta de una regla de core lleva además <code>howToCheck</code>, los pasos que
				sigue una persona para responderla, en el idioma del análisis. Se añaden en Node, no en el
				motor de la página:
			</p>
			<ul>
				<li><code>runDomRulesInPage</code> los añade;</li>
				<li>
					para un resultado que vuelve de una página, <code>addHowToCheck(result)</code> devuelve
					una copia con ellos.
				</li>
			</ul>
			<p>
				<code>leaningFailures(result)</code> enumera los hallazgos con tendencia al fallo, para un
				umbral propio:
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
				Si un hallazgo tiene tendencia, y sus textos, pueden cambiar en una versión menor de core;
				la forma de <code>lean</code> es estable. Consulta{" "}
				<a href="/results-reports/output-schema/#leans">Tendencias</a> en Esquema de salida para
				ambos campos.
			</p>

			<h2 id="procedures-in-a-browser">Procedimientos en un navegador</h2>
			<p>
				Los <a href="/conformance/procedures/">procedimientos de prueba</a>, cómo evalúa una
				persona a mano cada criterio, llegan también al código que se ejecuta en un navegador,
				desde <code>@surea11y/core/procedures</code> (core 1.15 o posterior).
			</p>
			<p>
				Ese punto de entrada no necesita sistema de archivos ni toca ninguna de las reglas. Una
				extensión de navegador o una página propia puede mostrar los procedimientos, o abrir una
				hoja de trabajo, con los diccionarios que importa:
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

			<h2 id="sending-the-engine-once">Enviar el motor una vez por documento</h2>
			<p>
				Un driver propio que envía <code>runa11yCoreInPage</code> con cada análisis envía 5,7
				millones de caracteres cada vez. Desde core 1.19, <code>@surea11y/core/in-page-engine</code>{" "}
				es el mismo motor preparado para enviarse: minificado, solo ASCII, 2,1 millones de
				caracteres, con los mismos resultados.
			</p>
			<ul>
				<li>
					<code>inPageEngine.source()</code> se evalúa como <code>runa11yCoreInPage</code>.
					Guárdalo en la página y analiza solo con argumentos.
				</li>
				<li>
					<code>inPageEngine.id</code> nombra la compilación. Una página con otro id, o un documento
					nuevo tras una navegación, necesita el motor de nuevo.
				</li>
				<li>
					<code>inPageEngine.localeSource(locale)</code> es el diccionario de un idioma, que se pasa
					como quinto argumento.
				</li>
			</ul>
			<p>
				Consulta "Sending the engine once per document" en{" "}
				<a href={`${core}/docs/INTEGRATION.md#sending-the-engine-once-per-document`}>
					<code>INTEGRATION.md</code>
				</a>
				, la guía de integración en GitHub, para un ejemplo completo. Las integraciones lo hacen por
				ti desde la 1.8.0.
			</p>

			<h2 id="only-the-fails">Solo los fallos</h2>
			<p>
				Un umbral que solo lee resultados <code>fail</code> puede dejar fuera las reglas
				documentadas sin resultado de fallo: las reglas manuales y reglas automáticas como{" "}
				<code>contrast-computable</code>. <code>@surea11y/core/rule-outcomes</code> (core 1.19 o
				posterior) las enumera. Pásale las opciones del motor del análisis:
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
				Los fallos son los mismos que en un análisis completo. En cinco páginas de noticias y de
				compras, el análisis tardó entre un 14 y un 29 % menos.
			</p>
			<dl>
				<dt>Qué cambia</dt>
				<dd>
					Los criterios que comprueban esas reglas se leen como no evaluados, y sus hallazgos{" "}
					<code>cantTell</code> desaparecen, tendencias incluidas. No lo uses para un informe, un
					baseline con <code>leanFail</code> o un umbral sobre hallazgos que tienden a fallar.
				</dd>
				<dt>Packs y reglas personalizadas</dt>
				<dd>
					La lista deja fuera las reglas que sustituyen los packs del análisis o sus reglas
					personalizadas, y las que el estándar de un pack puede convertir en un fallo, así que
					esas siguen ejecutándose. Sin las
					opciones del motor, solo es correcta para un análisis sin packs ni reglas personalizadas.
				</dd>
				<dt>Con <code>runOnly</code></dt>
				<dd>
					Un filtro <code>runOnly</code> hace que el análisis ignore <code>engineOptions.rules</code>.
					En ese caso, pasa la lista como <code>runOnly.excludeRuleIds</code>.
				</dd>
				<dt><code>documentedOutcomes(ruleId)</code></dt>
				<dd>
					Da los resultados documentados de cada regla. El módulo solo necesita sus propios datos,
					así que se puede empaquetar para un navegador.
				</dd>
			</dl>
			<p>Las integraciones lo hacen por ti con <code>.failGate()</code>.</p>

			<h2 id="what-a-scan-covers">Saber qué cubre un análisis</h2>
			<p>
				Una herramienta que informa por criterio de WCAG y permite a sus usuarios elegir
				comprobaciones puede indicar para qué objetivo es el análisis.{" "}
				<code>engineOptions.wcagLevel</code>, junto a <code>wcagVersion</code>, deja fuera los
				criterios por encima de ese nivel sin cambiar qué comprobaciones se ejecutan.
			</p>
			<p>
				<code>getRulesForRunOnly(runOnly, engineOptions)</code> enumera los criterios de los que
				informa un análisis con esa selección, antes de ejecutarlo, con la misma lógica del
				análisis:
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
				Un criterio del que solo se ejecutaron algunas comprobaciones vuelve como{" "}
				<code>cantTell</code>, con cada comprobación que no se ejecutó marcada como{" "}
				<code>notSelected: true</code>. Muéstralo como comprobado en parte, nunca como superado.
			</p>
			<p>
				Ningún criterio se informa como superado (core 1.14 o posterior). Un criterio solo pasa
				cuando sus reglas comprueban todo lo que pide, y todavía no hay ninguno que se compruebe
				por completo.
			</p>
			<p>
				Cómo crear una herramienta propia sobre core, como una CLI, una integración de CI, un panel
				o un generador de informes de conformidad, se explica en{" "}
				<a href={`${core}/docs/BUILDING_ON_CORE.md`}><code>BUILDING_ON_CORE.md</code></a>, en
				GitHub:
			</p>
			<ul>
				<li>en qué puedes confiar;</li>
				<li>cómo ejecutar análisis;</li>
				<li>cómo elegir comprobaciones;</li>
				<li>cómo presentar los resultados con honestidad;</li>
				<li>cómo comparar ejecuciones.</li>
			</ul>
		</>
	);
}
