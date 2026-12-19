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
				<code>Element</code>, <code>Document</code> o un resultado de análisis
			</>
		),
		meaning: (
			<>
				Qué comprobar. Un <code>Element</code>/<code>Document</code> del DOM se analiza
				automáticamente; un objeto con la forma <code>{"{ checksResults: [...] }"}</code> se
				verifica directamente, sin realizar ningún análisis. Cualquier otra cosa lanza un{" "}
				<code>TypeError</code>.
			</>
		),
	},
	{
		id: "engineOptions",
		param: <code>engineOptions</code>,
		type: "objeto (opcional)",
		meaning: (
			<>
				Se pasa directamente al análisis de <code>@surea11y/core</code>: el mismo objeto de
				opciones usado en el resto del ecosistema (consulta <a href="/configuration/engine-options/">Opciones del motor</a>). Se ignora
				cuando <code>received</code> ya es un resultado de análisis.
			</>
		),
	},
	{
		id: "runOnly",
		param: <code>runOnly</code>,
		type: "objeto, cadena o string[] (opcional)",
		meaning: (
			<>
				Se pasa tal cual como el <code>runOnly</code> del análisis: un objetivo de WCAG (
				<code>{"{ wcag: { version: '2.2', level: 'AA' } }"}</code>), <code>bestPractices</code>,
				IDs de regla o etiquetas. Consulta{" "}
				<a href="#choosing-a-wcag-target">Elegir un objetivo de WCAG</a>. Se ignora cuando{" "}
				<code>received</code> ya es un resultado de análisis.
			</>
		),
	},
	{
		id: "options",
		param: <code>options</code>,
		type: "objeto (opcional)",
		meaning: (
			<>
				<code>{"{ failOnSeverity, leanFail, wcagOnly, howToCheck, failGate }"}</code>: consulta{" "}
				<a href="#failing-only-on-serious-problems">Fallar solo con problemas graves</a> y{" "}
				<a href="#questions-that-likely-fail">Preguntas que probablemente fallan</a>. Cada una
				sustituye al valor por defecto que fija <code>configureA11yMatchers()</code>.
			</>
		),
	},
];

export function TestMatchersUsageContent() {
	return (
		<>
			<p>
				Para pruebas unitarias y de componentes. Verifica la accesibilidad directamente dentro de
				una suite de Jest o Vitest, contra el DOM que la prueba ya tiene, en lugar de manejar un
				navegador real o headless. Si en cambio estás probando páginas completamente renderizadas,
				consulta{" "}
				<a href="/getting-started/">las integraciones (<code>binding</code>) basadas en navegador</a>.
			</p>
			<p>
				<a href="https://github.com/SureA11y/test-matchers"><code>@surea11y/test-matchers</code></a>{" "}
				te da dos matchers:
			</p>
			<ul>
				<li><code>toHaveNoA11yViolations()</code>;</li>
				<li><code>toHaveAnnounced()</code>, para las regiones vivas.</li>
			</ul>
			<p>
				Ambos se conectan al <code>expect.extend()</code> de cualquiera de los dos frameworks sin
				modificaciones, sin código propio específico de ningún framework. Analizan cualquier entorno
				basado en jsdom bajo el que ya se ejecute tu prueba. El paquete no depende de{" "}
				<code>jsdom</code> en sí ni lo configura por ti.
			</p>
			<p>
				El motor de surea11y es síncrono, así que este matcher también lo es. No hay ningún{" "}
				<code>await</code> que olvidar, y por tanto ninguna prueba que se dé por superada en
				silencio con una promesa sin esperar.
			</p>
			<CodeBlock lines={[{ text: "npm install --save-dev @surea11y/core @surea11y/test-matchers", command: true }]} />
			<p>
				<code>@surea11y/core</code> es el motor que ejecuta el matcher; instálalo con el matcher,
				como arriba. Para comprobar HTML compilado desde la terminal o un paso de CI, fuera de un
				ejecutor de pruebas, consulta <a href="/getting-started/cli/">CLI</a>.
			</p>

			<h2>Configuración</h2>
			<p>
				Tu entorno de pruebas ya debe estar basado en jsdom: este matcher analiza cualquier{" "}
				<code>document</code>/<code>window</code> que proporcione. Registra el matcher una vez, en
				el archivo de configuración que tu ejecutor de pruebas ya cargue:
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
				El <code>.d.ts</code> incluido amplía tanto la interfaz global <code>jest.Matchers</code>{" "}
				de Jest como las interfaces <code>@vitest/expect</code> de Vitest. No necesita ningún import
				de <code>@types/jest</code> o <code>vitest</code> para distribuirlo. Sea cual sea el
				framework realmente instalado, solo se activa la ampliación correspondiente.
			</p>

			<h2>Uso</h2>
			<p>Funciona contra un nodo DOM simple:</p>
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
				...o cualquier <code>container</code> de testing-library: el de{" "}
				<span lang="en">React Testing Library</span>, el <code>wrapper.element</code> de{" "}
				<span lang="en">Vue Test Utils</span>, el de <span lang="en">Angular Testing Library</span>,
				el de <span lang="en">Svelte Testing Library</span>. Todos exponen un elemento DOM
				renderizado de la misma manera:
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
				Esto también es agnóstico respecto al ejecutor de pruebas. Los fragmentos anteriores son
				idénticos tanto si se ejecutan bajo Jest como bajo Vitest, una vez registrado el matcher.
			</p>

			<h3>Verificar con <code>.not</code></h3>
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

			<h3>Reutilizar un análisis en varias aserciones</h3>
			<p>
				Si ya estás calculando tú mismo un resultado de análisis de surea11y, para verificar reglas
				específicas en varios bloques <code>it()</code> sin volver a analizar cada vez, pasa el
				objeto de resultado directamente en lugar de un nodo DOM:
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

			<h2>Filtrar y configurar análisis</h2>
			<p>
				El segundo argumento acepta cualquier cosa que acepte <code>@surea11y/core</code>. Consulta{" "}
				<a href="/configuration/engine-options/">Opciones del motor</a> para ver la superficie
				completa. Algunos casos comunes:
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
				<code>{"{ output: { maxOccurrencesPerRule } }"}</code> guarda como mucho esas ocurrencias por
				regla en el resultado, sin cambiar lo que falla.
			</p>

			<h3 id="choosing-a-wcag-target">Elegir un objetivo de WCAG (<code>runOnly</code>)</h3>
			<p>
				El tercer argumento es el <code>runOnly</code> del análisis, que se pasa al motor tal cual.
			</p>
			<dl>
				<dt><code>runOnly.wcag</code></dt>
				<dd>
					Selecciona por objetivo de conformidad.{" "}
					<code>{"{ wcag: { version: '2.2', level: 'AA' } }"}</code> ejecuta las reglas de los
					criterios de nivel A y AA de WCAG 2.2, según el nivel que tiene cada criterio en esa
					versión.
				</dd>
				<dt><code>bestPractices: true</code></dt>
				<dd>
					Añade las reglas que no nombran ningún criterio de WCAG, como <code>region</code> y{" "}
					<code>heading-order</code>. Por sí solo, ejecuta solo esas. Junto a{" "}
					<code>engineOptions.profile</code>, las añade a las reglas del perfil.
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
				<code>runOnly</code> también acepta IDs de regla y etiquetas (<code>includeRuleIds</code>,{" "}
				<code>tags</code>, <code>excludeRuleIds</code>, ...). Se añaden a las reglas de un objetivo;
				las exclusiones se aplican después. Los IDs de regla se leen sin distinguir mayúsculas de
				minúsculas (<code>'IMG-ALT-PRESENT'</code>).
			</p>
			<p>
				Un <code>runOnly</code> que selecciona algo sustituye por completo la selección de{" "}
				<code>engineOptions.rules</code>/<code>.tags</code>: indica una selección de una forma o de
				la otra, no de ambas. Pasa <code>{"{}"}</code> o <code>null</code> como{" "}
				<code>engineOptions</code> cuando solo necesites <code>runOnly</code>.
			</p>
			<p>
				Un objetivo implica su nivel. Una prueba que nombra reglas o etiquetas puede fijar uno con{" "}
				<code>engineOptions.wcagLevel</code> (<code>@surea11y/core</code> 1.12.0 y posteriores).
				Fija el nivel de los criterios de los que informa el análisis, sin cambiar qué reglas se
				ejecutan.
			</p>
			<p>
				<code>contrast-computable</code> comprueba el 1.4.3 (AA) y el 1.4.6 (AAA), así que el
				análisis de abajo solo informa del 1.4.3. La aserción depende de los resultados{" "}
				<code>fail</code>, así que esto cambia los criterios del resultado, no lo que hace fallar la
				prueba.
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"expect(container).toHaveNoA11yViolations({ wcagLevel: 'AA' }, { includeRuleIds: ['contrast-computable'] });",
				]}
			/>

			<h2 id="packs">Analizar con packs</h2>
			<p>
				Un <a href="/configuration/packs/">pack</a> trae reglas, un estándar o una lista de
				comprobación, junto con sus perfiles y mensajes, desde un paquete independiente. El matcher
				analiza en Node, así que un pack se pasa como el propio objeto, en{" "}
				<code>engineOptions.packs</code>. Su perfil se elige con <code>engineOptions.profile</code>:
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
				Las reglas propias de un pack aparecen en el resultado igual que las de core, con IDs que
				empiezan por su espacio de nombres (<code>acme-no-autoplay</code>).
			</p>
			<p>
				Mantén los objetos de pack en un solo lugar, como un archivo de configuración o un módulo.
				Core prepara un motor para cada conjunto de objetos de pack y lo conserva para el siguiente
				análisis con los mismos.
			</p>
			<p>
				Un pack que core no puede ejecutar figura en el <code>skippedPacks</code> del resultado, y
				la aserción falla por ello en lugar de pasar sin que se hayan ejecutado las reglas del pack.
				Core no puede ejecutar un pack cuando:
			</p>
			<ul>
				<li>su rango <code>core</code> deja fuera el core instalado;</li>
				<li>no es válido;</li>
				<li>su espacio de nombres choca con el de otro pack.</li>
			</ul>
			<p id="several-profiles">
				Con <code>@surea11y/core</code> 1.15 y test-matchers 1.5.0, <code>profile</code> acepta
				también una lista, para juzgar el componente con{" "}
				<a href="/configuration/engine-options/#several-profiles">varios perfiles a la vez</a>, como
				el de un pack junto al de WCAG. Cada perfil lo juzga como lo haría por sí solo.
			</p>
			<p>La aserción falla con:</p>
			<ul>
				<li>un fallo en cualquiera de los perfiles;</li>
				<li>
					un perfil de la lista que no se ejecutó, ya que el análisis juzgó menos de lo que se le
					pidió;
				</li>
				<li>un perfil único que el análisis no aplicó, que analiza con las reglas predeterminadas de core.</li>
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
				label="Parámetros del matcher"
				rowKey="id"
				columns={[
					{ key: "param", label: "Parámetro", width: "18%" },
					{ key: "type", label: "Tipo", width: "26%" },
					{ key: "meaning", label: "Significado", wrap: true },
				]}
				rows={apiRows}
			/>
			<p>
				El segundo argumento puede ser, en cambio, un único objeto con todos ellos,{" "}
				<code>{"{ engineOptions, runOnly, failOnSeverity, leanFail, wcagOnly, howToCheck, failGate }"}</code>:{" "}
				<code>{"toHaveNoA11yViolations({ leanFail: true })"}</code>. Se lee así cuando tiene alguna
				de esas claves, ninguna de las cuales es una opción del motor. Un objeto que las mezcla con
				opciones del motor lanza un <code>TypeError</code>.
			</p>
			<p>
				El matcher devuelve la forma <code>{"{ pass, message }"}</code> que el{" "}
				<code>expect.extend()</code> de ambos frameworks espera. Nunca lo llamas directamente: se
				conecta una vez mediante <code>expect.extend()</code>, como se muestra en Configuración más
				arriba.
			</p>
			<p>El paquete también exporta:</p>
			<ul>
				<li>
					<code>configureA11yMatchers(options)</code>, para valores por defecto en toda la suite;
				</li>
				<li>
					<code>installInternalsHook(win?)</code>, para{" "}
					<a href="#web-components">Componentes web</a>;
				</li>
				<li>
					<code>installListenerHook(win?)</code>, <code>installLiveRegionHook(win?, options?)</code>{" "}
					y el matcher <code>toHaveAnnounced()</code>, para{" "}
					<a href="#listener-and-live-region-hooks">Manejadores de clic y regiones vivas</a>.
				</li>
			</ul>

			<h2>Qué comprueba y qué no</h2>

			<h3>Solo los fallos condicionan la aserción</h3>
			<p>
				Coincide con la convención del resto de integraciones de surea11y: los resultados{" "}
				<code>cantTell</code> son informativos, no fallos. Cada hallazgo se lee por su propio
				resultado, no por el de su regla. Una regla que falla en un elemento puede preguntar por
				otro, y esa pregunta no cuenta como fallo.
			</p>
			<p>
				Un enlace vago como <code>&lt;a href="/pricing"&gt;Click here&lt;/a&gt;</code> es{" "}
				<code>cantTell</code>, no <code>fail</code>. No rompe por sí solo una prueba que pasa, salvo
				que lo pidas con <code>leanFail</code> (consulta{" "}
				<a href="#questions-that-likely-fail">Preguntas que probablemente fallan</a>). Cuando una
				aserción <em>sí</em> falla por otros motivos, las preguntas se enumeran después de los
				fallos, para que sigan siendo visibles.
			</p>
			<p>
				Consulta <a href="/help/known-limitations/">Limitaciones conocidas</a> para saber qué no
				automatiza en absoluto este motor.
			</p>

			<h3>Un análisis que no pudo comprobar lo que se le pidió falla</h3>
			<p>En lugar de pasar sin haber comprobado nada, la aserción falla con:</p>
			<ul>
				<li>
					un elemento que no está en el documento en el que se ejecuta el análisis (desconectado, o
					de otro documento);
				</li>
				<li>una regla personalizada que no se ejecutó (listada en <code>skippedCustomRules</code>);</li>
				<li>un pack que no se ejecutó (listado en <code>skippedPacks</code>);</li>
				<li>
					un perfil que no se ejecutó (listado en <code>engine.profilesNotRun</code>), o un perfil
					único que el análisis no aplicó;
				</li>
				<li>
					un análisis que su presupuesto de tiempo cortó (<code>{"{ timeBudgetMs }"}</code>, con las
					reglas que no empezó en <code>notRun</code>; test-matchers 1.7.0 y posteriores).
				</li>
			</ul>
			<p>
				El mensaje nombra cada uno con el motivo. Una regla personalizada que la propia prueba
				excluye no es un hueco, y no la hace fallar.
			</p>

			<h3>Una llamada sin selección ejecuta las buenas prácticas</h3>
			<p>
				Una llamada sin selección también ejecuta las buenas prácticas. Una de ellas,{" "}
				<code>empty-heading</code>, falla un encabezado sin nombre accesible (
				<code>@surea11y/core</code> 1.12 y posteriores). Un componente que renderiza{" "}
				<code>&lt;h2&gt;&lt;/h2&gt;</code>, a menudo una prop de título vacía en la prueba, falla una
				llamada por defecto.
			</p>
			<p>
				Un lector de pantalla anuncia ese encabezado sin nada dentro: da contenido real a la prueba
				o corrige el componente. Una llamada con un objetivo de WCAG deja fuera las buenas
				prácticas, así que no ejecuta esta regla.
			</p>

			<h3>WCAG falla solo donde WCAG falla</h3>
			<p>
				Con <code>@surea11y/core</code> 1.15 y posteriores, las reglas de estructura ARIA y HTML
				preguntan (<code>cantTell</code>, incertidumbre <code>spec-only</code>) en lugar de fallar
				donde solo se incumple WAI-ARIA o el modelo de contenido de HTML. Por ejemplo: un atributo
				que el rol no admite, una cuadrícula o un diálogo sin nombre, un encabezado en una lista. Ese
				hallazgo no hace fallar la aserción.
			</p>
			<p>
				El mensaje de fallo lo enumera con las preguntas, y conserva su código de motivo. Para que
				falle según WAI-ARIA, añade el perfil del{" "}
				<a href="/configuration/packs/#wai-aria-pack">pack de WAI-ARIA</a>.
			</p>

			<h3>Contraste donde jsdom no puede medir</h3>
			<p>
				jsdom no tiene maquetación. Con <code>@surea11y/core</code> 1.18 y posteriores, el texto
				sobre una forma SVG dibujada, o sobre un <code>::before</code> o <code>::after</code> que
				puede quedar debajo, es una pregunta (<code>cantTell</code>) en lugar de una suposición.
				Solo hace fallar la aserción con <code>leanFail</code>.
			</p>

			<h3>Cuando el análisis lanza una excepción</h3>
			<p>
				El propio análisis puede lanzar una excepción. La prueba falla entonces con el error del
				motor, que lleva un <code>code</code>:
			</p>
			<dl>
				<dt><code>INVALID_RUN_ONLY</code></dt>
				<dd>
					Una lista de reglas o etiquetas en la que ningún valor nombra una regla o una etiqueta, o
					un objetivo <code>runOnly.wcag</code> que no es válido.
				</dd>
				<dt><code>INVALID_ENGINE_OPTIONS</code></dt>
				<dd>
					Con <code>strictOptions: true</code>, una opción que el motor no lee o un valor que no
					puede usar.
				</dd>
				<dt><code>PAGE_BUILTINS_BROKEN</code></dt>
				<dd>
					El código de la prueba o de la propia página rompió un objeto integrado de JavaScript del
					que depende el motor.
				</dd>
			</dl>

			<h3>Limitar el alcance a un elemento</h3>
			<p>
				Limitar el alcance a un elemento solo informa de lo que hay dentro de él. Un fallo en otra
				parte de la página nunca hace fallar una aserción limitada a un <code>container</code>.
				Internamente, el elemento analizado se marca temporalmente con un atributo único y se
				analiza mediante ese selector, de forma invisible para tu prueba.
			</p>

			<h3>Reglas de toda la página</h3>
			<p>
				Un puñado de reglas comprueban un hecho de toda la página, no algo en un subárbol concreto.{" "}
				<code>page-title-present</code>, <code>html-lang-attr-present</code> y algunas otras
				comprueban <code>document.title</code>/<code>document.documentElement</code> directamente.
				Preguntar si <em>la página</em> tiene un título no tiene sentido para un fragmento de
				componente arbitrario.
			</p>
			<p>
				Pasar un <code>Element</code> (un <code>container</code> de testing-library,{" "}
				<code>document.body</code>) informa estas <code>notApplicable</code> en lugar de{" "}
				<code>fail</code>, así que un <code>&lt;title&gt;</code> faltante nunca rompe una prueba a
				nivel de componente. Pasar el propio <code>document</code> sí las evalúa de verdad.
			</p>
			<p>
				Si analizas <code>document</code> directamente, define una vez <code>document.title</code> y
				el <code>lang</code> de <code>document.documentElement</code> en tu archivo de configuración,
				en lugar de en cada prueba.
			</p>

			<h2 id="failing-only-on-serious-problems">Fallar solo con problemas graves</h2>
			<p>
				Cada resultado de regla tiene una gravedad: <code>critical</code>, <code>serious</code>,{" "}
				<code>moderate</code> o <code>minor</code>. Para empezar haciendo fallar las pruebas solo
				con problemas graves mientras el resto se sigue informando, fija un nivel:
			</p>
			<ul>
				<li>
					para toda la suite, en el archivo de configuración con{" "}
					<code>configureA11yMatchers()</code>;
				</li>
				<li>
					para una aserción, en sus opciones, que sustituyen al valor por defecto (
					<code>failOnSeverity: null</code> lo desactiva ahí).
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
				Las reglas que fallan por debajo del nivel no hacen fallar la prueba. Cuando falla, el
				mensaje enumera todos los fallos y marca los que quedan por debajo del nivel. Es el mismo
				umbral que <code>surea11y scan --fail-on-severity</code>.
			</p>
			<p>
				Con core 1.20 y test-matchers 2.1.0 o posterior, cada hallazgo se marca y se cuenta según su
				propia gravedad, con el motivo por el que la tiene (<code>Severity moderate: …</code>). Así,
				un hallazgo <code>moderate</code> de una regla <code>serious</code> se lee como por debajo de
				un nivel <code>serious</code>. Si la aserción falla lo sigue decidiendo la gravedad de la
				regla.
			</p>
			<p>
				Un análisis que dejó algo fuera (un ámbito que no coincidió con nada, una regla
				personalizada o un pack que no se ejecutó) hace fallar la aserción sea cual sea el nivel.
			</p>

			<h2 id="questions-that-likely-fail">Preguntas que probablemente fallan</h2>
			<p>
				Un <code>cantTell</code> es una pregunta para una persona. Una pregunta puede tener una
				tendencia (<code>@surea11y/core</code> 1.14 y posteriores): cuando las evidencias de la
				página apuntan hacia un lado, dice hacia cuál (<code>fail</code> o <code>pass</code>) y por
				qué. Cada pregunta de una regla de core lleva además los pasos para responderla (
				<code>howToCheck</code>).
			</p>
			<p>Un mensaje de fallo enumera las preguntas después de los fallos, en este orden:</p>
			<ol>
				<li>las que probablemente fallan, cada una con su motivo;</li>
				<li>las que probablemente cumplen, cada una con su motivo;</li>
				<li>las abiertas, por regla.</li>
			</ol>
			<p>
				<code>{"{ howToCheck: true }"}</code> enumera cada pregunta completa, con sus pasos.
			</p>
			<p>Por defecto, una pregunta nunca hace fallar la prueba. Dos opciones cambian lo que cuenta:</p>
			<dl>
				<dt><code>{"{ leanFail: true }"}</code></dt>
				<dd>Hace fallar la prueba también con las preguntas que probablemente fallan.</dd>
				<dt><code>wcagOnly: true</code></dt>
				<dd>Deja fuera las preguntas de reglas de buenas prácticas.</dd>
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
				Es opcional porque una tendencia es una evidencia, no una prueba: si un hallazgo tiene
				tendencia, y hacia dónde, puede cambiar en una versión menor de core.{" "}
				<code>{"configureA11yMatchers({ leanFail: true })"}</code> lo activa para toda la suite.
			</p>

			<h2 id="fail-gate">Aserciones más rápidas que solo fallan con fallos</h2>
			<p>
				Con test-matchers 1.8.0 y core 1.19 o posterior, <code>{"{ failGate: true }"}</code> deja
				fuera del análisis las reglas integradas que core documenta como incapaces de fallar. Los
				mismos fallos hacen fallar las mismas aserciones, y cada análisis tarda menos.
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
					Las reglas que cambia un pack o una regla personalizada se siguen ejecutando, igual que
					una regla que un objeto <code>runOnly</code> nombra en <code>includeRuleIds</code>.
				</li>
				<li>
					Las preguntas de las reglas que quedan fuera ya no aparecen en el mensaje de fallo, así
					que no se puede combinar con <code>leanFail</code>: un <code>TypeError</code> lo indica.
				</li>
				<li>
					Con core 1.18, un pack nombrado solo por una cadena o un <code>runOnly</code> dado como
					lista, el análisis ejecuta todas las reglas.
				</li>
			</ul>
			<p>
				Consulta <a href="/getting-started/standalone/#only-the-fails">Solo los fallos</a> en Uso
				independiente.
			</p>

			<h2 id="web-components">Componentes web</h2>
			<p>
				Muchos componentes web guardan sus <code>ElementInternals</code> en un campo privado y, a
				través de ellos, se dan un nombre, fijan sus estados o se asignan un rol. Ningún script
				puede volver a leerlos.
			</p>
			<p>
				Por defecto, el análisis pregunta entonces por ese elemento (<code>cantTell</code>) en lugar
				de juzgarlo. La prueba no falla, pero tampoco se comprueba nada, y un rol asignado así ni
				siquiera se ve.
			</p>
			<p>
				<code>installInternalsHook(win?)</code> permite que el análisis los lea. Llámalo una vez en
				el archivo de configuración, antes de que se defina ningún componente, para que vea cada
				llamada a <code>attachInternals()</code>. <code>win</code> es por defecto el{" "}
				<code>window</code> global:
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
			<p>Con el hook instalado:</p>
			<ul>
				<li>un componente que se da nombre a través de sus <code>ElementInternals</code> pasa;</li>
				<li>uno que los adjunta pero no fija ningún nombre falla como cualquier control sin nombre;</li>
				<li>uno que es un <code>switch</code> solo a través de ellos se comprueba como tal.</li>
			</ul>
			<p>
				El campo <code>engine.environment.internalsHook</code> de un resultado indica si el hook
				estaba instalado. El hook envuelve <code>HTMLElement.prototype.attachInternals</code> en la
				ventana de la prueba. Eso es inofensivo en una prueba, y es la razón de que sea opcional.
			</p>
			<p>
				Con Vitest, el hook también se registra como <code>'early'</code> (
				<code>@surea11y/core</code> 1.14 y posteriores), así que allí un componente que nunca
				adjuntó <code>ElementInternals</code> no es una pregunta.
			</p>
			<p>
				Un límite: <code>jest-environment-jsdom</code> 30 incluye jsdom 26, donde un componente que
				fija una propiedad ARIA en sus <code>ElementInternals</code> lanza un error, con hook o sin
				él. Vitest con jsdom 29 lo admite.
			</p>
			<p>
				La{" "}
				<a href="https://github.com/SureA11y/test-matchers#web-components-names-set-through-elementinternals">
					sección sobre componentes web del README del paquete
				</a>{" "}
				tiene los detalles.
			</p>

			<h2 id="listener-and-live-region-hooks">Manejadores de clic y regiones vivas</h2>
			<p>
				Dos hooks opcionales más (<code>@surea11y/core</code> 1.14 y posteriores) se instalan del
				mismo modo, en el archivo de configuración, antes de que se ejecute nada de tu código.
				Instala solo los que quieras; cada uno es independiente:
			</p>
			<dl>
				<dt><code>installListenerHook()</code></dt>
				<dd>
					Registra los listeners de clic, teclado, foco y ratón que se añaden desde entonces, para
					que las reglas de teclado los juzguen. Un <code>&lt;div role="button"&gt;</code> que solo
					escucha <code>click</code> falla (<code>CLICK_HANDLER_NO_KEY_LISTENER</code>), y pasa en
					cuanto también escucha <code>keydown</code>.
				</dd>
				<dt><code>installLiveRegionHook()</code></dt>
				<dd>
					Registra lo que reciben las regiones vivas de la página. El análisis pregunta por una
					región añadida con su texto ya dentro, que los lectores de pantalla no suelen anunciar.{" "}
					<code>toHaveAnnounced()</code> comprueba que una acción le dijo algo al usuario.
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
				Un string tiene que ser el texto completo; un RegExp puede coincidir con una parte. Sobre un
				elemento, solo cuentan las regiones vivas que es o que contiene. Sobre <code>window</code> o{" "}
				<code>document</code>, cuentan todos los anuncios desde que se instaló el hook.
			</p>
			<p>
				Es lo que la página puso a disposición para anunciar, no lo que dijo un lector de pantalla.{" "}
				<code>toHaveAnnounced()</code> lanza un error sin el hook.
			</p>
			<p>Dos cosas que conviene saber:</p>
			<ul>
				<li>
					React añade sus listeners a la raíz en la que renderiza, no a cada elemento. En un
					componente de React, el análisis ve los listeners de la raíz y juzga sus botones por su
					marcado, como sin el hook.
				</li>
				<li>
					El hook de regiones vivas lee los cambios por lotes. Primero renderiza y luego actúa, con
					un <code>await</code> entre medias (<code>await user.click()</code>), como hace un usuario
					real.
				</li>
			</ul>
			<p>
				La{" "}
				<a href="https://github.com/SureA11y/test-matchers#click-handlers-added-from-script-the-listener-hook">
					sección sobre el hook de listeners del README del paquete
				</a>{" "}
				tiene los detalles.
			</p>
			<p id="modal-dialogs-in-jsdom">
				<strong>Diálogos modales en jsdom.</strong> Un diálogo abierto con <code>showModal()</code>{" "}
				vuelve inerte la página que hay detrás: el análisis no la juzga, y una región viva que esté
				ahí no hace llegar ningún anuncio.
			</p>
			<p>
				jsdom no tiene <code>showModal()</code>. Un <code>&lt;dialog aria-modal="true"&gt;</code>{" "}
				abierto no se toma como modal en jsdom (<code>@surea11y/core</code> 1.16 y posteriores), como
				tampoco en un navegador. Un test que sustituye a <code>showModal()</code> poniendo{" "}
				<code>open</code> y <code>aria-modal="true"</code> se lo indica a ambos, con test-matchers
				1.6.0 y posteriores:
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
				Un texto dado a una región detrás de un diálogo modal no lo cuenta{" "}
				<code>toHaveAnnounced()</code> salvo que pases <code>{"{ includeBehindModal: true }"}</code>.
				El mensaje de fallo lo lista en cualquier caso.
			</p>
			<p>
				Otra opción al hook, o un valor que no es booleano, lanza un <code>TypeError</code>.
			</p>

			<h2>Mensajes de fallo</h2>
			<p>
				El mensaje enumera cada ocurrencia que falla, no solo cada regla: una regla puede marcar
				varios elementos. Cada ocurrencia lleva:
			</p>
			<ul>
				<li>el ID de la regla y la gravedad;</li>
				<li>un resumen legible;</li>
				<li>el selector del elemento que falla;</li>
				<li>una pista para corregirlo, cuando la hay.</li>
			</ul>
			<p>
				Nombra la versión de <code>@surea11y/core</code> que produjo el resultado, para citarla en
				un informe de error. Después enumera las preguntas, que no cuentan como fallos. Con un salto
				de nivel de encabezado junto a la imagen:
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
				Antes de la línea de versión, el mensaje puede incluir notas sobre cómo se ejecutó el
				análisis. El análisis puede haber preguntado por elementos personalizados que podría haber
				leído con el <a href="#web-components">hook de internals</a>, o juzgado hallazgos que el{" "}
				<a href="#listener-and-live-region-hooks">hook de listeners o el de regiones vivas</a>{" "}
				habría decidido. Una línea dice entonces cuántos, y que instales el hook.
			</p>
			<p>
				Con <code>{"{ leanFail: true }"}</code>, las preguntas que probablemente fallan suben a los
				fallos, y la cabecera cuenta ambos (<code>found 1 failure and 1 likely failure:</code>).
			</p>
			<p>Un pack que no se ejecutó se nombra con el motivo:</p>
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

			<p>Ejemplos ejecutables, en paralelo, para ambos frameworks:</p>
			<ul>
				<li>
					lo básico:{" "}
					<a href="https://github.com/SureA11y/test-matchers/blob/main/examples/basic.test.js">Jest</a>{" "}
					y{" "}
					<a href="https://github.com/SureA11y/test-matchers/blob/main/examples/basic.vitest.test.js">
						Vitest
					</a>
					;
				</li>
				<li>
					lo mismo con un pack:{" "}
					<a href="https://github.com/SureA11y/test-matchers/blob/main/examples/pack.test.js">Jest</a>{" "}
					y{" "}
					<a href="https://github.com/SureA11y/test-matchers/blob/main/examples/pack.vitest.test.js">
						Vitest
					</a>
					;
				</li>
				<li>
					un componente pequeño comprobado con los hooks de listeners y de regiones vivas,{" "}
					<code>toHaveAnnounced()</code> y <code>leanFail</code>:{" "}
					<a href="https://github.com/SureA11y/test-matchers/blob/main/examples/hooks.test.js">Jest</a>{" "}
					y{" "}
					<a href="https://github.com/SureA11y/test-matchers/blob/main/examples/hooks.vitest.test.js">
						Vitest
					</a>
					.
				</li>
			</ul>
			<p>
				Para la superficie completa de <code>engineOptions</code> (locale, modos de contraste, shadow
				DOM, reglas personalizadas, combinaciones de etiquetas de versión de WCAG), consulta{" "}
				<a href={`${core}/docs/ENGINE_OPTIONS.md`}><code>ENGINE_OPTIONS.md</code></a>. Este paquete
				reenvía todo lo que le pasas en lugar de duplicar esa referencia.
			</p>
			<p>
				¿Ejecutas SureA11y de forma habitual como parte de tus pruebas? Puedes hacer visible esa práctica con{" "}
				<a href="/tested/">SureA11y Tested</a>.
			</p>
		</>
	);
}
