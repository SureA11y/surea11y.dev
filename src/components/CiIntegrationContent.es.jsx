import React from "react";
import { CodeBlock } from "./design-system/core/CodeBlock.jsx";

const core = "https://github.com/SureA11y/core/blob/main";

export function CiIntegrationContent() {
	return (
		<>
			<p>
				Plantillas listas para pegar que ejecutan la{" "}
				<a href="https://github.com/SureA11y/cli#readme">CLI</a> (
				<code>npx @surea11y/cli scan ...</code>) en <span lang="en">GitHub Actions</span>, <span lang="en">Bitbucket Pipelines</span>, <span lang="en">GitLab CI</span> y <span lang="en">Azure DevOps</span>. Esta página trata sobre la CLI como paso del pipeline de CI.
			</p>
			<p>
				¿Llamas a la librería desde tu propio script de Node? Consulta{" "}
				<a href={`${core}/docs/INTEGRATION.md#ci-gating-a-build-on-the-result`}>
					<code>INTEGRATION.md</code>
				</a>{" "}
				(en GitHub, en inglés) para controlar una compilación según el resultado.
			</p>
			<p>
				La CLI analiza HTML estático: no ejecuta el JavaScript de la página. Eso sirve para páginas
				compiladas o renderizadas en el servidor. Para una aplicación renderizada en el cliente, o
				reglas que necesitan el layout, analiza en un navegador con una de las{" "}
				<a href="/getting-started/">integraciones de navegador</a>.
			</p>
			<p>
				Todas las plantillas controlan el pipeline de CI con los códigos de salida de la propia CLI,
				sin scripting adicional:
			</p>
			<dl>
				<dt><code>0</code></dt>
				<dd>Sin fallos: ningún resultado <code>fail</code>.</dd>
				<dt><code>1</code></dt>
				<dd>Al menos un resultado <code>fail</code>, o uno <em>nuevo</em> con <code>--baseline</code>.</dd>
				<dt><code>2</code></dt>
				<dd>Un error de uso o de análisis.</dd>
			</dl>
			<p>
				Un pipeline en verde significa que ninguna comprobación falló, o que no falló ninguna nueva.
				No es una declaración de conformidad, y los hallazgos <code>cantTell</code> no lo hacen
				fallar.
			</p>

			<h2><span lang="en">GitHub Actions</span></h2>
			<h3>Básico: controlar según el código de salida</h3>
			<CodeBlock
				lang="yaml"
				lines={[
					"name: Accessibility scan",
					"on: [pull_request]",
					"",
					"jobs:",
					"  a11y-scan:",
					"    runs-on: ubuntu-latest",
					"    steps:",
					"      - uses: actions/checkout@v4",
					"      - uses: actions/setup-node@v4",
					"        with:",
					"          node-version: 22",
					"      - run: npm ci && npm run build   # produce whatever static HTML you're scanning",
					"      - run: npx @surea11y/cli scan ./dist/index.html",
				]}
			/>
			<p>
				Esto hace que el <code>job</code> falle en el momento en que se encuentra cualquier resultado <code>fail</code>.
				Un sitio existente que ya tiene violaciones no necesita deshabilitar el paso: usa la
				variante con baseline más abajo.
			</p>

			<h3>Con un baseline (sitio existente, controlar solo las violaciones nuevas)</h3>
			<CodeBlock
				lines={[
					"# Once, locally: record every current fail occurrence, commit the file.",
					{ text: "surea11y scan ./dist/index.html --write-baseline a11y-baseline.json", command: true },
					{ text: "git add a11y-baseline.json", command: true },
				]}
			/>
			<CodeBlock
				lang="yaml"
				lines={[
					"      - run: npm ci && npm run build",
					"      - run: npx @surea11y/cli scan ./dist/index.html --baseline a11y-baseline.json",
				]}
			/>
			<p>
				Un baseline evita que las violaciones conocidas hagan fallar la compilación; no las hace
				aceptables. Corrígelas y reduce el archivo con el tiempo. Consulta{" "}
				<a href="/conformance/baseline/">Baseline / allowlist</a> para ver qué cuenta como
				"conocido" frente a "nuevo", y cómo regenerar el archivo a medida que se corrigen violaciones.
			</p>

			<h3>Subir SARIF a <span lang="en">GitHub Code Scanning</span></h3>
			<p>
				<code>upload-sarif</code> necesita el permiso <code>security-events: write</code> y{" "}
				<strong>no hace fallar el <code>job</code> por sí mismo</strong>. Para que la compilación
				también falle ante violaciones nuevas, combínalo con un paso de control independiente, o
				con <code>continue-on-error</code> y tu propia comprobación.
			</p>
			<p>
				Los hallazgos que tienden a fallo son alertas <code>warning</code> por defecto. Genera el
				informe con <code>{"renderSarifReport(result, { leanFailAs: 'error' })"}</code> desde{" "}
				<code>@surea11y/core/sarif</code> y son <code>error</code>, así que un control sobre los
				errores se detiene también ante los fallos probables. Consulta{" "}
				<a href="/results-reports/sarif-report/#options">Opciones de SARIF</a>.
			</p>
			<p>
				Un baseline escrito con{" "}
				<code>{"buildBaselineEntries(result, { leanFail: true })"}</code> acepta los que una
				página ya tiene. Consulta{" "}
				<a href="/conformance/baseline/#findings-that-lean-fail">Hallazgos que probablemente
				fallan</a>.
			</p>
			<CodeBlock
				lang="yaml"
				lines={[
					"name: Accessibility scan",
					"on: [pull_request]",
					"",
					"permissions:",
					"  contents: read",
					"  security-events: write",
					"",
					"jobs:",
					"  a11y-scan:",
					"    runs-on: ubuntu-latest",
					"    steps:",
					"      - uses: actions/checkout@v4",
					"      - uses: actions/setup-node@v4",
					"        with:",
					"          node-version: 22",
					"      - run: npm ci && npm run build",
					"      - name: Scan (report, don't fail the job here)",
					"        run: npx @surea11y/cli scan ./dist/index.html --baseline a11y-baseline.json --sarif results.sarif",
					"        continue-on-error: true",
					"        id: scan",
					"      - name: Upload SARIF to Code Scanning",
					"        uses: github/codeql-action/upload-sarif@v3",
					"        with:",
					"          sarif_file: results.sarif",
					"      - name: Fail the job on new violations",
					"        if: steps.scan.outcome == 'failure'",
					"        run: exit 1",
				]}
			/>
			<p>
				Una limitación conocida: un análisis de un <strong>archivo local</strong> en tu checkout
				obtiene anotaciones en línea en la interfaz de <span lang="en">Code Scanning</span>; un
				análisis de una <strong>URL en vivo</strong> no. SARIF y{" "}
				<span lang="en">Code Scanning</span> solo pueden asociar un hallazgo con un archivo real del
				repositorio. Consulta <a href="/results-reports/sarif-report/">Informe SARIF</a>.
			</p>

			<h3 id="manual-checks-artifact">Publicar lo que el análisis deja a una persona</h3>
			<p>
				Una puerta decide lo que las reglas pueden decidir. Para entregar el resto a una persona en
				cada ejecución, escribe dos archivos y sube ambos como un artefacto:
			</p>
			<ul>
				<li>el informe HTML;</li>
				<li>
					una hoja de trabajo de las comprobaciones que ninguna regla decide por completo (
					<code>--manual-checks</code>, necesita <code>@surea11y/cli</code> 1.5.0 y core 1.15.0 o
					posteriores).
				</li>
			</ul>
			<p>
				Ninguno de los dos cambia el código de salida. Consulta{" "}
				<a href="/conformance/procedures/">Procedimientos de prueba</a>.
			</p>
			<CodeBlock
				lang="yaml"
				lines={[
					"      - run: npx @surea11y/cli scan ./dist/index.html --html reports/report.html --manual-checks reports/manual-checks.html",
					"      - uses: actions/upload-artifact@v4",
					"        if: always()",
					"        with:",
					"          name: accessibility",
					"          path: reports/",
				]}
			/>

			<h2><span lang="en">Bitbucket Pipelines</span></h2>
			<p>
				<span lang="en">Bitbucket Pipelines</span> no tiene un panel integrado que lea SARIF, como{" "}
				<span lang="en">GitHub Code Scanning</span>. Por eso el punto de integración práctico es el
				código de salida de la CLI, no <code>--sarif</code>. Opcionalmente, añade{" "}
				<code>--html</code> como artefacto descargable del pipeline de CI.
			</p>
			<CodeBlock
				lang="yaml"
				lines={[
					"pipelines:",
					"  pull-requests:",
					"    '**':",
					"      - step:",
					"          name: Accessibility scan",
					"          image: node:22",
					"          script:",
					"            - npm ci",
					"            - npm run build",
					"            - npx @surea11y/cli scan ./dist/index.html --baseline a11y-baseline.json --html a11y-report.html",
					"          artifacts:",
					"            - a11y-report.html",
				]}
			/>
			<p>
				El paso hace fallar el pipeline de CI según el código de salida de la CLI, como cualquier
				otra entrada de <code>script</code>. <code>a11y-report.html</code> se adjunta como
				artefacto de compilación descargable, para que quien revise pueda abrirlo sin volver a
				ejecutar el análisis localmente. Consulta{" "}
				<a href="/results-reports/html-report/">Informe HTML</a>.
			</p>

			<h2 id="junit-test-reports">Informes de pruebas JUnit</h2>
			<p>
				GitLab, Azure DevOps, Jenkins y CircleCI muestran JUnit XML en sus propias vistas de
				pruebas. Cada criterio de WCAG se convierte en una suite y cada regla en una prueba.
				Consulta <a href="/results-reports/junit-report/">Informe JUnit</a>.
			</p>
			<p>
				La CLI lo escribe con <code>--junit &lt;path&gt;</code> (<code>@surea11y/cli</code> 1.1.0
				o posterior), a partir del mismo análisis que sus demás salidas. El informe nunca cambia
				el código de salida, así que el paso sigue controlando la compilación.
			</p>
			<h3><span lang="en">GitLab CI</span></h3>
			<CodeBlock
				lang="yaml"
				lines={[
					"a11y:",
					"  image: node:22",
					"  script:",
					"    - npm ci",
					"    - npm run build",
					"    - npx @surea11y/cli scan ./dist/index.html --junit a11y.junit.xml",
					"  artifacts:",
					"    when: always",
					"    reports:",
					"      junit: a11y.junit.xml",
				]}
			/>
			<p>
				<code>when: always</code> sube el informe incluso cuando el código de salida del análisis
				hace fallar el trabajo, que es justo cuando merece la pena leer el widget de la merge
				request.
			</p>
			<h3><span lang="en">Azure DevOps</span></h3>
			<CodeBlock
				lang="yaml"
				lines={[
					"steps:",
					"  - script: |",
					"      npm ci",
					"      npm run build",
					"      npx @surea11y/cli scan ./dist/index.html --junit a11y.junit.xml",
					"    displayName: Accessibility scan",
					"  - task: PublishTestResults@2",
					"    condition: succeededOrFailed()",
					"    inputs:",
					"      testResultsFormat: JUnit",
					"      testResultsFiles: a11y.junit.xml",
				]}
			/>
			<p>
				Las reglas <code>cantTell</code> llegan como pruebas omitidas, nunca como fallos. Con{" "}
				<code>--baseline</code>, los fallos que ya están en el baseline también son pruebas
				omitidas.
			</p>
			<p>
				La CLI no tiene opción para mostrar las reglas <code>cantTell</code> como fallos. Guarda el
				análisis con <code>--json</code> y genera el informe con{" "}
				<code>@surea11y/core/junit</code>, que necesita <code>@surea11y/core</code> en las{" "}
				<code>devDependencies</code> del propio proyecto. Cualquiera de las dos opciones cambia el
				informe, no el código de salida de la CLI:
			</p>
			<dl>
				<dt><code>{"renderJunitReport(result, { cantTellAs: 'failure' })"}</code></dt>
				<dd>Cada regla <code>cantTell</code> pasa a ser un fallo.</dd>
				<dt><code>{"{ leanFailAs: 'failure' }"}</code></dt>
				<dd>
					La opción más estrecha: solo los hallazgos <code>cantTell</code> que tienden a fallo
					pasan a ser fallos, cada uno con el porqué y los pasos para confirmarlo. Consulta{" "}
					<a href="/results-reports/output-schema/#leans">Tendencias</a>.
				</dd>
			</dl>
			<p>
				Consulta <a href="/results-reports/junit-report/">Informe JUnit</a> para las dos opciones.
			</p>

			<h2>Límites de minutos en el nivel gratuito/repos privados</h2>
			<p>
				Algunos proveedores limitan los minutos de su nivel gratuito: el de{" "}
				<span lang="en">Bitbucket Pipelines</span>, por ejemplo, es de 50 minutos de compilación al
				mes en workspaces privados. Ahí, el análisis de la CLI basado en <code>jsdom</code>, sobre
				HTML estático o renderizado en el servidor, es mucho más económico que controlar un
				navegador real.
			</p>
			<p>
				A cambio, renuncia al contenido renderizado en el cliente y a un motor de diseño CSS real.
				Consulta{" "}
				<a href="https://github.com/SureA11y/cli/blob/main/docs/CLI.md#what-it-can-and-cant-scan">
					<span lang="en">What it can and can't scan</span>
				</a>{" "}
				en la documentación de la CLI (en GitHub, en inglés).
			</p>
			<p>
				¿Ejecutas SureA11y de forma habitual como parte de tus pruebas? Puedes hacer visible esa práctica con{" "}
				<a href="/tested/">SureA11y Tested</a>.
			</p>
		</>
	);
}
