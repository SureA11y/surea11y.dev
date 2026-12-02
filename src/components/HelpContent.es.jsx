import React from "react";

export function HelpContent() {
	return (
		<>
			<p>
				Aquí llegan dos tipos de pregunta. «¿Por qué ha hecho eso el motor?» se responde en las
				preguntas frecuentes. «¿Qué no hará nunca?» se responde igual de directo en Limitaciones
				conocidas, antes de que lo descubras por las malas.
			</p>

			<h2>Preguntas frecuentes</h2>
			<p>
				Las preguntas que surgen más a menudo, respondidas sin rodeos. Quince minutos aquí te
				ahorran buena parte de la depuración que se acaba haciendo de todos modos. Entre ellas:
			</p>
			<ul>
				<li>por qué una selección de etiquetas e ids de regla puede no ejecutar ninguna regla y aun así parecer limpia;</li>
				<li>por qué cada criterio de WCAG queda en <code>cantTell</code> aunque todas las comprobaciones se cumplan;</li>
				<li>por qué un componente web devuelve <code>cantTell</code>;</li>
				<li>por qué algunas reglas son <code>notApplicable</code> bajo jsdom o en un frame;</li>
				<li>qué cambia en tus resultados tras una actualización.</li>
			</ul>
			<p>
				Consulta <a href="/help/faq/">Preguntas frecuentes</a>.
			</p>

			<h2>Limitaciones conocidas</h2>
			<p>
				Los límites conocidos del motor, nombrados de antemano. Conocerlos es lo que te permite
				confiar en el resto de los resultados. Cada uno viene con qué hacer al respecto:
			</p>
			<ul>
				<li>qué no puede ver un análisis de un único estado de la página;</li>
				<li>qué depende de dónde lo ejecutes: jsdom, un navegador, los propios scripts de la página;</li>
				<li>qué no intenta adivinar, porque una suposición errónea sería peor que un honesto <code>cantTell</code>.</li>
			</ul>
			<p>
				Consulta <a href="/help/known-limitations/">Limitaciones conocidas</a>.
			</p>
		</>
	);
}
