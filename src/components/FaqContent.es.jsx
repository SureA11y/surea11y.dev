import React from "react";
import { CodeBlock } from "./design-system/core/CodeBlock.jsx";

const core = "https://github.com/SureA11y/core/blob/main";

export function FaqContent() {
	return (
		<>
			<article>
				<h2 id="results-changed-1-19">"Mis resultados cambiaron al actualizar a core 1.19"</h2>
				<p>
					La 1.19.0 no cambia ningún resultado. Acelera los análisis a través de las integraciones y
					añade una forma de usar un umbral solo con fallos. La 1.19.1 y la 1.19.2 corrigen cómo leen la página algunas reglas. Lo que
					puedes notar:
				</p>
				<dl>
					<dt>Ninguna clave con valor <code>undefined</code></dt>
					<dd>
						Los resultados llevaban algunas claves sin valor: <code>summaryKey</code> e{" "}
						<code>i18nKey</code> de una comprobación en tres reglas, y{" "}
						<code>data.details.backgroundFillType</code> o <code>data.details.attr</code> en algunos
						hallazgos. Ahora esas claves se omiten, así que todos los drivers devuelven el mismo
						resultado.
					</dd>
					<dd>
						La salida JSON en Node no cambia. Selenium y WebdriverIO devolvían esos valores como{" "}
						<code>null</code>, así que una prueba de <code>=== null</code> sobre ellos ya no
						coincide. Una prueba que guarda una instantánea de un resultado verá desaparecer esas
						claves.
					</dd>
					<dt>Análisis más rápidos con las integraciones en la 1.8.0</dt>
					<dd>
						Las integraciones envían el motor de core a una página una vez por documento y, con la
						1.19, envían su compilación más pequeña para drivers. Los análisis posteriores de un
						documento solo envían sus argumentos. El motor queda en la página en una global no
						enumerable, <code>__surea11yEngine</code>. Los análisis con <code>--browser</code> de la
						CLI también son más rápidos desde la 1.7.1.
					</dd>
					<dd>
						Las integraciones en la 1.8.1 comprueban las hojas de estilo que la página no puede leer
						en la propia llamada del análisis, un viaje de ida y vuelta menos por análisis y frame. La
						CLI arranca más rápido desde la 1.7.2. Core 1.19.1 mide menos para el tamaño de los
						objetivos y el espaciado de texto en un análisis con alcance, con los mismos resultados.
					</dd>
					<dt>Un umbral solo con fallos</dt>
					<dd>
						<code>.failGate()</code> de las integraciones y <code>{"{ failGate: true }"}</code> de
						test-matchers (1.8.0) dejan fuera las reglas que nunca pueden fallar, con los mismos
						fallos. Consulta{" "}
						<a href="/getting-started/standalone/#only-the-fails">Solo los fallos</a> en Uso
						independiente.
					</dd>
					<dt>Core como dependencia peer desde las integraciones en la 2.0.0</dt>
					<dd>
						Las integraciones y test-matchers en la 2.0.0 toman <code>@surea11y/core</code> como
						dependencia peer, <code>^1.18.0</code>: analizan con el core que instala tu proyecto. Un{" "}
						<code>package.json</code> que incluye core, como hace cada línea de instalación de este
						sitio, no necesita cambios. npm y pnpm instalan una dependencia peer que falta; Yarn solo
						avisa, así que inclúyelo tú.
					</dd>
					<dt>Baselines de la 1.17</dt>
					<dd>
						La 1.19 quita los dos cambios de código de motivo de la 1.18. Consulta{" "}
						<a href="#baseline-after-upgrade">
							"Tras actualizar, mi baseline indica hallazgos conocidos como nuevos"
						</a>
						.
					</dd>
					<dt>Packs basados en otros packs</dt>
					<dd>
						<code>uses</code> de un pack es estable, así que un pack derivado puede declarar un rango{" "}
						<code>^</code>. Uno que declaró <code>~1.17.0</code> o <code>~1.18.0</code> se omite
						hasta que lo amplíe. Consulta{" "}
						<a href="/configuration/packs/#experimental">API experimentales</a> en Packs.
					</dd>

					<dt>La 1.19.1 juzga en conjunto el texto con line-clamp</dt>
					<dd>
						<a href="/rules/text-spacing-content-loss/">
							<code>text-spacing-content-loss</code>
						</a>{" "}
						ya no da otro resultado a una caja recortada cuando su texto está repartido en muchos
						nodos, como en el código resaltado. Un clamp que ya cortaba su texto es un extracto y
						pasa, salvo que su propio límite de altura muestre menos líneas con el espaciado, caso en
						que se pregunta. Uno que mostraba todo su texto falla cuando el espaciado corta parte.
					</dd>
					<dd>
						La regla mide como máximo 3.000 textos. Una página con más recibe una pregunta (
						<code>TEXT_LIMIT_REACHED</code>) en lugar de pasar, y un análisis con alcance mide primero
						su propio texto.
					</dd>

					<dt>La 1.19.1 deja fuera los glifos de iconos y los placeholders ocultos</dt>
					<dd>
						Una palabra que una fuente de iconos dibuja como un solo glifo, como{" "}
						<code>lightbulb</code>, ya no la miden las reglas de contraste, y{" "}
						<a href="/rules/label-in-name/">
							<code>label-in-name</code>
						</a>{" "}
						ya no la toma por palabras de la etiqueta. Eso incluye la fuente de iconos propia de un
						sistema de diseño. Donde la fuente no se cargó, la palabra se ve y se mide.
					</dd>
					<dd>
						Un placeholder que su estilo <code>::placeholder</code> oculta ya no se indica con 1:1. Un
						placeholder visible en un campo cuyo propio texto es transparente sí se mide.
					</dd>

					<dt>
						La 1.19.1 sigue <code>aria-owns</code> como los navegadores
					</dt>
					<dd>
						Un elemento que nombra el <code>aria-owns</code> de otro pertenece a ese propietario, con
						lo que contiene.{" "}
						<a href="/rules/aria-prohibited-children/">
							<code>aria-prohibited-children</code>
						</a>{" "}
						ya no indica un campo de búsqueda que una capa superpuesta saca de un listbox.{" "}
						<a href="/rules/aria-required-parent/">
							<code>aria-required-parent</code>
						</a>{" "}
						y{" "}
						<a href="/rules/aria-required-children/">
							<code>aria-required-children</code>
						</a>{" "}
						encuentran un elemento sacado de su lista.
					</dd>

					<dt>La 1.19.2 mide el texto desplazado fuera de la vista</dt>
					<dd>
						Las reglas de contraste miden el texto que un contenedor con desplazamiento tiene fuera de
						la vista, en cualquier posición de desplazamiento. Eso incluye un armazón de aplicación:{" "}
						<code>overflow: hidden</code> en <code>&lt;html&gt;</code> o <code>&lt;body&gt;</code>, o un
						armazón de <code>100vh</code> alrededor de un <code>&lt;main&gt;</code> con desplazamiento.
						Ese texto quedaba fuera sin ningún hallazgo, así que un análisis puede mostrar fallos de
						contraste nuevos.
					</dd>
					<dd>
						<a href="/rules/text-spacing-content-loss/">
							<code>text-spacing-content-loss</code>
						</a>{" "}
						encuentra el texto que el espaciado hace solaparse en cualquier parte de su contenedor con
						desplazamiento, no solo en la parte visible. El texto que una caja recorta sin un
						contenedor con desplazamiento que lo devuelva sigue quedando fuera.
					</dd>

					<dt>La 1.19.2 deja fuera más etiquetas de controles deshabilitados</dt>
					<dd>
						Las reglas de contraste dejan fuera el texto con el que <code>aria-labelledby</code> nombra
						solo controles deshabilitados, y la etiqueta de un grupo cuyos controles están todos
						deshabilitados, como un <code>&lt;fieldset&gt;</code> de campos deshabilitados. Una
						etiqueta compartida con un control habilitado se mide, igual que el título de un diálogo,
						un formulario o una región. Consulta{" "}
						<a href="/rules/contrast-minimum/">
							<code>contrast-minimum</code>
						</a>
						.
					</dd>
				</dl>
				<p>
					La lista completa está en el{" "}
					<a href={`${core}/CHANGELOG.md`}>
						<code>CHANGELOG.md</code>
					</a>{" "}
					de core.
				</p>
			</article>

			<article>
				<h2 id="runonly-threw">
					"<code>runOnly</code> lanzó un error: <span lang="en">no rule or tag named …</span>, o{" "}
					<span lang="en">either rule ids or tags</span>"
				</h2>
				<p>
					Un array simple o una cadena en <code>runOnly</code> debe nombrar solo ids de regla o solo
					etiquetas, y cada valor debe existir. Desde la 1.10.0 se lee como una de las dos cosas
					(consulta <a href="/configuration/engine-options/">Opciones del motor</a>). Lanza un error
					en dos casos:
				</p>
				<dl>
					<dt>Un valor que no nombra ninguna regla ni ninguna etiqueta</dt>
					<dd>
						Normalmente una errata: <code>runOnly: ['img-alt-presnt']</code>. Comprueba el id con{" "}
						<code>getChecksCatalog()</code>. Las mayúsculas no son la causa: los ids de regla y las
						etiquetas se comparan sin distinguir mayúsculas y minúsculas, así que{" "}
						<code>IMG-ALT-PRESENT</code> selecciona <code>img-alt-present</code>.
					</dd>
					<dt>Ids de regla y etiquetas en un mismo array</dt>
					<dd>
						Por ejemplo <code>runOnly: ['img-alt-present', 'wcag2a']</code>. Usa la forma de objeto
						para combinarlos:
					</dd>
				</dl>
				<CodeBlock
					lang="js"
					lines={[
						"runOnly: {",
						"  includeRuleIds: ['img-alt-present'],",
						"  tags: ['wcag2a'],",
						"  includeMode: 'or',",
						"}",
					]}
				/>
				<p>Antes de la 1.10.0, un array simple se ignoraba y se ejecutaban todas las reglas.</p>
				<p>
					La forma de objeto también lanza un error, con <code>code: 'INVALID_RUN_ONLY'</code>,
					cuando ningún valor de la lista nombra una regla o una etiqueta. Eso cubre{" "}
					<code>{"{ includeRuleIds }"}</code>, <code>{"{ tags }"}</code>,{" "}
					<code>{"{ type: 'tag', values }"}</code>, <code>engineOptions.rules.include</code> y{" "}
					<code>.tags.include</code>. El mensaje dice algo como{" "}
					<code>runOnly.tags: no tag named "wcag2.2aa".</code>
				</p>
				<p>
					Antes no ejecutaban ninguna regla, lo que se lee como un análisis sin hallazgos. Un único
					valor desconocido junto a otros conocidos, o en una lista de exclusión, solo registra un{" "}
					<code>console.warn</code>.
				</p>
			</article>

			<article>
				<h2 id="tags-and-rules-run-nothing">
					"Seleccioné etiquetas e ids de regla, y el análisis no ejecutó ninguna regla pero parece
					limpio"
				</h2>
				<p>
					Tus etiquetas y tus ids de regla no tienen ninguna regla en común. Con el valor
					predeterminado <code>includeMode: 'and'</code>, una selección con ambos ejecuta solo las
					reglas que coinciden con ambos.
				</p>
				<p>
					<code>.withTags('wcag2a').withRules('region')</code> no ejecuta nada, ya que{" "}
					<code>region</code> es una buena práctica sin la etiqueta <code>wcag2a</code>. Un análisis
					sin reglas no tiene fallos. El motor avisa en la consola de la página, que una ejecución de
					pruebas no muestra. Solo lanza <code>INVALID_RUN_ONLY</code> con{" "}
					<code>strictOptions</code>.
				</p>
				<p>Para ejecutar las reglas que coinciden con cualquiera de los dos, pídelo:</p>
				<ul>
					<li>
						<code>.includeMode('or')</code> en las integraciones;
					</li>
					<li>
						<code>includeMode: 'or'</code> en <code>runOnly</code> (como en la entrada anterior);
					</li>
					<li>
						<code>--include-mode or</code> en la <a href="/getting-started/cli/">CLI</a>. Desde la
						versión 1.3.0, la CLI sale con <code>2</code> y esa sugerencia cuando los dos no tienen
						ninguna regla en común.
					</li>
				</ul>
				<p>
					Para detectar una selección que no elige nada antes de ejecutarla, comprueba el{" "}
					<code>plannedChecks()</code> del builder: las reglas que ejecutará el análisis, calculadas
					sin página (en Cypress devuelve un chainable).
				</p>
				<CodeBlock
					lang="js"
					lines={[
						"const builder = new A11yCoreBuilder({ page })",
						"  .withTags('wcag2a')",
						"  .withRules('region')",
						"  .includeMode('or'); // the wcag2a rules, plus region",
						"",
						"if (builder.plannedChecks().length === 0) {",
						"  throw new Error('This selection runs no rule.');",
						"}",
					]}
				/>
				<p>
					Consulta{" "}
					<a href="/configuration/engine-options/#via-runonly-4th-argument">Opciones del motor</a>{" "}
					para ver cómo se combinan las partes de una selección.
				</p>
			</article>

			<article>
				<h2 id="untested-wcag-tag">
					"<code>runOnly.tags: no rules for WCAG 2.2 Level A ("wcag22a")</code>"
				</h2>
				<p>
					Esa etiqueta no lleva ninguna regla, así que sus criterios necesitan revisión manual. El
					resto de tu lista se sigue ejecutando.
				</p>
				<p>
					Las nueve etiquetas de versión/nivel de WCAG, de <code>wcag2a</code> a{" "}
					<code>wcag22aaa</code>, siempre se conocen. Tres no llevan ninguna regla, porque sus
					criterios no tienen ninguna comprobación automatizada: <code>wcag21aaa</code>,{" "}
					<code>wcag22a</code> y <code>wcag22aaa</code>. Nombrar una junto a otras etiquetas
					registra esa línea con <code>console.info</code>.
				</p>
				<p>Para omitir la línea:</p>
				<ul>
					<li>
						pasa <code>engineOptions.logUntestedWcag: false</code>;
					</li>
					<li>
						o selecciona por objetivo, que no nombra ninguna etiqueta:{" "}
						<code>{"runOnly: { wcag: { version: '2.2', level: 'AA' } }"}</code>. Consulta{" "}
						<a href="/configuration/engine-options/#selecting-by-wcag-target-runonlywcag">
							Seleccionar por objetivo de WCAG
						</a>
						.
					</li>
				</ul>
				<p>
					Una lista con solo esas etiquetas no ejecutaría nada, así que lanza{" "}
					<code>INVALID_RUN_ONLY</code> con la misma explicación.
				</p>
			</article>

			<article>
				<h2 id="invalid-wcag-target">
					"<code>runOnly.wcag.version must be …</code>" o "
					<code>runOnly.bestPractices must be true or false …</code>"
				</h2>
				<p>
					Un campo del objetivo de WCAG tiene un valor que no acepta. El análisis lanza{" "}
					<code>INVALID_RUN_ONLY</code> nombrando el campo y el valor, en lugar de ejecutar una
					selección que no pretendías. Los valores aceptados:
				</p>
				<dl>
					<dt>
						<code>runOnly.wcag.version</code>
					</dt>
					<dd>
						<code>'2.0'</code>, <code>'2.1'</code> o <code>'2.2'</code>, como cadena.{" "}
						<code>2.2</code> como número se rechaza.
					</dd>
					<dt>
						<code>runOnly.wcag.level</code>
					</dt>
					<dd>
						<code>'A'</code>, <code>'AA'</code> o <code>'AAA'</code>.
					</dd>
					<dt>
						<code>runOnly.bestPractices</code>
					</dt>
					<dd>
						<code>true</code> o <code>false</code>.
					</dd>
				</dl>
			</article>

			<article>
				<h2 id="invalid-engine-options">
					"<code>engineOptions: unknown option "lcoale" (did you mean "locale"?)</code>", o un
					análisis lanzó <code>INVALID_ENGINE_OPTIONS</code>
				</h2>
				<p>
					Una clave de opción está mal escrita. Corrige la ortografía: el análisis se ejecuta como
					si la clave no estuviera.
				</p>
				<p>
					Una clave a una o dos letras de una conocida, sin distinguir mayúsculas y minúsculas,
					genera un aviso y se ignora. Las demás claves desconocidas no generan ningún aviso, ya que
					una regla personalizada puede leer ajustes propios de <code>ctx.engineOptions</code>.
				</p>
				<p>
					Con <code>engineOptions.strictOptions: true</code>, el análisis lanza en cambio un error,
					con <code>code: 'INVALID_ENGINE_OPTIONS'</code>. Lo lanza ante cualquier clave que el motor
					no lee, incluidas las anidadas, y ante un valor de tipo incorrecto o fuera de su conjunto.
					Cada una se nombra con la clave conocida más parecida, y el <code>problems</code> del error
					las enumera. Consulta{" "}
					<a href="/configuration/engine-options/#catching-mistakes-in-the-options-strictoptions">
						Detectar errores en las opciones
					</a>
					.
				</p>
			</article>

			<article>
				<h2 id="custom-rule-rollup">
					"Mi regla personalizada falla, pero el resultado agregado de WCAG no"
				</h2>
				<p>
					La regla no se asocia a ningún criterio. Una regla personalizada cuenta para el resultado
					agregado de WCAG (<code>rulesResults</code>) solo de cada criterio al que se asocia.
				</p>
				<p>
					Dale <code>meta.wcagSc: ['1.1.1']</code>, o una entrada de WCAG en{" "}
					<code>meta.normativeMappings</code>. Sin ninguna de las dos, no está en ningún resultado
					agregado. Una regla personalizada que no se ejecutó (listada en{" "}
					<code>skippedCustomRules</code>) tampoco cuenta.
				</p>
				<p>
					Una sustitución de una regla incorporada cuenta solo donde dice su propia asociación. Una
					que no declara ninguna deja los resultados agregados para los que contaba su regla
					incorporada. Un aviso los nombra:{" "}
					<code>customRules: "…" overrides a built-in rule but maps to none of the criteria of …</code>
					. Dale los criterios de la regla incorporada para que siga ahí.
				</p>
			</article>

			<article>
				<h2 id="contextselector-matched-nothing">
					"Mi análisis acotado informa todo como <code>notApplicable</code>", o "
					<code>contextSelector</code> lanzó un error:{" "}
					<span lang="en">… is not a valid CSS selector</span>"
				</h2>
				<p>
					Tu <code>contextSelector</code> no coincidió con ningún elemento, o no es válido. Desde la
					1.10.0, uno que no coincide con ningún elemento no analiza nada, y uno que el navegador no
					puede interpretar lanza un error (consulta{" "}
					<a href="/configuration/engine-options/">Opciones del motor</a>).
				</p>
				<dl>
					<dt>
						Todo es <code>notApplicable</code>
					</dt>
					<dd>
						Mira <code>result.contextMatch</code>. <code>elementCount: 0</code> significa que el
						selector no coincidió con nada, así que no se analizó nada: eso no es un resultado sin
						hallazgos. <code>unmatchedSelectors</code> nombra el selector.
					</dd>
					<dd>
						Revisa si tiene una errata. Revisa también si el elemento ya está en la página cuando
						analizas, en el caso de contenido que un script renderiza después de la carga.
					</dd>
					<dt>
						El análisis lanzó un error con <code>code: 'INVALID_CONTEXT_SELECTOR'</code>
					</dt>
					<dd>
						El selector del mensaje, y del campo <code>selector</code> del error, no es CSS válido.
						Por ejemplo <code>'#main['</code>, o un combinador <code>&gt;&gt;&gt;</code>.
					</dd>
					<dd>
						O el ámbito no es un selector en absoluto, como un elemento o un objeto{" "}
						<code>{"{ include, exclude }"}</code>. El mensaje dice qué se pasó. Pasa un selector
						que coincida con el elemento, y pon las exclusiones en{" "}
						<code>engineOptions.excludeSelectors</code>.
					</dd>
				</dl>
				<p>
					Antes, cada uno de estos casos analizaba la página entera: un selector que no coincidía
					con nada o que no se podía interpretar hasta la 1.10.0, y un ámbito que no es un selector
					también en la 1.10.0.
				</p>
			</article>

			<article>
				<h2 id="page-builtins-broken">"Un análisis lanzó <code>PAGE_BUILTINS_BROKEN</code>"</h2>
				<p>
					Los propios scripts de la página cambiaron un objeto integrado de JavaScript del que
					depende el motor. Un análisis de ella podría dar un resultado que parece correcto y es
					erróneo, así que el motor se detiene.
				</p>
				<p>
					Entre esos objetos están <code>Array.prototype.filter</code>, <code>Map</code>,{" "}
					<code>JSON.stringify</code> y otros, o un getter en <code>Object.prototype</code>. El
					mensaje del error y su lista <code>broken</code> nombran cada uno. La lista está vacía
					cuando un objeto integrado está tan roto que la propia comprobación lanzó un error.
				</p>
				<p>
					Analiza la página antes de que sus scripts los cambien: inyecta el bundle antes, o analiza
					una compilación sin el script que lo hace. Consulta{" "}
					<a href="/help/known-limitations/">Limitaciones conocidas</a>.
				</p>
				<h3>Valores simples en Object.prototype</h3>
				<p>
					Un valor simple que un script puso en <code>Object.prototype</code> (
					<code>Object.prototype.type = 'x'</code>, de solo lectura o no) no detiene el análisis,
					desde core 1.18. El motor define las claves que pone en sus propios objetos en lugar de
					asignarlas. Lee sus opciones, los resultados de las reglas y los registros de los que
					dependen los resultados como claves propias, así que ese valor no los cambia.
				</p>
				<p>
					No todos los registros internos se leen así todavía, de modo que un valor con uno de esos
					nombres aún puede cambiar un resultado. Los nombres que se sabe que han cambiado alguno se
					prueban en jsdom y en Chromium.
				</p>
				<p>
					Un valor en una propiedad que heredan los propios objetos DOM de la página (
					<code>disabled</code>, <code>getAttribute</code>) cambia esos objetos, y el motor los lee
					tal como la página los dejó. El análisis tampoco cambia nunca{" "}
					<code>Object.prototype</code>, así que el propio código de la página que se ejecuta durante
					él lo ve tal como la página lo dejó.
				</p>
				<p>
					Un getter puesto ahí que lanza un error o da un valor sigue deteniendo el análisis, como
					arriba.
				</p>
				<h3>
					Cuando <code>broken</code> es solo <code>Array.from</code>
				</h3>
				<p>
					La página lo sustituyó (Prototype y MooTools lo hacen), y una regla de un pack o
					personalizada del análisis lo usa. Las reglas propias de core no lo usan, desde la 1.16.
				</p>
				<p>
					Escribe esa regla con spread (<code>[...x]</code>, <code>[...x].map(f)</code>), o déjala
					fuera de la selección. El <a href="/configuration/packs/#wai-aria-pack">pack de WAI-ARIA</a>{" "}
					usaba <code>Array.from</code> hasta su versión 1.0.2: actualízalo.
				</p>
			</article>

			<article>
				<h2 id="scan-never-returns">"Mi análisis nunca termina"</h2>
				<p>
					Algo en la página bloquea el análisis: un getter o un script que nunca termina, o un bucle
					de un pack o de una regla personalizada. Nada dentro de la página puede detener un
					análisis una vez iniciado.
				</p>
				<p>
					Pon el límite de tiempo donde inicias el análisis, y abandona la pestaña cuando pase.{" "}
					<a href="/getting-started/standalone/#a-time-limit-on-a-scan">Uso independiente</a> muestra
					cómo hacerlo para Playwright y Puppeteer. En jsdom, ejecuta el análisis en un worker
					thread o en un proceso hijo.
				</p>
			</article>

			<article>
				<h2 id="scan-time">"Un análisis tarda más tras actualizar"</h2>
				<p>
					Una versión puede hacer que una regla cueste más, normalmente porque comprueba más de la
					página. El{" "}
					<a href={`${core}/CHANGELOG.md`}>
						<code>CHANGELOG.md</code>
					</a>{" "}
					de core indica cuándo una versión cambia lo que cuesta una regla.
				</p>
				<p>
					La mayor parte del tiempo de un análisis es trabajo de estilos y maquetación en el
					navegador. Depende de la página, la máquina y el navegador tanto como del motor.
				</p>
				<p>
					<a href={`${core}/docs/PERFORMANCE.md`}>
						<code>PERFORMANCE.md</code>
					</a>
					, en GitHub, registra cuánto tarda un análisis versión a versión, como proporción respecto
					a una versión anterior en las mismas páginas, y cómo se mide.
				</p>
				<p>
					Una regla más lenta que encuentra más puede estar pagando por lo que encuentra. Una más
					lenta con los mismos resultados es una regresión que merece la pena{" "}
					<a href="https://github.com/SureA11y/core/issues">comunicar</a>.
				</p>
				<p>
					Un análisis de varios perfiles a la vez (<code>profile: ['wcag22-aa', 'wai-aria-1.2']</code>)
					analiza la página una vez por perfil. Tarda más o menos lo que ese número de análisis.
				</p>
			</article>

			<article>
				<h2 id="profile-not-run">
					"Un perfil no se ejecutó", o <code>engine.profilesNotRun</code> no está vacío
				</h2>
				<p>
					En un análisis de varios perfiles, un perfil no pudo ejecutarse. Se enumera en{" "}
					<code>engine.profilesNotRun</code> con su motivo, y los demás se siguen ejecutando. Los
					motivos:
				</p>
				<dl>
					<dt>
						<code>unknown-profile</code>
					</dt>
					<dd>
						No existe ese perfil. El perfil de un pack necesita su pack en <code>packs</code>.
					</dd>
					<dt>
						<code>pack-skipped</code>
					</dt>
					<dd>
						Su pack no se ejecutó. Consulta <a href="#pack-did-not-run">"Un pack no se ejecutó"</a>.
					</dd>
					<dt>
						<code>overridden-by-selection</code>
					</dt>
					<dd>
						Un include de <code>runOnly</code>, o ids o etiquetas de reglas en{" "}
						<code>engineOptions</code>, eligieron las reglas en su lugar, para todos los perfiles.
					</dd>
				</dl>
				<p>Ese análisis juzgó menos de lo que se le pidió, así que:</p>
				<ul>
					<li>
						SARIF y JUnit informan un error salvo con <code>allowProfilesNotRun: true</code>;
					</li>
					<li>
						la CLI sale con <code>2</code> salvo con <code>--allow-profiles-not-run</code>;
					</li>
					<li>
						las integraciones informan una carencia <code>'profile-not-run'</code>;
					</li>
					<li>los test matchers hacen fallar la aserción.</li>
				</ul>
				<p>
					Consulta <a href="/configuration/engine-options/#several-profiles">Opciones del motor</a>.
				</p>
			</article>

			<article>
				<h2 id="pack-did-not-run">
					"Un pack no se ejecutó", o <code>skippedPacks</code> no está vacío
				</h2>
				<p>
					El pack no encaja con el core instalado, así que el análisis se ejecutó sin él. Avisa y
					enumera el pack en <code>result.skippedPacks</code> con el motivo. Con{" "}
					<code>strictOptions</code> lanza un error.
				</p>
				<p>Un pack se omite cuando:</p>
				<ul>
					<li>
						su rango <code>core</code> deja fuera el core instalado;
					</li>
					<li>no es válido;</li>
					<li>
						no encaja con core: un id de regla fuera de su espacio de nombres, o una clave de
						diccionario que core ya tiene;
					</li>
					<li>
						en una página, se nombra en <code>engineOptions.packs</code> pero ninguna llamada a{" "}
						<code>packScript</code> lo registró, o una lo registró con otra versión de core.
					</li>
				</ul>
				<p>
					Las integraciones lo informan como una carencia <code>'pack-skipped'</code>, los test
					matchers hacen fallar la aserción, y la CLI sale con <code>2</code>.
				</p>
				<p>
					Instala el pack junto a <code>@surea11y/core</code> y al paquete que lo ejecuta, para que
					los tres compartan una sola copia de core. Consulta{" "}
					<a href="/configuration/packs/#when-a-pack-doesnt-run">Packs</a>.
				</p>
			</article>

			<article>
				<h2>"Mi regla personalizada siempre devuelve <code>cantTell</code> sin un motivo claro"</h2>
				<p>
					Lo más probable es que tu <code>runInPage</code> use una variable definida fuera de su
					propio cuerpo. Revisa el campo <code>error</code> del resultado: dice{" "}
					<code>"&lt;something&gt; is not defined"</code>.
				</p>
				<p>
					Esa variable puede ser un <code>const</code> de ámbito de módulo, un helper importado o
					cualquier cosa a la que no se llegue a través de <code>ctx.*</code>.{" "}
					<code>runInPage</code> se serializa a texto fuente y se vuelve a evaluar más tarde en la
					página. Por eso{" "}
					<strong>la compilación nunca detecta esto; solo lo detecta ejecutar la regla</strong>. El
					fallo parece un resultado normal, aunque poco informativo, no un error de ejecución.
				</p>
				<p>
					La solución: mueve el valor dentro de <code>runInPage</code>, o enrútalo a través de{" "}
					<code>ctx.rule</code>/<code>ctx.helpers</code>. Consulta el §1.1 de{" "}
					<a href={`${core}/docs/RULE_AUTHORING.md`}>
						<code>RULE_AUTHORING.md</code>
					</a>
					, en GitHub, para ver la explicación completa.
				</p>
			</article>

			<article>
				<h2>
					"Una regla que depende de la geometría (por ejemplo, <code>target-size-minimum</code>) siempre
					indica <code>notApplicable</code>"
				</h2>
				<p>
					Estás analizando con jsdom, que no tiene maquetación CSS.{" "}
					<strong>
						Las reglas que necesitan maquetación real devuelven <code>notApplicable</code> con jsdom
						en lugar de adivinar.
					</strong>{" "}
					Ahí <code>getBoundingClientRect()</code> siempre devuelve una geometría de cero.
				</p>
				<p>
					Ejecuta el análisis en un navegador real, con Puppeteer o Playwright, para obtener
					hallazgos reales de estas reglas. El Patrón 2 de{" "}
					<a href={`${core}/docs/INTEGRATION.md`}>
						<code>INTEGRATION.md</code>
					</a>
					, en GitHub, muestra cómo. Consulta también{" "}
					<a href="/help/known-limitations/">Limitaciones conocidas</a>.
				</p>
			</article>

			<article>
				<h2 id="framed-page-rules">
					"Las reglas de título, idioma y regiones de referencia son <code>notApplicable</code> en
					un frame"
				</h2>
				<p>
					Un documento mostrado en un frame no es una página propia, desde core 1.15. La página que
					rodea el frame es la que tiene el título, el idioma y las regiones de referencia que usan
					las personas. Un navegador además ignora el <code>&lt;meta&gt;</code> viewport de un
					documento en un frame.
				</p>
				<p>
					Estas reglas son <code>notApplicable</code> en un frame:
				</p>
				<ul>
					<li>
						<code>page-title-present</code>, <code>page-title-patterns</code>;
					</li>
					<li>
						<code>html-lang-attr-present</code>;
					</li>
					<li>
						<code>meta-viewport-zoom-enabled</code>, <code>meta-viewport-large</code>;
					</li>
					<li>
						<code>region</code>, <code>bypass-blocks-present</code>,{" "}
						<code>landmark-one-main</code>, <code>page-has-heading-one</code>.
					</li>
				</ul>
				<p>
					Un ejecutor de pruebas que muestra la página bajo prueba en un frame propio establece{" "}
					<code>engineOptions.topLevelDocument: true</code>.{" "}
					<a href="/getting-started/cypress/">@surea11y/cypress</a> 1.6.0 lo hace por ti. Consulta{" "}
					<a href="/configuration/engine-options/">Opciones del motor</a>.
				</p>
			</article>

			<article>
				<h2 id="web-component-canttell">
					"Un componente web devuelve <code>cantTell</code> (<code>name_internals</code>)"
				</h2>
				<p>
					El componente guarda su <code>ElementInternals</code> en un campo privado, donde ningún
					script de la página puede leerlo. Instala el hook de internals para que el análisis pueda
					juzgarlo.
				</p>
				<p>
					Un elemento personalizado puede darse nombre, definir sus estados o asignarse un rol
					mediante un <code>ElementInternals</code>. Guardado en un campo privado (
					<code>#internals</code>), el navegador lo expone pero no se puede volver a leer. Desde la
					1.12, el motor lee los internals guardados en una propiedad (<code>_internals</code>,{" "}
					<code>internals</code>, …).
				</p>
				<p>
					Por cualquier otro elemento personalizado definido sin un nombre legible o sin un estado
					obligatorio, el motor pregunta (<code>name_internals</code>,{" "}
					<code>state_internals</code>) en lugar de hacerlo fallar.
				</p>
				<p>
					Instala el hook antes de que se ejecuten los scripts de la página.{" "}
					<code>installInternalsHook()</code> recibe:
				</p>
				<ul>
					<li>
						la página o el contexto en <a href="/getting-started/playwright/">Playwright</a>;
					</li>
					<li>
						la página en <a href="/getting-started/puppeteer/">Puppeteer</a>;
					</li>
					<li>
						el driver en <a href="/getting-started/selenium/">Selenium</a>;
					</li>
					<li>
						el browser en <a href="/getting-started/webdriverio/">WebdriverIO</a>;
					</li>
					<li>
						el archivo de soporte u <code>onBeforeLoad</code> en{" "}
						<a href="/getting-started/cypress/">Cypress</a>;
					</li>
					<li>
						el archivo de configuración de{" "}
						<a href="/getting-started/test-matchers/">test-matchers</a>.
					</li>
				</ul>
				<p>
					Para una página propia, usa <code>internalsHookScript()</code> de core. El{" "}
					<code>engine.environment.internalsHook</code> del resultado indica si se ejecutó (
					<code>'early'</code> o <code>'late'</code>).
				</p>
				<p>
					El hook permite que cualquier script de la página lea los internals de todos los
					componentes, así que está pensado para ejecuciones de prueba y auditoría. Consulta{" "}
					<a href="/help/known-limitations/">Limitaciones conocidas</a>.
				</p>
			</article>

			<article>
				<h2>
					"Solo veo apariciones de <code>fail</code>/<code>cantTell</code>. ¿Dónde está la lista de
					elementos que aprobaron?"
				</h2>
				<p>
					<strong>
						No existe, por diseño: el motor solo enumera los elementos que una regla señaló, nunca
						los que <em>aprobó</em>.
					</strong>
				</p>
				<p>
					El <code>outcome: 'pass'</code> general de una regla significa "existían uno o más
					objetivos aplicables y ninguno fue señalado", y <code>occurrences</code> es{" "}
					<code>[]</code>. Qué elementos se comprobaron y se consideraron correctos no se expone.
					Consulta el <a href="/results-reports/output-schema/">Esquema de salida</a>.
				</p>
				<p>
					Las reglas de contraste son la excepción. Su <code>pass</code> lleva una ocurrencia con un{" "}
					<code>selector</code> vacío. Describe el análisis (cuánto texto era elegible y calculable),
					no un elemento.
				</p>
			</article>

			<article>
				<h2>
					"Una regla que esperaba que se activara devolvió <code>notApplicable</code> / no encontró nada
					en una página que sé que tiene el problema"
				</h2>
				<p>Dos causas comunes, en orden de probabilidad:</p>
				<ol>
					<li>
						<strong>El elemento está excluido del árbol de accesibilidad</strong>: por{" "}
						<code>aria-hidden="true"</code>, <code>display: none</code>,{" "}
						<code>visibility: hidden</code>, <code>hidden</code> o un ancestro <code>inert</code>.
						La mayoría de las reglas omiten contenido que ya es invisible para la tecnología de
						asistencia. Comprobarlo no tendría sentido, y podría dar un <code>fail</code> engañoso
						sobre contenido que ninguna persona encuentra.
					</li>
					<li>
						<strong>
							<code>excludeSelectors</code>
						</strong>
						: si lo has configurado, directamente o a través de una configuración compartida,
						confirma que no coincide con el elemento.
					</li>
				</ol>
				<p>
					Algunas reglas se excluyen del primer filtro donde no tendría sentido.{" "}
					<code>no-autoplay-audio</code> es una: el audio oculto sigue sonando. El comentario de
					encabezado de cada regla (<code>@applicability</code>) en <code>src/checks/</code> lo
					indica.
				</p>
				<p>
					<code>excludeSelectors</code> también se puede definir para una sola regla, en{" "}
					<code>engineOptions.rules[ruleId].excludeSelectors</code> (consulta{" "}
					<a href="/configuration/engine-options/#rule-scoped-excludeselectors">Opciones del motor</a>
					). Si una regla sigue devolviendo <code>notApplicable</code>/<code>pass</code> solo para
					un elemento, comprueba la lista de exclusión propia de esa regla, no solo la global.
				</p>
			</article>

			<article>
				<h2 id="why-criterion-canttell">
					"Todas las comprobaciones se cumplen, ¿por qué cada criterio de WCAG queda en{" "}
					<code>cantTell</code>?"
				</h2>
				<p>
					Porque las reglas comprueban solo una parte de lo que pide cada criterio. Un resultado
					agregado de WCAG en <code>rulesResults</code> se cumple solo para un criterio cuyas reglas
					lo comprueban entero, y todavía no hay ninguno marcado así (<code>COMPLETE_CHECK</code> en{" "}
					<code>src/coverage/complete-applicability.js</code>). Esto se aplica desde la 1.14.
				</p>
				<p>
					Cuando todas las reglas de un criterio se cumplen, su resultado agregado es{" "}
					<code>cantTell</code> con <code>reasonCode</code>{" "}
					<code>composite.rollup.cantTell.partialCheck</code>. Las partes que comprueban las reglas
					se cumplen, y el resto lo comprueba una persona. Por ejemplo,{" "}
					<a href="/rules/html-lang-attr-present/">
						<code>html-lang-attr-present</code>
					</a>{" "}
					comprueba que <code>{'<html lang="fr">'}</code> nombra un idioma, no que la página esté en
					francés.
				</p>
				<p>
					Del mismo modo, un criterio cuyas reglas no encontraron nada es <code>notApplicable</code>{" "}
					solo cuando encuentran todos los casos a los que se aplica. Si no, es{" "}
					<code>cantTell</code> con <code>composite.rollup.cantTell.partialCoverage</code>.
				</p>
				<p>
					Una regla que falla sigue haciendo fallar su criterio. Muéstralos como «comprobaciones
					superadas, requiere revisión» y «nada que comprobar encontrado», nunca como cumplidos.
					Consulta{" "}
					<a href="/conformance/wcag-mapping/#when-a-criterion-passes">
						Mapeo de conformidad con WCAG
					</a>
					.
				</p>
			</article>

			<article>
				<h2>"¿Un análisis limpio (sin fallos) significa que la página es conforme con WCAG?"</h2>
				<p>
					No.{" "}
					<strong>
						El <code>pass</code> de una regla significa que las comprobaciones que se ejecutaron
						salieron limpias en la parte de la página que analizaron.
					</strong>{" "}
					Consulta <a href="/conformance/wcag-mapping/">Mapeo de conformidad con WCAG</a>.
				</p>
				<p>
					Un análisis limitado a una parte de la página, a algunas reglas, o ejecutado bajo jsdom
					comprueba menos de lo que podría.
				</p>
				<p>
					Una parte considerable de WCAG requiere juicio humano, como un texto alternativo preciso o
					mensajes de error comprensibles. Otra requiere pruebas dinámicas que el motor no puede hacer
					en absoluto, como las trampas de teclado o el reflow al hacer zoom.{" "}
					<a href="/help/known-limitations/">Limitaciones conocidas</a> las enumera, de forma
					deliberadamente no exhaustiva.
				</p>
				<p>
					Lo que queda le toca comprobarlo a una persona. Los{" "}
					<a href="/conformance/procedures/">procedimientos de prueba</a> de core dicen cómo,
					criterio por criterio.
				</p>
			</article>

			<article>
				<h2>"¿Debo tratar <code>cantTell</code> como un fallo?"</h2>
				<p>
					<strong>
						Trátalo como "necesita que lo revise una persona": por diseño no es ni aprobado ni
						fallido.
					</strong>{" "}
					Elijas lo que elijas, mantén esos hallazgos separados de los fallos. Tres opciones
					habituales:
				</p>
				<dl>
					<dt>Registrarlos sin bloquear por ellos</dt>
					<dd>
						Hacer fallar una compilación por algo que el motor explícitamente no pudo determinar
						tiende a enseñar a la gente a ignorar la validación.
					</dd>
					<dt>Bloquear por todos</dt>
					<dd>Para un equipo que quiere revisar cada uno antes de fusionar.</dd>
					<dt>Bloquear solo por los que tienden a fallar</dt>
					<dd>
						Donde la evidencia de la página apunta a un fallo. Usa <code>leanFailAs</code> en los
						generadores de informes <a href="/results-reports/junit-report/#options">JUnit</a> y{" "}
						<a href="/results-reports/sarif-report/#options">SARIF</a>, o{" "}
						<code>leaningFailures(result)</code>. Consulta{" "}
						<a href="/results-reports/output-schema/#leans">Tendencias</a>.
					</dd>
				</dl>
				<p>
					Cada hallazgo <code>cantTell</code> de una regla de core dice cómo responderlo, en{" "}
					<code>howToCheck</code>.
				</p>
				<p>
					Para cambiar este comportamiento, por ejemplo con un contrato de política personalizado,
					consulta{" "}
					<a href={`${core}/docs/POLICY.md`}>
						<code>POLICY.md</code>
					</a>
					. Para un ejemplo concreto de validación en CI, consulta{" "}
					<a href={`${core}/docs/INTEGRATION.md#ci-gating-a-build-on-the-result`}>
						<code>INTEGRATION.md</code>
					</a>
					. Ambos están en GitHub.
				</p>
			</article>

			<article>
				<h2>"¿Qué pasa si una configuración regional solo está parcialmente traducida?"</h2>
				<p>
					<strong>
						Los textos que faltan recurren al inglés, uno a uno, nunca a un resultado en blanco o
						roto.
					</strong>{" "}
					Una configuración regional parcial se degrada con elegancia en lugar de fallar. Consulta{" "}
					<a href="/configuration/locales/">Configuración regional</a> para ver el mecanismo y la
					cobertura actual.
				</p>
				<p>
					La propia compilación de core hace cumplir la paridad de claves. Toda clave inglesa nueva o
					renombrada se traslada a los demás archivos de configuración regional, con el texto en
					inglés hasta que alguien la traduce. Una configuración regional puede ir atrasada en la
					redacción, nunca en las claves.
				</p>
			</article>

			<article>
				<h2>
					"<code>runDomRulesInPage</code> frente a <code>runa11yCoreInPage</code>: ¿cuál necesito?"
				</h2>
				<dl>
					<dt>
						<code>runDomRulesInPage</code>
					</dt>
					<dd>Si la llamas directamente, en el mismo proceso de Node (jsdom).</dd>
					<dt>
						<code>runa11yCoreInPage</code>
					</dt>
					<dd>
						Si le entregas la <em>función en sí</em> a otro realm de JavaScript. Casi siempre es{" "}
						<code>page.evaluate</code> en Puppeteer o Playwright, que serializa la función a texto
						fuente y la vuelve a ejecutar dentro de la pestaña del navegador. La pestaña no tiene
						acceso al ámbito de tus módulos de Node.
					</dd>
				</dl>
				<p>
					<a href={`${core}/docs/INTEGRATION.md`}>
						<code>INTEGRATION.md</code>
					</a>
					, en GitHub, desarrolla ambos patrones por completo.
				</p>
			</article>

			<article>
				<h2 id="baseline-after-upgrade">
					"Tras actualizar, mi baseline indica hallazgos conocidos como nuevos y sus entradas como
					obsoletas"
				</h2>
				<p>
					Una versión cambió algunos códigos de motivo, y la identidad de un hallazgo incluye su
					código de motivo. Cada versión que mueve códigos sigue reconociendo los antiguos durante una
					línea menor y después quita esos cambios. Reescribe o regenera el baseline antes de seguir.
				</p>
				<dl>
					<dt>Desde la 1.13</dt>
					<dd>
						La 1.14 dio códigos a diecisiete reglas que no tenían y dividió algunos códigos según la
						causa. Un baseline escrito por la 1.13 sigue coincidiendo con esos hallazgos con la
						1.14.x, gracias a <code>src/baseline-moves.json</code>. Con la 1.15, que quitó esos
						cambios, una entrada con un código antiguo está obsoleta y su hallazgo es nuevo.
					</dd>
					<dd>
						Reescribe los códigos del archivo con la 1.14.x con <code>migrateBaselineEntries</code>{" "}
						de <code>@surea11y/core/baseline</code> y después actualiza. O regenéralo con la 1.15 y
						revisa el diff.
					</dd>
					<dt>De la 1.14 a la 1.17</dt>
					<dd>
						Ni la 1.15, ni la 1.16 ni la 1.17 movieron ningún código. Un baseline escrito por la
						1.14 sigue coincidiendo hasta la 1.17.
					</dd>
					<dt>Desde la 1.17</dt>
					<dd>
						La 1.18 divide dos códigos según la causa: <code>MARQUEE_STOPS_ONLY_ON_HOVER</code> de{" "}
						<code>deprecated-elements-not-used</code> y <code>placeholderTitle</code> de{" "}
						<code>page-title-patterns</code>. Un baseline escrito por la 1.17 sigue coincidiendo con
						esos hallazgos con la 1.18.x. La 1.19 quita esos cambios, así que reescríbelo o
						regenéralo con la 1.18 antes de seguir.
					</dd>
					<dt>Desde la 1.18</dt>
					<dd>
						La 1.19 no movió ningún código. Un baseline escrito por la 1.18 sigue coincidiendo con la
						1.19.
					</dd>
				</dl>
				<p>
					Un hallazgo cuyo resultado cambió con la actualización es nuevo o desaparece igualmente; el
					registro de cambios explica por qué. Consulta{" "}
					<a href="/conformance/baseline/#upgrading">Baseline / allowlist</a>.
				</p>
			</article>

			<article>
				<h2 id="stylesheets-not-readable">
					"<code>css-orientation-lock</code> pregunta por <code>STYLESHEETS_NOT_READABLE</code>"
				</h2>
				<p>
					La página usa una hoja de estilos de otro origen, como una CDN o un servicio de fuentes. El
					script de una página no puede leerla, así que las reglas que leen CSS no saben qué
					contiene.
				</p>
				<p>
					Pásale su texto al análisis en <code>engineOptions.styleSheetTexts</code>:
				</p>
				<ul>
					<li>
						<code>preloadStyleSheets()</code>, o <code>runa11yCoreInPageAsync</code> en el bundle
						del navegador, descarga las que el servidor comparte;
					</li>
					<li>
						una herramienta que controla el navegador puede descargar las demás desde fuera de la
						página.
					</li>
				</ul>
				<p>
					Consulta "Style sheets from another origin" en{" "}
					<a href={`${core}/docs/INTEGRATION.md#style-sheets-from-another-origin`}>
						<code>INTEGRATION.md</code>
					</a>
					, la guía de integración en GitHub.
				</p>
			</article>

			<article>
				<h2 id="results-changed-1-18">"Mis resultados cambiaron al actualizar a core 1.18"</h2>
				<p>
					La 1.18 añade cinco reglas que preguntan, convierte algunos fallos en preguntas donde las
					evidencias de la página no bastan para decidirlos y mide más de lo que dibuja un
					navegador. Los cambios que más probablemente se noten en un pipeline:
				</p>
				<dl>
					<dt>Preguntas nuevas, nunca fallos nuevos</dt>
					<dd>
						Las cinco reglas nuevas dan <code>cantTell</code>, algunas con tendencia a{" "}
						<code>fail</code>.
					</dd>
					<dd>
						<a href="/rules/form-group-name-present/">
							<code>form-group-name-present</code>
						</a>{" "}
						(1.3.1) pregunta por botones de opción y casillas que comparten nombre pero no están en
						ningún grupo con nombre. Se ejecuta en un análisis de WCAG 2.2 AA.
					</dd>
					<dd>
						<a href="/rules/symbol-graphic-contrast/">
							<code>symbol-graphic-contrast</code>
						</a>{" "}
						(1.4.11) pregunta por símbolos como ★ por debajo de 3:1. Se ejecuta en un análisis de
						WCAG 2.2 AA.
					</dd>
					<dd>
						<a href="/rules/reflow-horizontal-scroll/">
							<code>reflow-horizontal-scroll</code>
						</a>{" "}
						(1.4.10) y{" "}
						<a href="/rules/resize-text-content-loss/">
							<code>resize-text-content-loss</code>
						</a>{" "}
						(1.4.4) solo se aplican a una página maquetada con 320 o 640 píxeles CSS de ancho o
						menos, en un navegador. Un análisis a un ancho habitual no cambia. Consulta{" "}
						<a href="/help/known-limitations/">Limitaciones conocidas</a>.
					</dd>
					<dd>
						<a href="/rules/link-name-quality-link-only/">
							<code>link-name-quality-link-only</code>
						</a>{" "}
						(2.4.9) solo se ejecuta en un análisis con objetivo AAA.
					</dd>

					<dt>Algunos fallos pasan a preguntar</dt>
					<dd>
						Ambos tienden a <code>fail</code>:
						<ul>
							<li>
								Un vídeo sin nombre con un póster (
								<a href="/rules/video-poster-text-alternative-present/">
									<code>video-poster-text-alternative-present</code>
								</a>
								). Sus claves de mensaje pasan de <code>_fail</code> a <code>_cantTell</code>.
							</li>
							<li>
								Un elemento de lista cuya lista tiene un rol de región de referencia o de estructura
								que sustituye a list, como <code>&lt;ul role="navigation"&gt;</code> (
								<a href="/rules/listitem-parent-valid/">
									<code>listitem-parent-valid</code>
								</a>
								). Bajo un rol de widget como <code>tablist</code> o <code>menu</code> sigue
								fallando.
							</li>
						</ul>
					</dd>

					<dt>
						El tamaño del objetivo mide más y exime a los controles nativos tal como los dibuja el
						navegador
					</dt>
					<dd>
						<a href="/rules/target-size-minimum/">
							<code>target-size-minimum</code>
						</a>{" "}
						y{" "}
						<a href="/rules/target-size-enhanced/">
							<code>target-size-enhanced</code>
						</a>{" "}
						miden cada widget interactivo (casilla, combobox, opción, control deslizante, pestaña y
						similares), no solo botones y enlaces. Pueden aparecer fallos nuevos.
					</dd>
					<dd>
						Un control nativo sin estilos tiene la excepción del agente de usuario. Los reinicios
						habituales (normalize.css, <code>{"* { padding: 0 }"}</code>, Bootstrap Reboot) ya no
						hacen fallar las listas de casillas y botones de opción. Un campo de texto con su propia
						altura, o una casilla redimensionada fuera de 12 a 16 píxeles, todavía puede fallar.
					</dd>
					<dd>
						Un objetivo fijo o sticky solo se espacia respecto a los objetivos que se mueven con él.
					</dd>

					<dt>El contraste cambia en tres puntos</dt>
					<dd>
						Un símbolo de moneda junto a sus cifras (<code>&lt;span&gt;€&lt;/span&gt;45,00</code>)
						se juzga como texto, a 4,5:1, con <code>contrast-minimum</code>.
					</dd>
					<dd>
						<code>aria-disabled</code> exime el texto solo en un control, un rol de widget o un
						elemento enfocable, o dentro de uno. En un <code>&lt;span&gt;</code> o un{" "}
						<code>&lt;div&gt;</code> sin más no exime nada.
					</dd>
					<dd>
						Con jsdom, el texto SVG tras una forma dibujada, y el texto bajo un{" "}
						<code>::before</code> o <code>::after</code> posicionado con fondo, se preguntan (
						<code>contrast-computable</code>, <code>BACKGROUND_OVERLAP</code>). Ya no se miden con
						una geometría supuesta. En Chromium no cambia nada.
					</dd>

					<dt>Se comprueban tablas más pequeñas</dt>
					<dd>
						<a href="/rules/td-has-header/">
							<code>td-has-header</code>
						</a>{" "}
						comprueba las tablas desde 2 por 2 celdas, donde antes solo miraba las de 4 por 4 o más.
						Se pregunta por una tabla pequeña sin celdas de encabezado. Una celda de datos sin
						encabezado, en una tabla que tiene algunos, falla.
					</dd>

					<dt>Algunos hallazgos pasan a otra regla o a otro código</dt>
					<dd>
						<code>button-name-present</code> deja un <code>&lt;button role="tab"&gt;</code>, u otro
						rol con nombre, a la regla de ese rol, así que se informa una sola vez.
					</dd>
					<dd>
						<code>aria-prohibited-attr</code> nombra el rol de un <code>&lt;p&gt;</code>, un{" "}
						<code>&lt;strong&gt;</code> y similares (<code>ARIA_ATTR_PROHIBITED</code>, sin
						tendencia). Una entrada de baseline escrita con <code>leanFail: true</code> para el
						código antiguo queda obsoleta.
					</dd>
					<dd>
						Dos códigos se dividen según la causa: <code>MARQUEE_STOPS_ONLY_ON_HOVER</code> de{" "}
						<code>deprecated-elements-not-used</code> y <code>placeholderTitle</code> de{" "}
						<code>page-title-patterns</code>. Un baseline de la 1.17 sigue coincidiendo con los
						hallazgos movidos. Consulta{" "}
						<a href="#baseline-after-upgrade">
							"Tras actualizar, mi baseline indica hallazgos conocidos como nuevos"
						</a>
						.
					</dd>

					<dt>Las zonas excluidas sirven de contexto</dt>
					<dd>
						<code>heading-order</code>, <code>page-has-heading-one</code>,{" "}
						<code>landmark-one-main</code> y <code>bypass-blocks-present</code> leen los
						encabezados y la región principal de una zona dejada fuera con{" "}
						<code>excludeSelectors</code>. Excluir el encabezado del sitio ya no se inventa un{" "}
						<code>&lt;h1&gt;</code> que falta o un nivel saltado.
					</dd>

					<dt>
						Una ocurrencia marcada <code>pass</code> cuenta como tal
					</dt>
					<dd>
						<code>occurrenceOutcome()</code> da <code>'pass'</code> para ella, también dentro de una
						comprobación que falla. SARIF, JUnit, el informe HTML y los baselines ya no la cuentan
						como fallo. Un <code>switch</code> exhaustivo sobre él necesita un caso{" "}
						<code>'pass'</code>.
					</dd>

					<dt>Los packs creados para la 1.17 pueden omitirse</dt>
					<dd>
						Un pack cuyo rango <code>core</code> deja fuera la 1.18, como <code>~1.17.0</code>, se
						omite, y <code>skippedPacks</code> dice por qué. Consulta{" "}
						<a href="#pack-did-not-run">"Un pack no se ejecutó"</a>. El{" "}
						<a href="/configuration/packs/#en-301-549-pack">pack de EN 301 549</a> necesita la 1.5.0.
					</dd>
					<dd>
						Las API de packs que eran experimentales desde la 1.16 ya son estables, así que un pack
						puede ampliar su rango a <code>^1.18.0</code>.
					</dd>

					<dt>Los frames tienen más tiempo para responder</dt>
					<dd>
						<code>runa11yCoreAcrossFrames</code> espera 2 segundos el ping de un frame hijo, no 500
						ms, así que un frame ocupado ya no se omite como inalcanzable. Una página con un
						contenido incrustado que nunca responde tarda hasta 1,5 s más por cada nivel de frames.
						Usa <code>engineOptions.pingWaitTime</code> para conservar la espera anterior.
					</dd>

					<dt>Los mensajes escriben los decimales como lo hace su idioma</dt>
					<dd>
						"2,85:1" en francés, alemán y español, "2.85:1" en inglés y japonés. Una prueba que
						compare el texto de los mensajes necesita actualizarse. <code>data.details</code> e{" "}
						<code>i18n.params</code> conservan los números como estaban. Consulta{" "}
						<a href="/configuration/locales/">Configuración regional</a>.
					</dd>

					<dt>Las opciones se comprueban con más detalle</dt>
					<dd>
						Estos casos generan un aviso, y se rechazan con <code>strictOptions</code>:
						<ul>
							<li>
								una lista <code>runOnly</code> vacía;
							</li>
							<li>
								un filtro <code>rules</code> o <code>tags</code> junto a <code>runOnly</code>;
							</li>
							<li>
								un <code>timestamp</code> que no es una fecha ISO 8601.
							</li>
						</ul>
						Los valores que aceptaba la 1.17 siguen funcionando. Consulta{" "}
						<a href="#invalid-engine-options">"engineOptions: unknown option"</a>.
					</dd>

					<dt>La 1.18.1 cambia dos reglas</dt>
					<dd>
						<a href="/rules/p-as-heading/">
							<code>p-as-heading</code>
						</a>{" "}
						también pregunta por una línea en negrita en una página cuyo texto de cuerpo es de 18px
						o más. Pregunta cuando la línea no es más grande que el texto que la sigue, solo tiene
						más peso, como algunos temas ponen <code>&lt;strong&gt;</code>. La 1.18.0 solo
						preguntaba por debajo de 18px.
					</dd>
					<dd>
						<a href="/rules/link-in-text-block/">
							<code>link-in-text-block</code>
						</a>{" "}
						compara un enlace con su bloque de texto, el ancestro más cercano que se dispone como
						bloque, no con un elemento en línea que tenga al lado. Un enlace subrayado junto a un{" "}
						<code>&lt;abbr&gt;</code> subrayado ya no falla.
					</dd>
					<dd>
						Un enlace sin estilo junto a una etiqueta en negrita o a un span de otro color ya no se
						distingue por ello. Donde esa era la única diferencia, el enlace ahora falla, o pregunta
						con 3:1 o más, donde antes pasaba.
					</dd>

					<dt>La 1.18.2 lee el recorte por desbordamiento como los navegadores</dt>
					<dd>
						Una caja que oculta su desbordamiento recorta solo lo que se dispone dentro de ella:
						<ul>
							<li>
								una caja con posición absoluta respecto a una caja exterior, una caja fija y un
								diálogo modal escapan de ella;
							</li>
							<li>el desbordamiento en una caja en línea no recorta nada;</li>
							<li>
								un <code>&lt;svg&gt;</code> recorta lo que dibuja;
							</li>
							<li>una caja sin altura sigue dibujando lo que la desborda.</li>
						</ul>
					</dd>
					<dd>
						Afecta al tamaño del objetivo, el contraste, el reflow, el espaciado del texto, el
						cambio de tamaño del texto, el foco oculto y otras ocho reglas.
					</dd>
					<dd>
						El contenido de un objetivo que oculta su propio desbordamiento ya no cuenta para su
						tamaño. Un botón de icono se mide como el icono, y algunos fallan{" "}
						<a href="/rules/target-size-minimum/">
							<code>target-size-minimum</code>
						</a>{" "}
						donde antes pasaban.
					</dd>
					<dd>El texto que desborda una caja sin altura se comprueba en contraste.</dd>
					<dd>
						Un párrafo en una caja que solo se desplaza en vertical falla{" "}
						<a href="/rules/avoid-inline-spacing/">
							<code>avoid-inline-spacing</code>
						</a>{" "}
						en lugar de dar lugar a una pregunta.
					</dd>

					<dt>La 1.18.3 juzga la capa superior como la dibujan los navegadores</dt>
					<dd>
						Un diálogo modal o un popover abierto se dibuja aparte de sus ancestros. Su opacidad,
						filtro, máscara, modo de fusión, clip, clip-path y transformación ya no le afectan; solo{" "}
						<code>display: none</code> lo sigue ocultando. Así, un diálogo modal dentro de un
						contenedor atenuado, filtrado o recortado se comprueba, y su contenido puede fallar.
					</dd>

					<dt>La 1.18.3 recorta donde recortan los navegadores</dt>
					<dd>
						<ul>
							<li>Una caja recorta en su caja de relleno, no en su caja de borde.</li>
							<li>
								<code>overflow-clip-margin</code> muestra contenido solo con{" "}
								<code>overflow: clip</code> en los dos ejes, o con contención de pintado.
							</li>
							<li>
								Una caja con <code>overflow: clip</code> nunca se desplaza, así que lo que recorta se
								juzga donde está. Un objetivo que recorta se mide por la parte visible, y algunos
								fallan{" "}
								<a href="/rules/target-size-minimum/">
									<code>target-size-minimum</code>
								</a>
								.
							</li>
						</ul>
					</dd>

					<dt>La 1.18.3 corrige dos casos de contraste y una señal de enlace</dt>
					<dd>
						<ul>
							<li>
								El texto blanco sobre blanco dentro de un contenedor semitransparente se deja fuera
								por invisible, en lugar de fallar con 1:1.
							</li>
							<li>
								El texto que entra en el borde de una caja queda sobre dos colores.{" "}
								<a href="/rules/contrast-computable/">
									<code>contrast-computable</code>
								</a>{" "}
								pregunta por él (<code>BACKGROUND_OVERLAP</code>).
							</li>
							<li>
								<a href="/rules/link-in-text-block/">
									<code>link-in-text-block</code>
								</a>{" "}
								ya no toma por señal de un enlace un anillo de foco presente durante el análisis,
								como el del primer foco de un diálogo modal.
							</li>
						</ul>
					</dd>
					<dt>La 1.18.4 vuelve a hacer rápidos los análisis</dt>
					<dd>
						La 1.18.3 hizo los análisis entre un 6 y un 50 % más lentos que la 1.18.2, con los mismos
						resultados. La 1.18.4 recupera el tiempo y no cambia ningún resultado. Consulta{" "}
						<a href="#scan-time">"Un análisis tarda más tras actualizar"</a>.
					</dd>
				</dl>
				<p>Nuevo, y sin cambiar nada salvo que lo uses:</p>
				<ul>
					<li>
						Un límite de tiempo para un análisis (<code>engineOptions.timeBudgetMs</code>). Enumera
						en <code>notRun</code> lo que no ejecutó y nunca se lee como un aprobado.
					</li>
					<li>
						Un tope de ocurrencias guardadas por regla (
						<code>engineOptions.output.maxOccurrencesPerRule</code>). No cambia ningún resultado.
					</li>
				</ul>
				<p>
					Ambos están en{" "}
					<a href="/configuration/engine-options/#a-time-budget-timebudgetms">Opciones del motor</a>.
					Los bindings, la CLI (
					<a href="/getting-started/cli/#time-budget">
						<code>--time-budget</code>
					</a>
					) y test-matchers los admiten desde la 1.7.0.
				</p>
				<p>
					Una página que pone valores en <code>Object.prototype</code> ya no cambia un análisis.
					Consulta <a href="#page-builtins-broken">"Un análisis lanzó PAGE_BUILTINS_BROKEN"</a>.
				</p>
				<p>
					Un análisis completo en Chromium es alrededor de un 9 % más lento que con la 1.17.0, el
					coste de las comprobaciones nuevas. El bundle para navegador pasa de 1.829 a 2.088 KB. La
					lista completa está en el{" "}
					<a href={`${core}/CHANGELOG.md`}>
						<code>CHANGELOG.md</code>
					</a>{" "}
					de core.
				</p>
			</article>

			<article>
				<h2 id="results-changed-1-15">"Mis resultados cambiaron al actualizar a core 1.15"</h2>
				<p>
					La 1.15 hace fallar un criterio de WCAG solo donde WCAG falla, y lee los frames como los
					muestra el navegador. Los cambios que más probablemente se noten en un pipeline:
				</p>
				<dl>
					<dt>Menos fallos de estructura ARIA y HTML</dt>
					<dd>
						Ocho reglas de ARIA y las reglas de estructura HTML ya no hacen fallar un criterio donde
						solo se incumple WAI-ARIA o el modelo de contenido de HTML. Esos hallazgos son{" "}
						<code>cantTell</code>, con incertidumbre <code>spec-only</code> y pasos para
						comprobarlo. Afectadas:
					</dd>
					<dd>
						<ul>
							<li>
								<a href="/rules/aria-role-name-present/">
									<code>aria-role-name-present</code>
								</a>{" "}
								(grid, tree, radiogroup, meter, progressbar);
							</li>
							<li>
								<a href="/rules/dialog-name-present/">
									<code>dialog-name-present</code>
								</a>
								, <a href="/rules/tooltip-name-present/">
									<code>tooltip-name-present</code>
								</a>
								, <a href="/rules/aria-allowed-attr/">
									<code>aria-allowed-attr</code>
								</a>
								, <a href="/rules/aria-prohibited-attr/">
									<code>aria-prohibited-attr</code>
								</a>
								;
							</li>
							<li>
								<a href="/rules/aria-valid-attr-value/">
									<code>aria-valid-attr-value</code>
								</a>{" "}
								(salvo para el estado, el valor o el foco de un control);
							</li>
							<li>
								<a href="/rules/aria-roles-valid/">
									<code>aria-roles-valid</code>
								</a>{" "}
								(salvo en un elemento enfocable);
							</li>
							<li>
								<a href="/rules/aria-owns-valid/">
									<code>aria-owns-valid</code>
								</a>{" "}
								(un ancestro; ahora solo se asocia al 1.3.1);
							</li>
							<li>
								<a href="/rules/list-children-valid/">
									<code>list-children-valid</code>
								</a>{" "}
								y{" "}
								<a href="/rules/listitem-parent-valid/">
									<code>listitem-parent-valid</code>
								</a>{" "}
								(salvo donde la página dibuja el elemento defectuoso);
							</li>
							<li>
								<a href="/rules/definition-list-children-valid/">
									<code>definition-list-children-valid</code>
								</a>
								, <a href="/rules/dlitem-parent-valid/">
									<code>dlitem-parent-valid</code>
								</a>
								;
							</li>
							<li>
								<a href="/rules/nested-interactive-controls-absent/">
									<code>nested-interactive-controls-absent</code>
								</a>{" "}
								(salvo dentro de un control con hijos presentacionales).
							</li>
						</ul>
					</dd>
					<dd>
						Cada hallazgo conserva su código de motivo, así que los baselines siguen coincidiendo.
						Pero una validación o un resultado agregado que solo fallaban por estos ahora se cumplen
						o quedan en <code>cantTell</code>. Para juzgar los mismos hallazgos según WAI-ARIA,
						donde fallan, añade el{" "}
						<a href="/configuration/packs/#wai-aria-pack">pack de WAI-ARIA</a>.
					</dd>

					<dt>Un documento en un frame no es una página propia</dt>
					<dd>
						En un frame, <code>page-title-present</code>, <code>html-lang-attr-present</code> y las
						reglas de viewport, de bloques que saltar y de regiones de referencia son{" "}
						<code>notApplicable</code>. Consulta{" "}
						<a href="#framed-page-rules">
							"Las reglas de título, idioma y regiones de referencia son notApplicable en un frame"
						</a>
						.
					</dd>
					<dd>
						Un frame bajo <code>aria-hidden</code> o <code>inert</code> se lee como tal. Uno tras un
						diálogo modal abierto se deja fuera.
					</dd>

					<dt>Los roles siguen WAI-ARIA más de cerca</dt>
					<dd>
						<ul>
							<li>
								<code>role="text"</code> no nombra ningún rol válido.
							</li>
							<li>
								Una imagen con un rol presentacional y un atributo ARIA global conserva su rol, y
								falla{" "}
								<a href="/rules/img-alt-present/">
									<code>img-alt-present</code>
								</a>{" "}
								sin <code>alt</code>.
							</li>
							<li>
								Los cuatro globales que WAI-ARIA 1.2 declara obsoletos ya no devuelven su rol a un
								elemento presentacional.
							</li>
						</ul>
					</dd>

					<dt>Un nivel de encabezado saltado es un problema de buenas prácticas</dt>
					<dd>
						No un fallo del 1.3.1, en los{" "}
						<a href="/conformance/procedures/">procedimientos de prueba</a> revisados. También dan
						los pasos de «Cómo comprobarlo» de seis preguntas nuevas.
					</dd>

					<dt>Un baseline de la 1.13 necesita ponerse al día primero</dt>
					<dd>
						La 1.15 no movió ningún código de motivo, y quitó los cambios de la 1.13 a la 1.14.
						Consulta{" "}
						<a href="#baseline-after-upgrade">
							"Tras actualizar, mi baseline indica hallazgos conocidos como nuevos"
						</a>
						.
					</dd>
				</dl>
				<p>Nuevo, y sin cambiar nada salvo que lo uses:</p>
				<ul>
					<li>
						análisis de varios perfiles a la vez (consulta{" "}
						<a href="/configuration/engine-options/#several-profiles">Opciones del motor</a>);
					</li>
					<li>
						los perfiles <code>wcag22-a</code> y <code>wcag22-aaa</code>;
					</li>
					<li>los procedimientos de prueba para evaluar a mano;</li>
					<li>«Lo que queda para una persona» en el informe HTML.</li>
				</ul>
				<p>
					La lista completa está en el{" "}
					<a href={`${core}/CHANGELOG.md`}>
						<code>CHANGELOG.md</code>
					</a>{" "}
					de core.
				</p>
			</article>
		</>
	);
}
