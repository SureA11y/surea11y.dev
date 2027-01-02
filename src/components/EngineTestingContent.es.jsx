import React from "react";
import engine from "../data/engine.generated.json";
import rules from "../data/rules.generated.json";
import { CodeBlock } from "./design-system/core/CodeBlock.jsx";
import { DataTable } from "./design-system/data/DataTable.jsx";

const core = "https://github.com/SureA11y/core/blob/main";
const report = "https://surea11y.github.io/act-report";

export function EngineTestingContent() {
	return (
		<>
			<p>
				surea11y se comprueba con los casos de prueba del propio W3C, y su velocidad se mide frente a sus versiones anteriores. Esta página explica cómo, qué resultados da y qué no demuestra.
			</p>

			<h2 id="w3c-test-cases">Los casos de prueba del W3C</h2>
			<p>
				El W3C publica las <a href="https://www.w3.org/WAI/standards-guidelines/act/rules/"><span lang="en">ACT Rules</span></a>: cómo comprobar un problema de accesibilidad concreto, con páginas de ejemplo y la respuesta correcta para cada una. surea11y tiene una regla equivalente para 60 de ellas, y el W3C ofrece 957 ejemplos.
			</p>
			<p>
				Cada regla equivalente se ejecuta en todos sus ejemplos, dos veces: en jsdom, como la usan la línea de comandos y los matchers de prueba, y en Chromium, como la usan los paquetes de navegador.
			</p>
			<DataTable
				minWidth="24rem"
				caption={"Resultados de core 1.22.1 en los 957 ejemplos"}
				columns={[
					{ key: "what", label: "Qué salió mal", rowHeader: true },
					{ key: "jsdom", label: "jsdom" },
					{ key: "chromium", label: "Chromium" },
				]}
				rows={[
					{ id: "false-positives", what: "Ejemplos correctos que marca como fallo (falsos positivos)", jsdom: "0", chromium: "0" },
					{ id: "not-flagged", what: "Ejemplos incorrectos de los que no dice nada", jsdom: "22", chromium: "17" },
				]}
			/>
			<p>
				La mayoría de los ejemplos incorrectos de los que no dice nada requieren un juicio, como si un encabezado describe el texto que tiene debajo. <a href={`${core}/docs/ACT_RULE_MAPPING.md`}><code>ACT_RULE_MAPPING.md</code></a> (en GitHub, en inglés) los enumera todos con el motivo.
			</p>

			<h3 id="how-it-is-counted">Cómo se cuenta</h3>
			<ul>
				<li><strong>Una regla cada vez.</strong> Cada ejemplo está escrito para una regla ACT, así que solo se puntúa la regla equivalente. Otra regla puede fallar en la misma página por un problema distinto.</li>
				<li><strong>Una pregunta no es un fallo.</strong> Cuando una regla no puede decidir, devuelve <code>cantTell</code>. ACT lo permite. En un ejemplo incorrecto cuenta como detectado, porque se pide a una persona que lo mire.</li>
				<li><strong>Dos ejemplos XML se leen en jsdom las dos veces.</strong> Chromium muestra una página propia en su lugar, así que no queda nada del W3C que analizar.</li>
				<li><strong>Un falso positivo detiene una versión.</strong> La comprobación en jsdom se ejecuta antes de publicar cada versión, y un solo falso positivo la bloquea.</li>
			</ul>

			<h2 id="speed">Velocidad</h2>
			<p>
				Cada versión se mide en Chromium frente a la anterior, en las mismas páginas y por turnos, para que un momento lento afecte a ambas. Core 1.22.0 se midió en diez páginas grandes:
			</p>
			<ul>
				<li>Tardó entre un 2 y un 5 % menos que 1.21.1.</li>
				<li>Tardó 1,51 veces lo que tardaba 1.8.0 en la página que usa todas las reglas. Las reglas comprueban más que entonces, y eso lleva tiempo.</li>
				<li>Core 1.22.1 tarda lo mismo que 1.22.0.</li>
			</ul>
			<p>
				Solo se comparan versiones de surea11y. <a href={`${core}/docs/PERFORMANCE.md`}><code>PERFORMANCE.md</code></a> (en GitHub, en inglés) recoge el método y el historial desde 1.8.0.
			</p>

			<h2 id="what-this-does-not-show">Qué no demuestra</h2>
			<ul>
				<li><strong>Las páginas reales son más complejas.</strong> Los ejemplos del W3C son pequeños, y las reglas se desarrollaron con ellos. Que no haya falsos positivos ahí no es una promesa para cualquier página.</li>
				<li><strong>No cubre todas las reglas.</strong> surea11y {engine.version} tiene {rules.length} reglas, y muchas no tienen una regla ACT con la que comprobarse. Esas se apoyan en las pruebas propias de surea11y.</li>
				<li><strong>Tus tiempos serán distintos.</strong> Dependen de tus páginas y de tu equipo. Las páginas medidas son grandes a propósito, así que las pequeñas pueden ganar menos.</li>
				<li><strong>No dice nada sobre la conformidad.</strong> Consulta <a href="/conformance/automation-limits/">Lo que la automatización no detecta</a>.</li>
			</ul>

			<h2 id="check-it-yourself">Compruébalo por tu cuenta</h2>
			<p>
				Las dos comprobaciones están en el repositorio de core. Descargan los ejemplos del W3C, así que la primera vez tardan un rato:
			</p>
			<CodeBlock
				lines={[
					"git clone https://github.com/SureA11y/core.git",
					"cd core",
					"npm ci",
					"node scripts/act-report.js",
					"",
					"npx playwright install chromium",
					"node scripts/act-report.js --runner=chromium",
				]}
			/>
			<p>
				El resultado de cada ejemplo también se publica, para <a href={`${report}/act-report.jsonld`}>jsdom</a> y para <a href={`${report}/act-report-browser.jsonld`}>Chromium</a>, como informes <a href="/results-reports/earl-report/">EARL</a>. Se generan de nuevo cada semana con la última versión en npm.
			</p>
			<p>
				¿Has encontrado una página en la que surea11y marca como fallo algo que está bien? <a href="https://github.com/SureA11y/core/issues">Avísanos en GitHub</a>.
			</p>
		</>
	);
}
