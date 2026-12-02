import React from "react";
import { CodeBlock } from "./design-system/core/CodeBlock.jsx";
import { DataTable } from "./design-system/data/DataTable.jsx";
import engine from "../data/engine.generated.json";

const core = "https://github.com/SureA11y/core/blob/main";

const earlOutcomeRows = [
	{ id: "pass", engine: <code>pass</code>, earl: <code>earl:passed</code> },
	{ id: "fail", engine: <code>fail</code>, earl: <code>earl:failed</code> },
	{ id: "cantTell", engine: <code>cantTell</code>, earl: <code>earl:cantTell</code> },
	{ id: "notApplicable", engine: <code>notApplicable</code>, earl: <code>earl:inapplicable</code> },
];

export function EarlReportContent() {
	return (
		<>
			<p>
				<code>@surea11y/core/earl</code> convierte los resultados de un análisis en{" "}
				<a href="https://www.w3.org/TR/EARL10-Schema/">EARL 1.0</a> en JSON-LD: el vocabulario que
				publica el W3C para declarar "esta herramienta probó esto y obtuvo este resultado", y el
				formato que el grupo comunitario <a href="https://act-rules.github.io/"><span lang="en">ACT Rules</span></a> acepta
				como informe de implementación.
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"const { renderEarlReport } = require('@surea11y/core/earl');",
					"",
					"const report = renderEarlReport(result, {",
					`  assertor: { name: 'surea11y', version: '${engine.version}' },`,
					"  mode: 'earl:automatic'",
					"});",
					"",
					"fs.writeFileSync('earl.jsonld', JSON.stringify(report, null, 2));",
				]}
			/>

			<h2>Para qué sirve</h2>
			<p>Dos audiencias, y ambas quieren el mismo documento por razones distintas.</p>
			<p>
				Un <strong>informe de implementación</strong> le dice al grupo comunitario <span lang="en">ACT Rules</span> cómo se
				comporta este motor frente a sus casos de prueba. Eso es lo que permite que un motor
				aparezca listado junto a las demás implementaciones. Estar listado no es un aval, y el W3C
				no verifica los datos. La formulación correcta es <em>"listado como implementación ACT"</em>,
				nunca <em>"certificado por el W3C"</em>.
			</p>
			<p>
				Este motor publica dos informes de implementación, ambos regenerados por{" "}
				<code>scripts/act-report.js</code> a partir de la última versión:
			</p>
			<ul>
				<li>
					<a href="https://surea11y.github.io/act-report/act-report.jsonld">Uno de un análisis en jsdom</a>,
					como ejecutan el motor la CLI y test-matchers. Su asertor se llama «SureA11y».
				</li>
				<li>
					<a href="https://surea11y.github.io/act-report/act-report-browser.jsonld">Otro de un análisis
					en Chromium</a> (<code>--runner=chromium</code>), como lo ejecutan los bindings de navegador.
					Su asertor se llama «SureA11y in a browser», y la descripción del informe indica la versión
					de Chromium.
				</li>
			</ul>
			<p>
				Un workflow en <a href="https://github.com/SureA11y/act-report">SureA11y/act-report</a>{" "}
				vuelve a publicar ambos cada lunes. También se ejecuta a mano tras cada versión.
			</p>
			<p>
				Un <strong>consumidor</strong> obtiene un formato de intercambio. EARL es lo que lee una
				herramienta de accesibilidad cuando tiene que combinar resultados de más de una fuente: un
				análisis automatizado y una auditoría manual, por ejemplo, o varios motores. Cada aserción
				indica quién la hizo y cómo. Eso tiene valor aunque nunca se envíe a ningún sitio.
			</p>

			<h2>En qué se diferencia de los demás informes</h2>
			<p>
				El <a href="/results-reports/sarif-report/">informe SARIF</a> y el{" "}
				<a href="/results-reports/html-report/">informe HTML</a> llevan{" "}
				<strong>solo las violaciones</strong>. Informan de las ocurrencias <code>fail</code> y{" "}
				<code>cantTell</code> y descartan todo lo demás. EARL es lo contrario:{" "}
				<strong>
					cada regla que se ejecutó se convierte en una aserción, incluidas <code>pass</code> e{" "}
					<code>inapplicable</code>
				</strong>
				.
			</p>
			<p>
				Es así porque un informe de implementación es una afirmación sobre lo que decidió el motor{" "}
				<em>en todos los casos</em>. Una regla que no dijo nada porque no encontró nada aplicable es
				evidencia, no ruido. Es lo que permite distinguir "este motor comprobó y no encontró nada
				que comprobar" de "este motor no implementa esa regla en absoluto".
			</p>
			<p>
				<strong>Cada aserción trata de una regla sobre un sujeto.</strong> El <code>passed</code>{" "}
				de una regla no es un veredicto sobre el criterio de WCAG al que se asocia. La mayoría de
				los criterios tienen partes que ninguna regla cubre. Consulta{" "}
				<a href="/conformance/wcag-mapping/">Mapeo de conformidad con WCAG</a>.
			</p>

			<h2>Forma</h2>
			<p>El grafo se agrupa por sujeto en lugar de ser una lista plana de aserciones:</p>
			<CodeBlock
				lang="json"
				lines={[
					"{",
					'  "@context": "https://www.w3.org/WAI/content-assets/wcag-act-rules/earl-context.json",',
					'  "@graph": [',
					"    {",
					'      "@type": "TestSubject",',
					'      "source": "https://example.test/",',
					'      "assertions": [',
					"        {",
					'          "@type": "Assertion",',
					'          "test": { "title": "img-alt-present", "isPartOf": ["WCAG2:non-text-content"] },',
					'          "result": { "outcome": "earl:failed" },',
					'          "assertedBy": {',
					'            "@type": "Assertor",',
					'            "name": "surea11y",',
					`            "release": { "@type": "Version", "revision": "${engine.version}" }`,
					"          },",
					'          "mode": "earl:automatic"',
					"        }",
					"      ]",
					"    }",
					"  ]",
					"}",
				]}
			/>
			<dl>
				<dt><code>source</code></dt>
				<dd>
					La URL analizada, o bien <code>about:blank</code> cuando un resultado no lleva ninguna.
					Cuando varios resultados no llevan ninguna, cada uno es un sujeto propio en lugar de
					fusionarse todos en uno: <code>about:blank#result-&lt;n&gt;</code>, según su posición en
					la lista (empezando por 1).
				</dd>
				<dt><code>test.title</code></dt>
				<dd>
					El ID de regla propio del motor. En términos ACT, una regla es el{" "}
					<em>procedimiento</em> que ejecutó la implementación, que es exactamente lo que nombra un
					ID de regla.
				</dd>
				<dt><code>test.isPartOf</code></dt>
				<dd>
					Los Criterios de Éxito a los que se asocia esa regla, como{" "}
					<code>WCAG2:&lt;criterion-id&gt;</code>. Cada uno sale de una entrada de{" "}
					<code>normativeMappings</code> cuyo <code>standard</code> es <code>WCAG</code> o está
					ausente (como en SARIF) y que no tiene <code>type</code>.
				</dd>
				<dd>
					Se omite por completo para una regla que no reclama ningún criterio. Afirmar una lista
					vacía se leería como "no encontramos a qué se asocia" en lugar de "deliberadamente no se
					asocia a ninguno". <code>aria-allowed-role</code>, <code>empty-heading</code> y{" "}
					<code>landmark-role-name-present</code> son las reglas automáticas del motor en esa
					situación.
				</dd>
				<dd>
					Una regla así puede dar <code>fail</code> igualmente: <code>empty-heading</code> falla
					con un encabezado sin nombre. Su aserción es entonces <code>earl:failed</code> sin{" "}
					<code>isPartOf</code>, un fallo de la regla que no afirma que haya fallado ningún
					criterio de WCAG.
				</dd>
				<dd>
					<strong>Sigue el nivel y la versión de WCAG del análisis.</strong> Un criterio que el
					análisis dejó fuera de <code>rulesResults</code> por ellos no se enumera. Por ejemplo,
					1.4.6 (AAA) con <code>engineOptions.wcagLevel: 'AA'</code>, o 4.1.1 cuando{" "}
					<code>{"includeRuleIds: ['duplicate-id']"}</code> se ejecutó con WCAG 2.2, que lo eliminó.
				</dd>
				<dd>
					Una regla cuyos criterios quedan todos fuera no tiene <code>isPartOf</code>. La aserción
					en sí se mantiene, ya que trata de la regla.
				</dd>
				<dd>
					Un criterio que el análisis informa sí se enumera, como un resultado agregado nombrado
					por id por encima del nivel, o 4.1.1 en un análisis 2.2 que lo seleccionó. También se
					enumeran todos los criterios de un resultado que no registra ni{" "}
					<code>engine.wcagLevel</code> ni <code>engine.wcagVersion</code>.
				</dd>
				<dt><code>assertedBy</code></dt>
				<dd>
					Siempre está presente salvo que pases <code>assertor: null</code>. Por defecto es{" "}
					<code>surea11y</code> y la versión del motor que llevan los resultados.
				</dd>
				<dt><code>mode</code></dt>
				<dd>Aparece solo cuando lo proporcionas.</dd>
			</dl>
			<p>
				Los ids de criterio se derivan del propio título del criterio (<code>Non-text Content</code> →{" "}
				<code>non-text-content</code>). No hace falta ningún nivel de conformidad.
			</p>
			<p>
				<code>normativeMappings</code> también lleva dos tipos de entrada que no son Criterios de
				Éxito, y cualquiera de ellos puede compartir un número de <code>requirement</code> con un
				criterio:
			</p>
			<ul>
				<li>referencias a documentos <span lang="en">Understanding</span>, que tienen un <code>type</code>;</li>
				<li>
					entradas de otros estándares (cláusulas de EN 301 549, los requisitos o elementos de
					lista de comprobación de un pack), que nombran su propio <code>standard</code>.
				</li>
			</ul>
			<p>
				Solo las entradas cuyo <code>standard</code> es <code>WCAG</code> o está ausente y que no
				tienen <code>type</code> se leen como Criterios de Éxito. <code>isPartOf</code> enumera solo
				criterios de WCAG; las entradas de otros estándares se dejan fuera.
			</p>
			<p>
				Un resultado compacto (<code>engineOptions.output.detail: 'findings'</code>, ver{" "}
				<a href="/results-reports/output-schema/#top-level-result">Esquema de salida</a>) se lee
				como el resultado completo que representa, así que se informa igual.
			</p>

			<h2>Resultados</h2>
			<DataTable
				label="Resultados del motor en EARL"
				rowKey="id"
				columns={[
					{ key: "engine", label: "Motor", width: "30%" },
					{ key: "earl", label: "EARL", wrap: true },
				]}
				rows={earlOutcomeRows}
			/>
			<p>
				<code>earl:untested</code> es para una regla que el análisis seleccionó y no llegó a
				empezar, porque su presupuesto de tiempo se agotó antes (<code>notRun</code>; consulta{" "}
				<a href="/configuration/engine-options/#a-time-budget-timebudgetms">Un presupuesto de
				tiempo</a>, core 1.18.0 y posteriores). La excepción es una regla que otro resultado de la
				misma página ejecutó.
			</p>
			<p>
				Cualquier otra regla que no se ejecutó no produce ningún resultado sobre el cual hacer una
				aserción. No aporta ninguna aserción en lugar de aportar una de "no probada".
			</p>
			<p>
				<strong>
					<code>cantTell</code> no le resta crédito de conformidad.
				</strong>{" "}
				Las propias reglas de consistencia de ACT permiten que una implementación automatizada
				indique "no se puede determinar" en algunos ejemplos (aunque no en todos) y aun así cuente
				como consistente.
			</p>
			<p>
				Lo que una implementación parcialmente consistente <em>no</em> puede hacer es producir un
				falso positivo: fallar un ejemplo que la regla dice que debería pasar o que es inaplicable.
				Esa es la condición que vale la pena vigilar. Es una propiedad de las reglas, no de este
				informe.
			</p>
			<p>
				Según la última ejecución completa, el motor produce <strong>cero falsos positivos</strong>{" "}
				entre los 957 ejemplos que el W3C publica para sus 60 reglas asociadas. Consulta{" "}
				<a href={`${core}/docs/ACT_RULE_MAPPING.md`}>
					<code>ACT_RULE_MAPPING.md</code>
				</a>
				. Vuelve a ejecutar <code>scripts/act-testcase-check.js</code> para la cifra actual en lugar
				de confiar en esta indefinidamente.
			</p>

			<h2>Varios resultados, un solo informe</h2>
			<p>
				<code>renderEarlReport</code> acepta un array con la misma facilidad que un solo resultado,
				porque un informe que cubre muchas páginas es el caso normal:
			</p>
			<CodeBlock lang="js" lines={["renderEarlReport([homeResult, checkoutResult, searchResult], { assertor });"]} />
			<p>
				Un resultado entre frames de <a href="/results-reports/output-schema/#cross-frame-result"><code>runa11yCoreAcrossFrames</code></a> se acepta tal
				cual, solo o dentro del array. Cada frame que respondió es un resultado más y se convierte
				en un sujeto con su propia URL.
			</p>
			<p>
				Un frame por debajo del superior puede tener una URL que no lo distingue: es{" "}
				<code>about:srcdoc</code> o <code>about:blank</code>, o bien otro frame del resultado
				también la tiene. Ese frame se nombra por su URL y su ruta, los selectores con los que lo
				nombran SARIF y JUnit, cada uno codificado y unidos con <code>/</code>:{" "}
				<code>about:srcdoc#frame=%23pay</code>, <code>about:srcdoc#frame=%23widget/%23inner</code>.
			</p>
			<p>
				Donde incluso la ruta se comparte, como en los frames de un binding, que no llevan
				selector, se añade su posición entre los frames del resultado, desde 1:{" "}
				<code>about:srcdoc#frame=iframe&amp;n=3</code>.
			</p>
			<p>
				Cualquier otra cosa que no sea un resultado de análisis, como <code>null</code> o una
				cadena, lanza un <code>TypeError</code>.
			</p>
			<p>
				Los resultados que comparten una URL se fusionan en un solo sujeto. Quien llama y analiza
				la misma página con distintas <code>engineOptions</code> sigue describiendo un único recurso,
				y el contexto no tiene forma de expresar dos sujetos con la misma fuente.
			</p>
			<p>
				<strong>
					Cuando dos resultados hacen una aserción sobre la misma regla para la misma URL, se
					conserva el peor resultado
				</strong>
				, así que ningún orden de las entradas puede ocultar un fallo. Del peor al mejor:
			</p>
			<ol>
				<li><code>earl:failed</code></li>
				<li><code>earl:cantTell</code></li>
				<li><code>earl:passed</code></li>
				<li><code>earl:inapplicable</code></li>
			</ol>
			<p>
				Eso incluye la misma página analizada con dos anchos de viewport. EARL no tiene ningún
				término para las condiciones en que se renderizó una página. Así que un informe construido
				a partir de varios anchos conserva, para cada regla, un fallo en cualquier ancho. Genera un
				informe por ancho si los propios anchos importan.
			</p>
			<p>
				La salida es determinista: los sujetos se ordenan por fuente, las aserciones por ID de regla,
				y las mismas entradas producen una salida idéntica byte a byte sin importar el orden. Eso es
				lo que hace útil una comparación entre dos versiones del motor.
			</p>
			<p>
				La única excepción son los resultados sin URL, que se distinguen por su posición en la
				lista (<code>about:blank#result-2</code>). Da a cada resultado su URL cuando el orden no deba
				importar.
			</p>

			<h2 id="several-profiles">Un análisis de varios perfiles</h2>
			<p>
				En un resultado de <a href="/configuration/engine-options/#several-profiles">varios
				perfiles</a> (core 1.15.0 y posteriores), el <code>outcome</code> de una comprobación es el
				peor que le dan sus perfiles. Puede ser el fallo de un estándar en un hallazgo por el que
				WCAG solo pregunta.
			</p>
			<p>
				Cada aserción toma en su lugar el resultado propio de la regla, <code>checkOutcome</code>.
				Un atributo que un rol no admite, que WAI-ARIA hace fallar y por el que WCAG 4.1.2 pregunta,
				se afirma <code>earl:cantTell</code> frente a <code>WCAG2:name-role-value</code>. Así, el
				fallo de un estándar nunca se afirma como uno de WCAG.
			</p>

			<h2>Opciones</h2>
			<DataTable
				label="Opciones del informe EARL"
				rowKey="id"
				columns={[
					{ key: "option", label: "Opción", width: "22%" },
					{ key: "meaning", label: "Significado", wrap: true },
				]}
				rows={[
					{ id: "assertor", option: <code>assertor</code>, meaning: <><code>{"{ name, version }"}</code>. El nombre por defecto es <code>surea11y</code>, y la versión, indicada como la versión (<code>release</code>) del asertor, es por defecto el <code>engine.version</code> que llevan los resultados cuando todos llevan el mismo; los resultados de versiones distintas no reciben ninguna salvo que la indiques. Pasa <code>null</code> para omitir <code>assertedBy</code> por completo.</> },
					{ id: "mode", option: <code>mode</code>, meaning: <>Un modo de prueba EARL como <code>'earl:automatic'</code>. Se omite cuando no se proporciona.</> },
				]}
			/>
			<p>
				Cuando todos los resultados ejecutaron los mismos packs (<code>engine.packs</code>), el
				assertor nombra cada uno como parte de él, sea cual sea el <code>assertor</code> que
				indiques (core 1.18.0 y posteriores):{" "}
				<code>{'"dct:hasPart": [{ "@type": "Software", "name": "@surea11y/pack-en301549", "release": { "@type": "Version", "revision": "1.5.0" } }]'}</code>.
			</p>
			<p>
				Las opciones <code>null</code> equivalen a no dar opciones. Una clave que el informe no lee
				y que parece una errata de una que sí lee (<code>asserter</code>) se ignora con un{" "}
				<code>console.warn</code> que nombra la opción a la que se refería, igual que un análisis
				avisa sobre <code>engineOptions</code>.
			</p>

			<h2>Ver también</h2>
			<ul>
				<li>
					<a href="/results-reports/output-schema/">Esquema de salida</a>: el resultado que este
					informe lee
				</li>
				<li>
					<a href={`${core}/docs/ACT_RULE_MAPPING.md`}>
						<code>ACT_RULE_MAPPING.md</code>
					</a>: a qué reglas ACT corresponden las reglas del motor
				</li>
				<li>
					<a href={`${core}/docs/API_STABILITY.md`}>
						<code>API_STABILITY.md</code>
					</a>: qué está cubierto por el versionado semántico
				</li>
			</ul>
		</>
	);
}
