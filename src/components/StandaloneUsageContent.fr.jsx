import React from "react";
import { CodeBlock } from "./design-system/core/CodeBlock.jsx";

const core = "https://github.com/SureA11y/core/blob/main";

export function StandaloneUsageContent() {
	return (
		<>
			<h2>Quand l’utiliser</h2>
			<p>
				Pour une vérification manuelle d’une page ouverte dans un vrai navigateur, un
				bookmarklet, ou tout autre contexte sans pilote d’automatisation ni étape de build à
				disposition.
			</p>

			<h2>Utilisation</h2>
			<p>
				<code>@surea11y/core</code> fournit <code>surea11y.browser.js</code> à la racine du
				paquet. C’est un bundle généré à partir des mêmes sources de règles que le paquet Node. Le
				charger directement définit une seule variable globale, <code>a11ycore</code> :
			</p>
			<CodeBlock
				lang="html"
				lines={[
					'<script src="node_modules/@surea11y/core/surea11y.browser.js"></script>',
					"<script>",
					"  const result = a11ycore.runa11yCoreInPage(location.href, null, {}, null);",
					"  console.log(result.checksResults.filter((r) => r.outcome === 'fail'));",
					"</script>",
				]}
			/>
			<p>
				<code>a11ycore.runa11yCoreInPage</code> est exactement la même fonction que celle
				qu’appellent les bindings en interne. Le bundle sert uniquement à la charger sans{" "}
				<code>require</code> ni système de modules ; il n’ajoute pas d’API distincte. Les arguments
				sont les mêmes que partout ailleurs.
			</p>
			<p>
				Une analyse limitée à une région et à WCAG 2.2 A et AA, qui laisse de côté deux widgets
				bruyants :
			</p>
			<CodeBlock
				lang="html"
				lines={[
					'<script src="node_modules/@surea11y/core/surea11y.browser.js"></script>',
					"<script>",
					"  const result = a11ycore.runa11yCoreInPage(",
					"    location.href,",
					"    '#main', // contextSelector: scan only this region",
					"    {",
					"      excludeSelectors: ['#cookie-banner', '.intercom-launcher'],",
					"      contrast: { mode: 'auditorAssist' } // trade some false-positive protection for more findings",
					"    },",
					"    { wcag: { version: '2.2', level: 'AA' } } // runOnly",
					"  );",
					"</script>",
				]}
			/>

			<h3>Autres langues</h3>
			<p>
				Le bundle ne contient que l’anglais. Chaque autre langue est fournie à côté, dans son
				propre fichier. Chargez ce fichier après le bundle et la langue devient disponible :
			</p>
			<CodeBlock
				lang="html"
				lines={[
					'<script src="node_modules/@surea11y/core/surea11y.browser.js"></script>',
					'<script src="node_modules/@surea11y/core/surea11y.i18n.de.js"></script>',
					"<script>",
					"  const result = a11ycore.runa11yCoreInPage(location.href, null, { locale: 'de' }, null);",
					"</script>",
				]}
			/>
			<p>
				Si vous demandez une langue dont vous n’avez pas chargé le fichier, vous obtenez
				l’anglais, pas une erreur. Voir <a href="/configuration/locales/">Langues</a>.
			</p>

			<h3>Comme module</h3>
			<p>
				Le bundle se charge aussi comme un module. Chacune de ces formes donne accès à son API, et
				la variable globale reste définie :
			</p>
			<ul>
				<li><code>import a11ycore from '@surea11y/core/browser'</code> ;</li>
				<li>un import nommé de <code>runa11yCoreInPage</code> ;</li>
				<li><code>require()</code>.</li>
			</ul>

			<h3>Ce que le bundle laisse de côté</h3>
			<p>
				Le bundle laisse délibérément de côté <code>runa11yCoreAcrossFrames</code> et{" "}
				<code>a11yCoreEnableFrameResponder</code>. L’analyse entre frames exige que la frame
				intégrée charge elle aussi le moteur et donne son accord, ce qu’une simple balise script
				ajoutée à la page ne peut pas faire. Si vous en avez besoin, utilisez directement le paquet
				npm. Voir{" "}
				<a href={`${core}/docs/INTEGRATION.md#cross-frame-scanning-including-cross-origin`}>
					l’analyse entre frames dans <code>INTEGRATION.md</code>
				</a>
				.
			</p>

			<h3>Sans le bundle</h3>
			<p>
				L’autre voie autonome consiste à appeler directement <code>require('@surea11y/core')</code>,
				sans aucun binding. <a href={`${core}/docs/INTEGRATION.md`}><code>INTEGRATION.md</code></a>,
				le guide d’intégration sur GitHub, les appelle <span lang="en">Pattern 1</span> et{" "}
				<span lang="en">Pattern 2</span> :
			</p>
			<ul>
				<li>jsdom dans Node, sans vrai navigateur ;</li>
				<li>piloter vous-même Puppeteer ou Playwright au lieu de passer par un binding.</li>
			</ul>
			<p>
				Depuis un module ES, chaque export peut être importé par son nom (
				<code>{"import { runDomRulesInPage } from '@surea11y/core'"}</code>). Il faut pour cela core
				1.18.0 ou ultérieur.
			</p>
			<p>
				Pour les tests, <code>runa11yCoreOnHtml(html, options)</code> de{" "}
				<code>@surea11y/core/testing</code> analyse une chaîne HTML dans jsdom et prépare le
				document pour vous. Son option <code>contentType</code> (core 1.12 ou ultérieur) lit un
				document SVG ou XHTML comme ce qu’il est.
			</p>
			<p>
				Depuis core 1.18.0, <code>runa11yCoreOnHtml</code> émet un avertissement pour deux
				erreurs :
			</p>
			<ul>
				<li>
					une clé qu’il ne connaît pas, en nommant la plus proche (<code>engineOption</code> :
					vouliez-vous dire <code>engineOptions</code> ?) ;
				</li>
				<li>
					une option du moteur qu’il ne lit pas à côté de <code>engineOptions</code> (
					<code>locale</code> : passez-la comme <code>engineOptions.locale</code>).
				</li>
			</ul>
			<p>
				Avec <code>engineOptions.strictOptions</code>, l’une comme l’autre lève une exception.
			</p>

			<h2 id="from-the-browser-console">Depuis la console du navigateur</h2>
			<p>
				Pour une analyse à la main, le bundle offre quelques outils. Chargez-le dans n’importe
				quelle page ouverte depuis la console du navigateur (l’onglet Console des outils de
				développement). Puis analysez, listez les constats, encadrez-les sur la page ou ouvrez le
				rapport HTML :
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"// Pasted into the console of the page to check.",
					"const s = document.createElement('script');",
					"s.src = 'https://cdn.jsdelivr.net/npm/@surea11y/core/surea11y.browser.js';",
					"document.head.append(s);",
					"",
					"// Once it has loaded:",
					"a11ycore.version; // the engine's version",
					"const result = await a11ycore.run(); // scan the page",
					"a11ycore.table(result); // the findings, worst first",
					"a11ycore.highlight(result); // box each one on the page",
					"await a11ycore.openReport(result); // the HTML report, in a new tab",
					"await a11ycore.inspect('headings'); // what a person checks by hand",
				]}
			/>
			<dl>
				<dt><code>run(options)</code></dt>
				<dd>
					Analyse la page. Accepte les options du moteur et deux qui lui sont propres :{" "}
					<code>context</code> (un sélecteur, pour n’analyser qu’une partie de la page) et{" "}
					<code>runOnly</code>. Avant l’analyse, récupère les feuilles de style que la page ne peut
					pas lire elle-même.
				</dd>
				<dt><code>table()</code></dt>
				<dd>
					Affiche une ligne par constat : d’abord les échecs, puis les questions qui penchent vers
					l’échec, celles qui penchent vers la réussite, et celles que seule une personne peut
					juger.
				</dd>
				<dt><code>highlight()</code></dt>
				<dd>
					Encadre chaque élément que nomme un <code>fail</code> (rouge plein) ou un{" "}
					<code>cantTell</code> (ambre en pointillés). Les cadres sont dans une couche à part qui ne
					touche pas aux éléments de la page. <code>clearHighlights()</code> la retire.
				</dd>
				<dt><code>inspect()</code></dt>
				<dd>
					Dessine ce qu’une personne vérifie à la main, et ne juge rien : <code>'headings'</code>,{" "}
					<code>'landmarks'</code>, <code>'names'</code> ou <code>'focus-order'</code>.
				</dd>
				<dt><code>openReport()</code></dt>
				<dd>
					Récupère <code>surea11y.report.js</code> à côté du bundle la première fois. Le rapport
					montre comment vérifier chaque question.
				</dd>
			</dl>
			<p>Depuis core 1.18.0, <code>run()</code> vérifie ses options :</p>
			<ul>
				<li>il refuse des options du moteur enveloppées dans <code>engineOptions</code> ;</li>
				<li>
					il refuse l’ancienne forme de sélection <code>{"{ type: 'tag', values }"}</code> au
					premier niveau ;
				</li>
				<li>
					il émet un seul avertissement pour une faute de frappe proche comme <code>lcoale</code>,
					ou une clé qu’aucune option du moteur ne porte.
				</li>
			</ul>
			<p>
				Avant 1.18.0, ces deux formes refusées exécutaient toutes les règles et ignoraient les
				options.
			</p>
			<p>
				La Content Security Policy d’une page peut bloquer un script venant d’un CDN. Chargez alors
				les fichiers depuis l’origine de la page, ou analysez avec un driver. Toutes les options
				sont dans la{" "}
				<a href={`${core}/docs/INTEGRATION.md#from-the-browser-console`}>
					section sur la console du navigateur d’<code>INTEGRATION.md</code>
				</a>
				, le guide d’intégration sur GitHub.
			</p>

			<h2 id="packs-in-a-page">Packs dans une page</h2>
			<p>
				Un <a href="/configuration/packs/">pack</a> est préparé dans Node : il parvient donc à une
				page sous forme de script. La façon de construire ce script dépend de la présence du
				bundle de core dans la page.
			</p>

			<h3>Un seul fichier avec core et les packs</h3>
			<p>
				Pour une page qui charge ses scripts sous forme de fichiers (une balise{" "}
				<code>&lt;script&gt;</code>, un bookmarklet, une extension), construisez un seul fichier
				dans Node. <code>buildBrowserBundle({"{ packs }"})</code>, de{" "}
				<code>@surea11y/core/pack</code>, est le bundle suivi des packs enregistrés. Nommez ensuite
				les packs dans <code>engineOptions.packs</code> sous la forme <code>name@version</code>.
			</p>
			<p>
				Le code des règles est écrit dans le script sous forme de fonctions. Il s’exécute donc là
				où une Content Security Policy interdit <code>eval</code>.
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"// In Node, once per release of core or of a pack.",
					"const fs = require('node:fs');",
					"const { buildBrowserBundle } = require('@surea11y/core/pack');",
					"const acmePolicy = require('./acme-policy-pack');",
					"fs.writeFileSync('surea11y-acme.js', buildBrowserBundle({ packs: [acmePolicy] }));",
				]}
			/>
			<CodeBlock
				lang="html"
				lines={[
					'<script src="surea11y-acme.js"></script>',
					"<script>",
					"  const result = a11ycore.runa11yCoreInPage(location.href, null, {",
					"    packs: ['@acme/a11y-policy@1.0.0'],",
					"    profile: 'acme-web-2026'",
					"  }, null);",
					"</script>",
				]}
			/>
			<p>
				Le script d’un pack ne s’exécute qu’avec la version de core qui l’a écrit. Il contient le
				catalogue que forment core et les packs, vérifié dans Node. Une page dont le bundle est
				d’une autre version de core lance l’analyse sans les packs, et les liste chacun dans{" "}
				<code>skippedPacks</code> en nommant les deux versions.
			</p>
			<p>
				Un seul fichier contient les deux : ils ne peuvent donc pas se désynchroniser.
				Reconstruisez-le quand vous mettez à jour core ou un pack, et mettez à jour le{" "}
				<code>name@version</code> que nomme la page.
			</p>

			<h3>Des packs à côté du bundle de core</h3>
			<p>
				Si le bundle de core est déjà dans la page, écrivez <code>packScript(packs)</code> dans un
				fichier avec la même version de core. Chargez-le après le bundle, et dans chaque frame que
				vous analysez :
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"// In Node, with the core whose bundle the page loads.",
					"const fs = require('node:fs');",
					"const { packScript } = require('@surea11y/core/pack');",
					"const acmePolicy = require('./acme-policy-pack');",
					"fs.writeFileSync('acme-pack.js', packScript([acmePolicy]));",
				]}
			/>
			<CodeBlock
				lang="html"
				lines={[
					'<script src="node_modules/@surea11y/core/surea11y.browser.js"></script>',
					'<script src="acme-pack.js"></script>',
				]}
			/>
			<p>
				La page exécute exactement l’ensemble de packs qu’un appel à <code>packScript</code> a
				enregistré, avec la version de core avec laquelle il a été préparé. Passez à un seul appel
				tous les packs dont une analyse a besoin. Les packs nommés que la page n’exécute pas sont
				listés dans <code>skippedPacks</code> avec la raison.
			</p>
			<p>
				Un pilote de votre cru peut envoyer le script une fois par document (core 1.19 ou
				ultérieur). Sa deuxième ligne le nomme : <code>packScriptId(script)</code> lit cet
				identifiant, et <code>packScriptRegistered(id)</code>, envoyée comme fonction, indique si la
				page l’a déjà exécuté.
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"const { packScript, packScriptId, packScriptRegistered } = require('@surea11y/core/pack');",
					"const script = packScript([acmePolicy]);",
					"const id = packScriptId(script);",
					"",
					"if (!(await page.evaluate(packScriptRegistered, id))) await page.evaluate(script);",
				]}
			/>
			<p>Les bindings font tout cela pour vous avec <code>.withPacks()</code>.</p>

			<h2 id="waiting-for-the-page">Attendre la page avant une analyse</h2>
			<p>
				Une analyse lit la page telle qu’elle est à cet instant. Sur une page qui vient de
				s’ouvrir, les polices web peuvent encore se charger et les images ne pas être arrivées. La
				même page analysée une seconde plus tard peut donner un autre résultat.
			</p>
			<p>
				L’analyse le consigne dans <code>engine.environment.fonts</code> et <code>.images</code>{" "}
				(voir <a href="/results-reports/output-schema/">Schéma de sortie</a>). Le mieux est de ne
				pas analyser avant que la page se soit stabilisée.
			</p>
			<p>
				<code>waitForPageReady(options)</code> se charge de cette attente, et le bundle la place
				sur le même global. L’analyse ne l’appelle jamais elle-même : appelez-la juste avant
				d’analyser. Elle attend, pendant au plus <code>timeoutMs</code> (par défaut{" "}
				<code>5000</code>) :
			</p>
			<ul>
				<li>l’évènement <code>load</code> de la fenêtre ;</li>
				<li><code>document.fonts.ready</code> ;</li>
				<li>chaque image encore en cours de chargement, sauf celles en <code>loading="lazy"</code>.</li>
			</ul>
			<p>
				Elle ne rejette jamais. Quand le temps est écoulé, elle se résout quand même avec{" "}
				<code>ready: false</code> et indique ce qui était encore en attente. Analyser quand même,
				attendre plus longtemps ou s’arrêter, c’est à vous de choisir. Si vous analysez, conservez
				avec le résultat ce qui était encore en attente.
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"const ready = await a11ycore.waitForPageReady({ timeoutMs: 3000 });",
					"const result = a11ycore.runa11yCoreInPage(location.href, null, {}, null);",
				]}
			/>
			<p>
				Un driver que vous pilotez vous-même peut l’envoyer dans la page comme{" "}
				<code>runa11yCoreInPage</code> :{" "}
				<code>page.evaluate(waitForPageReady, {"{ timeoutMs: 5000 }"})</code>. Sous jsdom, il n’y
				a rien à attendre : elle se résout aussitôt avec <code>ready: true</code>.
			</p>
			<p>
				Les autres options (<code>quietMs</code>, <code>document</code>) et la valeur de retour
				complète sont dans{" "}
				<a href={`${core}/docs/INTEGRATION.md#waiting-for-the-page-before-a-scan`}>
					l’attente de la page dans <code>INTEGRATION.md</code>
				</a>
				, le guide d’intégration sur GitHub.
			</p>

			<h2 id="style-sheets-from-another-origin">Feuilles de style d’une autre origine</h2>
			<p>
				Le script d’une page ne peut pas lire les règles d’une feuille de style servie depuis une
				autre origine, comme un CDN ou un service de polices. Une règle qui cherche quelque chose
				dans le CSS, comme <code>css-orientation-lock</code>, ne peut alors pas savoir s’il y est,
				et pose une question.
			</p>
			<p>
				Donnez leur texte à l’analyse dans <code>engineOptions.styleSheetTexts</code> (
				<code>{"[{ href, text }]"}</code>). Ces règles le lisent :
			</p>
			<ul>
				<li><code>css-orientation-lock</code> ;</li>
				<li><code>css-hidden-focus</code> ;</li>
				<li><code>css-focus-indicator-suppressed</code>.</li>
			</ul>
			<p>
				Dans le bundle, <code>runa11yCoreInPageAsync</code> prend les quatre mêmes arguments que{" "}
				<code>runa11yCoreInPage</code>. Il récupère avec <code>preloadStyleSheets()</code> les
				feuilles que leur serveur partage (CORS), puis analyse :
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"const result = await a11ycore.runa11yCoreInPageAsync(location.href, null, {}, null);",
				]}
			/>
			<p>
				Si <code>engineOptions.timeBudgetMs</code> est donné, il reste dans ce budget. Voir{" "}
				<a href="#a-time-limit-on-a-scan">Une limite de temps pour une analyse</a>.
			</p>
			<p>
				Une feuille que son serveur ne partage pas ne peut pas du tout être lue depuis la page. Un
				outil qui pilote le navigateur peut la récupérer hors de la page, où CORS ne s’applique pas,
				et la passer dans la même option. Les bindings le font.
			</p>
			<p>
				<code>preloadStyleSheets()</code> abandonne chaque feuille après <code>timeoutMs</code> (par
				défaut <code>5000</code>), ou à <code>deadline</code> (une heure <code>Date.now()</code>)
				s’il est donné. Il nomme les feuilles ainsi abandonnées dans le <code>notRead</code> de la
				liste.
			</p>

			<h2 id="a-time-limit-on-a-scan">Une limite de temps pour une analyse</h2>
			<p>
				Une analyse s’exécute d’un seul tenant dans la page, et rien dans la page ne peut
				l’arrêter une fois lancée. Un getter de la page ou une règle qui ne rend jamais la main
				bloque cet onglet définitivement.
			</p>
			<p>
				Limitez la durée depuis l’endroit où vous lancez l’analyse, et abandonnez l’onglet quand
				la limite est dépassée. Votre limite de temps arrête l’attente, pas le script qui s’exécute
				dans la page. 60 secondes, c’est bien plus que ce que prend une page normale : seules les
				pages défaillantes sont donc concernées :
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"// Playwright or Puppeteer: page.evaluate has no time limit of its own.",
					"async function scanWithin(page, ms, scan) {",
					"  let timer;",
					"  const late = new Promise((_, reject) => {",
					"    timer = setTimeout(() => reject(new Error(`the scan took longer than ${ms} ms`)), ms);",
					"  });",
					"  try {",
					"    return await Promise.race([scan(), late]);",
					"  } catch (err) {",
					"    // The tab may still be busy with the scan: close it, and use a new one.",
					"    await page.close().catch(() => {});",
					"    throw err;",
					"  } finally {",
					"    clearTimeout(timer);",
					"  }",
					"}",
					"",
					"const fs = require('node:fs');",
					"await page.evaluate(fs.readFileSync(require.resolve('@surea11y/core/browser'), 'utf8'));",
					"const result = await scanWithin(page, 60_000, () =>",
					"  page.evaluate(() => window.a11ycore.runa11yCoreInPage(location.href, null, {}, null))",
					");",
				]}
			/>
			<p>
				Dans jsdom, l’analyse s’exécute sur le thread même de Node : un minuteur ne peut donc pas
				s’y déclencher avant qu’elle se termine. Exécutez l’analyse dans un worker thread ou un
				processus enfant, et arrêtez-le quand la limite est dépassée. La limite de temps propre au
				job de CI reste le dernier recours dans les deux cas.
			</p>

			<h3>Un budget de temps dans l’analyse</h3>
			<p>
				Avec <code>engineOptions.timeBudgetMs</code> (core 1.18.0 ou ultérieur), l’analyse
				elle-même s’arrête à temps sur une page lourde. Une fois qu’elle a passé ce nombre de
				millisecondes, elle ne lance plus de règle. Le résultat liste celles qu’elle n’a pas
				lancées dans <code>notRun</code> et se déclare incomplet (<code>engine.incomplete</code>) :
				une analyse écourtée ne se lit donc jamais comme une réussite.
			</p>
			<p>
				Une règle déjà lancée se termine quand même. Le budget ne remplace donc pas la limite
				ci-dessus pour une page qui se bloque.
			</p>
			<ul>
				<li>
					Dans <code>runa11yCoreInPageAsync</code>, il couvre aussi la récupération des feuilles de
					style, qui peut en prendre au plus la moitié.
				</li>
				<li>Sur plusieurs frames, c’est celui de toute l’analyse : chaque frame reçoit ce qu’il en reste.</li>
			</ul>
			<p>
				Voir{" "}
				<a href="/configuration/engine-options/#a-time-budget-timebudgetms">Un budget de temps</a>{" "}
				dans Options du moteur.
			</p>

			<h2 id="internals-hook">Composants web aux internals privés</h2>
			<p>
				Un élément personnalisé peut se nommer, fixer ses états et se donner un rôle par ses{" "}
				<code>ElementInternals</code>. Beaucoup gardent leurs internals dans un champ privé, où
				aucun script ne peut les relire. L’analyse pose alors la question pour un tel élément (
				<code>cantTell</code>) au lieu de le juger, et ne voit pas du tout un rôle donné ainsi.
			</p>
			<p>
				<code>internalsHookScript()</code>, de <code>@surea11y/core</code> (pas du bundle), renvoie
				un script qui enregistre les internals de chaque élément à mesure que la page les attache,
				pour que l’analyse puisse les lire. Il est facultatif : core ne l’installe jamais.
			</p>
			<p>Installez-le avant les scripts de la page, dans chaque frame que vous analysez :</p>
			<ul>
				<li>avec l’API de scripts d’initialisation de votre driver ;</li>
				<li>
					sur une page que vous construisez vous-même, comme premier <code>&lt;script&gt;</code> du{" "}
					<code>&lt;head&gt;</code> ;
				</li>
				<li>
					dans un fichier de setup jsdom, avec <code>{"{ early: true }"}</code>. Ce fichier
					s’exécute une fois le document analysé, mais avant la définition de tout composant.
				</li>
			</ul>
			<CodeBlock
				lang="js"
				lines={[
					"const { internalsHookScript } = require('@surea11y/core');",
					"",
					"// Playwright",
					"await page.addInitScript({ content: internalsHookScript() });",
					"",
					"// Puppeteer",
					"await page.evaluateOnNewDocument(internalsHookScript());",
					"",
					"// jest.setup.js or vitest.setup.js, before any component is imported",
					"window.eval(internalsHookScript({ early: true }));",
				]}
			/>
			<p>
				Le résultat indique s’il était là, dans <code>engine.environment.internalsHook</code> :
			</p>
			<dl>
				<dt><code>'early'</code></dt>
				<dd>Il a été installé avant les scripts de la page.</dd>
				<dt><code>'late'</code></dt>
				<dd>Il a été installé après, et ne voit que ce que la page attache ensuite.</dd>
			</dl>
			<p>
				Tout script de la page peut lire ce que le hook enregistre : hook installé, les internals
				privés d’un composant ne sont donc pas privés. Installez-le pour des exécutions de test et
				d’audit, pas dans des pages servies aux utilisateurs.
			</p>
			<p>
				Les autres façons de l’installer, et ce qu’une page peut remarquer, sont dans{" "}
				<a href={`${core}/docs/INTEGRATION.md#reading-private-elementinternals-the-internals-hook`}>
					la section sur le hook d’internals d’<code>INTEGRATION.md</code>
				</a>
				.
			</p>

			<h2 id="listener-and-live-region-hooks">Gestionnaires de clic et régions live</h2>
			<p>
				Deux autres hooks facultatifs (core 1.14 ou ultérieur) s’installent comme le hook
				d’internals, avant les scripts de la page elle-même :
			</p>
			<dl>
				<dt><code>listenerHookScript()</code></dt>
				<dd>
					Enregistre les écouteurs de clic, de clavier, de focus, de souris et de collage qu’une
					page ajoute depuis un script, pour que les règles de clavier les jugent. Un{" "}
					<code>&lt;div role="button"&gt;</code> doté d’un écouteur de clic, sans écouteur de
					clavier là où va un événement clavier venant de lui, échoue (
					<code>CLICK_HANDLER_NO_KEY_LISTENER</code>).
				</dd>
				<dt><code>liveRegionHookScript()</code></dt>
				<dd>
					Enregistre ce que reçoivent les régions live. <code>live-region-announcements</code> pose
					alors une question sur une région ajoutée avec son texte déjà dedans, ou affichée et
					remplie d’un coup. Les lecteurs d’écran ne les annoncent souvent pas.
				</dd>
			</dl>
			<p>
				<code>getAnnouncements()</code> renvoie ce que la page a mis à disposition pour être
				annoncé :
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"const { listenerHookScript, liveRegionHookScript, getAnnouncements } = require('@surea11y/core');",
					"",
					"// Playwright: before the page's own scripts",
					"await page.addInitScript({ content: listenerHookScript() });",
					"await page.addInitScript({ content: liveRegionHookScript() });",
					"await page.goto('https://example.com/settings');",
					"",
					"await page.click('text=Save');",
					"const said = await page.evaluate(getAnnouncements, { selectors: true });",
					"// [{ text: 'Saved', politeness: 'polite', time: 1234.5, order: 7, behindModal: false, selector: '#status' }]",
				]}
			/>
			<p>
				<code>engine.environment.listenerHook</code> et <code>.liveRegionHook</code> indiquent si
				une analyse les a vus. Seul un hook d’écouteurs installé avant les scripts de la page (
				<code>'early'</code>) prouve qu’un écouteur manque. Installé plus tard, les règles ne font
				que poser une question.
			</p>
			<p>
				Dans le bundle, <code>a11ycore.getAnnouncements()</code> les lit dans la page. Comme le hook
				d’internals, tous deux gardent ce qu’ils enregistrent là où n’importe quel script de la
				page peut le lire : installez-les pour les exécutions de test et d’audit.
			</p>
			<p>
				Un écouteur ajouté avec l’<code>addEventListener</code> d’un autre frame, appelé sur un
				élément de cette page, est vu quand le hook s’exécute dans les deux frames (core 1.18.0 et
				ultérieur). Sans le hook dans ce frame, il ne l’est pas, puisque chaque frame a sa propre
				copie de la méthode.
			</p>

			<h3>Sous jsdom</h3>
			<p>
				Dans un fichier de configuration jsdom, passez <code>{"{ early: true }"}</code>. Pour le
				hook d’écouteurs, exécutez d’abord un sélecteur (<code>document.querySelector('*')</code>),
				car jsdom ajoute ses propres écouteurs de clavier la première fois qu’un sélecteur
				s’exécute.
			</p>
			<p>
				Un test jsdom peut remplacer <code>showModal()</code> en définissant <code>open</code> et{" "}
				<code>aria-modal="true"</code> sur une boîte de dialogue. Il installe alors le hook de
				régions live avec <code>{"{ early: true, assumeModal: true }"}</code> et analyse avec{" "}
				<code>engineOptions.assumeModal: true</code> (core 1.16.0 et ultérieur).
			</p>

			<h3>Avec le setContent() de Playwright</h3>
			<p>
				Le <code>setContent()</code> de Playwright n’est pas une navigation. Il écrit le balisage
				dans le document courant de la page, qui est déjà chargé, si bien qu’un script
				d’initialisation ne s’exécute pas pendant le chargement de ce document :
			</p>
			<ul>
				<li>
					Un script ajouté au contexte avant l’ouverture de la page s’exécute dans le premier
					document de la page, vide. Le hook est là quand <code>setContent()</code> écrit la page,
					mais il est enregistré comme <code>'late'</code>.{" "}
					<code>click-handler-keyboard-operable</code> pose alors une question là où un hook
					précoce aurait fait échouer l’élément.
				</li>
				<li>
					Un script ajouté à une page déjà ouverte attend son document suivant.{" "}
					<code>setContent()</code> n’en crée pas : l’analyse s’exécute donc sans hook.
				</li>
			</ul>
			<p>
				Pour une capture précoce, chargez la page par une vraie navigation : <code>page.goto()</code>{" "}
				vers un serveur ou une URL <code>file://</code>, ou <code>page.route()</code> pour répondre
				à une URL avec le balisage. Il en va de même pour le hook d’internals :
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"await context.addInitScript({ content: listenerHookScript() });",
					"const page = await context.newPage();",
					"await page.route('https://test.local/', (route) =>",
					"  route.fulfill({ body: html, contentType: 'text/html' })",
					");",
					"await page.goto('https://test.local/'); // listenerHook: 'early'",
				]}
			/>
			<p>
				Les sections du{" "}
				<a href={`${core}/docs/INTEGRATION.md#seeing-listeners-added-from-script-the-listener-hook`}>
					hook d’écouteurs
				</a>{" "}
				et du{" "}
				<a href={`${core}/docs/INTEGRATION.md#seeing-what-live-regions-are-given-the-live-region-hook`}>
					hook de régions live
				</a>{" "}
				d’<code>INTEGRATION.md</code>, le guide d’intégration sur GitHub, donnent le reste.
			</p>

			<h2 id="questions-and-steps">Tendances et étapes des questions</h2>
			<p>
				Une occurrence <code>cantTell</code> peut porter un <code>lean</code> (core 1.14 ou
				ultérieur) : le sens dans lequel vont les éléments de la page (<code>toward: 'fail'</code>{" "}
				ou <code>'pass'</code>), pourquoi, et ce qui pourrait le contredire. Le résultat reste{" "}
				<code>cantTell</code>.
			</p>
			<p>
				Chaque question d’une règle de core porte aussi <code>howToCheck</code>, les étapes qu’une
				personne suit pour y répondre, dans la langue de l’analyse. Elles sont ajoutées dans Node,
				pas par le moteur dans la page :
			</p>
			<ul>
				<li><code>runDomRulesInPage</code> les ajoute ;</li>
				<li>
					pour un résultat qui revient d’une page, <code>addHowToCheck(result)</code> en renvoie une
					copie qui les contient.
				</li>
			</ul>
			<p>
				<code>leaningFailures(result)</code> liste les constats qui penchent vers l’échec, pour un
				seuil à vous :
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"const { runa11yCoreInPage, addHowToCheck, leaningFailures } = require('@surea11y/core');",
					"",
					"const raw = await page.evaluate(runa11yCoreInPage, page.url(), null, {}, null);",
					"const result = addHowToCheck(raw); // a copy, with each question's steps",
					"const likelyFailures = leaningFailures(result);",
				]}
			/>
			<p>
				Qu’un constat penche, et ses textes, peuvent changer dans une version mineure de core ; la
				forme de <code>lean</code> est stable. Voir{" "}
				<a href="/results-reports/output-schema/#leans">Tendances</a> dans Schéma de sortie pour ces
				deux champs.
			</p>

			<h2 id="procedures-in-a-browser">Les procédures dans un navigateur</h2>
			<p>
				Les <a href="/conformance/procedures/">procédures de test</a>, la façon dont une personne
				évalue chaque critère à la main, sont aussi disponibles pour du code qui s’exécute dans un
				navigateur, depuis <code>@surea11y/core/procedures</code> (core 1.15 ou ultérieur).
			</p>
			<p>
				Ce point d’entrée n’a besoin d’aucun système de fichiers et n’atteint aucune des règles.
				Une extension de navigateur ou une page à vous peut afficher les procédures, ou ouvrir une
				liste de travail, avec les dictionnaires qu’elle importe :
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"import { procedureChecklistFrom, renderProceduresFrom } from '@surea11y/core/procedures';",
					"import en from '@surea11y/core/procedures/en';",
					"import fr from '@surea11y/core/procedures/fr';",
					"",
					"const dictionaries = { en, fr };",
					"const checklist = procedureChecklistFrom(dictionaries, { levels: ['A', 'AA'], locale: 'fr' });",
					"const html = renderProceduresFrom(dictionaries, checklist);",
					"window.open(URL.createObjectURL(new Blob([html], { type: 'text/html' })));",
				]}
			/>

			<h2 id="sending-the-engine-once">Envoyer le moteur une fois par document</h2>
			<p>
				Un pilote de votre cru qui envoie <code>runa11yCoreInPage</code> à chaque analyse envoie
				5,7 millions de caractères à chaque fois. À partir de core 1.19,{" "}
				<code>@surea11y/core/in-page-engine</code> est le même moteur construit pour l’envoi :
				minifié, en ASCII uniquement, 2,1 millions de caractères, avec les mêmes résultats.
			</p>
			<ul>
				<li>
					<code>inPageEngine.source()</code> s’évalue en <code>runa11yCoreInPage</code>. Gardez-le
					dans la page et analysez avec les seuls arguments.
				</li>
				<li>
					<code>inPageEngine.id</code> nomme le build. Une page qui en détient un autre, ou un
					nouveau document après une navigation, a de nouveau besoin du moteur.
				</li>
				<li>
					<code>inPageEngine.localeSource(locale)</code> est le dictionnaire d’une langue, passé en
					cinquième argument.
				</li>
			</ul>
			<p>
				Voir « Sending the engine once per document » dans{" "}
				<a href={`${core}/docs/INTEGRATION.md#sending-the-engine-once-per-document`}>
					<code>INTEGRATION.md</code>
				</a>
				, le guide d’intégration sur GitHub, pour un exemple complet. Les bindings le font pour vous
				à partir de la 1.8.0.
			</p>

			<h2 id="only-the-fails">Uniquement les échecs</h2>
			<p>
				Un seuil qui ne lit que les résultats <code>fail</code> peut laisser de côté les règles
				documentées sans résultat d’échec : les règles manuelles, et des règles automatiques comme{" "}
				<code>contrast-computable</code>. <code>@surea11y/core/rule-outcomes</code> (core 1.19 ou
				ultérieur) les liste. Donnez-lui les options du moteur de l’analyse :
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"const { rulesWithoutFailOutcome } = require('@surea11y/core/rule-outcomes');",
					"",
					"const engineOptions = { profile: 'wcag22-aa' };",
					"engineOptions.rules = { exclude: rulesWithoutFailOutcome(engineOptions) };",
					"const result = runa11yCoreOnHtml(html, { engineOptions });",
				]}
			/>
			<p>
				Les échecs sont les mêmes que ceux d’une analyse complète. Sur cinq pages d’actualités et de
				commerce, l’analyse a pris 14 à 29 % de temps en moins.
			</p>
			<dl>
				<dt>Ce qui change</dt>
				<dd>
					Les critères que ces règles vérifient apparaissent comme non évalués, et leurs constats{" "}
					<code>cantTell</code> disparaissent, tendances comprises. Ne l’utilisez pas pour un
					rapport, une baseline avec <code>leanFail</code>, ni un seuil sur les constats qui penchent
					vers l’échec.
				</dd>
				<dt>Packs et règles personnalisées</dt>
				<dd>
					La liste laisse de côté les règles que les packs de l’analyse remplacent, celles que ses
					règles personnalisées remplacent, et celles que la norme d’un pack peut transformer en
					échec, si bien qu’elles s’exécutent toujours. Sans les options du moteur, elle n’est juste
					que pour une analyse sans packs ni règles personnalisées.
				</dd>
				<dt>Avec <code>runOnly</code></dt>
				<dd>
					Un filtre <code>runOnly</code> fait ignorer <code>engineOptions.rules</code> à l’analyse.
					Passez alors la liste dans <code>runOnly.excludeRuleIds</code>.
				</dd>
				<dt><code>documentedOutcomes(ruleId)</code></dt>
				<dd>
					Donne les résultats documentés de chaque règle. Le module n’a besoin que de ses propres
					données, il s’intègre donc dans un bundle pour navigateur.
				</dd>
			</dl>
			<p>Les bindings le font pour vous avec <code>.failGate()</code>.</p>

			<h2 id="what-a-scan-covers">Savoir ce que couvre une analyse</h2>
			<p>
				Un outil qui rapporte par critère WCAG et laisse ses utilisateurs choisir des vérifications
				peut dire à quelle cible l’analyse correspond. <code>engineOptions.wcagLevel</code>, à côté
				de <code>wcagVersion</code>, laisse de côté les critères au-dessus de ce niveau sans changer
				les vérifications exécutées.
			</p>
			<p>
				<code>getRulesForRunOnly(runOnly, engineOptions)</code> liste les critères que rapporte une
				analyse avec cette sélection, avant de la lancer, avec la logique même de l’analyse :
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"const { getRulesForRunOnly, runDomRulesInPage } = require('@surea11y/core');",
					"",
					"const engineOptions = { wcagVersion: '2.2', wcagLevel: 'AA' };",
					"const runOnly = { includeRuleIds: ['contrast-computable'] };",
					"",
					"getRulesForRunOnly(runOnly, engineOptions).map((r) => r.id); // before the scan",
					"const result = runDomRulesInPage(url, null, engineOptions, runOnly);",
				]}
			/>
			<p>
				Un critère dont seules certaines vérifications ont été exécutées revient en{" "}
				<code>cantTell</code>, chaque vérification non exécutée étant marquée{" "}
				<code>notSelected: true</code>. Affichez-le comme vérifié en partie, jamais comme réussi.
			</p>
			<p>
				Aucun critère n’est rapporté comme réussi (core 1.14 ou ultérieur). Un critère ne réussit
				que si ses règles vérifient tout ce qu’il demande, et aucun n’est encore recensé comme
				entièrement vérifié.
			</p>
			<p>
				Construire votre propre outil sur core, comme une CLI, une intégration CI, un tableau de
				bord ou un générateur de rapports de conformité, est traité dans{" "}
				<a href={`${core}/docs/BUILDING_ON_CORE.md`}><code>BUILDING_ON_CORE.md</code></a>, sur
				GitHub :
			</p>
			<ul>
				<li>ce sur quoi vous pouvez compter ;</li>
				<li>lancer des analyses ;</li>
				<li>choisir des vérifications ;</li>
				<li>présenter les résultats honnêtement ;</li>
				<li>comparer des exécutions.</li>
			</ul>
		</>
	);
}
