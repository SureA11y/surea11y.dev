import React from "react";
import { DataTable } from "./design-system/data/DataTable.jsx";

const core = "https://github.com/SureA11y/core/blob/main";

const remedyRows = [
	{
		id: "interaction",
		situation: "El contenido aparece solo tras un clic, un hover o una carga de datos",
		remedy: "Lleva tú mismo la página a ese estado y luego analízala. Analiza cada estado que importe.",
	},
	{
		id: "layout",
		situation:
			"Una comprobación necesita diseño: tamaño del objetivo, espaciado del texto, contraste frente a lo que se pinta bajo el texto",
		remedy: (
			<>
				Analiza en un navegador real. jsdom no tiene diseño (el{" "}
				<code>engine.environment.layout</code> del resultado es <code>false</code>), así que estas
				reglas miden menos ahí o informan <code>notApplicable</code>, como indican las secciones
				siguientes.
			</>
		),
	},
	{
		id: "keyboard",
		situation: "Un requisito trata del manejo con teclado, como una trampa de teclado",
		remedy: "Pruébalo con un teclado. Ningún análisis lo cubre.",
	},
	{
		id: "canttell",
		situation: (
			<>
				Un resultado es <code>cantTell</code>
			</>
		),
		remedy: (
			<>
				Sigue los pasos de <code>howToCheck</code> de la ocurrencia y decídelo a mano.{" "}
				<code>uncertainty</code> dice qué faltaba, y <code>lean</code> hacia dónde apunta la
				evidencia de la página (consulta el{" "}
				<a href="/results-reports/output-schema/#how-to-check">esquema de salida</a>).
			</>
		),
	},
	{
		id: "responsive",
		situation: "La página es adaptable",
		remedy: "Analiza con cada ancho que te importe.",
	},
	{
		id: "differ",
		situation: "Dos ejecuciones de la misma página difieren",
		remedy: (
			<>
				Compara <code>engine.version</code> y <code>engine.environment</code> (viewport, fuentes e
				imágenes aún cargando), y recarga la página entre análisis.
			</>
		),
	},
	{
		id: "no-failures",
		situation: "Un análisis no informa de fallos",
		remedy: (
			<>
				Eso no es una declaración de conformidad. Consulta{" "}
				<a href="/conformance/wcag-mapping/">Mapeo de conformidad con WCAG</a>.
			</>
		),
	},
];

export function KnownLimitationsContent() {
	return (
		<>
			<p>
				Qué no evalúa el motor, qué depende de dónde se ejecuta un análisis (jsdom, un navegador o
				los propios scripts de la página) y qué necesita la revisión de una persona. Léelo antes de
				confiar en un resultado sin hallazgos.
			</p>
			<p>
				Algunos puntos son decisiones de diseño, cada una con su razonamiento. Cada uno indica qué
				no puede establecer un análisis y, cuando lo hay, qué hacer al respecto.
			</p>

			<h2>Qué hacer al respecto</h2>
			<DataTable
				label="Qué hacer con cada limitación"
				rowKey="id"
				columns={[
					{ key: "situation", label: "Si…", width: "40%" },
					{ key: "remedy", label: "Entonces…" },
				]}
				rows={remedyRows}
			/>
			<p>Las secciones siguientes dan las razones.</p>

			<h2 id="outside-what-one-scan-can-see">Fuera de lo que un análisis puede ver</h2>
			<p>
				Un análisis lee la página en un momento, en un estado y en un viewport: el DOM, sus estilos
				calculados y, en un navegador real, su diseño. No usa la página como lo hace una persona. No
				la recorre con un teclado, no abre sus menús, no espera a sus datos ni cambia su tamaño.
			</p>
			<p>
				En un navegador, algunas reglas enfocan un elemento o añaden una hoja de estilo mientras dura
				su comprobación, y lo restablecen. Consulta{" "}
				<a href="#rules-that-change-the-page">
					Comprobaciones que modifican la página, en un navegador
				</a>
				.
			</p>
			<p>
				Los puntos de aquí necesitan interacción en el tiempo, así que otra regla no puede
				cubrirlos. Necesitan una prueba de interacción o una persona.
			</p>
			<dl>
				<dt>Detección de trampas de teclado (WCAG 2.1.2)</dt>
				<dd>
					Requiere mover el foco por la página y observar dónde termina, algo que ninguna lectura
					única del DOM puede hacer. Nada en el marcado estático la sustituye.
				</dd>
				<dd>
					Se ha definido el alcance de una técnica que funcionaría, pero no está implementada.
					Consulta la sección sobre trampas de teclado de{" "}
					<a href={`${core}/docs/ACT_RULE_MAPPING.md#keyboard-trap-detection-scoping-notes`}>
						<code>ACT_RULE_MAPPING.md</code>
					</a>
					, en GitHub. Un análisis no explora las interacciones del usuario ni los estados a los que
					llevan. Ninguna de las comprobaciones que modifican la página brevemente mueve el foco por
					ella como lo haría la detección de trampas.
				</dd>

				<dt>Aplicar zoom a la página (WCAG 1.4.4, 1.4.10)</dt>
				<dd>
					El motor no aplica zoom a la página ni cambia el tamaño del viewport.{" "}
					<code>reflow-horizontal-scroll</code> y <code>resize-text-content-loss</code> miden una
					página maquetada a 320 y 640 píxeles CSS de ancho, y solo cuando se analiza a ese ancho.
					Consulta <a href="#reflow">Reflujo</a> y{" "}
					<a href="#resize-text">Cambio de tamaño del texto</a>. Si ahí se pierde contenido o una
					función lo sigue decidiendo una persona.
				</dd>

				<dt>Estado dinámico o posterior a la interacción</dt>
				<dd>
					Todo lo que solo existe después de un clic, un hover o una carga de datos asíncrona es
					invisible para un análisis del DOM <em>actual</em> de la página: el contenido de un modal,
					las opciones de un desplegable, los mensajes de error de validación de un formulario.
				</dd>
				<dd>
					Si tu framework lo renderiza de forma anticipada, incluso fuera de pantalla u{" "}
					<code>hidden</code>, es analizable. Si solo existe tras la interacción, produce esa
					interacción tú mismo antes de analizar: haz clic en el botón y <em>luego</em> analiza.
				</dd>
				<dd>
					Analizar el estado abierto comprueba lo que hay en él. No comprueba si una persona que usa
					teclado o lector de pantalla puede abrirlo, usarlo y cerrarlo.
				</dd>
			</dl>

			<h2>Dependientes del entorno: depende de cómo lo ejecutes</h2>
			<p>
				Lo que un análisis puede medir depende de dónde se ejecuta: jsdom en Node, un navegador real
				o la CLI. Esta sección cubre lo que vale para todos. Las siguientes cubren jsdom, el
				navegador, el contraste, los propios scripts de la página y el shadow DOM.
			</p>

			<h3>jsdom no tiene motor de diseño</h3>
			<p>
				jsdom, en Node y sin navegador real, no tiene maquetación CSS. Las reglas que necesitan
				geometría real informan <code>notApplicable</code> bajo jsdom puro en lugar de adivinar. La
				más destacada es <code>target-size-minimum</code> (WCAG 2.5.8), que necesita un{" "}
				<code>getBoundingClientRect()</code> real.
			</p>
			<p>
				Usa un navegador real, con Puppeteer o Playwright, para obtener resultados reales de estas
				reglas. El Patrón 2 de{" "}
				<a href={`${core}/docs/INTEGRATION.md`}>
					<code>INTEGRATION.md</code>
				</a>
				, en GitHub, muestra cómo.
			</p>

			<h3>Marcado estático y página en vivo, ya hidratada</h3>
			<p>
				La lógica de las reglas evalúa cualquier DOM que reciba. Puede ser HTML estático analizado
				por jsdom (Patrón 1) o una pestaña de navegador ya cargada e hidratada (Patrón 2, consulta{" "}
				<a href={`${core}/docs/INTEGRATION.md`}>
					<code>INTEGRATION.md</code>
				</a>
				).
			</p>
			<p>
				Pero el <code>npx @surea11y/cli scan &lt;url&gt;</code> de la CLI obtiene solo HTML
				estático, sin ejecutar JavaScript. Consulta{" "}
				<a href="https://github.com/SureA11y/cli/blob/main/docs/CLI.md">
					la documentación de la CLI
				</a>
				.
			</p>
			<p>
				Algunos widgets de framework entregan marcado renderizado en el servidor en un estado antes
				de que el JavaScript del cliente lo sincronice. Por ejemplo,{" "}
				<code>&lt;input type="checkbox" aria-checked="true"&gt;</code> se entrega antes de que el
				código del cliente establezca la propiedad nativa <code>checked</code> para que coincida
				durante la hidratación. Es un patrón común y totalmente legítimo.
			</p>
			<p>
				Un análisis de la CLI solo ve el marcado previo a la hidratación. Un análisis dentro de una
				pestaña ya cargada ve el estado posterior. Ambos pueden discrepar exactamente en esta clase
				de elemento, por razones que no tienen nada que ver con la corrección de la regla.
			</p>
			<p>
				Por eso <code>aria-checked-state-mismatch</code> está limitado a <code>manual</code>/
				<code>cantTell</code> en lugar de un <code>fail</code> estricto. Para precisión de DOM en
				vivo en esas comprobaciones, ejecuta la librería contra una página ya cargada mediante el
				Patrón 2, no la CLI de obtención estática.
			</p>

			<h3>Saber si el texto hace salto de línea requiere diseño</h3>
			<p>
				Así que los hallazgos de text-spacing en texto que no hace salto se informan para revisión.
				WCAG 1.4.12 y las reglas ACT que lo sustentan se aplican solo a texto que contiene un salto
				de línea suave, algo que un análisis estático no puede determinar.
			</p>
			<p>
				<code>avoid-inline-spacing</code> trata el texto como si hiciera salto de línea por defecto,
				así que un valor forzado ordinario por debajo de la métrica sigue fallando. Informa{" "}
				<code>cantTell</code> en su lugar donde el salto no es posible por una razón que <em>sí</em>{" "}
				es visible sin diseño:
			</p>
			<ul>
				<li>texto al que no se le permite hacer salto de línea;</li>
				<li>un elemento de ancho fijo dentro de un ancestro con desplazamiento horizontal.</li>
			</ul>
			<p>El texto que nunca hace salto de línea por otro motivo sigue informándose como fallo.</p>

			<h3>El diseño se mide en un único viewport, con las fuentes de ese momento</h3>
			<p>
				Las reglas que miden lo que dibuja el navegador valen para el viewport en el que se analizó
				la página:
			</p>
			<ul>
				<li>
					<a href="/rules/text-spacing-content-loss/">
						<code>text-spacing-content-loss</code>
					</a>
				</li>
				<li>
					<a href="/rules/target-size-minimum/">
						<code>target-size-minimum</code>
					</a>
				</li>
				<li>
					<a href="/rules/reflow-horizontal-scroll/">
						<code>reflow-horizontal-scroll</code>
					</a>
				</li>
				<li>
					<a href="/rules/resize-text-content-loss/">
						<code>resize-text-content-loss</code>
					</a>
				</li>
				<li>
					<a href="/rules/skip-link/">
						<code>skip-link</code>
					</a>
				</li>
			</ul>
			<p>
				Una página adaptable puede recortar texto, o encoger un objetivo, con un ancho y no con otro.
				Un texto medido antes de que cargue su fuente web tiene otro ancho.
			</p>
			<p>
				El resultado registra ambas cosas en <code>engine.environment</code> (consulta el{" "}
				<a href="/results-reports/output-schema/">Esquema de salida</a>). Los hallazgos de esas
				reglas repiten su viewport e indican lo que se midió: cuánto sobrepasó el texto el borde, qué
				tamaño tiene un objetivo y a qué distancia está su vecino. Así, un hallazgo que difiere entre
				ejecuciones se puede atribuir a las condiciones.
			</p>
			<p>
				Analiza con cada ancho que te importe, y espera a que la página se estabilice antes de
				analizar. <code>waitForPageReady()</code> espera al evento load, a las fuentes web y a las
				imágenes.{" "}
				<a href={`${core}/docs/INTEGRATION.md#waiting-for-the-page-before-a-scan`}>
					<code>INTEGRATION.md</code>
				</a>
				, en GitHub, muestra cómo llamarla antes de un análisis. El resultado registra en{" "}
				<code>engine.environment</code> si las fuentes o las imágenes aún estaban cargando.
			</p>

			<h3>Una hoja de estilo de otro origen no se puede leer desde la página</h3>
			<p>
				El script de una página no puede enumerar las reglas de una hoja que sirve otro origen, como
				una CDN o un servicio de fuentes. Así que <code>css-orientation-lock</code> pregunta por ella
				(<code>STYLESHEETS_NOT_READABLE</code>), y <code>css-hidden-focus</code> y{" "}
				<code>css-focus-indicator-suppressed</code> no pueden ver una regla de foco en ella.
			</p>
			<p>
				Pasa su texto en <code>engineOptions.styleSheetTexts</code>.{" "}
				<code>preloadStyleSheets()</code> descarga las que el servidor comparte (CORS). Una
				herramienta que controla el navegador puede descargar las demás desde fuera de la página.
				Consulta{" "}
				<a href={`${core}/docs/INTEGRATION.md#style-sheets-from-another-origin`}>
					<code>INTEGRATION.md</code>
				</a>
				, en GitHub.
			</p>

			<h3>El contenido oculto queda fuera por defecto</h3>
			<p>
				Quedan <strong>excluidos de la evaluación de reglas por defecto</strong>:
			</p>
			<ul>
				<li>
					<code>&lt;dialog&gt;</code> y otros elementos que oculta la hoja de estilos predeterminada
					del agente de usuario (sin atributo <code>open</code>, <code>display: none</code> según la
					especificación);
				</li>
				<li>
					cualquier otro subárbol oculto mediante <code>display:none</code>,{" "}
					<code>visibility:hidden</code>, <code>[hidden]</code> o un <code>&lt;details&gt;</code>{" "}
					cerrado;
				</li>
				<li>
					un subárbol <code>[inert]</code>. Las reglas sobre el aspecto del contenido, como el
					contraste y el espaciado del texto, siguen juzgándolo, ya que se dibuja.
				</li>
			</ul>
			<p>
				Es un valor predeterminado deliberado (<code>engineOptions.includeHiddenElements: false</code>
				), no un descuido. El contenido oculto no es alcanzable mediante tecnología de asistencia ni
				teclado hasta que se muestra, así que marcar por defecto un defecto de marcado dentro de él a
				menudo sería ruido.
			</p>
			<p>
				Define <code>engineOptions.includeHiddenElements: true</code> para evaluar igualmente
				subárboles ocultos o colapsados. Por ejemplo, para detectar una referencia de id ARIA rota
				antes de que un diálogo llegue a abrirse. Consulta{" "}
				<a href="/configuration/engine-options/">Opciones del motor</a> para conocer la opción y
				exactamente qué mecanismos de ocultación cubre.
			</p>

			<h3>
				No se informa de un <code>aria-details</code> que nombra contenido oculto
			</h3>
			<p>
				<a href="/rules/aria-valid-attr-value/">
					<code>aria-valid-attr-value</code>
				</a>{" "}
				comprueba que el id nombra un elemento, no que el elemento se muestre.
			</p>
			<p>
				Chromium deja la relación fuera de su árbol de accesibilidad mientras el elemento está oculto
				y la recupera cuando se muestra. Así que unos detalles que se abren a petición se anuncian al
				abrirse, y WCAG no pide más. Para comprobar la relación tal como la recibe la tecnología de
				asistencia, analiza la página con los detalles visibles.
			</p>

			<h3>Un análisis hecho con un diálogo modal abierto ve el diálogo, no la página</h3>
			<p>
				Un <code>&lt;dialog&gt;</code> abierto con <code>showModal()</code> vuelve inerte el resto
				del documento. Los navegadores solo exponen el diálogo a la tecnología de asistencia.
			</p>
			<p>
				Un diálogo abierto con el atributo <code>open</code> o con <code>show()</code> no es modal,
				aunque tenga <code>aria-modal="true"</code>. La página de detrás sigue siendo alcanzable, y
				el motor la juzga.
			</p>
			<p>
				El motor sigue al diálogo modal. El contenido detrás de él queda fuera de todas las reglas,
				igual que el resto del contenido oculto, y no recibe el foco. De varios diálogos modales,
				solo se juzga el superior.
			</p>
			<p>
				Las reglas sobre la estructura de la propia página informan <code>notApplicable</code>,
				porque el análisis no puede ver esa estructura:
			</p>
			<ul>
				<li>
					<a href="/rules/page-has-heading-one/">
						<code>page-has-heading-one</code>
					</a>
				</li>
				<li>
					<a href="/rules/landmark-one-main/">
						<code>landmark-one-main</code>
					</a>
				</li>
				<li>
					<a href="/rules/bypass-blocks-present/">
						<code>bypass-blocks-present</code>
					</a>
				</li>
				<li>
					<a href="/rules/region/">
						<code>region</code>
					</a>
				</li>
			</ul>
			<p>Vuelve a analizar la página con el diálogo cerrado para juzgar lo que hay detrás.</p>
			<p>
				Un modal propio, un elemento mostrado con <code>role="dialog"</code> o{" "}
				<code>role="alertdialog"</code> y <code>aria-modal="true"</code>, también deja esas reglas
				de estructura en <code>notApplicable</code>. <code>aria-modal</code> no vuelve nada inerte,
				así que todas las demás reglas siguen juzgando la página de detrás.
			</p>
			<p>
				Un modal propio sin <code>aria-modal="true"</code> solo se trata a través del{" "}
				<code>inert</code> o el <code>aria-hidden</code> que la página pone en el resto. Esos ocultan
				la página, pero no indican a las reglas de estructura que hay un diálogo abierto.
			</p>
			<p>
				Un diálogo modal dentro de un shadow root abierto cuenta como uno del documento. Uno en un
				shadow root cerrado no se puede encontrar.
			</p>
			<p>
				jsdom no tiene capa superior y no puede abrir un diálogo modal, así que con jsdom nada queda
				detrás de uno. El mismo marcado recibe los mismos veredictos que en un navegador (core 1.16.0
				o posterior).
			</p>
			<p>
				Una prueba con jsdom que sustituye <code>showModal()</code> poniendo <code>open</code> y{" "}
				<code>aria-modal="true"</code> en el diálogo pone{" "}
				<a href="/configuration/engine-options/">
					<code>engineOptions.assumeModal: true</code>
				</a>
				. Ese diálogo se toma entonces como modal.
			</p>

			<h3 id="framed-documents">Un documento mostrado en un frame no se juzga como una página propia</h3>
			<p>
				En un frame, las reglas sobre la página son <code>notApplicable</code>:
			</p>
			<ul>
				<li>
					<code>page-title-present</code>, <code>page-title-patterns</code>;
				</li>
				<li>
					<code>html-lang-attr-present</code>;
				</li>
				<li>
					<code>meta-viewport-zoom-enabled</code>, <code>meta-viewport-large</code>;
				</li>
				<li>
					<code>page-has-heading-one</code>, <code>landmark-one-main</code>,{" "}
					<code>bypass-blocks-present</code>, <code>region</code>.
				</li>
			</ul>
			<p>
				La página que rodea el frame es la que tiene el título, el idioma y las regiones de
				referencia que usan las personas. Un navegador ignora el <code>&lt;meta&gt;</code> viewport
				de un documento en un frame.
			</p>
			<p>
				Un ejecutor de pruebas que muestra la página bajo prueba en un frame propio establece{" "}
				<code>engineOptions.topLevelDocument: true</code>, para que esa página se juzgue como la
				página. <a href="/getting-started/cypress/">@surea11y/cypress</a> lo hace.
			</p>
			<p>
				<code>runa11yCoreAcrossFrames</code> lee un frame bajo <code>aria-hidden="true"</code> como
				contenido aria-hidden, y uno bajo <code>[inert]</code> como contenido inerte, en los que solo
				se juzga cómo se ve el contenido. Deja fuera un frame tras un diálogo modal abierto.
			</p>
			<p>
				Un binding que analiza los frames uno a uno establece él mismo{" "}
				<code>embeddedAriaHidden</code> y <code>embeddedInert</code>. Consulta{" "}
				<a href="/configuration/engine-options/">Opciones del motor</a>. Necesita core 1.15.0 o
				posterior.
			</p>

			<h2>Bajo jsdom</h2>
			<p>
				jsdom no calcula maquetación y tiene carencias y errores propios. Donde cambiarían un
				veredicto, el motor los rodea o pregunta en lugar de adivinar. Para una página que dependa de
				alguno de ellos, analiza en un navegador real.
			</p>

			<h3>jsdom no tiene popovers</h3>
			<p>
				Incluye la regla de HTML que oculta un <code>[popover]</code> cerrado, pero no{" "}
				<code>showPopover()</code>, y lee <code>:popover-open</code> de forma inconsistente.
			</p>
			<p>
				Cuando el DOM no tiene <code>showPopover</code>, el motor trata todo{" "}
				<code>[popover]</code> que no sea un <code>&lt;dialog&gt;</code> abierto como cerrado y
				oculto, así que su contenido no se comprueba. Un popover que el propio CSS de la página
				mantiene visible tampoco se comprueba bajo jsdom.
			</p>
			<p>
				En un navegador, el motor lee lo que se muestra. Para comprobar el contenido de un popover,
				analiza la página en un navegador con el popover abierto.
			</p>

			<h3>
				El texto de <code>content</code> de CSS no da nombre
			</h3>
			<p>
				jsdom no calcula estilos para <code>::before</code> ni <code>::after</code>. Un botón o un
				enlace cuyo único texto es generado (<code>content: "Save"</code>,{" "}
				<code>content: attr(data-label)</code>) tiene nombre en un navegador y no lo tiene bajo
				jsdom.
			</p>
			<p>
				Ahí, <code>button-name-present</code>, <code>link-name-present</code> y las demás reglas de
				nombre lo hacen fallar. Analiza esas páginas en un navegador.
			</p>

			<h3 id="jsdom-font-size">jsdom 29 y anteriores conservan el tamaño de fuente tal como está escrito</h3>
			<p>
				Un navegador informa de un tamaño de fuente calculado en px, y jsdom 31 también. jsdom 29 conserva una palabra
				clave o un <code>calc()</code> tal como está escrito.
			</p>
			<p>
				El motor lee las palabras clave con los tamaños de un navegador para un valor predeterminado
				de 16px (<code>xx-large</code> es 32px), y el <code>calc()</code> de longitudes y números.
				Así el texto grande se distingue como en un navegador.
			</p>
			<p>
				<code>larger</code> y <code>smaller</code>, que dependen del tamaño del padre, no se
				resuelven bajo jsdom 29. Ese texto se somete a la relación del texto normal, y su mensaje indica
				su tamaño como 0px. Un navegador y jsdom 31 resuelven ambos.
			</p>

			<h3>Se ignoran las hojas de estilo propias de un shadow root</h3>
			<p>
				Confirmado en jsdom 29.1.1: ni un <code>&lt;style&gt;</code> dentro de un shadow root ni sus{" "}
				<code>adoptedStyleSheets</code> llegan al estilo calculado de sus elementos. Así que bajo
				jsdom no se ven los colores, los tamaños ni el <code>display: none</code> o{" "}
				<code>visibility: hidden</code> definidos ahí.
			</p>
			<p>
				Las reglas juzgan entonces el contenido de un componente como si no tuviera estilos. El
				contraste se mide con los colores predeterminados, y el contenido que su CSS oculta se juzga
				como visible. La única excepción es el color de un enlace, que los helpers de contraste
				calculan a partir de las propias hojas del shadow root.
			</p>
			<p>Analiza en un navegador las páginas hechas con componentes web con estilos.</p>

			<h3>
				El <code>text-shadow</code> calculado depende de lo que se leyó antes
			</h3>
			<p>
				Confirmado en jsdom 29.1.1: el valor que da jsdom para un elemento puede cambiar de una
				lectura a la siguiente. Ocurre mediante cualquier propiedad de acceso y desde un{" "}
				<code>CSSStyleDeclaration</code> recién solicitado.
			</p>
			<p>
				En la mayoría de los elementos, la primera lectura es el valor declarado y una posterior un
				"sin sombra" incorrecto.
			</p>
			<p>
				En un <code>button</code>, <code>input</code>, <code>select</code> o{" "}
				<code>textarea</code> dentro de un elemento con sombra, ocurre al revés. La primera lectura
				no da sombra, y una posterior da la sombra que hereda. Un navegador nunca dibuja esa sombra:
				su propia hoja de estilo da a los controles de formulario <code>text-shadow: none</code>.
			</p>
			<p>
				El motor lee el <code>text-shadow</code> de cada elemento una vez por análisis y lo conserva
				(consulta <code>__textShadowInfoEl</code> en <code>src/core/contrast-helpers.js</code>).
				Bajo jsdom toma el de un control de formulario de las propias reglas de la página: su
				atributo style, o una regla que lo seleccione (<code>inherit</code> toma el de su padre). Sin
				ninguno de los dos, no toma ninguno.
			</p>
			<p>
				Así, un análisis lee las mismas sombras que Chromium, y un segundo análisis del mismo DOM las
				mismas que el primero. Donde no se puede leer una hoja o un selector, el valor calculado del
				control de formulario se lee como el de cualquier elemento.
			</p>
			<p>
				El error solo aparece si tú mismo lees <code>getComputedStyle(el).textShadow</code> más de
				una vez sobre el mismo elemento analizado por jsdom. Un navegador real no tiene este error.
			</p>

			<h3>Un segundo análisis del mismo DOM puede perder un estilo que sobrescribe una propiedad abreviada</h3>
			<p>
				jsdom conserva el estilo calculado de un elemento una vez leído, hasta el siguiente cambio
				del DOM. La copia que devuelve de esa caché pierde una propiedad desarrollada que sobrescribe
				una abreviada de una regla menos específica.
			</p>
			<p>
				Con <code>{"*{background:#888}"}</code> y{" "}
				<code>style="background-image:url(hero.png)"</code>, la primera lectura da la imagen y todas
				las siguientes <code>none</code>.
			</p>
			<p>
				Un análisis conserva el estilo que leyó primero, así que no se ve afectado. Pero un segundo
				análisis del mismo DOM sin cambios puede no ver la imagen, y aprobar un texto por el que el
				primero preguntó (<code>contrast-computable</code>).
			</p>
			<p>
				Analiza un parseo nuevo, o cambia el DOM entre análisis, lo que vacía la caché de jsdom.{" "}
				<code>@surea11y/core/testing</code> lo hace en su propio segundo análisis. Un navegador real
				no tiene este error.
			</p>

			<h3 id="jsdom-synchronous-loop">
				jsdom conserva cada página creada en una misma ejecución síncrona hasta que gira el bucle de
				eventos
			</h3>
			<p>
				Confirmado en jsdom 29.1.1: un <code>JSDOM</code> nuevo pone en cola su trabajo de{" "}
				<code>DOMContentLoaded</code> y <code>load</code> como tareas de promesa. Estas retienen el
				documento y su ventana hasta que se ejecutan, y solo se ejecutan cuando el código que lo creó
				cede el control. <code>window.close()</code> no las libera.
			</p>
			<p>
				Así, varios análisis seguidos en un bucle <code>for</code> simple, sin ningún{" "}
				<code>await</code> entre ellos, mantienen vivas todas las páginas. Con{" "}
				<code>runa11yCoreOnHtml</code> sobre páginas de 75 KB, son unos 80 MB por análisis, hasta que
				Node se queda sin memoria. Core no retiene nada de ello.
			</p>
			<p>
				Cede el control entre análisis,{" "}
				<code>{"await new Promise((r) => setImmediate(r))"}</code>, y la memoria se mantiene estable:
				20 análisis de la misma página se quedaron en unos 210 MB. Un ejecutor de pruebas cede el
				control entre pruebas, así que esto importa en un bucle dentro de una prueba o en un script.
			</p>

			<h3>El tiempo de análisis crece con el cuadrado de la profundidad del DOM, no con el número de elementos</h3>
			<p>
				jsdom resuelve el CSS heredado recorriendo la cadena de ancestros de un elemento en cada
				llamada a <code>getComputedStyle</code>. Una llamada por elemento cuesta O(número de
				elementos × profundidad).
			</p>
			<p>
				Medido en jsdom 29.1.1 sin código del motor involucrado: 4000 elementos en una sola cadena
				tardan 8,3s solo en <code>getComputedStyle</code>, frente a 0,25s para esos mismos 4000 como
				hermanos.
			</p>
			<p>
				El motor lee los ancestros de cada elemento hasta la raíz, una vez por análisis, aunque las
				reglas de contraste miden cada texto frente a cada fondo que tiene encima. La mayor parte del
				tiempo sigue siendo de jsdom.
			</p>
			<p>
				jsdom además resuelve un valor heredado recorriendo recursivamente los elementos de encima.
				Eso agota la pila a unos mil niveles de profundidad. El motor lee una propiedad de un
				elemento a más de 100 niveles de profundidad resolviendo primero los elementos de encima, así
				que todo análisis lee el mismo valor.
			</p>
			<p>
				Afecta a <code>runDomRulesInPage</code> y a todo lo construido sobre él, incluido{" "}
				<code>@surea11y/test-matchers</code>. Un navegador real calcula el estilo heredado de forma
				nativa y no tiene esta forma de coste. Los frameworks de componentes anidan habitualmente
				entre 100 y 300 niveles, lo cual sigue siendo cómodamente rápido. Se vuelve perceptible a
				partir de aproximadamente 1000.
			</p>

			<h3>El tiempo de análisis también crece con el tamaño de la hoja de estilo</h3>
			<p>
				jsdom calcula un estilo comparando cada regla CSS con el elemento. El motor no modifica el
				DOM durante un análisis, así que cada elemento se calcula una sola vez, pero esa vez cuesta
				O(reglas).
			</p>
			<p>
				En una página de noticias guardada (7916 elementos, 2683 reglas CSS, jsdom 29.1.1), el
				primer cálculo de 5735 elementos tarda unos 224 s de un análisis de 243 s. Ese es el coste de
				jsdom. Un navegador real calcula la misma página en una fracción de segundo.
			</p>
			<p>
				jsdom además deja sin sustituir las propiedades personalizadas, así que un color definido con{" "}
				<code>var()</code> no se puede leer ahí. Se pregunta por el texto o el fondo (
				<code>contrast-computable</code>) en lugar de medirlo. Usa un navegador real para páginas
				grandes de producción.
			</p>

			<h3 id="jsdom-contrast-asks">
				El contraste no se mide donde el fondo necesita una maquetación para situarse; se pregunta
				por el texto
			</h3>
			<p>
				jsdom no tiene geometría, y el motor no se inventa una. Consulta la política de contraste en{" "}
				<a href={`${core}/docs/RULE_AUTHORING.md#87-contrast-edge-cases`}>
					<code>RULE_AUTHORING.md</code>
				</a>
				, en GitHub.
			</p>
			<p>
				<code>contrast-computable</code> pregunta (<code>BACKGROUND_OVERLAP</code>, con{" "}
				<code>blockerNoLayout</code> y un mensaje que dice que no había maquetación que medir) por:
			</p>
			<ul>
				<li>
					El texto SVG pintado después de una forma de su <code>&lt;svg&gt;</code> que rellena o
					traza y se dibuja (no oculta por <code>display</code> ni <code>visibility</code>, como
					atributo o en CSS), incluso un <code>&lt;rect&gt;</code> que parece cubrir el texto. En un
					navegador, un <code>&lt;rect&gt;</code>, <code>&lt;circle&gt;</code> o{" "}
					<code>&lt;ellipse&gt;</code> sólido que cubre todo el texto se mide a partir de la
					maquetación.
				</li>
				<li>
					El texto cuyo propio elemento, o el elemento que le da su fondo (el ancestro más cercano
					con un fondo opaco propio), tiene un <code>::before</code> o <code>::after</code> al que
					las hojas de estilo dan contenido, una posición <code>absolute</code> o{" "}
					<code>fixed</code> y un fondo, y que no ocultan (<code>display: none</code>,{" "}
					<code>visibility: hidden</code>).
				</li>
			</ul>
			<p>
				En el segundo caso no se leen el tamaño ni los desplazamientos del pseudoelemento, así que
				una pequeña insignia en una esquina de esos elementos convierte también el texto en una
				pregunta. Un pseudoelemento en otro ancestro entre ambos no se mira. El texto anidado en un
				host superpuesto sin fondo propio se mide frente al fondo que hay detrás, lo que puede ser
				erróneo.
			</p>
			<p>En un navegador se mide la caja del pseudoelemento.</p>

			<h3 id="jsdom-link-underline">Con jsdom 29 y anteriores, la mayoría de los enlaces subrayados quedan fuera de link-line-contrast</h3>
			<p>
				jsdom 29 da <code>text-decoration-line: none</code> para un enlace subrayado por defecto o con la propiedad abreviada <code>text-decoration</code>, y un subrayado para uno que una hoja de estilos pone en <code>none</code>. <a href="/rules/link-line-contrast/"><code>link-line-contrast</code></a> no puede saber si ese enlace tiene una línea, así que no lo informa. Un navegador y jsdom 31 calculan ambos.
			</p>

			<h3 id="jsdom-currency-sign">Con jsdom 29 y anteriores, un símbolo de moneda en un elemento flex o grid, un float o una caja posicionada se lee con el texto que tiene al lado</h3>
			<p>
				Un navegador calcula el <code>display</code> de un elemento flex o grid, de un float y de una
				caja con posicionamiento absoluto como un bloque. Así que un símbolo ahí no está en la misma
				línea que las cifras que tiene al lado, y{" "}
				<a href="/rules/symbol-graphic-contrast/">
					<code>symbol-graphic-contrast</code>
				</a>{" "}
				lo juzga como un gráfico.
			</p>
			<p>
				jsdom 29 no calcula ese <code>display</code>, y el motor no deduce cajas a partir de{" "}
				<code>flex</code>, <code>grid</code>, <code>float</code> ni <code>position</code>. Solo los
				elementos de bloque, <code>&lt;br&gt;</code> y el texto de un enlace (salvo que su carácter
				más cercano sea una cifra) terminan un tramo.
			</p>
			<p>
				Así que <code>{'<div style="display:flex"><span>$</span><span>45.00</span></div>'}</code> es
				texto ahí, sujeto a la relación del texto en <code>contrast-minimum</code>. jsdom 31 calcula
				esas cajas como bloques, igual que un navegador. Analiza en un navegador, o con jsdom 31,
				para obtener la respuesta de la maquetación.
			</p>

			<h3 id="jsdom-layered-css">Con jsdom 29 y anteriores, el CSS en capas y condicional se aplica a lo que oculta un elemento, con los medios de jsdom</h3>
			<p>
				El <code>getComputedStyle</code> de jsdom 29 no lee ninguna regla dentro de{" "}
				<code>@layer</code>, <code>@supports</code> o <code>@container</code>. Así que{" "}
				<code>hidden</code> y <code>sr-only</code> de una página con Tailwind v4 no ocultaban nada
				ahí.
			</p>
			<p>
				El motor aplica él mismo esas reglas a las propiedades que lee para saber si un elemento se
				muestra (core 1.16.0 o posterior). Toma <code>@media</code> como jsdom: solo se aplican{" "}
				<code>all</code> y <code>screen</code>.
			</p>
			<p>
				Así que una regla bajo <code>(width &gt;= 48rem)</code> no cuenta dentro de una capa más que
				fuera de ella. <code>hidden md:block</code> de Tailwind sigue oculto con jsdom, donde un
				navegador de escritorio lo muestra.
			</p>
			<p>
				<code>@supports</code> se cumple para cualquier prueba de propiedad y para un{" "}
				<code>selector()</code> que se pueda analizar. <code>@container</code> no se aplica. Un valor{" "}
				<code>revert</code>, <code>revert-layer</code> o <code>var()</code> deja el de jsdom. Las
				demás propiedades, entre ellas los colores, siguen siendo las de jsdom.
			</p>
			<p>
				jsdom 31 aplica él mismo <code>@layer</code>, <code>@supports</code> y <code>@media</code>, y
				mide las consultas de ancho con su ventana (1024px de ancho por defecto). El motor se los
				deja a él.
			</p>
			<p>Analiza en un navegador una página que cambia lo que muestra según el viewport.</p>

			<h3>El color de un enlace se calcula a partir de las reglas de la propia página</h3>
			<p>
				jsdom ordena su propio <code>{":link { color: #0000EE }"}</code> con las reglas de la página
				solo por especificidad. Así que el <code>{"a { color: #fff }"}</code> de una página pierde
				frente a él, mientras que un navegador aplica la regla de la página.
			</p>
			<p>
				Bajo jsdom, el motor calcula el color de un enlace, y del texto que contiene, a partir de las
				reglas de la página como lo hace la cascada de un navegador. Un enlace que ninguna regla de la
				página colorea conserva el color de enlace del navegador. Un enlace se considera no visitado.
			</p>
			<p>
				Donde eso no se puede hacer, se pregunta por el texto (<code>contrast-computable</code>,{" "}
				<code>FOREGROUND_UNPARSABLE</code>) en lugar de medirlo en el azul de jsdom. Es el caso de
				una hoja de estilo que no se puede leer, un <code>var()</code>, o una regla dentro de{" "}
				<code>@supports</code>, <code>@layer</code>, <code>@container</code> o anidada en otra.
			</p>
			<p>En un navegador se lee el color calculado tal cual.</p>

			<h3>
				El texto se juzga por su <code>font-size</code> calculado
			</h3>
			<p>
				En un navegador, las reglas de contraste y <code>p-as-heading</code> juzgan el texto por el
				tamaño al que se dibuja. Eso incluye el <code>zoom</code> de CSS, un escalado uniforme por
				transformación, una transformación SVG y <code>font-size-adjust</code>, este último a partir
				de las métricas de la propia fuente. (
				<code>font-size: 24px; font-size-adjust: 0.3</code> dibuja Arial a unos 14px, que no es texto
				grande.)
			</p>
			<p>
				jsdom no maqueta nada ni lee ninguna fuente, así que ahí el <code>font-size</code> se toma
				tal cual. Analiza en un navegador una página que escala así su texto.
			</p>

			<h3>El texto se mide con los colores del esquema de la página donde se pueden calcular</h3>
			<p>
				jsdom calcula los colores del esquema claro y no aplica ninguna regla{" "}
				<code>prefers-color-scheme</code>.
			</p>
			<p>
				En una página que se dibuja en oscuro (<code>color-scheme: dark</code> en la raíz o en{" "}
				<code>&lt;meta name="color-scheme"&gt;</code>), el texto que colorea el esquema toma los
				colores del esquema oscuro (los de Chromium). Un color de texto dado como{" "}
				<code>light-dark()</code>, <code>CanvasText</code>, <code>LinkText</code> o{" "}
				<code>Canvas</code> se calcula para el oscuro.
			</p>
			<p>
				Por el texto cuyos colores en ese esquema no se pueden calcular se pregunta en lugar de
				medirlo con los colores claros: <code>contrast-computable</code> con{" "}
				<code>COLOR_SCHEME_NOT_RENDERED</code>, <code>link-in-text-block</code> con{" "}
				<code>COLOR_NOT_COMPUTABLE</code>. En un navegador, los colores son los que dibuja.
			</p>

			<h2 id="rules-that-change-the-page">Comprobaciones que modifican la página, en un navegador</h2>
			<p>
				En un navegador real, algunas reglas modifican la página mientras dura su comprobación, para
				medir lo que dibuja el navegador. Los propios scripts de la página pueden reaccionar.
			</p>

			<h3>Qué modifican las reglas</h3>
			<ul>
				<li>
					<code>css-hidden-focus</code> enfoca elementos como lo haría el teclado, y desactiva las
					transiciones en el elemento que mide.
				</li>
				<li>
					<code>aria-hidden-focus</code> enfoca un elemento dentro de un subárbol{" "}
					<code>aria-hidden</code>, para ver si la página retira el foco de inmediato (un centinela
					de trampa de foco).
				</li>
				<li>
					<code>text-spacing-content-loss</code> añade una hoja de estilo con el espaciado de WCAG
					1.4.12.
				</li>
				<li>
					<code>focus-not-obscured-minimum</code> y <code>-enhanced</code> desplazan la página para
					que un elemento quede bajo una caja fija o sticky, y comprueban ahí qué recibe el puntero.
				</li>
				<li>
					Las reglas de contraste añaden un frame vacío, uno por análisis, para leer los colores
					propios del navegador para un texto provisional o un <code>&lt;select&gt;</code>{" "}
					desplegable.
				</li>
				<li>
					También añaden un elemento oculto con el que miden un color, una fuente o el lienzo, y lo
					quitan de inmediato.
				</li>
			</ul>
			<p>
				En una página que impide el desplazamiento, como una cuyo <code>scrollTo</code> no hace nada,
				no se puede comprobar nada. Se pregunta entonces por cada caja fija o sticky sin tendencia,
				con <code>notScrolled: true</code>.
			</p>
			<p>
				Los eventos <code>scroll</code> y <code>scrollend</code> que el navegador dispara por ese
				desplazamiento no llegan a los oyentes de la página. Solo los recibe un oyente de captura que
				la página puso en la ventana antes del análisis. Así, un widget que una página carga en su
				primer desplazamiento sigue sin cargar.
			</p>
			<p>
				El frame de las reglas de contraste se guarda en una raíz shadow cerrada de un elemento
				oculto <code>&lt;surea11y-probe&gt;</code> al final de <code>&lt;html&gt;</code>, así que
				ninguna regla lo encuentra. Su evento <code>load</code> no cruza la raíz shadow, así que no
				llega a ninguno de los oyentes de la página, ni siquiera a uno de captura.
			</p>
			<p>
				Un <code>MutationObserver</code> de la página ve esas adiciones: el contenedor del frame una
				vez, añadido y quitado, y el <code>&lt;style&gt;</code> de{" "}
				<code>text-spacing-content-loss</code>, añadido y quitado. Se le llama con esos registros
				cuando el análisis termina. Un script que reacciona a cualquier cambio del documento,
				volviendo a renderizar o contando sus nodos, se ejecuta entonces.
			</p>
			<p>
				El análisis también lleva cada animación en curso a un punto fijo mientras se ejecutan las
				reglas: una finita a su final, una infinita a su inicio. Así, un fundido de entrada se mide
				ya asentado. Incluye las animaciones de elementos en raíces shadow abiertas, salvo que{" "}
				<code>includeShadowDom</code> esté desactivado. Una animación en una raíz shadow cerrada no
				se alcanza.
			</p>

			<h3>Qué se restablece</h3>
			<p>Todo esto se restablece antes de que termine la regla o el análisis:</p>
			<ul>
				<li>el foco;</li>
				<li>
					la selección de la página y el cursor de texto, en el documento y en un campo de texto con
					el foco;
				</li>
				<li>la posición de desplazamiento;</li>
				<li>los atributos style;</li>
				<li>las animaciones;</li>
				<li>la hoja de estilo añadida y el frame.</li>
			</ul>
			<p>
				El foco se sigue dentro de raíces shadow abiertas y de frames del mismo origen, y se
				restablece ahí. El foco dentro de una raíz shadow cerrada es el único lugar donde no se
				podría. El motor solo ve el host, y mover el foco perdería en qué punto de la raíz estaba.
			</p>
			<p>
				Así que <code>aria-hidden-focus</code> no hace la prueba en ese caso. El foco se queda donde
				está, y los elementos enfocables ocultos se juzgan sin la prueba. Se informan como lo serían
				sin centinela que encontrar, nunca pasados a revisión como si lo fueran.
			</p>
			<p>
				Un elemento personalizado con el foco cuya raíz shadow el motor no puede leer se toma como
				ese host, incluso uno con <code>tabindex</code> que tiene el foco él mismo, ya que no se
				pueden distinguir. Igual un <code>&lt;div&gt;</code>, un <code>&lt;span&gt;</code> u otro
				elemento con el foco que puede llevar una raíz shadow y no puede recibir el foco por sí solo.
			</p>

			<h3>Lo que hacen los scripts de la página en respuesta</h3>
			<p>
				Eso no se puede restablecer. Enfocar un elemento dispara sus manejadores <code>focus</code> y{" "}
				<code>focusin</code>. Un carrusel puede pasar a la diapositiva enfocada, moviendo{" "}
				<code>aria-hidden</code> con ella, o activar un botón.
			</p>
			<p>
				Los hallazgos de ese análisis son los de la página tal como se encontró.{" "}
				<code>aria-hidden-focus</code> lee qué subárboles están ocultos, y el marcado que informa,
				antes de enfocar nada.
			</p>
			<p>
				Pero la página queda como la dejaron sus scripts, así que un segundo análisis de la misma
				página puede encontrar otra cosa. Si analizas una página que sigues usando, o analizas una
				página dos veces, recárgala entre medias.
			</p>
			<p>
				Como el espaciado se vuelve a quitar, una captura de pantalla hecha tras el análisis muestra
				como si cupiera el texto que <code>text-spacing-content-loss</code> encontró cortado. Ese
				hallazgo nombra el estado en que se hizo (
				<code>data.details.evidenceState: 'text-spacing'</code>). <code>evidenceState()</code> de{" "}
				<code>@surea11y/core</code> vuelve a poner la página en ese estado para la imagen, como hacen
				los <code>.screenshots()</code> de los bindings.
			</p>

			<h2>En un navegador real</h2>
			<p>
				Un navegador maqueta la página, así que estas reglas miden lo que dibuja. Cada una mide de
				una forma definida, con límites.
			</p>

			<h3 id="reflow">El reflujo (1.4.10) solo se comprueba con el ancho que indica</h3>
			<p>
				<a href="/rules/reflow-horizontal-scroll/">
					<code>reflow-horizontal-scroll</code>
				</a>{" "}
				se aplica a una página maquetada con 320 píxeles CSS de ancho o menos. Es{" "}
				<code>notApplicable</code> en cualquier viewport más ancho.
			</p>
			<p>
				Analiza la página con ese ancho para comprobar el reflujo: el viewport de un teléfono, o un
				frame de 320 píxeles de ancho cuyo documento el host designa como la página con{" "}
				<code>topLevelDocument</code>.
			</p>
			<p>
				Mide el desplazamiento lateral, y pregunta por lo que corta el borde donde la página recorta
				sus lados. Si se pierde contenido o una función cuando un menú se pliega, o un control se
				mueve, sigue siendo cosa de una persona. Consulta{" "}
				<a href={`${core}/docs/LAYOUT_MEASUREMENT.md#reflow`}>
					<code>LAYOUT_MEASUREMENT.md</code>
				</a>
				, en GitHub.
			</p>
			<p>El texto vertical, que el 1.4.10 mide a 256 píxeles de alto, no se comprueba.</p>

			<h3 id="resize-text">
				El cambio de tamaño del texto (1.4.4) solo se comprueba en busca de texto cortado con 640
				píxeles CSS de ancho o menos
			</h3>
			<p>
				<a href="/rules/resize-text-content-loss/">
					<code>resize-text-content-loss</code>
				</a>{" "}
				se aplica a una página maquetada en un viewport de 640 píxeles CSS de ancho o menos, como la
				muestra una ventana de 1280 píxeles al 200 % de zoom. Es <code>notApplicable</code> en
				cualquier viewport más ancho.
			</p>
			<p>
				Analiza la página con ese ancho: un frame de 640 píxeles de ancho cuyo documento el host
				designa como la página con <code>topLevelDocument</code>, o una ventana de ese tamaño.
			</p>
			<p>
				El motor no aplica zoom a la página ni cambia el tamaño del viewport por sí mismo. El script
				de una página no puede hacer ninguna de las dos cosas, y el <code>zoom</code> de CSS en la
				raíz no cumpliría las media queries como lo hace el zoom del navegador.
			</p>
			<p>
				Pregunta por el texto que una caja con desbordamiento oculto corta o acorta (puntos
				suspensivos, limitación de líneas), y nunca falla. Si el texto completo se ofrece de otro
				modo es cosa de una persona.
			</p>
			<p>
				No se mide: el texto cortado solo por el desbordamiento del propio viewport, el texto que no
				crece al aplicar zoom ni los controles que dejan de funcionar al 200 %. Consulta{" "}
				<a href={`${core}/docs/LAYOUT_MEASUREMENT.md#resize-text`}>
					<code>LAYOUT_MEASUREMENT.md</code>
				</a>
				, en GitHub.
			</p>

			<h3>El tamaño del objetivo se calcula a partir del diseño, no mediante pruebas de impacto</h3>
			<p>
				<a href="/rules/target-size-minimum/">
					<code>target-size-minimum</code>
				</a>{" "}
				calcula la región de impacto a partir del diseño. Por eso:
			</p>
			<ul>
				<li>
					Los objetivos por debajo del pliegue o dentro de una caja con desplazamiento se miden
					enteros, como si estuvieran desplazados a la vista.
				</li>
				<li>
					Lo que se pinta sobre un objetivo (una capa superpuesta, una caja fija o sticky) no le
					quita nada.
				</li>
				<li>
					Las transformaciones 3D, la mayoría de las formas de <code>clip-path</code> y el recorte
					redondeado de un ancestro se miden como una caja delimitadora.
				</li>
				<li>
					Los enlaces separados solo por separadores ("Edit | Delete") que se amontonan entre sí se
					preguntan en lugar de quedar exentos.
				</li>
			</ul>
			<p>
				Bajo jsdom, la regla es <code>notApplicable</code>. Detalles:{" "}
				<a href={`${core}/docs/LAYOUT_MEASUREMENT.md#target-size`}>
					<code>LAYOUT_MEASUREMENT.md</code>
				</a>
				, en GitHub.
			</p>

			<h3>Si un contenido cubre un elemento con el foco se calcula para las cajas fijas y sticky</h3>
			<p>
				<a href="/rules/focus-not-obscured-minimum/">
					<code>focus-not-obscured-minimum</code>
				</a>{" "}
				(2.4.11) y{" "}
				<a href="/rules/focus-not-obscured-enhanced/">
					<code>focus-not-obscured-enhanced</code>
				</a>{" "}
				(2.4.12) necesitan un navegador. Bajo jsdom son <code>notApplicable</code> (
				<code>data.reason: 'noLayout'</code>).
			</p>
			<p>
				En un navegador preguntan qué elementos del orden de tabulación puede ocultar una caja{" "}
				<code>position: fixed</code> o <code>sticky</code>, dada la ventana que usa el análisis y el{" "}
				<code>scroll-padding</code> de la página. Lo confirman comprobando qué recibe el puntero en
				unos pocos de ellos. Esa caja cuenta si dibuja algo:
			</p>
			<ul>
				<li>un fondo o una imagen;</li>
				<li>
					un <code>box-shadow</code> interior que la rellena;
				</li>
				<li>
					un <code>::before</code> o <code>::after</code> con fondo posicionado encima.
				</li>
			</ul>
			<p>
				Una caja fija dentro de un ancestro que es su bloque contenedor se desplaza con ese ancestro,
				y no cuenta como fija. Ese ancestro puede ser su bloque contenedor mediante una
				transformación, un filtro, <code>perspective</code>, contención, un tipo de contenedor o{" "}
				<code>will-change</code>.
			</p>
			<p>Quedan fuera:</p>
			<ul>
				<li>
					un elemento dentro de una caja con desplazamiento propio, o dentro de una caja fija o
					sticky;
				</li>
				<li>el desplazamiento horizontal;</li>
				<li>
					otro contenido superpuesto a un elemento: una caja con posicionamiento absoluto, una
					ventana emergente no modal que no es fija;
				</li>
				<li>
					una caja con <code>pointer-events: none</code>, que la comprobación del navegador
					atraviesa;
				</li>
				<li>lo que aparece más tarde (una burbuja de chat tras un retardo) o con otro tamaño de ventana.</li>
			</ul>
			<p>
				Tampoco se puede ver quién abrió una caja. Los criterios permiten el contenido que el usuario
				abrió y puede cerrar sin mover el foco. Así que por una caja que un control marca como
				expandida (<code>aria-expanded="true"</code> con <code>aria-controls</code>) se pregunta sin
				tendencia, y por cualquier otra con una advertencia que lo indica.
			</p>

			<h3>
				<code>text-spacing-content-loss</code> es lenta en una página muy grande con muchas imágenes
				rotas o sin <code>src</code>
			</h3>
			<p>
				La regla añade el espaciado de WCAG 1.4.12 como hoja de estilo y vuelve a medir el texto. El
				recálculo de estilos que sigue es cosa de Chromium. Para una imagen que muestra su texto
				alternativo en lugar de una imagen (una cuyo <code>src</code> falta o no carga), su tiempo
				crece con el cuadrado del número de esas imágenes.
			</p>
			<p>
				Medido: unos 1,3 s para 4.000, 5,4 s para 8.000. Una página con unos cientos no se ve
				afectada.
			</p>
			<p>
				Deja la regla fuera de ese análisis (
				<code>{"runOnly.excludeRuleIds: ['text-spacing-content-loss']"}</code>, o{" "}
				<code>engineOptions.rules.exclude</code>), o la zona que contiene las imágenes (
				<code>excludeSelectors</code>).
			</p>

			<h2>Contraste</h2>
			<p>
				Cómo miden las reglas de contraste, en un navegador y bajo jsdom, y dónde preguntan en su
				lugar.{" "}
				<a href={`${core}/docs/LAYOUT_MEASUREMENT.md#contrast`}>
					<code>LAYOUT_MEASUREMENT.md</code>
				</a>
				, en GitHub, explica la medición paso a paso.
			</p>

			<h3>En un navegador, el contraste se mide frente a lo que se pinta bajo el texto</h3>
			<p>
				Se mide tal como está la página en ese momento. Se pregunta por el texto sobre una imagen, sobre un degradado en el que solo algunos colores le dan contraste suficiente, o sobre una pintura que solo lo cubre en parte (
				<a href="/rules/contrast-computable/">
					<code>contrast-computable</code>
				</a>
				, código de motivo <code>BACKGROUND_OVERLAP</code>) en lugar de medirlo.
			</p>
			<p>
				El texto que una caja con <code>overflow: hidden</code> mantiene totalmente fuera de la
				vista, como una diapositiva de carrusel fuera de su pista, se deja fuera hasta que está a la
				vista. Analiza la página en ese estado para comprobarlo.
			</p>
			<p>
				Las cajas fijas y sticky sobre el texto se ignoran. Bajo jsdom, el texto se mide solo frente
				a sus ancestros.
			</p>
			<p>
				Analizada en colores forzados (alto contraste de Windows, o un{" "}
				<code>forced-colors: active</code> emulado), la página se mantiene en sus propios colores
				mientras se mide. Los resultados son los de colores forzados desactivados.
			</p>
			<p>
				La excepción es una página cuyo propio CSS reacciona a los colores forzados: una media query{" "}
				<code>forced-colors</code>, o un color del sistema como <code>GrayText</code>. El análisis
				lo indica en <code>engine.environment.forcedColorsCss</code>.
			</p>
			<p>
				A veces la página no se puede mantener en sus propios colores: una Content Security Policy
				bloquea el <code>&lt;style&gt;</code> del motor en un navegador que no puede adoptar una hoja
				de estilo. Entonces los colores medidos son en parte los del navegador, y cada ocurrencia de
				contraste lo indica (<code>details.forcedColors</code>).
			</p>

			<h3>El texto de una página sin fondo se mide sobre el lienzo, donde se conoce</h3>
			<p>
				El navegador pinta su lienzo detrás de una página que no pinta ningún fondo opaco. Usa el
				color <code>Canvas</code> del esquema de color en que se dibuja la página, que decide el{" "}
				<code>color-scheme</code> de la propia página.
			</p>
			<p>
				Es blanco para una página que no declara ninguno, prefiera lo que prefiera el usuario, y el
				lienzo oscuro para una que se dibuja en oscuro. Las reglas de contraste miden ahí el texto en
				cualquiera de los dos modos.
			</p>
			<p>
				No se mide, y <code>contrast-computable</code> pregunta por él (
				<code>BACKGROUND_NOT_OPAQUE_AT_ROOT</code>):
			</p>
			<ul>
				<li>el texto dentro de un frame, cuyo lienzo puede dejar ver la página que lo rodea;</li>
				<li>el texto en colores forzados, donde el lienzo es la paleta del usuario.</li>
			</ul>

			<h3>En una página que admite claro y oscuro, el otro esquema solo se mide donde los colores no pueden cambiar</h3>
			<p>
				Un análisis ve el esquema que prefiere el navegador (jsdom: claro). El texto sobre el lienzo
				se mide también en el otro esquema, salvo:
			</p>
			<ul>
				<li>
					donde una regla <code>prefers-color-scheme</code>, un valor <code>light-dark()</code> o un
					color del sistema que define la página alcanza el color del texto o un fondo detrás de él;
				</li>
				<li>donde una hoja de estilo no se puede leer;</li>
				<li>
					el texto dibujado por un contorno, una sombra, <code>::first-line</code> o un
					pseudoelemento;
				</li>
				<li>el texto medido sobre otra pintura.</li>
			</ul>
			<p>
				<code>data.details.colorSchemesChecked</code> enumera los esquemas medidos. Vuelve a
				analizar con el navegador en el otro esquema para comprobarlo.
			</p>

			<h3>El texto generado solo se mide en un navegador, y solo donde se puede leer</h3>
			<p>
				El texto que escribe el <code>content</code> de un <code>::before</code> o un{" "}
				<code>::after</code>, y el <code>::marker</code> de un elemento de lista, se miden con el
				color y la fuente del pseudoelemento. Los marcadores solo se buscan en{" "}
				<code>&lt;li&gt;</code>.
			</p>
			<p>
				Se pregunta en su lugar (<code>contrast-computable</code>) por el contenido que no se puede
				leer, como un contador en un <code>@counter-style</code> propio de la página, y por un{" "}
				<code>::before</code> o <code>::after</code> posicionado fuera del flujo sin fondo propio.
			</p>
			<p>
				Bajo jsdom, que no calcula estilos de pseudoelementos, el texto generado se deja fuera.
			</p>

			<h3>El texto y el texto provisional de un campo de formulario se miden tal como los dibuja el campo, con huecos</h3>
			<ul>
				<li>
					No se mide el texto que dibuja un navegador en un campo de fecha u hora vacío, ni el botón y
					el nombre de archivo de un input de archivo.
				</li>
				<li>
					Un <code>&lt;select&gt;</code> desplegable se mide tal como lo dibuja el control cerrado:
					su opción mostrada, en los colores del propio select.
				</li>
				<li>
					Otra opción con colores propios solo se muestra en la lista que dibuja la plataforma al
					abrirse. Es <code>cantTell</code> (<code>SELECT_OPTION_COLOR</code>).
				</li>
				<li>
					Un texto provisional por debajo de su relación de contraste falla (
					<code>PLACEHOLDER_BELOW_THRESHOLD</code>) cuando la página eligió sus colores. Cumple la
					relación cuando todos son los del propio navegador (técnica G148), y es{" "}
					<code>cantTell</code> cuando eso no se puede saber.
				</li>
				<li>Bajo jsdom, los textos provisionales no se miden en absoluto.</li>
			</ul>
			<p>
				Detalles:{" "}
				<a href={`${core}/docs/LAYOUT_MEASUREMENT.md#form-fields`}>
					<code>LAYOUT_MEASUREMENT.md</code>
				</a>
				, en GitHub.
			</p>

			<h3>El contraste se calcula en sRGB</h3>
			<p>
				Los colores dados en <code>oklch()</code>, <code>oklab()</code>, <code>lab()</code>,{" "}
				<code>lch()</code> o <code>color()</code> se convierten a sRGB, tal como los muestra una
				pantalla estándar. Eso incluye la forma calculada de <code>color-mix()</code> y de los
				colores relativos.
			</p>
			<p>
				Un color fuera de sRGB, como un rojo <code>display-p3</code> saturado, se recorta a su borde,
				que es lo que Chromium dibuja en una pantalla sRGB. Una pantalla de gama amplia puede mostrar
				ese color más saturado de lo que supone la relación calculada.
			</p>
			<p>
				Un color de fondo que el motor no puede convertir, un <code>color()</code> en un espacio que
				no conoce, no se trata como transparente. <code>contrast-computable</code> pregunta por el
				texto con el código de motivo <code>BACKGROUND_UNPARSABLE</code>, y las demás reglas de
				contraste lo dejan fuera.
			</p>

			<h2>Los propios scripts de la página</h2>
			<p>
				El motor se ejecuta dentro de la página, junto a sus scripts. Lo que esos scripts cambian, y
				lo que añaden sin dejar rastro en el marcado, limita lo que un análisis puede leer.
			</p>

			<h3>El motor se ejecuta sobre los objetos integrados de JavaScript de la propia página</h3>
			<p>
				Una página cuyos scripts rompen un objeto integrado del que depende el motor detiene el
				análisis, con un error de código <code>PAGE_BUILTINS_BROKEN</code> que nombra cada uno. Es
				mejor que un resultado que parece correcto y es erróneo. Entre esos objetos están:
			</p>
			<ul>
				<li>
					<code>Array.prototype.filter</code>, <code>Array.prototype.shift</code>,{" "}
					<code>Array.isArray</code>, <code>Map</code>, <code>WeakMap.prototype.has</code>;
				</li>
				<li>
					<code>JSON.stringify</code>, <code>String.prototype.split</code>,{" "}
					<code>String.prototype.indexOf</code>, <code>RegExp.prototype.test</code>;
				</li>
				<li>
					<code>Math.round</code>, <code>Math.max</code> con más de dos valores,{" "}
					<code>parseFloat</code>, <code>parseInt</code>;
				</li>
				<li>
					<code>URL</code>, <code>NodeFilter</code> y otros.
				</li>
			</ul>
			<p>El análisis se detiene igual ante:</p>
			<ul>
				<li>
					un getter que un script puso en <code>Object.prototype</code> y que lanza un error o da un
					valor (<code>Object.prototype.type</code>);
				</li>
				<li>
					un objeto integrado tan roto que la propia comprobación lanza un error. Su lista{" "}
					<code>broken</code> queda entonces vacía.
				</li>
			</ul>
			<p>
				Uno roto antes de inyectar el bundle (<code>Object.keys</code>) impide que el bundle se
				cargue.
			</p>
			<p>Algunos cambios no lo detienen:</p>
			<ul>
				<li>
					Una página que añade <code>then</code> a <code>Object.prototype</code> se analiza como
					cualquier otra.
				</li>
				<li>
					Una página que sustituye <code>Array.from</code>, como hacen Prototype y MooTools, también
					se analiza (core 1.16.0 o posterior): el código propio de core no lo usa. Una regla de un
					pack o personalizada que lo usa detiene ahí el análisis, con{" "}
					<code>PAGE_BUILTINS_BROKEN</code> nombrando <code>Array.from</code>, salvo que la
					selección deje fuera la regla.
				</li>
			</ul>
			<p>
				Los métodos del DOM que una página sustituye (<code>getComputedStyle</code>,{" "}
				<code>querySelectorAll</code>, <code>getBoundingClientRect</code>) no se comprueban: las
				reglas leen lo que devuelven.
			</p>

			<h3>No se pueden enumerar los manejadores de eventos añadidos desde script</h3>
			<p>
				Un manejador añadido con <code>addEventListener</code>, o asignado como propiedad (
				<code>el.onclick = fn</code>), no deja nada en el marcado, y ningún script puede leerlo. Así
				que las reglas de teclado (
				<a href="/rules/click-handler-keyboard-operable/">
					<code>click-handler-keyboard-operable</code>
				</a>
				,{" "}
				<a href="/rules/mouse-only-event-handlers/">
					<code>mouse-only-event-handlers</code>
				</a>
				) solo juzgan los atributos de manejador en línea. Eso significa:
			</p>
			<ul>
				<li>
					Un <code>role="button"</code> enfocable que recibe su manejador de clic desde script no se
					informa. Por uno que no puede recibir el foco pregunta igualmente{" "}
					<a href="/rules/widget-keyboard-focusable/">
						<code>widget-keyboard-focusable</code>
					</a>
					.
				</li>
				<li>
					Un manejador de teclado añadido desde script no puede justificar un <code>onclick</code>{" "}
					en línea.
				</li>
				<li>
					<code>password-paste-enabled</code> no puede saber si un manejador de pegado añadido desde
					script devuelve el texto que cancela un <code>onpaste</code> en línea.
				</li>
			</ul>
			<p>
				Instala el hook opcional de manejadores (<code>listenerHookScript()</code>) antes de que se
				ejecuten los scripts de la página. Las reglas juzgan entonces también los manejadores que
				registra. Donde no vio ningún manejador de teclado, hacen fallar un control que Intro y
				Espacio no pueden accionar.
			</p>
			<p>
				Un manejador de clic que un framework añade a su elemento raíz sirve a elementos que nada
				nombra. Incluso con el hook, esos se juzgan por su marcado.
			</p>
			<p>
				<a href={`${core}/docs/INTEGRATION.md#seeing-listeners-added-from-script-the-listener-hook`}>
					<code>INTEGRATION.md</code>
				</a>
				, en GitHub, muestra dónde instalar el hook.
			</p>

			<h3>No se puede ver después cómo se llenó una región viva</h3>
			<p>
				Un mensaje de estado se anuncia cuando una región viva cambia mientras la tecnología de
				asistencia puede alcanzarla (4.1.3). Un análisis ve la página en un momento.
			</p>
			<p>
				Sin ayuda,{" "}
				<a href="/rules/live-region-announcements/">
					<code>live-region-announcements</code>
				</a>{" "}
				solo juzga lo que hay. Encuentra una región viva:
			</p>
			<ul>
				<li>
					oculta a la tecnología de asistencia con <code>aria-hidden</code> o <code>inert</code>;
				</li>
				<li>
					detrás de un <code>&lt;dialog&gt;</code> modal abierto;
				</li>
				<li>
					que se quedó en <code>aria-busy</code>.
				</li>
			</ul>
			<p>
				Con el hook opcional de regiones vivas (<code>liveRegionHookScript()</code>), la regla
				pregunta además por una región que la página añadió ya con su texto, o que mostró y llenó a
				la vez. <code>getAnnouncements()</code> enumera lo que la página dejó disponible para
				anunciar.
			</p>
			<p>
				Ninguno de los dos dice qué pronunció un lector de pantalla: eso depende del lector. El hook
				no ve dentro de los shadow roots. Detalles:{" "}
				<a href={`${core}/docs/INTEGRATION.md#seeing-what-live-regions-are-given-the-live-region-hook`}>
					<code>INTEGRATION.md</code>
				</a>
				, en GitHub.
			</p>

			<h2>Shadow DOM y elementos personalizados</h2>
			<p>
				Lo que un componente oculta a los scripts de la página, el motor tampoco puede leerlo. Donde
				eso decidiría un veredicto, pregunta.
			</p>

			<h3>El contenido de una raíz shadow cerrada no se puede leer</h3>
			<p>
				Ningún script llega dentro de <code>{"attachShadow({ mode: 'closed' })"}</code> ni de un{" "}
				<code>shadowrootmode="closed"</code> declarativo. Así que el motor no puede ver el nombre que
				un navegador obtiene de ahí.
			</p>
			<p>
				<code>button-name-present</code> y <code>link-name-present</code>, y las reglas de nombre de
				elemento de menú, opción, pestaña, elemento de árbol, summary y tooltip, preguntan por un
				elemento cuyo nombre podría venir de un elemento personalizado que se renderiza pero no
				muestra contenido legible. No lo hacen fallar.
			</p>
			<p>
				Una raíz cerrada en un elemento incorporado (un <code>&lt;span&gt;</code>) parece una vacía,
				como un icono dibujado con CSS. Un botón sobre una sigue fallando.
			</p>
			<p>
				Dentro de una raíz cerrada no se comprueba nada: ninguna regla encuentra sus elementos, su
				texto ni sus campos de formulario.
			</p>
			<p>
				Lo que la página inserta en un slot de una sí se comprueba, pero no se ve la estructura propia
				de la raíz cerrada a su alrededor. Los botones de opción insertados en un{" "}
				<code>&lt;fieldset&gt;</code> con un <code>&lt;legend&gt;</code> dentro de una raíz cerrada
				siguen provocando la pregunta de{" "}
				<a href="/rules/form-group-name-present/">
					<code>form-group-name-present</code>
				</a>{" "}
				(<code>RADIO_GROUP_NO_NAME</code>). El árbol de accesibilidad de Chromium nombra su grupo de
				todos modos.
			</p>
			<p>
				Comprueba a mano lo que expone ese componente, por ejemplo con un lector de pantalla. O abre
				las raíces para el análisis: consulta{" "}
				<a href="#opening-closed-shadow-roots">Abrir las raíces shadow cerradas para un análisis</a>
				.
			</p>

			<h3 id="opening-closed-shadow-roots">Abrir las raíces shadow cerradas para un análisis</h3>
			<p>
				Core no ofrece ningún hook para las raíces cerradas, pero un host que controla el navegador
				puede abrirlas para un análisis. Ejecuta antes que los scripts de la página uno que envuelva{" "}
				<code>Element.prototype.attachShadow</code> para crear abiertas todas las raíces (
				<code>{"{ ...init, mode: 'open' }"}</code>).
			</p>
			<p>
				<code>addInitScript</code> de Playwright o <code>Page.addScriptToEvaluateOnNewDocument</code>{" "}
				de CDP pueden ejecutarlo. El motor lee entonces esas raíces como abiertas. Comprobado en
				Chromium: con el hook, los botones de opción de arriba pasan{" "}
				<code>form-group-name-present</code>.
			</p>
			<p>Dos límites:</p>
			<ul>
				<li>
					Una raíz declarativa <code>shadowrootmode="closed"</code> la crea el analizador de HTML, no{" "}
					<code>attachShadow</code>, así que sigue cerrada.
				</li>
				<li>
					El hook cambia la página. Sus propios scripts también pueden llegar entonces a las raíces (
					<code>host.shadowRoot</code> deja de ser <code>null</code>), así que úsalo para un
					análisis, no para la página que usan las personas.
				</li>
			</ul>

			<h3>
				No se puede leer un nombre o un estado que un elemento personalizado define mediante{" "}
				<code>ElementInternals</code>
			</h3>
			<p>
				<code>{"this.attachInternals().ariaLabel = 'Save'"}</code> da nombre al elemento en todos los
				navegadores, pero ningún script puede volver a leerlo.
			</p>
			<p>
				Cuando un componente guarda sus internals en una propiedad (<code>_internals</code>,{" "}
				<code>internals</code>, <code>internals_</code>, <code>__internals</code>), el motor los lee
				a través de ella. Aprueba o hace fallar el elemento según lo que digan.
			</p>
			<p>
				Para cualquier otro elemento personalizado definido sin nombre (o sin un estado obligatorio),
				las reglas de nombre y{" "}
				<a href="/rules/aria-required-attr/">
					<code>aria-required-attr</code>
				</a>{" "}
				preguntan (<code>name_internals</code>, <code>state_internals</code>) en lugar de hacerlo
				fallar.
			</p>
			<p>
				Compruébalos en el árbol de accesibilidad del navegador, o instala el hook de internals
				opcional antes de que se ejecuten los scripts de la página:
			</p>
			<ul>
				<li>
					<code>installInternalsHook()</code> en cada integración (consulta{" "}
					<a href="/getting-started/">Primeros pasos</a>) y en test-matchers;
				</li>
				<li>
					<code>internalsHookScript()</code> de core para una página propia.
				</li>
			</ul>
			<p>
				<a href={`${core}/docs/INTEGRATION.md#reading-private-elementinternals-the-internals-hook`}>
					<code>INTEGRATION.md</code>
				</a>
				, en GitHub, muestra dónde instalarlo. El hook registra los internals de cada elemento para el
				análisis, así que también reconoce un elemento que nunca adjuntó ninguno.
			</p>
			<p>
				Un rol definido solo mediante internals (<code>internals.role</code>) se lee donde se leen
				los internals, a través de una propiedad o del hook, como el rol predeterminado del elemento.
				Guardado en un campo privado sin el hook, no se ve. Entonces no se pregunta por el elemento,
				ya que casi cualquier componente podría tener uno.
			</p>
			<p>
				Los elementos incorporados, y los elementos personalizados que no están definidos, se juzgan
				como siempre.
			</p>

			<h3>Un elemento personalizado que sobrescribe miembros del DOM se lee tal como responde</h3>
			<p>
				El motor lee las propiedades y los métodos de un elemento como lo harían los propios scripts
				de la página. Solo en un formulario o en el documento lee más allá de los controles con
				nombre que los sustituyen.
			</p>
			<p>
				Así que una clase de elemento personalizado que define su propio <code>tagName</code>,{" "}
				<code>parentNode</code>, <code>getAttribute</code>, <code>textContent</code> u otro miembro,
				en la clase o en la instancia, se lee a través de ese miembro.
			</p>
			<p>
				Donde uno devuelve algo distinto de lo que devolvería el DOM, las reglas juzgan lo que
				devuelve. Donde uno lanza un error, una regla que lo lee informa del error (
				<code>error</code> en su resultado, resultado <code>cantTell</code>) en lugar de un
				veredicto. Las demás reglas continúan.
			</p>

			<h3>Un nombre no se calcula a partir de contenido anidado a más de 256 niveles de profundidad</h3>
			<p>
				El recorrido se detiene ahí. Chrome no da ningún nombre a partir de contenido a 100 niveles
				de profundidad.
			</p>
			<p>
				Por un elemento cuyo único nombre está más abajo preguntan (<code>name_contentTooDeep</code>
				){" "}
				<a href="/rules/button-name-present/">
					<code>button-name-present</code>
				</a>
				,{" "}
				<a href="/rules/link-name-present/">
					<code>link-name-present</code>
				</a>
				, las reglas de nombre de elemento de menú, opción, summary, pestaña, tooltip y elemento de
				árbol, y{" "}
				<a href="/rules/empty-heading/">
					<code>empty-heading</code>
				</a>
				. Otras reglas que obtienen el nombre del contenido leen ese contenido como vacío.
			</p>

			<h2>Comprobaciones no implementadas: decisiones que no pueden automatizarse de forma segura</h2>
			<p>
				Estas no cuentan con una heurística comparablemente segura para el nivel de exigencia de este
				motor: <code>fail</code> debe seguir reservado exclusivamente para violaciones deterministas.
				Construirlas de todos modos capturaría casi nada (demasiado estrictas para ser útiles) o
				arriesgaría falsos positivos reales (demasiado amplias para confiar en ellas).
			</p>
			<dl>
				<dt>"¿Es significativo este texto de encabezado o etiqueta?"</dt>
				<dd>
					Los encabezados y etiquetas reales son enormemente variados y legítimamente cortos ("FAQ",
					"Nombre", "Resumen" son todos válidos). Nada permite decidir a partir del marcado si un
					encabezado describe la sección que tiene debajo o si una etiqueta describe el campo que
					tiene al lado.
				</dd>
				<dd>
					Lo que <em>sí</em> se puede decidir es que algunas cadenas no pueden describir nada.{" "}
					<code>heading-quality</code> y <code>form-control-label-quality</code> marcan marcadores
					de posición olvidados, campos de plantilla numerados, nombres de archivo y URLs contra
					listas curadas de coincidencia exacta. Es el mismo compromiso de precisión sobre
					exhaustividad que hace <code>link-name-quality</code>.
				</dd>
				<dd>
					Ambas son reglas <code>manual</code> limitadas a <code>cantTell</code>. Señalan un
					candidato para revisión; nunca afirman que el texto sea incorrecto.
				</dd>

				<dt>"¿Describe este mensaje de error el problema?"</dt>
				<dd>
					Qué dispara un error de validación, y su contenido, casi siempre dependen de JavaScript o
					de una librería de validación. Son invisibles para un análisis estático de entrada, así que
					no es solo un problema de diseño de heurísticas.
				</dd>

				<dt>Subcomprobaciones detalladas de medios basados en tiempo</dt>
				<dd>
					WCAG 1.2.x tiene 13 reglas ACT sin regla equivalente aquí. Consulta la sección de carencias
					de{" "}
					<a href={`${core}/docs/ACT_RULE_MAPPING.md#gaps-no-corresponding-rule`}>
						<code>ACT_RULE_MAPPING.md</code>
					</a>
					, en GitHub.
				</dd>
				<dd>
					El propio contenido de audio y vídeo es fundamentalmente imposible de verificar a partir de
					marcado estático. Los dos casos más amplios y seguros están cubiertos (
					<code>media-alternative-transcript-evidence</code>, <code>video-caption</code>). Los más
					específicos no lo están, de forma deliberada.
				</dd>

				<dt>Análisis del contenido de imágenes de texto (WCAG 1.4.5/1.4.9)</dt>
				<dd>
					Si una imagen contiene texto está en sus píxeles, lo que requeriría una comprensión de
					imágenes equivalente a OCR.
				</dd>
				<dd>
					<a href="/rules/image-of-text/">
						<code>image-of-text</code>
					</a>{" "}
					solo pregunta donde el marcado muestra una señal: un{" "}
					<code>&lt;input type="image"&gt;</code>, y un <code>&lt;img&gt;</code> que muestra una data
					URL SVG cuyo marcado contiene <code>&lt;text&gt;</code>.
				</dd>
				<dd>
					Una foto de una frase, un banner con el texto incrustado o una imagen de fondo CSS con texto
					no dan ninguna señal, y no se pregunta por ellos. El 1.4.9, que no admite excepciones, no
					tiene regla.
				</dd>

				<dt>Controles activados por movimiento (WCAG 2.5.4)</dt>
				<dd>Caso de nicho, con baja incidencia real. No priorizado, pero no estructuralmente imposible.</dd>

				<dt>
					Los dos casos límite de ACT en <code>img-alt-decorative</code>
				</dt>
				<dd>
					La propia aplicabilidad de ACT exime a ambos: un <code>&lt;img&gt;</code> cuyo estado
					actual de solicitud de red no está "completamente disponible" (aún cargando o roto), y un{" "}
					<code>&lt;canvas&gt;</code> totalmente transparente (sin nada realmente dibujado en él).
				</dd>
				<dd>
					Ninguno de los dos se puede decidir a partir de un análisis estático del DOM: sin
					decodificación de imágenes, sin lectura de píxeles del canvas. Así que ambos se dejan dentro
					del alcance en lugar de eximirse. Un falso positivo poco frecuente que un revisor humano
					descarta de un vistazo es más seguro que subinformar en silencio un elemento realmente
					excluido o no decorativo.
				</dd>
			</dl>

			<h2>Qué significa esto en la práctica</h2>
			<p>
				Casi nada de lo anterior es exclusivo de surea11y. Cualquier herramienta que juzga un único
				estado del DOM comparte los límites de{" "}
				<a href="#outside-what-one-scan-can-see">Fuera de lo que un análisis puede ver</a>. La
				mayoría de las herramientas automatizadas también dejan las decisiones de criterio a una
				persona. Difieren en cómo se ejecutan, qué comprueban y cómo informan de lo que no pueden
				decidir.
			</p>
			<p>
				La razón para exponerlo explícitamente aquí:{" "}
				<strong>
					un <code>pass</code> de este motor (o de cualquier herramienta automatizada) nunca sustituye
					la revisión manual que el propio WCAG exige para los criterios anteriores.
				</strong>
			</p>
			<p>
				Consulta <a href="/conformance/wcag-mapping/">Mapeo de conformidad con WCAG</a> para saber
				exactamente qué afirma y qué no afirma el <code>pass</code> de una regla. También explica por
				qué un criterio de WCAG cuyas reglas se cumplen todas sigue en <code>cantTell</code>.
			</p>
		</>
	);
}
