import React from "react";

/** Opens each binding's internals-hook section; the snippet and its binding-specific note follow. */
const webComponents = (
	<>
		<h2>Componentes web</h2>
		<p>
			Algunos componentes guardan su <code>ElementInternals</code> en un campo privado y lo usan
			para darse un nombre, fijar sus estados o asignarse un rol. Ningún script de la página puede
			leerlo después. Por defecto, el análisis pregunta por ese componente (<code>cantTell</code>)
			en lugar de juzgarlo, y un rol asignado solo de esa forma no se comprueba en absoluto.
		</p>
		<p>
			Si construyes o pruebas una biblioteca de componentes, instala el hook de internals opcional
			de la integración antes de que se ejecuten los scripts de la propia página. Esos componentes
			se juzgan entonces como cualquier otro control:
		</p>
	</>
);

const hookCaveat = (repo) => (
	<p>
		El hook está pensado para ejecuciones de pruebas y auditorías: guarda lo que registra donde
		cualquier script de la página puede leerlo, y por eso es opcional. Sin él, el análisis avisa
		una vez cuando ha preguntado por esos componentes. Consulta la{" "}
		<a href={`https://github.com/SureA11y/${repo}#web-components-the-internals-hook`}>sección del README sobre el hook de internals</a>{" "}
		para ver los detalles.
	</p>
);

/** Opens each binding's listener- and live-region-hook section; the snippet and its note follow. */
const moreHooks = (
	<>
		<h2>Manejadores de clic y regiones vivas</h2>
		<p>
			Dos hooks opcionales más permiten que el análisis vea lo que los scripts de la página no
			pueden enumerar después:
		</p>
		<dl>
			<dt>El hook de listeners</dt>
			<dd>
				La mayoría de las páginas añaden sus manejadores de clic desde un script. Sin el hook, el
				análisis no ve que un <code>&lt;div role="button"&gt;</code> con un listener de clic no hace
				nada desde el teclado. Con él, ese botón falla (<code>CLICK_HANDLER_NO_KEY_LISTENER</code>).
			</dd>
			<dt>El hook de regiones vivas</dt>
			<dd>
				Registra lo que reciben las regiones vivas de la página. El análisis pregunta entonces por un
				mensaje de estado añadido con su texto ya dentro, que los lectores de pantalla no suelen
				anunciar. Y <code>announcements()</code> devuelve lo que la página puso a disposición para
				anunciar, para que una prueba compruebe que una acción le dijo algo al usuario.
			</dd>
		</dl>
		<p>Instálalos antes de que se ejecuten los scripts de la propia página, como el hook de internals:</p>
	</>
);

const moreHooksCaveat = (repo) => (
	<>
		<p>
			Como el hook de internals, ambos son para ejecuciones de pruebas y auditorías: cualquier
			script de la página puede leer lo que registran. <code>announcements()</code> es lo que la
			página puso a disposición para anunciar, no lo que dijo un lector de pantalla.
		</p>
		<p>
			Los hooks tienen efecto desde la siguiente navegación, así que uno instalado después de que la página cargara no registra nada hasta que se recarga. Entonces <code>announcements()</code> devuelve <code>null</code>: el hook de regiones vivas no se ejecutó en ese documento. Una lista vacía significa que se ejecutó y no se anunció nada.
		</p>
		<p>
			Sin alguno de los dos hooks, <code>getScanNotes()</code> avisa cuando se juzgaron sin él
			hallazgos que el hook habría decidido. Consulta las secciones del README sobre el{" "}
			<a href={`https://github.com/SureA11y/${repo}#click-handlers-added-from-script-the-listener-hook`}>hook de listeners</a>{" "}
			y el{" "}
			<a href={`https://github.com/SureA11y/${repo}#live-regions-the-live-region-hook-and-announcements`}>hook de regiones vivas</a>{" "}
			para ver los detalles.
		</p>
	</>
);

/**
 * Several profiles and frames (binding 1.6.0), a time budget and a cap (binding 1.7.0), conditions, the severity gate and leaning
 * questions (binding 1.5.0), then a pointer to the
 * builder methods this page leaves to the binding's README. Ends with the
 * "Next steps" heading that the example link and next-steps line sit under.
 */
const alsoAvailable = (repo, { logger = true, conditions = null, cypress = false } = {}) => (
	<>
		<h2>Más opciones</h2>

		<h3>Varios perfiles a la vez</h3>
		<p>
			Con core 1.15 y el binding 1.6.0 o posterior, <code>.options({"{ profile }"})</code> acepta
			también una lista: el perfil de un pack junto al de WCAG o al de otro pack.{" "}
			{cypress ? (
				<code>{".withPacks('@surea11y/pack-wai-aria').options({ profile: ['wcag22-aa', 'wai-aria-1.2'] })"}</code>
			) : (
				<code>{".withPacks(waiAria).options({ profile: ['wcag22-aa', 'wai-aria-1.2'] })"}</code>
			)}{" "}
			juzga la página con WCAG y con WAI-ARIA en un solo análisis.
		</p>
		<ul>
			<li>
				Una regla que ejecutan ambos perfiles es una sola comprobación. Su resultado es el peor, y
				sus <code>verdicts</code> dicen qué hace de ella cada perfil. Consulta{" "}
				<a href="/configuration/engine-options/#several-profiles">Varios perfiles a la vez</a> en
				Opciones del motor.
			</li>
			<li>
				Un perfil que no se ejecutó figura en <code>results.engine.profilesNotRun</code>, y{" "}
				<code>getScanGaps()</code> lo informa como <code>'profile-not-run'</code>.
			</li>
		</ul>

		<h3>Frames, leídos como los lee el navegador</h3>
		<ul>
			<li>
				Un documento en un frame no es una página propia, así que sus reglas de título, idioma,
				viewport y regiones de referencia son <code>notApplicable</code>.
			</li>
			<li>
				Un frame bajo <code>aria-hidden</code> o <code>inert</code> se lee como tal. Uno tras un
				diálogo modal abierto se deja fuera. Uno en un shadow root se lee a través de su host.
			</li>
			{cypress ? (
				<li>
					Cypress muestra la aplicación bajo prueba en un frame de su ejecutor, así que{" "}
					<code>.analyze()</code> le pasa <code>engineOptions.topLevelDocument: true</code>. La
					aplicación se sigue juzgando como la página; los frames que contiene se leen como frames.
				</li>
			) : null}
		</ul>
		<p>
			Donde solo se incumple WAI-ARIA o el modelo de contenido de HTML, las reglas de estructura
			ARIA y HTML preguntan en lugar de fallar. Los hallazgos conservan sus códigos de motivo, así
			que los baselines siguen coincidiendo. Consulta{" "}
			<a href="/help/faq/#results-changed-1-15">"Mis resultados cambiaron al actualizar a core 1.15"</a>{" "}
			en las preguntas frecuentes. Con <code>.screenshots()</code>, un hallazgo de{" "}
			<code>text-spacing-content-loss</code> también se muestra en imagen con el espaciado aplicado.
		</p>

		<h3>Un presupuesto de tiempo y un tope</h3>
		<p>
			Con core 1.18 y el binding 1.7.0 o posterior,{" "}
			<code>{".options({ timeBudgetMs: 20000 })"}</code> hace que el análisis deje de empezar reglas
			una vez que ha gastado ese tiempo. El presupuesto incluye las hojas de estilo{" "}
			{cypress ? "obtenidas antes en la página" : "que obtiene el binding"}, que ocupan como mucho la
			mitad.
		</p>
		<p>
			Un análisis cortado nunca es un análisis limpio. <code>getScanGaps()</code> lo indica como{" "}
			<code>'scan-incomplete'</code>, con las reglas que no se ejecutaron y las hojas de estilo que
			no se leyeron. <code>.analyze()</code> avisa de ello y <code>formatFailures()</code> lo
			enumera.
		</p>
		<p>
			<code>{".options({ output: { maxOccurrencesPerRule: 50 } })"}</code> guarda como mucho esas
			ocurrencias por regla, primero los fallos, sin cambiar resultados ni umbrales. Consulta{" "}
			<a href="/configuration/engine-options/#a-time-budget-timebudgetms">Un presupuesto de tiempo</a>{" "}
			en Opciones del motor.
		</p>

		<h3>Un umbral que solo falla con fallos</h3>
		<p>
			Con core 1.19 y el binding 1.8.0 o posterior, <code>.failGate()</code> deja fuera las reglas
			integradas que core documenta como incapaces de fallar. Los fallos son los mismos y el análisis
			tarda menos. Las reglas nombradas con <code>.withRules()</code> se siguen ejecutando, y se
			conservan las reglas que cambia un pack o una regla personalizada.
		</p>
		{cypress ? (
			<p>
				El plugin calcula la lista en Node, así que registra <code>@surea11y/cypress/plugin</code> en{" "}
				<code>setupNodeEvents</code>. Sin él, el análisis ejecuta todas las reglas.
			</p>
		) : null}
		<p>
			Úsalo solo para un umbral así. Los criterios que comprueban esas reglas se leen como no
			evaluados, y sus hallazgos <code>cantTell</code> desaparecen. Consulta{" "}
			<a href="/getting-started/standalone/#only-the-fails">Solo los fallos</a> en Uso independiente.
		</p>
		{cypress ? null : (
			<>
				<h3>Lo que un análisis deja en la página</h3>
				<p>
					Desde el binding 1.8.0, el motor de core llega a una página una vez por documento, y un
					análisis posterior del mismo documento solo envía sus argumentos. Una navegación empieza
					un documento nuevo, que vuelve a recibir el motor.
				</p>
				<p>
					El motor y las hojas de estilo que obtuvo el binding quedan en dos globales no
					enumerables, <code>__surea11yEngine</code> y <code>__surea11yStyleSheets</code>. El código
					de la página no las ve en <code>Object.keys(window)</code>, pero una prueba que compruebe
					las globales de una página por su nombre sí.
				</p>
			</>
		)}

		<h3>Modo oscuro, anchos de móvil y un umbral de gravedad</h3>
		<p>
			<code>{".conditions([{ colorScheme: 'dark' }, { width: 320 }])"}</code> analiza la página tal
			como está y de nuevo bajo cada condición, y devuelve un único resultado. El resultado de una
			regla es el peor de todos los análisis, y cada hallazgo indica las condiciones en las que se
			vio.
		</p>
		<p>
			Cada condición es un análisis completo, y <code>.frames(true)</code> todavía no se puede
			combinar con ella.{" "}
			{conditions}
		</p>
		<p>
			<code>{"getGatingFailures(results, { failOnSeverity: 'serious' })"}</code> devuelve las
			reglas que fallan con esa gravedad o más. Una prueba puede bloquear primero los problemas
			graves y críticos mientras el resto se sigue informando. <code>formatFailures()</code> admite
			la misma opción.
		</p>
		<p>
			Con core 1.20 y el binding 2.1.0 o posterior, <code>formatFailures()</code> lee cada
			hallazgo según su propia gravedad. Un hallazgo <code>moderate</code> de una regla{" "}
			<code>serious</code> se marca como por debajo de un umbral <code>serious</code>, con una línea
			que dice por qué (<code>Severity moderate: …</code>). El umbral en sí sigue siendo el de la
			regla.
		</p>

		<h3>Preguntas con tendencia, y sus pasos</h3>
		<p>
			Un hallazgo <code>cantTell</code> puede tener una tendencia hacia <code>fail</code> o{" "}
			<code>pass</code>, explicando por qué. También lleva <code>howToCheck</code>, los pasos que
			sigue una persona para responderlo.
		</p>
		<ul>
			<li>
				<code>formatFailures()</code> enumera las preguntas que probablemente fallan justo después de
				los fallos, e imprime los pasos con <code>{"{ howToCheck: true }"}</code>.
			</li>
			<li>
				Para que una prueba falle también con los probables fallos, añade al umbral{" "}
				<code>leaningFailures(results)</code> de core.
			</li>
			{cypress ? (
				<li>
					En Cypress los pasos vienen del plugin: <code>setupNodeEvents</code> tiene que devolver lo
					que devuelve <code>surea11y(on, config)</code>. Sin eso, el resultado no tiene pasos, y no
					falla nada.
				</li>
			) : null}
		</ul>

		<h3>Otros métodos del builder</h3>
		<dl>
			<dt><code>.wcagLevel()</code></dt>
			<dd>Limita los criterios del informe a un nivel de WCAG sin cambiar qué reglas se ejecutan.</dd>
			<dt><code>.includeMode('or')</code></dt>
			<dd>Ejecuta las reglas de una etiqueta más las reglas que nombres.</dd>
			<dt><code>.plannedChecks()</code> y <code>.plannedCriteria()</code></dt>
			<dd>
				Enumeran lo que comprobará un análisis antes de ejecutarlo, para que una selección que no
				ejecuta nada no pase por un análisis limpio.
			</dd>
			{logger ? (
				<>
					<dt><code>.logger()</code></dt>
					<dd>Envía los avisos de carencias del análisis a tu propio log.</dd>
				</>
			) : null}
			<dt><code>.fetchStyleSheets(false)</code></dt>
			<dd>
				Evita que <code>.analyze()</code> descargue las hojas de estilo de otros orígenes que la
				página no puede leer por sí misma, para las reglas que leen el CSS.
			</dd>
			<dt><code>getScanNotes(results)</code></dt>
			<dd>Dice cómo se analizó la página.</dd>
		</dl>
		<p>
			El <a href={`https://github.com/SureA11y/${repo}#readme`}>README de la integración</a> explica
			cada uno.
		</p>

		<h2>Siguientes pasos</h2>
	</>
);

export const bindingUsage = {
	cypress: {
		intro: (
			<>
				<p>
					<a href="https://www.cypress.io/">Cypress</a> es un framework de pruebas end-to-end en
					JavaScript que ejecuta tus pruebas dentro del propio navegador, junto a la aplicación
					sometida a prueba. surea11y se integra mediante la integración (<code>binding</code>){" "}
					<a href="https://github.com/SureA11y/cypress"><code>@surea11y/cypress</code></a>.
				</p>
				<h2>Instalación</h2>
			</>
		),
		install: ["npm install @surea11y/core @surea11y/cypress cypress"],
		installNote: (
			<>
				<p>
					<code>cypress</code> es una entrada de <code>peerDependencies</code>. Necesitas tu propia
					instalación de Cypress para que los tipos y el runtime se resuelvan, igual que con
					cualquier archivo de prueba de Cypress.
				</p>
				<h2>Uso</h2>
			</>
		),
		usage: [
			"// cypress/e2e/my-page.cy.js",
			"const { A11yCoreBuilder } = require('@surea11y/cypress');",
			"",
			"it('has no accessibility violations', () => {",
			"  cy.visit('https://example.com/');",
			"",
			"  new A11yCoreBuilder()",
			"    .include('#main')            // optional -- call multiple times for multi-region scans",
			"    .exclude('.cookie-banner')    // optional",
			"    .withWcag('2.2', 'AA')         // the rules for WCAG 2.2's A and AA criteria",
			"    .disableRules(['meta-refresh-no-exceptions'])",
			"    .analyze()",
			"    .then((results) => {",
			"      const fails = results.checksResults.filter((r) => r.outcome === 'fail');",
			"      expect(fails).to.have.length(0);",
			"    });",
			"});",
		],
		note: (
			<p>
				A diferencia de las integraciones basadas en driver, el builder no recibe un argumento{" "}
				<code>{"{ page }"}</code>, <code>{"{ browser }"}</code> ni <code>{"{ driver }"}</code>: en
				Cypress no existe ese tipo de referencia. <code>cy</code> está disponible de forma ambiental
				en cada archivo de prueba y <em>es</em> el driver.{" "}
				<strong><code>analyze()</code> devuelve un objeto encadenable de Cypress, no una Promise. No
				le hagas <code>await</code></strong>; llama a <code>.then()</code> como se muestra.
			</p>
		),
		packs: (
			<>
				<p>
					Un <a href="/configuration/packs/">pack</a> se prepara en Node, y una prueba de Cypress se
					ejecuta en el navegador. Así que en Cypress <code>.withPacks()</code> recibe el nombre del
					módulo de cada pack: un nombre de paquete, o una ruta desde la raíz del proyecto.
				</p>
				<p>
					El plugin del binding, <code>@surea11y/cypress/plugin</code>, prepara el pack en Node.
					Regístralo devolviendo <code>surea11y(on, config)</code> desde{" "}
					<code>setupNodeEvents</code>. <code>{".options({ profile })"}</code> elige el perfil del
					pack. Un pack que no se ejecuta se informa como una carencia del análisis de tipo{" "}
					<code>'pack-skipped'</code>.
				</p>
			</>
		),
		internals: {
			intro: webComponents,
			code: [
				"// cypress/support/e2e.js",
				"import { installInternalsHook } from '@surea11y/cypress';",
				"",
				"installInternalsHook();",
			],
			note: (
				<p>
					Llamado una vez en el archivo de soporte, se ejecuta en cada visita, a través del evento{" "}
					<code>window:before:load</code> de Cypress. Para una sola visita, pásalo a{" "}
					<code>cy.visit()</code> como <code>{"{ onBeforeLoad: installInternalsHook }"}</code>. Se
					ejecuta con el <code>eval</code> de la ventana de la aplicación, lo que funciona porque Cypress
					elimina por defecto la Content Security Policy de la aplicación. Los frames dentro de la
					aplicación no lo reciben.
				</p>
			),
			caveat: hookCaveat("cypress"),
		},
		hooks: {
			intro: moreHooks,
			code: [
				"// cypress/support/e2e.js",
				"import { installListenerHook, installLiveRegionHook } from '@surea11y/cypress';",
				"",
				"installListenerHook();",
				"installLiveRegionHook();",
				"",
				"// in a spec",
				"cy.get('#save').click();",
				"A11yCoreBuilder.announcements().then((said) => {",
				"  expect(said.map((a) => a.text)).to.include('Saved');",
				"});",
			],
			note: (
				<p>
					Como con el hook de internals, el archivo de soporte cubre todas las visitas, y solo los
					recibe la ventana de la propia aplicación, no los frames que contiene.{" "}
					<code>announcements()</code> lee la ventana de la aplicación y devuelve un chainable, como{" "}
					<code>.analyze()</code>.
				</p>
			),
			caveat: moreHooksCaveat("cypress"),
		},
		more: alsoAvailable("cypress", {
			logger: false,
			cypress: true,
			conditions: (
				<>
					Un ancho pasa por <code>cy.viewport()</code>. Un esquema de color necesita un navegador de
					la familia Chromium (Chrome, Edge, Electron); en Firefox, <code>.analyze()</code> falla antes
					de analizar nada.
				</>
			),
		}),
		exampleHref: "https://github.com/SureA11y/cypress/blob/main/examples/basic-scan.cy.js",
	},

	playwright: {
		intro: (
			<>
				<p>
					<a href="https://playwright.dev/">Playwright</a> es un framework de pruebas end-to-end
					multinavegador de Microsoft, que controla motores reales de Chromium, Firefox y WebKit desde
					Node.js. surea11y se integra mediante la integración (<code>binding</code>){" "}
					<a href="https://github.com/SureA11y/playwright"><code>@surea11y/playwright</code></a>.
				</p>
				<h2>Instalación</h2>
			</>
		),
		install: [
			"npm install @surea11y/core @surea11y/playwright playwright",
			"npx playwright install chromium",
		],
		installNote: (
			<>
				<p>
					El segundo comando es importante: cada prueba lanza un navegador real, y{" "}
					<code>npm install</code> por sí solo no lo descarga.
				</p>
				<h2>Uso</h2>
			</>
		),
		usage: [
			"const { chromium } = require('playwright');",
			"const { A11yCoreBuilder } = require('@surea11y/playwright');",
			"",
			"const browser = await chromium.launch();",
			"const page = await browser.newPage();",
			"await page.goto('https://example.com/');",
			"",
			"const results = await new A11yCoreBuilder({ page })",
			"  .include('#main')            // optional -- call multiple times for multi-region scans",
			"  .exclude('.cookie-banner')    // optional",
			"  .withWcag('2.2', 'AA')         // the rules for WCAG 2.2's A and AA criteria",
			"  .disableRules(['meta-refresh-no-exceptions'])",
			"  .analyze();",
			"",
			"console.log(results.checksResults.filter(r => r.outcome === 'fail'));",
			"await browser.close();",
		],
		note: (
			<p>
				Funciona con los tres motores de Playwright, no solo Chromium: verificado con ejecuciones
				reales en Firefox y WebKit.
			</p>
		),
		internals: {
			intro: webComponents,
			code: [
				"const context = await browser.newContext();",
				"await A11yCoreBuilder.installInternalsHook(context); // before any page navigates",
				"const page = await context.newPage();",
				"await page.goto('https://example.com/');",
			],
			note: (
				<p>
					Llámalo antes de <code>page.goto()</code>, sobre la página o sobre su contexto de
					navegador. Se ejecuta mediante <code>addInitScript()</code>, así que una sola llamada cubre cada
					frame y cada navegación de la página, o de cada página que abra el contexto, en Chromium,
					Firefox y WebKit. Con <code>@playwright/test</code>, llámalo en un <code>beforeEach</code>{" "}
					sobre el fixture <code>context</code>.
				</p>
			),
			caveat: hookCaveat("playwright"),
		},
		hooks: {
			intro: moreHooks,
			code: [
				"const context = await browser.newContext();",
				"await A11yCoreBuilder.installListenerHook(context); // before any page navigates",
				"await A11yCoreBuilder.installLiveRegionHook(context);",
				"const page = await context.newPage();",
				"await page.goto('https://example.com/settings');",
				"await page.getByRole('button', { name: 'Save' }).click();",
				"",
				"const said = await A11yCoreBuilder.announcements(page);",
				"// [{ text: 'Saved', politeness: 'polite', ..., selector: '#status' }]",
			],
			note: (
				<>
					<p>
						Ambos se instalan como el hook de internals, en la página o en su contexto de navegador, antes
						de que navegue. Con <code>@playwright/test</code>, instálalos en un <code>beforeEach</code>{" "}
						sobre el fixture <code>context</code>.
					</p>
					<p>
						Para analizar un navegador al que te conectas con <code>chromium.connectOverCDP()</code>, instala los hooks en un contexto nuevo y abre la página en él. Una pestaña que ya ha cargado no los recibe hasta que vuelve a navegar.
					</p>
				</>
			),
			caveat: moreHooksCaveat("playwright"),
		},
		more: alsoAvailable("playwright", {
			conditions: (
				<>
					Funciona en Chromium, Firefox y WebKit.
				</>
			),
		}),
		exampleHref: "https://github.com/SureA11y/playwright/blob/main/examples/basic-scan.js",
	},

	puppeteer: {
		intro: (
			<>
				<p>
					<a href="https://pptr.dev/">Puppeteer</a> es una librería de Node.js para controlar
					Chrome o Chromium en modo headless o completo mediante el protocolo DevTools. Se utiliza
					para automatizar navegadores y ejecutar scripts. A menudo se emplea en pruebas, aunque no
					es en sí mismo un framework de pruebas. surea11y se integra mediante la integración
					(<code>binding</code>){" "}
					<a href="https://github.com/SureA11y/puppeteer"><code>@surea11y/puppeteer</code></a>.
				</p>
				<h2>Instalación</h2>
			</>
		),
		install: ["npm install @surea11y/core @surea11y/puppeteer puppeteer"],
		installNote: (
			<>
				<p>
					Puppeteer descarga su propio Chrome incluido como parte de <code>npm install</code>. A
					diferencia de Playwright, no hay un paso separado de instalación del navegador.
				</p>
				<h2>Uso</h2>
			</>
		),
		usage: [
			"const puppeteer = require('puppeteer');",
			"const { A11yCoreBuilder } = require('@surea11y/puppeteer');",
			"",
			"const browser = await puppeteer.launch();",
			"const page = await browser.newPage();",
			"await page.goto('https://example.com/');",
			"",
			"const results = await new A11yCoreBuilder({ page })",
			"  .include('#main')            // optional -- call multiple times for multi-region scans",
			"  .exclude('.cookie-banner')    // optional",
			"  .withWcag('2.2', 'AA')         // the rules for WCAG 2.2's A and AA criteria",
			"  .disableRules(['meta-refresh-no-exceptions'])",
			"  .analyze();",
			"",
			"console.log(results.checksResults.filter(r => r.outcome === 'fail'));",
			"await browser.close();",
		],
		note: null,
		internals: {
			intro: webComponents,
			code: [
				"const page = await browser.newPage();",
				"await A11yCoreBuilder.installInternalsHook(page); // before goto",
				"await page.goto('https://example.com/');",
			],
			note: (
				<p>
					Llámalo antes de <code>page.goto()</code>. Se ejecuta mediante{" "}
					<code>page.evaluateOnNewDocument()</code>, así que una sola llamada cubre los frames y las
					navegaciones de la página durante toda su vida, en Chrome y Firefox. Una pestaña nueva que abra
					la propia página no lo recibe.
				</p>
			),
			caveat: hookCaveat("puppeteer"),
		},
		hooks: {
			intro: moreHooks,
			code: [
				"const page = await browser.newPage();",
				"await A11yCoreBuilder.installListenerHook(page); // before goto",
				"await A11yCoreBuilder.installLiveRegionHook(page);",
				"await page.goto('https://example.com/settings');",
				"await page.click('#save');",
				"",
				"const said = await A11yCoreBuilder.announcements(page);",
				"// [{ text: 'Saved', politeness: 'polite', ..., selector: '#status' }]",
			],
			note: (
				<>
					<p>
						Ambos se instalan como el hook de internals, mediante{" "}
						<code>page.evaluateOnNewDocument()</code>, antes de <code>page.goto()</code>.
					</p>
					<p>
						Para analizar un navegador al que te conectas con <code>puppeteer.connect()</code>, abre una página nueva, instala los hooks en ella y navega allí. Una pestaña que ya ha cargado no los recibe hasta que vuelve a navegar.
					</p>
				</>
			),
			caveat: moreHooksCaveat("puppeteer"),
		},
		more: alsoAvailable("puppeteer", {
			conditions: (
				<>
					En Firefox los anchos funcionan, pero un esquema de color necesita el protocolo DevTools,
					que Puppeteer solo tiene en Chrome. Así que allí <code>.analyze()</code> se rechaza antes de
					analizar nada.
				</>
			),
		}),
		exampleHref: "https://github.com/SureA11y/puppeteer/blob/main/examples/basic-scan.js",
	},

	selenium: {
		intro: (
			<>
				<p>
					<a href="https://www.selenium.dev/"><span lang="en">Selenium WebDriver</span></a> es el
					estándar histórico para controlar navegadores reales desde cualquier lenguaje. Es la
					herramienta de automatización multinavegador más consolidada, usada habitualmente para
					pruebas end-to-end. surea11y se integra mediante la integración (<code>binding</code>){" "}
					<a href="https://github.com/SureA11y/selenium"><code>@surea11y/selenium</code></a>.
				</p>
				<h2>Instalación</h2>
			</>
		),
		install: ["npm install @surea11y/core @surea11y/selenium selenium-webdriver"],
		installNote: (
			<>
				<p>
					<code>selenium-webdriver</code> incluye Selenium Manager. Descarga y gestiona la versión
					correspondiente de <code>chromedriver</code> la primera vez que construyes un driver: no
					hace falta un servidor Selenium aparte ni instalar el driver manualmente. Chrome sí debe
					estar ya instalado en la máquina.
				</p>
				<h2>Uso</h2>
			</>
		),
		usage: [
			"const { Builder, Browser } = require('selenium-webdriver');",
			"const chrome = require('selenium-webdriver/chrome');",
			"const { A11yCoreBuilder } = require('@surea11y/selenium');",
			"",
			"const options = new chrome.Options().addArguments('--headless=new');",
			"const driver = await new Builder().forBrowser(Browser.CHROME).setChromeOptions(options).build();",
			"await driver.get('https://example.com/');",
			"",
			"const results = await new A11yCoreBuilder({ driver })",
			"  .include('#main')            // optional -- call multiple times for multi-region scans",
			"  .exclude('.cookie-banner')    // optional",
			"  .withWcag('2.2', 'AA')         // the rules for WCAG 2.2's A and AA criteria",
			"  .disableRules(['meta-refresh-no-exceptions'])",
			"  .analyze();",
			"",
			"console.log(results.checksResults.filter(r => r.outcome === 'fail'));",
			"await driver.quit();",
		],
		note: (
			<p>
				El builder recibe <code>{"{ driver }"}</code> (un <code>WebDriver</code> de Selenium),
				mientras que Puppeteer y Playwright reciben <code>{"{ page }"}</code>. Esa es la única
				diferencia de construcción; todo lo demás es idéntico.
			</p>
		),
		internals: {
			intro: webComponents,
			code: [
				"const options = new chrome.Options().enableBidi(); // the webSocketUrl: true capability",
				"const driver = await new Builder().forBrowser(Browser.CHROME).setChromeOptions(options).build();",
				"",
				"await A11yCoreBuilder.installInternalsHook(driver); // 'bidi' (or 'cdp' without BiDi on Chrome)",
				"await driver.get('https://example.com/');",
			],
			note: (
				<>
					<p>
						Llámalo antes de <code>driver.get()</code>. El WebDriver clásico no puede ejecutar un
						script antes de los de la página, así que el hook usa:
					</p>
					<ul>
						<li>
							WebDriver BiDi cuando la sesión lo tiene: Chrome, Edge y Firefox, con BiDi activado al
							construir el driver, como arriba.
						</li>
						<li>Si no, el protocolo DevTools en Chrome y Edge.</li>
					</ul>
					<p>
						Se resuelve con <code>'bidi'</code> o <code>'cdp'</code>. En una sesión clásica en
						Safari, o en Firefox sin BiDi, la llamada se rechaza.
					</p>
				</>
			),
			caveat: hookCaveat("selenium"),
		},
		hooks: {
			intro: moreHooks,
			code: [
				"await A11yCoreBuilder.installListenerHook(driver); // before driver.get()",
				"await A11yCoreBuilder.installLiveRegionHook(driver);",
				"await driver.get('https://example.com/settings');",
				"await driver.findElement(By.css('#save')).click();",
				"",
				"const said = await A11yCoreBuilder.announcements(driver);",
				"// [{ text: 'Saved', politeness: 'polite', ..., selector: '#status' }]",
			],
			note: (
				<p>
					Ambos se instalan como el hook de internals, antes de <code>driver.get()</code>: mediante
					WebDriver BiDi cuando la sesión lo tiene y, si no, mediante el protocolo DevTools en Chrome y
					Edge. Cada uno se resuelve en <code>'bidi'</code> o <code>'cdp'</code>. <code>By</code> viene
					de <code>selenium-webdriver</code>.
				</p>
			),
			caveat: moreHooksCaveat("selenium"),
		},
		more: alsoAvailable("selenium", {
			conditions: (
				<>
					En Chrome y Edge, ambos pasan por el protocolo DevTools. En otros navegadores, un ancho
					redimensiona la ventana, y un esquema de color hace que <code>.analyze()</code> se rechace
					antes de analizar nada.
				</>
			),
		}),
		exampleHref: "https://github.com/SureA11y/selenium/blob/main/examples/basic-scan.js",
	},

	webdriverio: {
		intro: (
			<>
				<p>
					<a href="https://webdriver.io/">WebdriverIO</a> es un framework de automatización de pruebas
					de Node.js construido sobre el protocolo WebDriver, que soporta tanto pruebas end-to-end
					como pruebas de componentes. surea11y se integra mediante la integración (<code>binding</code>){" "}
					<a href="https://github.com/SureA11y/webdriverio"><code>@surea11y/webdriverio</code></a>.
				</p>
				<h2>Instalación</h2>
			</>
		),
		install: ["npm install @surea11y/core @surea11y/webdriverio webdriverio"],
		installNote: (
			<>
				<p>
					WebdriverIO v9 gestiona por sí mismo un <code>chromedriver</code> local la primera vez que
					lanza Chrome. Una instalación limpia basta para lanzar un Chrome headless real.
				</p>
				<h2>Uso</h2>
			</>
		),
		usage: [
			"const { remote } = require('webdriverio');",
			"const { A11yCoreBuilder } = require('@surea11y/webdriverio');",
			"",
			"const browser = await remote({",
			"  capabilities: {",
			"    browserName: 'chrome',",
			"    'wdio:enforceWebDriverClassic': true,               // recommended -- see below",
			"    'goog:chromeOptions': { args: ['--headless=new'] }",
			"  }",
			"});",
			"await browser.url('https://example.com/');",
			"",
			"const results = await new A11yCoreBuilder({ browser })",
			"  .include('#main')            // optional -- call multiple times for multi-region scans",
			"  .exclude('.cookie-banner')    // optional",
			"  .withWcag('2.2', 'AA')         // the rules for WCAG 2.2's A and AA criteria",
			"  .disableRules(['meta-refresh-no-exceptions'])",
			"  .analyze();",
			"",
			"console.log(results.checksResults.filter(r => r.outcome === 'fail'));",
			"await browser.deleteSession();",
		],
		note: (
			<>
				<h3>Fuerza el WebDriver clásico, no BiDi</h3>
				<p>
					WebdriverIO v9 usa el protocolo BiDi por defecto. Un análisis emite muchas llamadas a{" "}
					<code>browser.execute()</code> en una sesión de larga duración, y con BiDi eso se degradó
					gravemente durante las pruebas: la latencia por análisis pasó de ~2s a varios minutos.
					Forzando el WebDriver clásico con <code>'wdio:enforceWebDriverClassic': true</code>, como
					se muestra arriba, se obtuvo un ~150ms estable por análisis.
				</p>
			</>
		),
		internals: {
			intro: webComponents,
			code: [
				"await A11yCoreBuilder.installInternalsHook(browser); // 'bidi' or 'cdp'",
				"await browser.url('https://example.com/');",
			],
			note: (
				<>
					<p>
						Llámalo antes de <code>browser.url()</code>; en el testrunner de WDIO, en un hook{" "}
						<code>before</code>. Usa <code>browser.addInitScript()</code> en una sesión BiDi. Si no,
						usa el protocolo DevTools a través de chromedriver en Chrome y Edge, lo que cubre la
						sesión clásica recomendada arriba.
					</p>
					<p>En una sesión clásica en Firefox o Safari, la llamada se rechaza.</p>
				</>
			),
			caveat: hookCaveat("webdriverio"),
		},
		hooks: {
			intro: moreHooks,
			code: [
				"await A11yCoreBuilder.installListenerHook(browser); // before browser.url()",
				"await A11yCoreBuilder.installLiveRegionHook(browser);",
				"await browser.url('https://example.com/settings');",
				"await $('#save').click();",
				"",
				"const said = await A11yCoreBuilder.announcements(browser);",
				"// [{ text: 'Saved', politeness: 'polite', ..., selector: '#status' }]",
			],
			note: (
				<p>
					Ambos se instalan como el hook de internals, en las mismas sesiones, antes de{" "}
					<code>browser.url()</code> (en el testrunner de WDIO, en un hook <code>before</code>). Se
					resuelven en <code>'bidi'</code> o <code>'cdp'</code>.
				</p>
			),
			caveat: moreHooksCaveat("webdriverio"),
		},
		more: alsoAvailable("webdriverio", {
			conditions: (
				<>
					En Chrome y Edge, ambos pasan por el protocolo DevTools, en sesiones clásicas y BiDi. En
					otros navegadores, un ancho redimensiona la ventana, y un esquema de color hace que{" "}
					<code>.analyze()</code> se rechace antes de analizar nada.
				</>
			),
		}),
		exampleHref: "https://github.com/SureA11y/webdriverio/blob/main/examples/basic-scan.js",
	},
};
