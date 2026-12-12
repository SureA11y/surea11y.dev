import React from "react";
import { CodeBlock } from "./design-system/core/CodeBlock.jsx";
import { DataTable } from "./design-system/data/DataTable.jsx";

const core = "https://github.com/SureA11y/core/blob/main";

const sarifLevelRows = [
	{ id: "fail", outcome: <code>fail</code>, level: <code>error</code>, meaning: "Violación determinista: el caso que bloquea en CI." },
	{ id: "cantTell", outcome: <code>cantTell</code>, level: <code>warning</code>, meaning: "Requiere revisión humana. Se muestra, pero no debería bloquear una compilación por sí sola." },
	{ id: "leanFail", outcome: <><code>cantTell</code> con tendencia a <code>fail</code>, con <code>leanFailAs: 'error'</code></>, level: <code>error</code>, meaning: <>Sin decidir, pero los indicios de la página apuntan a un fallo (<a href="/results-reports/output-schema/#leans"><code>lean</code></a>). Lo cuenta una puerta sobre errores.</> },
];

const sarifFieldRows = [
	{ id: "ruleId", field: <code>results[].ruleId</code>, source: <code>checksResults[i].ruleId</code> },
	{ id: "message", field: <code>results[].message.text</code>, source: <><code>occurrence.summary</code> + <code>occurrence.hint</code>. Una ocurrencia sin resumen (la de una regla personalizada, por ejemplo) usa el título de la regla, o su id: GitHub rechaza un resultado con el texto vacío. Tras una línea en blanco van los pasos de un hallazgo sin decidir: <code>How to check:</code>, los pasos numerados, y luego <code>Passes when:</code> y <code>Fails when:</code>. Así una alerta dice cómo responderla.</> },
	{ id: "howToCheck", field: <code>results[].properties.howToCheck</code>, source: <>Los pasos de un hallazgo sin decidir, <code>{"{ steps, passWhen, failWhen }"}</code>, tal como los da <a href="/results-reports/output-schema/#how-to-check"><code>occurrence.howToCheck</code></a>. En Node, un resultado que llega sin ellos, como el de un binding, los recibe. La opción <code>packs</code> (los packs que ejecutó el análisis) añade los propios de una regla de un pack. Como la tendencia, no forma parte de la identidad del hallazgo.</> },
	{ id: "uri", field: <code>results[].locations[].physicalLocation.artifactLocation.uri</code>, source: <>El objetivo analizado. Ver <a href="#sarif-locations">Ubicaciones</a> más abajo.</> },
	{ id: "fqn", field: <code>results[].locations[].logicalLocations[].fullyQualifiedName</code>, source: <>La ubicación del elemento, con <code>kind: "element"</code>, cuando <code>occurrence.selector</code> es una cadena no vacía. Fuera de un árbol shadow es el selector. Dentro de un árbol shadow son los selectores de los hosts shadow y luego el del propio elemento, unidos con <code>{" >>> "}</code>: <code>{"html > body > main > x-card >>> button"}</code>. La línea <code>selector:</code> de JUnit y el informe HTML muestran el mismo texto.</> },
	{
		id: "fingerprint",
		field: <code>results[].partialFingerprints["surea11y/violation/v2"]</code>,
		source: (
			<>
				El resumen SHA-256, de 64 dígitos hexadecimales, de la clave de identidad{" "}
				<code>ruleId + reasonCode + html</code> que usa{" "}
				<a href="/conformance/baseline/">Baseline / allowlist</a> (<code>computeBaselineKey</code>).
				Un hallazgo sin marcado, como con <code>output.includeHtml: false</code>, usa{" "}
				<code>selector</code> en lugar de <code>html</code>. La huella se basa en el contenido, no en
				la posición: el mismo hallazgo recibe el mismo resumen en todos los informes. Ver{" "}
				<a href="#fingerprint-changes">Cuándo cambia una huella</a>.
			</>
		),
	},
	{
		id: "lineHash",
		field: <code>results[].partialFingerprints.primaryLocationLineHash</code>,
		source: (
			<>
				Los primeros 16 dígitos hexadecimales del resumen y un recuento,{" "}
				<code>&lt;16 hex digits&gt;:&lt;n&gt;</code> (sin cambios respecto a antes de{" "}
				<code>v2</code>). <code>n</code> cuenta un hallazgo repetido en la página (el mismo
				componente defectuoso dos veces). <span lang="en">GitHub Code Scanning</span> empareja las
				alertas entre subidas solo por este campo. Un hallazgo del DOM no tiene ninguna línea a la
				que la acción de subida de GitHub pueda aplicar el hash. Sin este campo, las alertas se
				emparejaban por posición, y corregir un hallazgo podía cerrar la alerta de otro.
			</>
		),
	},
	{ id: "props", field: <><code>results[].properties.severity</code> / <code>.severityBasis</code> / <code>.confidence</code> / <code>.reasonCode</code> / <code>.html</code></>, source: <>El propio <code>severity</code> del hallazgo cuando su regla gradúa sus hallazgos, o si no el de su regla, con su <code>severityBasis</code> (<code>key</code> y <code>why</code>) cuando lo tiene. Después, el <code>confidence</code> de la regla, más el <code>reasonCode</code> y el fragmento <code>html</code> sobre los que se calcula la huella anterior. Informativo, no forma parte del propio esquema de SARIF.</> },
	{ id: "tags", field: <code>tool.driver.rules[].properties.tags</code>, source: <><code>accessibility</code>, <code>automatic</code> o <code>manual</code>, una etiqueta <code>wcag-&lt;SC&gt;</code> por criterio, una etiqueta <code>en301549-&lt;cláusula&gt;</code> por cláusula y, después, las propias <code>meta.tags</code> de la regla. Ver <a href="#rule-tags">Etiquetas de las reglas</a>.</> },
	{ id: "helpUri", field: <code>tool.driver.rules[].helpUri</code>, source: <><code>meta.helpUrl</code>, el enlace de ayuda de la regla, cuando es una URL <code>http(s)</code> absoluta. Si no, el documento Understanding del primer criterio de WCAG al que se asocia la regla. Ausente en una regla sin ninguno de los dos. No es el caso de ninguna regla incorporada: una sin criterio asociado enlaza su sección del catálogo de reglas.</> },
	{ id: "toolVersion", field: <code>tool.driver.version</code>, source: <>La opción <code>toolVersion</code>, si se indica (una herramienta que envuelve el motor pasa la suya). Si no, <code>engine.version</code>, la versión del motor que produjo el resultado. <code>"0.0.0"</code> solo para un resultado que no lo tiene (de una versión anterior a la 1.10.0) o cuyo <code>engine.version</code> no es una cadena.</> },
	{ id: "category", field: <code>runs[0].automationDetails.id</code>, source: <>La opción <code>category</code>, con una <code>/</code> final añadida si no la tiene: GitHub lee todo lo que hay hasta la última barra como la categoría. Ausente cuando no se indica ninguna categoría. Ver <a href="#scanning-at-several-viewport-widths">Analizar con varios anchos de viewport</a>.</> },
	{ id: "extensions", field: <code>tool.extensions</code>, source: <>Presente solo cuando el análisis se ejecutó con packs (<code>engine.packs</code>). Cada pack es un componente de la herramienta, <code>{"{ name, version }"}</code> (<code>{'{ "name": "@surea11y/pack-en301549", "version": "1.5.0" }'}</code>), ordenados por nombre, de todos los frames de un resultado entre frames. Así un panel sabe qué pack y qué versión juzgaron las reglas que añadió un pack. Core 1.18.0 y posteriores.</> },
	{ id: "runProps", field: <code>runs[0].properties</code>, source: <>El objetivo de conformidad de la ejecución, las reglas opcionales, los packs y las condiciones de renderizado, tomados del <code>engine</code> del resultado. Ver <a href="#run-properties">Propiedades de la ejecución</a>.</> },
];

const sarifOptionRows = [
	{ id: "toolVersion", option: <code>toolVersion</code>, def: <code>engine.version</code>, effect: <><code>tool.driver.version</code>, para una herramienta que envuelve el motor.</> },
	{ id: "informationUri", option: <code>informationUri</code>, def: <code>'https://github.com/SureA11y/core'</code>, effect: <><code>tool.driver.informationUri</code>, la página principal de la herramienta.</> },
	{ id: "baselineEntries", option: <code>baselineEntries</code>, def: "ninguno", effect: <>El archivo de baseline tal como se guardó (su <code>JSON.parse</code>) o su lista <code>entries</code>; ver <a href="/conformance/baseline/#file-format">Formato del archivo</a>. Las ocurrencias de fallo registradas ahí se omiten, como con <code>--baseline</code> (ver más abajo). Una entrada escrita por la versión menor anterior, con un código de motivo que ha cambiado desde entonces, sigue coincidiendo con el hallazgo con su código nuevo. Ver <a href="/conformance/baseline/#upgrading">Actualizar de versión</a>.</> },
	{ id: "allowProfilesNotRun", option: <code>allowProfilesNotRun</code>, def: <code>false</code>, effect: <>Un análisis de <a href="/configuration/engine-options/#several-profiles">varios perfiles</a> que ejecutó menos de los que pidió (<code>engine.profilesNotRun</code>) comprobó menos de lo que se le pidió. Cada perfil no ejecutado es una notificación <code>error</code>, y la invocación no es <code>executionSuccessful</code>. <code>true</code> las convierte en advertencias. Se lee igual que <code>leanFailWcagOnly</code>. Core 1.15.0 y posteriores.</> },
	{ id: "category", option: <code>category</code>, def: "ninguno", effect: <><code>runs[0].automationDetails.id</code>. Ver <a href="#scanning-at-several-viewport-widths">Analizar con varios anchos de viewport</a>.</> },
	{ id: "leanFailAs", option: <code>leanFailAs</code>, def: <code>'warning'</code>, effect: <><code>'error'</code> informa con nivel <code>error</code> de un hallazgo <code>cantTell</code> cuya tendencia apunta a fallo, para que una compilación bloqueada por errores falle también con los fallos probables. El valor se lee sin distinguir mayúsculas y minúsculas; cualquier otro valor lanza un <code>TypeError</code>. También cuenta el de una regla de buenas prácticas. Una regla así, sin criterio de WCAG asociado, nunca falla, y los hechos que constata tienden a fallo sin condiciones, así que un nivel de encabezado saltado (<code>heading-order</code>) es un <code>error</code>. Un hallazgo de una regla cuyos criterios quedan todos fuera del objetivo del análisis sigue siendo una <code>note</code>. Un hallazgo que tiende a fallo y tiene una entrada marcada con <code>lean: 'fail'</code> en <code>baselineEntries</code> sigue siendo un <code>warning</code>.</> },
	{ id: "leanFailWcagOnly", option: <code>leanFailWcagOnly</code>, def: <code>false</code>, effect: <>Con <code>leanFailAs: 'error'</code>, <code>true</code> eleva solo los hallazgos de reglas asociadas a un criterio de WCAG dentro del objetivo del análisis. Las tendencias de las reglas de buenas prácticas se quedan en <code>warning</code>. Dado como lo escribe una línea de comandos o una variable de entorno (<code>'true'</code>, <code>'false'</code>, <code>'1'</code>, <code>'0'</code>, <code>1</code>, <code>0</code>), se lee como tal, con un aviso. Cualquier otra cadena o número se ignora con un aviso. Un valor que no se puede leer (un <code>BigInt</code>, un objeto) lanza un <code>TypeError</code>, igual que cualquier cosa que no sea <code>true</code> o <code>false</code> con <code>strictOptions</code>. <code>leaningFailures(result, {"{ wcagOnly }"})</code>, de <code>@surea11y/core</code>, enumera los hallazgos que elevan estas dos opciones, antes del baseline.</> },
	{ id: "strictOptions", option: <code>strictOptions</code>, def: <code>false</code>, effect: <><code>true</code> (o <code>'true'</code>, <code>'1'</code>, <code>1</code>) hace que un interruptor dado como cualquier cosa distinta de <code>true</code> o <code>false</code> lance un <code>TypeError</code>, como hace <a href="/configuration/engine-options/#catching-mistakes-in-the-options-strictoptions"><code>engineOptions.strictOptions</code></a> en un análisis. Core 1.18.0 y posteriores.</> },
	{ id: "packs", option: <code>packs</code>, def: "ninguno", effect: <>Los packs que ejecutó el análisis (<code>engineOptions.packs</code>). En Node, los hallazgos sin decidir de una regla de un pack llevan los pasos de su propio <code>meta.review</code> (<code>properties.howToCheck</code>).</> },
];

export function SarifReportContent() {
	return (
		<>
			<p>
				<code>--sarif &lt;path&gt;</code> escribe un registro{" "}
				<a href="https://docs.oasis-open.org/sarif/sarif/v2.1.0/sarif-v2.1.0.html">SARIF 2.1.0</a>.
				Es el formato estándar que leen <span lang="en">GitHub Code Scanning</span> y otros paneles
				de SARIF. Escríbelo en lugar del resultado sin procesar del motor de <code>--json</code>, o
				además de él.
			</p>
			<CodeBlock lines={[{ text: "surea11y scan ./dist/index.html --sarif results.sarif", command: true }]} />
			<p>
				Para un flujo de trabajo de <span lang="en">GitHub Actions</span> listo para usar que
				ejecuta un análisis y sube <code>results.sarif</code> a la pestaña
				"<span lang="en">Security</span>", ver{" "}
				<a href="/configuration/ci-integration/">Integración con CI</a>.
			</p>

			<h2>
				Por qué un formato separado de <code>--json</code>
			</h2>
			<p>
				El resultado sin procesar de <code>--json</code> es el contrato propio de este motor,
				versionado y estable según{" "}
				<a href={`${core}/docs/API_STABILITY.md`}><code>API_STABILITY.md</code></a> (en GitHub, en
				inglés). Ver <a href="/results-reports/output-schema/">Esquema de salida</a>. SARIF es un
				contrato distinto, definido fuera de este proyecto y pensado para paneles de análisis de
				código.
			</p>
			<p>
				Una entrada de <code>checksResults[]</code> y un <code>result</code> de SARIF no se
				corresponden 1:1. Así que{" "}
				<strong>esto es una conversión real, no una re-serialización</strong>.
			</p>

			<h2>Qué se convierte en un resultado SARIF</h2>
			<p>
				<strong>
					Solo las ocurrencias <code>fail</code> y <code>cantTell</code> producen resultados SARIF
				</strong>
				, el mismo enfoque de "solo violaciones" que el{" "}
				<a href="/results-reports/html-report/">informe HTML</a>.{" "}
				<strong>Así que un registro sin resultados dice que nada falló ni necesita revisión entre
				las comprobaciones que se ejecutaron.</strong> No dice qué se comprobó, y no es una
				declaración de conformidad. Para eso, conserva el resultado JSON.
			</p>

			<h3>Notificaciones</h3>
			<p>
				Un consumidor trata cada resultado como una alerta. Así que lo que no juzgó nada nunca se
				convierte en un resultado, pero tampoco se descarta. Es una notificación en{" "}
				<code>runs[0].invocations[0].toolExecutionNotifications</code>.{" "}
				<strong>Esto evita que un flujo que solo lee SARIF interprete el silencio como un buen
				estado de salud.</strong>
			</p>
			<p>
				Una comprobación <code>notApplicable</code> no siempre está vacía. Una regla de un pack o
				personalizada puede adjuntar una ocurrencia que explica por qué no tuvo nada que juzgar. Las
				reglas de core no adjuntan ninguna (desde la 1.16.0). "Esto no se evaluó" no es una alerta,
				así que se convierte en una notificación de nivel <code>note</code>, que identifica la regla
				de la que proviene en <code>associatedRule.id</code>:
			</p>
			<CodeBlock
				lang="json"
				lines={[
					'"invocations": [',
					"  {",
					'    "executionSuccessful": true,',
					'    "toolExecutionNotifications": [',
					"      {",
					'        "level": "note",',
					'        "message": { "text": "No form on this page could be checked: each is inside a closed shadow root." },',
					'        "associatedRule": { "id": "acme-form-review" }',
					"      }",
					"    ]",
					"  }",
					"]",
				]}
			/>
			<p>
				Las reglas de contraste de core no necesitan ninguna notificación para esto: el texto cuyo
				contraste no se pudo calcular es un resultado de <code>contrast-computable</code>.
			</p>
			<p>
				El bloque se emite solo cuando hay algo que decir. Una ejecución sin nada que indicar no
				tiene ninguna clave <code>invocations</code>, y una regla que pasó no escribe ninguna
				notificación.
			</p>
			<p>
				Una regla que no terminó tampoco juzgó nada: lanzó una excepción, así que es{" "}
				<code>cantTell</code> sin ocurrencias y con un <code>error</code>. No es un resultado. Es
				una notificación de nivel <code>error</code> en la misma lista,{" "}
				<code>"The rule &lt;id&gt; did not complete: &lt;error&gt;"</code>, que nombra la regla en{" "}
				<code>associatedRule.id</code>. Así el hueco en la cobertura no se lee como un aprobado.
			</p>
			<p id="capped-occurrences">
				Una regla de la que{" "}
				<a href="/configuration/engine-options/#a-cap-on-occurrences-outputmaxoccurrencesperrule"><code>engineOptions.output.maxOccurrencesPerRule</code></a>{" "}
				dejó fuera del resultado algunas ocurrencias recibe una notificación de nivel{" "}
				<code>note</code>:{" "}
				<code>"+&lt;n&gt; more occurrences of the rule &lt;id&gt; not listed: output.maxOccurrencesPerRule kept &lt;k&gt;"</code>.
				Core 1.18.0 y posteriores.
			</p>
			<p>
				Un fallo que quedó fuera no se puede comparar con <code>baselineEntries</code>. Así que,
				cuando el baseline conocía todos los fallos conservados, la regla recibe un resultado{" "}
				<code>error</code> por los que quedaron fuera: código de motivo{" "}
				<code>OCCURRENCES_OMITTED</code>, situado en la página. Un análisis con límite nunca se lee
				como limpio.
			</p>
			<p id="rules-not-run">
				Una regla que el presupuesto de tiempo del análisis dejó sin empezar (<code>notRun</code>,
				ver{" "}
				<a href="/configuration/engine-options/#a-time-budget-timebudgetms">Un presupuesto de
				tiempo</a>) tampoco comprobó nada. Es una notificación de nivel <code>error</code>,{" "}
				<code>"The rule &lt;id&gt; was not run: the scan reached its time budget of &lt;n&gt; ms first, so it checked nothing"</code>,
				que nombra la regla en <code>associatedRule.id</code>. La invocación no es{" "}
				<code>executionSuccessful</code>. Core 1.18.0 y posteriores.
			</p>
			<p>
				En un análisis de varios perfiles, un perfil que el presupuesto dejó sin empezar
				(<code>engine.profilesNotRun</code>, motivo <code>timeBudget</code>) es también un{" "}
				<code>error</code>, diga lo que diga <code>allowProfilesNotRun</code>.
			</p>

			<h3>Niveles</h3>
			<DataTable
				label="Resultados del motor como niveles SARIF"
				rowKey="id"
				columns={[
					{ key: "outcome", label: "Resultado del motor", width: "22%" },
					{ key: "level", label: "Nivel SARIF", width: "18%" },
					{ key: "meaning", label: "Significado", wrap: true },
				]}
				rows={sarifLevelRows}
			/>
			<p>
				Un hallazgo sin decidir con tendencia la lleva en <code>properties.lean</code>, sea cual sea
				el nivel con el que se informe:{" "}
				<code>{'{ "toward": "fail", "why": "The heading skips a level after the one before it." }'}</code>.
				Cuando la tendencia los tiene, también lleva:
			</p>
			<dl>
				<dt><code>caution</code></dt>
				<dd>Qué podría hacer que la tendencia se equivoque (<code>"A layout table can also hold numbers."</code>).</dd>
				<dt><code>measured</code></dt>
				<dd>
					Cuántas veces ha acertado la tendencia
					(<code>{'{ "agreed": 47, "cases": 50, "corpus": "…", "coreVersion": "…" }'}</code>),
					cuando se ha contado en cinco casos. Aún no ha ocurrido con ninguna.
				</dd>
			</dl>
			<p>
				Así una alerta muestra lo que el <a href="/results-reports/html-report/">informe HTML</a>{" "}
				muestra junto a la tendencia. Sus claves <code>signals</code> e <code>i18n</code> se quedan
				en el resultado del análisis.
			</p>
			<p id="outside-the-target">
				Una regla cuyos criterios de WCAG quedan todos fuera del objetivo del análisis se ejecuta
				igualmente. Es el caso de una regla AAA con <code>engineOptions.wcagLevel: 'AA'</code>, o de{" "}
				<code>duplicate-id</code> con WCAG 2.2: los criterios que el análisis dejó fuera de{" "}
				<code>rulesResults</code>, como para las etiquetas <code>wcag-&lt;SC&gt;</code>. Sus
				hallazgos <code>fail</code> y <code>cantTell</code> siguen siendo resultados, con nivel{" "}
				<code>note</code>. Se ven sin hacer fallar una compilación limitada al objetivo. Cada uno
				dice por qué en <code>properties.outsideTarget</code>:{" "}
				<code>{'{ "criteria": ["1.4.6"], "target": "WCAG 2.2 AA" }'}</code>.
			</p>
			<p>
				Cada regla que se ejecutó se lista una vez en <code>runs[0].tool.driver.rules</code>, haya
				producido o no un resultado. Su <code>defaultConfiguration.level</code> sale del{" "}
				<code>type</code> de la regla: <code>automatic</code> (capaz de fallar) →{" "}
				<code>error</code>, <code>manual</code> (nunca <code>fail</code>) → <code>warning</code>.
			</p>
			<p>
				En un resultado guardado, un id de regla que no es una cadena se escribe como su texto. Una
				comprobación sin id de regla no nombra ninguna regla y se omite, como la omiten JUnit y
				EARL.
			</p>

			<h2 id="field-mapping">Correspondencia de campos</h2>
			<DataTable
				label="Correspondencia de campos SARIF"
				rowKey="id"
				columns={[
					{ key: "field", label: "Campo SARIF", width: "36%", wrap: true },
					{ key: "source", label: "Origen", wrap: true },
				]}
				rows={sarifFieldRows}
			/>
			<p>
				Un resultado compacto (<code>engineOptions.output.detail: 'findings'</code>, ver{" "}
				<a href="/results-reports/output-schema/#top-level-result">Esquema de salida</a>) se lee
				como el resultado completo que representa, así que se informa igual. Un resultado cuya lista{" "}
				<code>standards</code> falta o está dañada sigue etiquetando todos los estándares que nombran
				sus reglas.
			</p>

			<h3 id="rule-tags">Etiquetas de las reglas</h3>
			<p>
				<code>tool.driver.rules[].properties.tags</code> contiene, en este orden:
			</p>
			<ul>
				<li><code>accessibility</code>;</li>
				<li><code>automatic</code> o <code>manual</code>;</li>
				<li>una etiqueta <code>wcag-&lt;SC&gt;</code> por cada criterio de conformidad de WCAG en <code>meta.normativeMappings</code> que conservan el nivel y la versión de WCAG del análisis;</li>
				<li>una etiqueta <code>en301549-&lt;cláusula&gt;</code> por cada cláusula de EN 301 549 que lleve el resultado, por ejemplo <code>en301549-9.1.1.1</code> (solo cuando el análisis las pidió, ver <a href="/configuration/engine-options/#other-standards-mappings">Otros estándares</a>);</li>
				<li>las propias <code>meta.tags</code> de la regla, incluidas las de una regla personalizada, sin las etiquetas internas del motor ni las etiquetas de criterio que ya dan las etiquetas <code>wcag-&lt;SC&gt;</code>.</li>
			</ul>
			<p>
				Un criterio que el análisis dejó fuera de <code>rulesResults</code> por su nivel o su
				versión no recibe etiqueta. Es el caso de un criterio AAA con{" "}
				<code>engineOptions.wcagLevel: 'AA'</code>, o de 4.1.1 cuando{" "}
				<code>{"includeRuleIds: ['duplicate-id']"}</code> se ejecutó con WCAG 2.2.
			</p>
			<p>
				Un criterio que el análisis informa conserva su etiqueta, como un resultado agregado
				nombrado por id por encima del nivel. También todos los criterios de un resultado que no
				registra ni <code>engine.wcagLevel</code> ni <code>engine.wcagVersion</code>. Las entradas
				de documentos Understanding no reciben etiqueta.
			</p>
			<p>
				La regla se mantiene, y sus resultados también, como notas cuando todos los criterios a los
				que se asocia quedan fuera. Ver{" "}
				<a href="#outside-the-target">reglas fuera del objetivo</a>.
			</p>
			<p>
				Los números de cláusula de EN 301 549 son los mismos en todas las versiones que los tienen,
				así que la etiqueta no lleva versión. El estándar o la lista de comprobación de un pack se
				etiqueta de la misma forma bajo su propia clave. El id de un elemento de lista de
				comprobación, <code>acme-images</code>, es su propia etiqueta.
			</p>

			<h3 id="run-properties">Propiedades de la ejecución</h3>
			<p>
				<code>runs[0].properties</code> copia estos campos del <code>engine</code> del resultado.
				Registran el objetivo de conformidad que usó la ejecución, para que un panel distinga una
				ejecución de WCAG 2.1 de una de 2.2, y una ejecución AA de una de todos los niveles. Se
				omiten en resultados de versiones anteriores a esos campos.
			</p>
			<dl>
				<dt><code>wcagVersion</code>, <code>wcagLevel</code></dt>
				<dd>La versión y el nivel de WCAG. <code>wcagLevel</code> está cuando el análisis tenía un nivel: <code>engineOptions.wcagLevel</code>, o el que da su selección.</dd>
				<dt><code>profile</code></dt>
				<dd>El perfil; el primero, en un análisis de varios.</dd>
				<dt><code>profiles</code></dt>
				<dd>Solo en un análisis de varios perfiles: cada perfil que ejecutó (<code>engine.profiles</code>).</dd>
				<dt><code>optInRules</code></dt>
				<dd>Las etiquetas de reglas opcionales que el análisis añadió más allá de su objetivo, cuando añadió alguna.</dd>
				<dt><code>packs</code></dt>
				<dd>Cuando el análisis se ejecutó con packs: <code>engine.packs</code>, cada uno como <code>name@version</code>.</dd>
				<dt><code>environment</code></dt>
				<dd>
					Una copia de <code>engine.environment</code>, las condiciones en que se renderizó la
					página: <code>layout</code>, <code>viewport</code>, <code>devicePixelRatio</code>,{" "}
					<code>colorScheme</code>, <code>forcedColors</code>, <code>fonts</code> y cualquier otro
					campo que tenga, incluidos los de los hooks. Ver{" "}
					<a href="/results-reports/output-schema/#top-level-result">Esquema de salida</a>.
				</dd>
			</dl>

			<h3 id="fingerprint-changes">Cuándo cambia una huella</h3>
			<p>
				<strong>Un hallazgo cuyo código de motivo cambia recibe otro resumen.</strong> Su alerta de{" "}
				<span lang="en">Code Scanning</span> se cierra una vez, y el hallazgo vuelve como nuevo. Ver{" "}
				<a href="/conformance/baseline/">Baseline / allowlist</a>. Versiones que cambiaron las
				huellas:
			</p>
			<ul>
				<li>
					Si vienes de core 1.8 o anterior, antes de <code>primaryLocationLineHash</code>: la
					primera subida cierra las alertas existentes y las vuelve a abrir como nuevas, una sola
					vez. Un descarte hecho en GitHub hay que volver a hacerlo.
				</li>
				<li>
					Antes de la 1.11, <code>surea11y/violation/v1</code> contenía la propia clave. Una
					herramienta que leía <code>v1</code> ve cada hallazgo como nuevo una vez.
				</li>
				<li>
					En la 1.14, recibieron otro resumen los hallazgos de las diecisiete reglas que empezaron a
					dar un código, y los de los códigos divididos según su causa.
				</li>
				<li>
					En la 1.18, un hallazgo sin marcado se identifica por su selector. Antes, todos los
					hallazgos así de una regla y un código de motivo compartían un mismo resumen.
				</li>
				<li>
					También en la 1.18, el resumen cambia una vez para un hallazgo cuyo marcado tiene un
					nombre de clase con un espacio de no separación, o una etiqueta de apertura cortada por el
					límite del fragmento.
				</li>
			</ul>

			<h2 id="sarif-locations">Ubicaciones</h2>
			<p>
				El análisis basado en el DOM no tiene línea ni columna que indicar. Así que{" "}
				<code>physicalLocation.artifactLocation.uri</code> es el propio objetivo analizado, no una
				posición en un archivo fuente:
			</p>
			<dl>
				<dt>Análisis de archivos locales</dt>
				<dd>
					Un archivo dentro del directorio de trabajo actual es una ruta relativa a él, con barras
					normales y cada segmento codificado con porcentajes (<code>build%20out/index.html</code>).
					Si coincide con un archivo real de tu repositorio,{" "}
					<span lang="en">GitHub Code Scanning</span> puede mostrar el hallazgo como una anotación
					en línea.
				</dd>
				<dd>
					Un archivo fuera del directorio de trabajo es una URL <code>file:</code> absoluta. No es
					una ruta relativa que sale del repositorio con <code>../</code>, que un consumidor no
					podría resolver.
				</dd>
				<dt>Análisis de URL</dt>
				<dd>
					La propia URL analizada. <span lang="en">GitHub Code Scanning</span> sigue listando el
					hallazgo, pero no puede adjuntar una anotación en línea a una URL que no es un archivo
					del repositorio. Así es como SARIF y <span lang="en">Code Scanning</span> asocian los
					hallazgos con el código fuente, no una limitación de surea11y.
				</dd>
				<dd>
					Para tener anotaciones en línea, analiza el archivo HTML renderizado (un artefacto de
					compilación, por ejemplo) en lugar de una URL en vivo.
				</dd>
				<dd>
					La URL se escribe tal como la serializa un analizador de URL, así que lo que una URI no
					admite se codifica con porcentajes (<code>https://example.test/a%20b</code>).
				</dd>
				<dt>Otros objetivos</dt>
				<dd>
					Un resultado cuyo <code>url</code> no es una URL, como la ruta con la que se analizó una
					página (<code>runDomRulesInPage('dist/my page.html', …)</code>), es una ruta relativa.
					Lleva barras normales y cada segmento codificado con porcentajes
					(<code>dist/my%20page.html</code>). Una ruta de Windows es una URL <code>file:</code>{" "}
					absoluta.
				</dd>
				<dd>
					Un resultado sin <code>url</code>, o con uno que no es una cadena, se ubica en{" "}
					<code>about:blank</code>.
				</dd>
			</dl>
			<p>
				La ubicación del elemento se incluye además como un{" "}
				<code>logicalLocations[].fullyQualifiedName</code>: su selector, precedido de los selectores
				de sus hosts shadow y <code>{" >>> "}</code> cuando está dentro de un árbol shadow. Un
				consumidor que lea las ubicaciones lógicas sabe igualmente qué elemento es, incluso sin una
				ubicación física utilizable.
			</p>

			<h2 id="cross-frame-results">Resultados entre frames</h2>
			<p>
				Un resultado de <code>runa11yCoreAcrossFrames</code>, o de un análisis{" "}
				<code>.frames(true)</code> de un binding, es una sola ejecución: los hallazgos de cada frame
				son resultados dentro de ella. Ver{" "}
				<a href="/results-reports/output-schema/#cross-frame-result">Esquema de salida</a>.
			</p>
			<p>
				Un hallazgo en un frame se ubica en el documento de ese frame (<code>artifactLocation.uri</code>{" "}
				es la URL del frame). Lleva la ruta del frame en <code>properties.frame</code>:
			</p>
			<CodeBlock
				lang="json"
				lines={[
					'"properties": {',
					'  "severity": "serious",',
					'  "confidence": "high",',
					'  "reasonCode": "DEFAULT",',
					'  "html": "<img src=\\"card.png\\">",',
					'  "frame": ["#checkout"]',
					"}",
				]}
			/>
			<p>
				La ruta también forma parte de la identidad del hallazgo (<code>partialFingerprints</code>).
				Así que el mismo defecto en la página y en un frame, o en dos frames, son dos alertas.
			</p>
			<p>
				Un frame que no respondió (sin respondedor, o se agotó el tiempo) es una notificación de
				nivel <code>warning</code>, ya que no se comprobó nada en él:{" "}
				<code>"The frame #ads (https://ads.example/) was not scanned: &lt;error&gt;"</code>.
			</p>

			<h2 id="scanning-at-several-viewport-widths">Analizar con varios anchos de viewport</h2>
			<p>
				Una regla que depende del diseño puede fallar con un ancho de viewport y cumplirse con otro
				(ver <a href="/help/known-limitations/">Limitaciones conocidas</a>). Así que una página
				analizada con dos anchos son dos análisis, no uno. Da a cada uno su propia categoría:
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"const { renderSarifReport } = require('@surea11y/core/sarif');",
					"",
					"for (const width of [390, 1280]) {",
					"  // ...scan the page at this width into `result`...",
					"  fs.writeFileSync(`a11y-${width}.sarif`, renderSarifReport(result, { category: `a11y-${width}` }));",
					"}",
				]}
			/>
			<p>
				Después, sube cada archivo por separado. <span lang="en">GitHub Code Scanning</span> trata
				cada categoría como un análisis propio.
			</p>
			<p>
				Dentro de una categoría, una subida posterior sustituye a la anterior, y una alerta que no
				aparece en ella se cierra. Dos anchos subidos con la misma categoría abrirían y cerrarían una
				alerta propia de un ancho en cada ejecución. GitHub también rechaza un único archivo SARIF
				que contenga dos ejecuciones de la misma herramienta y la misma categoría.
			</p>
			<p>
				<code>github/codeql-action/upload-sarif</code> tiene una entrada <code>category</code> que
				hace lo mismo cuando el archivo no lleva ninguna.
			</p>
			<p>
				La identidad del hallazgo no incluye el viewport, y no le hace falta. El mismo elemento con
				el mismo defecto es el mismo hallazgo con cualquier ancho; la categoría mantiene separados
				los análisis. <code>runs[0].properties.environment</code> registra el viewport que usó cada
				ejecución.
			</p>

			<h2 id="options">Opciones</h2>
			<p>
				<code>renderSarifReport(result, options)</code> de <code>@surea11y/core/sarif</code>{" "}
				devuelve el registro como texto JSON. Acepta:
			</p>
			<DataTable
				label="Opciones de renderSarifReport"
				rowKey="id"
				columns={[
					{ key: "option", label: "Opción", width: "22%" },
					{ key: "def", label: "Por defecto", width: "30%", wrap: true },
					{ key: "effect", label: "Efecto", wrap: true },
				]}
				rows={sarifOptionRows}
			/>
			<p>
				Las opciones <code>null</code> equivalen a no dar opciones. Una clave que el informe no lee
				puede parecer una errata de una que sí lee (<code>categroy</code>, o <code>baseline</code>{" "}
				por <code>baselineEntries</code>). Se ignora con un <code>console.warn</code> que nombra la
				opción a la que se refería, igual que un análisis avisa sobre <code>engineOptions</code>.
			</p>

			<h2>
				Combinación con <code>--baseline</code>
			</h2>
			<p>
				Un consumidor genérico de SARIF no tiene un concepto propio de "conocido, no bloquear por
				esto". La única forma fiel de respetar un baseline en la salida SARIF es{" "}
				<strong>
					omitir por completo las ocurrencias <code>fail</code> ya conocidas, en lugar de
					rebajarlas a <code>warning</code>
				</strong>
				:
			</p>
			<CodeBlock lines={[{ text: "surea11y scan ./dist/index.html --baseline baseline.json --sarif results.sarif", command: true }]} />
			<p>
				Un baseline nunca deja fuera las ocurrencias <code>cantTell</code>.{" "}
				<code>--write-baseline</code> solo registra ocurrencias <code>fail</code>.
			</p>
			<p>
				Un baseline escrito con <code>{"buildBaselineEntries(result, { leanFail: true })"}</code>{" "}
				registra también los hallazgos que tienden a fallo, como entradas marcadas con{" "}
				<code>lean: 'fail'</code>. Ver{" "}
				<a href="/conformance/baseline/#findings-that-lean-fail">Baseline / allowlist</a>. Con{" "}
				<code>leanFailAs: 'error'</code>, un hallazgo así se queda en <code>warning</code> en lugar
				de elevarse a <code>error</code>. Un equipo puede aceptar los fallos probables que ya tiene
				y seguir bloqueando los nuevos.
			</p>

			<h2>
				Combinación con <code>--html</code>/<code>--json</code>
			</h2>
			<p>
				<code>--sarif</code>, <code>--html</code> y <code>--json</code> son indicadores de salida
				independientes. Pasa cualquier combinación en una sola ejecución: cada uno escribe o imprime
				su propio informe a partir del mismo análisis único.
			</p>
		</>
	);
}
