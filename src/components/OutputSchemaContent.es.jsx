import React from "react";
import { CodeBlock } from "./design-system/core/CodeBlock.jsx";
import { DataTable } from "./design-system/data/DataTable.jsx";

const core = "https://github.com/SureA11y/core/blob/main";

const uncertaintyRows = [
	{ id: "not-computable", code: <code>not-computable</code>, meaning: "La evidencia que la regla necesitaba no se pudo leer en este entorno.", shape: "Una hoja de estilos de origen cruzado, un color de fondo que no resuelve a ningún valor, un src que no se resuelve." },
	{ id: "runtime-dependent", code: <code>runtime-dependent</code>, meaning: "El marcado no puede resolverlo porque un script lo decide en tiempo de ejecución.", shape: "Un aria-controls que nombra un elemento que el widget crea al abrirse." },
	{ id: "spec-only", code: <code>spec-only</code>, meaning: "Una violación real de la especificación, pero el nombre, rol y valor expuestos sobreviven a ella, así que no se establece que ningún criterio de éxito haya fallado.", shape: "Un atributo ARIA cuya ausencia la especificación cubre con un valor predeterminado." },
	{ id: "equivalence-unknown", code: <code>equivalence-unknown</code>, meaning: "Dos cosas pueden o no cumplir el mismo propósito, y ni el marcado ni el contenido lo resuelven.", shape: "Dos frames que comparten un nombre accesible pero incrustan recursos distintos." },
	{ id: "judgement-required", code: <code>judgement-required</code>, meaning: "La pregunta es, por naturaleza, una decisión humana.", shape: "Si un objetivo de tamaño insuficiente es esencial; toda regla type: \"manual\"." },
	{ id: "out-of-scope", code: <code>out-of-scope</code>, meaning: "El hallazgo es real, pero queda fuera del estándar al que apunta esta ejecución.", shape: "Una regla mapeada únicamente a un criterio que la versión de WCAG objetivo eliminó." },
];

const rollupReasonRows = [
	{ id: "anyFail", code: <code>composite.rollup.fail.anyFail</code>, outcome: <code>fail</code>, when: "Un contribuyente falló." },
	{ id: "anyCantTell", code: <code>composite.rollup.cantTell.anyCantTell</code>, outcome: <code>cantTell</code>, when: <>Ninguno falló, y uno es <code>cantTell</code>.</> },
	{ id: "notSelectedChild", code: <code>composite.rollup.cantTell.notSelectedChild</code>, outcome: <code>cantTell</code>, when: <>Ninguno falló ni es <code>cantTell</code>, y algunos no se ejecutaron porque el análisis no los seleccionó: comprobado en parte.</> },
	{ id: "missingChild", code: <code>composite.rollup.cantTell.missingChild</code>, outcome: <code>cantTell</code>, when: <>Ninguno falló ni es <code>cantTell</code>, y algunos no se ejecutaron por otro motivo.</> },
	{ id: "allInapplicable", code: <code>composite.rollup.notApplicable.allInapplicable</code>, outcome: <code>notApplicable</code>, when: <>Todos los contribuyentes son <code>notApplicable</code>, y encuentran todos los casos a los que se aplica el criterio.</> },
	{ id: "partialCoverage", code: <code>composite.rollup.cantTell.partialCoverage</code>, outcome: <code>cantTell</code>, when: <>Todos los contribuyentes son <code>notApplicable</code>, pero el criterio (o un requisito de un estándar marcado como <code>partial</code>) puede aplicarse a contenido que no buscan, así que no se ha demostrado que la página no tenga ninguno.</> },
	{ id: "emptyComposite", code: <code>composite.rollup.cantTell.emptyComposite</code>, outcome: <code>cantTell</code>, when: "El resultado agregado no tiene reglas." },
	{ id: "partialCheck", code: <code>composite.rollup.cantTell.partialCheck</code>, outcome: <code>cantTell</code>, when: <>Ninguno falló ni es <code>cantTell</code>, y no todos son <code>notApplicable</code>, pero las reglas solo comprueban parte de lo que pide el criterio (o un requisito de un estándar marcado como <code>partial</code>): el resto lo comprueba una persona.</> },
	{ id: "otherwise", code: <code>composite.rollup.pass.otherwise</code>, outcome: <code>pass</code>, when: "En cualquier otro caso." },
];

const severityRows = [
	{ id: "critical", severity: <code>critical</code>, impact: "Una persona no puede percibir el contenido ni completar la tarea en absoluto, sin alternativa a su alcance: un control que no se puede manejar con el teclado, contenido oculto a las tecnologías de asistencia, un enlace o botón sin nombre accesible." },
	{ id: "serious", severity: <code>serious</code>, impact: "Una persona no puede usar el contenido o la función como se espera sin un esfuerzo considerable o ayuda externa: un campo de formulario sin etiqueta, texto claramente por debajo de su umbral de contraste, palabras enteras perdidas al aumentar el espaciado del texto." },
	{ id: "moderate", severity: <code>moderate</code>, impact: "El contenido o la función siguen siendo usables, con fricción o una pérdida parcial que el contexto suele compensar: el final de una palabra recortado, un contraste por debajo de su umbral pero que alcanza el umbral más bajo que WCAG fija en otro lugar, un nivel de encabezado saltado." },
	{ id: "minor", severity: <code>minor</code>, impact: "Una molestia o un alejamiento de las buenas prácticas con poco efecto práctico en el acceso: un rol obsoleto pero aún admitido, alternativas textuales redundantes." },
];

const outcomeRows = [
	{ id: "fail", outcome: <code>fail</code>, meaning: "La regla informa de que no se cumple el requisito que comprueba. Consulta su mapeo, confianza y ocurrencias para interpretar el hallazgo.", manual: <>No, con la política predeterminada (se fuerza a <code>cantTell</code>)</> },
	{ id: "pass", outcome: <code>pass</code>, meaning: "El/los objetivo(s) aplicable(s) de la regla existen y ninguno fue señalado.", manual: "Sí" },
	{ id: "cantTell", outcome: <code>cantTell</code>, meaning: "Requiere juicio humano: ya sea genuinamente ambiguo o el hallazgo de carácter consultivo de una regla manual.", manual: "Sí" },
	{ id: "notApplicable", outcome: <code>notApplicable</code>, meaning: "La regla no encontró elementos a los que aplicarse en esta página/ámbito.", manual: "Sí" },
];

export function OutputSchemaContent() {
	return (
		<>
			<p>
				Esta es la estructura exacta del objeto que devuelven <code>runDomRulesInPage(...)</code> /{" "}
				<code>runa11yCoreInPage(...)</code>. Consulta{" "}
				<a href={`${core}/docs/INTEGRATION.md`}><code>INTEGRATION.md</code></a> para saber cuál
				llamar. Todos los ejemplos de esta página son salida real del motor actual (
				<code>schemaVersion: "1.0.0"</code>), no están escritos a mano.
			</p>
			<p>
				<code>runa11yCoreAcrossFrames</code> devuelve una estructura distinta y recursiva que
				envuelve esta. Ver <a href="#cross-frame-result">Resultado entre frames</a> más abajo.
			</p>

			<h2 id="top-level-result">Resultado de nivel superior</h2>
			<CodeBlock
				lines={[
					"{",
					"  engine: {",
					"    tag: string,",
					"    version: string,       // the @surea11y/core release that produced the result",
					"    schemaVersion: string,",
					"    locale: { requested: string, resolved: string, reason: string },",
					'    wcagVersion: "2.0" | "2.1" | "2.2",',
					'    wcagLevel?: "A" | "AA" | "AAA",',
'    profile?: string,      // "wcag20-a" … "wcag22-aaa" (wcag<version>-<level>), the deprecated "en301549-v4.1.1", "en301549-v3.2.1" and "section508", or a pack\'s own',
					"    profiles?: string[],   // a scan of several profiles only: the profiles that ran",
					"    profilesNotRun?: { profile: string, reason: string }[],  // a scan of several profiles only",
					'    mappings?: string[],   // e.g. ["en301549"] or ["en301549:V3.2.1"]',
					"    profileExcludes?: { rules: string[], criteria: string[], requirements?: string[] },",
					"    law?: { id: string, name: string, jurisdiction: string, lang: string },",
					"    optInRules?: string[],",
					'    outputDetail?: "findings",',
					"    packs?: string[],      // name@version",
					'    incomplete?: { reason: "timeBudget", timeBudgetMs: number, rulesNotRun: number, profilesNotRun?: number, styleSheetsNotRead?: string[] },',
					"    occurrenceCap?: { maxOccurrencesPerRule: number, occurrencesOmitted: number, rulesCapped: number },",
					"    environment: {",
					"      layout: boolean,",
					"      viewport?: { width: number, height: number },  // CSS px",
					"      devicePixelRatio?: number,",
					'      colorScheme?: "light" | "dark",',
					'      forcedColors?: "active" | "none",',
					"      forcedColorsCss?: true,          // under forced colors, when the page's own CSS reacts to them",
					'      fonts?: "loaded" | "loading",',
					'      images?: "loaded" | "loading",',
					"      animationsSettled?: number,",
					"      contentVisibilitySkipped?: number, // elements whose content-visibility: auto content was skipped",
					'      internalsHook?: "early" | "late",  // only where the page runs the internals hook',
					'      listenerHook?: "early" | "late",   // only where the page runs the listener hook',
					'      liveRegionHook?: "early" | "late"  // only where the page runs the live-region hook',
					"    }",
					"  },",
					"  url: string | null,",
					"  title: string | null,",
					"  timestamp: string | null,",
					"  perfStats: object | null,",
					"  contextSelector: string | string[] | null,",
					"  contextMatch: { elementCount: number, unmatchedSelectors: string[] } | null,",
					"  checksResults: CheckResult[],",
					"  rulesResults: CompositeResult[],",
					"  standards?: Array<{ key: string, standard: string, titleLang?: string, note?: string }>,",
					"  overriddenBuiltinIds: string[],",
					"  skippedCustomRules: Array<{ id: string | null, reason: string, excluded?: true }>,",
					"  skippedPacks?: Array<{ name: string | null, reason: string }>,",
					'  notRun?: Array<{ ruleId: string, reason: "timeBudget", profile?: string }>,',
					"  profiles?: { [profile: string]: { wcagVersion, wcagLevel?, standards, rulesResults } }  // a scan of several profiles only",
					"}",
				]}
			/>

			<h3 id="engine-fields">Campos del motor</h3>
			<dl>
				<dt><code>engine.tag</code></dt>
				<dd>
					La etiqueta de identidad propia del motor, actualmente <code>"a11ycore"</code>. Cada
					regla, integrada o personalizada, la lleva en <code>meta.tags</code>. Los{" "}
					<code>ruleId</code> de las reglas en sí son simples, sin prefijo.
				</dd>

				<dt><code>engine.version</code></dt>
				<dd>
					La versión de <code>@surea11y/core</code> que produjo el resultado, como{" "}
					<code>"1.11.1"</code>. Cítala en un informe de error, y úsala para distinguir resultados
					de dos versiones.
				</dd>
				<dd>
					Un resultado puede cambiar entre versiones sin que cambie su estructura, así que esto no
					es <code>schemaVersion</code>. Los generadores de{" "}
					<a href="/results-reports/sarif-report/">SARIF</a> y{" "}
					<a href="/results-reports/earl-report/">EARL</a> lo usan como versión de la herramienta
					cuando no indicas ninguna.
				</dd>

				<dt><code>engine.schemaVersion</code></dt>
				<dd>
					La versión del esquema de resultados (<code>"1.0.0"</code>). Cambia si la estructura de
					este documento cambia alguna vez de manera incompatible: ánclate a ella si analizas la
					salida de forma programática. Consulta{" "}
					<a href={`${core}/docs/API_STABILITY.md`}><code>API_STABILITY.md</code></a> para ver la
					lista completa de campos estables/inestables y la política de incremento de versión.
				</dd>

				<dt><code>engine.locale</code></dt>
				<dd>
					Qué diccionario usó realmente la ejecución. <code>requested</code> es tu{" "}
					<code>engineOptions.locale</code> después de recortar espacios (<code>"en"</code> si no
					pasaste nada o pasaste algo que no es una cadena). <code>resolved</code> es el idioma cuyo
					diccionario se usó. <code>reason</code> explica el porqué de ese emparejamiento.
				</dd>
				<dd>
					El mecanismo de reserva de idioma es gradual y se aplica cadena por cadena, así que{" "}
					<strong>pedir un idioma que la compilación no incluye produce texto en inglés en lugar de
					un error</strong>. Este campo es cómo te enteras de eso sin leer las cadenas. Se informa
					una vez por resultado: una ejecución usa un solo diccionario en todo momento.
				</dd>

				<dt><code>engine.locale.reason</code></dt>
				<dd>
					Por qué la ejecución obtuvo ese diccionario. Trata este conjunto como abierto; versiones
					posteriores pueden añadir más.
				</dd>
				<dd>
					<code>"ok"</code>: obtuviste el diccionario que pediste, y contiene todas las claves.
				</dd>
				<dd>
					<code>"primary-subtag"</code>: tu código tenía un subtag sin diccionario propio, así que
					se usó su idioma base. <code>"de-DE"</code> se resuelve a <code>"de"</code>.
				</dd>
				<dd>
					<code>"dictionary-not-loaded"</code>: el proyecto incluye ese idioma, pero esta
					compilación no lo lleva y no se suministró ninguno (el paquete independiente para
					navegador, sin su archivo lateral de idioma).
				</dd>
				<dd>
					<code>"unknown-locale"</code>: el proyecto no tiene ninguna traducción de ese tipo.
				</dd>
				<dd>
					<code>"partial-dictionary"</code>: se usó el diccionario, pero le faltan claves que el
					inglés sí tiene, así que esas cadenas recurrieron al inglés.
				</dd>

				<dt><code>engine.wcagVersion</code></dt>
				<dd>
					Contra qué versión de WCAG comprobó esta ejecución: tu{" "}
					<code>engineOptions.wcagVersion</code>, el <code>wcagVersion</code> del perfil del pack que
					aplicó la ejecución, lo que implicaban tus etiquetas de origen de versión o, si no, el
					valor predeterminado <code>"2.2"</code>. Se informa una vez por resultado: una ejecución
					tiene un solo objetivo en todo momento.
				</dd>
				<dd>
					Para el SC 4.1.1 <span lang="en">Parsing</span> explica por qué{" "}
					<strong>una regla mapeada únicamente a él no puede dar <code>fail</code></strong>: 2.2 lo
					eliminó, y las erratas de 2023 de 2.0 y 2.1 lo consideran siempre satisfecho. Ver{" "}
					<code>wcagVersionScope</code> en{" "}
					<a href="#check-result">Un resultado de comprobación</a>.
				</dd>

				<dt><code>engine.wcagLevel</code></dt>
				<dd>
					El nivel de WCAG que filtró los criterios informados: <code>"A"</code>, <code>"AA"</code>{" "}
					o <code>"AAA"</code>. Es <code>engineOptions.wcagLevel</code> cuando se indicó y es
					válido. Si no, es el nivel que da la selección: <code>runOnly.wcag.level</code>, o el nivel
					más alto que nombran sus etiquetas de versión y nivel, incluidas las de un perfil.
				</dd>
				<dd>
					Los resultados agregados de WCAG por encima de él no están en <code>rulesResults</code>,
					aunque sus reglas se ejecutaron y están en <code>checksResults</code>. Un resultado
					agregado que la selección nombró por id se informa diga lo que diga{" "}
					<code>engineOptions.wcagLevel</code>. Los generadores de informes filtran por él los
					criterios que nombran.
				</dd>
				<dd>
					Ausente cuando el análisis no tenía nivel, como en un análisis completo o uno que solo
					nombra reglas, que informa todos los niveles. Ver{" "}
					<a href="/configuration/engine-options/#giving-the-level-of-a-scan-that-names-checks-wcaglevel">
						Indicar el nivel de un análisis que nombra comprobaciones
					</a>
					.
				</dd>

				<dt><code>engine.profile</code></dt>
				<dd>
					El perfil que seleccionó las reglas de esta ejecución (<code>engineOptions.profile</code>
					), en minúsculas. En un análisis de varios perfiles, el primero que se ejecutó.
				</dd>
				<dd>
					Ausente cuando no se pidió ninguno. También ausente cuando se pidió uno pero no se aplicó:
					un nombre desconocido, o un include en <code>runOnly</code> o <code>engineOptions</code>{" "}
					eligió las reglas en su lugar. Su presencia es cómo confirmas que una ejecución apuntó de
					verdad a ese perfil. Ver{" "}
					<a href="/configuration/engine-options/#conformance-profiles">Perfiles de conformidad</a>.
				</dd>

				<dt><code>engine.profiles</code></dt>
				<dd>
					Solo en un análisis de varios perfiles (<code>engineOptions.profile</code> como lista): los
					perfiles que se ejecutaron, en el orden pedido. <code>engine.profile</code> es entonces el
					primero de ellos. Ver <a href="#several-profiles">Varios perfiles</a>.
				</dd>

				<dt><code>engine.profilesNotRun</code></dt>
				<dd>
					Solo en un análisis de varios perfiles, y solo cuando uno de ellos no se ejecutó:{" "}
					<code>{"[{ profile, reason }]"}</code>. El conjunto de motivos está abierto:
				</dd>
				<dd>
					<code>unknown-profile</code>: no existe ese perfil.
				</dd>
				<dd>
					<code>pack-skipped</code>: su pack se omitió; ver <code>skippedPacks</code>.
				</dd>
				<dd>
					<code>timeBudget</code>: el presupuesto de tiempo del análisis se agotó antes de que
					empezara; ver <a href="#incomplete-scan">Un análisis incompleto</a>.
				</dd>
				<dd>
					<code>overridden-by-selection</code>: un include en <code>runOnly</code>, o ids o
					etiquetas de reglas en <code>engineOptions</code>, eligen las reglas en su lugar, como lo
					harían para un perfil. Lo hacen para el análisis de cada perfil.
				</dd>

				<dt><code>engine.profileExcludes</code></dt>
				<dd>
					Presente solo cuando el perfil aplicado deja reglas fuera:{" "}
					<code>{"{ rules, criteria, requirements }"}</code>. <code>rules</code> son las reglas que
					nombra, y <code>criteria</code> los criterios de WCAG que deja fuera.{" "}
					<code>requirements</code> son los requisitos de su estándar que no exige la ley a la que
					sirve, presentes solo cuando los hay (ver{" "}
					<a href="/configuration/packs/#laws">La ley para la que se usa un perfil</a>).
				</dd>
				<dd>
					Las reglas que nombra, las reglas cuyos criterios deja fuera todos, los resultados
					agregados de WCAG de esos criterios y los de esos requisitos no se ejecutaron. Una regla
					que también comprueba un criterio que el perfil conserva sí se ejecutó, y cuenta para ese
					criterio.
				</dd>
				<dd>
					Esto reduce el análisis sin cambiar lo que exige WCAG. Ningún perfil incluido deja nada
					fuera.
				</dd>

				<dt><code>engine.law</code></dt>
				<dd>
					Presente solo cuando el perfil aplicado nombra una ley, aquella bajo la que se evalúa el
					estándar de un pack: <code>{"{ id, name, jurisdiction, lang }"}</code>, siendo{" "}
					<code>lang</code> el idioma en que está <code>name</code>. Core indica la ley; nunca decide
					a quién se aplica. Estable desde core 1.18.0.
				</dd>
				<dd>
					En un análisis de varios perfiles, presente solo cuando todos sirven a la misma ley. La de
					cada perfil está en <code>profiles[name].law</code>. Ver{" "}
					<a href="/configuration/packs/#laws">La ley para la que se usa un perfil</a>.
				</dd>

				<dt><code>engine.optInRules</code></dt>
				<dd>
					Presente solo cuando <code>engineOptions.optInRules</code> ejecutó al menos una regla
					opcional que el resto de la selección no habría ejecutado. Enumera sus etiquetas. Su
					presencia significa que el resultado incluye reglas de requisitos más allá del estándar
					objetivo, así que un fallo puede no ser un fallo de WCAG. Ver{" "}
					<a href="/configuration/engine-options/#running-every-rule-optinrules">Ejecutar todas las reglas</a>.
				</dd>

				<dt><code>engine.mappings</code></dt>
				<dd>
					Presente solo cuando la ejecución nombra un estándar además de WCAG en{" "}
					<code>meta.normativeMappings</code>, mediante <code>engineOptions.mappings</code> o el
					perfil de un estándar. Los enumera de forma canónica: <code>"en301549"</code> para todas
					las versiones, <code>"en301549:V3.2.1"</code> para una. Su ausencia significa que todos
					los resultados nombran solo WCAG. Ver{" "}
					<a href="/configuration/engine-options/#other-standards-mappings">Otros estándares</a>.
				</dd>

				<dt><code>engine.packs</code></dt>
				<dd>
					Presente solo cuando el análisis se ejecutó con <code>engineOptions.packs</code>: cada pack
					que se ejecutó, como <code>name@version</code>, ordenados por nombre. Ver{" "}
					<a href="/configuration/packs/">Packs</a>.
				</dd>

				<dt><code>engine.outputDetail</code></dt>
				<dd>
					Presente solo cuando <code>engineOptions.output.detail</code> es <code>'findings'</code>,
					como <code>"findings"</code>. Cada resultado de comprobación <code>pass</code> o{" "}
					<code>notApplicable</code> que no enumera ocurrencias es entonces compacto:{" "}
					<code>{"{ ruleId, outcome, type }"}</code>, más su <code>margin</code> o su{" "}
					<code>error</code> cuando lo tiene. El resultado de una página vacía pasa de unos 263 KB a
					90 KB.
				</dd>
				<dd>
					El título, la descripción y <code>meta</code> se omiten: son los del catálogo, iguales en
					todas las páginas. Los resultados <code>fail</code> y <code>cantTell</code>, los
					resultados agregados y <code>engine</code> siguen completos, así que ningún veredicto
					cambia.
				</dd>
				<dd>
					Los generadores de informes (SARIF, JUnit, el informe HTML, EARL, las funciones de
					baseline) leen un resultado compacto como el completo, rellenándolo a partir del catálogo
					de core. Un resultado que el catálogo no podría rellenar se queda completo: todos los
					resultados de comprobación de un análisis con <code>packs</code>, el de una regla
					personalizada, y uno cuyo título o descripción cambiaron los <code>messages</code> del
					análisis.
				</dd>

				<dt><code>engine.incomplete</code></dt>
				<dd>
					Presente solo cuando <code>engineOptions.timeBudgetMs</code> se agotó antes de que el
					análisis ejecutara todas las reglas que seleccionó, o leyera todas las hojas de estilo que
					descarga: <code>{"{ reason, timeBudgetMs, rulesNotRun }"}</code>. <code>reason</code> es{" "}
					<code>"timeBudget"</code>, <code>timeBudgetMs</code> el presupuesto indicado y{" "}
					<code>rulesNotRun</code> cuántas entradas tiene <code>notRun</code>. Ver{" "}
					<a href="#incomplete-scan">Un análisis incompleto</a>.
				</dd>
				<dd>
					En un análisis de varios perfiles, <code>profilesNotRun</code> cuenta los perfiles que no
					empezaron. Desde <code>runa11yCoreInPageAsync</code>, del bundle para navegador,{" "}
					<code>styleSheetsNotRead</code> enumera las hojas de estilo que aún no había descargado
					cuando se agotó la mitad del presupuesto que puede llevar la descarga.{" "}
					<code>rulesNotRun</code> es entonces <code>0</code> si se ejecutaron todas las reglas.
				</dd>
				<dd>
					Un resultado así nunca es limpio: las reglas de <code>notRun</code> no comprobaron nada, y
					los resultados agregados que las agrupan son <code>cantTell</code>.
				</dd>

				<dt><code>engine.occurrenceCap</code></dt>
				<dd>
					Presente solo cuando <code>engineOptions.output.maxOccurrencesPerRule</code> dejó
					ocurrencias fuera del resultado:{" "}
					<code>{"{ maxOccurrencesPerRule, occurrencesOmitted, rulesCapped }"}</code>, el límite,
					cuántas ocurrencias dejó fuera en total y de cuántas reglas. Cada uno de esos resultados de
					comprobación indica las suyas (<code>occurrencesOmitted</code>). No cambia ningún
					resultado, resultado agregado ni recuento; ver{" "}
					<a href="#occurrence-cap">Un resultado limitado</a>.
				</dd>

				<dt><code>engine.environment</code></dt>
				<dd>
					Las condiciones en que se renderizó la página, leídas al empezar el análisis, antes de que
					se ejecute ninguna regla. Las reglas que miden el diseño, como{" "}
					<a href="/rules/text-spacing-content-loss/">
						<code>text-spacing-content-loss</code>
					</a>
					, pueden dar otro resultado para el mismo marcado con otro ancho de viewport o mientras se
					cargan las fuentes web. Esto es lo que necesitas para reproducir una ejecución. Ver{" "}
					<a href="#rendering-conditions">Condiciones de renderizado</a>.
				</dd>
			</dl>

			<h3 id="rendering-conditions">Condiciones de renderizado</h3>
			<p>
				Los campos de <code>engine.environment</code>. Un campo que la página no puede informar se
				omite. Leerlos no añade no determinismo: igual que el DOM, son entrada. Cada frame de un{" "}
				<a href="#cross-frame-result">resultado entre frames</a> lleva el suyo.
			</p>
			<p>
				Para obtener resultados que puedas comparar entre ejecuciones, espera a{" "}
				<code>document.fonts.ready</code> y al evento <code>load</code> de la página antes de
				analizar.
			</p>
			<dl>
				<dt><code>layout</code></dt>
				<dd>
					Si la página tenía diseño: <code>false</code> en jsdom y otros emuladores de DOM. El
					viewport y los demás campos de renderizado se omiten entonces, ya que no describen nada que
					se haya medido. Solo <code>internalsHook</code>, <code>listenerHook</code> y{" "}
					<code>liveRegionHook</code> pueden acompañarlo, donde la página los ejecuta.
				</dd>

				<dt><code>viewport</code></dt>
				<dd>
					<code>innerWidth</code> e <code>innerHeight</code>, en píxeles CSS.
				</dd>

				<dt><code>devicePixelRatio</code></dt>
				<dd>El de la página. El zoom del navegador también se refleja aquí.</dd>

				<dt><code>colorScheme</code></dt>
				<dd>
					Lo que coincide con <code>prefers-color-scheme</code>.
				</dd>

				<dt><code>forcedColors</code></dt>
				<dd>
					Si coincide <code>forced-colors: active</code>: <code>"active"</code> con el alto
					contraste de Windows o los colores forzados emulados de Chromium, <code>"none"</code> en
					caso contrario. Las reglas miden los colores propios de la página en ambos casos; ver{" "}
					<a href={`${core}/docs/LAYOUT_MEASUREMENT.md#forced-colors`}><span lang="en">Forced colors</span></a>.
				</dd>

				<dt><code>forcedColorsCss</code></dt>
				<dd>
					<code>true</code> con colores forzados cuando el propio CSS de la página reacciona a ellos
					de una forma que el análisis no puede evitar: una media query <code>forced-colors</code>,
					que sigue coincidiendo, o un color del sistema como <code>GrayText</code>, que sigue
					tomando el de la paleta forzada. Los resultados de contraste pueden diferir entonces de los
					de un análisis sin colores forzados.
				</dd>

				<dt><code>fonts</code></dt>
				<dd>
					<code>"loading"</code> mientras alguna de las fuentes de la página aún se está cargando,{" "}
					<code>"loaded"</code> en caso contrario.
				</dd>

				<dt><code>images</code></dt>
				<dd>
					<code>"loading"</code> mientras alguna imagen aún se está cargando, <code>"loaded"</code>{" "}
					en caso contrario. Una imagen que llega más tarde puede mover lo que midieron las reglas de
					diseño. Una imagen con <code>loading="lazy"</code> se omite, ya que espera a que el lector
					desplace la página.
				</dd>

				<dt><code>animationsSettled</code></dt>
				<dd>
					Cuántas animaciones y transiciones en curso detuvo el análisis. Una finita (un fundido de
					entrada) se lee en su final, y una que se repite indefinidamente (una marquesina, un
					indicador de carga) en su inicio.
				</dd>
				<dd>
					Cada una se devuelve exactamente a donde estaba después, así que una página analizada
					durante un fundido de entrada obtiene el mismo resultado que una analizada después. El
					navegador nunca pinta el estado detenido, ya que el análisis es una única tarea síncrona.
				</dd>

				<dt><code>contentVisibilitySkipped</code></dt>
				<dd>
					Cuántos elementos con <code>content-visibility: auto</code> tenían su contenido omitido
					por el navegador, como hace fuera de la pantalla. El análisis dispone ese contenido tal
					como queda una vez cerca del viewport, y luego deja que el navegador vuelva a omitirlo. No
					está presente si no hubo ninguno. Ver{" "}
					<a href={`${core}/docs/LAYOUT_MEASUREMENT.md#skipped-content`}><code>LAYOUT_MEASUREMENT.md</code></a>{" "}
					(en GitHub, en inglés).
				</dd>

				<dt><code>internalsHook</code></dt>
				<dd>
					Presente solo donde la página ejecuta el hook opcional de internals (
					<code>internalsHookScript()</code>, ver{" "}
					<a href={`${core}/docs/INTEGRATION.md#reading-private-elementinternals-the-internals-hook`}>
						<code>INTEGRATION.md</code>
					</a>
					) en el documento analizado, con o sin diseño. Sin hook el campo no aparece.
				</dd>
				<dd>
					<code>"early"</code>: se instaló antes de los scripts de la página, y sigue siendo el{" "}
					<code>attachInternals</code> de la página. El análisis leyó los{" "}
					<code>ElementInternals</code> de cada elemento personalizado, así que un elemento sin ellos
					no plantea ninguna duda.
				</dd>
				<dd>
					<code>"late"</code>: se instaló después de ellos, o la página reemplazó{" "}
					<code>attachInternals</code> después. Solo se leyeron los internals adjuntados después.
				</dd>

				<dt><code>listenerHook</code></dt>
				<dd>
					Lo mismo para el hook opcional de listeners (<code>listenerHookScript()</code>, ver{" "}
					<a href={`${core}/docs/INTEGRATION.md#seeing-listeners-added-from-script-the-listener-hook`}>
						<code>INTEGRATION.md</code>
					</a>
					).
				</dd>
				<dd>
					<code>"early"</code>: se instaló antes de los scripts de la página, y sigue siendo el{" "}
					<code>addEventListener</code> de la página. Las reglas de teclado vieron todos los
					listeners que la página añadió desde script, así que que falte uno demuestra que no lo hay.
				</dd>
				<dd>
					<code>"late"</code>: se instaló después de ellos, o la página reemplazó{" "}
					<code>addEventListener</code> después.
				</dd>

				<dt><code>liveRegionHook</code></dt>
				<dd>
					Presente solo donde la página ejecuta el hook opcional de regiones vivas (
					<code>liveRegionHookScript()</code>, ver{" "}
					<a href={`${core}/docs/INTEGRATION.md#seeing-what-live-regions-are-given-the-live-region-hook`}>
						<code>INTEGRATION.md</code>
					</a>
					).
				</dd>
				<dd>
					<code>"early"</code>: se instaló antes de que el documento terminara de cargarse, así que
					vio todos los cambios en las regiones vivas de la página desde entonces.{" "}
					<code>"late"</code> en caso contrario.
				</dd>
			</dl>

			<h3 id="result-fields">Campos del resultado</h3>
			<dl>
				<dt><code>url</code></dt>
				<dd>
					El argumento <code>pageUrl</code> que pasaste. Si pasaste <code>null</code>, lo omitiste
					o pasaste algo que no es una cadena (lo que además registra un <code>console.warn</code>),{" "}
					<code>document.location.href</code>. <code>null</code> si ninguno está disponible.
				</dd>

				<dt><code>title</code></dt>
				<dd>
					<code>document.title</code> en el momento del análisis, o <code>null</code>.
				</dd>

				<dt><code>timestamp</code></dt>
				<dd>
					<strong>No se genera automáticamente.</strong> Solo se establece si pasas{" "}
					<code>engineOptions.timestamp</code> como una fecha y hora ISO 8601 (
					<code>new Date().toISOString()</code>); otro texto se descarta con un aviso. El motor no
					tiene reloj integrado, por diseño, para seguir siendo determinista. Si quieres una marca de
					tiempo del análisis en el resultado, súplela tú mismo.
				</dd>

				<dt><code>perfStats</code></dt>
				<dd>
					<code>null</code> a menos que <code>engineOptions.perfStats: true</code>. Temporizaciones
					y contadores internos. Su estructura no está cubierta por este documento: trátalos como
					solo para depuración.
				</dd>

				<dt><code>contextSelector</code></dt>
				<dd>
					El argumento <code>contextSelector</code> recortado que pasaste: una cadena, un array de
					cadenas (análisis multi-región, ver{" "}
					<a href="/configuration/engine-options/">Opciones del motor</a>), o <code>null</code> si
					no hay ninguno o está vacío.
				</dd>

				<dt><code>contextMatch</code></dt>
				<dd>
					Cómo se resolvió el <code>contextSelector</code>, o <code>null</code> si no se indicó
					ninguno. <code>elementCount</code> es cuántos elementos distintos coincidieron: las raíces
					del análisis. <code>unmatchedSelectors</code> enumera cada selector, tal como lo pasaste,
					que no coincidió con ningún elemento. Una cadena separada por comas es aquí un solo
					selector, igual que es una sola llamada a <code>querySelectorAll</code>.
				</dd>
				<dd>
					<strong>Un <code>elementCount</code> de 0 significa que no se analizó nada</strong>: la
					página no tiene ese ámbito, todas las entradas de <code>checksResults</code> y{" "}
					<code>rulesResults</code> son <code>notApplicable</code>, y el resultado no dice nada
					sobre la página. Infórmalo como un ámbito que no se encontró, no como un análisis sin
					hallazgos.
				</dd>
				<dd>
					Un selector que el navegador no puede interpretar nunca llega a un resultado: el análisis
					lanza una excepción con <code>code: 'INVALID_CONTEXT_SELECTOR'</code> (ver{" "}
					<a href="/configuration/engine-options/">Opciones del motor</a>).
				</dd>

				<dt><code>checksResults</code></dt>
				<dd>
					Una entrada por cada <strong>regla atómica</strong> que se ejecutó: toda regla no filtrada
					por <code>runOnly</code> (ver <a href="/configuration/engine-options/">Opciones del motor</a>
					).{" "}
					<strong>Cada regla cargada produce una entrada, incluso las que dan como outcome{" "}
					<code>notApplicable</code></strong>: esto no es una lista de «solo violaciones».
				</dd>

				<dt><code>rulesResults</code></dt>
				<dd>
					Una entrada por cada <strong>regla compuesta (resultado agregado)</strong> que se
					ejecutó; ver <a href="#composite-result">Un resultado compuesto</a> y{" "}
					<a href="/conformance/wcag-mapping/">Mapeo de conformidad con WCAG</a>. Normalmente una por
					criterio de éxito de WCAG. Una ejecución con el perfil de un estándar que tiene resultados
					agregados propios también los recibe (con <code>meta.standard</code>).
				</dd>
				<dd>
					Contiene los resultados agregados que selecciona la selección. También contiene los de los
					criterios que comprueba una regla que la selección nombró por sí sola (por id, por
					ejemplo), que pueden estar <a href="#partly-checked">comprobados en parte</a>; ver{" "}
					<a href="/configuration/engine-options/#which-criteria-a-scan-reports">Qué criterios informa un análisis</a>.
					Un array vacío cuando ninguna de las dos da alguno.
				</dd>

				<dt><code>standards</code></dt>
				<dd>
					Presente solo cuando el resultado nombra un estándar además de WCAG, en una entrada de{" "}
					<code>meta.normativeMappings</code> o en el <code>meta.standard</code> de un resultado
					agregado. Un <code>{"{ key, standard, titleLang?, note? }"}</code> por cada estándar
					registrado que nombra, incluidos los de un pack, en el orden del registro.
				</dd>
				<dd>
					<code>key</code> es la clave del estándar (<code>"en301549"</code>). <code>standard</code>{" "}
					es el nombre que llevan sus entradas (<code>"EN 301 549"</code>). <code>titleLang</code> es
					el idioma en que están escritos los títulos de sus propios resultados agregados, cuando no
					es el del análisis. <code>note</code> es el texto que aparece encima de sus propios
					resultados agregados en el informe HTML, en el idioma del análisis.
				</dd>
				<dd>
					Los generadores de informes lo leen en lugar del registro, así que un resultado guardado
					se muestra igual dondequiera que se genere, conozca o no esa instalación el estándar. Un
					estándar que solo nombra una regla personalizada no se incluye.
				</dd>

				<dt><code>skippedPacks</code></dt>
				<dd>
					Presente solo cuando un pack de <code>engineOptions.packs</code> no se ejecutó: cada uno{" "}
					<code>{"{ name, reason }"}</code>, con <code>name</code> igual a <code>null</code> cuando
					el pack no tenía. Cada uno se registra también con <code>console.warn</code>.
				</dd>
				<dd>
					En una página (<code>runa11yCoreInPage</code>), <code>name</code> es el{" "}
					<code>name@version</code> indicado, y el motivo dice por qué la página no lo ejecutó:
					ninguna llamada a <code>packScript</code> registró exactamente el conjunto nombrado, o el
					script se preparó con otra versión de core.
				</dd>

				<dt><code>notRun</code></dt>
				<dd>
					Presente solo cuando el presupuesto de tiempo del análisis (
					<code>engineOptions.timeBudgetMs</code>) se agotó antes de que empezaran todas las reglas
					que seleccionó. Cada regla que no empezó figura como{" "}
					<code>{'{ ruleId, reason: "timeBudget" }'}</code>, con <code>profile</code> en un análisis
					de varios perfiles. Esa regla no tiene entrada en <code>checksResults</code>. Entonces se
					establece <code>engine.incomplete</code>.
				</dd>
				<dd>
					Un perfil que el presupuesto dejó sin empezar (<code>engine.profilesNotRun</code>, motivo{" "}
					<code>timeBudget</code>) tiene enumeradas todas las reglas que selecciona, con su{" "}
					<code>profile</code>. Una de ellas que ejecutó otro perfil conserva la entrada de ese
					perfil en <code>checksResults</code>.
				</dd>

				<dt><code>overriddenBuiltinIds</code></dt>
				<dd>
					Ids de regla en los que una entrada de <code>engineOptions.customRules</code> compartió su{" "}
					<code>id</code> con una regla integrada, de modo que la implementación personalizada
					reemplazó a la integrada para este análisis (ver{" "}
					<a href="/configuration/engine-options/">Opciones del motor</a>). Siempre es un array;
					vacío cuando no ocurrió ninguna colisión.
				</dd>
				<dd>
					También se registra con <code>console.warn</code> en el momento del análisis, ya que una
					regla personalizada con el mismo nombre es tan probable que sea una colisión accidental
					como una sustitución deliberada.
				</dd>

				<dt><code>skippedCustomRules</code></dt>
				<dd>
					Las entradas de <code>engineOptions.customRules</code> que no se ejecutaron, cada una{" "}
					<code>{"{ id, reason }"}</code>; <code>id</code> es <code>null</code> cuando la entrada no
					tenía. Siempre es un array; vacío cuando se ejecutaron todas las reglas personalizadas. Una
					regla listada aquí no aparece en ningún resultado, así que un análisis que la dejó fuera se
					distingue de uno en el que pasó.
				</dd>
				<dd>
					Entradas no válidas: sin id, un <code>runInPage</code> que no es una función o no puede
					reconstruirse a partir de su código fuente, un <code>meta</code> que no supera la
					validación, un id que ya tiene otra regla personalizada, o el id de una regla compuesta.
				</dd>
				<dd>
					Reglas no seleccionadas: una regla válida que la selección de la ejecución no selecciona,
					como una regla etiquetada como <code>best-practice</code> o sin etiqueta de WCAG bajo un
					perfil o un objetivo de WCAG. Su <code>reason</code> dice cómo seleccionarla.
				</dd>
				<dd>
					Reglas excluidas: una regla que dejan fuera las exclusiones de la selección (
					<code>excludeRuleIds</code>, <code>excludeTestIds</code>, <code>excludeTags</code>,{" "}
					<code>rules.exclude</code>…). Su <code>reason</code> es{" "}
					<code>excluded by the selection.</code> y tiene <code>excluded: true</code>, para que una
					herramienta distinga la elección de quien llama de un hueco sin leer el motivo.
				</dd>
				<dd>
					Cada una se registra también con <code>console.warn</code>, salvo una regla excluida, que
					quien llama pidió dejar fuera.
				</dd>
			</dl>

			<h2 id="several-profiles">Varios perfiles</h2>
			<p>
				Con <code>engineOptions.profile</code> como una lista de dos o más (
				<code>['wcag22-aa', 'wai-aria-1.2']</code>, ver{" "}
				<a href="/configuration/engine-options/#several-profiles">Varios perfiles a la vez</a>), cada
				perfil juzga la página como lo haría un análisis solo de él. El resultado se lee como un
				análisis de un solo perfil con las reglas de todos. Core 1.15.0 y posteriores.
			</p>
			<p>
				Un único nombre, o una lista de uno, da exactamente el resultado de siempre, sin ninguno de
				los campos siguientes.
			</p>
			<dl>
				<dt><code>checksResults</code></dt>
				<dd>
					Cada regla una vez. <code>verdicts</code> es el resultado de cada perfil para ella, por
					perfil, para los perfiles que la ejecutaron (
					<code>{"{ 'wcag22-aa': 'cantTell', 'wai-aria-1.2': 'fail' }"}</code>).
				</dd>
				<dd>
					<code>outcome</code> es el peor de ellos: <code>fail</code>, luego <code>cantTell</code>,
					luego <code>pass</code>, luego <code>notApplicable</code>. Un generador de informes que lee{" "}
					<code>outcome</code> cuenta el análisis como ese único perfil.
				</dd>
				<dd>
					<code>checkOutcome</code> es el resultado propio de la regla, antes de que ningún estándar
					juzgue sus hallazgos por código de motivo. Es lo que indican sus criterios de WCAG, ya que
					el fallo de un estándar en un hallazgo por el que WCAG solo pregunta no es un fallo de WCAG.
				</dd>

				<dt>Cada ocurrencia</dt>
				<dd>
					Figura una vez, con <code>verdicts</code>: lo que hace de ella cada perfil. Es su nivel,
					salvo que los resultados agregados de un estándar juzguen la regla por los códigos de
					motivo de sus hallazgos. Entonces es lo que estos hacen de ella (un <code>cantTell</code>{" "}
					de WCAG del que un estándar está seguro es <code>fail</code> allí), o{" "}
					<code>notApplicable</code> donde el estándar no lo cuenta.
				</dd>
				<dd>
					Un hallazgo que falla en un perfil y es una pregunta para otro dice ambas cosas.{" "}
					<code>occurrenceOutcome</code> es el peor de ellos cuando difiere del de la comprobación.
				</dd>

				<dt><code>rulesResults</code></dt>
				<dd>
					Los resultados agregados de todos los perfiles, cada uno una vez, con{" "}
					<code>profiles</code>, los perfiles que lo dan. Uno que dos perfiles dan con resultados
					distintos (dos versiones de WCAG, por ejemplo) es el peor de ellos.
				</dd>

				<dt><code>profiles</code></dt>
				<dd>
					Por cada perfil que se ejecutó,{" "}
					<code>{"{ wcagVersion, wcagLevel, standards, rulesResults }"}</code>.{" "}
					<code>wcagLevel</code> solo aparece para un perfil que apunta a un nivel de WCAG.{" "}
					<code>rulesResults</code> es el resultado de cada uno de sus resultados agregados por id:
					lo que habría informado un análisis solo de ese perfil. Un perfil que nombra una ley
					también tiene <code>law</code>, como <code>engine.law</code>.
				</dd>

				<dt>Un perfil que no cuenta ninguno de los hallazgos de una regla</dt>
				<dd>
					Selecciona la regla, pero su estándar no envía los hallazgos a ningún requisito. Da a la
					comprobación el resultado que le da un análisis solo de ese perfil, el de la propia regla,
					no <code>pass</code>.
				</dd>

				<dt>La <code>policy</code> del análisis</dt>
				<dd>
					Ella (o <code>policyContract</code>) rige cada veredicto. Donde no permite{" "}
					<code>fail</code>, una comprobación que un estándar hace fallar es <code>cantTell</code>,
					con <code>policyOutcome: 'fail'</code>, en un análisis de un perfil o de varios.
				</dd>

				<dt>El presupuesto de tiempo</dt>
				<dd>
					<code>engineOptions.timeBudgetMs</code> es del análisis entero, no de cada perfil. Cada
					perfil después del primero recibe lo que queda. Uno que empezaría sin nada aparece en{" "}
					<code>engine.profilesNotRun</code> como <code>timeBudget</code>: un error en SARIF y JUnit,
					incluso con <code>allowProfilesNotRun</code>.
				</dd>
				<dd>
					Las reglas que no empezó el análisis de un perfil están en <code>notRun</code>, cada una
					con su <code>profile</code>. Un perfil que no empezó tiene allí todas sus reglas.
				</dd>

				<dt><code>severity</code></dt>
				<dd>
					La más alta que le da a la regla cualquier perfil que la hace fallar o pregunta por ella,
					sea cual sea el orden en que se enumeran los perfiles.
				</dd>
			</dl>
			<DataTable
				label="Qué lee un resultado de varios perfiles"
				rowKey="id"
				columns={[
					{ key: "reader", label: "Lector", width: "22%" },
					{ key: "does", label: "Qué hace con varios perfiles", wrap: true },
				]}
				rows={[
					{
						id: "gates",
						reader: "SARIF, JUnit",
						does: (
							<>
								Condicionan según <code>outcome</code>: el fallo de cualquier perfil hace fallar la
								compilación. Un perfil pedido y no ejecutado es un error salvo con{" "}
								<code>allowProfilesNotRun</code> (
								<a href="/results-reports/sarif-report/#options">SARIF</a>,{" "}
								<a href="/results-reports/junit-report/#options">JUnit</a>).
							</>
						),
					},
					{
						id: "earl",
						reader: "EARL",
						does: (
							<>
								Afirma cada regla frente a sus criterios de WCAG según <code>checkOutcome</code>, así que
								el fallo de un estándar nunca se afirma como uno de WCAG (
								<a href="/results-reports/earl-report/#several-profiles">Informe EARL</a>).
							</>
						),
					},
					{
						id: "html",
						reader: "El informe HTML",
						does: (
							<>
								Nombra cada perfil en su cabecera, y muestra el veredicto de cada perfil sobre un
								hallazgo en su tarjeta (<code>wai-aria-1.2: Fail</code>) junto a sus criterios de WCAG (
								<a href="/results-reports/html-report/">Informe HTML</a>).
							</>
						),
					},
					{
						id: "baselines",
						reader: "Baselines",
						does: (
							<>
								Comparan los hallazgos por regla, código de motivo y marcado, como en cualquier
								resultado: un hallazgo es una entrada, sean cuales sean sus veredictos (
								<a href="/conformance/baseline/#several-profiles">Baseline</a>).
							</>
						),
					},
					{
						id: "bindings",
						reader: "Bindings",
						does: (
							<>
								Pasan <code>engineOptions</code> tal cual; con frames, el resultado de cada frame es uno
								fusionado. Un perfil no ejecutado es un hueco de análisis <code>profile-not-run</code>.
							</>
						),
					},
				]}
			/>

			<h2 id="incomplete-scan">Un análisis incompleto</h2>
			<p>
				Con <code>engineOptions.timeBudgetMs</code> (ver{" "}
				<a href="/configuration/engine-options/#a-time-budget-timebudgetms">Un presupuesto de tiempo</a>),
				un análisis no empieza más reglas cuando ha gastado esos milisegundos. Las reglas que no
				empezó están en <code>notRun</code>, y <code>engine.incomplete</code> dice que el análisis
				se cortó.
			</p>
			<p>
				<strong>Un resultado así nunca se lee como un aprobado.</strong> Los resultados agregados
				que agrupan esas reglas son <code>cantTell</code>, y todos los generadores de informes
				dicen que el análisis se cortó:
			</p>
			<ul>
				<li>
					el <a href="/results-reports/html-report/">informe HTML</a> dice que el análisis está
					incompleto;
				</li>
				<li>
					<a href="/results-reports/sarif-report/">SARIF</a> da una notificación de error por cada
					regla no ejecutada (<code>executionSuccessful: false</code>);
				</li>
				<li>
					<a href="/results-reports/junit-report/">JUnit</a> da un error por regla;
				</li>
				<li>
					<a href="/results-reports/earl-report/">EARL</a> da <code>earl:untested</code>;
				</li>
				<li>
					<code>matchBaseline</code> añade <code>incomplete</code> (ver{" "}
					<a href="/conformance/baseline/#incomplete-scan">Baseline</a>).
				</li>
			</ul>

			<h2 id="occurrence-cap">Un resultado limitado</h2>
			<p>
				Con <code>engineOptions.output.maxOccurrencesPerRule</code> (ver{" "}
				<a href="/configuration/engine-options/#a-cap-on-occurrences-outputmaxoccurrencesperrule">Un límite de ocurrencias</a>),
				cada resultado de comprobación conserva como mucho ese número de ocurrencias. Conserva
				primero las que fallan, luego las no decididas que tienden a fallar, luego el resto, en el
				orden de la regla.
			</p>
			<p>
				Cada resultado de comprobación cuenta las que deja fuera en <code>occurrencesOmitted</code>,{" "}
				<code>occurrencesOmittedByOutcome</code> y <code>occurrencesOmittedLeaningFail</code> (ver{" "}
				<a href="#check-result">Un resultado de comprobación</a>). <code>engine.occurrenceCap</code>{" "}
				las suma para el análisis.
			</p>
			<p>
				<code>outcome</code>, <code>severity</code>, los resultados agregados, sus recuentos y las
				puertas, incluidas las de tendencia a fallar, cuentan todas las ocurrencias que encontró la
				regla, también las que se dejaron fuera. Los generadores de informes muestran «+N más».
				Frente a una línea base, un fallo que el límite dejó fuera cuenta como nuevo (ver{" "}
				<a href="/conformance/baseline/#incomplete-scan">Baseline</a>).
			</p>

			<h2 id="cross-frame-result">Resultado entre frames (<code>runa11yCoreAcrossFrames</code>)</h2>
			<p>
				<code>runa11yCoreAcrossFrames</code> (consulta{" "}
				<a href={`${core}/docs/INTEGRATION.md#cross-frame-scanning-including-cross-origin`}>
					<code>INTEGRATION.md</code>
				</a>
				) devuelve una estructura distinta y recursiva en lugar de un resultado de nivel superior
				simple:
			</p>
			<CodeBlock
				lines={[
					"{",
					"  topFrame: <the normal top-level result shape above>,",
					"  frames: Array<",
					"    | { url: string | null, selector: string | null, title: string | null,",
					"        topFrame: <top-level result>, frames: [...same shape, recursively] }",
					"    | { url: string | null, selector: string | null, title: string | null, error: string }",
					"  >",
					"}",
				]}
			/>
			<ul>
				<li>
					<code>topFrame</code> es exactamente la estructura del{" "}
					<a href="#top-level-result">resultado de nivel superior</a>, para el frame en el que se
					llamó a la función.
				</li>
				<li>
					<code>frames</code> tiene una entrada por cada <code>&lt;iframe&gt;</code>/
					<code>&lt;frame&gt;</code> hijo directo dentro del ámbito analizado, incluidos los shadow
					roots abiertos, y el propio ámbito cuando es un frame. Un frame que la página no muestra, y
					un frame que <code>excludeSelectors</code> excluye, quedan fuera con todo su documento.
				</li>
				<li>
					Cada entrada nombra su elemento frame. <code>selector</code> es un selector CSS del{" "}
					<code>&lt;iframe&gt;</code>/<code>&lt;frame&gt;</code> en el documento del padre.{" "}
					<code>title</code> es el atributo <code>title</code> del elemento, o <code>null</code>, para
					que se puedan distinguir frames que cargan el mismo documento. <code>url</code> es el
					documento que muestra el frame o, para un frame que aún no ha navegado, su{" "}
					<code>src</code>.
				</li>
				<li>
					Un hijo alcanzable (uno que llamó a <code>a11yCoreEnableFrameResponder()</code>) aporta su
					propio <code>{"{ url, topFrame, frames }"}</code> completo. Eso incluye{" "}
					<em>sus propios</em> <code>frames</code> anidados, de forma recursiva, ya que un nieto
					anidado más profundo solo es alcanzable a través de su padre inmediato.
				</li>
				<li>
					Un hijo inalcanzable aporta <code>{"{ url, error }"}</code> en su lugar, y no aborta el
					resto del análisis. Es el caso común para la mayoría de los embebidos de terceros: sin
					responder cooperante, o que agotó el tiempo de espera.
				</li>
				<li>
					Esto es un <strong>árbol, no una lista plana</strong>, una diferencia deliberada respecto
					al <code>.frames(true)</code> del binding <code>@surea11y/playwright</code>. Ese{" "}
					<em>sí</em> puede aplanar, porque <code>page.frames()</code> de Playwright ya entrega todos
					los frames sin importar la profundidad de anidamiento. Un relé por{" "}
					<code>postMessage</code> no tiene esa visión global, así que el anidamiento se expresa de
					forma estructural en su lugar.
				</li>
				<li>
					<strong>Los generadores de informes aceptan el árbol tal cual.</strong>{" "}
					<code>renderHtmlReport</code>, <code>renderSarifReport</code>,{" "}
					<code>renderJunitReport</code>, <code>buildBaselineEntries</code>,{" "}
					<code>matchBaseline</code> y <code>renderEarlReport</code> informan de todos sus frames.
					Cada frame que respondió da sus propios hallazgos, ubicados en su propio documento. Cada
					frame que no respondió figura como no analizado, para que un hueco en la cobertura no se
					lea como un aprobado.
				</li>
				<li>
					Un frame se nombra por su <strong>ruta</strong>: los <code>selector</code> de los elementos
					frame que llevan hasta él desde la página, del más externo al más interno (
					<code>#checkout → iframe:nth-of-type(2)</code>).
				</li>
				<li>
					Los generadores de informes lanzan un <code>TypeError</code> ante cualquier cosa que no
					sea ni un resultado de análisis ni un resultado entre frames (un array, <code>null</code> o{" "}
					<code>undefined</code> de un análisis que falló), en lugar de presentarlo como un análisis
					que no encontró nada.
				</li>
				<li>
					<strong>También aceptan el análisis de frames de un binding.</strong> El{" "}
					<code>.frames(true)</code> de los bindings de navegador devuelve{" "}
					<code>{"{ topFrame, frames }"}</code> con cada frame como un resultado simple (o{" "}
					<code>{"{ url, error }"}</code>) en lugar de una entrada anidada. Los generadores de
					informes, <code>getMargins</code> y <code>flattenCrossFrameResult</code> leen cada uno de
					esos frames como analizado, nombrado por la ruta <code>['iframe']</code>, ya que no lleva{" "}
					<code>selector</code>.
				</li>
				<li>
					<code>flattenCrossFrameResult(result)</code>, de <code>@surea11y/core</code>, enumera los
					frames tal como los leen los generadores de informes:{" "}
					<code>{"[{ frame: { path, title, url }, result }]"}</code>, o <code>error</code> en lugar
					de <code>result</code> para un frame que no respondió. Primero va la página, y cada frame
					antes de los frames que contiene. El <code>path</code> de la página es <code>[]</code>. Un
					resultado de análisis simple es una sola entrada.
				</li>
			</ul>

			<h2 id="check-result">Un resultado de comprobación (<code>checksResults[i]</code>)</h2>
			<CodeBlock
				lines={[
					"{",
					"  ruleId: string,",
					'  outcome: "pass" | "fail" | "cantTell" | "notApplicable",',
					'  outcomeNormalized: "pass" | "fail" | "cantTell" | "inapplicable",',
					'  severity: "minor" | "moderate" | "serious" | "critical",',
					'  ruleSeverity?: "minor" | "moderate" | "serious" | "critical", // the rule\'s own, when a profile gave it another',
					"  verdicts?: { [profile: string]: string },  // a scan of several profiles only: each profile's outcome",
					"  checkOutcome?: string,   // a scan of several profiles only: the rule's own outcome, which its WCAG criteria read",
					'  policyOutcome?: "pass" | "fail" | "cantTell" | "notApplicable", // what the rule found, when the policy made it cantTell',
					'  confidence: "high" | "medium" | "low",',
					'  type: "automatic" | "manual",',
					"  occurrences: Occurrence[],",
					"  title: string,",
					"  description: string,",
					"  i18n: { titleKey: string, descriptionKey: string, variantOfTitleKey?: string } | null,",
					"  meta: {",
					"    ruleId: string,",
					"    ruleInterfaceVersion: string,",
					"    ruleVersion: string,",
					"    normative: boolean,",
					"    atomic: boolean,",
					"    deprecated: boolean,",
					"    deprecation: object | null,",
					'    category: "perceivable" | "operable" | "understandable" | "robust" | null,',
					"    helpUrl: string,       // where to read how to fix it; \"\" when there is none",
					"    tags: string[],        // the rule's tags, its own and the engine's",
					"    normativeMappings: Array<{ standard: string, version: string, requirement: string, title: string,",
					"      conformanceLevel?: string, wcagSc?: string[], url?: string, understandingUrl?: string }>,",
					"    standard: string | null,",
					"    applicability: string,",
					"    expectation: string,",
					"    references: string[],",
					"    requirements: object | null,",
					"    mappings: object | null",
					"  },",
					"  engineOptions: object,   // the resolved engineOptions this rule actually ran under",
					"  schemaVersion: string,",
					"  rollupIds: string[],     // the rulesResults entries that group this rule in this run; [] if none",
					"  occurrencesOmitted?: number,  // output.maxOccurrencesPerRule only: how many occurrences were left out",
					"  occurrencesOmittedByOutcome?: { fail?: number, cantTell?: number, pass?: number, notApplicable?: number },",
					"  occurrencesOmittedLeaningFail?: number,  // of the cantTell ones left out, those that lean fail",
					"  variantOf?: string,      // a pack's variant only: the id of the rule it runs at other settings; i18n.variantOfTitleKey is that rule's titleKey",
					"  data?: object,           // page-level data a rule reports whatever its outcome; see below",
					"  margin?: {               // the closest a measurement came to its threshold while meeting it; see below",
					'    measure: string,       // "contrast-ratio" | "overflow-px" | "target-size-px" | ... (open set)',
					'    unit: "px" | "ratio",  // open set',
					'    limit: "min" | "max",',
					"    threshold: number,",
					"    value: number,",
					"    headroom: number,      // >= 0",
					"    measuredCount: number,",
					"    selector?: string,",
					"    shadowHostSelectors?: string[],  // as on an occurrence",
					"    structuralPath?: number[],",
					"    context?: object       // rule-specific; not a stable contract",
					"  },",
					"  wcagVersionScope?: {     // present only when the target WCAG version changed this outcome",
					'    target: "2.0" | "2.1" | "2.2",',
					"    removedSc: string[],",
					'    coercedFrom: "fail",',
					'    by?: "errata"         // 2.0 or 2.1: their errata count the criterion as always satisfied',
					"  },",
					"  ancestorWalkLimit?: {    // present only when a failed element is nested deeper than the engine walks up from it",
					"    limit: number,         // 10000: the ancestors read, the element included",
					"    occurrences: number,   // the fail-tier occurrences made cantTell-tier",
					'    coercedFrom?: "fail"   // no fail-tier occurrence was left, so the outcome went from fail to cantTell',
					"  },",
					"  excludedOccurrences?: {  // present only when the rule reported on elements left out with excludeSelectors",
					"    dropped: number,       // the occurrences dropped",
					'    coercedFrom?: "fail" | "cantTell" | "pass"  // the outcome changed; notApplicable when none was left',
					"  },",
					"  error?: string           // present when the rule did not complete, or the engine noted a change — see below",
					"}",
				]}
			/>
			<p>Notas sobre sus campos:</p>
			<dl>
				<dt><code>outcome</code> y <code>outcomeNormalized</code></dt>
				<dd>
					Idénticos, salvo que <code>notApplicable</code> se convierte en{" "}
					<code>"inapplicable"</code> en <code>outcomeNormalized</code>. Se ofrecen ambos para que
					puedas ajustarte a tu propio vocabulario o al vocabulario interno del motor.
				</dd>

				<dt>Reglas manuales (<code>type: "manual"</code>)</dt>
				<dd>
					<strong>Con la política predeterminada <code>a11y</code>, devuelven <code>cantTell</code>{" "}
					en lugar de <code>fail</code>.</strong> Si la lógica propia de una regla manual hubiera
					dicho <code>fail</code>, el motor la fuerza a <code>cantTell</code> y añade una nota
					explicativa a <code>error</code>.
				</dd>
				<dd>
					Esto se aplica de forma centralizada, no es algo que cada regla tenga que recordar por su
					cuenta: <code>policy.coerceManualFailToCantTell</code>, activado por defecto bajo el
					contrato de política <code>a11y</code> (consulta{" "}
					<a href={`${core}/docs/POLICY.md`}><code>POLICY.md</code></a>). Con esta política,{" "}
					<code>fail</code> está reservado únicamente para hallazgos deterministas de{" "}
					<code>type: "automatic"</code>.
				</dd>

				<dt><code>meta.normativeMappings</code></dt>
				<dd>
					Cómo un resultado de comprobación se vincula de vuelta a un criterio de éxito de WCAG.
					Consulta <a href="/conformance/wcag-mapping/">Mapeo de conformidad con WCAG</a> para ver
					cómo se agregan.
				</dd>
				<dd>
					Una lista vacía significa que la regla no tiene un mapeo formal en este resultado. Eso no
					indica si la regla es automática o manual: para eso, lee <code>type</code>.{" "}
					<code>aria-allowed-role</code>, por ejemplo, es automática y no tiene mapeo a WCAG.
				</dd>
				<dd>
					<strong>La lista no es solo de WCAG.</strong> Cuando el análisis pide otro estándar (
					<code>engineOptions.mappings</code>, o el perfil de un estándar), cada criterio de WCAG va
					seguido del requisito correspondiente de ese estándar. Para EN 301 549, es la cláusula que
					lo reformula, una entrada por cada versión que incluye el criterio:{" "}
					<code>{'{ standard: "EN 301 549", version: "V3.2.1" | "V4.1.1", requirement: "9.1.1.1", title, wcagSc: ["1.1.1"] }'}</code>
					.
				</dd>
				<dd>
					Una regla también puede citar los documentos Understanding de WCAG (
					<code>type: "Understanding"</code>). Filtra por <code>standard</code>, y por la ausencia
					de <code>type</code>, antes de leer <code>requirement</code> como un criterio de éxito. La
					entrada de WCAG de un compuesto va siempre primero. Ver{" "}
					<a href="/conformance/wcag-mapping/#en-301-549">EN 301 549</a>.
				</dd>

				<dt><code>rollupIds</code></dt>
				<dd>
					Los compuestos de <code>rulesResults</code> que agrupan esta regla en esta ejecución,
					incluidos los que se informan porque la selección nombró la regla por sí sola. Una lista
					vacía significa que los hallazgos de la regla no aparecen en ningún resultado agregado, así
					que quien lea solo <code>rulesResults</code> nunca los ve. <code>heading-order</code>, por
					ejemplo, no pertenece a ningún resultado agregado de WCAG.
				</dd>

				<dt><code>wcagVersionScope</code></dt>
				<dd>
					Presente solo cuando la versión de WCAG objetivo de la ejecución convirtió el{" "}
					<code>fail</code> de esta regla en un <code>cantTell</code>. Eso significa una regla
					mapeada al SC 4.1.1 <span lang="en">Parsing</span> (<code>duplicate-id</code>): bajo 2.2,
					que eliminó ese criterio, y bajo 2.0 y 2.1, cuyas erratas de 2023 lo consideran siempre
					satisfecho para HTML y XML (<code>by: "errata"</code>).
				</dd>
				<dd>
					Un perfil cuyo estándar conserva el texto de 4.1.1 (<code>en301549-v3.2.1</code>, o el
					perfil de un pack con <code>keepsParsing</code>) no se convierte.
				</dd>
				<dd>
					<code>removedSc</code> enumera los criterios afectados, <code>target</code> es la versión
					de la ejecución, y <code>coercedFrom</code> es el outcome que la propia regla devolvió. Las
					ocurrencias son las propias de la regla, sin cambios: no se descartó nada, solo cambió el
					veredicto de conformidad.
				</dd>
				<dd>
					Ausente en cualquier otro resultado, y <strong>nunca</strong> se indica a través de{" "}
					<code>error</code>: no salió nada mal. Consulta{" "}
					<a href="/configuration/engine-options/#filtering-by-wcag-version">Filtrado por versión de WCAG</a>.
				</dd>

				<dt><code>ancestorWalkLimit</code></dt>
				<dd>
					Core 1.16.0 y posteriores. El motor lee todos los ancestros de un elemento, a través de
					shadow roots y slots, para saber si algo a su alrededor lo oculta. Lee hasta 10.000 de
					ellos: mucho más hondo de lo que renderiza ningún navegador.
				</dd>
				<dd>
					Un fallo en un elemento anidado a más profundidad no es seguro, ya que un elemento que el
					motor no leyó puede ocultarlo. Su ocurrencia pasa al nivel <code>cantTell</code>,
					conservando su código de motivo, con <code>uncertainty.code: "not-computable"</code> y
					pasos propios del motor que preguntan si el elemento está expuesto.
				</dd>
				<dd>
					El veredicto de la regla sobre cada uno de los demás elementos se mantiene. El resultado
					sigue siendo <code>fail</code> mientras quede una ocurrencia de nivel <code>fail</code>, y
					pasa a <code>cantTell</code> en caso contrario (<code>coercedFrom: "fail"</code>). Como{" "}
					<code>wcagVersionScope</code>, no se indica a través de <code>error</code>: la regla
					terminó.
				</dd>

				<dt><code>data</code></dt>
				<dd>
					Presente solo en una regla que informa algo sobre la página entera, sea cual sea su
					resultado. Ninguna regla de core lo hace. Como <code>data.details</code> en una ocurrencia,
					no es un contrato estable.
				</dd>

				<dt id="margin"><code>margin</code></dt>
				<dd>
					Presente solo en una regla que declara uno en el catálogo (
					<code>getChecksCatalog()[i].margin</code>, <code>{"{ measure, unit, limit, band? }"}</code>
					). Indica el elemento que más se acercó al umbral cumpliéndolo. Así, un <code>pass</code> a
					4,52:1 frente a 4,5:1, o a 0,4 px de cortar el texto, se distingue de uno holgado.
				</dd>
				<dd>
					Se indica cuando al menos un elemento alcanzó el umbral de la regla y, si la declaración
					tiene un <code>band</code>, quedó dentro de él. Eso incluye resultados <code>fail</code> y{" "}
					<code>cantTell</code> cuando algunos elementos pasaron. Un texto a 21:1 o un botón de 48 px
					no está cerca de nada, y ningún margen lo dice.
				</dd>
				<dd>
					<code>band.relative</code> es una fracción del umbral. <code>contrast-minimum</code>,{" "}
					<code>contrast-enhanced</code> y <code>link-in-text-block</code>, con <code>0.1</code>,
					solo indican un margen para una razón a menos del 10 % de la que necesitaba: de 4,5 a 4,95
					frente a 4,5:1, de 3 a 3,3 frente a 3:1.
				</dd>
				<dd>
					<code>band.absolute</code> es una cantidad en <code>unit</code>.{" "}
					<code>target-size-minimum</code>, con <code>6</code>, solo indica un objetivo de hasta 30
					px. <code>text-spacing-content-loss</code>, con <code>8</code>, solo indica una línea desde
					6 px dentro del borde de su caja.
				</dd>
				<dd>
					Un margen va junto al resultado y no es un hallazgo. Nunca añade, quita ni cambia una
					ocurrencia, y las líneas base, SARIF, JUnit y EARL lo ignoran.
				</dd>
				<dd>
					<code>limit</code> es <code>min</code> cuando el valor debe alcanzar el umbral (contraste,
					tamaño) y <code>max</code> cuando debe quedar por debajo (desbordamiento).{" "}
					<code>headroom</code> es cuánto margen queda, en <code>unit</code>:{" "}
					<code>value - threshold</code> para <code>min</code> y <code>threshold - value</code> para{" "}
					<code>max</code>, nunca negativo.
				</dd>
				<dd>
					<code>threshold</code> es el umbral con el que se juzgó ese elemento, que puede variar entre
					elementos (3:1 para texto grande). Los píxeles se dan con un decimal: los píxeles CSS y
					umbrales como la mitad de una fuente de 15px son fraccionarios, y una interfaz los redondea
					para las personas. Una razón no se redondea, ya que WCAG no redondea el contraste.
				</dd>
				<dd>
					En caso de empate gana el primer elemento en el orden del documento, así que una página da
					siempre el mismo margen. <code>measure</code> y <code>unit</code> son conjuntos abiertos
					que pueden crecer en una versión menor. <code>context</code> es específico de cada regla y,
					como <code>data.details</code>, no es un contrato estable.
				</dd>
				<dd>
					<code>getMargins(result)</code> devuelve todos los márgenes de un resultado como{" "}
					<code>{"[{ ruleId, ...margin }]"}</code>, ordenados por <code>ruleId</code>. De un
					resultado entre frames, devuelve los de todos los frames, los de un frame hijo con{" "}
					<code>frame</code>, la ruta hasta él.
				</dd>

				<dt><code>excludedOccurrences</code></dt>
				<dd>
					Los elementos que se dejan fuera con <code>excludeSelectors</code> (global, o el de la
					propia regla en <code>rules[ruleId]</code>) los omiten todas las reglas, y el motor obliga
					a cada regla a hacerlo. Una ocurrencia sobre uno de esos elementos se descarta, la
					encontrara como la encontrara la regla: tanto si nombra el elemento como un nodo de texto
					dentro de él o solo su selector. También se descarta una sobre un elemento del documento de
					un frame dentro de una zona excluida.
				</dd>
				<dd>
					Las reglas de core nunca informan una. La regla de un pack o una personalizada que recorre
					el documento por su cuenta y olvida <code>helpers.isExcluded</code> sí puede.{" "}
					<code>dropped</code> las cuenta, y lo mismo se anota en <code>error</code>, para que quien
					escribió la regla se entere.
				</dd>
				<dd>
					Un resultado que se queda sin ocurrencias no encontró nada fuera de esas zonas. Pasa a{" "}
					<code>notApplicable</code>, ya que el motor no puede saber si el resto de la página se
					cumplía o si la regla no tenía nada que juzgar allí.
				</dd>
				<dd>
					Un resultado que conserva ocurrencias toma el resultado que estas dicen. Un{" "}
					<code>fail</code> cuyas ocurrencias de nivel <code>fail</code> se descartaron todas pasa a{" "}
					<code>cantTell</code> si queda una de nivel <code>cantTell</code>, y a <code>pass</code> si
					solo quedan de nivel <code>pass</code>. Un <code>cantTell</code> que se queda solo con
					aprobados pasa a <code>pass</code>.
				</dd>
				<dd>
					<code>coercedFrom</code> dice lo que dijo la regla siempre que el resultado cambió. No
					aparece cuando no se descartó nada, como en todo análisis sin exclusiones.
				</dd>

				<dt><code>error</code></dt>
				<dd>
					Presente cuando la regla no terminó, o cuando el motor cambió o ignoró parte de lo que
					devolvió la regla.
				</dd>
				<dd>
					Una regla que lanzó una excepción, o devolvió algo que no es un resultado, siempre aparece
					como <code>outcome: "cantTell"</code> con <code>occurrences: []</code> y{" "}
					<code>error</code> establecido al mensaje de la excepción. Así, <code>cantTell</code> sin
					ocurrencias y con un <code>error</code> es la forma de reconocer una regla que no terminó.
					El motor nunca deja que una regla rota haga fallar todo el análisis.
				</dd>
				<dd>
					En los demás casos, <code>error</code> contiene las notas del motor, unidas con{" "}
					<code>|</code> después de cualquier <code>error</code> que la propia regla devolvió. Esos
					resultados conservan sus demás ocurrencias: la regla terminó.
				</dd>
				<dd>
					El motor anota:
					<ul>
						<li>la coerción de <code>fail</code> manual descrita arriba;</li>
						<li>un <code>outcome</code> o un <code>severity</code> fuera de su conjunto;</li>
						<li>un <code>type</code> distinto del de su meta;</li>
						<li>ocurrencias que no son objetos (se dejan fuera);</li>
						<li>
							un <code>policyOutcome</code> o un <code>ruleSeverity</code> que devolvió la regla (no
							se toman: el motor establece ambos);
						</li>
						<li>un <code>uncertainty.code</code> fuera del conjunto cerrado;</li>
						<li>un <code>occurrenceOutcome</code> que no es ningún nivel;</li>
						<li>
							ocurrencias sobre elementos excluidos (se descartan; ver{" "}
							<code>excludedOccurrences</code>).
						</li>
					</ul>
				</dd>
				<dd>
					Un resultado de core anterior a la 1.16.0 también anotaba aquí un <code>fail</code> antes de
					cuyos elementos se detenía el recorrido de ancestros de 200 pasos; ver{" "}
					<code>ancestorWalkLimit</code>.
				</dd>

				<dt><code>occurrencesOmitted</code>, <code>occurrencesOmittedByOutcome</code></dt>
				<dd>
					Presentes solo cuando <code>engineOptions.output.maxOccurrencesPerRule</code> conservó
					menos ocurrencias de las que encontró la regla (ver{" "}
					<a href="#occurrence-cap">Un resultado limitado</a>). Cuántas se dejaron fuera, y cuántas
					de ellas son de cada nivel: <code>fail</code>, <code>cantTell</code>, <code>pass</code>,{" "}
					<code>notApplicable</code>, cada uno solo cuando las hay.
				</dd>

				<dt><code>occurrencesOmittedLeaningFail</code></dt>
				<dd>
					Solo cuando las hay: las ocurrencias no decididas que se dejaron fuera cuya{" "}
					<code>lean</code> apunta a fallar. Las cuentan las puertas de tendencia a fallar (
					<code>leanFailAs</code>, el <code>leanFail</code> de <code>matchBaseline</code>).{" "}
					<code>leaningFailures</code> solo enumera las conservadas.
				</dd>

				<dt><code>policyOutcome</code></dt>
				<dd>
					Presente cuando el <code>allowedOutcomes</code> de la política no permite el resultado que
					encontró la regla. El resultado es entonces <code>cantTell</code>, con el resultado propio
					de la regla aquí y sin <code>error</code>, para que los generadores de informes no lo lean
					como una regla que no terminó.
				</dd>

				<dt><code>engineOptions</code></dt>
				<dd>
					El objeto de opciones <em>resuelto</em>, después de aplicar los valores predeterminados de
					locale y contrast, no literalmente lo que pasaste. Úsalo para confirmar qué vio realmente
					una regla dada, especialmente el <code>locale</code> resuelto y{" "}
					<code>contrast.mode</code>/<code>contrast.rootCanvasFallback</code>.
				</dd>
				<dd>
					<code>contrast.rootCanvasFallback</code> es blanco cuando quien llama no dio ninguno.{" "}
					<code>contrast.rootCanvasFallbackSet</code> indica cuál: <code>true</code> para un color
					que dio quien llama, <code>false</code> para el predeterminado.
				</dd>
				<dd>
					Omite <code>messages</code>, los diccionarios con los que tradujo la ejecución (un archivo
					de locale aparte en el paquete para navegador, o tus propias cadenas). Son datos, no un
					ajuste, y una copia en cada resultado haría que un análisis ocupara decenas de megabytes.{" "}
					<code>engine.locale</code> indica qué diccionario se usó.
				</dd>
				<dd>
					Otras tres opciones se reflejan tal como las vieron las reglas, para que el resultado siga
					siendo datos simples que <code>JSON.stringify</code> y <code>structuredClone</code> (
					<code>postMessage</code>) puedan transportar:
					<ul>
						<li><code>probes</code>, como la copia limitada que leen las reglas;</li>
						<li>
							<code>customRules</code>, como <code>{"[{ id }]"}</code>: una entrada por cada regla
							personalizada con id, sin sus funciones;
						</li>
						<li>
							<code>styleSheetTexts</code>, como <code>{"[{ href }]"}</code>: una entrada por cada
							hoja dada, sin su texto, ya que el CSS de una página en cada resultado se
							multiplicaría por el número de reglas.
						</li>
					</ul>
				</dd>
			</dl>

			<h2 id="occurrence">Una ocurrencia (<code>occurrences[i]</code>)</h2>
			<p>
				Un <code>fail</code> siempre tiene al menos una ocurrencia. Un <code>fail</code> de una regla
				personalizada que no nombra ningún elemento recibe una en el elemento del documento (
				<code>selector: "html"</code>, código de motivo <code>FAIL_WITHOUT_OCCURRENCE</code>).
			</p>
			<p>
				Por lo demás, las ocurrencias normalmente solo están presentes cuando <code>outcome</code>{" "}
				es <code>fail</code> o <code>cantTell</code>. Un resultado <code>pass</code> tiene{" "}
				<code>occurrences: []</code>, ya que este motor no enumera los elementos que pasó, solo los
				que señaló.
			</p>
			<p>
				Las reglas de contraste son la excepción: su <code>pass</code> lleva una ocurrencia que
				describe el análisis (cuánto texto era elegible y calculable), con un <code>selector</code>{" "}
				vacío. Así, un <code>pass</code> sin texto se distingue de uno sobre una página llena de
				texto.
			</p>
			<p>
				Un <code>notApplicable</code> de core no nombra ninguna ocurrencia. Cuando las reglas de
				contraste son <code>notApplicable</code> porque ningún texto tenía un fondo calculable,
				dicen cuánto texto examinaron en el propio <code>data.details</code> del resultado (
				<code>eligibleTextCount</code>, <code>computableTextCount</code>).{" "}
				<code>contrast-computable</code> informa como <code>cantTell</code> de cada texto que no
				pudo medir.
			</p>
			<p>
				La diferencia entre «se comprobó, nada que señalar» y «no se pudo comprobar» es algo que
				este motor indica en lugar de ocultar. Una regla de un pack o personalizada que no tuvo nada
				que juzgar todavía puede adjuntar una única ocurrencia explicando por qué. Una ocurrencia así
				describe el análisis, no un elemento, así que su <code>selector</code> está vacío.
			</p>
			<p>
				<strong>No interpretes <code>occurrences.length</code> como un recuento de violaciones sin
				comprobar antes <code>outcome</code>.</strong>
			</p>
			<CodeBlock
				lines={[
					"{",
					"  selector: string,",
					"  html: string,",
					"  structuralPath: number[] | null,",
					"  shadowHostSelectors?: string[],",
					"  summary: string,",
					"  hint: string,",
					"  i18n: { summaryKey: string, hintKey: string, params: object } | null,",
					'  occurrenceOutcome?: "fail" | "cantTell" | "pass",   // present when the rule graded its findings into tiers; "pass" marks one that passes',
					"  verdicts?: { [profile: string]: string },  // a scan of several profiles only",
					"  uncertainty?: {          // present only on a cantTell-tier occurrence",
					'    code: "not-computable" | "runtime-dependent" | "spec-only"',
					'        | "equivalence-unknown" | "judgement-required" | "out-of-scope",',
					"    needed?: string,       // what would settle the question",
					"    evidence?: object      // what the rule did establish, rule-specific",
					"  },",
					"  lean?: {                 // present only on a cantTell-tier occurrence, and only with evidence",
					'    toward: "pass" | "fail",',
					"    why: string,           // localized: what in the page points that way",
					"    signals: { signal: string, value: string | number | boolean | null }[],",
					"    caution?: string,      // localized: what could make it wrong",
					"    measured?: { agreed: number, cases: number, corpus?: string, coreVersion?: string },",
					"    i18n?: { whyKey?: string, cautionKey?: string, params?: object }",
					"  },",
					"  howToCheck?: {           // present only on a cantTell-tier occurrence, when the rule says",
					"    steps: string[],       // localized: what a person does, in order",
					"    passWhen: string,      // localized: what they see if it passes",
					"    failWhen: string       // localized: what they see if it fails",
					"  },",
					'  severity?: "minor" | "moderate" | "serious" | "critical",  // a fail- or cantTell-tier finding of a rule that grades them',
					'  ruleSeverity?: "minor" | "moderate" | "serious" | "critical",  // its rule\'s, when the applied profile gave another',
					"  severityBasis?: {        // with severity: which of the rule's severities the finding meets",
					"    key: string,",
					"    why: string,           // localized: why it has that severity",
					"    i18n?: { whyKey: string }",
					"  },",
					"  data?: {               // absent on manual-review's page-level finding",
					"    visibilityFilter?: { eligible?: boolean, targetSet: string, accEligible: boolean | null, reasons: string[] },",
					"    details?: object   // rule-specific, non-normative — see below",
					"  }",
					"}",
				]}
			/>
			<dl>
				<dt><code>selector</code></dt>
				<dd>
					Un selector CSS construido con el mejor esfuerzo posible para resolver de vuelta al
					elemento señalado (ver <code>helpers.buildSelector</code> en <code>RULE_AUTHORING.md</code>
					). Un id, un test id, un <code>name</code> o un <code>aria-label</code> se usa como ancla
					solo cuando ningún otro elemento del documento lo tiene, incluidos los elementos ocultos,
					excluidos y fuera del ámbito, ya que <code>querySelector</code> lo resuelve frente a todo
					el documento. Si no, el selector es una ruta.
				</dd>
				<dd>
					Un valor de más de 256 caracteres tampoco sirve de ancla, así que un selector sigue siendo
					corto ponga lo que ponga la página en un atributo. Un carácter de control en un valor se
					escapa como lo lee CSS (<code>\a </code> para un salto de línea).
				</dd>
				<dd>
					No se garantiza que sea único en todas las estructuras de DOM. Un elemento dentro de un
					shadow root se nombra dentro de su propio árbol (<code>shadowHostSelectors</code> lleva hasta él), y
					la ruta de un elemento muy profundo se acorta desde arriba. En 255 páginas de prueba y
					reales, 15 de 39.857 selectores no nombraron exactamente su elemento, todos de esos tipos.
				</dd>
				<dd>
					Para un elemento dentro de un árbol shadow, <code>selector</code> se resuelve dentro de su
					shadow root, y <code>shadowHostSelectors</code> indica cómo llegar hasta él.
				</dd>
				<dd>
					Una excepción es una regla cuyo hallazgo <em>es</em> un elemento ausente.{" "}
					<code>page-title-present</code> informa de un <code>&lt;title&gt;</code> ausente con el
					selector de <code>&lt;head&gt;</code>, donde le corresponde estar (
					<code>&lt;html&gt;</code> sin <code>&lt;head&gt;</code>), y un <code>html</code> de{" "}
					<code>&lt;title&gt;(missing)&lt;/title&gt;</code>, que no está en la página.
				</dd>
				<dd>
					Ese <code>html</code> es una constante, así que la huella que alimenta se mantiene estable.
					Pero <strong>no lo trates como marcado real sin comprobar antes que la regla devolvió algo
					que existe</strong>.
				</dd>

				<dt><code>shadowHostSelectors</code></dt>
				<dd>
					Presente solo para un elemento dentro de un árbol shadow: los selectores de los shadow
					hosts que llevan hasta él, del más externo al más interno, cada uno resuelto en el árbol
					que lo contiene. Así,{" "}
					<code>document.querySelector(s[0]).shadowRoot.querySelector(s[1])…shadowRoot.querySelector(selector)</code>{" "}
					encuentra el elemento.
				</dd>
				<dd>
					Dos componentes con el mismo contenido dan el mismo <code>selector</code> y se distinguen
					aquí. Como <code>selector</code>, no forma parte de la identidad de un hallazgo.
				</dd>
				<dd>
					El <a href="/results-reports/html-report/">informe HTML</a>,{" "}
					<a href="/results-reports/sarif-report/">SARIF</a> (<code>logicalLocations</code>),{" "}
					<a href="/results-reports/junit-report/">JUnit</a> y las entradas de baseline muestran
					ambos como una sola ubicación: los hosts y luego el selector, unidos con{" "}
					<code>{" >>> "}</code> (<code>{"#card >>> img"}</code>).
				</dd>

				<dt><code>html</code></dt>
				<dd>
					Un fragmento de outer-HTML del elemento señalado, cortado a 2.000 caracteres. Úsalo para
					mostrar el elemento y, para un elemento dentro de un árbol shadow, léelo junto a{" "}
					<code>shadowHostSelectors</code>.
				</dd>
				<dd>
					Para <code>&lt;html&gt;</code>, <code>&lt;head&gt;</code> y <code>&lt;body&gt;</code>, que
					contienen la página entera, es solo la etiqueta de apertura (
					<code>&lt;html class="x"&gt;</code>), así que un hallazgo a nivel de página conserva su
					identidad cuando cambia el resto del contenido.
				</dd>

				<dt><code>structuralPath</code></dt>
				<dd>
					La ruta de índices de hermanos del elemento señalado, desde <code>documentElement</code>{" "}
					hasta él (por ejemplo, <code>[1, 0, 2]</code>). <code>[]</code> si el elemento{" "}
					<em>es</em> <code>documentElement</code>. <code>null</code> si no pudo determinarse, lo
					que incluye todo elemento dentro de un árbol shadow: usa ahí{" "}
					<code>shadowHostSelectors</code> y <code>selector</code>.
				</dd>
				<dd>
					Un mecanismo de identidad de elemento más robusto que <code>selector</code> por sí solo.
					Sobrevive a cambios en el DOM que una cadena de selector no soportaría (un cambio de id o
					de clase, por ejemplo), a costa de{" "}
					<strong>no poder usarse como un selector CSS real</strong>.
				</dd>

				<dt><code>summary</code></dt>
				<dd>
					Legible para humanos, ya localizado ("
					<span lang="en">This button has no accessible name.</span>"). El texto de la página que
					cita (un id, un rol, una etiqueta) se corta en 120 caracteres, y una lista que cita se
					detiene tras cinco elementos con <code>…</code>.
				</dd>
				<dd>
					Un decimal se escribe con el separador decimal del idioma del mensaje, no de su región:
					"2,85:1" en francés, alemán y español, "2.85:1" en inglés y japonés. Core 1.18.0 y
					posteriores.
				</dd>

				<dt><code>hint</code></dt>
				<dd>Guía de corrección legible para humanos, ya localizada.</dd>

				<dt><code>i18n</code></dt>
				<dd>
					Las claves de traducción originales detrás de <code>summary</code>/<code>hint</code>, por
					si quieres volver a renderizarlas tú mismo en otro idioma sin volver a ejecutar el
					análisis. <code>null</code> si la ocurrencia no usó i18n basado en claves.
				</dd>
				<dd>
					<code>params</code> conserva cada valor sin formatear, un decimal con punto (
					<code>ratio: "2.85"</code>, una cadena). <code>data.details</code> y <code>metrics</code>{" "}
					conservan números: solo el texto del mensaje sigue al idioma.
				</dd>

				<dt><code>data.visibilityFilter</code></dt>
				<dd>
					Presente en la mayoría de las ocurrencias: por qué el motor consideró este elemento
					elegible (o no) según el modelo de elegibilidad que usó la regla.
				</dd>
				<dd>
					<code>eligible</code> es ese resultado. No aparece en los hallazgos de nivel de página de{" "}
					<code>bypass-blocks-present</code>, <code>html-lang-attr-present</code> y{" "}
					<code>page-title-present</code>.
				</dd>
				<dd>
					<code>targetSet</code> indica qué modelo lo produjo: <code>'dom'</code> es la visibilidad
					de DOM/CSS en bruto, para la mayoría de las reglas; <code>'acc'</code> es la elegibilidad
					del árbol de accesibilidad. <code>accEligible</code> refleja <code>eligible</code> solo
					cuando <code>targetSet</code> es <code>'acc'</code>; en caso contrario es <code>null</code>
					. <code>reasons</code> es una lista de códigos de exclusión legibles por máquina cuando{" "}
					<code>eligible: false</code>.
				</dd>

				<dt><code>data.details</code></dt>
				<dd>
					Datos estructurados específicos de la regla (métricas calculadas, referencias resueltas).
					Son <strong>no normativos</strong>: útiles para construir una interfaz más rica o para
					depurar, pero nunca cambian lo que significan <code>outcome</code>/<code>severity</code>.
					La estructura varía según la regla; trátalo como contexto adicional de mejor esfuerzo, no
					como un contrato estable.
				</dd>
				<dd>
					La única excepción es <code>data.details.reasonCode</code>, que <strong>sí</strong> es
					estable. Identifica <em>cuál</em> de los hallazgos de una regla es este, y junto con{" "}
					<code>ruleId</code> y <code>html</code> forma la huella sobre la que se indexan los
					baselines y SARIF. Una regla puede ganar un código de motivo nuevo en una versión menor, o
					dividir uno según su causa; consulta{" "}
					<a href={`${core}/docs/API_STABILITY.md#finding-identity`}>
						<code>API_STABILITY.md</code>
					</a>
					.
				</dd>
				<dd>
					Algunos otros campos también son estables; ver{" "}
					<a href="#stable-detail-fields">Campos de detalle estables</a>. La página de cada regla
					enumera los campos que llevan sus hallazgos, en “Qué informa un hallazgo”.
				</dd>

				<dt><code>occurrenceOutcome</code></dt>
				<dd>
					A qué nivel pertenece esta ocurrencia, en una regla que clasificó sus hallazgos en un nivel{" "}
					<code>fail</code> (con confianza) y un nivel <code>cantTell</code> (que necesita revisión).
					Una regla que solo informa un nivel lo omite; el propio <code>outcome</code> del resultado
					es entonces el nivel de la ocurrencia.
				</dd>
				<dd>
					<code>occurrenceOutcome(check, occurrence)</code>, de <code>@surea11y/core</code>, da el
					nivel tal como lo lee cada generador de informes, en ambos casos. Da <code>'pass'</code>{" "}
					para una ocurrencia de una comprobación que se cumple, y para una ocurrencia marcada{" "}
					<code>'pass'</code> en una comprobación que falla o queda sin decidir. SARIF, JUnit, el
					informe HTML y las líneas base no cuentan esa ocurrencia como un fallo.
				</dd>
				<dd>
					Un <code>switch</code> exhaustivo sobre él necesita un caso <code>'pass'</code>. Antes de
					core 1.16.0 daba <code>null</code> para una ocurrencia de una comprobación que se cumple, y
					antes de la 1.18.0 el resultado de la comprobación para una ocurrencia marcada{" "}
					<code>'pass'</code>.
				</dd>
				<dd>
					El resultado siempre concuerda con los niveles, así que SARIF, JUnit, EARL y las líneas
					base dan una sola respuesta. Cualquier ocurrencia de nivel <code>fail</code> lo hace{" "}
					<code>fail</code>, y un <code>fail</code> cuyas ocurrencias son todas de nivel{" "}
					<code>cantTell</code> es <code>cantTell</code>. Con la política predeterminada, una regla
					manual nunca es <code>fail</code>.
				</dd>
				<dd>
					El motor resuelve una regla personalizada o de un pack que los devuelve en desacuerdo, y
					lee el nivel que da en cualquier caso (<code>'FAIL'</code> es <code>fail</code>).
					Cualquier otro valor (<code>'bogus'</code>) se descarta, de modo que la ocurrencia toma el
					resultado de la regla, y el <code>error</code> del resultado lo indica.
				</dd>
				<dd>
					Los generadores de informes leen un resultado guardado antes de que el motor hiciera esto
					con la misma regla, bajo la política que registra su <code>engineOptions</code>, y vuelven
					a calcular sus resultados agregados de WCAG a partir de lo que leen.
				</dd>

				<dt><code>uncertainty</code></dt>
				<dd>
					Por qué no se pudo decidir este hallazgo. Ver{" "}
					<a href="#uncertainty-codes">Códigos de incertidumbre</a> más abajo.
				</dd>

				<dt><code>lean</code></dt>
				<dd>
					Hacia dónde apunta este hallazgo sin decidir, cuando la página da indicios de ello. Ver{" "}
					<a href="#leans">Tendencias</a> más abajo.
				</dd>

				<dt><code>howToCheck</code></dt>
				<dd>
					Cómo responde una persona a este hallazgo sin decidir. Ver{" "}
					<a href="#how-to-check">Cómo comprobarlo</a> más abajo.
				</dd>

				<dt><code>severity</code>, <code>severityBasis</code>, <code>ruleSeverity</code></dt>
				<dd>
					La gravedad propia del hallazgo, en un hallazgo que falla o queda sin decidir de una regla
					que gradúa sus hallazgos, y cuál de los niveles de su regla cumple, con su motivo. Ausentes
					en los demás casos: el <code>severity</code> del resultado es entonces el del hallazgo. Ver{" "}
					<a href="#severity-and-confidence-values">Valores de severity y confidence</a> más abajo.
				</dd>
			</dl>

			<h3 id="stable-detail-fields">Campos de detalle estables</h3>
			<p>
				Además de <code>reasonCode</code>, estos campos de <code>data.details</code> son estables,
				para que un informe o un pack pueda saber qué tipo de texto, lista, widget, enlace o mensaje
				falló:
			</p>
			<ul>
				<li>
					los campos de tamaño y razón de un fallo de contraste: <code>metrics.ratio</code>,{" "}
					<code>metrics.threshold</code>, y <code>fontSizePx</code>, <code>fontSizePt</code>,{" "}
					<code>fontWeight</code>, <code>isBold</code> e <code>isLargeText</code> de{" "}
					<code>typography</code>;
				</li>
				<li>
					<code>element</code> en los hallazgos de <code>list-children-valid</code>,{" "}
					<code>parentElement</code> en los de <code>listitem-parent-valid</code> y{" "}
					<code>role</code> en los de <code>aria-role-name-present</code>;
				</li>
				<li>
					los mismos campos de <code>typography</code> en un hallazgo de{" "}
					<code>contrast-computable</code>, el texto cuyo contraste no se pudo calcular, con{" "}
					<code>isLargeText</code> según la definición de core: 24px, o 14pt y negrita (core 1.16.0 y
					posteriores);
				</li>
				<li>
					<code>linkKind</code> en los hallazgos de <code>link-name-quality</code> e{" "}
					<code>identical-links-same-purpose</code>, de qué está hecho el enlace:{" "}
					<code>text</code>, <code>image</code>, <code>composite</code> o <code>svg</code> (core
					1.16.0 y posteriores);
				</li>
				<li>
					<code>messageKind</code> en los hallazgos de <code>live-region-announcements</code>, el
					tipo de mensaje que la región declara llevar: <code>status</code>, <code>alert</code>,{" "}
					<code>log</code>, <code>progress</code> o <code>unknown</code>. Se lee de su rol y sus
					atributos de región viva, nunca de su texto (core 1.16.0 y posteriores);
				</li>
				<li>
					<code>data.details.evidenceState</code> (core 1.15.0 y posteriores), en un hallazgo que
					solo se ve en un estado en que la regla puso la página y del que la sacó antes de que el
					navegador pintara. Nombra ese estado: <code>text-spacing</code>, en los hallazgos de{" "}
					<code>text-spacing-content-loss</code> sobre texto cortado, superpuesto o con el
					desplazamiento bloqueado.
				</li>
			</ul>
			<p>
				<code>linkKind</code> y <code>messageKind</code> pueden ganar valores en una versión menor.
				Con <code>evidenceState</code>, una herramienta puede volver a poner la página en ese estado
				con <code>evidenceState()</code> y mostrar el hallazgo en imagen, como hacen los{" "}
				<code>.screenshots()</code> de los bindings.
			</p>

			<h3 id="uncertainty-codes">Códigos de incertidumbre</h3>
			<p>
				Un <code>cantTell</code> dice que el motor no decidió. <code>uncertainty</code> dice{" "}
				<strong>por qué</strong>, a partir de un vocabulario cerrado, para que un consumidor pueda
				ramificar según el motivo en lugar de analizar una cadena de resumen.
			</p>
			<p>
				Está presente solo en una ocurrencia de nivel <code>cantTell</code>: una de nivel{" "}
				<code>fail</code> estaría afirmando que la regla decidió y no decidió a la vez, así que el
				motor la omite. Una incertidumbre cuyo <code>code</code> no es uno de los códigos de abajo
				también se deja fuera, y el <code>error</code> de la regla nombra el código.
			</p>
			<DataTable
				label="Códigos de incertidumbre"
				rowKey="id"
				columns={[
					{ key: "code", label: "code", width: "20%" },
					{ key: "meaning", label: "Significado", wrap: true, width: "40%" },
					{ key: "shape", label: "Forma típica", wrap: true },
				]}
				rows={uncertaintyRows}
			/>
			<p>
				<code>needed</code> indica, en una frase, qué resolvería la cuestión: lo que un revisor
				tiene que ir a comprobar. <code>evidence</code> lleva lo que la regla <em>sí</em> llegó a
				establecer, para que el revisor parta del trabajo del motor en lugar de repetirlo. Su
				estructura es específica de cada regla y, como <code>data.details</code>, no es un contrato
				estable.
			</p>
			<p>
				El <code>code</code> sí es estable. Pueden añadirse códigos nuevos en una versión menor,
				pero uno existente no cambia de significado. Ramifica según los códigos que conoces y{" "}
				<strong>trata uno no reconocido como «necesita revisión» en lugar de como un error</strong>.
			</p>
			<p>
				Toda regla automática que puede devolver <code>cantTell</code> lleva esto, y una prueba
				mantiene esa línea para que no pueda llegar una nueva sin ello. El código{" "}
				<code>out-of-scope</code> lo adjunta el motor, no una regla, en las mismas ocurrencias que
				producen un <code>wcagVersionScope</code> a nivel de resultado.
			</p>
			<p>
				Las reglas manuales no lo llevan: <code>judgement-required</code> ya es lo que significa{" "}
				<code>type: "manual"</code>, así que repetirlo por ocurrencia no diría nada que el resultado
				no diga ya.
			</p>

			<h3 id="leans">Tendencias</h3>
			<p>
				Un <code>cantTell</code> puede apuntar igualmente hacia un lado. <code>lean</code> indica
				hacia cuál, cuando la página da indicios de ello.{" "}
				<strong>El resultado sigue siendo <code>cantTell</code></strong>: una tendencia es un
				consejo, no un veredicto, y nada de lo que lee resultados o niveles cambia por ella.
			</p>
			<dl>
				<dt><code>toward</code></dt>
				<dd>La respuesta que los indicios hacen probable.</dd>

				<dt><code>why</code></dt>
				<dd>Cuáles son los indicios.</dd>

				<dt><code>signals</code></dt>
				<dd>
					Los hechos que leyó la regla, cada uno con un nombre en kebab-case y un valor simple, para
					que una herramienta pueda mostrarlos o ponderarlos.
				</dd>

				<dt><code>caution</code></dt>
				<dd>
					Qué podría hacer que la tendencia se equivoque, cuando no queda claro por{" "}
					<code>uncertainty.needed</code>.
				</dd>

				<dt><code>measured</code></dt>
				<dd>
					Presente cuando una tendencia se ha contado frente a al menos cinco casos de respuesta
					conocida: cuántas veces acertó (<code>agreed</code>) de cuántas (<code>cases</code>), de
					qué corpus salieron (<code>corpus</code>, con la fecha en que se leyó) y qué versión de
					core los contó (<code>coreVersion</code>).
				</dd>

				<dt><code>i18n</code></dt>
				<dd>
					Las claves y parámetros de <code>why</code> y <code>caution</code>, como hace el{" "}
					<code>i18n</code> de una ocurrencia con <code>summary</code> y <code>hint</code>.{" "}
					<code>why</code> y <code>caution</code> en sí están en el idioma del análisis.
				</dd>
			</dl>
			<p>
				<a href={`${core}/docs/LEANS.md`}><code>LEANS.md</code></a> es la guía para quienes leen
				informes y construyen herramientas: qué hallazgos tienen tendencia y por qué, cómo se mide
				una tendencia y hasta qué punto fiarse de ella.
			</p>
			<p>
				<code>lean</code> solo está presente donde la regla tiene indicios.{" "}
				<strong>Su ausencia también es información</strong>: solo una persona puede juzgar este
				caso. Igual que <code>uncertainty</code>, solo está presente en una ocurrencia de nivel{" "}
				<code>cantTell</code>. El motor la descarta en una ocurrencia decidida. Descarta una mal
				formada (un <code>toward</code> distinto de <code>pass</code> o <code>fail</code>, o sin{" "}
				<code>why</code>) sin tocar el hallazgo.
			</p>
			<p>
				Los recuentos de <code>measured</code> son por regla, código de motivo y dirección, a partir
				de los casos de prueba de las W3C ACT Rules. El motor los lleva consigo, así que un resultado
				de cualquier punto de entrada los tiene. Una tendencia nunca contada, o contada en menos
				casos, no lo tiene; no hay ningún número de confianza. Ninguna lo tiene todavía: el primer
				recuento, en jsdom, vio 9 tendencias, ninguna en cinco casos.
			</p>
			<p>
				El propio motor da tendencia a un hallazgo. Una regla mapeada únicamente a un criterio que
				la versión de WCAG objetivo eliminó, o que las erratas de 2023 consideran satisfecho, tiende
				a <code>pass</code> junto a su incertidumbre <code>out-of-scope</code>.
			</p>
			<p>
				<code>reviewGroupOf(check, occurrence)</code>, de <code>@surea11y/core</code>, indica a qué
				grupo de una revisión va una ocurrencia: <code>'fail'</code>, <code>'leanFail'</code>,{" "}
				<code>'leanPass'</code> u <code>'open'</code> (solo una persona puede juzgarla). Son los
				grupos del <a href="/results-reports/html-report/">informe HTML</a>.{" "}
				<code>leaningFailures(result, {"{ wcagOnly }"})</code> enumera los hallazgos que tienden a
				fallo, los que cuenta una puerta con <code>leanFailAs</code> (
				<a href="/results-reports/junit-report/#options">JUnit</a>,{" "}
				<a href="/results-reports/sarif-report/#options">SARIF</a>).
			</p>
			<p>
				Llegan tendencias nuevas en versiones menores, regla a regla, y una tendencia puede
				retirarse si la medición muestra que se equivoca demasiado a menudo. Trata una tendencia
				como un consejo que puede estar o no,{" "}
				<strong>nunca como parte de la identidad de un hallazgo</strong>. No entra en la huella.
			</p>
			<p>
				El mapeo de un estándar dirige los hallazgos por su <code>data.details</code> (ver{" "}
				<a href="/configuration/packs/#sending-findings-to-requirements">Enviar hallazgos a requisitos</a>),
				y una tendencia queda fuera de él. Así que <code>skip-link</code> copia ahí también la
				dirección de su tendencia: <code>data.details.lean</code> es <code>fail</code> o{" "}
				<code>pass</code>, lo mismo que <code>lean.toward</code>, y no aparece cuando el hallazgo no
				tiene tendencia. Core 1.16.0, estable desde la 1.18.0.
			</p>
			<p>
				El campo es estable. En qué hallazgos tiene tendencia <code>skip-link</code>, y hacia dónde,
				aún puede cambiar en una versión menor, como cualquier tendencia.
			</p>

			<h3 id="how-to-check">Cómo comprobarlo</h3>
			<p>
				Un <code>cantTell</code> le pasa una pregunta a una persona. <code>howToCheck</code> le dice
				cómo responderla:
			</p>
			<dl>
				<dt><code>steps</code></dt>
				<dd>
					Unas pocas acciones en orden, empezando por el elemento que nombra el hallazgo (“Ve con Tab
					hasta el elemento.”, “Observa si el indicador de foco se queda en él.”).
				</dd>

				<dt><code>passWhen</code></dt>
				<dd>Lo que ve si cumple.</dd>

				<dt><code>failWhen</code></dt>
				<dd>Lo que ve si falla, nombrando el criterio que incumple.</dd>
			</dl>
			<p>
				Core los tiene para cada código de motivo de cada regla de core que puede devolver{" "}
				<code>cantTell</code>. Se guardan con los{" "}
				<a href="/conformance/procedures/">Procedimientos de prueba</a> de core y se publican como
				los diccionarios de revisión (<code>{"@surea11y/core/review/<locale>"}</code>). Cada
				ocurrencia de nivel <code>cantTell</code> recibe la entrada de su código, en el idioma del
				análisis. El hallazgo de una variante (<code>variantOf</code>) recibe los de su regla base
				cuando no tiene propios.
			</p>
			<p>
				Una regla de un pack también puede escribirlos, en inglés, y los diccionarios de su pack
				pueden traducirlos (ver{" "}
				<a href="/configuration/packs/#review-steps">Cómo comprueba una persona un cantTell</a>). Sus
				hallazgos los reciben cuando se conocen los packs, como los conocen{" "}
				<code>runDomRulesInPage</code> con <code>engineOptions.packs</code> y{" "}
				<code>addHowToCheck(result, {"{ packs }"})</code>.
			</p>
			<p>
				<code>howToCheck</code> no aparece en una ocurrencia decidida, en el hallazgo de una regla
				personalizada, en el de una que reemplaza a otra (una regla personalizada o de un pack en{" "}
				<code>overriddenBuiltinIds</code>), ni en el de una regla de un pack que no escribe ninguno.
			</p>
			<p>
				<strong>Los pasos se añaden después del análisis, en Node, no los añade el motor en la
				página.</strong> El motor se inyecta en cada página y frame que abre un análisis, y no le
				sirven de nada mil frases que ninguna regla lee.
			</p>
			<p>
				<code>runDomRulesInPage</code> los añade a su resultado. Un resultado de{" "}
				<code>runa11yCoreInPage</code> ejecutado en una página (el de un binding, el de una
				extensión) vuelve sin ellos. <code>addHowToCheck(result)</code> devuelve una copia con
				ellos, y <code>howToCheckFor(ruleId, reasonCode, locale)</code> da los de un hallazgo.
				Ambos leen del disco los diccionarios de revisión de core, así que necesitan Node.
			</p>
			<p>
				Un binding cuyo código se ejecuta en un navegador (Cypress) llama a{" "}
				<code>applyHowToCheck(result, {"{ en, fr }"})</code> de{" "}
				<code>@surea11y/core/how-to-check</code>, con los diccionarios que importa de{" "}
				<code>{"@surea11y/core/review/<locale>"}</code>, y obtiene los mismos pasos.{" "}
				<a href={`${core}/docs/BINDING_AUTHORS_GUIDE.md`}><code>BINDING_AUTHORS_GUIDE.md</code></a>{" "}
				muestra cómo lo hace un binding.
			</p>
			<p>
				El <a href="/results-reports/html-report/">informe HTML</a> (<code>renderHtmlReport</code>)
				los añade en Node a un resultado que llega sin ellos. En el navegador (
				<code>surea11y.report.js</code>) muestra los que lleva el resultado.
			</p>
			<p>
				Una herramienta que muestra un resultado en otro idioma que el del análisis pasa{" "}
				<code>{"{ locale }"}</code> a <code>addHowToCheck</code> o <code>applyHowToCheck</code>:{" "}
				<code>{"addHowToCheck(result, { locale: 'de' })"}</code>, o una lista de locales, la
				preferida primero. Los pasos se dan en ese idioma, incluidos los que ya estaban, con inglés
				para cualquier paso que le falte al locale. <code>renderHtmlReport</code> no lo admite.
			</p>
			<p>
				Los pasos dan por hecho un navegador, sus herramientas de desarrollo (el árbol de
				accesibilidad), un teclado y, en algunos casos, un lector de pantalla. A diferencia de{" "}
				<code>uncertainty.needed</code>, que dice en una frase qué resolvería la cuestión, ellos
				dicen cómo resolverla. Como una tendencia, son una guía, no parte de la identidad de un
				hallazgo, y su redacción puede mejorar en cualquier versión.
			</p>
			<p id="steps-that-name-the-case">
				<strong>Pasos que nombran el caso.</strong> Un paso, <code>passWhen</code> o{" "}
				<code>failWhen</code> puede nombrar lo que encontró su hallazgo (core 1.15.0 y posteriores).{" "}
				<code>{"{{name|text}}"}</code> se lee como el valor del hallazgo para <code>name</code>, de
				sus <code>i18n.params</code> o de sus <code>data.details</code>, y como <code>text</code>{" "}
				cuando no tiene ninguno.
			</p>
			<p>
				Así, un paso “Open the popup, which aria-haspopup says is a {"{{expectedRole|menu}}"}” se
				lee “…is a listbox” en un hallazgo cuyos detalles dan <code>expectedRole: 'listbox'</code>.
				Se lee “…is a menu” en <code>howToCheckFor</code>, que no tiene hallazgo, y en una página de
				procedimientos.
			</p>
			<p>
				Un valor es una línea de 120 caracteres como máximo, y viene de la página: muéstralo como
				texto, como hace el informe HTML.{" "}
				<code>howToCheckFor(ruleId, code, locale, {"{ values }"})</code> los rellena con los valores
				dados.
			</p>
			<p>
				<strong>Las palabras propias de un estándar.</strong> El estándar de un pack puede dar sus
				propios pasos para un código de una regla de core (<code>standard.review</code>). Un
				hallazgo por el que solo preguntan los perfiles del estándar los lee en lugar de los de
				core, en inglés, así que la pregunta de un análisis de WAI-ARIA nombra WAI-ARIA, no WCAG
				4.1.2. Cuando también pregunta un perfil de WCAG, en un análisis de varios, el hallazgo lee
				los de core.
			</p>

			<h3 id="questions-asked-once">Preguntas que se hacen una sola vez</h3>
			<p>
				Muchos hallazgos sin decidir pueden hacer una misma pregunta: cuarenta enlaces llamados "<span lang="en">Read more</span>" preguntan una vez si sirven para lo mismo. <code>questionGroups(result)</code> los agrupa (core 1.21 y posteriores):
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"const { questionGroups } = require('@surea11y/core');",
					"",
					"for (const q of questionGroups(result)) {",
					"  console.log(q.ruleId, q.reviewGroup, `${q.occurrences.length} element(s)`);",
					"}",
				]}
			/>
			<p>
				Cada grupo es <code>{"{ ruleId, reasonCode, reviewGroup, occurrences, frame? }"}</code>. Cada hallazgo sin decidir está en un solo grupo, y el resultado en sí no cambia. El informe HTML cuenta así sus preguntas.
			</p>
			<p>
				Una respuesta suele valer para todo el grupo, pero no siempre: un icono puede decorar en un sitio y tener significado en otro. Permite que quien revisa abra un grupo y responda por separado sobre un elemento.
			</p>

			<h3 id="checks-as-tasks">Comprobaciones por tareas</h3>
			<p>
				Una página con 28 imágenes puede preguntar 28 veces si el texto de una imagen es correcto. <code>reviewTasks(result)</code> convierte las preguntas en una lista corta (core 1.22 y posteriores). Las comprobaciones de imágenes y de contraste van en seis tareas como máximo, y todo lo demás en una entrada por regla y tendencia:
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"const { reviewTasks } = require('@surea11y/core');",
					"",
					"for (const { task, ruleId, questions, complete } of reviewTasks(result)) {",
					"  const elements = questions.reduce((n, q) => n + q.occurrences.length, 0);",
					"  console.log(task || ruleId, `${elements}${complete ? '' : ' or more'} element(s)`);",
					"}",
				]}
			/>
			<p>
				Cada entrada es <code>{"{ task, ruleId, reviewGroup, questions, complete }"}</code>, y <code>questions</code> contiene grupos como los que da <code>questionGroups</code>. El resultado en sí no cambia.
			</p>
			<ul>
				<li><code>task</code> nombra el tipo de comprobación, como <code>images-described</code> o <code>text-over-image</code>. Es <code>null</code> en la entrada propia de una regla, que <code>ruleId</code> nombra.</li>
				<li>Cada elemento sigue necesitando su propia respuesta, así que muestra cuántos contiene una entrada.</li>
				<li><code>complete</code> es <code>false</code> cuando una regla enumeró solo parte de sus hallazgos.</li>
			</ul>
			<p>
				Las seis tareas están en <a href="https://github.com/SureA11y/core/blob/main/docs/OUTPUT_SCHEMA.md#checks-as-tasks"><code>OUTPUT_SCHEMA.md</code></a> (en GitHub, en inglés).
			</p>

			<h2 id="composite-result">Un resultado compuesto (<code>rulesResults[i]</code>)</h2>
			<p>
				Los compuestos agregan varias reglas atómicas en un solo criterio de éxito de WCAG (por
				ejemplo, <code>wcag-1.1.1-non-text-content</code> agrega 21 reglas atómicas). Con el perfil
				de un estándar que tiene resultados agregados propios, también están esos, con la redacción
				del estándar como <code>title</code> y su nombre como <code>meta.standard</code>. La
				estructura es la misma que la de un resultado de comprobación, con un{" "}
				<code>data.details</code> específico de compuestos:
			</p>
			<CodeBlock
				lines={[
					"{",
					'  ruleId: string,              // e.g. "wcag-1.1.1-non-text-content"',
					'  outcome: "pass" | "fail" | "cantTell" | "notApplicable",',
					"  severity, confidence, type, title, description, meta, engineOptions, schemaVersion,  // as on a check result, except that",
					"                                // meta.normativeMappings names the criterion in a shorter form:",
					"                                // { standard, requirement, level }",
					"  occurrences: [],              // always empty — composites are rollups, not element-level findings",
					"  data: {",
					"    details: {",
					'      reasonCode: string,       // e.g. "composite.rollup.fail.anyFail"',
					"      standard?: string,        // a standard's own rollup only, with version and criterion",
					"      version?: string,",
					"      criterion?: string,",
					"      checksIds: string[],      // every atomic ruleId it rolls up, custom rules mapped to its criteria included",
					"      customChecksIds?: string[], // the custom rules among them; absent when none",
					"      restatesWcag?: string[],  // a standard's rollup that restates WCAG criteria (applicability: 'wcag'): those criteria",
					"      partial?: true,           // a standard's requirement its rules don't check in full (partial: true)",
					"      contributors: Array<{ testId: string, outcome: string, severity?: string | null, custom?: true, notSelected?: true,",
					"                            byReasonCode?: true, checkOutcome?: string, requirements?: string[] }>,",
					"      metrics: { failCount, cantTellCount, notApplicableCount, passCount, missingCount }",
					"    }",
					"  }",
					"}",
				]}
			/>
			<p>La precedencia de la agregación es determinista, en este orden:</p>
			<ol>
				<li>
					<strong>Cualquier contribuyente <code>fail</code> → compuesto <code>fail</code>.</strong>
				</li>
				<li>
					Si no, <strong>cualquier <code>cantTell</code>, o una regla contribuyente que no se
					ejecutó en absoluto (<code>missingCount &gt; 0</code>) → compuesto{" "}
					<code>cantTell</code></strong>.
				</li>
				<li>
					Si no, <strong>todos los contribuyentes <code>notApplicable</code> → compuesto{" "}
					<code>notApplicable</code></strong>, donde las reglas encuentran todos los casos a los
					que se aplica el criterio, y <code>cantTell</code> (<code>partialCoverage</code>) en caso
					contrario.
				</li>
				<li>
					Si no, <strong><code>pass</code></strong>, donde las reglas comprueban todo lo que pide el
					criterio, y <code>cantTell</code> (<code>partialCheck</code>) en caso contrario.
				</li>
			</ol>
			<p>
				<strong>Todavía no hay ningún criterio de WCAG catalogado como comprobado por completo, así
				que ningún resultado agregado de WCAG da <code>pass</code>.</strong> Consulta{" "}
				<a href="/conformance/wcag-mapping/">Mapeo de conformidad con WCAG</a> para ver qué implica
				esto en una afirmación de conformidad global.
			</p>
			<p>
				El resultado agregado propio de un estándar puede juzgar una regla por sus hallazgos en lugar
				de entera (ver <a href="/configuration/packs/">Packs</a>). Su contribuyente indica entonces{" "}
				<code>byReasonCode: true</code>. <code>outcome</code> es el resultado de la regla en este
				resultado agregado (un <code>fail</code> cuyos hallazgos pertenecen todos a otro sitio es
				aquí un <code>pass</code>), y <code>checkOutcome</code> el propio de la regla.
			</p>
			<p>
				Cuando los hallazgos que cuentan para el resultado agregado indican a cuál de sus requisitos
				pertenecen, <code>requirements</code> los enumera. El <code>meta.normativeMappings</code>{" "}
				del resultado agregado nombra entonces esos para esa regla, no todos los requisitos que
				comprueba la regla.
			</p>
			<p>
				Las reglas de un resultado agregado de WCAG son su propia lista y cada regla de{" "}
				<code>engineOptions.customRules</code> que se ejecutó y se asocia a uno de sus criterios
				(mediante <code>meta.wcagSc</code> o una entrada de WCAG en{" "}
				<code>meta.normativeMappings</code>). Estas se marcan con <code>custom: true</code> entre los
				contribuyentes y se enumeran en <code>customChecksIds</code>, para que un lector vea cuándo
				una regla personalizada decidió el resultado. Los resultados agregados propios de un estándar
				conservan sus listas.
			</p>
			<p id="partly-checked">
				<strong>Un criterio comprobado en parte.</strong> Un análisis que nombra reglas en lugar de
				criterios (<code>{"includeRuleIds: ['link-name-present']"}</code>) también recibe los
				resultados agregados de los criterios que comprueban esas reglas, cuando la selección no los
				selecciona por sí misma (ver{" "}
				<a href="/configuration/engine-options/#which-criteria-a-scan-reports">Qué criterios informa un análisis</a>
				).
			</p>
			<p>
				La precedencia anterior los decide como a cualquier otro: una regla que falla hace fallar el
				criterio, y las reglas que el análisis no seleccionó impiden que pase. Cada una de ellas es
				un contribuyente con <code>outcome: "missing"</code> y <code>notSelected: true</code>,
				contado en <code>missingCount</code>.
			</p>
			<p>
				Cuando son lo que hace <code>cantTell</code> al resultado agregado, su{" "}
				<code>reasonCode</code> es <code>composite.rollup.cantTell.notSelectedChild</code>, y el{" "}
				<a href="/results-reports/html-report/">informe HTML</a> dice «Comprobado en parte: 1 de 2
				comprobaciones no se seleccionó para este análisis».{" "}
				<code>composite.rollup.cantTell.missingChild</code> significa una regla que no se ejecutó por
				otro motivo, como una que excluye el perfil (<code>engine.profileExcludes</code>), que nunca
				se marca como <code>notSelected</code>.
			</p>
			<DataTable
				label="Códigos de motivo de los resultados agregados"
				rowKey="id"
				columns={[
					{ key: "code", label: "reasonCode", width: "40%" },
					{ key: "outcome", label: "Resultado", width: "16%" },
					{ key: "when", label: "Cuándo", wrap: true },
				]}
				rows={rollupReasonRows}
			/>

			<h2>Valores de outcome</h2>
			<DataTable
				label="Valores de outcome"
				rowKey="id"
				columns={[
					{ key: "outcome", label: "Resultado", width: "16%" },
					{ key: "meaning", label: "Significado", wrap: true },
					{ key: "manual", label: '¿Puede aparecer en type: "manual"?', width: "22%" },
				]}
				rows={outcomeRows}
			/>
			<p>
				En las reglas integradas de core, <code>fail</code> es, de forma intencional, el outcome más
				estrecho y de mayor exigencia: reservado para violaciones deterministas y normativas;{" "}
				<strong>la persecución de cobertura de reglas nunca debe diluir esto</strong>.
			</p>

			<h2 id="severity-and-confidence-values">Valores de severity y confidence</h2>
			<h3 id="severity-scale">La escala de gravedad</h3>
			<p>
				Una sola escala sirve para todas las reglas, de modo que los hallazgos de reglas distintas se
				pueden ordenar entre sí. La gravedad de un hallazgo es su impacto en una persona que depende
				de lo que comprueba la regla, si el hallazgo es real.
			</p>
			<p>
				No es lo segura que está la regla (eso es <code>confidence</code>), ni el esfuerzo de
				corregirlo, ni cuántos elementos lo comparten, ni el nivel WCAG del criterio.
			</p>
			<DataTable
				label="La escala de gravedad"
				rowKey="id"
				columns={[
					{ key: "severity", label: "Gravedad", width: "18%" },
					{ key: "impact", label: "Impacto", wrap: true },
				]}
				rows={severityRows}
			/>
			<p>
				La misma pérdida tiene la misma gravedad en todas las reglas. Cuando dos niveles están
				cerca, se elige el que corresponde al grupo de personas más afectado: lectores de pantalla,
				teclado, baja visión o discapacidad cognitiva.
			</p>
			<p>
				Un hallazgo cuya pérdida la regla no pudo medir, como un texto que no leyó, toma el peor
				nivel de la regla. Si una pérdida es real o no lo dice <code>cantTell</code>, no la
				gravedad.
			</p>

			<h3 id="severity-per-finding">Una gravedad por hallazgo</h3>
			<p>
				Todas las reglas de core gradúan sus hallazgos, y una regla de un pack o personalizada
				puede hacerlo. Cada hallazgo que falla o queda sin decidir lleva entonces su propio{" "}
				<code>severity</code> y un <code>severityBasis</code>: el nivel que cumple (
				<code>key</code>) y por qué ese nivel tiene esa gravedad (<code>why</code>, en el idioma del
				análisis). La página de cada regla enumera sus niveles en «Gravedad».
			</p>
			<p>
				El <code>severity</code> del resultado es el más alto entre los hallazgos de su propio nivel
				de resultado: sus fallos, o sus preguntas cuando ninguno falla. Una regla compuesta toma el
				más alto de sus reglas. Así, en una página, la gravedad de un resultado puede ser menor que
				la predeterminada de su regla.
			</p>
			<ul>
				<li>
					<code>text-spacing-content-loss</code> da <code>moderate</code> a una línea recortada solo
					al final de su última palabra, y <code>serious</code> a cualquier otro texto perdido.
				</li>
				<li>
					<code>contrast-minimum</code> da <code>moderate</code> al texto desde 3:1 hasta su umbral,
					y <code>serious</code> por debajo de 3:1.
				</li>
			</ul>
			<p>
				Una regla que enumera como mucho cierto número de hallazgos cuenta también los que dejó
				fuera en la gravedad del resultado. <code>occurrenceSeverity(check, occurrence)</code>, de{" "}
				<code>@surea11y/core</code>, lee la gravedad de un hallazgo tanto si su regla los gradúa
				como si no. <code>leaningFailures</code> da a cada uno su <code>severity</code>.
			</p>
			<p>
				El catálogo de reglas enumera los niveles de cada regla (los <code>severities</code> de{" "}
				<code>getChecksCatalog()</code>), así que una herramienta puede mostrarlos sin analizar.
				Qué reglas gradúan sus hallazgos, y con qué criterio, puede cambiar en una versión menor. El{" "}
				<code>key</code> de un nivel mantiene su significado; la redacción de <code>why</code> puede
				mejorar en cualquier versión.
			</p>

			<h3 id="severity-and-confidence">Los dos campos</h3>
			<dl>
				<dt><code>severity</code></dt>
				<dd>
					<code>minor</code> &lt; <code>moderate</code> &lt; <code>serious</code> &lt;{" "}
					<code>critical</code>: el impacto en una persona, según la escala anterior, independiente
					de <code>confidence</code>.
				</dd>
				<dd>
					Un perfil puede dar a una regla otra gravedad (el <code>severity</code> de un perfil en un
					estándar o en la lista de comprobación de un pack). Bajo ese perfil, el resultado y cada
					hallazgo muestran la del perfil, y conservan la propia de la regla como{" "}
					<code>ruleSeverity</code> (presente solo entonces), que el <code>severityBasis</code> del
					hallazgo explica. Los resultados agregados toman la del perfil.
				</dd>
				<dd>
					En un análisis de varios perfiles, es la gravedad más alta que le da a la regla cualquier
					perfil que la hace fallar o pregunta por ella (la más alta de todas cuando ninguno lo hace),
					sea cual sea el orden en que se enumeran los perfiles.
				</dd>

				<dt><code>confidence</code></dt>
				<dd>
					<code>low</code> &lt; <code>medium</code> &lt; <code>high</code>: cuán seguro está el motor
					de que un veredicto <code>fail</code>/<code>cantTell</code> es correcto.
				</dd>
			</dl>
			<p>
				Ambos son metadatos informativos para priorizar; ninguno cambia el significado de{" "}
				<code>outcome</code>.
			</p>
			<p>
				<strong>Un <code>fail</code> no siempre tiene <code>confidence: "high"</code>, y eso no es
				una contradicción.</strong> El outcome describe el procedimiento de decisión: resolvió la
				cuestión sin adivinar. <code>confidence</code> describe el modelo contra el que se tomó esa
				decisión.
			</p>
			<p>
				Un puñado de reglas automáticas deciden de forma determinista contra algo que en sí mismo es
				una aproximación: las tablas curadas de roles WAI-ARIA, los mapeos de roles nativos, un árbol
				de accesibilidad inferido a partir de marcado estático. Devuelven <code>medium</code>:
			</p>
			<ul>
				<li><code>aria-required-children</code></li>
				<li><code>aria-prohibited-children</code></li>
				<li><code>aria-required-parent</code></li>
				<li><code>aria-allowed-attr</code></li>
				<li><code>form-control-programmatic-label-present</code></li>
				<li><code>identical-iframes-same-purpose</code></li>
				<li><code>svg-image-text-alternative-present</code></li>
				<li><code>target-size-minimum</code></li>
				<li><code>text-spacing-content-loss</code></li>
			</ul>
			<p>
				<code>confidence</code> está presente en todo resultado, así que un consumidor que solo
				quiera los fallos más seguros puede filtrar directamente por él.{" "}
				<code>policy.allowedConfidence</code> no hará eso por ti: un valor no permitido se sustituye
				por el <code>defaultConfidence</code> propio de la regla en lugar de cambiar el outcome
				(consulta <a href={`${core}/docs/POLICY.md`}><code>POLICY.md</code></a>).
			</p>

			<h2>Ejemplo resuelto</h2>
			<p>
				Analizando <code>&lt;img src="logo.png"&gt;</code> (sin <code>alt</code>) y{" "}
				<code>&lt;button&gt;&lt;/button&gt;</code> (sin nombre accesible), limitado a esas dos
				reglas mediante <code>runOnly: {"{ includeRuleIds: [...] }"}</code> (ver{" "}
				<a href="/configuration/engine-options/">Opciones del motor</a>). Un array simple de ids de
				regla hace lo mismo, en core 1.10.0 y posteriores.
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"const result = runDomRulesInPage(",
					"  'https://example.test/',",
					"  null,",
					"  {},",
					"  { includeRuleIds: ['img-alt-present', 'button-name-present'] }",
					");",
				]}
			/>
			<CodeBlock
				lang="json"
				lines={[
					"{",
					'  "engine": {',
					'    "tag": "a11ycore",',
					'    "version": "1.22.1",',
					'    "schemaVersion": "1.0.0",',
					'    "locale": { "requested": "en", "resolved": "en", "reason": "ok" },',
					'    "wcagVersion": "2.2",',
					'    "environment": { "layout": false }',
					"  },",
					'  "url": "https://example.test/",',
					'  "title": "Example",',
					'  "timestamp": null,',
					'  "perfStats": null,',
					'  "contextSelector": null,',
					'  "contextMatch": null,',
					'  "checksResults": [',
					"    {",
					'      "ruleId": "button-name-present",',
					'      "outcome": "fail",',
					'      "severity": "serious",',
					'      "confidence": "high",',
					'      "type": "automatic",',
					'      "occurrences": [',
					"        {",
					'          "selector": "html > body > button",',
					'          "html": "<button></button>",',
					'          "structuralPath": [1, 1],',
					'          "summary": "This button has no accessible name.",',
					'          "hint": "Give the button visible text, or name it with aria-label, so screen reader users know what it does.",',
					'          "data": {',
					'            "visibilityFilter": { "eligible": true, "reasons": [], "targetSet": "acc", "accEligible": true },',
					'            "details": { "reasonCode": "name_missing" }',
					"          }",
					"        }",
					"      ]",
					"    },",
					"    {",
					'      "ruleId": "img-alt-present",',
					'      "outcome": "fail",',
					'      "severity": "serious",',
					'      "confidence": "high",',
					'      "type": "automatic",',
					'      "occurrences": [',
					"        {",
					'          "selector": "html > body > img",',
					'          "html": "<img src=\\"logo.png\\">",',
					'          "structuralPath": [1, 0],',
					'          "summary": "This <img> has no alt attribute.",',
					'          "hint": "Add an alt attribute that says what the image shows, or alt=\\"\\" if the image is purely decorative.",',
					'          "data": {',
					'            "details": { "reasonCode": "TEXT_ALTERNATIVE_MISSING" },',
					'            "visibilityFilter": { "eligible": true, "reasons": [], "targetSet": "acc", "accEligible": true }',
					"          }",
					"        }",
					"      ]",
					"    }",
					"  ],",
					'  "rulesResults": [',
					"    {",
					'      "ruleId": "wcag-1.1.1-non-text-content",',
					'      "outcome": "fail",',
					'      "severity": "serious",',
					'      "title": "Non-text content: text alternatives",',
					'      "occurrences": [],',
					'      "data": {',
					'        "details": {',
					'          "reasonCode": "composite.rollup.fail.anyFail",',
					'          "checksIds": ["area-alt-present", "img-alt-decorative", "img-alt-quality", "..."],',
					'          "contributors": [',
					'            { "testId": "area-alt-present", "outcome": "missing", "notSelected": true },',
					'            "...",',
					'            { "testId": "img-alt-present", "outcome": "fail", "severity": "serious" },',
					'            "..."',
					"          ],",
					'          "metrics": { "failCount": 1, "cantTellCount": 0, "notApplicableCount": 0, "passCount": 0, "missingCount": 20 }',
					"        }",
					"      }",
					"    },",
					"    {",
					'      "ruleId": "wcag-4.1.2-name",',
					'      "outcome": "fail",',
					'      "severity": "serious",',
					'      "title": "Name, role, value: accessible name",',
					'      "occurrences": [],',
					'      "data": {',
					'        "details": {',
					'          "reasonCode": "composite.rollup.fail.anyFail",',
					'          "metrics": { "failCount": 1, "cantTellCount": 0, "notApplicableCount": 0, "passCount": 0, "missingCount": 23 }',
					"        }",
					"      }",
					"    }",
					"  ],",
'  "overriddenBuiltinIds": [],',
					'  "skippedCustomRules": []',
					"}",
				]}
			/>
			<p>
				Recortado por legibilidad. El resultado real también incluye <code>title</code>,{" "}
				<code>description</code>, <code>i18n</code>, <code>meta</code>, <code>engineOptions</code>{" "}
				y <code>schemaVersion</code> en cada entrada, según la estructura completa mostrada arriba, y
				cada contribuyente de cada resultado agregado.
			</p>
			<p>
				<code>rulesResults</code> contiene los criterios que comprueban las dos reglas nombradas:
				1.1.1 para <code>img-alt-present</code> y 4.1.2 para <code>button-name-present</code>, cada
				uno <code>fail</code> porque su regla falló. Las demás reglas de esos criterios no se
				seleccionaron, así que son <code>missing</code> con <code>notSelected: true</code>. Sin una
				regla que falle, los criterios serían <code>cantTell</code> (<code>notSelectedChild</code>),{" "}
				<a href="#partly-checked">comprobados en parte</a>. El <code>rollupIds</code> de cada
				resultado de comprobación nombra su resultado agregado.
			</p>
		</>
	);
}
