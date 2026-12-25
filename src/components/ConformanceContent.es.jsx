import React from "react";

export function ConformanceContent() {
	return (
		<>
			<p>
				<strong>Un análisis sin fallos no es, por sí solo, una declaración de conformidad con WCAG.</strong>{" "}
				Esta sección explica cómo los resultados de las reglas se combinan en un resultado por
				criterio, qué cubre ese resultado y qué no, y cómo condicionar la CI a los problemas nuevos
				sin bloquear cada compilación hasta que se arreglen los antiguos.
			</p>

			<h2>Mapeo de conformidad con WCAG</h2>
			<p>
				Mira cómo encajan las reglas, las facetas de cobertura y las reglas que informan de cada
				criterio de WCAG. Responde a la pregunta que importa: ¿qué puede decirte un resultado
				automatizado y dónde se detiene? Trata:
			</p>
			<ul>
				<li>por qué un criterio cuyas comprobaciones cumplieron todas queda en <code>cantTell</code>, comprobado en parte, y no en un vago «parece estar bien»;</li>
				<li>cómo apuntar a un nivel (A, AA o AAA) en cualquier versión de WCAG, con etiquetas o un perfil;</li>
				<li>qué criterios informa un análisis de unas pocas comprobaciones con nombre;</li>
				<li>la cláusula de EN 301 549 que reformula cada criterio.</li>
			</ul>
			<p>
				Consulta <a href="/conformance/wcag-mapping/">Mapeo de conformidad con WCAG</a>.
			</p>

			<h2>Procedimientos de prueba</h2>
			<p>
				Un análisis es la mitad de una evaluación; la otra mitad es una persona comprobando lo que
				las reglas no pueden decidir. Core te da también esa mitad. Para cada criterio que evalúan
				sus reglas, están los pasos que seguir, las herramientas necesarias y cómo se ve un
				cumplimiento y un fallo, en cinco idiomas. Úsalos como datos, como página de referencia o
				como hoja de trabajo, con un análisis o sin él. Consulta{" "}
				<a href="/conformance/procedures/">Procedimientos de prueba</a>.
			</p>

			<h2>Baseline / allowlist</h2>
			<p>
				No dejes que el primer análisis de un sitio existente bloquee cada compilación. Registra
				una vez lo que ya se conoce, y haz fallar la CI solo por problemas nuevos. Es la diferencia
				entre «no podemos publicar hasta que esto sea perfecto» y «detectamos regresiones desde
				hoy», y es lo que hace que un equipo active la puerta.
			</p>
			<ul>
				<li>También puede aceptar los hallazgos que tienden a <code>fail</code>.</li>
				<li>Una baseline cubre un análisis de varios perfiles.</li>
				<li>Una baseline escrita antes de una actualización sigue coincidiendo durante una versión menor.</li>
				<li>Un análisis cortado, o un resultado limitado, nunca pasa en silencio.</li>
			</ul>
			<p>
				Consulta <a href="/conformance/baseline/">Baseline / allowlist</a>.
			</p>

			<h2>Lo que la automatización no detecta</h2>
			<p>
				Cumplir todas las comprobaciones automatizadas no es lo mismo que ser accesible. Un análisis
				confirma que existe un texto alternativo, no que sea el correcto, y nunca pulsa una tecla.
				Saber dónde se detiene el análisis te dice cuánto trabajo queda. Trata:
			</p>
			<ul>
				<li>los criterios de WCAG que ninguna regla mira, agrupados por el motivo;</li>
				<li>casos frecuentes que un análisis da por buenos, y qué hace el motor con cada uno;</li>
				<li>cómo declara el motor una diferencia en lugar de adivinar;</li>
				<li>un proceso que combina análisis, comprobaciones manuales y una auditoría.</li>
			</ul>
			<p>
				Consulta <a href="/conformance/automation-limits/">Lo que la automatización no detecta</a>.
			</p>

			<h2>Cómo se prueba el motor</h2>
			<p>
				Una herramienta que juzga tus páginas debería mostrar cómo se la juzga a ella. Esta página recoge los resultados con los casos de prueba del W3C, cómo cambia el tiempo de análisis entre versiones, qué no demuestra ninguno de los dos y los comandos para repetirlos.
			</p>
			<p>
				Consulta <a href="/conformance/engine-testing/">Cómo se prueba el motor</a>.
			</p>
		</>
	);
}
