import React from "react";
import engine from "../data/engine.generated.json";

export function RulesIntroContent() {
	return (
		<>
			<p>
				Los {engine.composites} resúmenes compuestos por Criterio de Éxito de WCAG no aparecen
				aquí. No son reglas configurables individualmente: pertenecen a{" "}
				<a href="/conformance/wcag-mapping/">Conformidad</a>.
			</p>
			<p>
				La columna Preguntas cuenta las preguntas que una regla puede dejar a una persona (
				<code>cantTell</code>). Cada una viene con pasos para responderla en la página de la regla.
			</p>
			<p>
				La columna Gravedad da el nivel más alto de una regla. Una regla gradúa cada hallazgo, así
				que en una página su resultado puede ser menor. Su página enumera todos los niveles, con su
				motivo.
			</p>
			<p>
				Para ver reglas automáticas frente a manuales, cómo se estructuran los ID de regla y las
				facetas de WCAG, consulta{" "}
				<a href="/rules/organization/">Cómo se organizan las reglas</a>.
			</p>
		</>
	);
}
