import React from "react";
import { CodeBlock } from "./design-system/core/CodeBlock.jsx";
import { DataTable } from "./design-system/data/DataTable.jsx";

const core = "https://github.com/SureA11y/core/blob/main";

const codes = (list) =>
	list.map((c, i) => (
		<React.Fragment key={c}>
			{i > 0 && ", "}
			<code>{c}</code>
		</React.Fragment>
	));

const baselineMoves = [
	{ id: "text-missing", rules: ["img-alt-present", "embed-text-alternative-present", "object-text-alternative-present", "svg-image-text-alternative-present", "svg-text-alternative-present", "video-poster-text-alternative-present"], from: ["DEFAULT"], to: ["TEXT_ALTERNATIVE_MISSING"] },
	{ id: "area-alt", rules: ["area-alt-present"], from: ["DEFAULT"], to: ["TEXT_ALTERNATIVE_MISSING", "TEXT_ALTERNATIVE_EMPTY"] },
	{ id: "canvas", rules: ["canvas-text-alternative-present"], from: ["DEFAULT"], to: ["TEXT_ALTERNATIVE_MISSING", "ROLE_IMG_NAME_MISSING"] },
	{ id: "text-review", rules: ["area-alt-quality", "canvas-text-alternative-quality", "embed-text-alternative-quality", "input-image-alt-quality", "object-text-alternative-quality"], from: ["DEFAULT"], to: ["TEXT_ALTERNATIVE_REVIEW"] },
	{ id: "img-quality", rules: ["img-alt-quality", "svg-text-alternative-quality"], from: ["DEFAULT"], to: ["TEXT_ALTERNATIVE_REVIEW", "IMAGE_ONLY_CONTROL_CONTENT"] },
	{ id: "img-decorative", rules: ["img-alt-decorative"], from: ["EXCLUDED_ELEMENT_REVIEW"], to: ["IMAGE_ONLY_CONTROL_CONTENT"] },
	{ id: "input-image", rules: ["input-image-alt-decorative"], from: ["DEFAULT"], to: ["NAME_FROM_ELSEWHERE_REVIEW"] },
	{ id: "manual-review", rules: ["manual-review"], from: ["DEFAULT"], to: ["KEYBOARD_REVIEW"] },
	{ id: "list-children", rules: ["list-children-valid"], from: ["LIST_INVALID_CHILD"], to: ["LIST_ITEM_ROLE_OVERRIDDEN"] },
	{ id: "listitem-parent", rules: ["listitem-parent-valid"], from: ["LISTITEM_INVALID_PARENT"], to: ["LIST_ROLE_OVERRIDDEN"] },
	{ id: "prohibited-children", rules: ["aria-prohibited-children"], from: ["ARIA_PROHIBITED_CHILD_ROLELESS"], to: ["ARIA_PROHIBITED_CHILD"] },
	{ id: "duplicate-id", rules: ["duplicate-id"], from: ["DUPLICATE_ID"], to: ["DUPLICATE_ID_IN_SHADOW_TREE"] },
	{ id: "valid-lang", rules: ["valid-lang"], from: ["ELEMENT_LANG_INVALID"], to: ["DEFAULT_LANG_INVALID"] },
	{ id: "p-as-heading", rules: ["p-as-heading"], from: ["BOLD_LARGE_PARAGRAPH", "BOLD_LARGE_DIV"], to: ["HEADING_LIKE_NUMBER", "HEADING_LIKE_LINK"] },
].map((row) => ({ ...row, rules: codes(row.rules), from: codes(row.from), to: codes(row.to) }));

const baselineMoves122 = [
	{
		id: "same-color-link",
		rules: <code>link-in-text-block</code>,
		from: <code>COLOR_ONLY_DIFFERENTIATION</code>,
		to: <><code>LINK_SAME_COLOR_AS_TEXT</code> (un enlace del mismo color que el texto que lo rodea, ahora <code>cantTell</code>)</>,
	},
];

const baselineMoves121 = [
	{
		id: "measured-background",
		rules: <code>contrast-enhanced</code>,
		from: <code>CONTRAST_UNREACHABLE_ANY_BACKGROUND</code>,
		to: <><code>BELOW_THRESHOLD</code> (texto cuyo fondo ahora se puede medir, como un degradado sencillo)</>,
	},
];

const baselineMoves120 = [
	{
		id: "radiogroup",
		rules: <code>aria-prohibited-children</code>,
		from: <><code>ARIA_PROHIBITED_CHILD</code>, <code>ARIA_PROHIBITED_CHILD_ROLELESS</code></>,
		to: <><code>ARIA_PROHIBITED_CHILD_RADIOGROUP</code> (un hijo de un <code>role="radiogroup"</code> que no es un radio, ahora <code>cantTell</code>)</>,
	},
];

const baselineMoves118 = [
	{
		id: "marquee",
		rules: <code>deprecated-elements-not-used</code>,
		from: <code>MARQUEE_PAUSE_MECHANISM_UNKNOWN</code>,
		to: <><code>MARQUEE_STOPS_ONLY_ON_HOVER</code> (un marquee que se detiene solo mientras el puntero está encima)</>,
	},
	{
		id: "placeholder-title",
		rules: <code>page-title-patterns</code>,
		from: <code>titleReview</code>,
		to: <><code>placeholderTitle</code> (un marcador de posición que quedó en el título, como <code>undefined</code> o <code>{"{{title}}"}</code>)</>,
	},
];

export function BaselineContent() {
	return (
		<>
			<p>
				Un control estricto en CI ("fallar la compilación ante cualquier resultado{" "}
				<code>fail</code>") frena la adopción. Un equipo que analiza por primera vez un sitio
				existente e imperfecto no puede publicar nada hasta corregir cada violación preexistente.
			</p>
			<p>
				Un baseline permite al equipo decir "estas N ya se conocen: no bloquees por ellas, pero
				falla en cuanto aparezca una genuinamente nueva".
			</p>
			<CodeBlock
				lines={[
					"# Once: record every current fail occurrence, does not fail the build.",
					{ text: "surea11y scan ./dist/index.html --write-baseline baseline.json", command: true },
					"",
					"# Commit baseline.json to git.",
					"",
					"# From then on, in CI: only a NEW (not-yet-baselined) fail occurrence gates the build.",
					{ text: "surea11y scan ./dist/index.html --baseline baseline.json", command: true },
				]}
			/>
			<p>
				Incorpora el archivo de baseline a git. Así, aceptar más deuda de accesibilidad se convierte
				en una decisión explícita y revisable: una violación nueva aparece como una fila nueva en el
				diff del archivo en un PR, no como un cambio silencioso en un recuento.
			</p>

			<h2>Cuándo es útil</h2>
			<dl>
				<dt>Adoptar el análisis en un sitio existente</dt>
				<dd>
					Un primer análisis en un sitio maduro puede revelar cientos de violaciones preexistentes.
					Registrarlas en el baseline una sola vez elimina el bloqueo de inmediato, en lugar de
					exigir "corregir todo primero".
				</dd>
				<dt>Remediación incremental con un avance visible</dt>
				<dd>
					Corrige violaciones por lotes y regenera el baseline con <code>--write-baseline</code> de
					vez en cuando. El diff de git de cada regeneración se <em>reduce</em> a medida que
					desaparecen entradas. El archivo se convierte en un rastreador de progreso, y un PR que
					corrige un lote muestra exactamente qué se limpió.
				</dd>
				<dt>Contenido de terceros o de proveedores que no controlas</dt>
				<dd>
					Una página incrusta un widget (burbuja de chat, unidad de anuncios, iframe de pago) con
					violaciones conocidas que no puedes corregir. Registrar solo esas ocurrencias es más
					preciso que excluir todo el subárbol con <code>excludeSelectors</code> (ver{" "}
					<a href="/configuration/engine-options/#rule-scoped-excludeselectors"><code>excludeSelectors</code> por regla</a>
					). Los problemas nuevos en cualquier lugar cercano, incluido tu propio código, siguen
					bloqueando con normalidad.
				</dd>
				<dt>Red de seguridad contra regresiones durante una refactorización grande</dt>
				<dd>
					A mitad de una migración, algunas reglas pueden fallar durante un tiempo, de formas ya
					rastreadas y en proceso de corrección a lo largo de muchos PR. Registrar ese conjunto
					conocido sigue detectando regresiones nuevas <em>no relacionadas</em> de otros PR, en
					lugar de desactivar el control o bloquear cada PR con él.
				</dd>
				<dt>Despliegue escalonado de una regla nueva o más estricta</dt>
				<dd>
					Activa una regla, o un nivel completo de WCAG, contra el que la base de código aún no está
					limpia. Registra los huecos existentes y bloquea de inmediato: no entra ninguna violación{" "}
					<em>nueva</em> de esa regla mientras el trabajo pendiente se limpia por separado. No hace
					falta esperar a que la base de código cumpla.
				</dd>
			</dl>

			<h2>Cómo funciona la coincidencia</h2>
			<p>
				Nada en la estructura de una ocurrencia es una identidad perfecta e independiente de la
				posición en la página (ver <a href="/results-reports/output-schema/">Esquema de salida</a>).{" "}
				<code>selector</code> y <code>structuralPath</code> se derivan ambos de la posición del
				elemento en el DOM. Cualquiera de los dos puede cambiar cuando se modifica marcado{" "}
				<em>no relacionado</em> en otra parte de la página, aunque el elemento marcado no haya
				cambiado.
			</p>
			<p>En su lugar, la identidad de una entrada de baseline es:</p>
			<CodeBlock lines={["ruleId + reasonCode + html"]} />
			<dl>
				<dt><code>reasonCode</code></dt>
				<dd>
					El código específico de la regla, de <code>occurrence.data.details.reasonCode</code>. Vale{" "}
					<code>"DEFAULT"</code> por defecto cuando una regla no establece uno, o establece algo que
					no sea una cadena no vacía.
				</dd>
				<dt><code>html</code></dt>
				<dd>El fragmento de outer-HTML de la ocurrencia.</dd>
			</dl>
			<p>
				Esto se basa en el contenido, no en la posición. Sobrevive a que el elemento marcado se mueva
				por la página (un reordenamiento, un elemento hermano no relacionado añadido o eliminado)
				siempre que su propio marcado no cambie.
			</p>
			<p>
				Para un hallazgo sobre la propia página, informado en <code>&lt;html&gt;</code> o{" "}
				<code>&lt;body&gt;</code>, el fragmento es solo la etiqueta de apertura. Así, editar el
				contenido de la página no convierte el hallazgo en nuevo. Ejemplos:{" "}
				<a href="/rules/html-lang-attr-present/"><code>html-lang-attr-present</code></a>,{" "}
				<a href="/rules/bypass-blocks-present/"><code>bypass-blocks-present</code></a>,{" "}
				<a href="/rules/landmark-one-main/"><code>landmark-one-main</code></a>.
			</p>

			<h3 id="how-the-snippet-is-compared">Cómo se compara el fragmento</h3>
			<ul>
				<li>
					Los atributos de cada etiqueta se comparan ordenados por nombre, y sus nombres de clase
					ordenados. Una compilación que escribe <code>class="b a" src</code> donde la anterior
					escribió <code>src class="a b"</code> coincide. La comparación se hace en el momento de
					buscar coincidencias, así que los archivos de baseline más antiguos coinciden igual.
				</li>
				<li>
					Los nombres de clase se separan solo en espacios, tabuladores y saltos de línea, como los
					separa HTML. <code>class="a&nbsp;b"</code>, con un espacio de no separación, es una sola
					clase y no coincide con <code>class="a b"</code>.
				</li>
				<li>
					Una etiqueta de apertura que corta el límite de longitud del fragmento se ordena hasta
					donde llega.
				</li>
				<li>
					El <code>selector</code> sigue registrándose en el archivo de baseline, pero solo como
					contexto para una persona que lea un diff. Nunca se usa para la coincidencia de un hallazgo
					que tiene <code>html</code>.
				</li>
			</ul>

			<h3 id="when-a-finding-has-no-markup">Cuando un hallazgo no tiene marcado</h3>
			<p id="findings-without-markup">
				Un hallazgo sin <code>html</code> se identifica por su <code>selector</code>:{" "}
				<code>ruleId + reasonCode + selector</code>. Para un elemento dentro de un shadow root, los
				selectores de los hosts de shadow van delante. Ocurre en un análisis con{" "}
				<code>output.includeHtml: false</code>, o con una ocurrencia que una regla informa sin
				marcado. Requiere core 1.18.0 o posterior; antes, todos los fallos de una regla y un código
				compartían una clave, y una infracción nueva contaba como conocida.
			</p>
			<p>
				Esa clave se basa en la posición, así que <strong>cambia cuando cambia el selector</strong>.
				Un elemento hermano no relacionado añadido antes del elemento, o un contenedor a su
				alrededor, convierte el hallazgo en nuevo y su entrada antigua en obsoleta. Un elemento
				corregido mientras otro falla en su lugar se lee como conocido. Mantén{" "}
				<code>includeHtml</code> activado cuando generes un baseline, si puedes.
			</p>
			<p>
				Una entrada sin <code>html</code> ni <code>selector</code> sigue coincidiendo con un hallazgo
				así, después de buscar cada hallazgo con su propia clave.
			</p>

			<h3 id="dynamic-markup">Marcado dinámico</h3>
			<p>
				<strong>Limitación conocida</strong>: un elemento cuyo <em>propio</em> marcado incluye
				contenido dinámico (una marca de tiempo, un contador en vivo, un <code>id</code> generado
				aleatoriamente) nunca coincide consigo mismo entre dos análisis. Su fragmento{" "}
				<code>html</code> difiere cada vez. Para esas reglas y elementos, el baseline no ayuda; ver
				"Alternativa" más abajo.
			</p>

			<h3 id="counts-frames-and-compact-results">Recuentos, frames y resultados compactos</h3>
			<p>
				<strong>La coincidencia cuenta ocurrencias, no solo presencia.</strong> Supón que una
				página tiene 3 elementos con <code>ruleId</code>+<code>reasonCode</code>+<code>html</code>{" "}
				idénticos byte a byte (el mismo componente defectuoso repetido 3 veces) y el baseline solo
				registró 1. Un análisis nuevo devuelve 1 conocido y 2 nuevos, no los 3 como conocidos.
			</p>
			<p>
				Un hallazgo dentro de un frame de un resultado entre frames (
				<code>runa11yCoreAcrossFrames</code>) se distingue también por su frame. Su entrada registra
				la <strong>ruta</strong> del frame: los selectores de los elementos frame que llevan hasta él
				(<code>"frame": ["#checkout"]</code>). Solo coincide con un hallazgo en el frame de esa ruta.
			</p>
			<p>
				El mismo componente defectuoso en la página y en un frame son dos hallazgos. Las entradas
				sin <code>frame</code> son las de la propia página, así que un baseline escrito a partir de
				un análisis de un solo documento sigue coincidiendo con la página.
			</p>
			<p>
				Un resultado compacto (<code>engineOptions.output.detail: 'findings'</code>, ver{" "}
				<a href="/results-reports/output-schema/#top-level-result">Esquema de salida</a>) se lee
				como el resultado completo que representa, así que se informa igual.
			</p>

			<h3 id="stale-entries">Entradas obsoletas</h3>
			<p>
				Las entradas de baseline que no coinciden con nada en un análisis nuevo se indican como{" "}
				<strong>obsoletas</strong>. Puede que la violación se haya corregido, que el marcado del
				elemento haya cambiado o que el análisis no llegara a él (otro viewport, otro ámbito u otro
				conjunto de reglas).
			</p>
			<p>
				Esto es solo informativo y nunca bloquea la compilación. Revísalas y regenera el baseline
				con <code>--write-baseline</code> de vez en cuando para limpiarlas.
			</p>

			<h2 id="findings-that-lean-fail">Hallazgos que probablemente fallan</h2>
			<p>
				Un baseline registra fallos. Un hallazgo sin decidir no lo es, pero algunos apuntan a un
				fallo: la evidencia de la página indica un fallo sin demostrarlo. Consulta{" "}
				<a href="/results-reports/output-schema/#leans">Tendencias</a>.
			</p>
			<p>
				Una compilación puede bloquearse por ellos, con <code>leanFailAs</code> en los generadores
				de informes <a href="/results-reports/junit-report/#options">JUnit</a> y{" "}
				<a href="/results-reports/sarif-report/#options">SARIF</a>. Entonces necesita una forma de
				aceptar los que una página ya tiene, igual que acepta sus fallos. Pídelos al crear el
				baseline:
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"const { buildBaselineEntries } = require('@surea11y/core/baseline');",
					"",
					"const entries = buildBaselineEntries(result, { leanFail: true });",
				]}
			/>
			<p>
				Cada hallazgo que apunta a un fallo y bloquea con <code>leanFailAs</code> (
				<code>leaningFailures(result)</code> de <code>@surea11y/core</code>) recibe una entrada
				marcada con <code>"lean": "fail"</code>, después de los fallos:
			</p>
			<CodeBlock
				lang="json"
				lines={[
					'{ "ruleId": "heading-order", "reasonCode": "HEADING_ORDER_SKIPPED_LEVEL", "selector": "html > body > main > h3", "html": "<h3>Details</h3>", "lean": "fail" }',
				]}
			/>
			<p>
				Una entrada así solo coincide con un hallazgo que apunta a un fallo, con la misma identidad.
				Una entrada normal solo coincide con un fallo.
			</p>
			<p>Qué hacen estas entradas:</p>
			<ul>
				<li>
					Con <code>leanFailAs</code>, JUnit no bloquea por un hallazgo con el que coinciden. Su
					mensaje <code>&lt;skipped&gt;</code> lo cuenta entre los probables fallos conocidos.
				</li>
				<li>Con <code>leanFailAs</code>, SARIF deja un hallazgo coincidente como <code>warning</code>.</li>
				<li>Sin <code>leanFailAs</code>, las entradas no cambian nada.</li>
				<li>
					<code>matchBaseline</code> las deja fuera de sus cuentas, obsoletas incluidas, salvo que
					reciba <code>{"{ leanFail: true }"}</code>. Entonces las compara en <code>leanFail</code>{" "}
					(<code>{"{ total, knownCount, newCount, newOccurrences, staleCount }"}</code>).
				</li>
				<li><code>--write-baseline</code> solo escribe fallos.</li>
			</ul>
			<p>
				Las tendencias llegan en versiones menores, así que una actualización puede traer probables
				fallos que el baseline no tiene. Vuelve a crearlo con <code>leanFail: true</code> tras
				actualizar y revisa el diff. Cómo se eligen y se miden las tendencias está en{" "}
				<a href={`${core}/docs/LEANS.md`}>
					<code>LEANS.md</code>
				</a>{" "}
				(en GitHub, en inglés).
			</p>

			<h2 id="upgrading">Actualizar de versión</h2>
			<p>
				La identidad de un hallazgo incluye su código de motivo, y una versión menor puede darle uno
				nuevo. Una regla que no daba ninguno (<code>DEFAULT</code>) da uno, o un código se divide en
				dos según la causa. Consulta la{" "}
				<a href={`${core}/docs/API_STABILITY.md#finding-identity`}>identidad de un hallazgo</a> en{" "}
				<code>API_STABILITY.md</code> (en GitHub, en inglés).
			</p>
			<p>
				El hallazgo es el mismo, y un baseline escrito antes de actualizar sigue coincidiendo con
				él. Cada cambio figura en <code>src/baseline-moves.json</code> (regla, código antiguo,
				códigos nuevos). Una entrada con el código antiguo coincide con el hallazgo con uno nuevo
				cuando el resto de su identidad (la regla, el marcado y el frame) es el mismo.
			</p>
			<p>
				<code>matchBaseline</code> y la opción <code>baselineEntries</code> de los generadores de
				informes SARIF y JUnit lo leen. Una entrada se busca primero con el propio código del
				hallazgo. Así, nunca va a un hallazgo movido cuando otro hallazgo tiene exactamente esa
				identidad.
			</p>

			<h3 id="moves-by-release">Cambios por versión</h3>
			<p>
				La tabla cubre una versión menor: un cambio figura desde la versión en que llegó hasta la
				siguiente versión menor, que lo quita. Ni la 1.15, ni la 1.16, ni la 1.17, ni la 1.19
				movieron ningún hallazgo. La 1.22 mueve este, desde la 1.21:
			</p>
			<DataTable
				label="Códigos de motivo movidos en la 1.22"
				rowKey="id"
				columns={[
					{ key: "rules", label: "Regla", wrap: true, width: "30%" },
					{ key: "from", label: "Código antiguo", wrap: true },
					{ key: "to", label: "Código nuevo", wrap: true },
				]}
				rows={baselineMoves122}
			/>
			<p>
				Es una división: el código antiguo se mantiene para un enlace de otro color por debajo de 3:1. El hallazgo ya no es un fallo, así que su entrada en un baseline de fallos queda obsoleta. Una entrada marcada <code>lean: 'fail'</code> sigue coincidiendo con él.
			</p>
			<p>La 1.21 movió este, desde la 1.20, y la 1.22 lo quitó:</p>
			<DataTable
				label="Códigos de motivo movidos en la 1.21"
				rowKey="id"
				columns={[
					{ key: "rules", label: "Regla", wrap: true, width: "30%" },
					{ key: "from", label: "Código antiguo", wrap: true },
					{ key: "to", label: "Código nuevo", wrap: true },
				]}
				rows={baselineMoves121}
			/>
			<p>
				Es una división: el código antiguo se mantiene donde el fondo sigue sin poder medirse. Un baseline escrito por la 1.20 sigue coincidiendo con él en la 1.21.x, no en la 1.22.
			</p>
			<p>La 1.20 movió estos, desde la 1.19, y la 1.21 los quitó:</p>
			<DataTable
				label="Códigos de motivo movidos en la 1.20"
				rowKey="id"
				columns={[
					{ key: "rules", label: "Regla", wrap: true, width: "30%" },
					{ key: "from", label: "Código antiguo", wrap: true },
					{ key: "to", label: "Código nuevo", wrap: true },
				]}
				rows={baselineMoves120}
			/>
			<p>
				Los dos son divisiones: los códigos antiguos se mantienen para los hijos de cualquier otro
				contenedor. Un baseline escrito por la 1.19 sigue coincidiendo con estos en la 1.20.x, no en
				la 1.21.
			</p>
			<p>La 1.18 movió estos, desde la 1.17, y la 1.19 los quitó:</p>
			<DataTable
				label="Códigos de motivo movidos en la 1.18"
				rowKey="id"
				columns={[
					{ key: "rules", label: "Regla", wrap: true, width: "30%" },
					{ key: "from", label: "Código antiguo", wrap: true },
					{ key: "to", label: "Código nuevo", wrap: true },
				]}
				rows={baselineMoves118}
			/>
			<p>
				Los dos son divisiones: el código antiguo se mantiene para los demás hallazgos de la regla.
				Así, un baseline escrito por la 1.17 sigue coincidiendo con estos en la 1.18.x, no en la
				1.19. Ponlo al día en la 1.18.x, como se explica abajo, antes de pasar a la 1.19.
			</p>
			<p>La 1.14 movió estos, desde la 1.13, y la 1.15 los quitó:</p>
			<DataTable
				label="Códigos de motivo movidos en la 1.14"
				rowKey="id"
				columns={[
					{ key: "rules", label: "Regla", wrap: true, width: "45%" },
					{ key: "from", label: "Código antiguo", wrap: true },
					{ key: "to", label: "Código nuevo", wrap: true },
				]}
				rows={baselineMoves}
			/>
			<p>
				Así, un baseline escrito por la 1.13 sigue coincidiendo con estos en la 1.14.x, no en la
				1.15. Allí, una entrada con un código antiguo está obsoleta y su hallazgo es nuevo. Pon al
				día ese baseline en la 1.14.x, como se explica abajo, antes de pasar a la 1.15:{" "}
				<code>migrateBaselineEntries</code> de la 1.15 no conoce estos cambios. Un baseline escrito
				por la 1.14 sigue coincidiendo en la 1.15, la 1.16 y la 1.17.
			</p>

			<h3 id="bringing-a-baseline-up-to-date">Poner al día un baseline</h3>
			<p>
				Regenerar el baseline con <code>--write-baseline</code> (o{" "}
				<code>buildBaselineEntries</code>) tras actualizar escribe cada hallazgo con su código
				actual. La tabla deja de hacer falta. Pero también acepta cualquier hallazgo nuevo que
				traiga la actualización, así que revisa su diff.
			</p>
			<p>
				Para poner al día los códigos sin aceptar nada nuevo, reescribe el archivo con{" "}
				<code>migrateBaselineEntries</code> de <code>@surea11y/core/baseline</code>:
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"const { migrateBaselineEntries } = require('@surea11y/core/baseline');",
					"",
					"const file = JSON.parse(fs.readFileSync('baseline.json', 'utf8'));",
					"// With the scan's result, an entry for a split code takes the code its finding has now.",
					"file.entries = migrateBaselineEntries(file, result);",
					"fs.writeFileSync('baseline.json', JSON.stringify(file, null, 2) + '\\n');",
				]}
			/>
			<p>
				Devuelve una copia de las entradas con cada una movida a su código nuevo, y todas las demás
				como estaban. Sin un resultado, solo reescribe los cambios que puede deducir sin el
				hallazgo: un código que la regla ya no da y que pasó a uno solo nuevo (el{" "}
				<code>DEFAULT</code> de <code>img-alt-present</code>), no una división.
			</p>

			<h3 id="when-an-outcome-changes">Cuando cambia un resultado</h3>
			<p>
				Otra cosa es un hallazgo cuyo resultado cambió con la actualización. Una regla que hace
				fallar lo que preguntaba, o pregunta por lo que hacía fallar, da un hallazgo que el baseline
				no tenía, o deja de dar uno que tenía. El{" "}
				<a href={`${core}/CHANGELOG.md`}>registro de cambios</a> explica por qué.
			</p>
			<p>
				Lo mismo pasa con un hallazgo que deja de apuntar a un fallo. En la 1.18,{" "}
				<a href="/rules/aria-prohibited-attr/"><code>aria-prohibited-attr</code></a> juzga{" "}
				<code>&lt;p&gt;</code>, <code>&lt;strong&gt;</code>, <code>&lt;time&gt;</code> y otros
				elementos así por su rol. Así, <code>&lt;p aria-label&gt;</code> da{" "}
				<code>ARIA_ATTR_PROHIBITED</code>, sin tendencia, donde daba{" "}
				<code>ARIA_ATTR_PROHIBITED_ROLELESS_NEEDS_REVIEW</code>, que apuntaba a un fallo. Una
				entrada escrita para él con <code>leanFail: true</code> queda obsoleta en la 1.18.
			</p>

			<h2 id="several-profiles">Un análisis de varios perfiles</h2>
			<p>
				Un resultado de <a href="/configuration/engine-options/#several-profiles">varios perfiles</a>{" "}
				(<code>engineOptions.profile</code> como lista, core 1.15.0 y posteriores) recoge cada
				hallazgo una vez. Lo que cada perfil hace de él está en <code>verdicts</code>.
			</p>
			<p>
				Una entrada del baseline es el hallazgo, por regla, código de motivo y marcado. Así, una
				entrada lo cubre en todos los perfiles, y un baseline escrito a partir de un análisis de un
				perfil sigue coincidiendo con los mismos hallazgos en un análisis de varios.
			</p>

			<h2 id="scanning-at-several-viewport-widths">Analizar con varios anchos de viewport</h2>
			<p>
				Una entrada del baseline no registra el viewport, y la comparación no lo usa: el mismo
				elemento con el mismo defecto coincide con cualquier ancho. Eso encaja con una página cuyos
				hallazgos no dependen de su diseño.
			</p>
			<p>
				Una regla que depende del diseño puede fallar con un ancho y no con otro. Por ejemplo,{" "}
				<a href="/rules/text-spacing-content-loss/">
					<code>text-spacing-content-loss</code>
				</a>{" "}
				y{" "}
				<a href="/rules/target-size-minimum/">
					<code>target-size-minimum</code>
				</a>
				. Para una página analizada con varios anchos, mantén <strong>un baseline por ancho</strong>
				: <code>a11y-baseline-390.json</code>, <code>a11y-baseline-1280.json</code>.
			</p>
			<p>
				Un único baseline escrito a partir de todos los anchos sigue bloqueando correctamente, ya
				que un hallazgo solo es nuevo cuando ninguna entrada coincide con él. Pero entonces cada
				ejecución informa de los hallazgos de los demás anchos como obsoletos, así que el recuento
				de obsoletos deja de decirte qué se corrigió.
			</p>

			<h2 id="file-format">Formato del archivo</h2>
			<CodeBlock
				lang="json"
				lines={[
					"{",
					'  "version": 1,',
					'  "generatedAt": "2026-07-30T12:00:00.000Z",',
					'  "entries": [',
					'    { "ruleId": "img-alt-present", "reasonCode": "TEXT_ALTERNATIVE_MISSING", "selector": "html > body > img", "html": "<img src=\\"logo.png\\">" }',
					"  ]",
					"}",
				]}
			/>
			<p>
				<code>--baseline &lt;path&gt;</code> rechaza un archivo que no sea{" "}
				<code>{"{ version: 1, entries: [...] }"}</code> con un error claro de salida 2. No intenta
				adivinar un formato más antiguo o distinto. Desde <code>@surea11y/cli</code> 1.6.0 también
				rechaza un archivo con una entrada que no lo es, antes del análisis, nombrando el archivo y
				la entrada.
			</p>
			<p>
				<code>matchBaseline</code>, y la opción <code>baselineEntries</code> de los generadores de
				informes SARIF y JUnit, aceptan el archivo tal como se guardó (<code>JSON.parse</code> del
				mismo) o su lista <code>entries</code>. <code>null</code> o la ausencia de baseline no tiene
				entradas, así que todo fallo es nuevo.
			</p>
			<p>
				Cualquier otra cosa lanza un <code>TypeError</code> con{" "}
				<code>code: 'INVALID_BASELINE'</code> (core 1.16.0 y posteriores; las versiones anteriores lo
				leían como un baseline vacío, lo que hacía nuevo cada fallo sin avisar). El mensaje dice qué
				falla:
			</p>
			<ul>
				<li>una cadena, o un objeto sin lista <code>entries</code>;</li>
				<li>una entrada que no es un objeto o no tiene <code>ruleId</code>;</li>
				<li>
					un <code>reasonCode</code>, <code>selector</code> o <code>html</code> que no es ni una
					cadena ni <code>null</code>;
				</li>
				<li>un <code>frame</code> que no es una lista de cadenas.</li>
			</ul>
			<p>
				<code>migrateBaselineEntries</code> lo comprueba de la misma manera.
			</p>

			<h2 id="incomplete-scan">Un análisis incompleto</h2>
			<p>
				Un análisis que no comprobó todo lo que seleccionó no puede decir que no encontró nada
				nuevo. Su presupuesto de tiempo (<code>engineOptions.timeBudgetMs</code>, ver{" "}
				<a href="/configuration/engine-options/#a-time-budget-timebudgetms">Opciones del motor</a>)
				puede agotarse antes de que se ejecuten todas las reglas. Entonces{" "}
				<code>matchBaseline</code> añade <code>{"incomplete: { notRun }"}</code>, los ids de las
				reglas que no se ejecutaron, a lo que devuelve.
			</p>
			<p>
				Una puerta que lee <code>newCount</code> tiene que fallar también con{" "}
				<code>incomplete</code>, como hacen los generadores de informes SARIF y JUnit (un error por
				cada regla no ejecutada). No escribas un baseline a partir de un análisis así: no registra
				ninguno de los fallos de las reglas que no se ejecutaron.
			</p>

			<h3 id="capped-results">Resultados limitados</h3>
			<p>
				Un resultado limitado por <code>engineOptions.output.maxOccurrencesPerRule</code> (ver{" "}
				<a href="/results-reports/output-schema/#occurrence-cap">Esquema de salida</a>) solo enumera
				algunas de las ocurrencias de cada regla. No puede construir un baseline completo: los
				fallos que dejó fuera no tienen entrada, y cada análisis posterior los encuentra nuevos.
			</p>
			<p>
				<code>buildBaselineEntries</code> avisa cuando recibe un resultado así, o uno que su
				presupuesto de tiempo cortó. Escribe el baseline a partir de un análisis sin el límite.
			</p>
			<p>
				Frente a un baseline, un fallo que el límite dejó fuera no puede compararse con sus
				entradas, así que cuenta como nuevo. <code>matchBaseline</code> lo suma a{" "}
				<code>totalFail</code> y <code>newCount</code>, y dice cuántos en{" "}
				<code>incomplete.occurrencesOmitted</code>.
			</p>
			<p>
				Con <code>leanFail: true</code>, un hallazgo que apunta a un fallo y que el límite dejó
				fuera cuenta como nuevo de la misma forma. <code>leanFail</code> lo suma a su{" "}
				<code>total</code> y su <code>newCount</code>, y{" "}
				<code>incomplete.occurrencesOmittedLeaningFail</code> dice cuántos. Las entradas con las que
				habría coincidido pueden contar entonces como obsoletas.
			</p>

			<h2>
				Combinación con <code>--json</code>
			</h2>
			<p>
				Cuando <code>--baseline</code> o <code>--write-baseline</code> se usa junto con{" "}
				<code>--json</code>, el objeto impreso gana una clave <code>baseline</code> junto al
				resultado normal del motor. Esto es exclusivo de la salida de la CLI: no forma parte del
				contrato de resultado propio del motor descrito en el esquema de salida.
			</p>
			<ul>
				<li>
					<code>--write-baseline</code>:{" "}
					<code>{'{ mode: "write", path, entries: <number written> }'}</code>
				</li>
				<li>
					<code>--baseline</code>:{" "}
					<code>
						{'{ mode: "check", totalFail, knownCount, newCount, staleCount, newOccurrences: [...] }'}
					</code>
				</li>
			</ul>

			<h2>Alternativa: comparar dos análisis tú mismo</h2>
			<p>
				Puede que tus páginas no encajen en este modelo, con contenido dinámico intenso dentro de
				los propios elementos marcados. La alternativa que siempre funciona es comparar tú mismo dos
				salidas completas de <code>--json</code>. Consulta{" "}
				<a href={`${core}/docs/INTEGRATION.md#ci-gating-a-build-on-the-result`}>
					<code>INTEGRATION.md</code>
				</a>{" "}
				(en GitHub, en inglés). Eso te da control total sobre la lógica de identidad y coincidencia, a costa de
				tener que escribirla tú mismo.
			</p>
		</>
	);
}
