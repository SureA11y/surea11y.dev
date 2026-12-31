import React from "react";
import { CodeBlock } from "./design-system/core/CodeBlock.jsx";

export function HtmlReportContent() {
	return (
		<>
			<p>
				Un informe HTML autocontenido que puedes abrir en un navegador después de un análisis: sin
				servidor, sin recursos externos, sin peticiones de red. Está pensado para quienes hacen
				pruebas de control de calidad (QA) o revisión manual y quieren recorrer los resultados de un
				análisis en lugar de leer JSON sin procesar o un resumen de terminal.
			</p>
			<p>
				<a href="/sample-report.html">Abre un informe de ejemplo</a> para ver uno. Es una pequeña
				página de pago analizada con los hooks de listeners y de regiones vivas, con un hallazgo en
				cada grupo y lo que el análisis deja a una persona.
			</p>
			<CodeBlock lines={[{ text: "surea11y scan ./dist/index.html --html report.html", command: true }]} />
			<p>
				Abre <code>report.html</code> directamente desde el disco. <code>--html</code> funciona
				junto a cualquier otro modo de salida. No sustituye a <code>--json</code> ni al resumen
				predeterminado: escribe un archivo adicional en la ruta que indiques.
			</p>

			<h2>Qué muestra</h2>
			<ul>
				<li id="incomplete-scan">
					<strong>Análisis incompleto</strong>: solo cuando el presupuesto de tiempo del análisis
					se agotó antes de que se ejecutaran todas las reglas que seleccionó (
					<code>engine.incomplete</code>, core 1.18.0 y posteriores; ver{" "}
					<a href="/configuration/engine-options/#a-time-budget-timebudgetms">Un presupuesto de
					tiempo</a>).
					<ul>
						<li>
							Una nota antes de todo lo demás nombra el presupuesto y las reglas (y los perfiles)
							que no se ejecutaron. Dice que nada del informe las da por superadas.
						</li>
						<li>
							La barra de metadatos las cuenta («reglas no ejecutadas»). También cuenta las hojas de
							estilo que un análisis en el navegador dejó sin leer cuando el presupuesto se agotó
							mientras las descargaba.
						</li>
					</ul>
				</li>
				<li>
					<strong>Un análisis con límite</strong> (
					<a href="/configuration/engine-options/#a-cap-on-occurrences-outputmaxoccurrencesperrule"><code>engineOptions.output.maxOccurrencesPerRule</code></a>,
					core 1.18.0 y posteriores): el total de la barra de metadatos cuenta las ocurrencias que
					quedaron fuera, y un chip dice cuántas no se listan. La primera tarjeta de una regla
					también las cuenta y dice «+N más, sin listar».
				</li>
				<li>
					<strong>Cabecera</strong>: un titular en lenguaje llano ("N de M comprobaciones aplicables
					pasaron") y una barra apilada desglosada por resultado (<code>fail</code>/
					<code>cantTell</code>/<code>pass</code>/<code>notApplicable</code>). Su leyenda da un
					icono, una etiqueta y un recuento para cada uno, así que el estado nunca depende solo del
					color.
					<p>
						Cuando ninguna regla falló y alguna se aplicó, una nota bajo el titular dice que eso no
						afirma que la página sea conforme. Nombra lo que una persona aún comprueba:
					</p>
					<ul>
						<li>los hallazgos que necesitan revisión;</li>
						<li>el uso con teclado;</li>
						<li>cómo lee la página un lector de pantalla;</li>
						<li>el propio contenido.</li>
					</ul>
				</li>
				<li>
					<strong>Vale la pena revisar</strong>: una tarjeta por regla con ocurrencias{" "}
					<code>fail</code> o <code>cantTell</code>, no una por ocurrencia. Una regla con muchas
					ocurrencias idénticas es una sola cosa que merece atención, no muchas. Cada tarjeta
					muestra:
					<ul>
						<li>la gravedad de la regla y su(s) chip(s) de SC de WCAG;</li>
						<li>
							cuando la regla gradúa sus hallazgos, la gravedad propia del hallazgo representativo y
							por qué la tiene (su{" "}
							<a href="/results-reports/output-schema/#severity-per-finding"><code>severityBasis</code></a>);
						</li>
						<li>
							en un análisis de varios perfiles, lo que hace de ella cada perfil, sus{" "}
							<code>verdicts</code> («wai-aria-1.2: No superada» junto a «wcag22-aa: Requiere
							revisión»);
						</li>
						<li>una ocurrencia representativa;</li>
						<li>el recuento total de ocurrencias.</li>
					</ul>
					<p>
						Las reglas que fallan van primero. Les siguen los hallazgos que necesitan revisión, en
						tres grupos, tal como los clasifica <code>reviewGroupOf(check, occurrence)</code> de{" "}
						<code>@surea11y/core</code>, para que una herramienta que ordena una cola de revisión la
						ordene igual:
					</p>
					<dl>
						<dt>«Probable fallo: confírmelo»</dt>
						<dd>Los indicios apuntan a un fallo.</dd>
						<dt>«Probablemente cumple: confírmelo»</dt>
						<dd>Los indicios apuntan a que cumple.</dd>
						<dt>«Lo debe revisar una persona»</dt>
						<dd>Solo una persona puede juzgarlo.</dd>
					</dl>
					<p>
						Cada tarjeta de los dos primeros grupos dice por qué tiende hacia ese lado (el{" "}
						<a href="/results-reports/output-schema/#leans"><code>lean</code></a> de la
						ocurrencia). Una regla cuyos hallazgos tienden hacia lados distintos tiene una tarjeta
						en cada grupo.
					</p>
					<p>
						Cada una de estas tarjetas tiene una sección «Cómo comprobarlo», contraída por defecto.
						Da los pasos para responder la pregunta, y qué cumple y qué falla (el{" "}
						<a href="/results-reports/output-schema/#how-to-check"><code>howToCheck</code></a> de
						la ocurrencia).
					</p>
					<p>
						Las comprobaciones habituales de imágenes y contraste comparten hasta seis tarjetas, una por tarea, en lugar de las de sus reglas (core 1.22 y posteriores). Cada una enumera lo que hay que mirar, hasta 100 líneas: una imagen con su descripción, o un texto con lo que tiene detrás. Una línea sobre las tarjetas dice cuántas preguntas hay y a cuántos elementos afectan. Consulta <a href="/results-reports/output-schema/#checks-as-tasks">Comprobaciones por tareas</a>.
					</p>
					<p>
						Dentro de cada grupo, primero la más grave (de crítica a menor). Con la misma gravedad,
						primero la que tiene más ocurrencias. La lista se limita a las 24 reglas de mayor
						prioridad, con una nota de desbordamiento a partir de ahí.
					</p>
					<p>
						Una regla que no terminó (lanzó una excepción) también recibe una tarjeta, que lo indica
						junto con su error, ya que la página no se comprobó con ella.
					</p>
					<p>
						Una regla con un enlace de ayuda <code>http(s)</code> (<code>meta.helpUrl</code>,
						incluido el de una regla personalizada) recibe en su tarjeta un enlace "
						<span lang="en">How to fix &lt;rule&gt;</span>". Una regla sin él enlaza el documento{" "}
						<span lang="en">Understanding</span> del criterio de WCAG que comprueba ("
						<span lang="en">Understanding 1.1.1 Non-text Content</span>").
					</p>
					<p>
						Ese enlace nombra el criterio en el idioma del informe («Comprender 1.1.1 Contenido no
						textual») donde los diccionarios de procedimientos de core traducen su título. El título
						propio de una versión anterior (el «<span lang="en">Parsing</span>» de WCAG 2.1), o
						cualquier título en el <code>surea11y.report.js</code> del navegador, queda en inglés,
						marcado con <code>lang="en"</code> en un informe en otro idioma.
					</p>
				</li>
				<li>
					<strong>Frames</strong>: solo para un resultado entre frames (
					<code>runa11yCoreAcrossFrames</code>, o el <code>.frames(true)</code> de una integración).
					Las tarjetas anteriores son las de la propia página, y el resto del informe describe la
					propia página.
					<ul>
						<li>
							Esta sección tiene un encabezado por frame, nombrado por su ruta: los selectores de los
							elementos frame que llevan hasta él.
						</li>
						<li>Debajo van el título y la URL del frame y sus tarjetas.</li>
						<li>Un frame que no respondió muestra "Not scanned" y el motivo.</li>
					</ul>
				</li>
				<li>
					<strong>Lo más cerca del límite</strong>: se muestra cuando el análisis tiene márgenes (
					<a href="/results-reports/output-schema/#margin"><code>margin</code> en un resultado de comprobación</a>).
					Una fila por cada regla cuyo elemento aprobado más cercano quedó cerca de su umbral:
					dentro de la banda de la regla, como el 10 % de una razón de contraste, como indica la
					nota sobre la tabla.
					<ul>
						<li>Cada fila da su valor aprobado más cercano, el límite, el margen que queda y el elemento.</li>
						<li>Los píxeles se redondean a enteros, con «menos de 1 px» por debajo de uno; las razones muestran dos decimales.</li>
					</ul>
					<p>
						Una regla que pasó con poco margen es una que un pequeño cambio puede convertir en un
						fallo.
					</p>
				</li>
				<li>
					<strong>Resumen por WCAG</strong>: agrupado por nivel de conformidad (A / AA / AAA),
					obtenido directamente de los resultados agregados compuestos <code>rulesResults[]</code>{" "}
					propios del motor (ver{" "}
					<a href="/conformance/wcag-mapping/">Mapeo de conformidad con WCAG</a>). Una fila por
					Criterio de Éxito, con:
					<ul>
						<li>
							los requisitos de cada otro estándar del <code>standards</code> del resultado a los que
							se asocian sus reglas, como la cláusula de EN 301 549 que lo reformula, cuando la hay y
							el análisis pidió cláusulas de EN 301 549;
						</li>
						<li>su resultado;</li>
						<li>un desglose de aprobado/fallido/necesita revisión/n.a.;</li>
						<li>qué reglas atómicas contribuyeron, incluida una regla personalizada asociada al criterio.</li>
					</ul>
					<p>
						El desglose lleva una línea «Comprobado en parte» en dos casos (ver{" "}
						<a href="/results-reports/output-schema/#partly-checked">Un criterio comprobado en
						parte</a>):
					</p>
					<ul>
						<li>
							las reglas del criterio solo comprueban parte de lo que pide, así que una persona
							comprueba el resto: «Comprobado en parte: sus comprobaciones cubren solo una parte de
							este criterio, y el resto lo comprueba una persona»;
						</li>
						<li>
							el análisis seleccionó solo algunas de sus reglas: «Comprobado en parte: 1 de 2
							comprobaciones no se seleccionó para este análisis».
						</li>
					</ul>
					<p>
						Son datos reales del motor, no una agrupación inventada: el mismo resultado agregado que
						obtendrías del <code>rulesResults</code> del JSON sin procesar.
					</p>
				</li>
				<li>
					<strong>Resultado agregado propio de un estándar</strong>: solo cuando el análisis ejecutó
					las reglas de un estándar que tiene sus propios resultados agregados (su perfil, o{" "}
					<code>engineOptions.optInRules</code>). Hay una tabla por estándar, y por versión de él
					cuando un análisis de varios perfiles juzgó la página con dos (EN 301 549 V3.2.1 con
					V4.1.1, cada una nombrada por su versión). Cada fila es un resultado agregado, con:
					<ul>
						<li>la redacción del estándar;</li>
						<li>los requisitos de las reglas que decidieron el resultado;</li>
						<li>el desglose;</li>
						<li>las reglas que contribuyeron.</li>
					</ul>
					<p>
						Esto cubre el estándar de un <a href="/configuration/packs/">pack</a> y la lista de
						comprobación de un pack, cuyos elementos son sus resultados agregados.
					</p>
					<p>
						Cada uno de esos estándares figura en el <code>standards</code> del resultado, así que
						un resultado guardado se muestra igual dondequiera que se genere. Cuando esa lista falta
						o está dañada, el informe lo indica encima del resumen por WCAG.
					</p>
				</li>
				<li id="whats-left-for-a-person">
					<strong>Lo que queda para una persona</strong> (core 1.15.0 y posteriores): lo que el
					análisis no puede decidir en los requisitos que evalúan sus reglas. Enumera cada requisito
					del estándar analizado con una comprobación que ninguna regla decide por completo. Al lado
					de cada uno va su resultado en el análisis: «Análisis: No superada», «Análisis: Superada»
					o «Ninguna regla lo comprueba». Debajo, contraídas por defecto, van esas comprobaciones,
					cada una con:
					<ul>
						<li>qué evalúa;</li>
						<li>cuánto de ella deciden las reglas;</li>
						<li>las herramientas que necesita;</li>
						<li>los pasos;</li>
						<li>
							qué cumple y qué falla (los{" "}
							<a href="/conformance/procedures/">Procedimientos de prueba</a> de core).
						</li>
					</ul>
					<p>
						Una frase encima dice cuántas comprobaciones y requisitos hay. También dice que un
						requisito cuyas reglas se superan todas solo se cumple cuando también se superan sus
						comprobaciones.
					</p>
					<p>
						El estándar es WCAG, en la versión a la que apuntó el análisis y los niveles de los que
						informó. Cuando el análisis ejecutó el perfil de un pack y el pack, pasado en{" "}
						<code>options.packs</code>, da procedimientos, es el estándar de ese pack, con su propia
						numeración. Un análisis de varios perfiles tiene una parte por cada estándar y versión.
					</p>
					<p>
						Una nota debajo dice cómo hacer con ellas una hoja de trabajo, para registrar un
						resultado de cada una: <code>renderProcedures</code>, o el{" "}
						<code>--manual-checks</code> de la CLI. La sección se genera en Node; el informe del
						navegador (<code>surea11y.report.js</code>) no la tiene.
					</p>
				</li>
				<li>
					<strong>Datos técnicos completos</strong> (contraído por defecto): una tarjeta resumen
					(mosaicos por resultado) y una tabla con búsqueda y paginada de cada ocurrencia individual
					de todo el análisis, filtrable por resultado. Un hallazgo que necesita revisión y tiene
					tendencia la muestra bajo su resumen («Probable fallo: …»), y la búsqueda la encuentra.
					Cuando la tabla no muestra ninguna ocurrencia, contiene una fila que lo dice: el análisis
					no registró ninguna, o los filtros las ocultan todas.
				</li>
			</ul>

			<h3>Elementos en árboles shadow</h3>
			<p>
				Un elemento dentro de un árbol shadow se localiza por los selectores de sus hosts shadow
				y luego el suyo propio, unidos con <code>{" >>> "}</code>:{" "}
				<code>{"html > body > main > x-card >>> button"}</code>. Las tarjetas, la tabla de márgenes
				y la tabla de ocurrencias lo muestran así, igual que{" "}
				<a href="/results-reports/sarif-report/#field-mapping">SARIF</a> y{" "}
				<a href="/results-reports/junit-report/#outcomes">JUnit</a>.
			</p>

			<h3>Color y reorganización</h3>
			<p>
				El informe sigue el esquema de color del lector, y su propio texto cumple WCAG 1.4.3 en
				ambos. Cada color de estado tiene al menos 4,5:1 sobre su chip y su mosaico, y las propias
				reglas de contraste del motor pasan en el informe renderizado en modo claro y oscuro.
			</p>
			<p>
				El informe se reorganiza a 320 px CSS (WCAG 1.4.10): la página nunca se desplaza en
				horizontal. Una tabla más ancha que la ventana se desplaza dentro de su propia caja. Esa
				caja es una región con el nombre del encabezado de la tabla y recibe el foco del teclado,
				así que se puede desplazar con las flechas.
			</p>

			<h3>La barra de metadatos</h3>
			<p>La barra de metadatos bajo la cabecera lleva:</p>
			<ul>
				<li>el recuento de reglas y el recuento de ocurrencias;</li>
				<li>la etiqueta del motor y la versión del esquema;</li>
				<li>
					los packs con los que se ejecutó el análisis, cuando ejecutó alguno (
					<code>engine.packs</code>), cada uno por su nombre y su versión, como{" "}
					<code>@surea11y/pack-en301549 1.5.0</code>;
				</li>
				<li>la versión de WCAG a la que apuntó el análisis;</li>
				<li>
					el <code>engineOptions.profile</code> que usó, si hubo uno: cada perfil de un análisis
					de varios, unidos con <code>+</code>, y los que no se ejecutaron;
				</li>
				<li>
					junto al perfil, la ley bajo la que se evalúa, cuando el perfil de un pack nombra una
					(core 1.16.0 y posteriores);
				</li>
				<li>las etiquetas de reglas opcionales que añadió <code>engineOptions.optInRules</code>, si añadió alguna;</li>
				<li>las condiciones en que se renderizó la página;</li>
				<li>el idioma al que se resolvió el análisis.</li>
			</ul>
			<p>
				Las condiciones son el viewport (con la relación de píxeles del dispositivo cuando no es
				1), el esquema de color, y las fuentes web cuando aún se estaban cargando. Un análisis sin
				diseño, en jsdom, lo indica en su lugar. Un hallazgo que depende del diseño puede aparecer y
				desaparecer con el ancho del viewport, así que el chip indica qué ancho describe el informe.
			</p>

			<h3>Idioma</h3>
			<p>
				El mecanismo de reserva de idioma es por cadena de texto e invisible en el propio texto. Así
				que <strong>un informe solicitado en un idioma que el motor no soporta se lee como uno en
				inglés normal</strong>. El chip nombra el idioma solicitado junto al resuelto cuando ambos
				difieren. Ver <a href="/configuration/locales/">Configuración regional</a>.
			</p>
			<p>
				Toda la página está escrita en el idioma al que se resolvió el análisis: encabezados,
				columnas de tabla, nombres de resultados y gravedades, el titular, el paginador y el formato
				de fecha. <code>&lt;html lang&gt;</code> nombra ese idioma. Los códigos de resultado de los
				filtros de ocurrencias (<code>fail</code>, <code>cantTell</code>, …) se mantienen tal cual,
				porque son los valores que un lector busca en el resultado JSON.
			</p>
			<p>
				Un caso conserva las etiquetas en inglés: un análisis en un idioma que el motor no incluye,
				ejecutado con un diccionario <code>engineOptions.messages</code> propio. Ese diccionario no
				forma parte del resultado, así que el informe no puede leer etiquetas de él. Sus hallazgos
				se marcan entonces con su propio idioma (<code>lang="nl"</code>, por ejemplo), para que un
				lector de pantalla los lea con la voz adecuada.
			</p>

			<h3>Resultados compactos</h3>
			<p>
				Un resultado compacto (<code>engineOptions.output.detail: 'findings'</code>, ver{" "}
				<a href="/results-reports/output-schema/#top-level-result">Esquema de salida</a>) se lee
				como el resultado completo que representa, así que se informa igual.
			</p>

			<h2>Uso como biblioteca</h2>
			<CodeBlock
				lang="js"
				lines={[
					"const { renderHtmlReport } = require('@surea11y/core/report');",
					"const { runDomRulesInPage } = require('@surea11y/core');",
					"",
					"const result = runDomRulesInPage(url, null, {}, null);",
					"const html = renderHtmlReport(result, { title: 'My scan report' });",
					"",
					"require('fs').writeFileSync('report.html', html);",
				]}
			/>
			<p>
				<code>renderHtmlReport(result, options)</code> devuelve una cadena y{" "}
				<strong>nunca toca el sistema de archivos por sí misma</strong>. El flag{" "}
				<code>--html</code> de la CLI es el que escribe.
			</p>
			<p>
				La página se fecha con el <code>timestamp</code> del resultado (se establece con{" "}
				<code>engineOptions.timestamp</code>), mostrado en UTC, así que el mismo resultado siempre
				genera la misma página. Un resultado sin él se fecha con el momento en que se genera.
			</p>
			<dl>
				<dt><code>options.title</code></dt>
				<dd>
					Opcional. Por defecto, el título propio del idioma del informe:{" "}
					<code>"Informe de análisis de surea11y"</code> en español.
				</dd>
				<dt><code>options.packs</code></dt>
				<dd>
					La lista de packs que ejecutó el análisis (<code>engineOptions.packs</code>), cuando
					ejecutó alguno. Con los packs, «Lo que queda para una persona» sigue también el estándar
					de un pack cuando el análisis ejecutó su perfil.
				</dd>
				<dd>
					En Node, el informe añade los pasos de «Cómo comprobarlo» a los hallazgos sin decidir que
					llegan sin ellos. Siempre añade los de una regla de core y los de la regla base de una
					variante. Añade los pasos propios de una regla de un pack (su <code>meta.review</code>,
					en inglés, o como los traduzcan los diccionarios de su pack) solo cuando recibe los packs.
					Ver{" "}
					<a href="/configuration/packs/#review-steps">Cómo comprueba una persona un <code>cantTell</code></a>.
				</dd>
				<dd>
					En el navegador (<code>surea11y.report.js</code>), el informe muestra los pasos que el
					resultado ya lleva.
				</dd>
				<dt><code>options.manualChecks</code></dt>
				<dd><code>options.manualChecks: false</code> deja fuera «Lo que queda para una persona».</dd>
			</dl>

			<h3>Cómo se leen las opciones</h3>
			<p>En core 1.18.0 y posteriores:</p>
			<ul>
				<li>
					<code>manualChecks</code> dado como lo escribe una línea de comandos o una variable de
					entorno (<code>'false'</code>, <code>'0'</code>, <code>0</code>, <code>'true'</code>,{" "}
					<code>'1'</code>, <code>1</code>) se lee como tal, con un aviso.
				</li>
				<li>Un <code>title</code> numérico se escribe como texto, con un aviso.</li>
				<li>
					Un valor que no se puede leer (un <code>BigInt</code>, un objeto) lanza un{" "}
					<code>TypeError</code>.
				</li>
				<li>
					Con <code>options.strictOptions: true</code>, un <code>manualChecks</code> distinto de{" "}
					<code>true</code> o <code>false</code>, o un <code>title</code> que no sea una cadena,
					también lanza un <code>TypeError</code>.
				</li>
				<li>Las opciones <code>null</code> equivalen a no dar opciones.</li>
				<li>
					Una clave que el informe no lee y que parece una errata de una que sí lee (
					<code>titel</code>) se ignora con un <code>console.warn</code> que nombra la opción a la
					que se refería. Un análisis avisa igual sobre <code>engineOptions</code>; ver{" "}
					<a href="/configuration/engine-options/#catching-mistakes-in-the-options-strictoptions">Detectar
					errores en las opciones</a>.
				</li>
			</ul>

			<h2>Alcance</h2>
			<p>
				<strong>Esto es un informe de un solo análisis: una instantánea puntual, no un panel que
				siga resultados a lo largo de muchos análisis en el tiempo.</strong>
			</p>
			<p>
				Seguir resultados a lo largo de muchas ejecuciones es un asunto aparte, más amplio, y no
				forma parte de esta herramienta. Conserva el JSON de cada análisis y compáralo tú mismo, o
				envía SARIF a un panel que ya se encargue del historial. Ver{" "}
				<a href="/results-reports/sarif-report/">Informe SARIF</a>.
			</p>
		</>
	);
}
