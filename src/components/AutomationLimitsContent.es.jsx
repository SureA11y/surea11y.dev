import React from "react";
import engine from "../data/engine.generated.json";
import { CodeBlock } from "./design-system/core/CodeBlock.jsx";
import { Callout } from "./design-system/feedback/Callout.jsx";
import {
	AtAGlance,
	CaseList,
	FacetBar,
	FacetExample,
	FindingExample,
	NextSteps,
	Statement,
	UnseenCriteria,
	WayCards,
	rule,
} from "./ArticleParts.jsx";

const { procedures } = engine;
const facetTotal = procedures.facets.full + procedures.facets.partial + procedures.facets.manual;
const example = procedures.example;
const exampleTotal = example.facets.full + example.facets.partial + example.facets.manual;

const caseLabels = { whyLabel: "Por qué un análisis lo da por bueno", engineLabel: "Cómo puede ayudar una herramienta" };

const inSurea11y = (...ids) => (
	<span className="article-ref">
		En surea11y:{" "}
		{ids.map((id, i) => (
			<React.Fragment key={id}>
				{i ? ", " : ""}
				{rule(id)}
			</React.Fragment>
		))}
	</span>
);

const presentRows = [
	{
		id: "link-text",
		case: <>Un enlace dice «<span lang="en">Read more</span>» (Leer más)</>,
		why: "El enlace tiene nombre. Si el nombre dice adónde lleva es una cuestión de criterio.",
		engine: (
			<>
				Una herramienta puede reconocer frases genéricas, en varios idiomas, y preguntar por ellas
				en vez de darlas por buenas.
				{inSurea11y("link-name-quality")}
			</>
		),
	},
	{
		id: "alt-text",
		case: <>El texto alternativo de una imagen es «image», o un nombre de archivo</>,
		why: "Hay un atributo alt. Solo quien mira la imagen sabe si la describe.",
		engine: (
			<>
				Una herramienta puede marcar un nombre de archivo o una palabra de relleno como fallo
				probable, y preguntar por el resto.
				{inSurea11y("img-alt-quality")}
			</>
		),
	},
	{
		id: "label-source",
		case: "La única etiqueta de un campo es su placeholder",
		why: "El campo tiene nombre. Pero el placeholder desaparece en cuanto el usuario escribe.",
		engine: (
			<>
				Una herramienta puede preguntar siempre que el nombre de un campo venga solo de un
				placeholder, un title o texto oculto.
				{inSurea11y("form-control-programmatic-label-quality")}
			</>
		),
	},
	{
		id: "errors",
		case: <>Un formulario dice «<span lang="en">Invalid input</span>» (Entrada no válida), lejos del campo</>,
		why: "Existe un mensaje de error. Si ayuda, y si se oye, lo decide una persona.",
		engine: (
			<>
				Una herramienta puede comprobar que el mensaje esté vinculado al campo, y preguntar si se
				anunciará.
				{inSurea11y("invalid-field-error-message", "live-region-announcements")}
			</>
		),
	},
	{
		id: "contrast",
		case: "Texto sobre una foto o un degradado",
		why: "Una herramienta que lee el CSS ve un color, no lo que se pinta bajo el texto.",
		engine: (
			<>
				En un navegador real, una herramienta puede medir lo que se pinta. Donde no puede, debería
				decirlo y nombrar la causa, no adivinar una relación.
				{inSurea11y("contrast-computable")}
			</>
		),
	},
];

const stateRows = [
	{
		id: "stateful-label",
		case: <>Un interruptor dice siempre «<span lang="en">Switch to dark mode</span>» (Cambiar a modo oscuro), incluso en modo oscuro</>,
		why: "Cada estado tiene un nombre válido. El error está en el cambio, y un análisis lee un solo estado.",
		engine: "Ninguna herramienta lo decide. Analiza cada estado y comprueba a mano que el nombre lo sigue.",
	},
	{
		id: "keyboard",
		case: "Un diálogo no se lleva el foco, o no lo devuelve",
		why: "Un análisis de una página cargada no abre el diálogo ni pulsa una tecla.",
		engine: (
			<>
				Una herramienta puede comprobar que los widgets se alcanzan con Tab y que los manejadores de
				clic tienen un equivalente de teclado. Lo que hace una tecla sigue necesitando a una persona.
				{inSurea11y("widget-keyboard-focusable", "click-handler-keyboard-operable")}
			</>
		),
	},
	{
		id: "focus-style",
		case: "Un estilo de foco que desaparece",
		why: "Un estilo de foco no se dibuja hasta que una tecla pone el foco ahí.",
		engine: (
			<>
				Una herramienta puede preguntar cuando una hoja de estilos quita el contorno y nada lo
				sustituye.
				{inSurea11y("css-focus-indicator-suppressed")}
			</>
		),
	},
];

const unseenGroups = [
	{
		key: "watch",
		title: "Alguien tiene que ver o escuchar",
		why: "El vídeo, el audio y los destellos ocurren en el tiempo, no en el código de la página.",
		ids: ["1.2.3", "1.2.4", "1.2.5", "2.3.1"],
	},
	{
		key: "interact",
		title: "Solo ocurre cuando alguien actúa",
		why: "Una tecla, un gesto, pasar el puntero o cambiar un valor. Un análisis nunca lo hace.",
		ids: ["1.4.13", "2.1.2", "2.1.4", "2.5.1", "2.5.2", "2.5.4", "2.5.7", "3.2.1", "3.2.2"],
	},
	{
		key: "pages",
		title: "Compara páginas",
		why: "La coherencia de un sitio. Un análisis lee una página cada vez.",
		ids: ["2.4.5", "3.2.3", "3.2.4", "3.2.6"],
	},
	{
		key: "understand",
		title: "Hace falta entender",
		why: "Si el orden, las instrucciones o la tarea tienen sentido para quien lee.",
		ids: ["1.3.2", "1.3.3", "3.3.3", "3.3.4", "3.3.7"],
	},
];

const facetNotes = {
	"img-alt-attr-present": (
		<>
			Decidida por completo: {rule("img-alt-present")} falla una imagen sin él.
		</>
	),
	"text-alternative-quality": "Decidida en parte: las reglas preguntan por el texto sospechoso, una persona juzga el resto.",
	"decorative-null": "No la decide ninguna regla: solo una persona sabe si una imagen es puramente decorativa.",
};

export function AutomationLimitsContent() {
	return (
		<>
			<p>
				Las pruebas de accesibilidad automatizadas merecen la pena, y no son una auditoría. El
				problema real no es que las herramientas pasen cosas por alto. Es que un análisis en verde
				no dice <em>qué</em> pasó por alto.
			</p>
			<p>
				Esta página explica qué puede decidir un análisis y qué no, y cómo planificar el resto. Vale
				para cualquier herramienta. Sus ejemplos vienen de surea11y, el motor de código abierto que
				documenta este sitio.
			</p>

			<AtAGlance
				id="at-a-glance"
				title="De un vistazo"
				columns={[
					{
						key: "can",
						title: "Un análisis puede",
						items: [
							"encontrar lo que falta: texto alternativo, una etiqueta, un título de página;",
							"comprobar lo que sigue reglas exactas, como los id únicos;",
							"medir el contraste, el tamaño de los objetivos y el espaciado del texto;",
							"ejecutarse en cada cambio y detectar regresiones;",
							"señalar lo que necesita a una persona.",
						],
					},
					{
						key: "cannot",
						title: "Un análisis no puede",
						items: [
							"saber si un texto dice lo correcto;",
							"pulsar teclas, pasar el puntero o abrir un diálogo;",
							"ver un vídeo o escuchar un audio;",
							"comparar una página con otra;",
							"decirte que una página es conforme con WCAG.",
						],
					},
				]}
			/>

			<h2 id="three-ways">Tres formas en que un análisis en verde engaña</h2>
			<p>
				Un análisis ejecuta reglas sobre el código de la página y, en un navegador real, sobre su
				diseño. Las reglas comprueban los criterios de éxito de WCAG: los requisitos comprobables de las Pautas de
				Accesibilidad para el Contenido Web. Son rápidas y exactas; por eso tienen su sitio en CI. Aun así, se
				quedan cortas de tres formas.
			</p>
			<WayCards
				items={[
					{
						href: "#present-not-right",
						title: "Presente, pero no correcto",
						text: "Confirma que hay texto alternativo, no que describa la imagen.",
					},
					{
						href: "#one-state",
						title: "Un estado, sin comportamiento",
						text: "Lee la página tal como está. Nunca abre el diálogo ni pulsa una tecla.",
					},
					{
						href: "#no-rule",
						title: "Ni siquiera mirado",
						text: "Algunos criterios no tienen regla, y un análisis en verde no dice nada de ellos.",
					},
				]}
			/>
			<Statement>La tercera es la que más cuesta, porque es silenciosa.</Statement>

			<h2 id="present-not-right">Presente, pero no correcto</h2>
			<p>
				La mayoría de las reglas comprueban que algo está ahí, o lo miden contra un límite. En cada
				caso de abajo, la comprobación se cumple. Si el resultado sirve a una persona es una cuestión
				de criterio.
			</p>
			<CaseList rows={presentRows} {...caseLabels} />

			<h2 id="one-state">Un estado, sin comportamiento</h2>
			<p>
				Un análisis lee la página tal como está cuando se ejecuta. Lo que solo ocurre tras un clic,
				una tecla o un envío queda fuera de su vista.
			</p>
			<CaseList rows={stateRows} {...caseLabels} />
			<h3 id="scan-each-state">Analiza cada estado que importa</h3>
			<p>Pon la página en cada estado y vuelve a analizarla. Con surea11y y Playwright, por ejemplo:</p>
			<CodeBlock
				lines={[
					"await page.goto('https://example.com/account');",
					"const atLoad = await new A11yCoreBuilder({ page }).analyze();",
					"",
					"// Open the menu, then scan what it shows.",
					"await page.getByRole('button', { name: 'Menu' }).click();",
					"const menuOpen = await new A11yCoreBuilder({ page }).analyze();",
				]}
			/>
			<p>
				Para el modo oscuro y las pantallas estrechas, <code>.conditions()</code> lo hace por ti.
				Consulta{" "}
				<a href="/getting-started/playwright/">Playwright</a>. Lo que hace una tecla sigue
				necesitando a una persona con un teclado.
			</p>

			<h2 id="no-rule">Lo que ninguna regla mira</h2>
			<p>
				Esto es una lista, no una estimación. {procedures.criteriaWithoutRules.length} de los{" "}
				{procedures.criteria} criterios de WCAG 2.2 de nivel A y AA no tienen regla automatizada en
				surea11y {engine.version}. La mayoría necesita algo que ningún análisis de una página cargada
				tiene. Para ellos, el silencio de un análisis no significa nada.
			</p>
			<UnseenCriteria
				locale="es"
				groups={unseenGroups}
				other={{ title: "Otros", why: "Criterios que ninguna regla comprueba aún." }}
				level={(level) => `(${level})`}
			/>
			<p>
				Una buena herramienta los lista como trabajo para una persona, así que la lista no vive en
				la cabeza de nadie. surea11y incluye un procedimiento para cada uno: consulta{" "}
				<a href="/conformance/procedures/">Procedimientos de prueba</a>.
			</p>

			<h2 id="how-much">¿Cuánto detecta la automatización?</h2>
			<p>
				Los porcentajes publicados no coinciden, porque cuentan cosas distintas. Una forma de contar
				no depende de una muestra: dividir cada criterio en <em>facetas</em>, las cosas distintas que
				pide, y marcar hasta dónde pueden decidir las reglas cada una. surea11y publica ese desglose
				para cada criterio.
			</p>
			<h3 id="one-criterion">Un criterio, desglosado</h3>
			<p>
				{example.id} {example.title.es} tiene {exampleTotal} facetas: {example.facets.full} decididas
				por completo, {example.facets.partial} en parte, {example.facets.manual} solo por una
				persona. Tres de ellas:
			</p>
			<FacetExample locale="es" notes={facetNotes} />
			<h3 id="across-wcag">En WCAG 2.2 A y AA</h3>
			<FacetBar
				labels={{
					full: "decididas por completo por las reglas",
					partial: "decididas en parte",
					manual: "no las decide ninguna regla",
				}}
				caption={`Las ${facetTotal} facetas de los ${procedures.criteria} criterios, en surea11y ${engine.version}.`}
			/>
			<p>
				{procedures.facets.partial + procedures.facets.manual} de {facetTotal} facetas dejan algo a una
				persona.{" "}
				{procedures.criteriaAllFull === 0
					? "Ningún criterio se decide solo con reglas."
					: `Solo ${procedures.criteriaAllFull} criterios se deciden únicamente con reglas.`}
			</p>

			<h2 id="what-to-expect">Qué esperar de una herramienta</h2>
			<p>
				Una herramienta que no puede decidir tiene tres opciones: callar, adivinar o decirlo. Solo
				la última es segura. Hazle estas preguntas a cualquier herramienta, también a esta:
			</p>
			<dl>
				<dt>¿Dice cuándo no puede decidir?</dt>
				<dd>
					En un informe, un aprobado silencioso parece igual que uno real. En surea11y, una regla que
					no puede decidir informa <code>cantTell</code>: «esto lo tiene que decidir una persona».
				</dd>
				<dt>¿Dice cómo comprobarlo?</dt>
				<dd>
					Una pregunta solo sirve con los pasos para responderla. En surea11y, cada hallazgo trae los
					pasos de <a href="/results-reports/output-schema/#how-to-check">Cómo comprobarlo</a>.
				</dd>
				<dt>¿Dice qué mirar primero?</dt>
				<dd>
					Hay evidencia que apunta en un sentido. En surea11y, un hallazgo tiende hacia pass o fail
					(<a href="/results-reports/output-schema/#leans">Tendencias</a>), así que los fallos
					probables van primero.
				</dd>
				<dt>¿Se niega a aprobar lo que solo comprobó en parte?</dt>
				<dd>
					En surea11y, un criterio cuyas reglas se cumplen todas, pero no cubren todo lo que pide, da{" "}
					<code>cantTell</code>, no <code>pass</code>. Consulta{" "}
					<a href="/conformance/wcag-mapping/">Mapeo de conformidad con WCAG</a>.
				</dd>
			</dl>
			<h3 id="a-real-finding">Cómo es una buena respuesta</h3>
			<p>Aquí tienes una, para una imagen cuyo texto alternativo es un nombre de archivo.</p>
			<FindingExample
				locale="es"
				labels={{
					summary: "Qué dice",
					lean: "Hacia dónde tiende",
					steps: "Cómo comprobarlo",
					pass: "Se cumple cuando",
					fail: "Falla cuando",
				}}
				summary={
					<>
						La alternativa textual de este <code>{"<img>"}</code>, "IMG_2041.jpg", parece un nombre de archivo.
					</>
				}
				lean="Probable fallo: Un nombre de archivo, una dirección web o una palabra genérica no dice lo que muestra la imagen."
				caption={
					<>
						Un hallazgo real del <a href="/sample-report.html">informe de ejemplo</a> de surea11y.
					</>
				}
			/>
			<Callout tone="unknown" title="Un análisis limpio no es una declaración de conformidad">
				<p>
					Cero fallos significa que las comprobaciones que se ejecutaron no encontraron nada. Las
					preguntas abiertas, y lo que ninguna regla comprueba, siguen pendientes.
				</p>
			</Callout>

			<h2 id="with-a-person">Lo que queda en manos de una persona</h2>
			<p>Algunas comprobaciones siempre necesitarán a una persona, un teclado, un lector de pantalla y criterio:</p>
			<ul>
				<li>si los textos, las etiquetas y los mensajes significan lo que deben;</li>
				<li>el uso con teclado: orden de tabulación, trampas, foco en diálogos y menús;</li>
				<li>qué anuncia un lector de pantalla cuando la página cambia;</li>
				<li>zoom al 400 %, espaciado de texto cambiado, colores forzados;</li>
				<li>si la página se entiende.</li>
			</ul>
			<p>
				Unos pasos escritos hacen que este trabajo se pueda repetir. surea11y los incluye para cada
				criterio, en cinco idiomas: consulta <a href="/conformance/procedures/">Procedimientos de prueba</a>.
			</p>
			<Statement>La automatización reduce el trabajo manual. No lo elimina.</Statement>

			<h2 id="process">Un proceso que usa las dos</h2>
			<ol>
				<li>
					Analiza cada cambio en CI, en los estados que importan (<a href="/getting-started/">Primeros pasos</a>).
				</li>
				<li>
					Haz fallar la compilación solo por problemas nuevos (<a href="/conformance/baseline/">Baseline / allowlist</a>).
				</li>
				<li>
					Revisa las preguntas, primero los fallos probables (<a href="/results-reports/html-report/">Informe HTML</a>).
				</li>
				<li>Prueba a mano lo que ninguna regla cubre.</li>
				<li>Audita antes de un lanzamiento, tras un rediseño o para una declaración de conformidad.</li>
			</ol>

			<h2 id="next">Por dónde seguir</h2>
			<NextSteps
				items={[
					{
						key: "try",
						title: "Pruébalo en tus páginas",
						children: (
							<p>
								surea11y es gratuito y de código abierto. Se ejecuta en tus pruebas, en CI o desde la línea
								de comandos, y dice lo que no puede decidir. Consulta <a href="/getting-started/">Primeros pasos</a>.
							</p>
						),
					},
					{
						key: "person",
						title: "Una persona para lo que ninguna herramienta responde",
						children: (
							<p>
								Creé y mantengo surea11y, y trabajo en accesibilidad digital: auditorías, pruebas manuales
								y formación. Escríbeme por{" "}
								<a href="https://www.linkedin.com/in/jorgerumoroso/">LinkedIn</a>.
							</p>
						),
					},
				]}
			/>
		</>
	);
}
