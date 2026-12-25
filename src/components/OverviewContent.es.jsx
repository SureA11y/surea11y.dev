import React from "react";
import { Band, OutcomeCards, PackageCards, ExampleFinding } from "./HomeParts.jsx";
import rules from "../data/rules.generated.json";

const core = "https://github.com/SureA11y/core/blob/main";

const packages = [
	{ id: "playwright", want: "Agregar comprobaciones de accesibilidad a las pruebas de Playwright", install: <><code>@surea11y/playwright</code> + <code>@surea11y/core</code></> },
	{ id: "puppeteer", want: "Agregar comprobaciones de accesibilidad a las pruebas de Puppeteer", install: <><code>@surea11y/puppeteer</code> + <code>@surea11y/core</code></> },
	{ id: "selenium", want: "Agregar comprobaciones de accesibilidad a las pruebas de Selenium", install: <><code>@surea11y/selenium</code> + <code>@surea11y/core</code></> },
	{ id: "cypress", want: "Agregar comprobaciones de accesibilidad a las pruebas de Cypress", install: <><code>@surea11y/cypress</code> + <code>@surea11y/core</code></> },
	{ id: "webdriverio", want: "Agregar comprobaciones de accesibilidad a las pruebas de WebdriverIO", install: <><code>@surea11y/webdriverio</code> + <code>@surea11y/core</code></> },
	{ id: "test-matchers", want: "Verificar la accesibilidad en pruebas de componentes o unitarias con Jest/Vitest", install: <><code>@surea11y/test-matchers</code> + <code>@surea11y/core</code></> },
	{ id: "cli", want: "Analizar páginas desde una terminal o una canalización de CI, como HTML estático o en Chromium", install: <code>@surea11y/cli</code> },
	{ id: "pack-en301549", want: "Comprobar EN 301 549, el estándar europeo, con cualquiera de los anteriores", install: <><a href="/configuration/packs/#en-301-549-pack"><code>@surea11y/pack-en301549</code></a> + <code>@surea11y/core</code></> },
	{ id: "pack-wai-aria", want: "Comprobar ARIA según el propio WAI-ARIA 1.2, junto a WCAG o por sí solo", install: <><a href="/configuration/packs/#wai-aria-pack"><code>@surea11y/pack-wai-aria</code></a> + <code>@surea11y/core</code></> },
	{ id: "pack-own", want: "Comprobar tus propias reglas, perfiles o estándar, públicos o internos", install: <>Un pack propio: ver <a href="/configuration/packs/#writing-a-pack">Escribir un pack</a></> },
	{ id: "core", want: "Ejecutar el motor sobre un DOM que ya tengas", install: <code>@surea11y/core</code> },
	{ id: "core-build", want: "Crear tu propia herramienta sobre el motor: una CLI, una extensión, un panel, un generador de informes", install: <code>@surea11y/core</code> },
];

/* The hero's figures: a big value and what it counts. */
export const heroStats = [
	{ value: rules.length, label: "reglas de accesibilidad" },
	{ value: "60", label: "reglas ACT del W3C verificadas con los casos de prueba del W3C", href: "#checked-against-the-act-corpus" },
	{ value: "957", label: "casos de prueba del W3C, sin falsos positivos", href: "#checked-against-the-act-corpus" },
];

/* Caption of the hero's terminal. */
export function HeroTerminalCaption() {
	return (
		<>
			Un extracto de una salida real: la CLI analizando la página de ejemplo de{" "}
			<a href="/getting-started/">Primeros pasos</a>.
		</>
	);
}

export function OverviewLead() {
	return (
		<>
			<p>
				<a href="https://github.com/SureA11y/core">@surea11y/core</a> es un <strong>motor de pruebas de accesibilidad</strong>.
				Lo ejecutas en tu suite de pruebas, en CI o desde la línea de comandos.
			</p>
			<p>
				Implementa el{" "}
				<a href="https://www.w3.org/TR/act-rules-format/"><span lang="en">ACT Rules Format</span></a>{" "}
				del W3C y se verifica con los casos de prueba que publica el propio ACT. Cuando un caso no se
				puede resolver de forma automática, lo dice, y te explica cómo comprobarlo tú.
			</p>
			<p>
				<em><span lang="en">Sure</span></em> significa certeza sobre lo que se sabe, y honestidad sobre lo que no.
			</p>
		</>
	);
}

export function OverviewContent() {
	return (
		<>
			<Band tone="sunken">
			<h2>Cuatro resultados</h2>
			<p className="home-intro">
				Cada regla toma una decisión determinista, con uno de estos cuatro resultados:
			</p>
			<OutcomeCards
					items={[
						{ state: "fail", code: "fail", children: <>Una violación demostrable a partir de la página. Reservado para casos objetivos.</> },
						{ state: "pass", code: "pass", children: <>Se cumple la condición de esta regla. <strong>No es una afirmación de que la página sea accesible.</strong></> },
						{ state: "unknown", code: "cantTell", children: <>Tiene que decidir una persona, y el resultado indica qué no estaba claro.</> },
						{ state: "na", code: "notApplicable", children: <>La regla no tiene nada que comprobar aquí.</> },
					]}
				/>
			<p className="home-statement">
				<code>cantTell</code> es la razón de ser del proyecto. Un motor que descarta en silencio lo
				que no puede decidir <strong>te da un informe más corto y una falsa sensación de cobertura</strong>. Quienes luego se
				topan con las barreras que se saltó son quienes lo pagan.
			</p>
			<p>
				Consulta el <a href="/results-reports/output-schema/">Esquema de salida</a> para ver el
				resultado completo, y el{" "}
				<a href="/conformance/wcag-mapping/">Mapeo de conformidad con WCAG</a> para ver cómo los
				resultados se combinan en un veredicto por criterio.
			</p>
			</Band>

			<Band>
			<h2>Qué te da un cantTell</h2>
			<p className="home-intro">Un <code>cantTell</code> es una pregunta, y llega con lo que necesitas para responderla.</p>
			<div className="home-split">
			<div>
			<dl className="home-points">
				<div><dt>Pasos para comprobarlo</dt>
				<dd>
					Unos pocos pasos a partir del elemento que señala, y lo que verás si cumple o si falla,
					en el idioma del análisis. Consulta{" "}
					<a href="/results-reports/output-schema/#how-to-check">Cómo comprobarlo</a>.
				</dd></div>
				<div><dt>Una tendencia</dt>
				<dd>
					Cuando la página aporta indicios, el hallazgo tiende hacia <code>pass</code> o{" "}
					<code>fail</code> y explica por qué. Cuando una tendencia se ha contado en al menos cinco
					casos de prueba de ACT, dice cuántas veces acertó; antes no da ninguna cifra. La decisión
					sigue siendo de una persona. Consulta{" "}
					<a href="/results-reports/output-schema/#leans">Tendencias</a>.
				</dd></div>
				<div><dt>Procedimientos de prueba</dt>
				<dd>
					Para cada criterio de WCAG que evalúan las reglas: los pasos que sigue una persona en un
					navegador, las herramientas que necesita y qué buscar. Úsalos junto a un análisis, o por
					sí solos para una auditoría manual. Consulta{" "}
					<a href="/conformance/procedures/">Procedimientos de prueba</a>, o abre la{" "}
					<a href="/procedures/wcag-22-aa-checklist.html">hoja de trabajo de WCAG 2.2 AA</a>.
				</dd></div>
				<div><dt>Un informe en el orden de revisión</dt>
				<dd>
					El informe HTML agrupa las preguntas en «Probable fallo: confírmelo», «Probablemente
					cumple: confírmelo» y «Lo debe revisar una persona», y termina con lo que queda para una
					persona, criterio por criterio. Consulta el{" "}
					<a href="/results-reports/html-report/">Informe HTML</a>, o abre un{" "}
					<a href="/sample-report.html">informe de ejemplo</a>.
				</dd></div>
			</dl>
			<p>
				En CI, los informes JUnit y SARIF también pueden hacer fallar la compilación por los
				hallazgos que tienden hacia <code>fail</code> (desactivado por defecto). Una{" "}
				<a href="/conformance/baseline/">baseline</a> acepta los hallazgos que una página ya tiene,
				así que solo los nuevos rompen la compilación.
			</p>
			</div>
			<ExampleFinding
				locale="es"
				caption={<>Un hallazgo del <a href="/sample-report.html">informe de ejemplo</a>: una imagen cuyo texto alternativo es un nombre de archivo.</>}
				summary={<>La alternativa textual de este <code>{"<img>"}</code>, "IMG_2041.jpg", parece un nombre de archivo.</>}
				leanLabel="Probable fallo:"
				lean="Un nombre de archivo, una dirección web o una palabra genérica no dice lo que muestra la imagen."
			/>
			</div>
			</Band>

			<Band tone="sunken">
			<h2>Un motor, varios paquetes</h2>
			<p className="home-intro">
				surea11y es una familia de paquetes en torno a un mismo motor. Instala el que coincida con
				cómo ya pruebas, junto con <code>@surea11y/core</code>:
			</p>
			<PackageCards items={packages} installLabel="Instalar" />
			<p>
				<a href="/getting-started/">Primeros pasos</a> explica la instalación y el uso de cada
				paquete. Para probar el motor sin una suite de pruebas, carga el{" "}
				<a href="/getting-started/standalone/#from-the-browser-console">bundle independiente</a> en
				cualquier página y analízala desde la consola del navegador.
			</p>
			<p>
				¿Vas a crear tu propia herramienta sobre el motor?{" "}
				<a href={`${core}/docs/BUILDING_ON_CORE.md`}><code>BUILDING_ON_CORE.md</code></a> (en
				GitHub, en inglés) explica el contrato estable y cómo presentar los resultados sin afirmar
				más de lo que dicen.
			</p>
			</Band>

			<Band>
			<h2>Qué más lo distingue</h2>
			<dl className="home-features">
				<div><dt>Nombra un estándar y obtén sus reglas</dt>
				<dd>
					<code>{"{ wcag: { version: '2.2', level: 'AA' } }"}</code> o{" "}
					<code>profile: 'wcag21-aa'</code> ejecuta las reglas de esa versión y ese nivel. Un
					estándar más allá de WCAG, nacional o propio, llega como un{" "}
					<a href="/configuration/packs/">pack</a>. Consulta{" "}
					<a href="/configuration/engine-options/#selecting-which-rules-run">Seleccionar qué reglas se ejecutan</a>.
				</dd></div>
				<div><dt>Varios estándares en un solo análisis</dt>
				<dd>
					<code>profile: ['wcag22-aa', 'wai-aria-1.2']</code> juzga la página con cada uno, y cada
					hallazgo dice qué hace de él cada perfil. Nada se cuenta dos veces. Consulta{" "}
					<a href="/configuration/engine-options/#several-profiles">Varios perfiles a la vez</a>.
				</dd></div>
				<div><dt>Ningún criterio se cumple con pruebas parciales</dt>
				<dd>
					Un criterio de WCAG se cumple solo cuando sus reglas comprueban todo lo que pide, y
					todavía no lo hace ninguno. Así que, cuando todas las reglas de un criterio cumplen, el
					criterio resulta <code>cantTell</code>: una persona comprueba el resto. Consulta el{" "}
					<a href="/conformance/wcag-mapping/">Mapeo de conformidad con WCAG</a>.
				</dd></div>
				<div><dt>Los aprobados por poco se señalan</dt>
				<dd>
					El contraste, el tamaño del objetivo y el espaciado del texto informan de un{" "}
					<code>margin</code> cuando un <code>pass</code> quedó cerca del límite. Un texto con
					4,52:1 frente a un mínimo de 4,5:1 cumple, y el margen muestra lo cerca que estuvo.
					Consulta <a href="/results-reports/output-schema/#margin"><code>margin</code></a>.
				</dd></div>
				<div><dt>Fallos de WCAG, no detalles de la especificación</dt>
				<dd>
					Cuando solo se incumple WAI-ARIA o el modelo de contenido de HTML, y el nombre, el rol y
					el valor de los que dependen las personas siguen funcionando, las reglas preguntan en
					lugar de fallar. Para fallar por la propia especificación, añade el{" "}
					<a href="/configuration/packs/#wai-aria-pack">pack de WAI-ARIA</a>.
				</dd></div>
				<div><dt>Medido tal como lo dibuja el navegador</dt>
				<dd>
					En un navegador, el contraste se mide sobre la página pintada, incluido el texto generado
					y el propio lienzo del navegador.
				</dd></div>
				<div><dt>Componentes web y listeners de script</dt>
				<dd>
					Los elementos personalizados se comprueban por el nombre, el rol y los estados que
					exponen. Dos hooks opcionales permiten a un análisis leer los{" "}
					<code>ElementInternals</code> privados y los listeners de eventos añadidos desde script.
					Consulta{" "}
					<a href="/getting-started/standalone/#internals-hook">Componentes web con internals privados</a>{" "}
					y{" "}
					<a href="/getting-started/standalone/#listener-and-live-region-hooks">Manejadores de clic y regiones vivas</a>.
				</dd></div>
			</dl>
			</Band>

			<Band tone="feature">
			<h2 id="checked-against-the-act-corpus">Verificado contra el corpus de ACT</h2>
			<div className="home-columns">
			<p>
				El motor incluye {rules.length} reglas. Las que tienen una contraparte en{" "}
				<a href="https://www.w3.org/WAI/standards-guidelines/act/rules/"><span lang="en">W3C ACT Rules</span></a>{" "}
				se ejecutan contra los casos de prueba que el W3C publica para ellas: 957 ejemplos en 60
				reglas de ACT.
			</p>
			<p>
				El motor no falla en ninguno de los ejemplos que ACT marca como aprobados o no aplicables,
				ni en jsdom ni en Chromium. Por tanto, no informa falsos positivos en ese corpus. Es un
				resultado sobre esos ejemplos, no una garantía para cualquier página.
			</p>
			<p>
				De los ejemplos que ACT marca como fallidos, 22 quedan sin señalar en jsdom y 17 en
				Chromium. En su mayoría son juicios de valor, como si un encabezado describe el contenido
				que tiene debajo.{" "}
				<a href={`${core}/docs/ACT_RULE_MAPPING.md`}><code>ACT_RULE_MAPPING.md</code></a> (en
				GitHub, en inglés) explica cada uno.
			</p>
			<p>
				Dos informes <a href="/results-reports/earl-report/">EARL</a> registran el resultado de
				cada caso, incluidos los aprobados y los no aplicables:{" "}
				<a href="https://surea11y.github.io/act-report/act-report.jsonld">en jsdom</a> y{" "}
				<a href="https://surea11y.github.io/act-report/act-report-browser.jsonld">en Chromium</a>.
			</p>
			<p>
				Consulta <a href="/conformance/engine-testing/">Cómo se prueba el motor</a>.
			</p>
			</div>
			</Band>

			<Band>
			<h2>Principios clave</h2>
			<dl className="home-principles">
				<div><dt>Determinista</dt>
				<dd>La misma página, en las mismas condiciones y con las mismas opciones, recibe las mismas decisiones. Las animaciones se detienen durante el análisis.</dd></div>
				<div><dt>Conservador</dt>
				<dd><code>fail</code> se reserva para violaciones objetivas, así que las falsas alarmas son poco frecuentes.</dd></div>
				<div><dt>Trazable</dt>
				<dd>Las reglas se asignan a los criterios de éxito de WCAG a los que se aplican.</dd></div>
				<div><dt>Salida estable</dt>
				<dd>Los identificadores de regla y los campos del resultado no cambian con el idioma.</dd></div>
				<div><dt>Independiente del framework</dt>
				<dd>Se ejecuta en jsdom o en cualquier framework de automatización de navegador.</dd></div>
				<div><dt>Extensible</dt>
				<dd>Añade tus propias reglas, perfiles y estándares como packs.</dd></div>
				<div><dt>Localizado</dt>
				<dd>Mensajes en inglés, francés, alemán, español y japonés.</dd></div>
			</dl>
			</Band>

			<Band tone="sunken" className="home-philosophy">
			<h2>Filosofía</h2>
			<p className="home-motto">
				Automatiza lo que se puede determinar objetivamente. Nunca finjas automatizar lo que no se puede.
			</p>
			<p>
				Algunos requisitos de WCAG se pueden comprobar con total confianza. Otros necesitan juicio
				humano o conocimiento del contexto. Una puntuación única borra esa diferencia; surea11y la
				informa. Por eso existe <code>cantTell</code>.
			</p>
			</Band>

			<Band>
			<h2>Lo que surea11y no detecta</h2>
			<p className="home-intro">Por ejemplo, surea11y no:</p>
			<ul className="home-limits">
				<li>confirma que un texto alternativo sea <em>significativo</em>, solo que esté presente (sí pregunta por un texto alternativo que parece un nombre de archivo);</li>
				<li>sabe si un mensaje de error realmente <em>explica</em> el problema;</li>
				<li>detecta una trampa de teclado, que requiere una interacción real a lo largo del tiempo;</li>
				<li>aplica zoom a la página: el reajuste y el texto cortado se miden solo en una página analizada al ancho estrecho que indican.</li>
			</ul>
			<p>
				Algunos de estos aspectos no se comprueban en absoluto, así que ningún{" "}
				<code>cantTell</code> los sustituye: un resultado sin ninguno no significa que se hayan
				cubierto. Consulta <a href="/help/known-limitations/">Limitaciones conocidas</a> para ver
				la lista completa.
			</p>
			</Band>
		</>
	);
}

export function OverviewAbout() {
	return (
		<section className="stewardship" aria-labelledby="about-the-project">
			<h2 id="about-the-project" className="stewardship-label">Sobre el proyecto</h2>
			<p className="stewardship-lead">
				surea11y es un proyecto independiente de código abierto, desarrollado a la vista de todos.
			</p>
			<p className="stewardship-body">
				<code>@surea11y/core</code> y todos los paquetes de integración están publicados en{" "}
				<a href="https://www.npmjs.com/org/surea11y">npm</a>. Las incidencias, las conversaciones y
				cada cambio son públicos en <a href="https://github.com/SureA11y">GitHub</a>, y las
				preguntas, los avisos de barreras y las contribuciones son bienvenidos. Consulta{" "}
				<a href="https://github.com/SureA11y/core/blob/main/CONTRIBUTING.md">
					<code>CONTRIBUTING.md</code>
				</a>{" "}
				(en inglés) para ver las pautas de contribución.
			</p>
			<p className="stewardship-body" id="about-the-name">
				<strong>Sobre el nombre.</strong> surea11y se lee <span lang="en">«sure ally»</span>,
				«aliado seguro» en inglés. «a11y» es la abreviatura habitual de{" "}
				<span lang="en">accessibility</span> (accesibilidad): una a, las once letras de en medio
				y una y. Escrito con 11, también parece <span lang="en">«ally»</span>. Así, el nombre
				dice dos cosas a la vez: un aliado fiable para los equipos que hacen el trabajo, y un
				recordatorio de asegurarse de que la accesibilidad forma parte del producto desde el
				principio, pensada pronto y en el diseño, no añadida al final.
			</p>
			<div className="stewardship-byline">
				<p className="stewardship-credit">
					<span className="stewardship-credit-label">Creado y mantenido actualmente por</span>{" "}
					<span className="stewardship-name">Jorge Rumoroso</span>
				</p>
				<p className="stewardship-role">
					Especialista en accesibilidad digital, con experiencia profesional en auditoría,
					estándares y gobernanza de la accesibilidad. Creé surea11y como la herramienta que quería
					para mis propias auditorías: una que dice lo que sabe, y lo que no.
				</p>
				<p className="stewardship-link">
					<a href="https://www.linkedin.com/in/jorgerumoroso/">Perfil en LinkedIn</a>
				</p>
			</div>
		</section>
	);
}
