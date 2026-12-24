import React from "react";
import engine from "../data/engine.generated.json";
import { CodeBlock } from "./design-system/core/CodeBlock.jsx";
import { DataTable } from "./design-system/data/DataTable.jsx";
import { Callout } from "./design-system/feedback/Callout.jsx";

const core = "https://github.com/SureA11y/core/blob/main";
const pack = "/configuration/packs/#en-301-549-pack";

const precedenceRows = [
	{
		id: "fail",
		condition: (
			<>
				Cualquier contribuyente en <code>fail</code>
			</>
		),
		outcome: <code>fail</code>,
	},
	{
		id: "canttell",
		condition: (
			<>
				Ningún <code>fail</code>, pero algún contribuyente en <code>cantTell</code> o un
				contribuyente listado que no se ejecutó en absoluto
			</>
		),
		outcome: <code>cantTell</code>,
	},
	{
		id: "na",
		condition: (
			<>
				Todos los contribuyentes en <code>notApplicable</code>, para un criterio cuyas reglas
				encuentran todos los casos a los que se aplica
			</>
		),
		outcome: <code>notApplicable</code>,
	},
	{
		id: "na-partial",
		condition: (
			<>
				Todos los contribuyentes en <code>notApplicable</code>, para cualquier otro criterio
			</>
		),
		outcome: (
			<>
				<code>cantTell</code> (<code>composite.rollup.cantTell.partialCoverage</code>)
			</>
		),
	},
	{
		id: "pass",
		condition: (
			<>
				En cualquier otro caso (todos se ejecutaron, ninguno falló ni quedó en <code>cantTell</code>, no
				todos son N/A), para un criterio cuyas reglas comprueban todo lo que pide
			</>
		),
		outcome: <code>pass</code>,
	},
	{
		id: "pass-partial",
		condition: "En cualquier otro caso, para cualquier otro criterio",
		outcome: (
			<>
				<code>cantTell</code> (<code>composite.rollup.cantTell.partialCheck</code>)
			</>
		),
	},
];

export function WcagMappingContent() {
	return (
		<>
			<p>
				Cómo se relacionan los resultados de reglas individuales con un Criterio de Éxito (SC) de
				WCAG, y qué puede y no puede decirte surea11y sobre la conformidad general.
			</p>

			<h2>Las tres capas</h2>
			<dl>
				<dt>Reglas atómicas (<code>checksResults[]</code>)</dt>
				<dd>
					Una decisión normativa cada una, por ejemplo «¿tiene este <code>&lt;img&gt;</code> un
					atributo <code>alt</code>?». El <a href="/rules/">catálogo de reglas</a> las enumera todas.
				</dd>
				<dt>Facetas</dt>
				<dd>
					Un SC de WCAG suele ser más grande de lo que una sola regla puede decidir de forma
					determinista. Internamente, cada SC se divide en «facetas» con nombre, registradas en{" "}
					<code>src/coverage/wcag-facets.js</code>. Por ejemplo, 1.1.1{" "}
					<span lang="en">Non-text Content</span> tiene facetas como{" "}
					<code>img-alt-attr-present</code>, <code>text-alternative-quality</code> y{" "}
					<code>decorative-null</code>.
				</dd>
				<dt>Reglas compuestas (resultado agregado por SC de WCAG) (<code>rulesResults[]</code>)</dt>
				<dd>
					Un agregado generado de cada regla atómica asociada a un SC. Da un único veredicto{" "}
					<code>pass</code>/<code>fail</code>/<code>cantTell</code>/<code>notApplicable</code> por
					SC, en lugar de que combines tú mismo docenas de resultados atómicos. Ver{" "}
					<a href={`${core}/docs/RULE_CATALOG.md#composite-wcag-sc-rollup-rules-${engine.composites}`}>
						la lista completa
					</a>{" "}
					(por ejemplo, <code>wcag-1.1.1-non-text-content</code> agrupa 21 reglas atómicas).
				</dd>
			</dl>
			<p>Cada faceta se marca según cuánto de ella deciden las reglas:</p>
			<dl>
				<dt><code>full</code></dt>
				<dd>Una regla la decide con alta confianza.</dd>
				<dt><code>partial</code></dt>
				<dd>Una regla decide <em>parte</em> de ella; consulta las notas de alcance de cada regla.</dd>
				<dt><code>manual</code></dt>
				<dd>No existe ninguna heurística automatizada segura.</dd>
			</dl>
			<p>
				Ejecuta <code>npm run coverage</code> para regenerar <code>coverage/coverage-report.md</code>,
				el desglose de facetas por SC. Cada faceta de un criterio que evalúa una regla tiene además
				un procedimiento: cómo la evalúa una persona a mano (core 1.15.0 y posteriores). Consulta{" "}
				<a href="/conformance/procedures/">Procedimientos de prueba</a>.
			</p>

			<h2>Cómo se calcula el resultado de un compuesto</h2>
			<p>Precedencia determinista, evaluada sobre los contribuyentes atómicos de ese compuesto:</p>
			<DataTable
				caption="Precedencia del resultado compuesto"
				rowKey="id"
				columns={[
					{ key: "condition", label: "Condición", wrap: true, width: "75%" },
					{ key: "outcome", label: "Resultado compuesto", width: "25%" },
				]}
				rows={precedenceRows}
			/>
			<h3 id="when-a-criterion-passes">Cuándo un criterio se cumple y cuándo no es aplicable</h3>
			<p>
				Un criterio se cumple solo cuando sus reglas comprueban todo lo que pide, igual que WCAG lo
				da por satisfecho solo cuando lo está entero (core 1.14 y posteriores). Que todas las reglas
				se cumplan solo dice que se cumplen las partes que comprueban.
			</p>
			<ul>
				<li>
					<a href="/rules/html-lang-attr-present/"><code>html-lang-attr-present</code></a> comprueba
					que <code>{'<html lang="fr">'}</code> nombra un idioma, no que la página esté en francés
					(3.1.1).
				</li>
				<li>
					<a href="/rules/page-title-present/"><code>page-title-present</code></a> comprueba que la
					página tiene título, no que el título la describa (2.4.2).
				</li>
			</ul>
			<p>
				Un criterio así queda en <code>cantTell</code>, con el código de motivo{" "}
				<code>composite.rollup.cantTell.partialCheck</code>. El{" "}
				<a href="/results-reports/html-report/">informe HTML</a> dice que se comprobó en parte
				(«Comprobado en parte»): el resto lo comprueba una persona.
			</p>
			<p>
				Los criterios cuyas reglas los comprueban enteros se enumeran en{" "}
				<code>src/coverage/complete-applicability.js</code> (<code>COMPLETE_CHECK</code>), cada uno
				con su motivo. Todavía no hay ninguno. Cada uno pide algo que las reglas no ven: si un texto
				alternativo, una etiqueta, un encabezado o el texto de un enlace dicen lo correcto, o cómo
				lo cumple el contenido que un script dibuja o cambia.{" "}
				<strong>Así que todavía no se cumple ningún compuesto de WCAG.</strong>
			</p>
			<p>
				Del mismo modo, un criterio es <code>notApplicable</code> solo cuando sus reglas encuentran
				todos los casos a los que se aplica:
			</p>
			<ul>
				<li>los enlaces, para 2.4.4 y 2.4.9;</li>
				<li>los elementos enfocables, para 2.4.3 y 2.4.7;</li>
				<li>los componentes con etiqueta, para 2.5.3;</li>
				<li>el marcado, para 4.1.1.</li>
			</ul>
			<p>
				Los campos de formulario (1.3.5, 3.3.2) y los objetivos de puntero (2.5.8) no están en esa
				lista. Un campo hecho con un rol ARIA, un campo sin <code>autocomplete</code> o un elemento
				que solo es un objetivo mediante un script pueden estar en una página donde esas reglas no
				encontraron nada.
			</p>
			<p>
				Para cualquier otro criterio, que ninguna regla encuentre nada solo dice que faltan los casos
				que buscan. Un script que redirige tras un retardo es un límite de tiempo (2.2.1) sin{" "}
				<code>{'<meta http-equiv="refresh">'}</code>. Un pasaje en otro idioma (3.1.2) no tiene por
				qué llevar <code>lang</code>.
			</p>
			<p>
				En términos de WCAG-EM, «no presente» exige haber mirado todos los lugares donde podría estar
				el contenido. Así que un criterio así queda en <code>cantTell</code>, con el código de motivo{" "}
				<code>composite.rollup.cantTell.partialCoverage</code>.
			</p>

			<h3 id="reading-a-composite">Leer un compuesto</h3>
			<p>
				<strong>Un compuesto en <code>fail</code> es una violación real y determinista. Un
				compuesto en <code>cantTell</code> cuyos contribuyentes se cumplieron todos (
				<code>partialCheck</code>) dice que todas las comprobaciones automatizadas de ese criterio
				salieron limpias, y que lo que queda lo comprueba una persona.</strong>
			</p>
			<p>
				No es, por sí solo, una declaración de conformidad. La tabla de facetas (
				<code>coverage-report.md</code>) muestra qué partes de cada criterio tienen cobertura
				automatizada y cuáles comprueba una persona. Muéstralos como «comprobaciones superadas,
				requiere revisión» y «nada que comprobar encontrado», nunca como cumplidos.
			</p>
			<p>
				El array <code>data.details.contributors</code> de un compuesto enumera cada regla atómica y
				su resultado individual (consulta el{" "}
				<a href="/results-reports/output-schema/">Esquema de salida</a>). Úsalo para ver exactamente
				qué facetas provocaron un <code>fail</code> o un <code>cantTell</code>, en lugar de tratar el
				compuesto como una caja negra.
			</p>

			<h3 id="custom-and-pack-rules-in-a-composite">Reglas personalizadas y de packs en un compuesto</h3>
			<p>
				Una regla personalizada (<code>engineOptions.customRules</code>) o una regla de un{" "}
				<a href="/configuration/packs/">pack</a> que se ejecutó cuenta para el compuesto de cada
				criterio al que se asocia, igual que una regla incorporada. Se asocia mediante{" "}
				<code>meta.wcagSc</code> o una entrada de WCAG en <code>meta.normativeMappings</code>. Si
				falla, el compuesto falla.
			</p>
			<p>
				El compuesto marca una regla personalizada con <code>custom: true</code> entre sus
				contribuyentes y la enumera en <code>data.details.customChecksIds</code>, ya que las reglas
				personalizadas no se comprueban contra las especificaciones como las incorporadas.
			</p>
			<p>
				Una sustitución de una regla incorporada cuenta donde dice su propia asociación: en el lugar
				de la incorporada cuando se asocia a ese criterio, y en ninguna parte cuando no se asocia a
				ninguno (con un aviso).
			</p>

			<h3 id="scans-that-name-rules">Análisis que nombran reglas</h3>
			<p>
				Un análisis puede nombrar reglas en lugar de criterios: por ID (
				<code>{"includeRuleIds: ['link-name-present']"}</code>), por una etiqueta que no es de WCAG,
				por <code>optInRules</code> o como las buenas prácticas. También obtiene los compuestos de
				los criterios que esas reglas comprueban. Una etiqueta de criterio como <code>wcag244</code>{" "}
				informa solo de ese criterio. Consulta{" "}
				<a href="/configuration/engine-options/#which-criteria-a-scan-reports">Qué criterios informa un análisis</a>.
			</p>
			<p>
				La tabla anterior los decide. Una regla que falla hace fallar el criterio. Las reglas que el
				análisis no seleccionó son contribuyentes que no se ejecutaron, así que el criterio es como
				mucho <code>cantTell</code>, comprobado en parte:
			</p>
			<ul>
				<li>
					el <code>reasonCode</code> es <code>composite.rollup.cantTell.notSelectedChild</code>;
				</li>
				<li>cada uno de esos contribuyentes se marca con <code>notSelected: true</code>;</li>
				<li>
					el <a href="/results-reports/html-report/">informe HTML</a> muestra «Comprobado en parte».
				</li>
			</ul>

			<h2>Apuntar a un nivel de conformidad (A / AA / AAA)</h2>
			<p>Nombra la versión y el nivel de WCAG en <code>runOnly.wcag</code>:</p>
			<CodeBlock
				lang="js"
				lines={[
					"// WCAG 2.2 Level A and AA:",
					"runDomRulesInPage(url, null, {}, { wcag: { version: '2.2', level: 'AA' } });",
					"",
					"// The same, and the best-practice rules, which test no WCAG criterion:",
					"runDomRulesInPage(url, null, {}, { wcag: { version: '2.2', level: 'AA' }, bestPractices: true });",
				]}
			/>
			<p>
				Un objetivo ejecuta las reglas de cada criterio vigente en esa versión en ese nivel y en los
				inferiores. Se guía por el nivel que tiene cada criterio en esa versión (
				<code>WCAG_CRITERIA</code> en <code>@surea11y/core/wcag</code>). Así, el 4.1.1{" "}
				<span lang="en">Parsing</span> forma parte de los objetivos 2.0 y 2.1 y no de los 2.2.
			</p>
			<p>
				Un objetivo también establece la versión de WCAG de la ejecución y el nivel de los resultados
				agregados que se informan. Consulta{" "}
				<a href="/configuration/engine-options/#selecting-by-wcag-target-runonlywcag">Seleccionar por objetivo de WCAG</a>.
			</p>
			<p>
				Cada entrada de <code>WCAG_CRITERIA</code> tiene también el <code>id</code> que el W3C da al
				criterio en WCAG 2.2 (<code>non-text-content</code>). Cada asociación de WCAG que lleva una
				regla enlaza, para 2.1 y 2.2:
			</p>
			<ul>
				<li>la sección de su criterio en la Recomendación de esa versión (<code>url</code>);</li>
				<li>
					su documento <span lang="en">Understanding</span> (<code>understandingUrl</code>).
				</li>
			</ul>
			<p>
				Los generadores de informes usan el documento <span lang="en">Understanding</span> como
				enlace de ayuda de una regla cuando la regla no tiene uno propio.
			</p>

			<h3 id="with-tags">Con etiquetas</h3>
			<p>
				Los mismos objetivos se pueden expresar con etiquetas de nivel, en <code>runOnly.tags</code>{" "}
				(o <code>engineOptions.tags.include</code>):
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"// WCAG 2.0 A and AA. Both tags are required: they are not cumulative.",
					"runDomRulesInPage(url, null, {}, { tags: ['wcag2a', 'wcag2aa'] });",
				]}
			/>
			<p>
				<strong>Las etiquetas de nivel no se anidan, y esto es lo más fácil de entender mal
				aquí.</strong> Una regla lleva una etiqueta de nivel por cada Criterio de Éxito al que se
				asocia, y nada más. Una regla asociada solo a un criterio AA lleva la etiqueta{" "}
				<code>wcag2aa</code> y <em>no</em> <code>wcag2a</code>.
			</p>
			<p>
				Por tanto, pedir <code>{"{ tags: ['wcag2aa'] }"}</code> por sí solo ejecuta las 12 reglas
				asociadas a un criterio AA de la versión 2.0, no las 107 que forman un objetivo A + AA de la
				2.0. Enumera cada nivel que quieras, o usa <code>runOnly.wcag</code>, que no tiene ese
				problema.
			</p>
			<p>
				<code>engineOptions.profile</code> también lo hace por ti: <code>wcag20-aa</code>,{" "}
				<code>wcag21-aa</code>, <code>wcag22-aa</code> y las demás versiones y niveles de WCAG.
				Consulta <a href="/configuration/engine-options/#conformance-profiles">Perfiles de conformidad</a>.
			</p>
			<p>
				Lo mismo aplica entre versiones de WCAG: un criterio introducido en 2.1 o 2.2 lleva solo su
				propia etiqueta de origen. Así que un objetivo de conformidad completo es una unión de
				conjuntos de etiquetas. Consulta{" "}
				<a href="/configuration/engine-options/#filtering-by-wcag-version">Filtrado por versión de WCAG</a>{" "}
				para los conjuntos ya preparados por versión, incluido el único criterio que WCAG 2.2 eliminó
				en lugar de añadir.
			</p>

			<h3 id="the-removed-criterion">El criterio eliminado</h3>
			<p>
				<strong>El criterio eliminado se maneja automáticamente.</strong> Cada ejecución resuelve
				una versión de WCAG objetivo y la devuelve como <code>engine.wcagVersion</code>. Toma la
				primera de estas:
			</p>
			<ol>
				<li><code>engineOptions.wcagVersion</code>;</li>
				<li>
					el <code>wcagVersion</code> del perfil del <a href="/configuration/packs/">pack</a> que
					aplica la ejecución;
				</li>
				<li>la versión de <code>runOnly.wcag</code>;</li>
				<li>lo que impliquen tus etiquetas de versión;</li>
				<li><code>2.2</code>.</li>
			</ol>
			<p>
				Bajo un objetivo 2.2, una regla asociada solo al SC 4.1.1 <span lang="en">Parsing</span> no
				puede devolver <code>fail</code>. Se ejecuta, informa de sus ocurrencias y vuelve como{" "}
				<code>cantTell</code> con un campo <code>wcagVersionScope</code> que explica la coerción.
			</p>
			<p>
				Bajo un objetivo 2.0 o 2.1 hace lo mismo, con <code>wcagVersionScope.by: "errata"</code>{" "}
				(core 1.14 y posteriores). Las erratas de 2023 del W3C a esas versiones dan el 4.1.1 por
				satisfecho siempre para contenido en HTML o XML.
			</p>
			<p>
				Así, ningún análisis de WCAG bloquea por el 4.1.1. Solo un perfil cuyo estándar conserva su
				texto, uno que declara <code>keepsParsing: true</code> como hace{" "}
				<code>en301549-v3.2.1</code>, sigue haciéndolo fallar.
			</p>

			<h3 id="composites-and-the-target-level">Los compuestos y el nivel objetivo</h3>
			<p>
				Los compuestos, a diferencia de las reglas atómicas, <em>sí</em> se filtran de forma
				acumulativa. El ejecutor lee <code>engineOptions.wcagLevel</code>, si no, el nivel de{" "}
				<code>runOnly.wcag</code>, o el nivel más alto nombrado en <code>tags</code>. Descarta todo
				compuesto por encima de él. Así que pedir <code>{"['wcag2a', 'wcag2aa']"}</code> no devuelve
				ninguna entrada en <code>rulesResults</code> para un SC exclusivo de AAA.
			</p>
			<p>
				<code>wcagLevel</code> (<code>'A'</code>, <code>'AA'</code> o <code>'AAA'</code>) es la
				opción para un análisis que nombra comprobaciones en lugar de un objetivo. Todas las reglas
				seleccionadas se siguen ejecutando, y solo los criterios que informa se limitan a ese nivel.
				Un análisis de <code>contrast-computable</code> con <code>'AA'</code> informa del 1.4.3 y no
				del 1.4.6 de nivel AAA.
			</p>
			<p>
				La ejecución lo registra como <code>engine.wcagLevel</code>. Para la precedencia exacta,
				consulta <code>targetWcagLevelOf</code>/<code>isAllowedByTargetLevel</code> en{" "}
				<code>src/core/dom-runner.js</code>.
			</p>
			<p>
				Omite <code>tags</code> por completo (el valor por defecto) y se ejecuta cada regla de WCAG en cada nivel, sin ninguna supresión de compuestos. Las reglas de buenas prácticas solo se ejecutan si se piden.
			</p>

			<h2 id="en-301-549">EN 301 549</h2>
			<Callout tone="note" title="Obsoleto">
				<p>
					EN 301 549 pasa a su propio pack, <a href={pack}><code>@surea11y/pack-en301549</code></a>,
					y sale de core en la 2.0.0, con sus perfiles, su clave de <code>mappings</code> y{" "}
					<code>@surea11y/core/en301549</code>. Todo funciona como antes, con un{" "}
					<code>console.warn</code> por proceso.
				</p>
				<p>
					Para cambiar, se pasa el pack en <code>engineOptions.packs</code>: el análisis toma del
					pack los mismos nombres, y <code>@surea11y/pack-en301549/public</code> tiene las
					exportaciones de la tabla. Ver{" "}
					<a href={`${core}/docs/API_STABILITY.md#deprecating-a-standard-a-profile-or-an-entry-point`}>cómo core declara obsoleto un estándar</a>.
				</p>
			</Callout>
			<p>
				El capítulo 9 de EN 301 549 reformula los criterios de éxito de nivel A y AA de WCAG como
				cláusulas numeradas <code>9.</code> más el número del propio criterio: WCAG 1.4.3 es la
				cláusula 9.1.4.3.
			</p>
			<p>
				Cuando un análisis las pide, cada resultado atómico y compuesto lleva la cláusula de cada uno
				de sus criterios, tras sus entradas de WCAG en <code>meta.normativeMappings</code>. Lleva una
				por cada versión del estándar que incluye ese criterio.
			</p>
			<p>Un análisis pide las cláusulas de una de estas formas:</p>
			<ul>
				<li><code>engineOptions.mappings: ['en301549']</code>, para ambas versiones;</li>
				<li><code>['en301549:V3.2.1']</code>, para una;</li>
				<li>apuntando a un perfil de EN 301 549, que añade la versión que nombra.</li>
			</ul>
			<p>
				Por defecto, los resultados solo nombran WCAG. Consulta{" "}
				<a href="/configuration/engine-options/#other-standards-mappings">Otros estándares</a>.
			</p>
			<DataTable
				label="Versiones de EN 301 549"
				rowKey="version"
				columns={[
					{ key: "version", label: "Versión", width: "20%" },
					{ key: "builtOn", label: "Basada en", wrap: true },
					{ key: "differs", label: "Se diferencia de la otra en", wrap: true },
				]}
				rows={[
					{ version: "V3.2.1 (2021-03)", builtOn: "WCAG 2.1 A y AA, 50 criterios", differs: "Incluye 9.4.1.1 Procesamiento" },
					{ version: "V4.1.1 (2026-09)", builtOn: "WCAG 2.2 A y AA, 55 criterios", differs: "Añade 2.4.11, 2.5.7, 2.5.8, 3.2.6, 3.3.7, 3.3.8; 9.4.1.1 queda sin efecto" },
				]}
			/>
			<p>
				Cada entrada de cláusula nombra también el criterio que reformula, como{" "}
				<code>{'wcagSc: ["1.4.3"]'}</code>. Así, una vista agrupada por criterio la sitúa bajo el
				correcto, incluso en una regla asociada a varios. Esas vistas son las suites de{" "}
				<a href="/results-reports/junit-report/">JUnit</a> y el resultado agregado del{" "}
				<a href="/results-reports/html-report/">informe HTML</a>. Los criterios AAA no tienen
				cláusula en ninguna versión.
			</p>
			<p>
				Los catálogos nombran las cláusulas con las mismas opciones, así que las cláusulas de un
				criterio se pueden leer sin ejecutar un análisis:
			</p>
			<ul>
				<li>
					<code>{"getChecksCatalog({ mappings: ['en301549'] })"}</code>, en el{" "}
					<code>normativeMappings</code> de cada entrada;
				</li>
				<li>
					las entradas compuestas que devuelve{" "}
					<code>{"getRulesCatalog({ mappings: ['en301549'] })"}</code>, como{" "}
					<code>meta.standardMappings</code>.
				</li>
			</ul>
			<p>
				La tabla es pública como <code>@surea11y/core/en301549</code>, para herramientas que
				necesitan la vista inversa, como qué criterios exige una versión que un análisis no cubrió:
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"const { EN301549_CLAUSES, en301549ClausesForSc } = require('@surea11y/core/en301549');",
					"",
					"Object.keys(EN301549_CLAUSES['V3.2.1']);  // the 50 WCAG 2.1 A and AA criteria V3.2.1 restates",
					"en301549ClausesForSc('2.5.8');            // [{ version: 'V4.1.1', clause: '9.2.5.8', title: 'Target size (minimum)' }]",
				]}
			/>
			<p>
				<strong>Es una correspondencia entre dos documentos publicados, no una declaración de
				conformidad</strong>: una cláusula en un resultado dice qué requisito de EN 301 549 es ese
				criterio de WCAG, nada más. Qué versión exige una ley concreta queda fuera del motor.
			</p>

			<h3 id="other-standards">Otros estándares</h3>
			<p>
				EN 301 549 es una entrada de un registro de estándares que leen el ejecutor, el catálogo de
				reglas y los generadores de informes.
			</p>
			<p>
				Un estándar con veredictos propios llega como un <a href="/configuration/packs/">pack</a>.
				Es un estándar cuyas propias reglas comprueban sus requisitos (un estándar nacional como
				RGAA, por ejemplo), o la lista de comprobación de una organización. Un pack es un paquete
				independiente fuera de core. Un análisis lo recibe en <code>engineOptions.packs</code>, y su
				entrada se une al registro para ese análisis, con sus propios perfiles, reglas y resultados
				agregados.
			</p>
			<p>
				Una regla personalizada puede nombrar cualquier estándar en su propio{" "}
				<code>normativeMappings</code>. Pero solo los estándares registrados (los de core y los de los
				packs del análisis) reciben un perfil, un interruptor de <code>mappings</code>, reglas
				opcionales, resultados agregados o un lugar en SARIF, JUnit y el informe HTML.
			</p>
			<p>
				Cómo se integra un estándar en el propio core está en{" "}
				<a href={`${core}/docs/WCAG_CONFORMANCE.md#adding-another-standard`}>
					<code>WCAG_CONFORMANCE.md</code>
				</a>
				, la guía para contribuidores (en GitHub, en inglés).
			</p>

			<h2 id="what-this-engine-cannot-tell-you">Lo que este motor no puede decirte</h2>
			<p>
				<strong>Ninguna herramienta automatizada, esta incluida, puede certificar la conformidad
				WCAG completa.</strong> Esa no es una limitación específica de surea11y; es inherente a WCAG
				en sí. Una fracción importante de los Criterios de Éxito requiere una de estas cosas:
			</p>
			<ul>
				<li>
					criterio humano: ¿es este texto alternativo <em>exacto</em>, y no solo{" "}
					<em>presente</em>?; ¿es este mensaje de error <em>comprensible</em>?;
				</li>
				<li>
					pruebas dinámicas que la arquitectura de análisis estático del DOM de este motor no puede
					realizar en absoluto: detección de trampas de teclado, disposición y reflujo real con zoom.
				</li>
			</ul>
			<p>
				Consulta <a href="/help/known-limitations/">Limitaciones conocidas</a> para la lista completa
				y explícita de qué queda fuera de alcance y por qué.
			</p>

			<h3 id="what-surea11y-can-give-you">Lo que surea11y puede darte</h3>
			<p>Lo que surea11y <em>sí</em> puede darte, con honestidad:</p>
			<dl>
				<dt>Fallos solo ante violaciones reales</dt>
				<dd>
					Las reglas integradas de core están escritas para devolver <code>fail</code> solo ante una
					violación normativa y determinista del estándar y la versión que elegiste como objetivo, y
					para informar <code>cantTell</code> cuando no pueden estar seguras. Por defecto ese
					estándar es WCAG.
				</dd>
				<dd>
					Es un objetivo de diseño, no una garantía. Las{" "}
					<a href="/help/known-limitations/">limitaciones conocidas</a> enumeran casos límite en los
					que una regla aún puede equivocarse. Las ocurrencias de cada hallazgo muestran sobre qué se
					decidió, y el <a href="/rules/">catálogo de reglas</a> indica la confianza de cada regla. La
					precisión de una regla personalizada, una regla de un pack o una sustitución depende de
					cómo se haya escrito.
				</dd>
				<dt>Fallos de WCAG solo donde WCAG falla</dt>
				<dd>
					Donde solo se incumple WAI-ARIA o el modelo de contenido de HTML y el nombre, el rol y el
					valor de la página sobreviven, las reglas de estructura ARIA y HTML preguntan en su lugar (
					<code>cantTell</code>, incertidumbre <code>spec-only</code>; core 1.15.0 y posteriores).
					Así, un fallo de WCAG nunca representa una infracción de la especificación que WCAG no
					cuenta.
				</dd>
				<dd>
					Para juzgar esos hallazgos según el propio WAI-ARIA, ejecuta el perfil del{" "}
					<a href="/configuration/packs/#wai-aria-pack">pack de WAI-ARIA</a> junto al de WCAG.
				</dd>
				<dt>Ninguna incertidumbre silenciada</dt>
				<dd>
					Cada <code>cantTell</code> es una señal explícita para revisión humana, no una
					incertidumbre silenciada.
				</dd>
				<dt>Ningún cumplimiento silencioso</dt>
				<dd>
					Un compuesto nunca da por cumplido un criterio que sus reglas solo comprueban en parte.
					Cuando todas se cumplen, queda en <code>cantTell</code> (
					<code>composite.rollup.cantTell.partialCheck</code>). Así, un <code>pass</code> nunca
					guarda silencio sobre una parte que ninguna regla comprueba.
				</dd>
				<dt>Un mapa de lo que queda</dt>
				<dd>
					La tabla de cobertura de facetas te dice exactamente qué partes de qué SC no tienen ninguna
					cobertura automatizada, y por tanto qué queda para una persona. Los{" "}
					<a href="/conformance/procedures/">procedimientos de prueba</a> de core dicen cómo
					comprueba cada una una persona, para cada criterio que evalúa una regla.
				</dd>
			</dl>

			<h3 id="which-rules-a-scan-runs">Qué reglas ejecuta un análisis</h3>
			<p>
				Una regla para un requisito que solo impone otro estándar es opcional: por defecto solo se
				ejecuta cuando apuntas a ese estándar. Consulta{" "}
				<a href="/configuration/engine-options/#opt-in-rules">Reglas opcionales</a>.
			</p>
			<p>
				<code>engineOptions.optInRules</code> desbloquea las reglas opcionales sin quitar el perfil
				ni los filtros del análisis:
			</p>
			<ul>
				<li>
					con <code>optInRules: 'all'</code> y sin perfil ni filtro, la ejecución abarca todas las
					reglas y no apunta a ningún estándar concreto;
				</li>
				<li>una lista de etiquetas desbloquea solo esos grupos de reglas opcionales;</li>
				<li><code>engine.optInRules</code> enumera las etiquetas cuyas reglas se ejecutaron;</li>
				<li>
					con un perfil de WCAG, una regla desbloqueada solo se ejecuta cuando sus etiquetas
					coinciden con ese perfil, y la ejecución sigue apuntando a WCAG.
				</li>
			</ul>
			<p>
				Así, entre las reglas de core, un análisis con un objetivo de WCAG solo ejecuta las de los
				criterios del objetivo, más las reglas de buenas prácticas si las añades.
			</p>
			<p>
				Una regla de buenas prácticas no nombra ningún criterio. Aun así informa <code>fail</code> ante un hecho que la propia página muestra, como un nivel de encabezado saltado o un encabezado vacío; ningún compuesto de WCAG lo
				cuenta.
			</p>
			<p>
				Una regla personalizada, una sustitución o una regla de un pack sin etiqueta opcional se
				ejecuta cuando la selección la incluye. Entonces puede informar un <code>fail</code> por una
				comprobación propia que WCAG no exige.
			</p>

			<h3 id="what-a-clean-result-means">Qué significa un resultado limpio</h3>
			<p>
				Que ningún compuesto esté en <code>fail</code> en cada SC de tu nivel objetivo significa:{" "}
				<em>cada comprobación automatizable para ese nivel salió limpia.</em> Es el subconjunto
				automatizable de la conformidad, declarado con precisión. No es un sustituto de la revisión
				manual que la propia WCAG exige.
			</p>
		</>
	);
}
