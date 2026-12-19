import React from "react";
import { formatDate, manualTest, released } from "./statementDates.js";

const core = "https://github.com/SureA11y/core";

export function AccessibilityStatementContent() {
	return (
		<>
			<p>
				Esta declaración se aplica a <strong>surea11y.dev</strong>, el sitio que estás consultando. No se
				refiere a los hallazgos obtenidos al analizar otros sitios; estos se explican en la sección{" "}
				<a href="/conformance/wcag-mapping/">Conformidad</a>.
			</p>

			<h2>Objetivo de conformidad</h2>
			<p>
				Este sitio aspira a cumplir con <a href="https://www.w3.org/TR/WCAG22/">WCAG 2.2</a> en
				Nivel AA. Sigue los mismos criterios de accesibilidad en todas las interfaces de SureA11y:
			</p>
			<ul>
				<li>
					El color nunca es la única señal. Los indicadores de estado y de estado activo siempre
					combinan el color con una segunda señal: un subrayado, un glifo, una palabra.
				</li>
				<li>Todo control interactivo tiene un contorno de foco visible y un objetivo mínimo de 44px.</li>
				<li>Todo icono que no sea puramente decorativo lleva una alternativa textual.</li>
			</ul>

			<h2>Cómo se prueba este sitio</h2>
			<p>
				Este sitio lo construye el mismo equipo que construye <code>@surea11y/core</code>, así que
				por coherencia, el sitio también se evalúa con nuestro propio motor. El equipo de SureA11y es responsable de la accesibilidad de este sitio.
			</p>
			<p>
				Cada cambio se analiza con <code>@surea11y/core</code> mismo, en un navegador real
				(Chromium, mediante <code>@surea11y/playwright</code>), frente a WCAG 2.2 AA a 375 y
				1280 px de ancho. No se despliega nada mientras ese análisis informe de un{" "}
				<code>fail</code>. Todo hallazgo real se corrige, no se justifica.
			</p>
			<p>
				Cada cambio pasa por una <span lang="en">pull request</span>, y una <span lang="en">pull request</span> no se puede fusionar mientras falle alguna comprobación, este análisis incluido.
			</p>
			<p>
				Ese análisis tiene límites honestos propios. Ve un solo estado de cada página, en esos dos
				anchos. Lo que no puede decidir lo informa como <code>cantTell</code> para que lo compruebe
				una persona. Consulta <a href="/help/known-limitations/">Limitaciones conocidas</a>.
			</p>
			<p>
				<a href="/tested/">
					<img
						src="/badge/surea11y-tested-light-32.svg"
						alt="SureA11y tested"
						lang="en"
						width="204"
						height="32"
					/>
				</a>
			</p>
			<p>
				<strong>El análisis automatizado establece un punto de partida, no un límite</strong>, así que no es la
				única comprobación que recibe este sitio. Es la postura sobre la que se construye todo este
				proyecto: las herramientas automatizadas no pueden decírtelo todo. Los cambios también
				están sujetos a pruebas manuales de accesibilidad:
			</p>
			<ul>
				<li>navegación solo con teclado;</li>
				<li>una pasada con lector de pantalla;</li>
				<li>
					una revisión de las cosas que ninguna herramienta automatizada puede juzgar: si un
					encabezado realmente describe lo que sigue, si el orden del foco coincide con el orden
					visual, si el contenido que solo aparece tras una interacción sigue siendo alcanzable.
				</li>
			</ul>
			<p>
				Las pruebas manuales se hicieron por última vez el <time dateTime={manualTest}>{formatDate(manualTest, "es")}</time>. Esta versión del sitio se publicó el <time dateTime={released}>{formatDate(released, "es")}</time>.
			</p>

			<h2>Carencias conocidas</h2>
			<ul>
				<li>
					El índice "En esta página" no resalta tu posición de desplazamiento actual: eso
					necesitaría JavaScript en el cliente, y este sitio no envía ninguno, por diseño. Los
					enlaces en sí funcionan con normalidad con teclado o lector de pantalla; solo falta el
					resaltado de "estás aquí" mientras te desplazas.
				</li>
				<li>
					Las muestras de código se muestran intencionadamente sobre un fondo oscuro aunque el
					resto del sitio es claro: la misma excepción de "una terminal es una terminal"
					documentada en el propio sistema de diseño de este sitio. Si esa combinación de
					contraste en particular te resulta difícil de leer, el texto de cada muestra de código
					sigue siendo totalmente seleccionable y copiable como texto plano.
				</li>
			</ul>

			<h2>Informar de un problema</h2>
			<p>
				Si algo en este sitio es difícil de usar con teclado, lector de pantalla o cualquier otra
				tecnología de asistencia, por favor{" "}
				<a href={`${core}/issues`}>abre un issue en GitHub</a>. Incluye la URL de la página, qué
				intentabas hacer y qué ocurrió en su lugar: el mismo nivel de detalle que querrías de
				cualquiera que informara de un error contra el motor mismo.
			</p>
		</>
	);
}
