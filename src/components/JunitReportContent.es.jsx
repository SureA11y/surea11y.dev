import React from "react";
import { CodeBlock } from "./design-system/core/CodeBlock.jsx";
import { DataTable } from "./design-system/data/DataTable.jsx";

const outcomeRows = [
	{
		id: "fail",
		outcome: <code>fail</code>,
		junit: (
			<>
				<code>&lt;failure type="fail"&gt;</code>, una línea por ocurrencia fallida (mensaje, pista,
				selector, marcado), y después <code>help: &lt;url&gt;</code> cuando la regla tiene un enlace
				de ayuda <code>http(s)</code> (<code>meta.helpUrl</code>), o si no, el documento{" "}
				<span lang="en">Understanding</span> de su primer criterio de WCAG
			</>
		),
		why: "El caso determinista que condiciona la compilación.",
	},
	{
		id: "cantTell",
		outcome: <code>cantTell</code>,
		junit: (
			<>
				<code>&lt;skipped&gt;</code> indicando cuántas ocurrencias necesitan revisión manual
			</>
		),
		why: (
			<>
				JUnit no tiene "no se pudo determinar". Omitido lo muestra sin poner la compilación en
				rojo, el mismo criterio que sigue <a href="/results-reports/sarif-report/">SARIF</a> con{" "}
				<code>warning</code>.
			</>
		),
	},
	{ id: "pass", outcome: <code>pass</code>, junit: <>un <code>&lt;testcase&gt;</code> sin más</>, why: "" },
	{
		id: "notApplicable",
		outcome: <code>notApplicable</code>,
		junit: "se omite",
		why: (
			<>
				Una página tiene cientos y ninguno dice nada. <code>includeNotApplicable: true</code> los
				añade como <code>&lt;skipped message="Not applicable"&gt;</code>.
			</>
		),
	},
	{
		id: "ruleError",
		outcome: <>una regla que no terminó (<code>cantTell</code> sin ocurrencias y con un <code>error</code>: lanzó una excepción)</>,
		junit: <><code>&lt;error type="ruleError"&gt;</code> con el error, contado en <code>errors</code></>,
		why: "El elemento de JUnit para una prueba que no se pudo ejecutar. La página no se comprobó con la regla, lo que no es ni un aprobado ni algo que revisar.",
	},
	{
		id: "occurrencesOmitted",
		outcome: <>una regla de la que <a href="/configuration/engine-options/#a-cap-on-occurrences-outputmaxoccurrencesperrule"><code>engineOptions.output.maxOccurrencesPerRule</code></a> dejó fuera algunas ocurrencias</>,
		junit: (
			<>
				su caso de prueba las cuenta (<code>412 failing occurrences: …</code>) y añade{" "}
				<code>+N more: … not listed (output.maxOccurrencesPerRule)</code> al cuerpo
			</>
		),
		why: (
			<>
				Un fallo que quedó fuera no se puede comparar con <code>baselineEntries</code>, así que la
				regla falla aunque el baseline conozca todos los fallos conservados. Core 1.18.0 y
				posteriores.
			</>
		),
	},
	{
		id: "timeBudget",
		outcome: (
			<>
				una regla que el presupuesto de tiempo del análisis dejó sin empezar (<code>notRun</code>,
				ver{" "}
				<a href="/configuration/engine-options/#a-time-budget-timebudgetms">un presupuesto de
				tiempo</a>)
			</>
		),
		junit: (
			<>
				<code>&lt;error type="timeBudget"&gt;</code>, contado en <code>errors</code>, en una suite{" "}
				<code>Rules not run</code> (con una propiedad <code>timeBudgetMs</code>), y cada suite
				recibe una propiedad <code>incomplete</code>
			</>
		),
		why: (
			<>
				La regla no comprobó nada, así que la compilación nunca la lee como superada. Un perfil
				que el presupuesto dejó sin empezar es un <code>&lt;error&gt;</code> en la suite{" "}
				<code>Profiles</code>, diga lo que diga <code>allowProfilesNotRun</code>. Core 1.18.0 y
				posteriores.
			</>
		),
	},
];

export function JunitReportContent() {
	return (
		<>
			<p>
				<code>@surea11y/core/junit</code> genera un resultado de análisis como JUnit XML, el formato
				de informes de pruebas que los paneles de CI leen de forma nativa: el widget de pruebas de las
				merge requests de GitLab, la pestaña Tests de Azure DevOps, Jenkins y CircleCI.
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"const { renderJunitReport } = require('@surea11y/core/junit');",
					"const { runDomRulesInPage } = require('@surea11y/core');",
					"",
					"const result = runDomRulesInPage(url, null, { profile: 'wcag22-aa' }, null);",
					"require('fs').writeFileSync('surea11y.junit.xml', renderJunitReport(result));",
				]}
			/>
			<p>
				<code>renderJunitReport(result, options)</code> es una función pura: devuelve el XML como
				cadena y nunca toca el sistema de archivos. Funciona igual de bien con un resultado guardado
				antes como JSON, como la salida de <code>surea11y scan &lt;target&gt; --json</code> de{" "}
				<a href="https://github.com/SureA11y/cli#readme">
					<code>@surea11y/cli</code>
				</a>
				.
			</p>
			<p>
				Desde la línea de comandos no hace falta llamarla:{" "}
				<code>surea11y scan &lt;target&gt; --junit a11y.junit.xml</code> (CLI 1.1.0 o posterior)
				escribe el informe por sí mismo, con las opciones predeterminadas más las{" "}
				<code>baselineEntries</code> de su archivo <code>--baseline</code>. Ver{" "}
				<a href="/configuration/ci-integration/#junit-test-reports">Informes de pruebas JUnit</a> para
				recetas de GitLab y Azure DevOps.
			</p>

			<h2>Estructura</h2>
			<p>
				Un <code>&lt;testsuite&gt;</code> por criterio de éxito de WCAG, un{" "}
				<code>&lt;testcase&gt;</code> por regla asociada a él. Al analizar esta página con la
				llamada anterior:
			</p>
			<CodeBlock
				lang="html"
				lines={[
					"<!doctype html>",
					'<html lang="en">',
					"<head><title>Home</title></head>",
					'<body><main><h1>Welcome</h1><img src="a.png"></main></body>',
					"</html>",
				]}
			/>
			<p>da:</p>
			<CodeBlock
				lang="html"
				lines={[
					'<?xml version="1.0" encoding="UTF-8"?>',
					'<testsuites name="surea11y" tests="14" failures="1" errors="0" skipped="4" time="0">',
					'  <testsuite name="WCAG 1.1.1" tests="1" failures="1" errors="0" skipped="0" time="0">',
					"    <properties>",
					'      <property name="wcagCriterion" value="1.1.1"/>',
					'      <property name="title" value="Non-text content: text alternatives"/>',
					'      <property name="wcagLevel" value="A"/>',
					'      <property name="criterionOutcome" value="fail"/>',
					'      <property name="engine" value="a11ycore"/>',
					'      <property name="schemaVersion" value="1.0.0"/>',
					'      <property name="wcagVersion" value="2.2"/>',
					'      <property name="profile" value="wcag22-aa"/>',
					'      <property name="layout" value="false"/>',
					'      <property name="locale" value="en"/>',
					'      <property name="url" value="https://example.test/"/>',
					"    </properties>",
					'    <testcase classname="wcag-1.1.1" name="img-alt-present" time="0">',
					'      <failure type="fail" message="1 failing occurrence: This &lt;img&gt; has no alt attribute.">- This &lt;img&gt; has no alt attribute. Add an alt attribute that says what the image shows, or alt=&quot;&quot; if the image is purely decorative.',
					"  selector: html &gt; body &gt; main &gt; img",
					"  html: &lt;img src=&quot;a.png&quot;&gt;",
					"help: https://www.w3.org/WAI/WCAG22/Understanding/non-text-content.html</failure>",
					"    </testcase>",
					"  </testsuite>",
					"  <!-- 10 more suites trimmed: 13 tests, 4 of them skipped (manual review) -->",
					"</testsuites>",
				]}
			/>
			<ul>
				<li>
					<strong>Una suite en verde con el nombre de un criterio</strong> significa que las reglas
					que se ejecutaron para él no informaron ningún fallo. No significa que el criterio se
					comprobara por completo, ni que se cumpla: la mayoría de los criterios tienen partes que
					ninguna regla cubre (ver <a href="/conformance/wcag-mapping/">Mapeo de conformidad con WCAG</a>
					). Su propiedad <code>criterionOutcome</code> lo dice: <code>cantTell</code> cuando las
					reglas pasaron pero solo comprueban parte del criterio, lo que hoy ocurre con todos los
					criterios.
				</li>
				<li>
					<strong>Las suites siguen al criterio</strong>, porque es lo que la gente sigue, y{" "}
					<strong>los testcases siguen a la regla</strong> y no a la ocurrencia. Así, un defecto
					repetido cuarenta veces en una página es una sola prueba fallida cuyo cuerpo enumera las
					cuarenta, y los recuentos de pruebas se mantienen estables entre ejecuciones.
				</li>
				<li>
					Las suites salen de las asociaciones de WCAG de cada regla, no de los compuestos, así que
					cada regla que se ejecutó se informa aunque se hayan excluido los compuestos. Una regla
					asociada a dos criterios aparece en ambas suites. Una regla sin criterio asociado va a una
					suite final <code>Other checks</code> con <code>classname="other"</code>.
				</li>
				<li>
					El compuesto, cuando se ejecutó, aporta la propiedad <code>title</code> de la suite y su
					propiedad <code>criterionOutcome</code>. <code>criterionOutcome</code> cuenta las reglas
					personalizadas asociadas al criterio igual que las incorporadas.
				</li>
				<li>
					Un criterio comprobado por varios compuestos (4.1.2: su nombre accesible y su validez
					ARIA) toma el peor de sus resultados, ya que si falla una parte falla el criterio. Su
					título es el que comparten sus títulos (<code>Name, role, value</code>).
				</li>
				<li>
					Las suites se ordenan por criterio, numéricamente (1.4.3 antes que 1.4.10), y los testcases
					por id de regla.
				</li>
			</ul>
			<p>
				Un resultado compacto (<code>engineOptions.output.detail: 'findings'</code>) se lee como el
				resultado completo que representa, así que se informa igual.
			</p>

			<h3 id="suite-names">Nombres de suites y pruebas</h3>
			<ul>
				<li id="names-in-every-locale">
					<strong>Los nombres son los mismos en todos los idiomas.</strong> Una suite se llama{" "}
					<code>WCAG &lt;criterion&gt;</code> (<code>WCAG 1.4.3</code>), y la suite de las reglas
					sin criterio asociado <code>Other checks</code>. Un testcase se llama por su id de regla, y
					su <code>classname</code> es <code>wcag-&lt;criterion&gt;</code> u <code>other</code>, sea
					cual sea el <code>engineOptions.locale</code> con el que se ejecutó el análisis.
				</li>
				<li>
					El historial de pruebas de la CI (GitLab, Jenkins, los generadores de informes de pruebas
					de GitHub) se basa en estos nombres, así que un análisis leído en francés da las mismas
					pruebas que uno leído en inglés. El título del criterio, que sí se traduce, es la propiedad{" "}
					<code>title</code> de la suite (<code>Contrast: minimum</code>,{" "}
					<code>Contraste (minimum)</code>).
				</li>
				<li>
					El texto propio de los hallazgos, el mensaje y la pista de cada ocurrencia, está en el
					idioma del análisis. Las palabras que el informe añade alrededor están en inglés en todos
					los idiomas: el recuento con el que empieza un <code>message</code> (
					<code>1 failing occurrence: Cet élément &lt;img&gt; n’a pas d’attribut alt.</code>), las
					etiquetas <code>selector:</code>, <code>html:</code> y <code>help:</code>, y los mensajes
					de <code>&lt;skipped&gt;</code>.
				</li>
				<li>
					<strong>Antes de core 1.12, el nombre de una suite llevaba el título del criterio</strong>{" "}
					(<code>WCAG 1.1.1 Non-text content: text alternatives</code>). El primer informe después
					de actualizar desde esa versión muestra cada prueba una vez como nueva en un panel que
					seguía los nombres antiguos, y su historial vuelve a empezar desde ahí.
				</li>
			</ul>

			<h3 id="level-and-version">El nivel y la versión de WCAG del análisis</h3>
			<p>
				Las suites siguen el nivel y la versión de WCAG del análisis. Un criterio que el análisis
				dejó fuera de <code>rulesResults</code> por ellos no tiene suite:
			</p>
			<ul>
				<li>
					un criterio AAA con <code>engineOptions.wcagLevel: 'AA'</code> (
					<code>engine.wcagLevel</code>);
				</li>
				<li>
					4.1.1 <span lang="en">Parsing</span> cuando{" "}
					<code>{"includeRuleIds: ['duplicate-id']"}</code> se ejecutó con WCAG 2.2 (
					<code>engine.wcagVersion</code>), que lo eliminó.
				</li>
			</ul>
			<p>
				Un criterio que el análisis sí informa se conserva, como un resultado agregado nombrado por
				id por encima del nivel, uno{" "}
				<a href="/results-reports/output-schema/#partly-checked">comprobado en parte</a>, o 4.1.1 en
				un análisis 2.2 que lo seleccionó. Un nivel que da la selección (
				<code>runOnly.wcag.level</code>, o etiquetas de nivel) también se registra como{" "}
				<code>engine.wcagLevel</code>, y filtra las suites de la misma forma.
			</p>
			<p>
				Una regla asociada solo a criterios que quedan fuera va a <code>Other checks</code>, y sus
				fallos son{" "}
				<code>
					&lt;skipped message="Not counted: WCAG 1.4.6 is outside the scan's target, WCAG 2.2
					AA; 1 failing occurrence"&gt;
				</code>
				, con las ocurrencias en <code>&lt;system-out&gt;</code>. La regla se ejecutó y falló, lo
				que el informe muestra, pero una compilación AA no falla por un criterio AAA.
			</p>
			<p>
				Una regla que no terminó sigue siendo un <code>&lt;error&gt;</code>. Un resultado que no
				registra ni <code>engine.wcagLevel</code> ni <code>engine.wcagVersion</code>, como el de un
				motor anterior, conserva todos los criterios.
			</p>

			<h3 id="suite-properties">Propiedades de las suites</h3>
			<p>
				Cada suite repite las propiedades de la ejecución, cada una solo cuando el resultado la
				tiene:
			</p>
			<ul>
				<li>
					<code>engine</code>, <code>schemaVersion</code> y <code>wcagVersion</code>;
				</li>
				<li>
					<code>profile</code> (el primer perfil, en un análisis de varios) y <code>profiles</code>{" "}
					(solo en un análisis de varios perfiles: cada perfil que ejecutó, separados por comas);
				</li>
				<li>
					<code>optInRules</code>;
				</li>
				<li>
					<code>packs</code>: los packs con los que se ejecutó el análisis, como{" "}
					<code>name@version</code>, separados por comas (
					<code>@surea11y/pack-en301549@1.5.0,pack-two@0.3.0</code>; core 1.18.0 y posteriores);
				</li>
				<li>
					las condiciones de renderizado de <code>engine.environment</code> (ver{" "}
					<a href="/results-reports/output-schema/#rendering-conditions">Condiciones de renderizado</a>
					): <code>layout</code> y, en un navegador, <code>viewport</code> como{" "}
					<code>1280x720</code>, <code>devicePixelRatio</code>, <code>colorScheme</code>,{" "}
					<code>forcedColors</code> y <code>fonts</code>;
				</li>
				<li>
					<code>locale</code> y <code>url</code>.
				</li>
			</ul>
			<p>
				Un fallo que aparece y desaparece con el ancho del viewport se puede atribuir al ancho que
				usó la ejecución. El ejemplo anterior es un análisis en jsdom, que no tiene diseño.
			</p>
			<p>
				Una página analizada con varios anchos de viewport da los mismos nombres de suite y de test
				con cada ancho, y una vista de tests de CI puede fusionarlos. Escribe un archivo por ancho, y
				nombra o agrupa los archivos por ancho en la configuración de informes de la CI. La
				propiedad <code>viewport</code> registra qué ancho describe un archivo.
			</p>
			<p>
				Las propiedades <code>en301549</code> nombran la cláusula de EN 301 549 que reformula el
				criterio, cuando la hay y el análisis pidió cláusulas de EN 301 549 (ver{" "}
				<a href="/conformance/wcag-mapping/#en-301-549">EN 301 549</a>).
			</p>
			<p>
				Cada otro estándar que figura en el <code>standards</code> del resultado añade propiedades
				con el nombre de su clave, una por cada requisito suyo al que se asocian las reglas de la
				suite. El elemento de lista de comprobación de un <a href="/configuration/packs/">pack</a>{" "}
				que agrupa la regla se indica por su id:{" "}
				<code>&lt;property name="acme" value="acme-images"/&gt;</code>. Un estándar que solo nombra
				una regla personalizada no añade ninguna propiedad.
			</p>

			<h2 id="cross-frame-results">Resultados entre frames</h2>
			<p>
				Un resultado entre frames (ver{" "}
				<a href="/results-reports/output-schema/#cross-frame-result">Esquema de salida</a>) da
				primero las suites de la página y después las de cada frame. Las suites de un frame se
				nombran por la ruta del frame (<code>Frame #checkout: WCAG 1.1.1</code>, igual en todos los
				idiomas), con una propiedad <code>frame</code> que la contiene. El <code>classname</code> de
				sus testcases también empieza por ella (<code>frame #checkout wcag-1.1.1</code>).
			</p>
			<p>
				Así, un fallo en un frame no se fusiona con los de la página en una CI que identifica las
				pruebas por el nombre de la suite o por <code>classname</code> y <code>name</code>.
			</p>
			<p>
				Un frame que no respondió es una suite <code>Frame &lt;path&gt;</code> con un testcase
				omitido, <code>Not scanned: &lt;error&gt;</code>: el frame no se comprobó, lo que no es un
				aprobado. Los totales de <code>&lt;testsuites&gt;</code> cuentan todos los frames.
			</p>

			<h2 id="outcomes">Resultados</h2>
			<DataTable
				label="Resultados de las reglas en JUnit"
				rowKey="id"
				columns={[
					{ key: "outcome", label: "Resultado de la regla", width: "18%" },
					{ key: "junit", label: "JUnit", wrap: true },
					{ key: "why", label: "Por qué", wrap: true },
				]}
				rows={outcomeRows}
			/>
			<p>
				Una regla <code>fail</code> que también tiene ocurrencias <code>cantTell</code> informa los
				fallos en <code>&lt;failure&gt;</code> y las no decididas en{" "}
				<code>&lt;system-out&gt;</code>, donde los paneles muestran la salida de las pruebas. Una
				regla <code>cantTell</code> omitida hace lo mismo.
			</p>
			<p>
				La línea <code>selector:</code> de un elemento dentro de un árbol shadow nombra primero los
				hosts shadow y después el elemento, unidos con <code>{" >>> "}</code>:{" "}
				<code>{"html > body > main > x-card >>> button"}</code>. Es la misma ubicación que dan{" "}
				<a href="/results-reports/sarif-report/#field-mapping">SARIF</a> y el{" "}
				<a href="/results-reports/html-report/">informe HTML</a>.
			</p>

			<h2 id="options">Opciones</h2>
			<dl>
				<dt>
					<code>cantTellAs</code> (por defecto <code>'skipped'</code>)
				</dt>
				<dd>
					<code>'failure'</code> informa las reglas <code>cantTell</code> como{" "}
					<code>&lt;failure type="cantTell"&gt;</code>, para un pipeline que no debe pasar mientras
					quede algo sin decidir. Se lee sin distinguir mayúsculas y minúsculas; cualquier otro valor
					lanza un <code>TypeError</code>, ya que uno mal escrito dejaría de condicionar la
					compilación sin avisar.
				</dd>

				<dt>
					<code>leanFailAs</code> (por defecto <code>'skipped'</code>)
				</dt>
				<dd>
					<code>'failure'</code> informa como <code>&lt;failure type="leanFail"&gt;</code> una regla
					entre cuyos hallazgos sin decidir hay uno que tiende a fallo (su{" "}
					<a href="/results-reports/output-schema/#leans"><code>lean</code></a>). Sus demás hallazgos
					sin decidir quedan como diga <code>cantTellAs</code>. Para un pipeline que se condiciona a
					los fallos probables sin condicionarse a cada pregunta.
				</dd>
				<dd>
					El fallo enumera esos hallazgos, cada uno con:
					<ul>
						<li>por qué probablemente falla (<code>likely fails:</code>);</li>
						<li>la advertencia de la tendencia, cuando la tiene;</li>
						<li>
							cómo lo confirma una persona (<code>how to check:</code>, los pasos de{" "}
							<a href="/results-reports/output-schema/#how-to-check"><code>howToCheck</code></a> del
							hallazgo, y luego <code>fails when:</code>). El informe añade los pasos en Node a un
							resultado que llega sin ellos.
						</li>
					</ul>
				</dd>
				<dd>
					Los fallos probables de una regla de buenas prácticas también condicionan. Una regla así,
					sin criterio de WCAG asociado, nunca falla, y los hechos que constata tienden a fallo sin
					condiciones. Así, un nivel de encabezado saltado (<code>heading-order</code>, un{" "}
					<code>&lt;h1&gt;</code> y luego un <code>&lt;h3&gt;</code>) es un{" "}
					<code>&lt;failure type="leanFail"&gt;</code> en <code>Other checks</code>.
				</dd>
				<dd>
					Una regla cuyos criterios quedan todos fuera del objetivo del análisis no condiciona la
					compilación, igual que con un fallo. Se lee sin distinguir mayúsculas y minúsculas;
					cualquier otro valor lanza un <code>TypeError</code>.{" "}
					<code>leaningFailures(result, {"{ wcagOnly }"})</code>, de <code>@surea11y/core</code>,
					enumera los hallazgos que condiciona, antes de la línea base.
				</dd>

				<dt>
					<code>leanFailWcagOnly</code> (por defecto <code>false</code>)
				</dt>
				<dd>
					Con <code>leanFailAs: 'failure'</code>, <code>true</code> se condiciona solo a los
					hallazgos de reglas asociadas a un criterio de WCAG dentro del objetivo del análisis, y deja
					fuera las tendencias de las reglas de buenas prácticas.
				</dd>
				<dd>
					Dado como lo escribe una línea de comandos o una variable de entorno (<code>'true'</code>,{" "}
					<code>'false'</code>, <code>'1'</code>, <code>'0'</code>, <code>1</code>, <code>0</code>),
					se lee como tal, con un aviso. Cualquier otra cadena o número se ignora con un aviso. Un
					valor que no se puede leer (un <code>BigInt</code>, un objeto) lanza un{" "}
					<code>TypeError</code>, igual que cualquier cosa que no sea <code>true</code> o{" "}
					<code>false</code> con <code>strictOptions</code>.
				</dd>

				<dt>
					<code>includeNotApplicable</code> (por defecto <code>false</code>)
				</dt>
				<dd>
					Incluye las reglas <code>notApplicable</code> como pruebas omitidas. Se lee igual que{" "}
					<code>leanFailWcagOnly</code>.
				</dd>

				<dt>
					<code>baselineEntries</code> (por defecto ninguno)
				</dt>
				<dd>
					Entradas de <code>buildBaselineEntries()</code> (ver{" "}
					<a href="/conformance/baseline/">Baseline / allowlist</a>). Las ocurrencias fallidas
					registradas ahí se descartan, exactamente como en SARIF. Acepta el archivo de línea base tal
					como se guardó (<code>JSON.parse</code> del mismo) o su lista <code>entries</code>.
				</dd>
				<dd>
					Una regla cuyos fallos ya son todos conocidos es{" "}
					<code>&lt;skipped message="N known failures recorded in the baseline"&gt;</code>, no una
					prueba superada: no pasó. Una entrada escrita por la versión menor anterior, con un código
					de motivo que ha cambiado desde entonces, sigue coincidiendo con el hallazgo con su código
					nuevo (ver <a href="/conformance/baseline/#upgrading">Actualizar de versión</a>).
				</dd>
				<dd>
					Con <code>leanFailAs: 'failure'</code>, un hallazgo que tiende a fallo y tiene una entrada
					marcada con <code>lean: 'fail'</code> (
					<code>{"buildBaselineEntries(result, { leanFail: true })"}</code>) tampoco condiciona la
					compilación. El mensaje de <code>&lt;skipped&gt;</code> lo cuenta entre los{" "}
					<code>known likely failures recorded in the baseline</code>.
				</dd>

				<dt>
					<code>packs</code> (por defecto ninguno)
				</dt>
				<dd>
					Los packs que ejecutó el análisis (<code>engineOptions.packs</code>). Con{" "}
					<code>leanFailAs: 'failure'</code>, los fallos probables de una regla de un pack dan los
					pasos de su propio <code>meta.review</code>, como en el{" "}
					<a href="/results-reports/html-report/">informe HTML</a>.
				</dd>

				<dt>
					<code>allowProfilesNotRun</code> (por defecto <code>false</code>)
				</dt>
				<dd>
					Un análisis de <a href="/configuration/engine-options/#several-profiles">varios perfiles</a>{" "}
					que ejecutó menos de los que pidió (<code>engine.profilesNotRun</code>) contó menos de lo
					que se le pidió. Cada perfil no ejecutado es un <code>&lt;error&gt;</code> en una suite{" "}
					<code>Profiles</code>; <code>true</code> los convierte en omisiones. Se lee igual que{" "}
					<code>leanFailWcagOnly</code>. Core 1.15.0 y posteriores.
				</dd>

				<dt>
					<code>name</code> (por defecto <code>'surea11y'</code>)
				</dt>
				<dd>
					El <code>name</code> del <code>&lt;testsuites&gt;</code> raíz, para distinguir los informes
					de varias páginas en un mismo panel.
				</dd>

				<dt>
					<code>strictOptions</code> (por defecto <code>false</code>)
				</dt>
				<dd>
					<code>true</code> (o <code>'true'</code>, <code>'1'</code>, <code>1</code>) hace que un
					interruptor dado como cualquier cosa distinta de <code>true</code> o <code>false</code>{" "}
					lance un <code>TypeError</code>, como hace{" "}
					<a href="/configuration/engine-options/#catching-mistakes-in-the-options-strictoptions">
						<code>engineOptions.strictOptions</code>
					</a>{" "}
					en un análisis. Core 1.18.0 y posteriores.
				</dd>
			</dl>
			<p>
				Las opciones <code>null</code> equivalen a no dar opciones. Una clave que el informe no lee
				y que parece una errata de una que sí lee (<code>cantTelAs</code>, o <code>baseline</code>{" "}
				por <code>baselineEntries</code>) se ignora con un <code>console.warn</code> que nombra la
				opción a la que se refería, igual que un análisis avisa sobre <code>engineOptions</code>.
			</p>

			<h2>Determinismo</h2>
			<p>
				El motor no tiene reloj, y este informe no se inventa uno: cada <code>time</code> es{" "}
				<code>"0"</code>, y un atributo <code>timestamp</code> aparece en cada suite solo cuando el
				resultado lleva uno (<code>engineOptions.timestamp</code>). El mismo análisis siempre genera
				un XML idéntico byte a byte, así que un informe se puede versionar o comparar.
			</p>
			<p>
				El texto se escapa para XML, y los caracteres que XML 1.0 prohíbe incluso escapados (la
				mayoría de los caracteres de control, los sustitutos sueltos) se eliminan, ya que el marcado
				capturado de una página puede contenerlos.
			</p>
		</>
	);
}
