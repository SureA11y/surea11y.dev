import React from "react";
import { CodeBlock } from "./design-system/core/CodeBlock.jsx";
import { DataTable } from "./design-system/data/DataTable.jsx";
import localeData from "../data/locales.generated.json";

const core = "https://github.com/SureA11y/core/blob/main";

const localeCoverageRows = localeData.locales.map((l) => ({
	id: l.id,
	locale: <code>{l.id}</code>,
	name: l.name,
	file: <code>{l.file}</code>,
	keys: String(l.keys),
	untranslated: l.canonical ? "— (el conjunto canónico/de reserva)" : String(l.stillEnglish),
}));

// Sample output for getLocaleCoverage(), built from the same generated data
// as the table above so the numbers can't drift apart.
const coverageSampleLines = [
	"const { getLocaleCoverage } = require('@surea11y/core');",
	"",
	"getLocaleCoverage();",
	"// {",
	"//   sourceLocale: 'en',",
	`//   totalKeys: ${localeData.totalKeys},`,
	"//   locales: [",
	...localeData.locales
		.filter((l) => !l.canonical)
		.slice(0, 2)
		.map(
			(l) =>
				`//     { locale: '${l.id}', total: ${l.keys}, translated: ${l.keys - l.stillEnglish}, missing: ${l.missing}, orphaned: [], percent: ${Math.round(((l.keys - l.stillEnglish) / l.keys) * 1000) / 10} },`,
		),
	"//     ...",
	"//   ]",
	"// }",
];

const reviewDictionaryRows = [
	{
		id: "node",
		who: <><code>runDomRulesInPage</code>, <code>addHowToCheck</code>, <code>howToCheckFor</code>, <code>renderHtmlReport</code></>,
		how: <>Desde el paquete instalado, buscados por la configuración regional en minúsculas (<code>fr-ca</code>, después <code>fr</code>), y el inglés en último lugar.</>,
	},
	{
		id: "browser",
		who: "Código que se ejecuta en un navegador (un spec de Cypress)",
		how: <><code>{"applyHowToCheck(result, { en, fr })"}</code> de <code>@surea11y/core/how-to-check</code>, con los diccionarios que importa como <code>@surea11y/core/review/&lt;locale&gt;</code>.</>,
	},
	{
		id: "bundle",
		who: <><code>a11ycore.openReport(result)</code> en el bundle del navegador</>,
		how: <>Se obtienen de junto al bundle, o se pasan como <code>{"{ reviewDictionaries }"}</code>.</>,
	},
];

const localeReasonRows = [
	{ id: "ok", reason: <code>ok</code>, meaning: "Obtuviste exactamente lo que pediste, y ese diccionario contiene todas las claves." },
	{
		id: "primary-subtag",
		reason: <code>primary-subtag</code>,
		meaning: (
			<>
				Tu código incluía una subetiqueta sin diccionario propio, así que se usó su idioma base:
				pediste <code>de-DE</code> y obtuviste <code>de</code>. Es normal y esperado; no hay nada
				que corregir. Una diferencia solo de mayúsculas/minúsculas no es esto: <code>DE</code>{" "}
				informa <code>ok</code>.
			</>
		),
	},
	{
		id: "dictionary-not-loaded",
		reason: <code>dictionary-not-loaded</code>,
		meaning: "El proyecto incluye ese idioma, pero esta copia del motor no lo trae incorporado y no se proporcionó ninguno. En la práctica: el paquete independiente para navegador sin su archivo lateral de configuración regional.",
	},
	{
		id: "unknown-locale",
		reason: <code>unknown-locale</code>,
		meaning: (
			<>
				El proyecto no tiene esa traducción en absoluto, así que se usó inglés. <code>ko</code> y{" "}
				<code>pt-BR</code> caen ambos aquí actualmente.
			</>
		),
	},
	{
		id: "partial-dictionary",
		reason: <code>partial-dictionary</code>,
		meaning: "Se usó el diccionario, pero le faltan algunas claves (que tampoco da su idioma base), así que esas cadenas concretas recurrieron al inglés.",
	},
];

const dictionaryLocationRows = [
	{ id: "require", how: <code>require('@surea11y/core')</code>, what: "Toda la configuración regional, incorporada. Nada que configurar." },
	{
		id: "binding",
		how: (
			<>
				Una integración (<code>binding</code>) (Playwright, Cypress, …)
			</>
		),
		what: "Toda la configuración regional, incorporada. Nada que configurar.",
	},
	{
		id: "browser",
		how: <code>surea11y.browser.js</code>,
		what: (
			<>
				Inglés. Carga <code>surea11y.i18n.&lt;locale&gt;.js</code> después de él para cualquier otro
				idioma.
			</>
		),
	},
];

export function LocalesContent() {
	return (
		<>
			<p>
				El título y la descripción de cada regla, y el resumen y la pista de cada ocurrencia, salen
				de una búsqueda en un diccionario basado en claves. Nada está codificado de forma fija por
				idioma.
			</p>

			<h2>Cobertura actual de configuración regional</h2>
			<DataTable
				label="Cobertura de configuraciones regionales"
				rowKey="id"
				columns={[
					{ key: "locale", label: "Configuración regional", width: "18%" },
					{ key: "file", label: "Archivo", width: "24%" },
					{ key: "keys", label: "Claves", width: "12%" },
					{ key: "untranslated", label: "No traducidos", wrap: true },
				]}
				rows={localeCoverageRows.map((r) => ({
					...r,
					locale: (
						<>
							{r.locale} ({r.name})
						</>
					),
				}))}
			/>
			<p>
				"No traducidos" cuenta los valores que coinciden carácter por carácter con el texto en
				inglés. No cuentan las palabras que con razón son iguales en un idioma:
			</p>
			<ul>
				<li>
					en francés <em lang="fr">Orientation</em>, <em lang="fr">Interruptions</em> y{" "}
					<em lang="fr">Occurrences</em>;
				</li>
				<li>
					en alemán <em lang="de">Frame</em>, <em lang="de">Frames</em>,{" "}
					<em lang="de">Element</em> y <em lang="de">Scan</em>;
				</li>
				<li>en español <em lang="es">Selector</em>.</li>
			</ul>
			<p>
				Cada una figura en una lista con el texto en inglés con el que se comprobó, y cuenta como
				traducida. Si el inglés cambia, la entrada deja de aplicarse. La cadena cuenta entonces
				como no traducida hasta que alguien la vuelva a comprobar.
			</p>
			<p>El recuento no puede ver dos cosas:</p>
			<ul>
				<li>
					una palabra en inglés que quede dentro de una frase por lo demás traducida. Eso se
					detecta leyendo el texto, y no queda ninguna en las configuraciones regionales de arriba;
				</li>
				<li>
					si una traducción es precisa, o usa los términos de accesibilidad habituales de un
					idioma. Para eso hace falta alguien que lea ese idioma.
				</li>
			</ul>

			<h3 id="reading-coverage-from-the-package">Leer la cobertura desde el paquete</h3>
			<p>
				Las mismas cifras están disponibles en tiempo de ejecución, a partir de los diccionarios
				que incluye el paquete instalado. Una herramienta o un sitio de documentación puede
				mostrarlas sin una copia del repositorio:
			</p>
			<CodeBlock lang="js" lines={coverageSampleLines} />
			<p>Para cada configuración regional:</p>
			<dl>
				<dt><code>total</code></dt>
				<dd>El número de claves en inglés con el que se mide.</dd>
				<dt><code>translated</code></dt>
				<dd>Cuántos de sus valores difieren del inglés o figuran como iguales con razón.</dd>
				<dt><code>missing</code></dt>
				<dd>Cuántas claves le faltan. Se muestran en inglés.</dd>
				<dt><code>orphaned</code></dt>
				<dd>Las claves que tiene y el inglés no.</dd>
			</dl>
			<p>
				<code>total - translated</code> es la columna "No traducidos" de arriba, incluidas las
				claves que faltan. Las claves que un perfil deja fuera de una configuración regional a
				propósito no se cuentan.
			</p>
			<p>
				El informe de cobertura del propio repositorio y esta función comparten una única
				implementación, así que siempre coinciden. El informe cuenta por separado los diccionarios
				de core y los de cada perfil. Esta función cuenta el diccionario combinado que usa un
				análisis.
			</p>
			<p>
				<code>getLocaleCoverage()</code> es una exportación con soporte. Consulta{" "}
				<a href={`${core}/docs/API_STABILITY.md#extension-points`}>
					<code>API_STABILITY.md</code>, puntos de extensión
				</a>{" "}
				(en GitHub, en inglés).
			</p>
			<p>
				Los archivos de configuración regional son JSON simples: un mapa plano de clave a cadena
				traducida, en el mismo orden de claves que <code>en.json</code>. No contienen nada más, así
				que contribuir con un idioma significa editar texto y nunca tocar código.
			</p>
			<p>
				Cada configuración regional contiene todas las claves que tiene <code>en.json</code>.{" "}
				<code>npm run i18n:sync</code> lo mantiene así. Ejecútalo después de cualquier cambio en{" "}
				<code>en.json</code>, y reescribe cada archivo de configuración regional no inglés para que
				coincida:
			</p>
			<ul>
				<li>añade las claves nuevas;</li>
				<li>elimina las claves que <code>en.json</code> ya no tiene;</li>
				<li>deja intactas las traducciones existentes.</li>
			</ul>
			<p>
				Una clave que añade se inicializa con el texto en inglés, lo cual cuenta como no traducido
				hasta que alguien lo reemplace.
			</p>

			<h2>Seleccionar una configuración regional</h2>
			<CodeBlock lang="js" lines={["runDomRulesInPage(url, null, { locale: 'fr' }, null);"]} />
			<p>
				El valor predeterminado es <code>'en'</code> si se omite. Se acepta cualquier cadena:{" "}
				<strong>una configuración regional no reconocida nunca es un error</strong>.
			</p>

			<h2>Cómo se elige una configuración regional</h2>
			<p>
				Ocurren dos cosas, en este orden. Confundirlas es la fuente habitual de confusión, así que
				se describen por separado.
			</p>
			<h3>Paso 1: elegir un diccionario (una vez por análisis)</h3>
			<ol>
				<li>
					Usa el diccionario que coincide con tu código. <code>de</code> encuentra{" "}
					<code>de.json</code>. Las mayúsculas/minúsculas no importan: <code>pt-br</code>,{" "}
					<code>pt-BR</code> y <code>PT-BR</code> encuentran todos <code>pt-BR.json</code>.
				</li>
				<li>
					Si no, elimina todo lo que sigue al primer <code>-</code> y prueba con eso.{" "}
					<code>de-DE</code> encuentra <code>de.json</code>; <code>de-AT</code> también.
				</li>
				<li>Si no, usa inglés.</li>
			</ol>
			<p>
				Así que solo necesitas un <code>de-DE.json</code> si el alemán de Austria y de Alemania
				realmente debe leerse de forma distinta. Publica <code>de.json</code> y toda variante de
				alemán queda cubierta.
			</p>
			<h3>Paso 2: resolver cada cadena (por cadena)</h3>
			<p>
				Después, cada cadena se busca de forma individual, empezando por el diccionario de tu
				código:
			</p>
			<ol>
				<li>
					Toma el valor de la clave del diccionario de tu código: primero tu propio{" "}
					<code>engineOptions.messages</code> para él, después el del motor.
				</li>
				<li>
					Si tu código lleva una subetiqueta y esa clave falta, tómala del idioma base, de nuevo
					primero la tuya y después la del motor. Con <code>locale: 'de-AT'</code> y{" "}
					<code>{"messages: { 'de-AT': { … one key … } }"}</code>, esa clave es la tuya y todas las
					demás cadenas son el alemán incorporado.
				</li>
				<li>
					Si esa clave sigue faltando, toma la inglesa: primero tu propio{" "}
					<code>engineOptions.messages.en</code>, después la del motor. Así, una clave que das solo
					en inglés se muestra en inglés con cualquier configuración regional. Una sobrescritura en
					inglés también se aplica cuando la configuración regional recurrió al inglés.
				</li>
				<li>
					Si el inglés tampoco la tiene, usa el texto literal que la propia regla lleva. No
					debería ocurrir con una clave incorporada, pero puede pasar con una escrita a mano.
				</li>
			</ol>
			<p>
				<strong>El resultado nunca es un vacío, un <code>undefined</code>, ni un error lanzado.</strong>{" "}
				Una traducción a medias se muestra en tu idioma donde existe, después en su idioma base, y
				en inglés en todo lo demás.
			</p>

			<h2>Saber qué configuración regional obtuviste realmente</h2>
			<p>
				El respaldo elegante tiene un inconveniente:{" "}
				<strong>pide un idioma que la compilación no incluye y obtienes inglés fluido de vuelta,
				sin nada en las cadenas que lo indique</strong>. Por eso cada resultado informa la
				resolución una vez, al principio:
			</p>
			<CodeBlock
				lang="json"
				lines={[
					'"engine": {',
					'  "tag": "a11ycore",',
					'  "schemaVersion": "1.0.0",',
					'  "locale": { "requested": "ko", "resolved": "en", "reason": "unknown-locale" }',
					"}",
				]}
			/>
			<dl>
				<dt><code>requested</code></dt>
				<dd>
					Lo que pediste, después de recortar espacios. Es <code>en</code> si no pasaste nada o
					pasaste algo que no es una cadena.
				</dd>
				<dt><code>resolved</code></dt>
				<dd>El diccionario que se usó.</dd>
				<dt><code>reason</code></dt>
				<dd>Uno de los valores siguientes.</dd>
			</dl>
			<DataTable
				label="Valores de locale.reason"
				rowKey="id"
				columns={[
					{ key: "reason", label: "reason", width: "26%" },
					{ key: "meaning", label: "Significado", wrap: true },
				]}
				rows={localeReasonRows}
			/>
			<p>
				Trata la lista como abierta: una versión posterior puede añadir un valor. Compara solo con
				los que te interesan y deja que el resto caiga en un valor por defecto.
			</p>
			<p>
				Si necesitas un idioma concreto, <code>requested !== resolved</code> es la condición que
				hay que comprobar en CI. También es cierta para el caso inofensivo de{" "}
				<code>primary-subtag</code>. Si una coincidencia de idioma base te resulta suficiente,
				condiciónalo a <code>reason === 'unknown-locale' || reason === 'dictionary-not-loaded'</code>{" "}
				en su lugar.
			</p>
			<p>
				Consulta <a href="/results-reports/output-schema/">Esquema de salida</a> para conocer el
				lugar de este campo en el resultado, y{" "}
				<a href={`${core}/docs/API_STABILITY.md`}><code>API_STABILITY.md</code></a> (en GitHub, en
				inglés) para saber qué se garantiza sobre él.
			</p>

			<h2>Dónde viven los diccionarios</h2>
			<p>Qué idiomas están disponibles depende de cómo cargues el motor.</p>
			<DataTable
				label="De dónde proceden los diccionarios"
				rowKey="id"
				columns={[
					{ key: "how", label: "Cómo lo cargas", width: "36%" },
					{ key: "what", label: "Qué obtienes", wrap: true },
				]}
				rows={dictionaryLocationRows}
			/>
			<p>
				El paquete está dividido porque viaja por la red a cada página que lo usa, y ninguna página
				necesita todos los idiomas. Mantener el inglés incorporado y el resto como opcional deja los
				demás idiomas fuera de la descarga. También evita que el paquete crezca a medida que se
				añaden idiomas.
			</p>
			<p>
				Cada archivo lateral, <code>surea11y.i18n.&lt;locale&gt;.js</code>, ocupa más o menos lo
				mismo que el texto en inglés al que sustituye (entre 310 y 390 KB hoy). Una página carga
				solo los que usa. Nada más cambia: el paquete de Node y las integraciones no se ven
				afectados.
			</p>
			<CodeBlock
				lang="html"
				lines={[
					'<script src="surea11y.browser.js"></script>',
					'<script src="surea11y.i18n.ja.js"></script>',
					"<script>",
					"  const result = a11ycore.runa11yCoreInPage(location.href, null, { locale: 'ja' }, null);",
					"</script>",
				]}
			/>
			<p>
				Pide un idioma cuyo archivo no cargaste y obtienes inglés, con{" "}
				<code>engine.locale.reason</code> establecido en <code>dictionary-not-loaded</code>. Es
				distinto de <code>unknown-locale</code>, que significa que el proyecto no tiene esa
				traducción en absoluto.
			</p>
			<p>
				En Node, el mismo archivo lateral es un módulo, y no necesita el paquete para navegador.{" "}
				<code>require('@surea11y/core/i18n/de')</code> devuelve{" "}
				<code>{"{ locale, messages }"}</code>: <code>locale</code> es <code>'de'</code>, y{" "}
				<code>messages</code> el mapa plano de clave a texto.
			</p>
			<p>
				Los mensajes de un pack están en sus propios diccionarios, que el pack enumera por
				configuración regional. En una configuración regional para la que el pack no tiene
				diccionario, sus mensajes aparecen en inglés. Consulta{" "}
				<a href="/configuration/packs/">Packs</a>.
			</p>

			<h3 id="review-dictionaries">Los diccionarios de revisión</h3>
			<p>
				Los pasos que explican a una persona cómo resolver un hallazgo sin decidir (
				<code>howToCheck</code>) están en diccionarios propios, en las mismas cinco configuraciones
				regionales. Consulta{" "}
				<a href="/results-reports/output-schema/#how-to-check">Cómo comprobarlo</a> en el esquema
				de salida.
			</p>
			<p>
				Se mantienen fuera de los diccionarios del motor para que los pasos nunca entren en el
				bundle ni en una página. Se añaden después del análisis, en Node, o mediante código que los
				importa. Necesitan core 1.14.0 o posterior.
			</p>
			<DataTable
				label="Quién lee los diccionarios de revisión"
				rowKey="id"
				columns={[
					{ key: "who", label: "Quién los lee", width: "40%", wrap: true },
					{ key: "how", label: "Cómo", wrap: true },
				]}
				rows={reviewDictionaryRows}
			/>
			<p>
				Un paso que falta en una configuración regional aparece en inglés, como un mensaje. Los
				pasos propios de una regla de pack están en inglés salvo que los traduzcan los diccionarios
				de su pack (core 1.15.0 y posteriores). Consulta{" "}
				<a href="/configuration/packs/#review-steps">Cómo comprueba una persona un <code>cantTell</code></a>{" "}
				en la página Packs.
			</p>
			<p>
				<code>getLocaleCoverage()</code> no cuenta estos diccionarios. Los pasos no llevan claves,
				así que para mostrarlos en otra configuración regional, añádelos de nuevo:
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"const { addHowToCheck } = require('@surea11y/core');",
					"",
					"const inFrench = addHowToCheck(result, { locale: 'fr' });",
				]}
			/>

			<h3 id="procedure-dictionaries">Los diccionarios de procedimientos</h3>
			<p>
				Los pasos de revisión se escriben a partir de los procedimientos de prueba de core: cómo
				evalúa una persona a mano cada criterio. Los diccionarios de revisión se generan a partir de
				ellos, en core 1.15.0 y posteriores. Consulta{" "}
				<a href="/conformance/procedures/">Procedimientos de prueba</a>.
			</p>
			<p>
				Los diccionarios de procedimientos, <code>{"@surea11y/core/procedures/<locale>"}</code>,
				contienen:
			</p>
			<ul>
				<li>los procedimientos generales;</li>
				<li>los nombres de las herramientas;</li>
				<li>las palabras de una página generada con ellos;</li>
				<li>
					los nombres de los principios, pautas y criterios de WCAG y de cada faceta, en la
					traducción publicada de WCAG de cada idioma.
				</li>
			</ul>
			<p>
				Las cinco configuraciones regionales tienen todos los textos, así que una página de
				procedimientos está en un solo idioma de principio a fin. <code>procedureLanguages()</code>{" "}
				lo indica para cada configuración regional, y para el estándar de un pack, que puede leerse
				en menos.
			</p>

			<h3>Proporcionar tu propio diccionario</h3>
			<p>
				<code>engineOptions.messages</code> acepta <code>{"{ [locale]: { key: value } }"}</code>.
				Tiene prioridad sobre cualquier cosa incorporada o cargada desde un archivo lateral. Úsalo
				para sobrescribir un puñado de cadenas o para un idioma que mantienes de forma privada:
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"runDomRulesInPage(url, null, {",
					"  locale: 'de',",
					"  messages: { de: { img_altPresent_title: 'Eigener Text' } }",
					"}, null);",
				]}
			/>
			<p>
				Las claves que no proporciones recurren al valor por defecto normalmente, así que una
				sobrescritura parcial es válida.
			</p>
			<p>
				Eso vale también para un código regional. Con <code>locale: 'de-AT'</code>,{" "}
				<code>{"messages: { 'de-AT': { … } }"}</code> sobrescribe esas cadenas. El resto sale del
				alemán (primero tu <code>messages.de</code>, después el alemán incorporado o del archivo
				lateral) y luego del inglés. <code>engine.locale</code> indica <code>ok</code> cuando el
				alemán cubre todas las claves.
			</p>
			<p>
				Las mayúsculas de la clave de la configuración regional tampoco importan aquí.{" "}
				<code>{"messages: { DE: … }"}</code> sobrescribe el alemán que muestra un análisis con{" "}
				<code>locale: 'de'</code>, y el alemán incorporado sigue por debajo.
			</p>

			<h2 id="language-specific-matching">Coincidencia específica por idioma</h2>
			<p>
				Cinco reglas juzgan el texto por frases conocidas, así que llevan listas de palabras además
				de mensajes:
			</p>
			<ul>
				<li>
					<code>link-name-quality</code> ("<span lang="en">click here</span>",
					「<span lang="ja">こちら</span>」);
				</li>
				<li>
					<code>heading-quality</code> ("<span lang="en">Untitled</span>",
					「<span lang="ja">見出し</span>」);
				</li>
				<li>
					<code>form-control-label-quality</code> ("<span lang="en">Label</span>",
					「<span lang="ja">入力欄</span>」);
				</li>
				<li>
					<code>page-title-patterns</code> ("<span lang="en">Home</span>",
					「<span lang="ja">トップページ</span>」);
				</li>
				<li>
					<code>media-alternative-transcript-evidence</code> ("<span lang="en">transcript</span>",
					「<span lang="ja">文字起こし</span>」).
				</li>
			</ul>
			<p>
				Cada lista cubre <code>en</code>, <code>de</code>, <code>es</code>, <code>fr</code> y{" "}
				<code>ja</code>. La regla <code>skip-link</code> reconoce la redacción de los enlaces de
				salto en esos mismos cinco idiomas.
			</p>
			<p>
				El inglés se comprueba siempre. Encima se añade la lista del idioma propio del elemento. Ese
				idioma se toma del atributo <code>lang</code> más cercano (el del elemento{" "}
				<code>&lt;html&gt;</code> para el título de la página).
			</p>
			<p>
				Comprobar todas las listas en todas partes marcaría palabras que son genéricas en un idioma
				y un nombre real en otro, como "<span lang="fr">Suite</span>" o
				"<span lang="fr">Plus</span>" en una página en inglés. Todas las listas se comprueban solo
				en estos casos:
			</p>
			<ul>
				<li>
					<code>link-name-quality</code>, cuando no hay ningún <code>lang</code> declarado en el
					árbol por encima del enlace, ya que el enlace puede estar en cualquiera de los idiomas;
				</li>
				<li>
					las palabras de transcripción, siempre: son distintivas en todos los idiomas, y una página
					puede enlazar una transcripción en otro idioma;
				</li>
				<li>
					los títulos por defecto que un editor, una plantilla inicial o un CMS da a una página a la
					que nadie puso nombre ("<span lang="en">Untitled</span>", "Sin título",
					"<span lang="de">Ohne Titel</span>", "<span lang="fr">Sans titre</span>",
					「<span lang="ja">無題</span>」, "<span lang="en">Document</span>",
					"<span lang="en">Just another WordPress site</span>").{" "}
					<code>page-title-patterns</code> los considera genéricos sea cual sea el idioma de la
					página.
				</li>
			</ul>
			<p>
				El texto se normaliza primero en NFKC, así que coinciden las formas de ancho completo como
				「<span lang="ja">見出し２</span>」.
			</p>
			<p>
				<code>page-title-patterns</code> también cuenta cada carácter chino, japonés o coreano como
				dos al decidir si un título es demasiado corto, ya que 「<span lang="ja">お問い合わせ</span>」
				es un título completo de seis caracteres.
			</p>

			<h2>Dónde se usan las claves</h2>
			<p>Varios espacios de nombres de claves, todos resueltos de la misma manera:</p>
			<dl>
				<dt>A nivel de regla</dt>
				<dd>
					<code>meta.i18n.titleKey</code> / <code>meta.i18n.descriptionKey</code> resuelven el{" "}
					<code>title</code>/<code>description</code> de una regla en cada entrada de{" "}
					<code>checksResults[]</code>.
				</dd>
				<dt>Informe HTML</dt>
				<dd>
					Las claves <code>report_*</code> etiquetan la página que genera{" "}
					<code>@surea11y/core/report</code>: encabezados, columnas de tabla, nombres de resultados
					y gravedades, el titular, el paginador. El informe las lee en el idioma al que se resolvió
					el análisis, así que un diccionario también traduce el informe.
				</dd>
				<dt>A nivel de compuesto</dt>
				<dd>
					El <code>title</code>/<code>description</code> de cada resultado agregado de{" "}
					<code>rulesResults[]</code>, con el nombre publicado del criterio de conformidad en cada
					idioma.
				</dd>
				<dt>A nivel de ocurrencia</dt>
				<dd>
					<code>i18n.summaryKey</code> / <code>i18n.hintKey</code>, con <code>i18n.params</code>{" "}
					para la interpolación de <code>{"{{placeholder}}"}</code>, resuelven el{" "}
					<code>summary</code>/<code>hint</code> de una ocurrencia. <code>i18n.whyKey</code> /{" "}
					<code>i18n.cautionKey</code> resuelven del mismo modo el <code>why</code> y el{" "}
					<code>caution</code> de una tendencia. Consulta{" "}
					<a href="/results-reports/output-schema/">Esquema de salida</a>, y{" "}
					<a href="#decimals-in-messages">Decimales en los mensajes</a> más abajo.
				</dd>
				<dt>Revisión</dt>
				<dd>
					<code>{"<prefix>_review_<CODE>_step<n>"}</code>, <code>_pass</code> y{" "}
					<code>_fail</code>, en <a href="#review-dictionaries">Los diccionarios de revisión</a>: el{" "}
					<code>howToCheck</code> de una ocurrencia sin decidir.
				</dd>
				<dt>Procedimientos</dt>
				<dd>
					<code>{"wcag_<criterion>_<facet>_step<n>"}</code>, <code>_pass</code> y{" "}
					<code>_fail</code>, <code>{"tool_<id>"}</code> y <code>render_*</code>, en{" "}
					<a href="#procedure-dictionaries">Los diccionarios de procedimientos</a>.
				</dd>
			</dl>
			<p>
				Las claves de regla, de compuesto y de ocurrencia se incluyen en el resultado junto con el
				texto ya resuelto. Así puedes volver a renderizar un resultado guardado en una configuración
				regional distinta sin volver a analizar.
			</p>

			<h3 id="decimals-in-messages">Decimales en los mensajes</h3>
			<p>
				Algunos parámetros tienen nombre de medida: el nombre termina en <code>ratio</code>,{" "}
				<code>threshold</code> o <code>Px</code>, como <code>ratio</code>, <code>bestRatio</code>,{" "}
				<code>fontSizePx</code>. Cuando el valor es un decimal, el mensaje lo escribe con el
				separador decimal de su idioma, no de su región:
			</p>
			<ul>
				<li>"2,85:1" en francés, alemán y español;</li>
				<li>"2.85:1" en inglés y japonés.</li>
			</ul>
			<p>
				Así que <code>en-ZA</code> escribe "2.85:1", y <code>fr-CA</code> y <code>de-AT</code>,
				"2,85:1". Un decimal escrito en una cadena de un diccionario ("4,5:1") sigue la misma regla.
			</p>
			<p>
				<code>data.details</code> y <code>metrics</code> conservan números.{" "}
				<code>i18n.params</code> conserva cada valor sin formatear, con punto (
				<code>ratio: "2.85"</code>, una cadena). Necesita core 1.18.0 o posterior.
			</p>

			<h2 id="help-with-translations">Ayuda con las traducciones</h2>
			<p>
				Cualquier idioma que aún no esté en la tabla de arriba es bienvenido, tanto para los
				mensajes del motor como para este sitio, y también lo es la ayuda que no llega a traducir
				un idioma entero. Traducir no requiere código: los mensajes del motor son archivos de
				textos, y cada página de este sitio tiene un archivo por idioma.
			</p>
			<dl>
				<dt>Informa de un texto incorrecto o poco claro</dt>
				<dd>
					En un idioma que leas. Para un mensaje del motor, abre una{" "}
					<a href="https://github.com/SureA11y/core/issues/new?template=translation.md">incidencia de traducción en el motor</a>.
					Para una página de este sitio, abre{" "}
					<a href="https://github.com/SureA11y/surea11y.dev/issues/new?template=translation.md">una en el sitio</a>.
				</dd>
				<dt>Revisa un idioma</dt>
				<dd>
					Si es tu lengua materna y trabajas en accesibilidad, únete a{" "}
					<a href={`${core}/docs/I18N.md#translation-reviewers`}>las personas revisoras de traducciones</a>.
					Se les avisa cuando una traducción del motor o de este sitio las necesita.
				</dd>
				<dt>Pide un idioma</dt>
				<dd>
					Pide el que necesites, aunque no puedas traducirlo tú, con una{" "}
					<a href="https://github.com/SureA11y/core/issues/new?template=translation.md">incidencia de traducción en el motor</a>.
				</dd>
				<dt>Traduce</dt>
				<dd>
					<a href={`${core}/docs/I18N.md#adding-your-language`}>
						<span lang="en">Adding your language</span>
					</a>{" "}
					(en inglés) explica los pasos para los mensajes del motor, y{" "}
					<a href="https://github.com/SureA11y/surea11y.dev#adding-a-language">el README del sitio</a>,
					los de sus páginas.
				</dd>
			</dl>
			<p>
				Un idioma nuevo, en el motor o en este sitio, se incorpora cuando alguien que lo habla
				como lengua materna y trabaja en accesibilidad lo ha revisado. La revisión mira más que la
				gramática: que cada texto diga lo que dice el inglés, con las palabras que usan quienes
				prueban o corrigen páginas en ese idioma.
			</p>
			<p>
				Un borrador de traducción automática es un buen punto de partida, siempre que después una
				persona lea cada cadena frente al inglés. Corregir unas pocas cadenas no necesita esa
				revisión.
			</p>
			<p>
				Quien revisa es tan bienvenido como quien traduce. Consulta{" "}
				<a href={`${core}/docs/I18N.md#review-by-a-native-speaker`}>
					<span lang="en">Review by a native speaker</span>
				</a>{" "}
				(en GitHub, en inglés).
			</p>
		</>
	);
}
