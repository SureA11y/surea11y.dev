import React from "react";
import { CodeBlock } from "./design-system/core/CodeBlock.jsx";
import { DataTable } from "./design-system/data/DataTable.jsx";

const core = "https://github.com/SureA11y/core/blob/main";
const pack = "https://github.com/SureA11y/pack-en301549#readme";
const ariaPack = "https://github.com/SureA11y/pack-wai-aria";
const aria = "https://www.w3.org/TR/wai-aria-1.2/";

const ariaRequirementRows = [
	{ id: "name-required", req: <code>name-required</code>, title: <a href={`${aria}#namecalculation`}>Los roles que requieren un nombre accesible lo tienen</a> },
	{ id: "roles", req: <code>roles</code>, title: <a href={`${aria}#roles`}>Los roles son concretos y vigentes</a> },
	{ id: "required-states", req: <code>required-states</code>, title: <a href={`${aria}#requiredState`}>Los estados y propiedades requeridos están presentes</a> },
	{ id: "supported-attributes", req: <code>supported-attributes</code>, title: <a href={`${aria}#supportedState`}>El rol admite los estados y propiedades</a> },
	{ id: "prohibited-attributes", req: <code>prohibited-attributes</code>, title: <a href={`${aria}#prohibitedattributes`}>Los estados y propiedades prohibidos están ausentes</a> },
	{ id: "attribute-values", req: <code>attribute-values</code>, title: <a href={`${aria}#propcharacteristic_value`}>Los estados y propiedades tienen valores válidos</a> },
	{ id: "owned-elements", req: <code>owned-elements</code>, title: <a href={`${aria}#mustContain`}>Los contenedores poseen los elementos que requiere su rol, cada uno con un solo propietario</a> },
	{ id: "context-roles", req: <code>context-roles</code>, title: <a href={`${aria}#scope`}>Los elementos están en el contexto que requiere su rol</a> },
];

const procedureFormRows = [
	{ id: "restates", form: <code>{"{ wcag: '1.1.1' }"}</code>, means: "Reformula un criterio de WCAG, y toma las facetas, reglas y procedimientos de ese criterio tal como son, en todos los idiomas en que core los tiene." },
	{ id: "replace", form: <code>{"{ wcag: '1.4.3', replace: { <facet>: { … } } }"}</code>, means: "Reformula un criterio pero prueba una parte a su manera: las facetas que nombra muestran su procedimiento en lugar del de core." },
	{ id: "own", form: <code>{"{ facets: [ … ] }"}</code>, means: "Es propio del estándar: los objetivos de prueba que comprueba una persona, cada uno con su procedimiento." },
	{ id: "note", form: <code>{"{ note: '…' }"}</code>, means: "No tiene nada que evaluar, como una cláusula que una versión deja sin efecto: figura con su nota, para que quien la busque sepa por qué." },
];

// The example pack each binding ships as examples/acme-policy-pack.js.
const examplePack = [
	"'use strict';",
	"",
	"// A small pack: one house rule, a checklist profile and two checklist items.",
	"// A real pack is a package of its own; `npx surea11y-pack new <folder>` writes one.",
	"",
	"const { definePack, wcagTags } = require('@surea11y/core/pack');",
	"",
	"module.exports = definePack({",
	"  name: '@acme/a11y-policy',",
	"  title: 'Acme web policy',",
	"  version: '1.0.0',",
	"  namespace: 'acme',",
	"  core: '^1.11.1',",
	"  rules: [",
	"    {",
	"      id: 'acme-no-autoplay',",
	"      meta: {",
	"        title: 'Videos do not play sound on their own',",
	"        description: 'A video that starts with sound talks over a screen reader.',",
	"        tags: ['acme'],",
	"        defaultSeverity: 'serious'",
	"      },",
	"      runInPage(ctx) {",
	"        // defaultMuted reflects the muted attribute where muted isn't set from it yet (jsdom).",
	"        const loud = [...ctx.document.querySelectorAll('video[autoplay]')].filter((v) => !(v.muted || v.defaultMuted));",
	"        return loud.length",
	"          ? {",
	"              outcome: 'fail',",
	"              occurrences: loud.map((v) =>",
	"                ctx.helpers.reportOccurrence(v, { summary: 'This video plays with sound as the page opens.', hint: 'Remove autoplay, or add muted.' })",
	"              )",
	"            }",
	"          : { outcome: 'pass', occurrences: [] };",
	"      }",
	"    }",
	"  ],",
	"  profiles: {",
	"    'acme-web-2026': { tags: wcagTags('2.2', ['A', 'AA']), rules: ['region', 'acme-no-autoplay'] }",
	"  },",
	"  rollups: [",
	"    { id: 'acme-images', title: 'Images have a text alternative', checksIds: ['img-alt-present'] },",
	"    { id: 'acme-media', title: 'Media stays quiet until asked', checksIds: ['acme-no-autoplay'] }",
	"  ]",
	"});",
];

const kindRows = [
	{
		id: "checklist",
		have: "La política de accesibilidad de una organización: «WCAG 2.2 AA, más estas reglas, menos esta otra, con estos elementos en nuestro informe»",
		kind: <strong>lista de comprobación</strong>,
		holds: "Perfiles que eligen reglas de core y reglas propias, y resultados agregados como elementos de la lista de comprobación.",
	},
	{
		id: "standard",
		have: "Un estándar con requisitos propios (un estándar nacional como RGAA, uno de un sector): requisitos numerados, cada uno comprobado por algunas reglas",
		kind: <strong>estándar</strong>,
		holds: "Una tabla de requisitos, las reglas que comprueban cada requisito, un resultado por requisito y perfiles.",
	},
	{
		id: "rules",
		have: "Unas cuantas reglas que añadir a cada análisis, sin perfil",
		kind: "solo reglas",
		holds: "Reglas, y variantes o sustituciones de las de core. Parte de una lista de comprobación y elimina sus perfiles y resultados agregados.",
	},
];

const fileRows = [
	{ id: "index", file: <code>index.js</code>, what: <>El pack, escrito con <code>definePack()</code> de <code>@surea11y/core/pack</code>.</> },
	{ id: "auto", file: <code>rules/automatic/&lt;ns&gt;-link-text-specific.js</code>, what: "Una regla que decide, usando los helpers de core." },
	{ id: "variant", file: <code>rules/automatic/&lt;ns&gt;-contrast-enhanced.js</code>, what: <>Una variante de <code>contrast-minimum</code> de core a 7:1.</> },
	{ id: "manual", file: <code>rules/manual/&lt;ns&gt;-new-window-review.js</code>, what: <>Una regla manual que solicita revisión humana, con sus códigos de motivo y los pasos que sigue una persona para responderla (<code>meta.reasonCodes</code>, <code>meta.review</code>).</> },
	{ id: "i18n", file: <code>i18n/en.json</code>, what: "Los mensajes." },
	{ id: "tests", file: <><code>tests/rules/*.test.js</code>, <code>tests/profiles.test.js</code></>, what: "Una prueba por regla, y lo que ejecuta cada perfil." },
	{ id: "examples", file: <code>docs/RULE_EXAMPLES.md</code>, what: "Ejemplos de los resultados de cada regla." },
	{ id: "eslint", file: <code>eslint.config.js</code>, what: "Las reglas de lint de core para reglas." },
	{ id: "standard", file: <><code>requirements.js</code>, <code>rule-map.js</code></>, what: "Solo para un estándar: los requisitos y las reglas que comprueban cada uno." },
	{ id: "procedures", file: <><code>procedures.js</code>, <code>tests/procedures.test.js</code></>, what: "Solo para un estándar: cómo evalúa una persona a mano cada requisito, y una prueba de que cada requisito tiene un procedimiento para cada una de sus facetas." },
	{ id: "package", file: <code>package.json</code>, what: <><code>private</code>, con <code>@surea11y/core</code> como dependencia peer en la versión que lo escribió (<code>^1.20.0</code>), y eslint, jsdom y Playwright como dependencias de desarrollo.</> },
	{ id: "derived", file: <><code>standard-data.js</code>, <code>tests/standard.test.js</code></>, what: <>Solo en un pack derivado, y sus únicos archivos además de <code>index.js</code>, <code>README.md</code>, <code>package.json</code>, <code>eslint.config.js</code> y <code>.gitignore</code>: el estándar derivado de los datos de la base, la base tal cual hasta que la cambies, y sus pruebas (<a href="#a-pack-built-on-another-pack">Un pack construido sobre otro pack</a>).</> },
	{ id: "readme", file: <><code>README.md</code>, <code>.gitignore</code></>, what: "La guía del propio pack sobre estos archivos, y lo que git deja fuera." },
];

const profileFieldRows = [
	{ id: "tags", field: <code>tags</code>, what: <>Las reglas que llevan cualquiera de estas etiquetas. <code>wcagTags(version, levels)</code> de <code>@surea11y/core/pack</code> da las etiquetas de WCAG de core (<code>wcagTags('2.1')</code> es 2.0 y 2.1, A y AA).</> },
	{ id: "rules", field: <code>rules</code>, what: <>Reglas por id, de core o del pack: una regla de buenas prácticas que ninguna etiqueta de WCAG selecciona o, con <code>tags: []</code>, las reglas de core que el perfil ejecuta además de las propias del pack.</> },
	{ id: "exclude", field: <code>exclude</code>, what: <><code>{"{ rules: [...] }"}</code> deja reglas fuera del análisis; <code>{"{ criteria: ['2.5.8'] }"}</code> exime de esos criterios: sus resultados agregados desaparecen, y también cada regla de la que se eximen todos los criterios; una regla que también comprueba un criterio que el perfil conserva se sigue ejecutando. Esto reduce lo que comprueba el análisis: los requisitos de WCAG siguen siendo los mismos.</> },
	{ id: "severity", field: <code>severity</code>, what: <><code>{"{ ruleId: level }"}</code>: otra gravedad bajo el perfil. Los resultados la muestran y conservan la propia de la regla como <code>ruleSeverity</code>; las líneas base y los ids de los hallazgos no cambian.</> },
	{ id: "wcagVersion", field: <code>wcagVersion</code>, what: <><code>'2.0'</code>, <code>'2.1'</code> o <code>'2.2'</code>: la versión de WCAG con la que se juzgan los análisis del perfil (<code>engine.wcagVersion</code>). Sin ella, las etiquetas de WCAG de <code>tags</code> implican la versión, y un perfil sin ninguna se juzga con 2.2. El <code>engineOptions.wcagVersion</code> propio de un análisis sigue ganando. Core 1.12.0 y posteriores.</> },
	{ id: "keepsParsing", field: <code>keepsParsing</code>, what: <><code>true</code> cuando el estándar exige el 4.1.1 <span lang="en">Parsing</span> tal como está escrito, como hace EN 301 549 V3.2.1: un fallo en él sigue siendo un fallo con un objetivo 2.0 o 2.1. Con un perfil sin este campo, las erratas de 2023 a WCAG 2.0 y 2.1 dan el 4.1.1 por cumplido para HTML y XML, y <code>duplicate-id</code> pregunta en su lugar (con 2.2, que eliminó el 4.1.1, pregunta diga lo que diga el perfil). Solo cuenta el campo del propio perfil: el perfil de un pack que ocupa el lugar de uno de core no lo hereda. <code>engineOptions.mappings</code> nunca cambia un resultado, así que un análisis juzgado por un estándar que mantiene el 4.1.1 ejecuta su perfil. Core 1.14.0 y posteriores.</> },
	{ id: "version", field: <><code>version</code>, <code>mappedRules</code></>, what: <>Solo para el perfil de un estándar: la versión del estándar a la que apunta, y <code>mappedRules: true</code> para ejecutar todas las reglas que el estándar asocia para esa versión.</> },
];

export function PacksContent() {
	return (
		<>
			<p>
				Un <strong>pack</strong> aporta a <code>@surea11y/core</code> reglas, variantes de las reglas
				de core, un estándar o una lista de comprobación, junto con sus perfiles y mensajes. Llega
				como un paquete independiente, sin una bifurcación ni una compilación de core. Un estándar
				nacional como RGAA puede ser un pack, y también la política de accesibilidad de tu
				organización.
			</p>
			<p>
				Un análisis recibe los packs en <code>engineOptions.packs</code> y los ejecuta igual que las
				propias reglas y estándares de core. Funciona en Node y en un navegador, desde la CLI, las
				integraciones y los test matchers. Los resultados, los resultados agregados y las entradas de
				informe tienen el mismo formato que los de core. Los packs necesitan{" "}
				<code>@surea11y/core</code> 1.11.1 o posterior.
			</p>
			<p>
				Hay dos packs de estándar de la familia SureA11y listos para instalar:{" "}
				<a href="#en-301-549-pack">EN 301 549</a> y <a href="#wai-aria-pack">WAI-ARIA 1.2</a>.
			</p>

			<h2 id="which-kind-of-pack">Qué tipo de pack</h2>
			<DataTable
				label="Tipos de pack"
				rowKey="id"
				columns={[
					{ key: "have", label: "Tienes", wrap: true },
					{ key: "kind", label: "Tipo", width: "16%" },
					{ key: "holds", label: "Qué contiene", wrap: true },
				]}
				rows={kindRows}
			/>
			<p>
				Las reglas y los perfiles de un pack pueden usar cualquiera de las reglas de core: una lista
				de comprobación o un estándar consiste sobre todo en reglas de core, elegidas y agrupadas,
				más las pocas reglas que core no tiene.
			</p>
			<p>
				Los ejemplos de esta página usan{" "}
				<code>acme-policy-pack.js</code>, el pequeño pack que cada integración incluye en su carpeta{" "}
				<code>examples/</code>: una regla propia, un perfil de lista de comprobación (WCAG 2.2 A y
				AA, <code>region</code> y la regla propia) y dos elementos de lista de comprobación.{" "}
				<a href="#start-from-the-example">Su código fuente</a> está más abajo.
			</p>

			<h2 id="en-301-549-pack">El pack de EN 301 549</h2>
			<p>
				<a href={pack}><code>@surea11y/pack-en301549</code></a> es un pack de estándar de la
				familia SureA11y, listo para instalar. Cubre el capítulo 9 (Web) de EN 301 549, en V3.2.1 y
				V4.1.1.
			</p>
			<dl>
				<dt>Un perfil por versión</dt>
				<dd>
					<code>en301549-v4.1.1</code> y <code>en301549-v3.2.1</code> informan cada uno un resultado
					por cláusula.
				</dd>
				<dt>Las cláusulas en cualquier análisis</dt>
				<dd>
					<code>mappings: ['en301549']</code> nombra las cláusulas en los resultados de cualquier
					análisis, también uno de WCAG.
				</dd>
				<dt>Procedimientos</dt>
				<dd>
					Dice cómo comprueba una persona a mano cada cláusula. Cuando una regla de core evalúa una
					cláusula, son los <a href="/conformance/procedures/">procedimientos</a> del criterio de
					WCAG que reformula, leídos como la cláusula («which fails EN 301 549 9.1.4.3»).
				</dd>
				<dt>El orden y los idiomas del estándar</dt>
				<dd>
					Enumera las cláusulas en el orden propio del estándar, bajo los principios y pautas del
					capítulo 9. El estándar está traducido al francés, al alemán, al español y al japonés. Una
					lista o una hoja de trabajo de sus procedimientos, y los títulos de cláusula de un
					análisis, se leen en esos idiomas de principio a fin.
				</dd>
				<dt>Datos de estándar</dt>
				<dd>
					Construye el estándar a partir de datos (<code>standard-data.js</code>, el formato{" "}
					<code>surea11y-standard/1</code> de core) y exporta esos datos. Un estándar construido
					sobre EN 301 549, que divide sus cláusulas en pasos o añade requisitos propios, parte de
					ellos con <code>deriveStandard</code> en lugar de copiar las tablas del pack. Consulta{" "}
					<a href="#standards-as-data">Un estándar como datos, o construido sobre otros</a>.
				</dd>
			</dl>
			<p>
				El capítulo 9 es todo lo que cubre el pack. Los demás requisitos del estándar no tienen en él
				ninguna regla, resultado ni procedimiento: las declaraciones de prestaciones funcionales del
				capítulo 4, el capítulo 12 y los capítulos sobre lo que no es una página web.
			</p>
			<p>
				Cada cláusula se juzga como core juzga el criterio de WCAG que reformula. Así que no pasa
				ninguna cláusula: donde todas sus reglas pasan, una cláusula es <code>cantTell</code>, para
				que una persona compruebe el resto, igual que su criterio. Consulta{" "}
				<a href="/conformance/wcag-mapping/">Mapeo de conformidad con WCAG</a>. El perfil{" "}
				<code>en301549-v3.2.1</code> mantiene el 4.1.1 <span lang="en">Parsing</span>, así que ahí
				un id duplicado falla la 9.4.1.1.
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"// npm install @surea11y/core @surea11y/pack-en301549",
					"const en301549 = require('@surea11y/pack-en301549');",
					"",
					"runDomRulesInPage(url, null, { packs: [en301549], profile: 'en301549-v4.1.1' });",
					"runDomRulesInPage(url, null, { packs: [en301549], profile: 'wcag22-aa', mappings: ['en301549:V4.1.1'] });",
				]}
			/>
			<p>
				Es también un ejemplo completo de un estándar propio. No tiene reglas: el capítulo 9
				reformula WCAG, así que las reglas de core para cada criterio comprueban su cláusula.
			</p>
			<ul>
				<li>
					Sus perfiles eligen esas reglas (<code>tags</code>, <code>mappedRules: true</code>).
				</li>
				<li>
					Indican la versión de WCAG con la que se juzga cada versión del estándar (
					<code>wcagVersion</code>) y, para V3.2.1, mantienen el 4.1.1{" "}
					<span lang="en">Parsing</span> (<code>keepsParsing</code>).
				</li>
				<li>
					Sus cláusulas reformulan criterios de WCAG uno a uno (<code>applicability: 'wcag'</code>).
				</li>
				<li>
					Su mapa de reglas se deriva del catálogo de la versión de core instalada, así que una
					regla que core añade queda cubierta sin cambiar el pack. Así ganaron la 1.4.0 y la 1.5.0
					sus cláusulas.
				</li>
			</ul>
			<p>
				Un estándar con requisitos que WCAG no tiene usa la misma forma y añade reglas propias. El
				código del pack es breve y vale la pena leerlo junto a{" "}
				<a href="#writing-a-pack">Escribir un pack</a>.
			</p>
			<p>
				Core tuvo EN 301 549 integrado hasta la 1.13.0, que lo declara obsoleto en favor de este
				pack. Consulta{" "}
				<a href="/conformance/wcag-mapping/#en-301-549">Mapeo de conformidad con WCAG</a>. Como
				cualquier perfil, los del pack eligen qué se ejecuta: una declaración de conformidad sigue
				necesitando que una persona revise cada cláusula.
			</p>

			<h3 id="en-301-549-releases">Qué versión para qué core</h3>
			<dl>
				<dt>1.5.0, la última: core 1.18 o posterior</dt>
				<dd>
					Declara <code>^1.18.0</code>. Su estándar se construye a partir de{" "}
					<a href="#standards-as-data">datos de estándar</a>, estables en core desde la 1.18.0, así
					que admite versiones menores posteriores y no usa ninguna API experimental.
				</dd>
				<dd>
					Evalúa la 9.1.4.10 Reajuste del texto, en ambas versiones, mediante{" "}
					<code>reflow-horizontal-scroll</code>. Es una regla manual: mide el reajuste y pregunta a
					una persona por lo que encuentra, y nunca falla.
				</dd>
				<dd>
					Las demás reglas manuales de core 1.18 añaden preguntas, no fallos, a cláusulas que otras
					reglas ya comprueban: <code>form-group-name-present</code> a la 9.1.3.1,{" "}
					<code>symbol-graphic-contrast</code> a la 9.1.4.11 y{" "}
					<code>resize-text-content-loss</code> a la 9.1.4.4.
				</dd>
				<dt>Versiones 1.4: core 1.17</dt>
				<dd>
					Evalúan dos cláusulas más con reglas de core: la 9.1.4.11 Contraste no textual, en ambas
					versiones, mediante <code>css-focus-indicator-suppressed</code>, y la 9.2.4.11 Foco no
					oculto (mínimo) de V4.1.1, mediante <code>focus-not-obscured-minimum</code>.
				</dd>
				<dt>Versiones 1.3: core 1.16</dt>
				<dd>Las primeras construidas a partir de datos de estándar, con los mismos resultados que antes.</dd>
				<dt>Versiones 1.2: core 1.13 a 1.15</dt>
				<dd>Los procedimientos, el orden de las cláusulas y las traducciones, con core 1.15.0 o posterior.</dd>
				<dt>1.1.0: hecha sobre core 1.14.0</dt>
				<dd>
					La primera que juzga cada cláusula como core juzga su criterio de WCAG. La 9.1.4.5, la
					9.3.3.1 y la 9.4.1.3 recibieron sus primeras reglas (<code>image-of-text</code>,{" "}
					<code>invalid-field-error-message</code>, <code>live-region-announcements</code>). Con
					core 1.13 se comporta como sus versiones 1.0.
				</dd>
			</dl>

			<h2 id="wai-aria-pack">El pack de WAI-ARIA</h2>
			<p>
				<a href={ariaPack}><code>@surea11y/pack-wai-aria</code></a> es WAI-ARIA 1.2 como estándar:
				un resultado por cada requisito de autoría que las reglas pueden comprobar, a partir de las
				reglas ARIA de core juzgadas según la propia redacción de WAI-ARIA. Su perfil,{" "}
				<code>wai-aria-1.2</code>, ejecuta las reglas ARIA de core y las propias del pack, y nada
				más. Su última versión, la 1.2.0, necesita <code>@surea11y/core</code> 1.20.0 o posterior
				(<code>^1.20.0</code>). Para core 1.15 a 1.19, usa la 1.1.
			</p>
			<p>
				Con la 1.2.0, cada regla del pack gradúa sus hallazgos en la escala de gravedad de core. Un
				radiogroup que posee un elemento que no es un radio falla <code>owned-elements</code>:
				WAI-ARIA 1.2, que el pack comprueba, nombra radio como su único rol poseído. Las reglas WCAG
				de core preguntan en cambio por ese hijo, ya que WAI-ARIA 1.3 permite otro contenido en un
				radiogroup.
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"// npm install @surea11y/core @surea11y/pack-wai-aria",
					"const waiAria = require('@surea11y/pack-wai-aria');",
					"",
					"runDomRulesInPage(url, null, { packs: [waiAria], profile: 'wai-aria-1.2' });",
				]}
			/>
			<h3>Por qué un estándar propio</h3>
			<p>
				Las reglas ARIA de core son reglas de WCAG. Un análisis de WCAG informa de cada infracción
				de WAI-ARIA que encuentran, como un fallo de WCAG o como una pregunta para una persona.
			</p>
			<p>
				Las dos cosas pueden diferir. Un <code>role="grid"</code> sin nombre incumple con certeza el
				«Accessible Name Required» de WAI-ARIA. Si falla el 4.1.2 de WCAG depende de lo que muestra
				la página, así que WCAG pregunta. Con core 1.15.0 o posterior, un análisis de WCAG falla
				solo donde WCAG falla; consulta{" "}
				<a href="/help/faq/#results-changed-1-15">Mis resultados cambiaron al actualizar a core 1.15</a>.
				Este pack lee los mismos hallazgos según WAI-ARIA, donde la cuadrícula falla.
			</p>
			<DataTable
				label="Requisitos de WAI-ARIA 1.2 en el pack"
				rowKey="id"
				columns={[
					{ key: "req", label: "Requisito", width: "30%" },
					{ key: "title", label: "Título", wrap: true },
				]}
				rows={ariaRequirementRows}
			/>
			<p>
				Cada requisito es un resultado, <code>{"wai-aria-1.2-<requirement>"}</code>:
			</p>
			<dl>
				<dt><code>fail</code></dt>
				<dd>Una regla encontró lo que WAI-ARIA dice que un autor MUST o MUST NOT hacer.</dd>
				<dt><code>cantTell</code></dt>
				<dd>
					En los demás casos: un hallazgo que WAI-ARIA solo desaconseja (SHOULD, «not
					recommended»), o ningún hallazgo. Las reglas comprueban lo que declara el marcado, no todo
					lo que cubre un requisito, como lo que cambia un script o lo que calcula un navegador.
				</dd>
			</dl>
			<p>Un requisito nunca se cumple solo con las reglas.</p>
			<p>
				Además de las reglas de core, el pack tiene once propias. Comprueban requisitos que ninguna
				regla de core comprueba, porque no tienen un impacto plausible en WCAG:
			</p>
			<ul>
				<li>el <code>aria-controls</code> de una barra de desplazamiento</li>
				<li>los artículos de un feed</li>
				<li>el contexto de un caption</li>
				<li>la ventana emergente de un combobox</li>
				<li>los elementos poseídos de un spinbutton</li>
				<li>los índices de tabla</li>
				<li><code>aria-setsize</code></li>
				<li><code>aria-keyshortcuts</code></li>
				<li>los nombres de las barras de herramientas</li>
				<li>los elementos presentacionales</li>
				<li>
					<code>wai-aria-role-name-present</code>, una variante de{" "}
					<code>aria-role-name-present</code> de core que cubre todos los roles para los que
					WAI-ARIA exige un nombre (application, marquee, table, tabpanel y treegrid además de los
					de core)
				</li>
			</ul>
			<p>El texto propio del pack está en inglés.</p>
			<h3>Con WCAG, o con otro estándar</h3>
			<p>
				Un análisis puede juzgar la página con WAI-ARIA y WCAG a la vez (consulta{" "}
				<a href="#with-other-profiles">Junto a otros perfiles</a>), o con EN 301 549 y WAI-ARIA con
				ambos packs:
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"const result = runDomRulesInPage(url, null, {",
					"  packs: [waiAria],",
					"  profile: ['wcag22-aa', 'wai-aria-1.2']",
					"});",
					"",
					"// <div role=\"group\" aria-checked=\"true\">: an attribute the role doesn't",
					"// support, a question for WCAG 4.1.2 and a failure of WAI-ARIA.",
					"const check = result.checksResults.find((c) => c.ruleId === 'aria-allowed-attr');",
					"check.verdicts;     // { 'wcag22-aa': 'cantTell', 'wai-aria-1.2': 'fail' }",
					"check.outcome;      // 'fail', the worst of them, which SARIF and JUnit gate on",
					"check.checkOutcome; // 'cantTell', the rule's own, which WCAG's criteria read",
					"",
					"result.profiles['wai-aria-1.2'].rulesResults; // this standard's results, by id",
				]}
			/>
			<p>
				Una regla que ejecutan ambos perfiles es una sola comprobación con un veredicto de cada uno.
				Los nombres son la excepción: con <code>wai-aria-1.2</code> los comprueba la variante del
				pack. Así que un <code>role="grid"</code> sin nombre son dos comprobaciones: la{" "}
				<code>aria-role-name-present</code> de core (
				<code>{"{ 'wcag22-aa': 'cantTell' }"}</code>) y la variante (
				<code>{"{ 'wai-aria-1.2': 'fail' }"}</code>).
			</p>
			<p>
				Con core 1.18, un análisis solo del perfil <code>wai-aria-1.2</code> da lo mismo: la
				comprobación de la variante falla, como falla el requisito <code>name-required</code>. Con
				core 1.17 la comprobación era <code>cantTell</code> y solo fallaba el requisito. Consulta{" "}
				<a href="#sending-findings-to-requirements">Enviar hallazgos a requisitos</a>.
			</p>
			<h3>Cómo responde una persona a una pregunta</h3>
			<p>
				Con <code>wai-aria-1.2</code>, los pasos de las preguntas de core que hace este estándar
				están en las palabras de WAI-ARIA. Nombran lo que encontró el hallazgo («When the page was
				scanned, the element it controls had role dialog»). Un análisis que ejecuta también un
				perfil de WCAG conserva los pasos de core, que nombran el criterio de WCAG.
			</p>
			<p>
				<code>{"proceduresFor('name-required', { packs: [waiAria], standard: 'wai-aria' })"}</code>{" "}
				da la lista de comprobación de cada requisito. Enumera por completo los roles, estados y
				valores válidos, a partir de las tablas de la Recomendación.
			</p>
			<p>
				El <code>docs/COVERAGE.md</code> del pack enumera cada requisito de autoría de WAI-ARIA 1.2
				que una regla puede comprobar a partir del marcado, un caso por rol, estado o propiedad, y
				qué hace el perfil de cada uno.
			</p>
			<p>
				Desde la 1.1.0 del pack, los mensajes de sus reglas nombran lo que causa un hallazgo. Cuando
				un valor está cerca del correcto, dan el correcto: un rol o un atributo mal escrito, o el
				tamaño que da la mayoría de un conjunto.
			</p>
			<p>
				Es también el ejemplo completo de un estándar que tiene certeza donde WCAG pregunta:{" "}
				<code>rule-map.js</code> enumera, para cada una de las reglas ARIA de core, qué significa
				cada código de motivo según WAI-ARIA, con <code>outcome: 'fail'</code> para un MUST (ver{" "}
				<a href="#sending-findings-to-requirements">Enviar hallazgos a requisitos</a>).
			</p>

			<h2 id="using-a-pack">Usar un pack</h2>

			<h3 id="from-node">Desde Node</h3>
			<CodeBlock
				lang="js"
				lines={[
					"const { runDomRulesInPage, getChecksCatalog } = require('@surea11y/core');",
					"const acmePolicy = require('./acme-policy-pack');",
					"",
					"const result = runDomRulesInPage(url, null, { packs: [acmePolicy], profile: 'acme-web-2026' }, null);",
					"result.engine.packs;   // ['@acme/a11y-policy@1.0.0']",
					"getChecksCatalog({ packs: [acmePolicy] }); // core's rules and the pack's",
				]}
			/>
			<p>
				El pack se prepara una vez y se conserva para el siguiente análisis con el mismo objeto de
				pack. Un rastreo que pasa los mismos packs a cada página los prepara una sola vez.
			</p>
			<p>
				<code>definePack</code> congela el objeto del pack: trátalo como inmutable y reutiliza el
				mismo objeto entre análisis. Con core 1.18.0 o posterior, un pack que se pasa como objeto
				simple, sin <code>definePack</code>, no se congela. El análisis usa una copia congelada de
				sus datos, con sus funciones tal cual. El pack y cualquier objeto tuyo al que llegue quedan
				como estaban, y el siguiente análisis ve un cambio posterior en el pack.
			</p>
			<p>Pasar un pack lo registra para el análisis; no selecciona sus reglas.</p>
			<ul>
				<li>
					Una regla de un pack etiquetada con el espacio de nombres del pack es opcional. Sin uno de
					los perfiles del pack, solo se ejecuta cuando se selecciona por id o por esa etiqueta.
					Consulta <a href="#names">Nombres</a>.
				</li>
				<li>
					Una regla de un pack sin la etiqueta se selecciona igual que las reglas de core, así que
					un análisis predeterminado con el pack la ejecuta.
				</li>
			</ul>
			<p>
				Añade <code>{"runOnly: { bestPractices: true }"}</code> junto al perfil para ejecutar
				también las buenas prácticas.
			</p>

			<h3 id="with-a-browser-binding">Con una integración de navegador</h3>
			<p>
				Playwright, Puppeteer, Selenium y WebdriverIO reciben el objeto de pack en{" "}
				<code>.withPacks()</code>, y lo registran en la página, y en cada frame con{" "}
				<code>.frames(true)</code>, antes del análisis:
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"const { A11yCoreBuilder, getScanGaps } = require('@surea11y/playwright');",
					"const acmePolicy = require('./acme-policy-pack');",
					"",
					"const results = await new A11yCoreBuilder({ page })",
					"  .withPacks(acmePolicy)",
					"  .options({ profile: 'acme-web-2026' })",
					"  .analyze();",
					"",
					"results.engine.packs;   // ['@acme/a11y-policy@1.0.0']",
					"",
					"// A checklist's items, each one result, beside core's WCAG rollups:",
					"results.rulesResults.filter((r) => r.meta && r.meta.standard === 'Acme web policy');",
				]}
			/>
			<p>
				Pasa un array, o llama de nuevo a <code>.withPacks()</code>, para analizar con varios packs.
				Las integraciones comparten <code>.withPacks()</code>, pero cada builder recibe su propio
				objeto de driver (<code>{"{ page }"}</code>, <code>{"{ driver }"}</code> o{" "}
				<code>{"{ browser }"}</code>) y necesita su propia configuración: consulta{" "}
				<a href="/getting-started/playwright/">Playwright</a>,{" "}
				<a href="/getting-started/puppeteer/">Puppeteer</a>,{" "}
				<a href="/getting-started/selenium/">Selenium</a> y{" "}
				<a href="/getting-started/webdriverio/">WebdriverIO</a>.
			</p>

			<h3 id="with-cypress">Con Cypress</h3>
			<p>
				Un pack se prepara en Node, y una spec de Cypress se ejecuta en el navegador. Por eso, en
				Cypress, <code>.withPacks()</code> recibe el nombre de módulo de cada pack (un nombre de
				paquete, o una ruta desde la raíz del proyecto), y el plugin de la integración prepara el
				pack en Node. Registra el plugin una vez:
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"// cypress.config.js",
					"const { defineConfig } = require('cypress');",
					"const surea11y = require('@surea11y/cypress/plugin');",
					"",
					"module.exports = defineConfig({",
					"  e2e: {",
					"    setupNodeEvents(on, config) {",
					"      surea11y(on, config);",
					"    }",
					"  }",
					"});",
				]}
			/>
			<CodeBlock
				lang="js"
				lines={[
					"new A11yCoreBuilder()",
					"  .withPacks('./examples/acme-policy-pack.js') // or a package name, '@acme/a11y-policy'",
					"  .options({ profile: 'acme-web-2026' })",
					"  .analyze()",
					"  .then((results) => {",
					"    expect(results.engine.packs).to.deep.equal(['@acme/a11y-policy@1.0.0']);",
					"  });",
				]}
			/>
			<p>
				<code>.analyze()</code> pide al plugin, mediante <code>cy.task</code>, el script que
				registra los packs, y lo ejecuta en la página, y en cada frame del mismo origen con{" "}
				<code>.frames(true)</code>. El plugin conserva un pack durante el resto de la ejecución, así
				que un cambio en el archivo de un pack aparece en el siguiente <code>cypress run</code>, o
				tras reiniciar <code>cypress open</code>. Un objeto de pack, como el que reciben las demás
				integraciones, lanza un error en <code>.withPacks()</code>: no se puede preparar en el
				navegador.
			</p>

			<h3 id="with-the-test-matchers">Con los test matchers</h3>
			<p>
				<code>@surea11y/test-matchers</code> analiza en Node, así que un pack se pasa como el propio
				objeto:
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"const acmePolicy = require('./acme-policy-pack');",
					"const policy = { packs: [acmePolicy], profile: 'acme-web-2026' };",
					"",
					"test(\"a page that breaks the pack's house rule fails the assertion\", () => {",
					"  document.body.innerHTML = '<main><h1>Welcome</h1><video autoplay src=\"intro.mp4\"></video></main>';",
					"  expect(document).not.toHaveNoA11yViolations(policy);",
					"});",
				]}
			/>
			<p>
				Mantén los objetos de pack en un solo lugar (un archivo de configuración o un módulo), para
				que todas las pruebas pasen los mismos. Un pack que no se ejecutó hace fallar la aserción.
				Consulta <a href="/getting-started/test-matchers/#packs">test-matchers</a>.
			</p>

			<h3 id="from-the-cli">Desde la CLI</h3>
			<CodeBlock
				lines={[
					{ text: "surea11y scan ./dist/index.html --pack ./acme-policy-pack.js --profile acme-web-2026", command: true },
					{ text: "surea11y scan ./dist/index.html --pack @acme/a11y-policy --profile acme-web-2026", command: true },
				]}
			/>
			<p>
				<code>--pack</code> recibe un nombre de paquete, resuelto desde el proyecto del directorio de
				trabajo, o una ruta, y se repite para varios packs. El pack carga{" "}
				<code>@surea11y/core/pack</code>, que se instala junto a la CLI cuando instalas{" "}
				<code>@surea11y/cli</code> en el proyecto. Consulta{" "}
				<a href="/getting-started/cli/#packs">CLI</a>.
			</p>

			<h3 id="in-a-page-of-your-own">En una página propia</h3>
			<p>
				Para una extensión de navegador o un <code>page.evaluate</code> propio, inyecta{" "}
				<code>packScript([acmePolicy])</code> de <code>@surea11y/core/pack</code> después del bundle
				de navegador de core. O distribuye un solo archivo generado con{" "}
				<code>buildBrowserBundle({"{ packs: [acmePolicy] }"})</code>. Nombra el pack como{" "}
				<code>name@version</code>. Consulta{" "}
				<a href="/getting-started/standalone/#packs-in-a-page">Uso independiente</a>.
			</p>
			<p>
				Para una página que carga sus scripts como archivos, conviene el archivo único de{" "}
				<code>buildBrowserBundle</code>: el script de un pack solo se ejecuta con el core que lo
				escribió.
			</p>
			<p>
				Una página con el bundle de otro core omite el pack, y <code>skippedPacks</code> nombra las dos
				versiones, así que genera de nuevo ese archivo para cada versión de core o del pack.
			</p>

			<h3 id="with-other-profiles">Junto a otros perfiles</h3>
			<p>
				El perfil de un pack puede ejecutarse junto al de WCAG, o junto al de otro pack, en un solo
				análisis. Con core 1.15.0 o posterior, <code>profile</code> acepta una lista, y cada perfil
				juzga la página como lo haría por sí solo. Consulta{" "}
				<a href="/configuration/engine-options/#several-profiles">Opciones del motor</a>.
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"const result = runDomRulesInPage(url, null, {",
					"  packs: [acmePolicy, en301549],",
					"  profile: ['acme-web-2026', 'en301549-v4.1.1']",
					"});",
					"result.engine.profiles; // ['acme-web-2026', 'en301549-v4.1.1']",
					"result.profiles['acme-web-2026'].rulesResults; // the policy's items, by id",
				]}
			/>
			<p>
				Un hallazgo del que un estándar tiene certeza donde WCAG pregunta (<code>outcome: 'fail'</code>{" "}
				en su mapa de reglas) hace fallar el análisis. Sus <code>verdicts</code> dicen qué hace de él
				cada perfil.
			</p>
			<ul>
				<li>
					La <code>policy</code> de un análisis rige cada veredicto. Donde no admite{" "}
					<code>fail</code>, una comprobación que un estándar hace fallar es <code>cantTell</code>,
					con <code>policyOutcome: 'fail'</code>.
				</li>
				<li>
					Un perfil cuyo estándar no cuenta ninguno de los hallazgos de una regla da a la
					comprobación el resultado propio de la regla, no <code>pass</code>, como lo da un análisis
					solo de ese perfil.
				</li>
				<li>
					Un perfil cuyo pack se omite figura en <code>engine.profilesNotRun</code>, y los demás se
					siguen ejecutando.
				</li>
			</ul>
			<p>
				Las integraciones aceptan la lista en <code>.options({"{ profile }"})</code>, los test
				matchers en sus opciones y la CLI como un <code>--profile</code> repetido.
			</p>

			<h2 id="what-a-scan-reports">Qué informa un análisis</h2>
			<ul>
				<li>
					<code>engine.packs</code> nombra cada pack que se ejecutó, como <code>name@version</code>,
					y <code>engine.profile</code> el perfil que se aplicó. Con core 1.18.0 o posterior, los
					informes también los nombran: el informe HTML junto al motor, SARIF en{" "}
					<code>tool.extensions</code> y <code>runs[0].properties.packs</code>, JUnit como una
					propiedad <code>packs</code>, y EARL como <code>dct:hasPart</code> del evaluador.
				</li>
				<li>
					Las reglas de un pack aparecen en <code>checksResults</code> igual que las de core, con
					ids que empiezan por su espacio de nombres (<code>acme-no-autoplay</code>). Una
					sustitución cuenta en lugar de la regla de core a la que reemplaza, donde la sitúe su
					propio mapeo.
				</li>
				<li>
					Una regla de un pack que se asocia a un criterio de WCAG cuenta para el resultado agregado
					de ese criterio, salvo que lleve la etiqueta opcional del espacio de nombres del pack. Esas
					reglas comprueban lo que WCAG no exige, así que solo cuentan en los resultados agregados
					propios del pack. Su <code>wcagSc</code> sigue nombrando los criterios de WCAG que
					comprueban, para los generadores de informes. Ningún otro estándar las reclama, ni
					siquiera EN 301 549, que asocia cada regla por sus criterios de WCAG.
				</li>
				<li>
					Con core 1.18.0 o posterior, el motor somete las reglas de un pack a <code>excludeSelectors</code>{" "}
					igual que las de core: una ocurrencia en un elemento excluido se descarta y se cuenta en{" "}
					<code>excludedOccurrences</code>, y un resultado que se queda sin ocurrencias es{" "}
					<code>notApplicable</code>.
				</li>
				<li>
					Los elementos de una lista de comprobación, o los requisitos de un estándar, son
					resultados agregados en <code>rulesResults</code>, con el nombre de la lista de
					comprobación o del estándar como <code>meta.standard</code>. El{" "}
					<a href="/results-reports/html-report/">Informe HTML</a> los muestra en una sección
					propia, <a href="/results-reports/sarif-report/">SARIF</a> etiqueta cada regla con los
					elementos a los que pertenece (<code>acme-images</code>), y{" "}
					<a href="/results-reports/junit-report/">JUnit</a> los enumera como propiedades. El campo{" "}
					<code>standards</code> del resultado nombra la lista de comprobación, así que un resultado
					guardado se muestra igual dondequiera que se genere.
				</li>
				<li>
					La gravedad definida por un perfil (<code>severity</code>) aparece en los resultados que
					cambia, y la gravedad propia de la regla se conserva como <code>ruleSeverity</code>.
				</li>
				<li>
					En un análisis de varios perfiles, <code>engine.profiles</code> enumera los que se
					ejecutaron, <code>profiles[id]</code> contiene los resultados agregados de cada uno, y los{" "}
					<code>verdicts</code> de cada hallazgo dicen qué hace de él cada perfil (
					<a href="/results-reports/output-schema/#several-profiles">Esquema de salida</a>).
				</li>
				<li>
					«Lo que queda para una persona» en el informe HTML sigue el estándar del pack, con su
					propia numeración, cuando el análisis ejecutó su perfil y el estándar da{" "}
					<a href="#procedures">procedimientos</a>.
				</li>
			</ul>

			<h2 id="when-a-pack-doesnt-run">Cuando un pack no se ejecuta</h2>
			<p>
				Un análisis omite un pack que no puede ejecutar. Se ejecuta sin él, avisa, y lo enumera en{" "}
				<code>skippedPacks</code> como <code>{"{ name, reason }"}</code>. Un pack se omite cuando:
			</p>
			<ul>
				<li>
					Su rango <code>core</code> deja fuera el core instalado.
				</li>
				<li>No es válido.</li>
				<li>
					No encaja con core: un id de regla fuera de su espacio de nombres, una clave de
					diccionario que core ya tiene, una variante de una regla que no existe.
				</li>
				<li>
					En una página, está nombrado en <code>engineOptions.packs</code> pero ninguna llamada a{" "}
					<code>packScript</code> lo registró, o se registró con otra versión de core.
				</li>
				<li>
					Está construido sobre otro pack, y los packs que usa no están en el análisis en la
					versión con la que se hizo. Los packs que lo usan a él también se omiten. Core 1.17.0 o
					posterior; consulta{" "}
					<a href="#a-pack-built-on-another-pack">Un pack construido sobre otro pack</a>.
				</li>
				<li>
					Lanza un error al leerlo: un getter o una trampa de Proxy en su <code>name</code>,{" "}
					<code>version</code>, <code>standard</code> o cualquier otra cosa. Core 1.18.0 o
					posterior; un core anterior lanzaba el error.
				</li>
				<li>
					Su rango no admite versiones menores posteriores (<code>~1.17</code>, <code>~1.18</code>)
					y el core del análisis es una posterior, hasta que el pack lo amplíe. Consulta{" "}
					<a href="#experimental">API experimentales</a>.
				</li>
			</ul>
			<p>
				Con <code>strictOptions</code>, un pack omitido lanza un error en su lugar, con{" "}
				<code>code: 'INVALID_ENGINE_OPTIONS'</code>, como todo error de{" "}
				<code>engineOptions.packs</code>. Dos packs que chocan entre sí (una clave de diccionario
				que definen ambos, dos estándares con una misma clave) siempre lanzan un error. Cualquier
				forma de elegir entre ellos dependería del orden en que se pasaron.
			</p>
			<p>
				Así, un análisis puede terminar sin las comprobaciones para las que añadiste el pack. Una
				herramienta que depende de un pack debería comprobar <code>skippedPacks</code> antes de dar
				el análisis por completo.
			</p>
			<p>Cada herramienta convierte un pack omitido en un fallo visible:</p>
			<ul>
				<li>
					Las integraciones de navegador comprueban cada pack cuando llamas a{" "}
					<code>.withPacks()</code> y lanzan un error antes de analizar si core no puede ejecutar
					uno. Un pack que la página luego no ejecuta es una carencia <code>'pack-skipped'</code> en{" "}
					<code>getScanGaps(results)</code>, y <code>.analyze()</code> avisa de ello, así que una
					prueba que comprueba las carencias falla.
				</li>
				<li>Los test matchers hacen fallar la aserción, nombrando el pack y el motivo.</li>
				<li>
					La CLI sale con <code>2</code>, sin escribir ningún informe ni línea base, para un pack que
					no puede encontrar o cargar, o uno que el motor omite.
				</li>
			</ul>
			<p>
				Instala el pack junto a <code>@surea11y/core</code> y al paquete que lo ejecuta, para que
				los tres compartan una sola copia de core.
			</p>

			<h2 id="writing-a-pack">Escribir un pack</h2>

			<h3 id="start-from-the-example">Partir del ejemplo</h3>
			<p>
				Un pack es un objeto creado con <code>definePack</code> de <code>@surea11y/core/pack</code>.
				Este es <code>acme-policy-pack.js</code>, el ejemplo que incluyen las integraciones:
			</p>
			<CodeBlock lang="js" lines={examplePack} />
			<p>
				Su perfil, <code>acme-web-2026</code>, ejecuta las reglas de WCAG 2.2 A y AA de core, la
				regla de buenas prácticas <code>region</code>, que ninguna etiqueta de WCAG selecciona, y la
				regla propia. Sus dos resultados agregados son los elementos de la lista de comprobación:
				cada uno agrupa reglas, de core o del pack, en un solo resultado.
			</p>

			<p>
				Para un estándar, el <a href="#en-301-549-pack">pack de EN 301 549</a> es un ejemplo
				completo y publicado.
			</p>

			<h3 id="create-one">Crear uno con <code>surea11y-pack new</code></h3>
			<p>Para un pack propio, parte de un paquete generado:</p>
			<CodeBlock
				lines={[
					{ text: "npx -p @surea11y/core surea11y-pack new acme-a11y --name @acme/a11y-pack", command: true },
					"# or, for a standard:",
					{ text: "npx -p @surea11y/core surea11y-pack new city-standard --name @city/a11y-standard --kind standard --title \"City Standard\"", command: true },
					"# or, for a standard built on another pack's (installed first, here EN 301 549):",
					{ text: "npx -p @surea11y/core surea11y-pack new city-en301549 --name @city/a11y-en301549 --kind derived --from @surea11y/pack-en301549", command: true },
					"",
					{ text: "cd acme-a11y", command: true },
					{ text: "npm install", command: true },
					{ text: "npx playwright install chromium   # once, for npm run docs", command: true },
					{ text: "npm test && npm run lint && npm run docs", command: true },
				]}
			/>
			<p>
				El pack funciona tal como se genera: sus pruebas pasan, sus reglas pasan el lint sin
				errores, sus ejemplos concuerdan con sus reglas. A partir de ahí, cámbialo paso a paso,
				ejecutando <code>npm test</code> sobre la marcha.
			</p>
			<p>
				<code>surea11y-pack new</code> comprueba el pack como lo haría un análisis antes de escribir
				nada. Rechaza un nombre, un espacio de nombres o un título que lo harían no válido, y explica
				por qué. Un título <code>WCAG</code>, por ejemplo, nombra su estándar como uno de los de core.
			</p>
			<p>
				Un pack derivado (<code>--kind derived</code>, core 1.17.0 y posteriores) es la base tal
				cual, sin reglas propias, hasta que lo cambies. Consulta{" "}
				<a href="#a-pack-built-on-another-pack">Un pack construido sobre otro pack</a>.
			</p>
			<p>El README generado recorre cada archivo:</p>
			<DataTable
				label="Archivos de un pack generado"
				rowKey="id"
				columns={[
					{ key: "file", label: "Archivo", width: "40%", wrap: true },
					{ key: "what", label: "Qué contiene", wrap: true },
				]}
				rows={fileRows}
			/>

			<h3 id="names">Nombres</h3>
			<dl>
				<dt>El nombre y la versión del paquete</dt>
				<dd>
					Un nombre de paquete npm y una versión completa (<code>1.0.0</code>). Un análisis los
					informa en <code>engine.packs</code>.
				</dd>
				<dt>El espacio de nombres</dt>
				<dd>
					<code>namespace: 'acme'</code> mantiene los ids del pack separados de los de core y de los
					de otros packs. Todo id de regla, de resultado agregado y de perfil empieza por él y{" "}
					<code>-</code>.
				</dd>
				<dd>
					No puede ser un prefijo de los ids de regla de core: <code>img</code>, <code>aria</code> o{" "}
					<code>link</code> lo serían, como en <code>img-alt-present</code>. No puede empezar por{" "}
					<code>wcag</code>, y dos packs de un mismo análisis no pueden compartirlo.
				</dd>
				<dd>
					También es la etiqueta que hace opcionales las reglas propias del pack. Una regla
					etiquetada con él solo se ejecuta bajo uno de los perfiles del pack, por su id o por la
					etiqueta (<code>optInRules: ['acme']</code>). Por defecto, entonces, un análisis que apunta
					a WCAG no la ejecuta.
				</dd>
				<dd>
					Desbloquear la etiqueta con <code>optInRules</code> no quita el perfil ni los filtros del
					análisis. Con un perfil de WCAG, una regla desbloqueada solo se ejecuta cuando sus
					etiquetas también coinciden con ese perfil.
				</dd>
				<dd>
					Quita la etiqueta de una regla que deba ejecutarse en todos los análisis con el pack.
					Entonces se selecciona igual que las reglas de core: un análisis que apunta a WCAG puede
					ejecutarla, e informar de sus fallos cuando sus etiquetas coinciden.
				</dd>
				<dt><code>core</code></dt>
				<dd>
					El rango de versiones de core con las que funciona el pack (<code>'^1.11.1'</code>),
					interpretado como npm interpreta los rangos. Un análisis con un core fuera de él omite el
					pack, con el motivo en <code>skippedPacks</code>. Empieza los packs nuevos en 1.11.1: el
					paquete 1.11.0 omitía un archivo que los packs necesitan en Node.
				</dd>
				<dd>
					<code>surea11y-pack new</code> escribe la versión que generó el pack (
					<code>^1.20.0</code>). Mantén un rango que empiece en 1.14 si el pack usa lo que añadió la
					1.14: <code>meta.review</code>, filas con <code>reasonCodes</code> y{" "}
					<code>findings</code>, <code>meta.contributions</code>, <code>applicability</code>,{" "}
					<code>partial</code> o <code>keepsParsing</code>. Haz que empiece en 1.15 si el pack usa{" "}
					<code>outcome: 'fail'</code>.
				</dd>
				<dd>
					Un core anterior ignora lo demás que lee la 1.15: los procedimientos, grupos y
					traducciones de un estándar, y sus propios pasos de revisión.
				</dd>
				<dd>
					Haz que empiece en 1.20 si una regla gradúa sus hallazgos (<code>meta.severities</code>):
					un core anterior da a cada hallazgo de esa regla su <code>defaultSeverity</code>.
				</dd>
				<dd>
					Un pack que usa una API que core marca como experimental declara un rango que no admite
					ninguna versión menor posterior (<code>'~1.20.0'</code>). Consulta{" "}
					<a href="#experimental">API experimentales</a>.
				</dd>
				<dt><code>title</code></dt>
				<dd>Cómo los resultados y los informes llaman a una lista de comprobación.</dd>
				<dt><code>description</code></dt>
				<dd>
					Una frase sobre lo que comprueba el pack, para herramientas que permiten a sus usuarios
					elegir packs (<code>describePacks</code> la devuelve).
				</dd>
			</dl>

			<h3 id="profiles">Perfiles</h3>
			<p>
				Un perfil es una selección con nombre, que se ejecuta con <code>engineOptions.profile</code>.
				Una regla se ejecuta bajo él cuando tiene una de las etiquetas definidas en{" "}
				<code>tags</code> o su id está en{" "}
				<code>rules</code>, y no está en <code>exclude</code>; las reglas del pack etiquetadas con
				su espacio de nombres se ejecutan bajo todos los perfiles del pack.
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"profiles: {",
					"  'acme-policy': {",
					"    tags: wcagTags('2.2', ['A', 'AA']),               // core's WCAG 2.2 A and AA rules",
					"    rules: ['region', 'heading-order'],               // and these, by id",
					"    exclude: { rules: ['contrast-minimum'] },         // but not this one",
					"    severity: { 'img-alt-present': 'critical' }       // and this one is critical here",
					"  },",
					"  'acme-quick': {",
					"    tags: [],",
					"    rules: ['img-alt-present', 'link-name-present', 'page-title-present']",
					"  }",
					"}",
				]}
			/>
			<DataTable
				label="Campos de un perfil"
				rowKey="id"
				columns={[
					{ key: "field", label: "Campo", width: "22%" },
					{ key: "what", label: "Qué hace", wrap: true },
				]}
				rows={profileFieldRows}
			/>
			<p>
				<strong>Un perfil que ejecuta solo lo que pide su estándar.</strong> El perfil de un
				estándar con <code>{"tags: [<ns>]"}</code> y <code>mappedRules: true</code> ejecuta las
				reglas propias del pack y las reglas de core que su mapa vincula a un requisito. No se
				ejecuta nada más: ninguna regla comprueba lo que el estándar no pide, y los resultados no
				contienen criterios de WCAG.
			</p>
			<p>
				Sin etiqueta de WCAG, sin embargo, nada dice en qué versión de WCAG se basa el estándar, y la
				ejecución se juzga con 2.2. Para un estándar basado en 2.1 eso es un error: la ejecución
				informa criterios de 2.2, como el 2.5.8, que el estándar no tiene.
			</p>
			<p>
				Indica la versión, y <code>keepsParsing: true</code> si el estándar sigue exigiendo el 4.1.1{" "}
				<span lang="en">Parsing</span>. El <code>index.js</code> generado lee la versión de{" "}
				<code>requirements.js</code>, donde cada versión del estándar nombra la versión de WCAG en
				la que se basa (<code>{"{ version: '1.0', wcagVersion: '2.2' }"}</code>):
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"'city-1.0': {",
					"  version: '1.0',",
					"  tags: ['city'],                      // the pack's own rules",
					"  mappedRules: true,                   // and the core rules its map links to a requirement",
					"  wcagVersion: wcagVersionOf('1.0')    // judged by the WCAG version requirements.js gives for 1.0",
					"}",
				]}
			/>
			<p>
				Las reglas de core, con sus ids y etiquetas, están en <a href="/rules/">Reglas</a>.
			</p>

			<h3 id="checklist-items-and-requirements">Elementos de lista de comprobación y requisitos</h3>
			<p>
				<strong>Los elementos de una lista de comprobación</strong> son sus <code>rollups</code>:{" "}
				<code>{"{ id, title, checksIds }"}</code>, cada uno de los cuales agrupa reglas en un solo
				resultado. Un elemento falla cuando falla una de sus reglas, y pasa cuando pasan. Cuando
				ninguna falla pero una devuelve <code>cantTell</code>, el elemento también es{" "}
				<code>cantTell</code>: necesita revisión humana. Un pack indica o bien <code>profiles</code> y{" "}
				<code>rollups</code>, una lista de comprobación, o bien un <code>standard</code>, no
				ambos.
			</p>
			<p>
				<strong>Los requisitos de un estándar</strong> vienen de dos tablas que escribe el
				generador: <code>requirements.js</code> (por versión, el número, la redacción y los criterios
				de WCAG de cada requisito) y <code>rule-map.js</code> (qué requisitos comprueba cada regla, y
				por qué). <code>ruleMappedStandard()</code> de <code>@surea11y/core/pack</code> los convierte
				en el estándar: un resultado agregado por requisito, los requisitos que nombra el resultado
				de cada regla, y comprobaciones de ambas tablas cuando se prepara el pack.
			</p>

			<h3 id="sending-findings-to-requirements">Enviar hallazgos a requisitos</h3>
			<p>
				La fila de una regla en <code>rule-map.js</code> puede enviar a otro sitio sus hallazgos de
				un código de motivo, con <code>{"reasonCodes: { [code]: { requirements, outcome } }"}</code>:
			</p>
			<dl>
				<dt><code>requirements</code></dt>
				<dd>
					Los requisitos para los que cuentan esos hallazgos: por defecto, los de la fila;{" "}
					<code>[]</code> para ninguno.
				</dd>
				<dt><code>outcome: 'cantTell'</code></dt>
				<dd>Convierte un hallazgo que falla en una pregunta ahí.</dd>
				<dt><code>outcome: 'fail'</code></dt>
				<dd>Convierte una pregunta en un fallo ahí. Core 1.15.0 y posteriores.</dd>
			</dl>
			<p>
				El resultado agregado de un requisito juzga entonces la regla por los hallazgos que cuentan
				para él. Así un estándar puede preguntar por una causa donde WCAG la falla, tener certeza de
				una donde WCAG pregunta, o archivar dos causas en dos pruebas:
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"'list-children-valid': {",
					"  requirements: ['9.3.1'],",
					"  reasonCodes: { LIST_ITEM_ROLE_OVERRIDDEN: { requirements: ['9.3.1', '9.3.2'], outcome: 'cantTell' } }",
					"}",
				]}
			/>
			<p>
				<code>outcome: 'fail'</code> es para un estándar que tiene certeza donde WCAG pregunta. Un{" "}
				<code>role="grid"</code> sin nombre es <code>cantTell</code> para WCAG, cuyo 4.1.2 depende de
				lo que muestra la página, pero incumple con certeza el «Accessible Name Required» de
				WAI-ARIA, como dice el <a href="#wai-aria-pack">pack de WAI-ARIA</a>:
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"'aria-role-name-present': {",
					"  requirements: ['name-required'],",
					"  reasonCodes: { name_missing: { outcome: 'fail' } }",
					"}",
				]}
			/>
			<p>
				Hace fallar el requisito del estándar. Con core 1.18.0 o posterior, en un análisis del
				perfil del estándar también falla el hallazgo, y con él su comprobación, como en un análisis
				de varios perfiles: SARIF, JUnit y las líneas base se rigen por ello.
			</p>
			<p>
				Cada resultado agregado de WCAG queda como estaba. La comprobación conserva el resultado
				propio de la regla en <code>checkOutcome</code>, según el cual EARL afirma los criterios de
				WCAG de la regla.
			</p>
			<p>
				Enumera solo los códigos que el estándar declara con certeza; un código que se deja fuera se
				juzga según el resultado propio de la regla. Con core 1.18.0 o posterior,{" "}
				<code>checkPack</code> informa de una entrada para un código que su regla nunca da, con la
				que ningún hallazgo puede coincidir. Solo informa de ello: el pack se sigue cargando.
			</p>
			<ul>
				<li>Los códigos de una regla de core son los que enumera el catálogo de reglas de core.</li>
				<li>
					Los de una regla de un pack son los de su <code>meta.reasonCodes</code>. Una regla de un
					pack que no declara ninguno no se comprueba.
				</li>
			</ul>
			<p>
				Un estándar que escribe sus propios resultados agregados usa del mismo modo el acto{" "}
				<code>'fail'</code> en <code>meta.contributions</code>.
			</p>
			<p>
				Una fila también puede enviar hallazgos según lo que registran, con{" "}
				<code>{"findings: [{ when, requirements, outcome }]"}</code>: <code>when</code> da valores
				que deben tener campos del <code>data.details</code> de un hallazgo, nombrados por su ruta
				con puntos. Un hallazgo va según la primera entrada con la que coincide; si no, según su
				código de motivo; si no, según la fila. Así un estándar puede archivar los fallos de una
				regla en la prueba de su tamaño de texto, aunque compartan código de motivo:
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"'contrast-minimum': {",
					"  requirements: ['3.1', '3.2'],",
					"  findings: [",
					"    { when: { 'typography.isLargeText': false }, requirements: ['3.1'] },",
					"    { when: { 'typography.isLargeText': true }, requirements: ['3.2'] }",
					"  ]",
					"}",
				]}
			/>
			<p>
				Compara solo campos que una regla mantiene estables. Los nombra la{" "}
				<a href={`${core}/docs/API_STABILITY.md`}>política de estabilidad de la API</a> de core en
				GitHub:
			</p>
			<ul>
				<li><code>reasonCode</code>, en todas las reglas</li>
				<li>la ratio, el umbral y la tipografía de <code>contrast-minimum</code></li>
				<li>la tipografía de <code>contrast-computable</code></li>
				<li>
					<code>element</code> y <code>parentElement</code> de las reglas de listas
				</li>
				<li>
					<code>role</code> de <code>aria-role-name-present</code>
				</li>
				<li>
					<code>linkKind</code> de las reglas de enlaces
				</li>
				<li>
					<code>messageKind</code> de <code>live-region-announcements</code>
				</li>
				<li>
					<code>lean</code> de <code>skip-link</code>, el sentido de su tendencia. Sigue a la
					tendencia, así que puede cambiar en una versión menor. Consulta{" "}
					<a href="/results-reports/output-schema/#occurrence">Esquema de salida</a>.
				</li>
			</ul>
			<p>
				La tipografía de <code>contrast-computable</code>, <code>linkKind</code>,{" "}
				<code>messageKind</code> y <code>lean</code> necesitan core 1.16.0 o posterior. Sirven a un
				estándar que clasifica los hallazgos bajo pruebas propias: un enlace de imagen aparte de un
				enlace de texto, un mensaje de estado aparte de una alerta.
			</p>
			<p>
				<code>linkKind</code> y <code>messageKind</code> pueden ganar valores en una versión menor:
				nombra los que diriges, y los demás van según su código o la fila. Un campo que cambia o
				desaparece no coincide con nada, y el hallazgo va según su código o la fila.
			</p>
			<p>
				Los códigos de motivo de cada regla figuran en «What a finding reports» en el{" "}
				<a href={`${core}/docs/RULE_CATALOG.md`}>catálogo de reglas</a> de core en GitHub.
			</p>
			<p>Dos campos más cambian cómo se juzga un requisito:</p>
			<dl>
				<dt><code>applicability: 'wcag'</code></dt>
				<dd>
					Para un estándar cuyos requisitos reformulan criterios de WCAG uno a uno, como el capítulo
					9 de EN 301 549. Pásalo a <code>ruleMappedStandard</code>. El resultado agregado de un
					requisito es entonces <code>notApplicable</code> o <code>pass</code> solo donde lo sería el
					resultado agregado de WCAG de sus criterios, así que los dos coinciden en un mismo informe.
				</dd>
				<dt><code>partial: true</code></dt>
				<dd>
					En la tabla de requisitos, para un requisito que las reglas de core no comprueban por
					completo, aunque no reformule un criterio. Su resultado agregado es entonces{" "}
					<code>cantTell</code> donde todas sus reglas pasan o no encuentran nada, ya que solo
					comprobaron una parte.
				</dd>
			</dl>
			<p>
				Un estándar que escribe sus propios resultados agregados indica ambas cosas en el{" "}
				<code>meta</code> de cada uno, y envía los hallazgos en <code>meta.contributions</code>.{" "}
				<code>StandardRollup</code> en <code>pack.d.ts</code> da la forma, y la{" "}
				<a href={`${core}/docs/PACKS.md`}>guía de packs</a> de core en GitHub lo explica paso a
				paso. Todo esto necesita core 1.14.0.
			</p>
			<h3>Pruebas bajo los requisitos</h3>
			<p>
				Un estándar puede juzgar pruebas bajo sus requisitos, como RGAA juzga pruebas bajo cada
				criterio. Da a <code>ruleMappedStandard</code> una tercera tabla, <code>tests</code>, por
				versión: el <code>title</code> de cada prueba y los <code>requirements</code> a los que
				pertenece. Core 1.16.0 y posteriores; estable desde la 1.18.0.
			</p>
			<p>
				Una fila del mapa de reglas nombra entonces pruebas, y puede indicar dónde sus hallazgos son
				solo preguntas, con <code>asks</code>. <code>asks</code> solo se lee con pruebas:{" "}
				<code>definePack</code> lo rechaza en un estándar sin ellas, donde no haría nada.
			</p>
			<p>
				Sigue habiendo un resultado agregado por requisito, que agrupa las reglas de sus pruebas.
				Cada hallazgo cuenta para la prueba que hace fallar. Los resultados nombran cada prueba con
				el requisito al que pertenece: una entrada de una prueba lleva el id de la prueba en{" "}
				<code>requirement</code> y su requisito en <code>criterion</code> (
				<code>{"{ requirement: '4.2.1', criterion: '4.2' }"}</code>).
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"requirements: { '1.0': { '4.2': { title: 'Images have a text alternative', wcagSc: ['1.1.1'], tests: ['4.2.1', '4.2.2'] } } },",
					"tests: { '1.0': {",
					"  '4.2.1': { title: 'Each image has an alt attribute', requirements: ['4.2'] },",
					"  '4.2.2': { title: 'Each alternative describes the image', requirements: ['4.2'] }",
					"} },",
					"ruleMap: { '1.0': {",
					"  'img-alt-present': { requirements: ['4.2.1'] },",
					"  'img-alt-quality': { requirements: [], asks: ['4.2.2'] }",
					"} }",
				]}
			/>

			<h3 id="standards-as-data">Un estándar como datos, o construido sobre otros</h3>
			<p>
				Las mismas tablas, con las versiones, los grupos, los perfiles y los textos del estándar,
				pueden ser un solo objeto JSON en el formato <code>surea11y-standard/1</code>. Lo describe{" "}
				<code>@surea11y/core/schemas/standard.schema.json</code>, así que cualquier herramienta
				puede leer el estándar sin ejecutar el pack. Core 1.16.0 y posteriores; estable desde la
				1.18.0.
			</p>
			<dl>
				<dt><code>checkStandardData(data)</code></dt>
				<dd>Enumera lo que está mal en los datos, filas del mapa de reglas incluidas.</dd>
				<dt><code>standardFromData(data, extras)</code></dt>
				<dd>
					Construye a partir de ellos el <code>standard</code> del pack. <code>extras</code> añade
					lo que los datos no dan, y no puede reemplazar lo que dan.
				</dd>
				<dt><code>standardDataOf(standard)</code></dt>
				<dd>Devuelve los datos.</dd>
			</dl>
			<p>
				El <a href="#en-301-549-pack">pack de EN 301 549</a> se construye así desde su versión
				1.3.0. Sus datos son el punto de partida de un estándar construido sobre EN 301 549.
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"const { definePack, standardFromData } = require('@surea11y/core/pack');",
					"const data = require('./standard.json');   // { format: 'surea11y-standard/1', key: 'city', ... }",
					"",
					"module.exports = definePack({ name, version, namespace: 'city', core: '^1.18.0',",
					"  standard: standardFromData(data) });",
				]}
			/>
			<p>
				Algunos estándares nacionales se basan en EN 301 549 o dividen sus cláusulas en pasos. Un
				estándar construido sobre uno o más estándares declara solo lo que conserva y lo que cambia.{" "}
				<code>deriveStandard(bases, own)</code> lo completa a partir de los datos de las bases.
			</p>
			<ul>
				<li>
					Cada una de sus versiones, requisitos y pruebas dice en qué se basa (<code>basedOn</code>).
					Toma los campos, las pruebas y las filas del mapa de reglas de aquello en lo que se basa.
				</li>
				<li>Sus propias filas sustituyen o quitan las heredadas.</li>
				<li>
					Un <code>basedOn</code> que las bases no pueden resolver lanza un error. Así, cuando una
					base cambia, fallan las pruebas del pack derivado y no sus resultados.
				</li>
				<li>
					Cada entrada de un resultado lleva el <code>basedOn</code> de su requisito o prueba, así
					que el resultado de un paso nombra la cláusula de la que viene.
				</li>
			</ul>
			<p>
				La <a href={`${core}/docs/PACKS.md`}>guía de packs</a> de core en GitHub tiene el formato y
				cada regla de la derivación.
			</p>

			<h3 id="a-pack-built-on-another-pack">Un pack construido sobre otro pack</h3>
			<p>
				Cuando el pack de la base tiene reglas propias, un pack cuyo estándar se deriva de ella las
				usa en lugar de copiarlas. Nombra los packs sobre los que se construye en{" "}
				<code>uses</code>, y su estándar asigna sus reglas por id como asigna las de core. Core
				1.17.0 y posteriores, estable desde la 1.19.0, así que el pack puede declarar un rango{" "}
				<code>^</code>.
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"const base = require('@acme/pack-base');",
					"",
					"module.exports = definePack({",
					"  name: '@acme/pack-derived', version: '1.0.0', namespace: 'derived', core: '^1.19.0',",
					"  uses: [base],   // the pack itself, as installed (a dependency in package.json)",
					"  standard        // its rule map may name the base's rules, and its profiles run them",
					"});",
				]}
			/>
			<dl>
				<dt>Las reglas se quedan donde están</dt>
				<dd>
					Un pack usa las reglas de otro como usa las de core: dice cuáles de sus requisitos
					comprueba cada una, y sus perfiles las ejecutan. No puede cambiarlas. Donde juzga de otra
					forma, asigna sus hallazgos a su manera o escribe una regla propia.
				</dd>
				<dt>Un análisis solo lo ejecuta con ellos</dt>
				<dd>
					Los packs que usa van en el mismo análisis, en la versión con la que se hizo (
					<code>packs: [base, derived]</code>; en una página, una sola llamada a{" "}
					<code>packScript</code>). Si no, el análisis lo omite, explica por qué en{" "}
					<code>skippedPacks</code> y omite también los packs que lo usan a él.{" "}
					<code>packScript</code> lanza un error.
				</dd>
				<dt>Una cadena funciona</dt>
				<dd>
					Un pack puede usar uno que usa otros. <code>checkPack</code> rechaza un círculo, dos
					versiones de un mismo pack a lo largo de la cadena y una entrada que no es un pack válido.{" "}
					<code>describePacks</code> enumera lo que usa cada pack.
				</dd>
				<dt>Sin <code>uses</code></dt>
				<dd>
					Un estándar solo asigna las reglas de core y las suyas: una regla que necesitan dos
					estándares sin relación entre sí corresponde a core.
				</dd>
			</dl>
			<p>
				<code>surea11y-pack new &lt;folder&gt; --kind derived --from &lt;base&gt;</code> escribe un
				pack que es la base tal cual. Ejecútalo con la base instalada donde lo ejecutas, y su
				estándar en el formato de datos. Escribe:
			</p>
			<ul>
				<li>
					<code>standard-data.js</code>, que deriva cada requisito de la última versión de la base,
					con sus pruebas y su mapa de reglas. Tiene una tabla de cambios vacía con un ejemplo de
					cada tipo.
				</li>
				<li>
					<code>index.js</code>, que usa la base.
				</li>
				<li>
					Un rango <code>^</code> para core (<code>^1.20.0</code>), y la base como dependencia en
					la versión instalada.
				</li>
				<li>
					Pruebas que comprueban que los datos son válidos, que cada fila que no cambia es la de la
					base, y que su perfil se ejecuta con la base y se omite sin ella.
				</li>
			</ul>
			<p>
				Prueba cada diferencia en una página. Donde el estándar derivado quita un vínculo, convierte
				un fallo en una pregunta o envía un código de motivo o un hallazgo a otro sitio, dale una
				página en la que la fila de la base se equivocaría, y el resultado que da el estándar
				derivado.
			</p>
			<p>
				Una ruta según un campo de los hallazgos del pack base es lo que más lo necesita. El campo
				es del propio pack base, no uno que core mantenga estable. Si cambia, la ruta no coincide con
				nada y el hallazgo vuelve a la fila sin ningún aviso. En su lugar falla la prueba de la
				página.
			</p>

			<h3 id="rules">Reglas</h3>
			<p>
				Una regla tiene la forma de los módulos de regla de core:{" "}
				<code>{"{ id, meta, runInPage }"}</code>, y <code>applicability</code> cuando solo se aplica
				a veces, con el mismo <code>ctx</code>.
			</p>
			<p>
				<code>runInPage(ctx)</code> se ejecuta en la página. Así que solo usa <code>ctx</code>, nunca
				una variable o un módulo de fuera. Solo lee: las reglas de un pack se ejecutan después de las
				de core, y los helpers y las opciones que reciben son de solo lectura.
			</p>
			<p>
				Solo lectura es una norma, no un entorno aislado: nada impide que el código de una regla haga
				más. Carga solo packs de confianza. Consulta la{" "}
				<a href={`${core}/SECURITY.md`}>política de seguridad</a> de core en GitHub.
			</p>
			<p>Tres atajos necesitan poco o ningún código:</p>
			<dl>
				<dt>Una variante</dt>
				<dd>
					Ejecuta una regla de core con otros ajustes (
					<code>{"{ id, from: 'contrast-minimum', config: { normalTextRatio: 7 }, meta }"}</code>).
					Un umbral admite un número finito mayor que 0, y una opción uno de sus valores listados.{" "}
					<code>definePack</code> rechaza cualquier otra cosa.
				</dd>
				<dd>
					Gradúa sus hallazgos como lo hace su regla de core, salvo que dé otro{" "}
					<code>defaultSeverity</code>, que mantiene esa única gravedad, o sus propios{" "}
					<code>severities</code>.
				</dd>
				<dt>Una sustitución</dt>
				<dd>
					Reemplaza una regla de core. Se enumera en <code>overrides</code>, y en el{" "}
					<code>overriddenBuiltinIds</code> de los resultados.
				</dd>
				<dd>
					Mantiene la graduación de la regla de core solo cuando esa regla tiene un único nivel. Si
					no, sus hallazgos toman la gravedad que devuelve o su <code>defaultSeverity</code>, salvo
					que declare su propio <code>meta.severities</code>.
				</dd>
				<dt>Una regla de core tal cual</dt>
				<dd>Solo necesita su id en un perfil o en un resultado agregado.</dd>
			</dl>
			<p>
				Cómo escribir una regla está en la{" "}
				<a href={`${core}/docs/RULE_AUTHORING.md`}>guía de autoría de reglas</a> de core en GitHub.
			</p>
			<p>
				La <a href={`${core}/docs/RULE_SETTINGS.md`}>lista de ajustes de reglas</a> de core en
				GitHub da cada ajuste que las reglas de core ofrecen a una variante, con su valor
				predeterminado, los valores que admite y lo que cambia. <code>getChecksCatalog()</code> da
				lo mismo como <code>variantSettings</code> de cada regla. Así es como la versión de un
				requisito de otro estándar, o una decisión que WCAG deja a quien evalúa, se ejecuta con el
				código de core. Por ejemplo, con core 1.14 o posterior:
			</p>
			<ul>
				<li>
					<code>contrast-minimum</code> ofrece opciones para el texto que parece un logotipo (
					<code>logoText</code>), una página con un control para cambiar a más contraste (
					<code>contrastSwitch</code>) y el texto seminegrita (<code>semiBold</code>).
				</li>
				<li>
					<code>valid-lang</code> ofrece <code>codes: 'iso639'</code> para un estándar, como RGAA,
					que acepta cualquier código de idioma ISO 639.
				</li>
			</ul>

			<h3 id="severity-levels">Qué gravedad tiene cada hallazgo</h3>
			<p>
				Una regla puede graduar sus hallazgos, de modo que cada uno lleve su propio{" "}
				<code>severity</code> y un <code>severityBasis</code> que dice por qué. Declara los niveles
				en <code>meta.severities</code>, cada uno con <code>when</code> y <code>why</code> y sus
				claves de mensaje, como hacen las reglas de core. El resultado toma entonces el nivel más
				alto entre sus hallazgos.
			</p>
			<p>
				Un nivel enumera los <code>reasonCodes</code> que cubre. Cada código pertenece a un solo
				nivel y está entre los de la propia regla; <code>definePack</code> rechaza cualquier otro.
				Una regla sin <code>meta.severities</code> mantiene una sola gravedad, la que devuelve o su{" "}
				<code>defaultSeverity</code>.
			</p>
			<p>
				Un pack escrito para core 1.19 informa de las gravedades que informaba. La{" "}
				<a href={`${core}/docs/RULE_AUTHORING.md#metaseverities`}>guía de autoría de reglas</a> de
				core en GitHub describe los campos. Consulta{" "}
				<a href="/results-reports/output-schema/#severity-per-finding">Una gravedad por hallazgo</a>{" "}
				para lo que informa un análisis.
			</p>

			<h3 id="review-steps">Cómo comprueba una persona un <code>cantTell</code></h3>
			<p>
				Una regla que puede dejar un hallazgo sin decidir puede indicar, por código de motivo, cómo
				lo responde una persona, como hacen las reglas de core (ver{" "}
				<a href="/results-reports/output-schema/#how-to-check">«Cómo comprobarlo»</a> en el
				esquema de salida): unos pocos pasos que parten del elemento que nombra el hallazgo, y
				luego lo que se ve si pasa y si falla.
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"meta.review = {",
					"  GENERIC_LINK_NAME: {",
					"    steps: ['Find the link the report names.', 'Read the text around it.'],",
					"    passWhen: 'The text around the link says where it goes.',",
					"    failWhen: 'Nothing near the link says where it goes, which fails WCAG 2.4.4.'",
					"  }",
					"};",
				]}
			/>
			<p>
				<code>definePack</code> comprueba la forma: de 1 a 6 pasos y un <code>passWhen</code> y un{" "}
				<code>failWhen</code> no vacíos por código de motivo. Core 1.14.0 y posteriores.
			</p>
			<p>
				Una regla puede declarar sus códigos de motivo en <code>meta.reasonCodes</code> (
				<code>['GENERIC_LINK_NAME']</code>). Entonces da pasos solo para un código que declara ahí o
				que nombra en su <code>runInPage</code>, así que se rechaza un código mal escrito.
				Declararlos vale la pena por esa comprobación.
			</p>
			<p>
				Los pasos se escriben en inglés. Con core 1.15.0 o posterior, los diccionarios de un pack
				pueden traducirlos; consulta <a href="#messages">Mensajes e idiomas</a>.
			</p>
			<p>
				Los pasos no entran en la página. <code>runDomRulesInPage</code> con{" "}
				<code>engineOptions.packs</code> los añade al resultado. Para un resultado obtenido en una
				página, lo hace <code>{"addHowToCheck(result, { packs })"}</code>.
			</p>
			<p>
				Una variante tiene los pasos de su regla de core, traducidos, así que no necesita ninguno.
				Una sustitución, como una regla personalizada, no tiene ninguno.
			</p>
			<p>
				Con core 1.15.0 o posterior, un paso puede nombrar lo que encontró el hallazgo.{" "}
				<code>{"{{role|none}}"}</code> se lee como el <code>role</code> del hallazgo, de sus{" "}
				<code>i18n.params</code> o <code>data.details</code>. Donde no hay hallazgo, en una página
				de procedimientos, se lee como <code>none</code>. <code>definePack</code> rechaza un
				marcador sin su texto.
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"meta.review = {",
					"  PRESENTATIONAL_ATTRIBUTE_UNSUPPORTED: {",
					"    steps: ['Find the element the report names, and read its {{attributes|aria-* attributes}}.'],",
					"    passWhen: 'The element is only for layout, and {{attributes|the attribute}} can be removed.',",
					"    failWhen: 'The element stands for a control, which role {{role|none}} hides.'",
					"  }",
					"};",
				]}
			/>
			<p>
				Una regla dice qué facetas de un criterio prueba en <code>meta.coverage.facetsBySc</code>{" "}
				(<code>{"{ '2.4.4': ['link-text-descriptive-evidence'] }"}</code>). Sus pasos se unen
				entonces a los <a href="/conformance/procedures/">procedimientos</a> de ese criterio como lo
				hacen los de core.
			</p>
			<p>
				Un estándar que juzga las reglas de core por código de motivo también puede dar sus propios
				pasos para un código de una regla de core, en <code>standard.review</code>. Un hallazgo por
				el que solo preguntan sus perfiles los lee en lugar de los de core, que nombran WCAG.
			</p>
			<p>
				Con core 1.16.0 o posterior,{" "}
				<code>{"howToCheckFor(ruleId, code, locale, { packs, profile })"}</code> los lee del mismo
				modo sin un hallazgo. <code>reviewByVersion</code> da a cada versión del estándar sus propios
				pasos, para que los pasos que nombran un requisito puedan seguir la numeración de la
				versión.
			</p>

			<h3 id="procedures">Cómo lo evalúa una persona: procedimientos</h3>
			<p>
				Core dice cómo evalúa una persona a mano cada criterio de WCAG que evalúan sus reglas,
				faceta por faceta (ver <a href="/conformance/procedures/">Procedimientos de prueba</a>).
				Con core 1.15.0 o posterior, un pack de estándar da lo mismo para sus propios requisitos, en{" "}
				<code>standard.procedures</code>. Van por versión y requisito, cada uno con su{" "}
				<code>title</code>, en una de cuatro formas:
			</p>
			<DataTable
				label="Formas de los procedimientos de un requisito"
				rowKey="id"
				columns={[
					{ key: "form", label: "Forma", width: "38%", wrap: true },
					{ key: "means", label: "Qué significa", wrap: true },
				]}
				rows={procedureFormRows}
			/>
			<CodeBlock
				lang="js"
				lines={[
					"standard: {",
					"  // ...",
					"  procedures: {",
					"    '1.0': {",
					"      '4.2': { title: 'Images have a text alternative', wcag: '1.1.1' },",
					"      '7.1': {",
					"        title: 'Every form has a text version',",
					"        facets: [{",
					"          id: 'text-version',",
					"          label: 'Each form can be had as a text document',",
					"          automation: 'manual',              // full, partial or manual (the default)",
					"          tools: ['keyboard'],               // keyboard, pointer, screen-reader, zoom, contrast-theme, devtools",
					"          steps: ['Find each form on the page.', 'Look next to it for a link to a text version.'],",
					"          passWhen: 'Every form has a text version.',",
					"          failWhen: 'A form has no text version, which fails {{requirement}}.'",
					"        }]",
					"      }",
					"    }",
					"  }",
					"}",
				]}
			/>
			<p>
				Escribe un procedimiento para toda la página y para alguien sin formación en accesibilidad.
				Da de uno a ocho pasos breves en un navegador, con sus herramientas de desarrollo, un
				teclado y, cuando importa, un lector de pantalla. Luego di lo que ve si cumple y si falla.
			</p>
			<p>
				<code>{"{{requirement}}"}</code> se rellena con el nombre del estándar y el requisito como el
				que se lee («City Standard 7.1»).
			</p>
			<p>
				<code>surea11y-pack new --kind standard</code> escribe <code>procedures.js</code> con un
				ejemplo de cada forma. También escribe una prueba de que cada requisito de cada versión
				tiene un procedimiento para cada una de sus facetas. Un estándar que reformula WCAG uno a
				uno obtiene la primera forma para cada requisito de <code>ruleMappedStandard</code>.
			</p>
			<p>
				Con core 1.16.0 o posterior, una faceta también enumera las reglas de core que el mapeo del
				estándar envía a lo que evalúa, en sus <code>rules</code> y sus <code>mappedRules</code>.
				Así, una prueba que solo comprueban reglas de core no parece sin comprobar.
			</p>
			<p>
				El mapa de un estándar puede vincular reglas a algo más fino que los requisitos de sus
				procedimientos, como las pruebas de un criterio. Entonces nombra en cada faceta los ids que
				usa su mapeo, en <code>mappedRequirements</code>.
			</p>
			<p>Un estándar también puede dar:</p>
			<dl>
				<dt><code>groups</code></dt>
				<dd>Sus temas o capítulos, por versión.</dd>
				<dt><code>relatesTo</code></dt>
				<dd>
					En un requisito propio: los criterios de WCAG con los que se relaciona sin reformularlos.
				</dd>
				<dt><code>notes</code></dt>
				<dd>Lo que debe saber quien lee antes de usar los procedimientos de una versión.</dd>
				<dt><code>lang</code>, <code>translations</code></dt>
				<dd>
					Su propio texto está escrito en un idioma, <code>lang</code>, inglés por defecto.{" "}
					<code>translations</code> lo da en otros, con el texto que traduce como clave, así que una
					traducción nunca sobrevive al texto del que se hizo.
				</dd>
			</dl>
			<p>
				Un estándar que declara sus idiomas se lee en uno de ellos de principio a fin, incluidos los
				procedimientos de core, así que una página nunca mezcla dos.{" "}
				<code>packTranslationCoverage(pack)</code> dice hasta dónde llega cada traducción.
			</p>
			<p>
				La <a href={`${core}/docs/PACKS.md#how-a-person-assesses-it-procedures`}>guía de packs</a> de
				core, en GitHub, tiene cada campo y lo que comprueba <code>definePack</code>.
			</p>

			<h3 id="messages">Mensajes e idiomas</h3>
			<p>
				Cada texto que muestra una regla tiene una clave, guardada por idioma en{" "}
				<code>i18n/&lt;locale&gt;.json</code> y enumerada en los <code>dictionaries</code> del pack.
				Un análisis con <code>engineOptions.locale: 'fr'</code> muestra los textos en francés; si el pack no
				incluye un diccionario para el idioma solicitado, se muestran en inglés. Las
				claves de un pack son propias y empiezan por su espacio de nombres: un pack no puede cambiar
				un mensaje de core en un idioma que core incluye.
			</p>
			<p>
				Con core 1.15.0 o posterior, los pasos de una regla se traducen del mismo modo, con las claves que
				usan los pasos de core: el prefijo de la regla (su <code>titleKey</code> sin{" "}
				<code>_title</code>), <code>_review_</code>, el código de motivo y luego{" "}
				<code>{"step<n>"}</code>, <code>pass</code> o <code>fail</code>:
			</p>
			<CodeBlock
				lang="json"
				lines={[
					"{",
					"  \"acmeLinkTextSpecific_review_GENERIC_LINK_NAME_step1\": \"Trouvez le lien que le rapport désigne.\",",
					"  \"acmeLinkTextSpecific_review_GENERIC_LINK_NAME_pass\": \"Le texte autour du lien dit où il mène.\",",
					"  \"acmeLinkTextSpecific_review_GENERIC_LINK_NAME_fail\": \"Rien près du lien ne dit où il mène, ce qui enfreint le critère 2.4.4 des WCAG.\"",
					"}",
				]}
			/>
			<p>
				El <code>howToCheck</code> de un hallazgo y los procedimientos los muestran en esa
				configuración regional, y en inglés cada texto que le falte.
			</p>
			<p>
				Con core 1.16.0 o posterior, <code>checkPack</code> informa de un diccionario que traduce
				solo una parte de una entrada: algunos de sus pasos y no los demás. Eso haría que una persona
				leyera sus pasos en dos idiomas.
			</p>
			<p>
				Para una configuración regional que core no incluye (<code>pt</code>), el diccionario de un
				pack también puede dar las claves de core. Eso traduce allí las reglas de core y sus
				procedimientos.
			</p>
			<p>
				Los pasos propios de un estándar para los códigos de core (<code>standard.review</code>) se
				traducen con claves formadas por la <code>key</code> del estándar,{" "}
				<code>_standardReview_</code>, el id de la regla de core y el código de motivo, y luego{" "}
				<code>{"step<n>"}</code>, <code>pass</code> o <code>fail</code> (
				<code>acme_standardReview_aria-valid-attr-value_ARIA_HASPOPUP_ROLE_MISMATCH_step1</code>).
				Un hallazgo los lee solo donde el diccionario traduce la entrada entera, y el inglés en caso
				contrario. Estable desde core 1.18.0.
			</p>
			<p>
				Las claves no nombran ninguna versión del estándar: traducen <code>standard.review</code>.
				Una versión cuyos propios pasos reemplazan una entrada (<code>reviewByVersion</code>) se lee
				ahí en inglés, nunca con las palabras de otra versión. La excepción es un texto traducido por
				id (<code>{"review.<rule>.<CODE>.*"}</code> en <code>standard.texts</code>).{" "}
				<code>checkPack</code> informa de una clave cuya entrada reemplaza una versión.
			</p>
			<h3>Traducciones por id</h3>
			<p>
				<code>standard.texts</code> traduce un estándar por versión según qué es cada texto y no
				según su redacción (<code>requirements.4.2.title</code>, <code>groups.4.title</code>,{" "}
				<code>review.&lt;rule&gt;.&lt;CODE&gt;.steps</code>). Así, dos textos redactados igual pueden
				traducirse por separado, y una versión puede redactar un id a su manera. Core 1.16.0 y
				posteriores; estable desde la 1.18.0.
			</p>
			<p>
				Un texto con su clave en <code>texts</code> se lee de ahí; uno sin ella, de{" "}
				<code>translations</code>. Así un estándar puede pasar de uno a otro texto a texto.
			</p>
			<p>
				Las claves unen ids con puntos. Por eso <code>definePack</code> rechaza un estándar con{" "}
				<code>texts</code> donde dos ids darían las mismas claves: un id con un segmento{" "}
				<code>facets</code> o <code>replace</code>.
			</p>

			<h3 id="laws">La ley para la que se usa un perfil</h3>
			<p>
				Un perfil puede nombrar la ley para la que se usa (<code>law</code>), una de las{" "}
				<code>standard.laws</code> de su estándar. Los resultados y el informe dicen entonces para
				qué ley se ejecutó un análisis. Core 1.16.0 y posteriores; estable desde la 1.18.0.
			</p>
			<p>
				Core comprueba los requisitos de un estándar; identifica la ley y no la documenta. Una ley
				tiene su <code>name</code> y su <code>jurisdiction</code>, ambos obligatorios, y{" "}
				<code>sources</code>, enlaces a su texto oficial (solo https). Nada más: core 1.17.0 eliminó{" "}
				<code>appliesTo</code>, <code>exemptions</code>, <code>since</code> y{" "}
				<code>enforcement</code>, y los rechaza. <code>standard.lawTexts</code> traduce el nombre de
				una ley por id.
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"laws: {",
					"  'city-public': {",
					"    name: 'City Accessibility Act, section 4',",
					"    jurisdiction: 'DE-BY',                 // 'FR', 'DE-BY', 'EU'…",
						"    sources: [{ title: 'Official journal', url: 'https://example.org/act' }]",
					"  }",
					"},",
					"profiles: { 'city-1.0': { version: '1.0', tags: ['city'], mappedRules: true, law: 'city-public' } }",
				]}
			/>
			<p>
				<strong>Core nunca decide a quién se aplica una ley.</strong> Nombra la ley:
			</p>
			<ul>
				<li>
					Los resultados nombran la ley del perfil en <code>engine.law</code>. En un análisis de
					varios perfiles, solo la nombran cuando todos los perfiles sirven a la misma ley. Consulta{" "}
					<a href="/results-reports/output-schema/">Esquema de salida</a>.
				</li>
				<li>
					El <a href="/results-reports/html-report/">Informe HTML</a> la muestra junto al perfil.
				</li>
				<li>
					<code>{"listProcedures({ profile })"}</code> enumera solo los requisitos que pide esa ley.
				</li>
				<li>
					<code>describePacks</code> enumera las leyes de cada estándar con los perfiles que las
					usan.
				</li>
				<li>
					<code>lawOf(standard, id, locale)</code> de <code>@surea11y/core/pack</code> da una ley
					con su nombre en un idioma.
				</li>
			</ul>
			<p>Un estándar derivado de otro nombra sus propias leyes; no las hereda.</p>
			<p>
				Un estándar puede servir a varias leyes, y un requisito puede pedirlo solo alguna de ellas.
				El requisito las enumera entonces, en <code>laws</code> en su entrada de{" "}
				<code>standard.procedures</code>, estable con core 1.20.0 y posteriores. Uno sin{" "}
				<code>laws</code> lo piden todas.
			</p>
			<p>
				Con core 1.18.0 o posterior, un requisito ni se enumera ni se juzga bajo un perfil cuya ley
				no está entre sus <code>laws</code>, o que no sirve a ninguna. El análisis deja fuera su
				resultado agregado y lo nombra en <code>engine.profileExcludes.requirements</code>.
			</p>

			<h3 id="experimental">API experimentales</h3>
			<p>
				Core marca algunas API como experimentales. Pueden cambiar en una versión menor, nunca en un
				parche, y pasan a ser estables o se eliminan en un plazo de dos versiones menores. Ninguna
				es experimental en core 1.20.
			</p>
			<p>
				Core 1.20.0 hizo estable el <code>laws</code> de un requisito, que el análisis respeta
				desde la 1.18.0. Un pack que lo usa puede declarar un rango <code>^</code>.
			</p>
			<p>
				Core 1.19.0 hizo estables el <code>uses</code> de un pack y{" "}
				<code>surea11y-pack new --kind derived</code>, experimentales desde la 1.17.0.
			</p>
			<p>Core 1.18.0 hizo estables las API que eran experimentales desde la 1.16.0:</p>
			<ul>
				<li>los estándares como datos</li>
				<li>las pruebas bajo los requisitos</li>
				<li>
					los estándares construidos sobre otros (<code>deriveStandard</code> y{" "}
					<code>basedOn</code>)
				</li>
				<li>
					las traducciones por id y <code>reviewByVersion</code>
				</li>
				<li>las leyes</li>
				<li>
					las claves de diccionario <code>_standardReview_</code>
				</li>
				<li>
					el <code>data.details.lean</code> de <code>skip-link</code>
				</li>
			</ul>
			<p>Las leyes mostraron lo que significa experimental: la 1.17.0 eliminó cuatro de sus campos.</p>
			<p>
				Un pack que usa una API experimental declara un rango de <code>core</code> que no admite
				ninguna versión menor posterior (<code>'~1.20.0'</code>), ya que la siguiente versión menor
				puede cambiarla. <code>checkPack</code> informa de uno más amplio, también de un rango que
				admite la siguiente versión mayor (<code>{"'~1.20.0 || ^2.0.0'"}</code>).{" "}
				<code>describePacks</code> enumera lo que usa cada pack.
			</p>
			<p>
				Core 1.18.0 omite un pack que declaró <code>~1.16</code> o <code>~1.17</code> por las API
				que la 1.18.0 hizo estables, con el motivo en <code>skippedPacks</code>. Vuelve a ejecutarse
				cuando amplía su rango a <code>'^1.18.0'</code>, como hizo la 1.5.0 del{" "}
				<a href="#en-301-549-pack">pack de EN 301 549</a>.
			</p>
			<p>
				Un pack derivado escrito por core 1.17 o 1.18 declara <code>~1.17.0</code> o{" "}
				<code>~1.18.0</code>, así que core 1.19.0 lo omite. Vuelve a ejecutarse cuando amplía su
				rango a <code>'^1.19.0'</code>.
			</p>
			<p>
				Todo lo demás de esta página es estable en toda la 1.x. La{" "}
				<a href={`${core}/docs/API_STABILITY.md#experimental-may-change-in-a-minor`}>política de estabilidad de la API</a>{" "}
				de core en GitHub mantiene la lista.
			</p>

			<h3 id="test-lint-document">Probarlo, pasarle el lint y documentarlo</h3>
			<dl>
				<dt>Las pruebas</dt>
				<dd>
					Usan <code>@surea11y/core/testing</code>, lo mismo que usan las pruebas de reglas del propio
					core. <code>runa11yCoreOnHtml(html, {"{ engineOptions }"})</code> analiza HTML en jsdom, y{" "}
					<code>assertRule(result, ruleId, outcome)</code> comprueba una regla. Necesita jsdom como
					dependencia de desarrollo.
				</dd>
				<dd>
					Con packs, el análisis los ejecuta tanto desde los objetos de pack como tal como los tiene
					una página. Así, una regla que lee una variable de fuera de su función falla su prueba.
				</dd>
				<dt>Las comprobaciones</dt>
				<dd>
					<code>definePack</code> lanza un error que nombra cada problema, así que fallan las pruebas
					del propio pack. <code>checkPack(pack)</code> devuelve la misma lista sin lanzar nada, y
					comprueba también la versión de core instalada.
				</dd>
				<dd>
					Ambos ejecutan las comprobaciones propias de un estándar sobre sus tablas (
					<code>validate</code>) contra las reglas de core y las del pack, como hace un análisis. Una
					versión sin su <code>wcagVersion</code>, o un hallazgo enviado a un requisito que la tabla no
					tiene, se rechaza ahí en lugar de hacer que todos los análisis omitan el pack. Core 1.14.0 y
					posteriores.
				</dd>
				<dd>
					Con core 1.18.0 o posterior, ambos preparan además el pack como lo hace un análisis, con los
					packs que usa. Rechazan aquello por lo que un análisis lo omitiría, enumerado a continuación.
				</dd>
			</dl>
			<ul>
				<li>
					Una variante cuyo <code>from</code> no nombra ninguna regla, o nombra una regla que no
					declara ajustes.
				</li>
				<li>
					Un <code>rules</code>, <code>severity</code> o <code>exclude.rules</code> de un perfil que no
					nombra ninguna regla, o una <code>severity</code> que no es un nivel.
				</li>
				<li>
					Un <code>checksIds</code> de un resultado agregado que no nombra ninguna regla.
				</li>
				<li>
					Un nivel de gravedad cuyo código de motivo está también en otro nivel, o no está entre los{" "}
					<code>meta.reasonCodes</code> de la regla.
				</li>
				<li>Un estándar nombrado como uno de los de core.</li>
			</ul>
			<p>
				<code>checkPack</code> informa también de un campo de perfil que ningún perfil tiene (
				<code>rule</code> por <code>rules</code>). Informa de una etiqueta en los <code>tags</code> de
				un perfil que no lleva ninguna regla ni resultado agregado, que no selecciona nada. El pack se
				sigue cargando.
			</p>
			<dl>
				<dt>El lint</dt>
				<dd>
					<code>npm run lint</code> (<code>@surea11y/core/eslint-plugin</code>) somete las reglas del
					pack a las mismas reglas de lint que las de core.
				</dd>
				<dt>La documentación</dt>
				<dd>
					<code>npm run docs</code> (<code>surea11y-pack docs</code>) escribe el{" "}
					<code>docs/RULE_CATALOG.md</code> del pack. Ejecuta en Chromium todos los ejemplos de su{" "}
					<code>docs/RULE_EXAMPLES.md</code>; <code>CHROMIUM_EXECUTABLE_PATH</code> nombra otra
					compilación de Chromium. <code>--check</code> falla cuando alguno de los dos está
					desactualizado, para la CI del pack.
				</dd>
			</dl>

			<h3 id="publish">Publicarlo</h3>
			<p>
				El paquete generado es <code>private</code>. Elige su licencia, define{" "}
				<code>license</code> y quita <code>private</code> en <code>package.json</code>, y ejecuta{" "}
				<code>npm publish</code>. Mantén <code>@surea11y/core</code> como dependencia peer, con el
				rango en <code>core</code>.
			</p>
			<p>
				Semver cubre aquello sobre lo que se construye un pack: un pack escrito para core 1.11 sigue
				funcionando con versiones 1.x posteriores. Para tus propios usuarios, el id de una regla y sus
				códigos de motivo son lo que guardan sus líneas base: cambia el nombre de uno o elimínalo solo
				en una versión mayor del pack.
			</p>
			<p>
				La guía completa, desde una carpeta vacía hasta un pack publicado, es{" "}
				<a href={`${core}/docs/PACKS.md`}>
					<code>PACKS.md</code>
				</a>{" "}
				de core en GitHub, y cada campo está en la referencia de packs de{" "}
				<a href={`${core}/docs/ENGINE_OPTIONS.md#packs--rules-and-standards-from-outside-core`}>
					<code>ENGINE_OPTIONS.md</code>
				</a>
				.
			</p>
		</>
	);
}
