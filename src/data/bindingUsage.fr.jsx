import React from "react";

/** Opens each binding's internals-hook section; the snippet and its binding-specific note follow. */
const webComponents = (
	<>
		<h2>Composants web</h2>
		<p>
			Certains composants gardent leurs <code>ElementInternals</code> dans un champ privé et s’en
			servent pour se donner un nom, leurs états ou un rôle. Aucun script de la page ne peut relire
			cela. Par défaut, l’analyse pose donc une question sur ce composant (<code>cantTell</code>) au
			lieu de le juger, et un rôle donné uniquement ainsi n’est pas vérifié du tout.
		</p>
		<p>
			Si vous construisez ou testez une bibliothèque de composants, installez le hook d’internals
			facultatif du binding avant que les scripts de la page elle-même ne s’exécutent. Ces
			composants sont alors jugés comme n’importe quel autre contrôle :
		</p>
	</>
);

const hookCaveat = (repo) => (
	<p>
		Le hook est destiné aux exécutions de test et d’audit : il garde ce qu’il enregistre là où
		n’importe quel script de la page peut le lire, c’est pourquoi il est facultatif. Sans lui,
		l’analyse le signale une fois lorsqu’elle a posé une question sur de tels composants. Voir la{" "}
		<a href={`https://github.com/SureA11y/${repo}#web-components-the-internals-hook`}>section du README sur le hook d’internals</a>{" "}
		pour les détails.
	</p>
);

/** Opens each binding's listener- and live-region-hook section; the snippet and its note follow. */
const moreHooks = (
	<>
		<h2>Gestionnaires de clic et régions live</h2>
		<p>
			Deux autres hooks facultatifs permettent à l’analyse de voir ce que les scripts de la page ne
			peuvent pas lister ensuite :
		</p>
		<dl>
			<dt>Le hook d’écouteurs</dt>
			<dd>
				La plupart des pages ajoutent leurs gestionnaires de clic depuis un script. Sans le hook,
				l’analyse ne voit pas qu’un <code>&lt;div role="button"&gt;</code> doté d’un écouteur de
				clic ne fait rien au clavier. Avec lui, ce bouton échoue
				(<code>CLICK_HANDLER_NO_KEY_LISTENER</code>).
			</dd>
			<dt>Le hook de régions live</dt>
			<dd>
				Il enregistre ce que reçoivent les régions live de la page. L’analyse pose alors une
				question sur un message d’état ajouté avec son texte déjà dedans, que les lecteurs d’écran
				n’annoncent souvent pas. Et <code>announcements()</code> renvoie ce que la page a mis à
				disposition pour être annoncé, afin qu’un test vérifie qu’une action a bien informé
				l’utilisateur.
			</dd>
		</dl>
		<p>
			Installez-les avant que les scripts de la page elle-même ne s’exécutent, comme le hook
			d’internals :
		</p>
	</>
);

const moreHooksCaveat = (repo) => (
	<>
		<p>
			Comme le hook d’internals, tous deux sont destinés aux exécutions de test et d’audit :
			n’importe quel script de la page peut lire ce qu’ils enregistrent.{" "}
			<code>announcements()</code> est ce que la page a mis à disposition pour être annoncé, pas ce
			qu’un lecteur d’écran a dit.
		</p>
		<p>
			Les hooks prennent effet à partir de la navigation suivante. Un hook installé après le chargement de la page n’enregistre donc rien avant un rechargement. <code>announcements()</code> renvoie alors <code>null</code> : le hook de régions live ne s’est pas exécuté dans ce document. Une liste vide signifie qu’il s’est exécuté sans que rien ne soit annoncé.
		</p>
		<p>
			Sans l’un ou l’autre hook, <code>getScanNotes()</code> signale quand des constats que ce hook
			aurait tranchés ont été jugés sans lui. Voir les sections du README sur le{" "}
			<a href={`https://github.com/SureA11y/${repo}#click-handlers-added-from-script-the-listener-hook`}>hook d’écouteurs</a>{" "}
			et le{" "}
			<a href={`https://github.com/SureA11y/${repo}#live-regions-the-live-region-hook-and-announcements`}>hook de régions live</a>{" "}
			pour les détails.
		</p>
	</>
);

/**
 * Several profiles and frames (binding 1.6.0), a time budget and a cap (binding 1.7.0), conditions, the severity gate and leaning
 * questions (binding 1.5.0), then a pointer to the
 * builder methods this page leaves to the binding's README. Ends with the
 * "Next steps" heading that the example link and next-steps line sit under.
 */
const alsoAvailable = (repo, { logger = true, conditions = null, cypress = false } = {}) => (
	<>
		<h2>Plus d’options</h2>

		<h3>Plusieurs profils à la fois</h3>
		<p>
			Avec core 1.15 et le binding 1.6.0 ou ultérieur, <code>.options({"{ profile }"})</code> accepte
			aussi une liste : le profil d’un pack à côté de celui des WCAG ou de celui d’un autre pack.{" "}
			{cypress ? (
				<code>{".withPacks('@surea11y/pack-wai-aria').options({ profile: ['wcag22-aa', 'wai-aria-1.2'] })"}</code>
			) : (
				<code>{".withPacks(waiAria).options({ profile: ['wcag22-aa', 'wai-aria-1.2'] })"}</code>
			)}{" "}
			juge la page selon les WCAG et selon WAI-ARIA en une seule analyse.
		</p>
		<ul>
			<li>
				Une règle que les deux profils exécutent est une seule vérification. Son résultat est le
				pire, et ses <code>verdicts</code> disent ce que chaque profil en conclut. Voir{" "}
				<a href="/configuration/engine-options/#several-profiles">Plusieurs profils à la fois</a>{" "}
				dans Options du moteur.
			</li>
			<li>
				Un profil qui ne s’est pas exécuté figure dans <code>results.engine.profilesNotRun</code>,
				et <code>getScanGaps()</code> le signale comme <code>'profile-not-run'</code>.
			</li>
		</ul>

		<h3>Les frames, lues comme le navigateur les lit</h3>
		<ul>
			<li>
				Un document affiché dans une frame n’est pas une page à part entière : ses règles de titre,
				de langue, de viewport et de landmarks sont donc <code>notApplicable</code>.
			</li>
			<li>
				Une frame sous <code>aria-hidden</code> ou <code>inert</code> est lue comme telle. Une frame
				derrière une boîte de dialogue modale ouverte est laissée de côté. Une frame dans un shadow
				root est lue à travers son hôte.
			</li>
			{cypress ? (
				<li>
					Cypress affiche l’application testée dans une frame de son exécuteur :{" "}
					<code>.analyze()</code> passe donc <code>engineOptions.topLevelDocument: true</code> pour
					elle. L’application est toujours jugée comme la page ; les frames qu’elle contient sont
					lues comme des frames.
				</li>
			) : null}
		</ul>
		<p>
			Là où seul WAI-ARIA ou le modèle de contenu HTML est enfreint, les règles de structure ARIA et
			HTML posent la question au lieu d’échouer. Les constats gardent leurs codes de raison, si bien
			que les baselines correspondent toujours. Voir{" "}
			<a href="/help/faq/#results-changed-1-15">« Mes résultats ont changé après la mise à jour vers core 1.15 »</a>{" "}
			dans la FAQ. Avec <code>.screenshots()</code>, un constat{" "}
			<code>text-spacing-content-loss</code> est aussi illustré avec l’espacement appliqué.
		</p>

		<h3>Un budget de temps et un plafond</h3>
		<p>
			Avec core 1.18 et le binding 1.7.0 ou ultérieur,{" "}
			<code>{".options({ timeBudgetMs: 20000 })"}</code> fait que l’analyse cesse de lancer des
			règles une fois ce temps dépensé. Le budget comprend les feuilles de style{" "}
			{cypress ? "récupérées dans la page avant elle" : "que le binding récupère"}, qui en prennent
			la moitié au plus.
		</p>
		<p>
			Une analyse interrompue n’est jamais une analyse sans constat. <code>getScanGaps()</code> la
			signale comme <code>'scan-incomplete'</code>, avec les règles qui ne se sont pas exécutées et
			les feuilles de style non lues. <code>.analyze()</code> émet un avertissement et{" "}
			<code>formatFailures()</code> la liste.
		</p>
		<p>
			<code>{".options({ output: { maxOccurrencesPerRule: 50 } })"}</code> garde au plus ce nombre
			d’occurrences par règle, les échecs d’abord, sans changer les résultats ni les seuils. Voir{" "}
			<a href="/configuration/engine-options/#a-time-budget-timebudgetms">Un budget de temps</a> dans
			Options du moteur.
		</p>

		<h3>Un seuil qui n’échoue que sur les échecs</h3>
		<p>
			Avec core 1.19 et le binding 1.8.0 ou ultérieur, <code>.failGate()</code> laisse de côté les
			règles intégrées que core documente comme n’échouant jamais. Les échecs sont les mêmes, et
			l’analyse prend moins de temps. Les règles nommées avec <code>.withRules()</code> s’exécutent
			toujours, et les règles qu’un pack ou une règle personnalisée modifie sont conservées.
		</p>
		{cypress ? (
			<p>
				Le plugin établit la liste dans Node, donc enregistrez <code>@surea11y/cypress/plugin</code>{" "}
				dans <code>setupNodeEvents</code>. Sans lui, l’analyse exécute toutes les règles.
			</p>
		) : null}
		<p>
			Ne l’utilisez que pour un tel seuil. Les critères que ces règles vérifient apparaissent comme
			non évalués, et leurs constats <code>cantTell</code> disparaissent. Voir{" "}
			<a href="/getting-started/standalone/#only-the-fails">Uniquement les échecs</a> dans Autonome.
		</p>
		{cypress ? null : (
			<>
				<h3>Ce qu’une analyse laisse dans la page</h3>
				<p>
					À partir du binding 1.8.0, le moteur de core est envoyé à une page une fois par document,
					et une analyse ultérieure du même document n’envoie que ses arguments. Une navigation
					ouvre un nouveau document, qui reçoit à nouveau le moteur.
				</p>
				<p>
					Le moteur et les feuilles de style récupérées par le binding restent dans deux globales
					non énumérables, <code>__surea11yEngine</code> et <code>__surea11yStyleSheets</code>. Le
					code de la page ne les voit pas dans <code>Object.keys(window)</code>, mais un test qui
					vérifie les globales d’une page par leur nom les verra.
				</p>
			</>
		)}

		<h3>Mode sombre, largeurs de téléphone et seuil de gravité</h3>
		<p>
			<code>{".conditions([{ colorScheme: 'dark' }, { width: 320 }])"}</code> analyse la page telle
			qu’elle est, puis à nouveau sous chaque condition, et renvoie un seul résultat. Le résultat
			d’une règle est le pire de toutes les analyses, et chaque constat indique les conditions sous
			lesquelles il a été vu.
		</p>
		<p>
			Chaque condition est une analyse complète, et <code>.frames(true)</code> ne peut pas encore
			s’y combiner.{" "}
			{conditions}
		</p>
		<p>
			<code>{"getGatingFailures(results, { failOnSeverity: 'serious' })"}</code> renvoie les règles
			en échec à cette gravité ou au-dessus. Un test peut bloquer d’abord sur les problèmes graves et
			critiques, pendant que les autres restent signalés. <code>formatFailures()</code> accepte la
			même option.
		</p>
		<p>
			Avec core 1.20 et les bindings 2.1.0 ou ultérieur, <code>formatFailures()</code> lit chaque
			constat selon sa propre gravité. Un constat <code>moderate</code> d’une règle{" "}
			<code>serious</code> est marqué comme sous un seuil <code>serious</code>, avec une ligne qui
			dit pourquoi (<code>Severity moderate: …</code>). Le seuil lui-même reste celui de la règle.
		</p>

		<h3>Des questions qui penchent, avec des étapes</h3>
		<p>
			Un constat <code>cantTell</code> peut pencher vers <code>fail</code> ou <code>pass</code>, en
			disant pourquoi. Il porte aussi <code>howToCheck</code>, les étapes qu’une personne suit pour
			y répondre.
		</p>
		<ul>
			<li>
				<code>formatFailures()</code> liste les questions probablement en échec juste après les
				échecs, et affiche les étapes avec <code>{"{ howToCheck: true }"}</code>.
			</li>
			<li>
				Pour qu’un test échoue aussi sur les échecs probables, ajoutez{" "}
				<code>leaningFailures(results)</code> de core au seuil.
			</li>
			{cypress ? (
				<li>
					Dans Cypress, les étapes viennent du plugin : <code>setupNodeEvents</code> doit renvoyer
					ce que renvoie <code>surea11y(on, config)</code>. Sans cela, le résultat n’a pas
					d’étapes, et rien n’échoue.
				</li>
			) : null}
		</ul>

		<h3>Autres méthodes du builder</h3>
		<dl>
			<dt><code>.wcagLevel()</code></dt>
			<dd>Limite les critères rapportés à un niveau WCAG sans changer les règles exécutées.</dd>
			<dt><code>.includeMode('or')</code></dt>
			<dd>Exécute les règles d’une étiquette plus les règles que vous nommez.</dd>
			<dt><code>.plannedChecks()</code> et <code>.plannedCriteria()</code></dt>
			<dd>
				Listent ce qu’une analyse vérifiera avant qu’elle ne s’exécute, pour qu’une sélection qui
				n’exécute rien ne passe pas pour une analyse sans constat.
			</dd>
			{logger ? (
				<>
					<dt><code>.logger()</code></dt>
					<dd>Envoie les avertissements de lacunes d’analyse à votre propre journal.</dd>
				</>
			) : null}
			<dt><code>.fetchStyleSheets(false)</code></dt>
			<dd>
				Empêche <code>.analyze()</code> de récupérer les feuilles de style d’autres origines que la
				page ne peut pas lire elle-même, pour les règles qui lisent le CSS.
			</dd>
			<dt><code>getScanNotes(results)</code></dt>
			<dd>Indique comment la page a été analysée.</dd>
		</dl>
		<p>
			Voir le <a href={`https://github.com/SureA11y/${repo}#readme`}>README du binding</a> pour
			chacune.
		</p>

		<h2>Étapes suivantes</h2>
	</>
);

export const bindingUsage = {
	cypress: {
		intro: (
			<>
				<p>
					<a href="https://www.cypress.io/">Cypress</a> est un framework JavaScript de tests de bout
					en bout qui exécute vos tests dans le navigateur lui-même, à côté de l’application testée.
					surea11y s’y intègre via le binding{" "}
					<a href="https://github.com/SureA11y/cypress"><code>@surea11y/cypress</code></a>.
				</p>
				<h2>Installation</h2>
			</>
		),
		install: ["npm install @surea11y/core @surea11y/cypress cypress"],
		installNote: (
			<>
				<p>
					<code>cypress</code> est déclaré dans <code>peerDependencies</code>. Il vous faut votre
					propre installation de Cypress pour que les types et le runtime soient résolus, comme pour
					n’importe quelle spec Cypress.
				</p>
				<h2>Utilisation</h2>
			</>
		),
		usage: [
			"// cypress/e2e/my-page.cy.js",
			"const { A11yCoreBuilder } = require('@surea11y/cypress');",
			"",
			"it('has no accessibility violations', () => {",
			"  cy.visit('https://example.com/');",
			"",
			"  new A11yCoreBuilder()",
			"    .include('#main')            // optional -- call multiple times for multi-region scans",
			"    .exclude('.cookie-banner')    // optional",
			"    .withWcag('2.2', 'AA')         // the rules for WCAG 2.2's A and AA criteria",
			"    .disableRules(['meta-refresh-no-exceptions'])",
			"    .analyze()",
			"    .then((results) => {",
			"      const fails = results.checksResults.filter((r) => r.outcome === 'fail');",
			"      expect(fails).to.have.length(0);",
			"    });",
			"});",
		],
		note: (
			<p>
				Contrairement aux bindings basés sur un pilote, le builder ne prend pas d’argument{" "}
				<code>{"{ page }"}</code>, <code>{"{ browser }"}</code> ou <code>{"{ driver }"}</code> :
				Cypress n’a pas de tel handle. <code>cy</code> est disponible dans chaque fichier de spec et{" "}
				<em>est</em> le pilote.{" "}
				<strong><code>analyze()</code> renvoie un chainable Cypress, pas une Promise. Ne faites
				pas de <code>await</code> dessus</strong> ; appelez <code>.then()</code> comme ci-dessus.
			</p>
		),
		packs: (
			<>
				<p>
					Un <a href="/configuration/packs/">pack</a> se prépare dans Node, et un test Cypress
					s’exécute dans le navigateur. Dans Cypress, <code>.withPacks()</code> prend donc le nom de
					module de chaque pack : un nom de paquet, ou un chemin depuis la racine du projet.
				</p>
				<p>
					Le plugin du binding, <code>@surea11y/cypress/plugin</code>, prépare le pack dans Node.
					Enregistrez-le en renvoyant <code>surea11y(on, config)</code> depuis{" "}
					<code>setupNodeEvents</code>. <code>{".options({ profile })"}</code> choisit le profil du
					pack. Un pack qui ne s’exécute pas est signalé comme une lacune d’analyse{" "}
					<code>'pack-skipped'</code>.
				</p>
			</>
		),
		internals: {
			intro: webComponents,
			code: [
				"// cypress/support/e2e.js",
				"import { installInternalsHook } from '@surea11y/cypress';",
				"",
				"installInternalsHook();",
			],
			note: (
				<p>
					Appelé une fois dans le fichier de support, il s’exécute à chaque visite, via l’événement{" "}
					<code>window:before:load</code> de Cypress. Pour une seule visite, passez-le à{" "}
					<code>cy.visit()</code> sous la forme <code>{"{ onBeforeLoad: installInternalsHook }"}</code>.
					Il s’exécute avec l’<code>eval</code> de la fenêtre de l’application, ce qui fonctionne parce
					que Cypress retire par défaut la Content Security Policy de l’application. Les frames à
					l’intérieur de l’application ne le reçoivent pas.
				</p>
			),
			caveat: hookCaveat("cypress"),
		},
		hooks: {
			intro: moreHooks,
			code: [
				"// cypress/support/e2e.js",
				"import { installListenerHook, installLiveRegionHook } from '@surea11y/cypress';",
				"",
				"installListenerHook();",
				"installLiveRegionHook();",
				"",
				"// in a spec",
				"cy.get('#save').click();",
				"A11yCoreBuilder.announcements().then((said) => {",
				"  expect(said.map((a) => a.text)).to.include('Saved');",
				"});",
			],
			note: (
				<p>
					Comme pour le hook d’internals, le fichier de support couvre chaque visite, et seule la
					fenêtre de l’application elle-même les reçoit, pas les frames qu’elle contient.{" "}
					<code>announcements()</code> lit la fenêtre de l’application et renvoie un chainable, comme{" "}
					<code>.analyze()</code>.
				</p>
			),
			caveat: moreHooksCaveat("cypress"),
		},
		more: alsoAvailable("cypress", {
			logger: false,
			cypress: true,
			conditions: (
				<>
					Une largeur passe par <code>cy.viewport()</code>. Un schéma de couleurs exige un
					navigateur de la famille Chromium (Chrome, Edge, Electron) ; dans Firefox,{" "}
					<code>.analyze()</code> échoue avant toute analyse.
				</>
			),
		}),
		exampleHref: "https://github.com/SureA11y/cypress/blob/main/examples/basic-scan.cy.js",
	},

	playwright: {
		intro: (
			<>
				<p>
					<a href="https://playwright.dev/">Playwright</a> est un framework de tests de bout en bout
					multinavigateur de Microsoft, qui pilote de vrais moteurs Chromium, Firefox et WebKit
					depuis Node.js. surea11y s’y intègre via le binding{" "}
					<a href="https://github.com/SureA11y/playwright"><code>@surea11y/playwright</code></a>.
				</p>
				<h2>Installation</h2>
			</>
		),
		install: [
			"npm install @surea11y/core @surea11y/playwright playwright",
			"npx playwright install chromium",
		],
		installNote: (
			<>
				<p>
					La seconde commande est importante : chaque test lance un vrai navigateur, et{" "}
					<code>npm install</code> seul ne le télécharge pas.
				</p>
				<h2>Utilisation</h2>
			</>
		),
		usage: [
			"const { chromium } = require('playwright');",
			"const { A11yCoreBuilder } = require('@surea11y/playwright');",
			"",
			"const browser = await chromium.launch();",
			"const page = await browser.newPage();",
			"await page.goto('https://example.com/');",
			"",
			"const results = await new A11yCoreBuilder({ page })",
			"  .include('#main')            // optional -- call multiple times for multi-region scans",
			"  .exclude('.cookie-banner')    // optional",
			"  .withWcag('2.2', 'AA')         // the rules for WCAG 2.2's A and AA criteria",
			"  .disableRules(['meta-refresh-no-exceptions'])",
			"  .analyze();",
			"",
			"console.log(results.checksResults.filter(r => r.outcome === 'fail'));",
			"await browser.close();",
		],
		note: (
			<p>
				Fonctionne avec les trois moteurs de Playwright, pas seulement Chromium : vérifié par de
				vraies exécutions sous Firefox et WebKit.
			</p>
		),
		internals: {
			intro: webComponents,
			code: [
				"const context = await browser.newContext();",
				"await A11yCoreBuilder.installInternalsHook(context); // before any page navigates",
				"const page = await context.newPage();",
				"await page.goto('https://example.com/');",
			],
			note: (
				<p>
					Appelez-le avant <code>page.goto()</code>, sur la page ou sur son contexte de
					navigateur. Il s’exécute via <code>addInitScript()</code> : un seul appel couvre chaque frame
					et chaque navigation de la page, ou de chaque page qu’ouvre le contexte, dans Chromium, Firefox
					et WebKit. Avec <code>@playwright/test</code>, appelez-le dans un <code>beforeEach</code> sur
					la fixture <code>context</code>.
				</p>
			),
			caveat: hookCaveat("playwright"),
		},
		hooks: {
			intro: moreHooks,
			code: [
				"const context = await browser.newContext();",
				"await A11yCoreBuilder.installListenerHook(context); // before any page navigates",
				"await A11yCoreBuilder.installLiveRegionHook(context);",
				"const page = await context.newPage();",
				"await page.goto('https://example.com/settings');",
				"await page.getByRole('button', { name: 'Save' }).click();",
				"",
				"const said = await A11yCoreBuilder.announcements(page);",
				"// [{ text: 'Saved', politeness: 'polite', ..., selector: '#status' }]",
			],
			note: (
				<>
					<p>
						Tous deux s’installent comme le hook d’internals, sur la page ou sur son contexte de
						navigateur, avant qu’elle ne navigue. Avec <code>@playwright/test</code>, installez-les dans
						un <code>beforeEach</code> sur la fixture <code>context</code>.
					</p>
					<p>
						Pour analyser un navigateur auquel vous vous connectez avec <code>chromium.connectOverCDP()</code>, installez les hooks sur un nouveau contexte et ouvrez-y la page. Un onglet déjà chargé ne les reçoit qu’à sa prochaine navigation.
					</p>
				</>
			),
			caveat: moreHooksCaveat("playwright"),
		},
		more: alsoAvailable("playwright", {
			conditions: (
				<>
					Cela fonctionne dans Chromium, Firefox et WebKit.
				</>
			),
		}),
		exampleHref: "https://github.com/SureA11y/playwright/blob/main/examples/basic-scan.js",
	},

	puppeteer: {
		intro: (
			<>
				<p>
					<a href="https://pptr.dev/">Puppeteer</a> est une bibliothèque Node.js qui pilote Chrome
					ou Chromium, en mode headless ou complet, via le protocole DevTools. Elle sert à
					l’automatisation et au scripting de navigateur, souvent pour les tests, mais ce n’est pas
					un framework de test en soi. surea11y s’y intègre via le binding{" "}
					<a href="https://github.com/SureA11y/puppeteer"><code>@surea11y/puppeteer</code></a>.
				</p>
				<h2>Installation</h2>
			</>
		),
		install: ["npm install @surea11y/core @surea11y/puppeteer puppeteer"],
		installNote: (
			<>
				<p>
					Puppeteer télécharge sa propre version de Chrome lors de <code>npm install</code>.
					Contrairement à Playwright, il n’y a pas d’étape distincte d’installation du navigateur.
				</p>
				<h2>Utilisation</h2>
			</>
		),
		usage: [
			"const puppeteer = require('puppeteer');",
			"const { A11yCoreBuilder } = require('@surea11y/puppeteer');",
			"",
			"const browser = await puppeteer.launch();",
			"const page = await browser.newPage();",
			"await page.goto('https://example.com/');",
			"",
			"const results = await new A11yCoreBuilder({ page })",
			"  .include('#main')            // optional -- call multiple times for multi-region scans",
			"  .exclude('.cookie-banner')    // optional",
			"  .withWcag('2.2', 'AA')         // the rules for WCAG 2.2's A and AA criteria",
			"  .disableRules(['meta-refresh-no-exceptions'])",
			"  .analyze();",
			"",
			"console.log(results.checksResults.filter(r => r.outcome === 'fail'));",
			"await browser.close();",
		],
		note: null,
		internals: {
			intro: webComponents,
			code: [
				"const page = await browser.newPage();",
				"await A11yCoreBuilder.installInternalsHook(page); // before goto",
				"await page.goto('https://example.com/');",
			],
			note: (
				<p>
					Appelez-le avant <code>page.goto()</code>. Il s’exécute via{" "}
					<code>page.evaluateOnNewDocument()</code> : un seul appel couvre les frames et les navigations
					de la page pendant toute sa durée de vie, dans Chrome et Firefox. Un nouvel onglet que la page
					ouvre elle-même ne le reçoit pas.
				</p>
			),
			caveat: hookCaveat("puppeteer"),
		},
		hooks: {
			intro: moreHooks,
			code: [
				"const page = await browser.newPage();",
				"await A11yCoreBuilder.installListenerHook(page); // before goto",
				"await A11yCoreBuilder.installLiveRegionHook(page);",
				"await page.goto('https://example.com/settings');",
				"await page.click('#save');",
				"",
				"const said = await A11yCoreBuilder.announcements(page);",
				"// [{ text: 'Saved', politeness: 'polite', ..., selector: '#status' }]",
			],
			note: (
				<>
					<p>
						Tous deux s’installent comme le hook d’internals, via{" "}
						<code>page.evaluateOnNewDocument()</code>, avant <code>page.goto()</code>.
					</p>
					<p>
						Pour analyser un navigateur auquel vous vous connectez avec <code>puppeteer.connect()</code>, ouvrez une nouvelle page, installez-y les hooks et naviguez-y. Un onglet déjà chargé ne les reçoit qu’à sa prochaine navigation.
					</p>
				</>
			),
			caveat: moreHooksCaveat("puppeteer"),
		},
		more: alsoAvailable("puppeteer", {
			conditions: (
				<>
					Dans Firefox, les largeurs fonctionnent, mais un schéma de couleurs exige le protocole
					DevTools, que Puppeteer n’a que dans Chrome. <code>.analyze()</code> y est donc rejeté avant
					toute analyse.
				</>
			),
		}),
		exampleHref: "https://github.com/SureA11y/puppeteer/blob/main/examples/basic-scan.js",
	},

	selenium: {
		intro: (
			<>
				<p>
					<a href="https://www.selenium.dev/"><span lang="en">Selenium WebDriver</span></a> est la norme historique pour
					piloter de vrais navigateurs depuis n’importe quel langage. C’est l’outil d’automatisation
					multinavigateur le plus établi, couramment utilisé pour les tests de bout en bout.
					surea11y s’y intègre via le binding{" "}
					<a href="https://github.com/SureA11y/selenium"><code>@surea11y/selenium</code></a>.
				</p>
				<h2>Installation</h2>
			</>
		),
		install: ["npm install @surea11y/core @surea11y/selenium selenium-webdriver"],
		installNote: (
			<>
				<p>
					<code>selenium-webdriver</code> inclut Selenium Manager. Il télécharge et gère le{" "}
					<code>chromedriver</code> correspondant la première fois que vous créez un pilote : pas de
					serveur Selenium séparé, pas d’installation manuelle du pilote. Chrome lui-même doit déjà
					être présent sur la machine.
				</p>
				<h2>Utilisation</h2>
			</>
		),
		usage: [
			"const { Builder, Browser } = require('selenium-webdriver');",
			"const chrome = require('selenium-webdriver/chrome');",
			"const { A11yCoreBuilder } = require('@surea11y/selenium');",
			"",
			"const options = new chrome.Options().addArguments('--headless=new');",
			"const driver = await new Builder().forBrowser(Browser.CHROME).setChromeOptions(options).build();",
			"await driver.get('https://example.com/');",
			"",
			"const results = await new A11yCoreBuilder({ driver })",
			"  .include('#main')            // optional -- call multiple times for multi-region scans",
			"  .exclude('.cookie-banner')    // optional",
			"  .withWcag('2.2', 'AA')         // the rules for WCAG 2.2's A and AA criteria",
			"  .disableRules(['meta-refresh-no-exceptions'])",
			"  .analyze();",
			"",
			"console.log(results.checksResults.filter(r => r.outcome === 'fail'));",
			"await driver.quit();",
		],
		note: (
			<p>
				Le builder prend <code>{"{ driver }"}</code> (un <code>WebDriver</code> Selenium), là où
				Puppeteer et Playwright prennent <code>{"{ page }"}</code>. C’est la seule différence de
				construction ; tout le reste est identique.
			</p>
		),
		internals: {
			intro: webComponents,
			code: [
				"const options = new chrome.Options().enableBidi(); // the webSocketUrl: true capability",
				"const driver = await new Builder().forBrowser(Browser.CHROME).setChromeOptions(options).build();",
				"",
				"await A11yCoreBuilder.installInternalsHook(driver); // 'bidi' (or 'cdp' without BiDi on Chrome)",
				"await driver.get('https://example.com/');",
			],
			note: (
				<>
					<p>
						Appelez-le avant <code>driver.get()</code>. Le WebDriver classique ne peut pas exécuter
						un script avant ceux de la page, donc le hook utilise :
					</p>
					<ul>
						<li>
							WebDriver BiDi quand la session le prend en charge : Chrome, Edge et Firefox, avec
							BiDi activé à la construction du pilote, comme ci-dessus.
						</li>
						<li>Sinon, le protocole DevTools dans Chrome et Edge.</li>
					</ul>
					<p>
						Il se résout en <code>'bidi'</code> ou <code>'cdp'</code>. Dans une session classique
						sous Safari, ou sous Firefox sans BiDi, l’appel est rejeté.
					</p>
				</>
			),
			caveat: hookCaveat("selenium"),
		},
		hooks: {
			intro: moreHooks,
			code: [
				"await A11yCoreBuilder.installListenerHook(driver); // before driver.get()",
				"await A11yCoreBuilder.installLiveRegionHook(driver);",
				"await driver.get('https://example.com/settings');",
				"await driver.findElement(By.css('#save')).click();",
				"",
				"const said = await A11yCoreBuilder.announcements(driver);",
				"// [{ text: 'Saved', politeness: 'polite', ..., selector: '#status' }]",
			],
			note: (
				<p>
					Tous deux s’installent comme le hook d’internals, avant <code>driver.get()</code> : via
					WebDriver BiDi quand la session l’a, sinon via le protocole DevTools dans Chrome et Edge.
					Chacun se résout en <code>'bidi'</code> ou <code>'cdp'</code>. <code>By</code> vient de{" "}
					<code>selenium-webdriver</code>.
				</p>
			),
			caveat: moreHooksCaveat("selenium"),
		},
		more: alsoAvailable("selenium", {
			conditions: (
				<>
					Dans Chrome et Edge, les deux passent par le protocole DevTools. Dans les autres
					navigateurs, une largeur redimensionne la fenêtre, et un schéma de couleurs fait rejeter{" "}
					<code>.analyze()</code> avant toute analyse.
				</>
			),
		}),
		exampleHref: "https://github.com/SureA11y/selenium/blob/main/examples/basic-scan.js",
	},

	webdriverio: {
		intro: (
			<>
				<p>
					<a href="https://webdriver.io/">WebdriverIO</a> est un framework Node.js d’automatisation
					de tests fondé sur le protocole WebDriver, qui prend en charge les tests de bout en bout
					comme les tests de composants. surea11y s’y intègre via le binding{" "}
					<a href="https://github.com/SureA11y/webdriverio"><code>@surea11y/webdriverio</code></a>.
				</p>
				<h2>Installation</h2>
			</>
		),
		install: ["npm install @surea11y/core @surea11y/webdriverio webdriverio"],
		installNote: (
			<>
				<p>
					WebdriverIO v9 gère lui-même un <code>chromedriver</code> local la première fois qu’il
					lance Chrome. Une installation neuve suffit pour lancer un vrai Chrome headless.
				</p>
				<h2>Utilisation</h2>
			</>
		),
		usage: [
			"const { remote } = require('webdriverio');",
			"const { A11yCoreBuilder } = require('@surea11y/webdriverio');",
			"",
			"const browser = await remote({",
			"  capabilities: {",
			"    browserName: 'chrome',",
			"    'wdio:enforceWebDriverClassic': true,               // recommended -- see below",
			"    'goog:chromeOptions': { args: ['--headless=new'] }",
			"  }",
			"});",
			"await browser.url('https://example.com/');",
			"",
			"const results = await new A11yCoreBuilder({ browser })",
			"  .include('#main')            // optional -- call multiple times for multi-region scans",
			"  .exclude('.cookie-banner')    // optional",
			"  .withWcag('2.2', 'AA')         // the rules for WCAG 2.2's A and AA criteria",
			"  .disableRules(['meta-refresh-no-exceptions'])",
			"  .analyze();",
			"",
			"console.log(results.checksResults.filter(r => r.outcome === 'fail'));",
			"await browser.deleteSession();",
		],
		note: (
			<>
				<h3>Forcez le WebDriver classique, et non BiDi</h3>
				<p>
					WebdriverIO v9 utilise le protocole BiDi par défaut. Une analyse émet de nombreux appels{" "}
					<code>browser.execute()</code> dans une session de longue durée, et sous BiDi cela se
					dégradait fortement lors des tests : la latence par analyse passait d’environ 2 s à
					plusieurs minutes. Forcer le WebDriver classique avec{" "}
					<code>'wdio:enforceWebDriverClassic': true</code>, comme ci-dessus, a donné un temps stable
					d’environ 150 ms par analyse.
				</p>
			</>
		),
		internals: {
			intro: webComponents,
			code: [
				"await A11yCoreBuilder.installInternalsHook(browser); // 'bidi' or 'cdp'",
				"await browser.url('https://example.com/');",
			],
			note: (
				<>
					<p>
						Appelez-le avant <code>browser.url()</code> ; dans le testrunner WDIO, dans un hook{" "}
						<code>before</code>. Il utilise <code>browser.addInitScript()</code> dans une session
						BiDi. Sinon, il utilise le protocole DevTools via chromedriver dans Chrome et Edge, ce qui
						couvre la session classique recommandée ci-dessus.
					</p>
					<p>Dans une session classique sous Firefox ou Safari, l’appel est rejeté.</p>
				</>
			),
			caveat: hookCaveat("webdriverio"),
		},
		hooks: {
			intro: moreHooks,
			code: [
				"await A11yCoreBuilder.installListenerHook(browser); // before browser.url()",
				"await A11yCoreBuilder.installLiveRegionHook(browser);",
				"await browser.url('https://example.com/settings');",
				"await $('#save').click();",
				"",
				"const said = await A11yCoreBuilder.announcements(browser);",
				"// [{ text: 'Saved', politeness: 'polite', ..., selector: '#status' }]",
			],
			note: (
				<p>
					Tous deux s’installent comme le hook d’internals, dans les mêmes sessions, avant{" "}
					<code>browser.url()</code> (dans le testrunner WDIO, dans un hook <code>before</code>). Ils
					se résolvent en <code>'bidi'</code> ou <code>'cdp'</code>.
				</p>
			),
			caveat: moreHooksCaveat("webdriverio"),
		},
		more: alsoAvailable("webdriverio", {
			conditions: (
				<>
					Dans Chrome et Edge, les deux passent par le protocole DevTools, en session classique comme
					BiDi. Dans les autres navigateurs, une largeur redimensionne la fenêtre, et un schéma de
					couleurs fait rejeter <code>.analyze()</code> avant toute analyse.
				</>
			),
		}),
		exampleHref: "https://github.com/SureA11y/webdriverio/blob/main/examples/basic-scan.js",
	},
};
