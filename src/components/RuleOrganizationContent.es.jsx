import React from "react";
import rules from "../data/rules.generated.json";
import { DataTable } from "./design-system/data/DataTable.jsx";
import { ResultBadge } from "./design-system/results/ResultBadge.jsx";

const familyRows = [
	{ id: "present", ruleId: <code>img-alt-present</code>, family: <code>img</code>, intent: <code>present</code>, type: "automática" },
	{ id: "quality", ruleId: <code>img-alt-quality</code>, family: <code>img</code>, intent: <code>quality</code>, type: "manual" },
	{ id: "decorative", ruleId: <code>img-alt-decorative</code>, family: <code>img</code>, intent: <code>decorative</code>, type: "manual" },
];

export function RuleOrganizationContent() {
	return (
		<>
			<p>
				Esta página describe cómo están estructuradas las {rules.length} reglas del{" "}
				<a href="/rules/">catálogo</a>. Te ayuda a interpretar un resultado o a encontrar la regla
				que buscas. Refleja lo que existe en el conjunto de reglas, no un diseño abstracto.
			</p>

			<h2>Automáticas frente a manuales</h2>
			<p>
				Cada regla tiene uno de dos valores en la propiedad <code>type</code>. La diferencia está en
				lo que la regla es <em>capaz de decidir</em>, no en qué resultado informa.
			</p>
			<dl>
				<dt>automática</dt>
				<dd>
					Decide de forma determinista, sin heurísticas y sin adivinar. Puede informar{" "}
					<code>fail</code>. Aun así informa <code>cantTell</code> en las situaciones que se listan
					más abajo.
				</dd>
				<dt>manual</dt>
				<dd>
					Indica que una persona tiene que decidir: la regla no puede decidir si lo que encontró es
					un problema. Informa <code>cantTell</code> o <code>notApplicable</code>, y{" "}
					<code>pass</code> solo cuando encuentra la respuesta que no requiere juicio. Nunca informa{" "}
					<code>fail</code>.
				</dd>
			</dl>

			<h3 id="automatic-rules-that-report-canttell">Cuándo una regla automática informa cantTell</h3>
			<ul>
				<li>
					Existe una violación real, pero por sí sola no establece que el criterio de WCAG asignado
					falle. Es un requisito de autoría de ARIA, o el modelo de contenido de HTML, cuyo nombre,
					rol y valor expuestos siguen siendo válidos. Las reglas de estructura ARIA y HTML lo marcan
					con la incertidumbre <code>spec-only</code>.
				</li>
				<li>
					La regla decide que se incumple una buena práctica, no reclama ningún Criterio de Éxito, y
					lo que encontró no tiene por qué perjudicar a nadie: el rol o el elemento sigue llegando
					tal cual a la tecnología de asistencia. Ejemplos: <code>aria-allowed-role</code>,{" "}
					<code>landmark-unique</code>, etiquetadas como buena práctica.
				</li>
				<li>
					La regla solo puede confirmar que un mecanismo está <em>presente</em>. Si lo que está
					presente es válido le corresponde a una regla hermana: <code>aria-required-children</code>{" "}
					va emparejada con <code>aria-prohibited-children</code>.
				</li>
				<li>
					La regla no puede decidir sin adivinar, así que pregunta en lugar de fallar. Los casos se
					listan más abajo.
				</li>
				<li>
					La regla lanza una excepción. Se informa como <code>cantTell</code>, como red de
					seguridad.
				</li>
			</ul>
			<p>Los casos en que una regla pregunta en lugar de adivinar:</p>
			<ul>
				<li>
					un nombre que puede venir de una raíz shadow cerrada, de <code>ElementInternals</code> que
					el motor no puede leer o de contenido anidado a demasiada profundidad para leerlo (las
					reglas <code>*-name-present</code>);
				</li>
				<li>
					texto que puede recortarse o solaparse al aumentar el espaciado (
					<code>text-spacing-content-loss</code>);
				</li>
				<li>
					un bloque de consulta de medios de orientación que gira un elemento distinto del contenido
					de la página (<code>css-orientation-lock</code>);
				</li>
				<li>
					un texto provisional por debajo de su relación de contraste cuyos colores no se puede saber
					si son de la página o del navegador, o un carácter suelto que hace de nombre de su control
					por debajo de su relación de contraste (<code>contrast-minimum</code>);
				</li>
				<li>
					un color o tamaño que no se puede calcular (las reglas de contraste,{" "}
					<code>target-size-minimum</code>).
				</li>
			</ul>

			<h3 id="when-a-manual-rule-reports-pass">Cuándo una regla manual informa pass</h3>
			<p>
				<a href="/rules/landmark-unique/"><code>landmark-unique</code></a> no puede decidir si dos
				regiones de referencia que comparten nombre son un problema: la APG lo permite cuando su
				contenido es idéntico. Así que eso es <code>cantTell</code>. Pero «todos los nombres son
				distintos» es un hecho, así que eso es <code>pass</code>.
			</p>
			<p>
				Una regla que pide a una persona juzgar cada elemento que encuentra nunca informa{" "}
				<code>pass</code>. Si el texto alternativo de una imagen es preciso es una de esas preguntas.
			</p>
			<p>
				Una regla manual que solo pregunta donde una heurística encuentra una señal, y no encuentra
				ninguna, informa <code>notApplicable</code>, no <code>pass</code>. Solo se aplica a lo que
				señala su heurística, y no encontrar nada ahí no demuestra que todo esté bien.
			</p>
			<p>
				<a href="/rules/image-redundant-alt/"><code>image-redundant-alt</code></a> busca texto
				alternativo que repite el texto junto a la imagen. No encontrar ninguno no dice nada sobre si
				el texto alternativo es correcto. Estas reglas funcionan igual:
			</p>
			<ul>
				<li><a href="/rules/form-control-label-quality/"><code>form-control-label-quality</code></a></li>
				<li><a href="/rules/password-paste-enabled/"><code>password-paste-enabled</code></a></li>
				<li><a href="/rules/scrollable-region-focusable/"><code>scrollable-region-focusable</code></a></li>
				<li><a href="/rules/image-of-text/"><code>image-of-text</code></a></li>
			</ul>

			<h3 id="best-practice-rules">Reglas de buena práctica</h3>
			<p>
				Una regla etiquetada como buena práctica no reclama ningún Criterio de Éxito, y solo se ejecuta si el análisis la pide (core 1.21 y posteriores). Informa <code>fail</code> ante un hecho que la propia página muestra: ninguna región <code>main</code>, dos banners, un nivel de encabezado saltado (<a href="/rules/heading-order/"><code>heading-order</code></a>).
			</p>
			<p>
				Su <code>fail</code> dice que no se cumple la expectativa de la propia regla, no la de un criterio: ningún resultado agregado de WCAG lo cuenta. Cuando tiene que juzgarlo una persona, o el hallazgo puede no perjudicar a nadie, informa <code>cantTell</code> en su lugar, como arriba.
			</p>

			<h3 id="two-kinds-of-canttell">Dos clases de cantTell</h3>
			<p>
				<strong>Que una regla manual informe <code>cantTell</code> no es el mismo evento que una
				regla automática informe <code>cantTell</code>, aunque el valor sea idéntico.</strong> La
				regla automática ya decidió y te dice lo que encontró. La regla manual te dice que la
				cuestión no es decidible a partir del marcado en absoluto.
			</p>
			<p>
				En ambos casos, el <code>cantTell</code> de una regla de core dice cómo responderlo (
				<code>howToCheck</code>). Algunos dicen además hacia dónde apunta la evidencia de la página (
				<code>lean</code>). Consulta <a href="/results-reports/output-schema/#leans">Tendencias</a>.
				Para la referencia completa de resultado, gravedad y confianza, consulta el{" "}
				<a href="/results-reports/output-schema/">Esquema de salida</a>.
			</p>

			<h2>Cómo están estructurados los ID de regla</h2>
			<p>
				Un ID de regla generalmente es <code>&lt;family&gt;-&lt;intent&gt;</code>: a qué elementos o
				mecanismo apunta la regla, y luego qué pregunta hace sobre ellos. La familia de alternativas
				de imagen (WCAG 1.1.1) es el ejemplo más claro:
			</p>
			<DataTable
				label="Ejemplos de ID de regla"
				rowKey="id"
				columns={[
					{ key: "ruleId", label: "ID de regla", mono: true },
					{ key: "family", label: "Familia", mono: true },
					{ key: "intent", label: "Intención", mono: true },
					{ key: "type", label: "Tipo" },
				]}
				rows={familyRows}
			/>
			<dl>
				<dt><code>present</code></dt>
				<dd>Verifica que exista un mecanismo requerido. Normalmente automática.</dd>
				<dt><code>quality</code></dt>
				<dd>Verifica idoneidad, corrección o significado. Siempre manual.</dd>
				<dt><code>decorative</code></dt>
				<dd>Verifica el tratamiento correcto de contenido puramente decorativo. Siempre manual.</dd>
			</dl>
			<p>
				La intención determina si una regla <em>puede</em> ser automática. «¿Algo está presente?»
				suele ser decidible solo a partir del marcado; «¿es bueno?» casi nunca lo es.
			</p>
			<p>
				Esta es también la lógica detrás de los enlaces de <strong>Reglas relacionadas</strong> en
				cada página de regla. Las reglas que comparten una familia (todo lo anterior al último
				segmento <code>-</code> del ID) se agrupan ahí.
			</p>
			<p>
				El conjunto de reglas abarca docenas de familias además de <code>img</code>:{" "}
				<code>aria-*</code>, <code>contrast-*</code>, <code>dialog-*</code>, <code>iframe-*</code>,{" "}
				<code>label-*</code>, <code>link-*</code>, <code>list-*</code>, <code>landmark-*</code> y
				más. El <a href="/rules/">catálogo</a> es la lista actual y generada.
			</p>
			<p>
				Las reglas nunca mezclan familias: cada una consulta un tipo de elemento, con las funciones
				auxiliares apropiadas para él. Por eso el conjunto tiene {rules.length} reglas específicas en
				lugar de una docena de reglas amplias.
			</p>
			<p>
				Dos comprobaciones que difieren en lo que deciden, a qué apuntan o qué faceta de WCAG cubren
				se mantienen como reglas separadas. Así, un resultado nunca tiene que desenredarse después
				para decir qué se encontró.
			</p>

			<h2>Facetas de WCAG</h2>
			<p>
				Un Criterio de Éxito de WCAG suele ser más grande de lo que una sola regla puede decidir de
				forma determinista. Internamente, cada criterio se descompone en «facetas» con nombre.
			</p>
			<p>
				Para 1.1.1 Contenido no textual, las facetas incluyen si un atributo <code>alt</code> está
				presente, si su texto es significativo y si las imágenes decorativas están correctamente
				marcadas como nulas. Una regla se asigna a una o más facetas. Varias reglas suelen cubrir
				distintas facetas del mismo criterio, como hace arriba la familia img-alt para 1.1.1.
			</p>
			<p>
				Esto importa al leer un resultado compuesto (resultado agregado por WCAG-SC). Un compuesto
				solo pasa cuando sus reglas comprueban todo lo que pide el criterio, y aún no lo hace
				ninguno. Así que, cuando todas las comprobaciones automatizadas de un criterio salen sin
				fallos, el compuesto es <ResultBadge lang="en" state="unknown" size="sm" />, comprobado en
				parte: <strong>las facetas que cubren sus reglas se cumplen, y una persona comprueba el
				resto</strong>.
			</p>
			<p>
				Consulta <a href="/conformance/wcag-mapping/">Mapeo de conformidad con WCAG</a> para ver las
				tres capas (reglas atómicas, facetas, compuestos) y cómo se calcula el resultado de un
				compuesto. Cada faceta de un criterio que evalúa una regla tiene un procedimiento: cómo la
				comprueba una persona a mano. Consulta{" "}
				<a href="/conformance/procedures/">Procedimientos de prueba</a>.
			</p>
		</>
	);
}
