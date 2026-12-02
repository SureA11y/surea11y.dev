import React from "react";
import { DataTable } from "./design-system/data/DataTable.jsx";

const formatRows = [
	{ format: <code>JSON</code>, use: "Integración, almacenamiento y procesamiento propio", audience: "Desarrollo y plataformas" },
	{ format: "HTML", use: "Revisión humana de un análisis concreto", audience: "QA y auditoría" },
	{ format: "SARIF", use: "Integración con herramientas de análisis de código", audience: "Equipos de desarrollo y seguridad" },
	{ format: "JUnit", use: "Vistas de pruebas de los paneles de CI", audience: "Equipos de desarrollo y QA" },
	{ format: "EARL", use: "Interoperabilidad e informes de implementación de reglas ACT", audience: "Estándares, investigación y conformidad" },
];

export function ResultsReportsContent() {
	return (
		<>
			<p>
				Cada análisis se devuelve como un único objeto JSON plano. Los cuatro formatos de informe se
				generan a partir de ese mismo objeto, cada uno pensado para un lector distinto. Elige el que
				se ajuste a quién va a mirarlo.
			</p>
			<DataTable
				label="Formatos de salida"
				rowKey="format"
				columns={[
					{ key: "format", label: "Formato" },
					{ key: "use", label: "Uso principal", wrap: true },
					{ key: "audience", label: "Audiencia" },
				]}
				rows={formatRows}
			/>

			<h2>Esquema de salida</h2>
			<p>
				El contrato que devuelve cada runner, y la fuente de todos los demás formatos. Vale la pena
				leerlo una vez si construyes algo sobre un resultado sin procesar. Incluye:
			</p>
			<ul>
				<li>una entrada por regla, incluido cada <code>pass</code> y <code>notApplicable</code>, nunca una lista de solo violaciones;</li>
				<li>detalle hasta el elemento, y un código de motivo para todo lo que una regla no pudo decidir;</li>
				<li>para cada hallazgo sin decidir de una regla de core, cómo lo responde una persona, y a veces hacia dónde apuntan los indicios (una <em>tendencia</em>);</li>
				<li>el resultado por criterio de WCAG;</li>
				<li>las reglas que un análisis no ejecutó cuando su presupuesto de tiempo lo cortó, para que nunca se lea como limpio.</li>
			</ul>
			<p>
				Consulta <a href="/results-reports/output-schema/">Esquema de salida</a> para la estructura
				completa.
			</p>

			<h2>Informe HTML</h2>
			<p>
				El informe para entregar a quien revisa y no quiere leer la salida sin procesar. Un único
				archivo que se abre en cualquier navegador, sin servidor ni compilación:
			</p>
			<ul>
				<li>un resumen en lenguaje llano, y después los fallos;</li>
				<li>las preguntas, ordenadas en probables fallos, probables cumplimientos y las que solo puede juzgar una persona, cada una con sus pasos para comprobarla;</li>
				<li>el resultado por criterio de WCAG, agrupado por nivel, y lo que queda para una persona;</li>
				<li>debajo, una tabla completa en la que buscar.</li>
			</ul>
			<p>
				Consulta <a href="/results-reports/html-report/">Informe HTML</a>.
			</p>

			<h2>Informe SARIF</h2>
			<p>
				Envía un análisis a GitHub Code Scanning, o a cualquier panel que lea SARIF, sin escribir un
				conversor. Cada hallazgo tiene una huella estable basada en su contenido, así que un panel
				lo sigue entre commits y una <a href="/conformance/baseline/">baseline</a> lo sigue
				filtrando. Un registro sin resultados significa que nada falló ni necesita revisión entre
				las comprobaciones que se ejecutaron; no es una declaración de conformidad. Consulta{" "}
				<a href="/results-reports/sarif-report/">Informe SARIF</a>.
			</p>

			<h2>Informe JUnit</h2>
			<p>
				Pon los resultados de accesibilidad en la vista de pruebas que ya tiene tu CI, junto a tus
				pruebas unitarias: GitLab, Azure DevOps, Jenkins, CircleCI. Cada criterio de WCAG es una
				suite y cada regla una prueba, así que un defecto repetido en una página es una sola prueba
				fallida.
			</p>
			<p>
				Un <code>cantTell</code> es una prueba omitida, salvo que elijas fallar por los que
				tienden a <code>fail</code>. Una suite en verde significa que las reglas que se ejecutaron no
				encontraron nada, no que el criterio se cumpla. Consulta{" "}
				<a href="/results-reports/junit-report/">Informe JUnit</a>.
			</p>

			<h2>Informe EARL</h2>
			<p>
				Un informe EARL del W3C en JSON-LD que <strong>declara el resultado de cada regla, no solo
				los fallos</strong>. Es el formato que acepta el grupo de comunidad ACT Rules para los
				informes de implementación, así que cualquiera puede examinar cómo implementa el motor cada
				regla. No es una certificación ni una prueba de conformidad con WCAG. Consulta{" "}
				<a href="/results-reports/earl-report/">Informe EARL</a>.
			</p>
		</>
	);
}
