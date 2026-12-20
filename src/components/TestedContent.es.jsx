import React from "react";
import { CodeBlock } from "./design-system/core/CodeBlock.jsx";
import { DataTable } from "./design-system/data/DataTable.jsx";

// Official asset location (Q-5). These URLs are permanent.
const badge = "https://surea11y.dev/badge";
// What this page shows and offers to download is served by the site itself.
const ownBadge = "/badge";

const variants = ["light", "dark", "mono-light", "mono-dark"];

const sizeRows = [
	{ id: "20", size: "20", use: "Junto a otras insignias de un README", dims: "128 × 20" },
	{ id: "26", size: "26", use: "El tamaño por defecto", dims: "166 × 26" },
	{ id: "32", size: "32", use: "Declaraciones de accesibilidad y documentación", dims: "204 × 32" },
];

function Downloads(_, row) {
	return variants.map((variant, i) => (
		<React.Fragment key={variant}>
			{i > 0 && " · "}
			<a href={`${ownBadge}/surea11y-tested-${variant}-${row.size}.svg`} download>
				{`${variant}-${row.size}.svg`}
			</a>
		</React.Fragment>
	));
}

export function TestedContent() {
	return (
		<>
			<p>
				{/* Decorative here: the <h1> above already says "surea11y · tested". */}
				<img
					src={`${ownBadge}/surea11y-tested-light-32.svg`}
					alt=""
					width="204"
					height="32"
				/>
			</p>
			<p>
				<strong>
					<code>surea11y · tested</code> significa que SureA11y forma parte habitual de cómo se
					prueba la accesibilidad de un proyecto.
				</strong>{" "}
				Dicho de forma sencilla: <em>probado con SureA11y</em>.
			</p>
			<p>
				Eso es todo lo que significa. Describe cómo prueban su trabajo las personas que están
				detrás de un sitio, una aplicación o un proyecto. No dice nada sobre el resultado de esas
				pruebas.
			</p>

			<h2>Lo que no significa</h2>
			<p>La insignia no significa:</p>
			<ul>
				<li>que el sitio, la aplicación o el proyecto sea accesible;</li>
				<li>que cumpla con WCAG ni con ninguna otra norma;</li>
				<li>que haya superado una auditoría de accesibilidad, ni todas las comprobaciones automáticas;</li>
				<li>que SureA11y lo haya auditado, certificado, aprobado o respaldado;</li>
				<li>que no tenga barreras de accesibilidad.</li>
			</ul>
			<p>
				«<span lang="en">Tested</span>» describe cómo se prueba un proyecto, no un resultado. No
				significa que se hayan superado todas las comprobaciones, ni que se haya evaluado cada
				criterio de WCAG.
			</p>

			<h2>Quién la pone</h2>
			<p>
				Las personas que gestionan el proyecto o el sitio. La muestran ellas mismas, como una
				declaración propia sobre su forma de trabajar. SureA11y no emite la insignia, no lleva una
				lista de quién la usa y no revisa cada uso. La insignia se aplica solo a lo que SureA11y
				prueba realmente.
			</p>
			<p>
				A quien la usa se le pide que siga <a href="#rules">las reglas de más
				abajo</a>. Esas reglas públicas, y la explicación de esta página, a la que lleva cada
				insignia directamente o a través de la declaración de accesibilidad de su sitio, son lo que
				mantiene claro su significado.
			</p>

			<h2>Si has visto esta insignia</h2>
			<p>
				Las personas que están detrás de este sitio o proyecto dicen que lo comprueban con
				SureA11y, una herramienta automática de pruebas de accesibilidad, como parte de su forma de
				probarlo.
			</p>
			<p>
				Las comprobaciones automáticas encuentran algunas barreras, no todas. Así que la insignia
				te dice cómo trabajan, no que el sitio sea accesible.
			</p>
			<p>
				Si encuentras una barrera, díselo: su declaración de accesibilidad o su página de contacto
				es el lugar para comunicarla.
			</p>

			<h3>Lo que las pruebas automáticas pueden y no pueden decir</h3>
			<p>
				SureA11y comprueba las páginas con reglas de accesibilidad. Algunas preguntas pueden
				resolverse a partir de la propia página, con la misma respuesta cada vez. Otras dependen
				del significado, del contexto o de cómo funciona algo en el uso real, y solo una persona
				puede valorarlas.
			</p>
			<p>SureA11y las mantiene separadas. Cada comprobación termina con uno de cuatro resultados:</p>
			<ul>
				<li>
					<strong lang="en">pass</strong>: la comprobación no encontró ninguna violación en lo que puede
					determinar;
				</li>
				<li>
					<strong lang="en">fail</strong>: la comprobación encontró una violación que puede determinar
					con certeza;
				</li>
				<li>
					<strong lang="en">can't tell</strong>: la comprobación encontró algo que una persona
					tiene que valorar, e indica qué revisar;
				</li>
				<li>
					<strong lang="en">not applicable</strong>: la comprobación no tenía nada que examinar.
				</li>
			</ul>
			<p>
				Cuando SureA11y no puede estar seguro, responde «<span lang="en">can't tell</span>» en
				lugar de adivinar. Esa honestidad también significa que los resultados automáticos nunca
				son la imagen completa. Las pruebas hechas por personas, con teclado, lectores de
				pantalla, zoom y tareas reales, son una actividad distinta, y esta insignia no las
				representa.
			</p>
			<p>
				Ninguna herramienta, tampoco SureA11y, puede determinar por sí sola que un sitio sea
				accesible o cumpla con WCAG.
			</p>

			<h2>Si quieres usar esta insignia</h2>
			<p>
				<strong>Muestra cómo pruebas, con honestidad.</strong> La insignia le dice a la gente que
				las comprobaciones automáticas de accesibilidad forman parte de cómo construyes, y la
				enlaza con una explicación clara de lo que esas comprobaciones pueden y no pueden
				encontrar, para que no tengas que escribirla tú.
			</p>
			<p>
				También le da a tu declaración de accesibilidad o a tu sección «Cómo probamos» algo
				concreto a lo que remitir. Y hace visibles las pruebas de accesibilidad como parte del
				trabajo de ingeniería habitual, como las insignias de compilación y de pruebas que tiene
				al lado.
			</p>

			<h3>¿Puedes usarla?</h3>
			<p>
				Puedes mostrar <code>surea11y · tested</code> en algo solo mientras se cumplan <strong>las cuatro</strong> condiciones:
			</p>
			<ol>
				<li>
					<strong>SureA11y comprueba lo que lleva la insignia.</strong> Se ejecuta sobre esas mismas páginas, pantallas o componentes, no solo sobre algo relacionado con ellos. Puede ejecutarse con{" "}
					<a href="/getting-started/">
						<code>@surea11y/core</code>
					</a>
					, la <a href="/getting-started/cli/">CLI</a>, una integración oficial o cualquier herramienta que ejecute el motor de SureA11y.
				</li>
				<li>
					<strong>Se ejecuta cada vez que eso cambia, o con una periodicidad fija.</strong> Puede ser en CI, en tu batería de pruebas o como comprobación antes de cada versión. Probarlo una vez no cuenta.
				</li>
				<li>
					<strong>Alguien actúa sobre los resultados.</strong> Una persona los revisa, o tus herramientas actúan sobre ellos, por ejemplo haciendo fallar una compilación de CI. Unos resultados que nadie mira no cuentan. La insignia no dice cuáles fueron los resultados ni qué se hizo con ellos. Eso es asunto tuyo y de tus usuarios.
				</li>
				<li>
					<strong>Publicas cómo gestionas la accesibilidad.</strong> Junto a la insignia, en tu README o en tu declaración de accesibilidad, publica un texto breve que diga:
					<ul>
						<li>qué comprueba SureA11y, con qué frecuencia y con qué reglas y, si cubre solo una parte de lo que lleva la insignia, qué parte;</li>
						<li>que las comprobaciones automáticas encuentran solo algunas barreras y son una parte de cómo gestionas la accesibilidad;</li>
						<li>qué más haces, como otras pruebas o revisiones, y quién es responsable, o que todavía no haces nada más;</li>
						<li>cómo puede avisarte la gente de una barrera.</li>
					</ul>
					Un enlace a tu flujo de CI puede formar parte de él, pero no lo sustituye.
				</li>
			</ol>
			<p>
				Por ejemplo, si pruebas tu sitio web pero no tu aplicación, la insignia va solo en el sitio web. Una insignia en un pie de página compartido por varios sitios sugiere que todos se prueban. Si no es así, ponla donde está la parte probada, o indica a su lado qué se prueba.
			</p>
			<p>Esto, por sí solo, no basta:</p>
			<ul>
				<li>tener instalado un paquete de SureA11y;</li>
				<li>haberlo ejecutado una vez;</li>
				<li>que un proveedor o una dependencia tuya use SureA11y en su propio producto.</li>
			</ul>
			<p>
				Cuando alguna de las cuatro deje de cumplirse, quita la insignia.
			</p>
			<p>
				Las comprobaciones automáticas encuentran algunas barreras, no todas. La insignia no exige otros tipos de prueba, solo que digas con sinceridad lo que haces. Te animamos a hacerlos, y el ejemplo de declaración de más abajo muestra cómo describirlos.
			</p>
			<p>
				No necesitas superar todas las comprobaciones, alcanzar una puntuación, registrarte ni
				pedirnos permiso. Puedes mostrar la insignia oficial <code>surea11y · tested</code>, sin
				modificar, de acuerdo con estas reglas. El permiso no cubre ningún otro uso. Si una
				insignia deja de cumplir las reglas, el permiso para ella termina y podemos pedirte que la
				quites.
			</p>

			<h3>Añádela</h3>
			<p>
				<strong>README de GitHub.</strong> Esta versión sigue el tema claro u oscuro de quien lo
				lee:
			</p>
			<CodeBlock
				lang="html"
				lines={[
					'<a href="https://surea11y.dev/tested">',
					"  <picture>",
					`    <source media="(prefers-color-scheme: dark)" srcset="${badge}/surea11y-tested-dark-20.svg">`,
					`    <img src="${badge}/surea11y-tested-light-20.svg" alt="SureA11y tested" width="128" height="20">`,
					"  </picture>",
					"</a>",
				]}
			/>
			<p>
				<strong>Otros README (Markdown):</strong>
			</p>
			<CodeBlock
				lines={[
					`[![SureA11y tested](${badge}/surea11y-tested-light-20.svg)](https://surea11y.dev/tested)`,
				]}
			/>
			<p>
				<strong>Sitio web.</strong> Descarga el archivo que encaje con el fondo sobre el que va, y
				sírvelo desde tu propio sitio. Así los navegadores de tus visitantes no se conectan a
				surea11y.dev.
			</p>
			<CodeBlock
				lang="html"
				lines={[
					'<a href="https://surea11y.dev/tested">',
					'  <img src="/path/to/surea11y-tested-light-26.svg" alt="SureA11y tested" lang="en" width="166" height="26">',
					"</a>",
				]}
			/>
			<h4>Archivos</h4>
			<DataTable
				caption="Archivos de la insignia"
				columns={[
					{ key: "size", label: "Tamaño" },
					{ key: "use", label: "Para qué usarlo", wrap: true },
					{ key: "dims", label: "Ancho × alto" },
					{ key: "download", label: "Descarga", wrap: true, render: Downloads },
				]}
				rows={sizeRows}
			/>
			<p>
				<code>light</code> y <code>dark</code> son a todo color. <code>mono-light</code> y{" "}
				<code>mono-dark</code> son de un solo color, para contextos en escala de grises. Usa{" "}
				<code>light</code> o <code>mono-light</code> sobre fondos claros, y <code>dark</code> o{" "}
				<code>mono-dark</code> sobre fondos oscuros.
			</p>

			<h3>Mantenla accesible</h3>
			<p>
				Usa los fragmentos tal cual. El texto alternativo de la imagen,{" "}
				<code>SureA11y tested</code>, se convierte en el nombre del enlace, y no hace falta nada
				más. No añadas <code>aria-label</code> ni <code>title</code>.
			</p>
			<p>
				El texto alternativo usa las palabras visibles de la insignia, en el mismo orden. Quienes
				controlan el ordenador con la voz dicen lo que ven («clic en{" "}
				<span lang="en">SureA11y tested</span>»), y eso tiene que coincidir. Por eso no es «
				<span lang="en">Tested with SureA11y</span>», aunque eso sea lo que significa la insignia.
				Esta página aporta el significado completo.
			</p>
			<p>
				Mantén el texto alternativo en inglés en
				cualquier idioma, para que siempre coincida con la insignia. En una página en otro idioma,
				añade <code>lang="en"</code> a la imagen para que los lectores de pantalla lo pronuncien
				correctamente.
			</p>

			<h3 id="rules">Reglas</h3>
			<ul>
				<li>
					Usa los archivos oficiales de la insignia tal cual. No los redibujes, cambies de color ni
					estires, ni los metas en un escudo o un sello.
				</li>
				<li>
					El check verde es la marca de SureA11y, no un resultado. Nunca añadas puntuaciones,
					porcentajes, recuentos de incidencias, aprobado/suspenso ni colores a la insignia ni a su
					lado.
				</li>
				<li>
					No presentes la insignia como una certificación, un sello, una aprobación o un respaldo
					de SureA11y.
				</li>
				<li>
					No la combines con el nombre o el logotipo de una norma como una sola marca, por ejemplo
					la insignia junto a «WCAG 2.2 AA», ni la presentes como prueba de conformidad.
				</li>
				<li>
					No digas que tu producto es accesible, conforme, certificado o aprobado por tener la
					insignia.
				</li>
				<li>
					Enlaza la insignia a esta página, o a la parte de tu declaración de accesibilidad que explica
					cómo usas SureA11y. Si la enlazas a tu declaración, enlaza esa parte, no el principio de la
					página, y asegúrate de que esa parte enlace a esta página. Donde no puedas enlazar, como en
					papel, añade la dirección <code>surea11y.dev/tested</code> como texto si hay espacio.
				</li>
			</ul>

			<h3>En una declaración de accesibilidad</h3>
			<p>
				La insignia encaja en la sección de una declaración de accesibilidad que explica cómo se
				prueba el sitio. Describe lo que haces realmente, no el resultado. Tu declaración puede
				seguir indicando WCAG y tu estado de conformidad en su propia sección.
			</p>
			<p>Ejemplo para adaptar. Completa o borra cada corchete para que sea cierto en tu caso:</p>
			<blockquote>
				<p>
					<strong>Cómo probamos</strong>
				</p>
				<p>
					Comprobamos [este sitio / <em>lo que pruebas</em>] con SureA11y, una herramienta
					automática de pruebas de accesibilidad, [en cada <span lang="en">pull request</span> / antes de cada versión /{" "}
					<em>con qué frecuencia</em>], [con sus reglas de WCAG 2.2 AA / <em>qué reglas</em>].
				</p>
				<p>
					Las comprobaciones automáticas encuentran algunas barreras,
					no todas, así que son solo una parte de cómo gestionamos la accesibilidad. [También{" "}
					<em>describe qué más haces y quién es responsable, p. ej. nuestro equipo de diseño revisa cada función nueva con teclado y con un lector de pantalla</em>
					. / Todavía no probamos de otras formas.]
				</p>
				<p>
					Si encuentras una barrera, por favor [avísanos: <em>cómo comunicarla</em>].
				</p>
			</blockquote>
			<p>
				Enlaza «SureA11y» en tu declaración a <code>https://surea11y.dev/tested</code>, para que
				quien la lea pueda ver qué cubre.
			</p>
			<p>Evita frases como estas, que convierten la insignia en una afirmación que no puede respaldar:</p>
			<ul>
				<li>«Nuestro sitio está probado con SureA11y y cumple WCAG 2.2 AA».</li>
				<li>«Accesibilidad verificada por SureA11y».</li>
				<li>«Ha superado las pruebas de accesibilidad de SureA11y».</li>
			</ul>

			<h3>Siguientes pasos</h3>
			<ul>
				<li>
					<a href="/configuration/ci-integration/">Ejecutar SureA11y en CI</a>
				</li>
				<li>
					<a href="/results-reports/">Resultados e informes</a>
				</li>
				<li>
					<a href="/help/known-limitations/">Limitaciones conocidas</a>
				</li>
			</ul>
		</>
	);
}
