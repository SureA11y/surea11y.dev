import React from "react";
import { CodeBlock } from "./design-system/core/CodeBlock.jsx";

const core = "https://github.com/SureA11y/core/blob/main";
const cliDocs = "https://github.com/SureA11y/cli/blob/main/docs/CLI.md";

export function CliUsageContent() {
	return (
		<>
			<p>
				Un comando en lugar de código. No requiere un framework de pruebas ni un script de Node, lo
				que resulta adecuado para un paso del pipeline de CI o para una comprobación rápida de un
				artefacto de compilación.
			</p>

			<h2>Primer análisis</h2>
			<CodeBlock
				lines={[
					{ text: "npm install -g @surea11y/cli", command: true },
					{ text: "surea11y scan ./index.html", command: true },
					{ text: "surea11y scan https://example.com/ --wcag 2.2", command: true },
				]}
			/>
			<p>
				Requiere Node.js <code>^20.19.0 || ^22.13.0 || &gt;=24.0.0</code>. El resumen nombra la
				versión de <code>@surea11y/core</code> que ejecutó el análisis:
			</p>
			<CodeBlock
				lines={[
					"$ surea11y scan ./index.html",
					"",
					"surea11y scan: file:///path/to/index.html",
					"  engine: @surea11y/core 1.21.1",
					"  pass: 10   fail: 4   cantTell: 4   notApplicable: 107",
					"",
					"  occurrences by tier: fail: 4   cantTell: 4",
					"  needs review: likely fail: 1   likely pass: 0   needs a person: 3",
					"",
					"FAIL (4 rule(s)):",
					"",
					"  button-name-present  (critical, 1 fail occurrence(s))",
					"    - html > body > main > button",
					"      This button has no accessible name.",
					"      severity: critical — The button has no name, so a screen reader user can't",
					"      tell what it does before pressing it, and speech input users can't call it",
					"      by name.",
					"      hint: Give the button visible text, or name it with aria-label, so screen",
					"      reader users know what it does.",
					"",
					"  contrast-enhanced  (serious, 1 fail occurrence(s))",
					"    - html > body > main > p",
					"      Element has insufficient color contrast (AAA) of 2.85:1 (foreground:",
					"      #999999, background: #ffffff, font size: 16px, font weight: normal).",
					"      Expected contrast ratio of 7:1 (normal text).",
					"      severity: serious — Many people with low vision can't read it without",
					"      zooming in or changing its colors: it is below 3:1, the lowest contrast",
					"      required of any text.",
					"      hint: Change the text color, the background color, or both, so the",
					"      contrast ratio reaches at least 7:1.",
					"",
					"  contrast-minimum  (serious, 1 fail occurrence(s))",
					"    - html > body > main > p",
					"      Element has insufficient color contrast of 2.85:1 (foreground: #999999,",
					"      background: #ffffff, font size: 16px, font weight: normal). Expected",
					"      contrast ratio of 4.5:1 (normal text).",
					"      severity: serious — Many people with low vision can't read it without",
					"      zooming in or changing its colors: it is below 3:1, the lowest contrast",
					"      required of any text.",
					"      hint: Change the text color, the background color, or both, so the",
					"      contrast ratio reaches at least 4.5:1.",
					"",
					"  img-alt-present  (serious, 1 fail occurrence(s))",
					"    - html > body > main > img",
					"      This <img> has no alt attribute.",
					"      severity: serious — A screen reader user gets no text for what the image",
					"      shows, so its content is lost to them unless nearby text says the same.",
					"      hint: Add an alt attribute that says what the image shows, or alt=\"\" if",
					"      the image is purely decorative.",
					"",
					"LIKELY FAIL — confirm (1 occurrence(s)):",
					"  - heading-quality (moderate): html > body > main > h2",
					"    This heading's accessible name (\"Heading\") is a placeholder rather than a",
					"    description of the content it introduces.",
					"    severity: moderate — Screen reader users moving by headings can't tell what",
					"    the section holds from its heading, and must read into it to find out.",
					"    why: The heading is text a template leaves in place, which describes no",
					"    content.",
					"    caution: A design-system or documentation page can show such a heading as a",
					"    sample.",
					"",
					"cantTell — needs human review (4 rule(s)): heading-quality, link-name-quality,",
					"manual-review, page-title-patterns",
					"",
					"criteria (WCAG 2.2):",
					"  fail       1.1.1 Non-text content: text alternatives; 1.4.3 Contrast: minimum;",
					"             1.4.6 Contrast: enhanced; 4.1.2 Name, role, value: accessible name",
					"  cantTell   1.2.1 Audio-only and video-only (prerecorded): transcript; 1.2.2",
					"             Captions (Prerecorded); 1.3.1 Info and Relationships; 1.3.4",
					"             Orientation; 1.3.5 Identify Input Purpose; 1.4.1 Use of Color;",
					"             1.4.2 Audio Control; 1.4.4 Resize Text; 1.4.5 Images of Text;",
					"             1.4.10 Reflow; 1.4.11 Non-text Contrast; 1.4.12 Text Spacing; 2.1.1",
					"             Keyboard; 2.1.3 Keyboard (No Exception); 2.2.1 Timing Adjustable;",
					"             2.2.2 Pause, Stop, Hide; 2.2.4 Interruptions; 2.4.1 Bypass Blocks;",
					"             2.4.2 Page titled; 2.4.3 Focus order; 2.4.4 Link Purpose (In",
					"             Context); 2.4.6 Headings and Labels; 2.4.7 Focus visible; 2.4.9",
					"             Link Purpose (Link Only); 2.4.11 Focus Not Obscured (Minimum);",
					"             2.4.12 Focus Not Obscured (Enhanced); 2.4.13 Focus Appearance;",
					"             2.5.5 Target Size (Enhanced); 2.5.8 Target size: minimum; 3.1.1",
					"             Language of page; 3.1.2 Language of Parts; 3.2.5 Change on Request;",
					"             3.3.1 Error Identification; 3.3.2 Labels or Instructions; 3.3.8",
					"             Accessible Authentication (Minimum); 4.1.2 Name, role, value: ARIA",
					"             validity; 4.1.3 Status Messages",
					"  notApplicable: 2",
					"  A criterion that passes here means the checks that ran found nothing in it,",
					"  not that the page conforms.",
				]}
			/>
			<h3>Preguntas para quien revisa</h3>
			<p>
				La línea <code>needs review</code> ordena las preguntas según lo que hace con ellas quien
				revisa:
			</p>
			<dl>
				<dt><em lang="en">likely fail</em></dt>
				<dd>
					Las evidencias de la página apuntan a un fallo, como el salto de nivel de encabezado de este
					ejemplo. Se enumeran con el motivo de su tendencia.
				</dd>
				<dt><em lang="en">likely pass</em></dt>
				<dd>Las evidencias de la página apuntan a un <code>pass</code>.</dd>
				<dt><em lang="en">needs a person</em></dt>
				<dd>Sin tendencia hacia ningún lado.</dd>
			</dl>
			<p>
				Cada pregunta en <code>--json</code> y en los informes lleva los pasos para responderla (
				<code>howToCheck</code>).
			</p>
			<h3>Resultados por criterio de WCAG</h3>
			<p>
				El bloque <code>criteria</code> lee el mismo análisis por criterio de WCAG, que es como se
				suele preguntar ("¿falla el 1.4.3?"). Enumera primero <code>fail</code>, luego{" "}
				<code>cantTell</code>, y un recuento de <code>notApplicable</code>.
			</p>
			<ul>
				<li>
					Ningún criterio figura como <code>pass</code>. Un criterio solo pasa cuando sus reglas
					comprueban todo lo que pide, y todavía no hay ninguno que figure como comprobado por
					completo. Cuando todas sus reglas pasan, queda en <code>cantTell</code> para que una
					persona compruebe el resto.
				</li>
				<li>
					El bloque nunca cambia el código de salida. <code>--compact</code> lo muestra como
					recuentos.
				</li>
				<li>
					Si no falla ninguna regla, el resumen termina diciendo que eso no significa que la página
					sea conforme, y nombra lo que todavía revisa una persona.
				</li>
			</ul>

			<h2 id="several-pages">Varias páginas, o un sitemap</h2>
			<p>
				Nombra varias páginas, enuméralas en un archivo (una ruta o URL por línea, con comentarios{" "}
				<code>#</code>), o apunta el análisis a un sitemap:
			</p>
			<CodeBlock
				lines={[
					{ text: "surea11y scan ./dist/index.html ./dist/pricing.html", command: true },
					{ text: "surea11y scan --urls pages.txt", command: true },
					{ text: "surea11y scan --sitemap https://example.com/sitemap.xml   # up to 50 pages; --max-pages to change it", command: true },
				]}
			/>
			<p>
				Cada página tiene su propia sección en el resumen. Una última línea cuenta las páginas con
				fallos, y la ejecución falla cuando falla cualquier página. Las salidas cubren todas las
				páginas:
			</p>
			<ul>
				<li><code>--json</code> imprime un array.</li>
				<li><code>--sarif</code> y <code>--junit</code> escriben un archivo que cubre todas las páginas.</li>
				<li>
					<code>--html</code> escribe un informe por página (<code>report.html</code>,{" "}
					<code>report-2.html</code>…).
				</li>
				<li>Una baseline recuerda en qué página estaba cada fallo conocido.</li>
			</ul>
			<p>
				Un sitemap puede ser una URL o un archivo local, sin comprimir o con gzip. Un índice de
				sitemaps se sigue un nivel hacia abajo. Una página que no se puede analizar detiene la
				ejecución con el código <code>2</code>, nombrándola, antes de escribir nada.
			</p>

			<h2 id="in-a-real-browser">En un navegador real</h2>
			<p>
				Por defecto, la CLI lee HTML estático. Para páginas cuyo contenido renderiza su JavaScript,
				instala Playwright en tu proyecto y añade <code>--browser</code>. Cada página se abre en
				Chromium headless, se ejecutan sus scripts y el análisis ve lo que se renderiza, con un
				layout real para las reglas que lo miden.
			</p>
			<p>
				El motor es el mismo <code>@surea11y/core</code>, y todas las opciones funcionan con él,
				incluidos informes, baselines, packs y reglas personalizadas.
			</p>
			<CodeBlock
				lines={[
					{ text: "npm install --save-dev playwright", command: true },
					{ text: "npx playwright install chromium", command: true },
					{ text: "surea11y scan https://app.example.com/ https://app.example.com/settings --browser", command: true },
				]}
			/>
			<p>
				Una aplicación que obtiene sus datos después de cargar puede hacer que el análisis los
				espere, y una página se puede analizar con el ancho de un móvil, en modo oscuro o en todas
				las combinaciones de varios valores:
			</p>
			<CodeBlock
				lines={[
					{ text: "surea11y scan https://app.example.com/orders --browser --wait-for \"#orders-table\"", command: true },
					{ text: "surea11y scan https://example.com/ --browser --width 320 --color-scheme dark", command: true },
					{ text: "surea11y scan https://example.com/ --browser --width 1280,320 --color-scheme light,dark", command: true },
				]}
			/>
			<dl>
				<dt><code>--wait-for</code></dt>
				<dd>
					Espera hasta 30 segundos a que aparezca el elemento (<code>--wait-timeout</code> lo
					cambia). Si el elemento no aparece nunca, la ejecución se detiene con el código{" "}
					<code>2</code>.
				</dd>
				<dt>Varios anchos o esquemas de color</dt>
				<dd>
					La página se carga una vez, y los análisis se combinan en un único resultado por página:
					el peor resultado de cada regla, y cada hallazgo una sola vez, con las combinaciones en las
					que se vio (<code>seen in:</code>).
				</dd>
			</dl>
			<h3>Hooks</h3>
			<p>
				Antes de que cargue cada página, la CLI instala los hooks de internals y de listeners de
				core. Así, el análisis juzga los nombres que los componentes web fijan mediante{" "}
				<code>ElementInternals</code> y los manejadores de clic añadidos desde un script: un{" "}
				<code>role="button"</code> al que nunca llegan Intro ni Espacio falla.
			</p>
			<dl>
				<dt><code>--live-regions</code></dt>
				<dd>
					Añade el hook de regiones vivas. Entonces se pregunta por un mensaje de estado añadido con
					su texto ya dentro, que los lectores de pantalla no suelen anunciar.
				</dd>
				<dt><code>--no-hooks</code></dt>
				<dd>Deja fuera los hooks de internals y de listeners.</dd>
			</dl>
			<p>
				El resumen nombra el viewport, el esquema de color y los hooks de cada análisis. La CLI no
				hace clic, no escribe ni inicia sesión: para contenido que solo aparece después de eso,
				controla el navegador con una de las integraciones (<code>bindings</code>). Los frames
				dentro de la página todavía no se analizan.
			</p>

			<h2 id="choosing-what-runs">Elegir qué se ejecuta</h2>
			<dl>
				<dt><code>--wcag</code></dt>
				<dd>
					Selecciona las reglas de un objetivo de conformidad de WCAG, según el nivel que tiene cada
					criterio en esa versión.
				</dd>
				<dt><code>--wcag-level</code></dt>
				<dd>
					Establece el nivel del objetivo (<code>AA</code> salvo que se indique otro).
				</dd>
				<dt><code>--best-practices</code></dt>
				<dd>
					Añade las reglas que no comprueban ningún criterio de WCAG, como <code>region</code> y{" "}
					<code>heading-order</code>. Por sí solo, ejecuta solo esas.
				</dd>
				<dt><code>--profile</code></dt>
				<dd>
					Ejecuta un perfil de conformidad, como <code>en301549-v4.1.1</code> o uno propio de un pack.
				</dd>
			</dl>
			<CodeBlock
				lines={[
					{ text: "surea11y scan ./dist/index.html --wcag 2.2                    # WCAG 2.2, Level A and AA", command: true },
					{ text: "surea11y scan ./dist/index.html --wcag 2.1 --wcag-level A     # WCAG 2.1, Level A", command: true },
					{ text: "surea11y scan ./dist/index.html --wcag 2.2 --best-practices   # and the best practices", command: true },
				]}
			/>
			<ul>
				<li>
					El 4.1.1 <span lang="en">Parsing</span>, que WCAG 2.2 eliminó, forma parte de un objetivo{" "}
					<code>2.1</code> y no de uno <code>2.2</code>.
				</li>
				<li>
					<code>--rules</code> y <code>--tags</code> añaden reglas a las de un objetivo, y{" "}
					<code>--exclude-rules</code> se aplica después.
				</li>
				<li>
					Junto a <code>--profile</code>, <code>--best-practices</code> añade sus reglas y el perfil
					sigue aplicándose.
				</li>
				<li>
					<code>--wcag</code>, <code>--rules</code> y <code>--tags</code> eligen las reglas en lugar
					de un perfil, así que <code>--profile</code> con cualquiera de ellos sale con{" "}
					<code>2</code>.
				</li>
			</ul>
			<p>
				Se corresponden con <code>runOnly.wcag</code>, <code>runOnly.bestPractices</code> y{" "}
				<code>engineOptions.profile</code>. Consulta{" "}
				<a href="/configuration/engine-options/#selecting-which-rules-run">Seleccionar qué reglas se ejecutan</a>{" "}
				en Opciones del motor.
			</p>

			<h2 id="naming-checks">Nombrar tú mismo las comprobaciones</h2>
			<p>
				Con ambos, <code>--rules</code> y <code>--tags</code> ejecutan las reglas que coinciden con
				los dos. Para decir "esta área, y además estas comprobaciones", pasa{" "}
				<code>--include-mode or</code>, que ejecuta las reglas que coinciden con cualquiera de ellos.
			</p>
			<p>
				Sin él, el análisis de abajo no ejecuta ninguna regla, porque{" "}
				<code>contrast-computable</code> no lleva la etiqueta <code>forms</code>. Sale con{" "}
				<code>2</code> en lugar de pasar sin haber comprobado nada.
			</p>
			<CodeBlock
				lines={[
					{ text: "surea11y scan ./dist/form.html --tags forms --rules contrast-computable --include-mode or", command: true },
				]}
			/>
			<p>
				Un análisis que nombra comprobaciones informa de los criterios de WCAG a los que pertenecen,
				en todos los niveles. <code>contrast-computable</code> comprueba el 1.4.3 (AA) y el 1.4.6
				(AAA). Así que un sitio que cumple AA puede mostrar un criterio AAA que falla y al que nunca
				aspiró.
			</p>
			<p>
				Sin <code>--wcag</code>, <code>--wcag-level</code> establece el nivel de los criterios de los
				que se informa, sin cambiar qué reglas se ejecutan:
			</p>
			<CodeBlock
				lines={[
					"$ surea11y scan ./index.html --rules contrast-computable --wcag-level AA",
					"",
					"surea11y scan: file:///path/to/index.html",
					"  engine: @surea11y/core 1.21.1",
					"  WCAG level reported: AA",
					"  pass: 1   fail: 0   cantTell: 0   notApplicable: 0",
					"",
					"  occurrences by tier: fail: 0   cantTell: 0",
					"",
					"criteria (WCAG 2.2 AA):",
					"  cantTell   1.4.3 Contrast: minimum (partly checked: 1 of 2 checks not selected)",
					"  A criterion that passes here means the checks that ran found nothing in it,",
					"  not that the page conforms.",
					"",
					"No rule failed, which is not a claim that the page conforms: the automated rules",
					"found nothing definite. A person still checks the cantTell findings, keyboard",
					"use, how a screen reader reads the page, and the content itself.",
				]}
			/>
			<p>
				El 1.4.3 queda <em>comprobado en parte</em>: su otra comprobación,{" "}
				<code>contrast-minimum</code>, no se seleccionó, así que su resultado solo cubre la
				comprobación que se ejecutó. Como no falló ninguna regla, el resumen termina recordando que
				eso no significa que la página sea conforme.
			</p>
			<ul>
				<li>
					Los ids de regla y los niveles se leen sin distinguir mayúsculas de minúsculas (
					<code>--rules IMG-ALT-PRESENT</code>, <code>--wcag-level aa</code>).
				</li>
				<li>
					<code>--include-mode</code> se corresponde con <code>engineOptions.includeMode</code>, y{" "}
					<code>--wcag-level</code> sin <code>--wcag</code>, con{" "}
					<code>engineOptions.wcagLevel</code>.
				</li>
			</ul>

			<h2 id="packs">Packs</h2>
			<p>
				<code>--pack</code> carga un <a href="/configuration/packs/">pack</a>: reglas, un estándar o
				una lista de comprobación, y sus perfiles. Indícale un nombre de paquete, resuelto desde el
				proyecto del directorio de trabajo, o una ruta. <code>--profile</code> ejecuta uno de sus
				perfiles. Repite <code>--pack</code> para analizar con varios.
			</p>
			<CodeBlock
				lines={[
					{ text: "surea11y scan ./dist/index.html --pack @acme/a11y-policy --profile acme-web-2026", command: true },
					{ text: "surea11y scan ./dist/index.html --pack ./acme-policy-pack.js --profile acme-web-2026", command: true },
				]}
			/>
			<p>
				El resumen nombra el perfil y los packs que se ejecutaron, y <code>--json</code> los incluye
				como <code>engine.profile</code> y <code>engine.packs</code>. Un pack que no se puede
				encontrar o cargar, o que el motor omite, sale con <code>2</code> sin escribir ningún
				informe. Así, un análisis nunca pasa con las comprobaciones del pack sin ejecutar.
			</p>

			<h2 id="several-profiles">Varios perfiles</h2>
			<p>
				<code>--profile</code> puede indicarse más de una vez, para juzgar cada página con varios
				perfiles a la vez: el de un pack junto al de WCAG o al de otro pack. Requiere{" "}
				<code>@surea11y/cli</code> 1.5.0 y core 1.15.0 o posteriores.
			</p>
			<CodeBlock
				lines={[
					{ text: "surea11y scan ./dist/index.html --pack @surea11y/pack-wai-aria --profile wcag22-aa --profile wai-aria-1.2", command: true },
				]}
			/>
			<p>
				Cada perfil juzga la página como lo haría por sí solo, y el resultado se lee como un solo
				perfil con las reglas de todos. El resultado de una regla es el peor que le dan sus
				perfiles, así que un fallo en cualquier perfil sale con <code>1</code>.
			</p>
			<ul>
				<li>
					Los <code>verdicts</code> de cada hallazgo en <code>--json</code> dicen qué hace de él
					cada perfil. Consulta{" "}
					<a href="/results-reports/output-schema/#several-profiles">Varios perfiles</a> en Esquema
					de salida.
				</li>
				<li>
					El resumen los enumera (<code>profiles: wcag22-aa, wai-aria-1.2</code>).
				</li>
				<li>
					<code>--html</code> nombra cada uno y muestra el veredicto de cada uno sobre un hallazgo.
				</li>
				<li>
					<code>--sarif</code> y <code>--junit</code> condicionan según el peor resultado.
				</li>
			</ul>
			<p>
				Un perfil que no se ejecutó sale con <code>2</code>, indicando por qué.{" "}
				<code>--allow-profiles-not-run</code> lo convierte en una advertencia, salvo para un perfil
				cuyo pack omitió el motor: el pack omitido sale él mismo con <code>2</code>.
			</p>

			<h2 id="failing-only-on-serious-problems">Fallar solo con problemas graves</h2>
			<p>
				<code>--fail-on-severity</code> (<code>critical</code>, <code>serious</code>,{" "}
				<code>moderate</code> o <code>minor</code>) hace fallar la ejecución solo con reglas que
				fallan con esa gravedad o más. Con <code>--baseline</code>, solo con las nuevas.
			</p>
			<p>
				Todos los fallos se siguen informando, y el resumen marca los que quedan por debajo del
				nivel. Un equipo puede empezar bloqueando los problemas graves y endurecer el umbral a
				medida que se reduce lo pendiente.
			</p>
			<CodeBlock lines={[{ text: "surea11y scan --urls pages.txt --fail-on-severity serious", command: true }]} />
			<p>
				Con core 1.20 y la CLI 1.8.0 o posterior, cada hallazgo que falla o queda sin decidir tiene
				su propia gravedad, y el resultado de una regla, la más alta de ellas. El resumen da la
				gravedad de un hallazgo y su motivo bajo su resumen (<code>severity: moderate — …</code>).
			</p>
			<p>
				Un fallo nuevo con <code>--baseline</code>, y un probable fallo con{" "}
				<code>--fail-on-lean</code>, cuentan con su propia gravedad. Así, un hallazgo <code>moderate</code> de una
				regla cuyo resultado es <code>serious</code> no hace fallar una ejecución con{" "}
				<code>--fail-on-severity serious</code>. Consulta{" "}
				<a href="/results-reports/output-schema/#severity-per-finding">Una gravedad por hallazgo</a>.
			</p>

			<h2 id="questions-that-likely-fail">Preguntas que probablemente fallan</h2>
			<dl>
				<dt><code>--fail-on-lean</code></dt>
				<dd>
					Hace fallar la ejecución también con las preguntas que probablemente fallan (
					<code>leaningFailures()</code> de core), con la gravedad de{" "}
					<code>--fail-on-severity</code> o más cuando la indicas.
				</dd>
				<dt><code>--lean-fail-wcag-only</code></dt>
				<dd>
					Cuenta solo las de reglas asociadas a un criterio de WCAG, sin las buenas prácticas.
				</dd>
			</dl>
			<p>Con <code>--fail-on-lean</code>:</p>
			<ul>
				<li>
					<code>--junit</code> informa de esa regla como una prueba fallida, y <code>--sarif</code>{" "}
					de ese hallazgo como un <code>error</code>.
				</li>
				<li>
					<code>--write-baseline</code> registra también los probables fallos de hoy, para que{" "}
					<code>--baseline</code> solo bloquee los nuevos.
				</li>
			</ul>
			<p>
				Es opcional porque una tendencia es una evidencia, no una prueba: si un hallazgo tiene
				tendencia, y hacia dónde, puede cambiar en una versión menor de core.
			</p>
			<CodeBlock
				lines={[
					{ text: "surea11y scan ./dist/index.html --fail-on-lean --lean-fail-wcag-only", command: true },
					{ text: "surea11y scan ./dist/index.html --fail-on-lean --write-baseline baseline.json   # once, commit it", command: true },
					{ text: "surea11y scan ./dist/index.html --fail-on-lean --baseline baseline.json         # in CI, from then on", command: true },
				]}
			/>

			<h2 id="manual-checks">Comprobaciones manuales</h2>
			<p>
				Un análisis decide lo que las reglas pueden decidir. <code>--manual-checks &lt;path&gt;</code>{" "}
				escribe, junto a él, el resto: una hoja de trabajo de las comprobaciones que ninguna regla
				decide por completo, para que una persona las haga a mano. Para cada comprobación da los
				pasos, qué cumple y qué falla, y un resultado y notas que registrar. Son los{" "}
				<a href="/conformance/procedures/">procedimientos de prueba</a> de core.
			</p>
			<p>
				<code>--html</code> escribe un informe que termina con «Lo que queda para una persona». Con
				ambos, el equipo tiene las dos mitades de la evaluación en una sola ejecución:
			</p>
			<CodeBlock
				lines={[
					{ text: "surea11y scan https://example.com/ --wcag 2.2 --html report.html --manual-checks manual-checks.html", command: true },
				]}
			/>
			<ul>
				<li>
					<strong>Para qué estándar:</strong> el analizado. El perfil de un pack da ese estándar y
					versión, con su propia numeración, cuando el pack da procedimientos. Si no, es WCAG, en la
					versión y el nivel de <code>--wcag</code> y <code>--wcag-level</code>, o del objetivo de{" "}
					<code>--profile</code>, y WCAG 2.2 A y AA por defecto. Con varios{" "}
					<code>--profile</code>, una hoja de trabajo por estándar y versión.
				</li>
				<li>
					<strong>En qué idioma:</strong> el de <code>--locale</code>. Una ruta que termina en{" "}
					<code>.md</code> escribe Markdown en su lugar, con una tarea por comprobación.
				</li>
				<li>
					<strong>Varias páginas:</strong> una hoja de trabajo por página, numeradas como las de{" "}
					<code>--html</code>, cada una titulada con su página, para que los resultados de cada
					página queden separados.
				</li>
			</ul>
			<p>
				Nunca cambia el código de salida. Abre la hoja de trabajo desde el disco, registra cada
				resultado y notas, y descárgalos como JSON, con el resultado de cada criterio agregado a
				partir de sus comprobaciones, o como CSV.
			</p>

			<h2 id="procedures">Procedimientos, sin análisis</h2>
			<p>
				<code>surea11y procedures</code> escribe cómo evalúa una persona a mano cada requisito de un
				estándar, sin análisis: una referencia para leer, o una hoja de trabajo para completar (
				<code>--checklist</code>), en HTML, Markdown o JSON.
			</p>
			<CodeBlock
				lines={[
					"# How to assess every WCAG 2.2 A and AA criterion, as a page",
					{ text: "surea11y procedures --wcag 2.2 --wcag-level AA -o wcag-22-aa.html", command: true },
					"",
					"# A worksheet for a manual audit, titled for it",
					{ text: 'surea11y procedures --wcag-level AA --checklist --title "Audit: example.com" -o audit.html', command: true },
					"",
					"# Only what no rule decides in full, as Markdown for a repository",
					{ text: "surea11y procedures --wcag-level AA --automation manual,partial -o left-to-a-person.md", command: true },
					"",
					"# What needs a screen reader, for a session with a person who uses one",
					{ text: "surea11y procedures --wcag-level AA --tools screen-reader -o screen-reader-session.html", command: true },
					"",
					"# One criterion, in French, with the steps a scan's questions give",
					{ text: "surea11y procedures 1.4.12 --locale fr --variants -o 1.4.12.html", command: true },
					"",
					"# A pack's standard, under its own numbers",
					{ text: "surea11y procedures --pack @surea11y/pack-en301549 --profile en301549-v4.1.1 --checklist -o en-301-549.html", command: true },
				]}
			/>
			<dl>
				<dt><code>--standard</code> y <code>--standard-version</code></dt>
				<dd>Nombran el estándar de un pack por clave y versión.</dd>
				<dt><code>--rules</code></dt>
				<dd>Conserva solo lo que prueban algunas reglas.</dd>
				<dt><code>--no-record</code></dt>
				<dd>Da una hoja de trabajo sin nada que registrar.</dd>
				<dt><code>--json</code></dt>
				<dd>Da los datos en lugar de una página.</dd>
			</dl>
			<p>
				Las opciones de un análisis son aquí un error de uso, ya que son de <code>scan</code>.
				Consulta <a href={`${cliDocs}#procedures-how-to-assess-by-hand`}>la referencia de la CLI</a>{" "}
				en GitHub para ver todas las opciones.
			</p>

			<h2 id="time-budget">Un presupuesto de tiempo</h2>
			<p>
				Una página grande, o un paso de CI con límite de tiempo, puede acotar el análisis de cada
				página con <code>--time-budget &lt;ms&gt;</code> (<code>@surea11y/cli</code> 1.7.0 y
				posteriores). Cuando el análisis de una página ha gastado ese tiempo, no empieza más reglas.
				Una regla ya empezada termina, y el resto se queda fuera.
			</p>
			<ul>
				<li>
					El presupuesto cuenta el análisis en sí, no la carga de la página. Con{" "}
					<code>--browser</code> cuenta también la obtención de las hojas de estilo que la página no
					puede leer, que puede llevarse la mitad.
				</li>
				<li>
					Cada página, y cada análisis de <code>--width</code> o <code>--color-scheme</code>, tiene
					el presupuesto entero.
				</li>
			</ul>
			<CodeBlock lines={[{ text: "surea11y scan https://example.com/ --browser --time-budget 20000", command: true }]} />
			<p>
				Un análisis cortado nunca es un análisis limpio, porque las reglas que no empezaron no
				comprobaron nada. Sale con <code>2</code>, no escribe ningún informe y nombra lo que no se
				ejecutó.
			</p>
			<p>
				Con <code>--allow-incomplete</code> es un aviso, y la ejecución sigue con lo que sí se
				ejecutó. El código de salida depende de los hallazgos de esas reglas, y los informes dicen
				que el análisis quedó incompleto. Un análisis en el que no se ejecutó ninguna regla sigue
				saliendo con <code>2</code>. Consulta{" "}
				<a href="/configuration/engine-options/#a-time-budget-timebudgetms">Un presupuesto de tiempo</a>{" "}
				en Opciones del motor.
			</p>

			<h2 id="compact-results">Resultados compactos</h2>
			<p>
				<code>--compact</code> reduce cada resultado <code>pass</code> y <code>notApplicable</code>{" "}
				a su regla, su resultado y su tipo (<code>engineOptions.output.detail: 'findings'</code>).
				Eso da un <code>--json</code> más pequeño, para un resultado que se guarda como artefacto de
				CI. El resumen, el código de salida, la línea base y los informes HTML, SARIF y JUnit son los
				mismos que sin él.
			</p>
			<CodeBlock lines={[{ text: "surea11y scan ./dist/index.html --compact --json > result.json", command: true }]} />

			<h2>Códigos de salida y limitaciones</h2>
			<p>
				<code>cantTell</code> no afecta al código de salida salvo que pases{" "}
				<code>--fail-on-lean</code>.
			</p>
			<dl>
				<dt><code>0</code></dt>
				<dd>No se han encontrado fallos.</dd>
				<dt><code>1</code></dt>
				<dd>
					Al menos un resultado <code>fail</code> en alguna página o, analizando con{" "}
					<code>--baseline</code>, al menos uno <em>nuevo</em>. Es el caso que condiciona CI.{" "}
					<code>--fail-on-severity</code> solo cuenta los de su nivel o más. Consulta{" "}
					<a href="/conformance/baseline/">Baseline / allowlist</a> para saber qué cuenta como
					"conocido" frente a "nuevo".
				</dd>
				<dt><code>2</code></dt>
				<dd>
					Un error de uso o de análisis, o un análisis que no habría comprobado nada o menos de lo
					pedido. Los casos se enumeran a continuación.
				</dd>
			</dl>
			<p>Un análisis sale con <code>2</code> cuando:</p>
			<ul>
				<li>
					una lista <code>--rules</code>/<code>--tags</code> no nombra ninguna regla ni etiqueta
					conocida;
				</li>
				<li>un selector <code>--context</code> no coincide con nada;</li>
				<li>una regla personalizada o un pack no se ejecutó;</li>
				<li>
					un <code>--profile</code> no se aplicó (con varios, uno no se ejecutó, salvo con{" "}
					<code>--allow-profiles-not-run</code>);
				</li>
				<li>
					su <code>--time-budget</code> lo cortó (salvo con <code>--allow-incomplete</code>).
				</li>
			</ul>
			<p>
				Un archivo de <code>--baseline</code> o de <code>--migrate-baseline</code> con una entrada
				que no lo es (<code>null</code>, sin <code>ruleId</code>, un <code>selector</code> que no es
				una cadena) sale con <code>2</code> antes del análisis, nombrando el archivo y la entrada (
				<code>@surea11y/cli</code> 1.6.0 y posteriores).
			</p>
			<p>
				Una baseline escrita por la versión menor anterior sigue coincidiendo con los hallazgos
				cuyos códigos de motivo cambiaron desde entonces.{" "}
				<code>--migrate-baseline baseline.json</code> la reescribe con los códigos nuevos. Consulta{" "}
				<a href="/conformance/baseline/#upgrading">Actualizar de versión</a>.
			</p>
			<h3>Limitaciones</h3>
			<p>
				Sin <code>--browser</code>, la CLI solo lee <strong>HTML estático</strong>: un archivo local,
				o el cuerpo sin procesar de un GET HTTP(S). Nunca ejecuta el JavaScript de la página.
			</p>
			<p>
				Ningún modo hace clic, escribe ni inicia sesión. Para contenido que solo aparece después de
				eso, usa una de las integraciones (<code>bindings</code>), o llama al motor directamente
				contra un navegador que controles tú. Consulta el Patrón 2 de{" "}
				<a href={`${core}/docs/INTEGRATION.md`}><code>INTEGRATION.md</code></a>, la guía de
				integración en GitHub.
			</p>
			<h3>Más</h3>
			<p>
				<a href={cliDocs}><code>docs/CLI.md</code></a>, en GitHub, tiene la referencia completa de
				flags, el contrato de reglas personalizadas, los packs y recetas de CI. Para plantillas de
				pipeline de CI, consulta <a href="/configuration/ci-integration/">Integración con CI</a>.
			</p>
		</>
	);
}
