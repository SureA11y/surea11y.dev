import React from "react";
import { CodeBlock } from "./design-system/core/CodeBlock.jsx";

const core = "https://github.com/SureA11y/core/blob/main";

export function FaqContent() {
	return (
		<>
			<article>
				<h2 id="results-changed-1-19">« Mes résultats ont changé après la mise à jour vers core 1.19 »</h2>
				<p>
					La 1.19.0 ne change aucun résultat. Elle accélère les analyses grâce aux bindings et ajoute
					un moyen de bloquer sur les seuls échecs. La 1.19.1 et la 1.19.2 corrigent la façon dont quelques règles lisent une
					page. Ce que vous pourriez remarquer :
				</p>
				<dl>
					<dt>Plus de clés à <code>undefined</code></dt>
					<dd>
						Les résultats portaient quelques clés sans valeur : <code>summaryKey</code> et{" "}
						<code>i18nKey</code> d’un contrôle sur trois règles, et{" "}
						<code>data.details.backgroundFillType</code> ou <code>data.details.attr</code> sur
						certains constats. Ces clés sont désormais omises, si bien que chaque pilote renvoie le
						même résultat.
					</dd>
					<dd>
						La sortie JSON dans Node ne change pas. Selenium et WebdriverIO renvoyaient ces valeurs
						comme <code>null</code> ; un test <code>=== null</code> sur elles ne correspond donc
						plus. Un test qui fait un snapshot d’un résultat d’analyse voit ces clés disparaître.
					</dd>
					<dt>Des analyses plus rapides avec les bindings 1.8.0</dt>
					<dd>
						Les bindings envoient le moteur de core à une page une fois par document, et avec la
						1.19 ils envoient sa version plus légère destinée aux pilotes. Les analyses suivantes
						d’un document n’envoient que leurs arguments. Le moteur reste dans la page dans une
						globale non énumérable, <code>__surea11yEngine</code>. Les analyses{" "}
						<code>--browser</code> de la CLI sont aussi plus rapides à partir de la 1.7.1.
					</dd>
					<dd>
						Les bindings en 1.8.1 vérifient les feuilles de style que la page ne peut pas lire dans
						l’appel même de l’analyse, soit un aller-retour de moins par analyse et par frame. La CLI
						démarre plus vite à partir de la 1.7.2. Core 1.19.1 mesure moins pour la taille des
						cibles et l’espacement du texte dans une analyse à portée restreinte, avec les mêmes
						résultats.
					</dd>
					<dt>Un seuil sur les seuls échecs</dt>
					<dd>
						Le <code>.failGate()</code> des bindings et le <code>{"{ failGate: true }"}</code> de
						test-matchers (1.8.0) laissent de côté les règles qui ne peuvent jamais échouer, avec les
						mêmes échecs. Voir{" "}
						<a href="/getting-started/standalone/#only-the-fails">Uniquement les échecs</a> dans
						Autonome.
					</dd>
					<dt>Core en dépendance peer à partir des bindings 2.0.0</dt>
					<dd>
						Les bindings et test-matchers en 2.0.0 prennent <code>@surea11y/core</code> en
						dépendance peer, <code>^1.18.0</code> : ils analysent avec le core que votre projet
						installe. Un <code>package.json</code> qui liste core, comme chaque ligne d’installation de
						ce site, n’a rien à changer. npm et pnpm installent une dépendance peer manquante ; Yarn ne
						fait qu’avertir, listez donc core vous-même.
					</dd>
					<dt>Baselines de la 1.17</dt>
					<dd>
						La 1.19 retire les deux déplacements de codes de raison de la 1.18. Voir{" "}
						<a href="#baseline-after-upgrade">
							« Après une mise à jour, ma baseline signale des constats connus comme nouveaux »
						</a>
						.
					</dd>
					<dt>Packs construits sur des packs</dt>
					<dd>
						Le <code>uses</code> d’un pack est stable, donc un pack dérivé peut déclarer une plage{" "}
						<code>^</code>. Celui qui déclarait <code>~1.17.0</code> ou <code>~1.18.0</code> est
						ignoré jusqu’à ce qu’il l’élargisse. Voir{" "}
						<a href="/configuration/packs/#experimental">API expérimentales</a> dans Packs.
					</dd>

					<dt>La 1.19.1 juge dans son ensemble un texte limité par line-clamp</dt>
					<dd>
						<a href="/rules/text-spacing-content-loss/">
							<code>text-spacing-content-loss</code>
						</a>{" "}
						ne donne plus un autre résultat à une boîte limitée quand son texte est réparti sur
						plusieurs nœuds, comme dans du code surligné. Un clamp qui coupait déjà son texte est un
						extrait et réussit, sauf si sa propre limite de hauteur montre moins de lignes avec
						l’espacement, ce qui donne lieu à une question. Celui qui montrait tout son texte échoue
						quand l’espacement en coupe une partie.
					</dd>
					<dd>
						La règle mesure au plus 3 000 textes. Une page qui en a davantage donne lieu à une
						question (<code>TEXT_LIMIT_REACHED</code>) au lieu de réussir, et une analyse à portée
						restreinte mesure d’abord son propre texte.
					</dd>

					<dt>La 1.19.1 écarte les glyphes d’icônes et les placeholders masqués</dt>
					<dd>
						Un mot qu’une police d’icônes dessine en un seul glyphe, comme <code>lightbulb</code>,
						n’est plus mesuré par les règles de contraste, et{" "}
						<a href="/rules/label-in-name/">
							<code>label-in-name</code>
						</a>{" "}
						ne le prend plus pour des mots du libellé. Cela vaut aussi pour la police d’icônes propre
						à un design system. Là où la police ne s’est pas chargée, le mot s’affiche et est mesuré.
					</dd>
					<dd>
						Un placeholder que son style <code>::placeholder</code> masque n’est plus signalé à 1:1. Un
						placeholder visible dans un champ dont le texte propre est transparent est mesuré.
					</dd>

					<dt>
						La 1.19.1 suit <code>aria-owns</code> comme les navigateurs
					</dt>
					<dd>
						Un élément que nomme l’<code>aria-owns</code> d’un autre appartient à ce propriétaire,
						avec ce qu’il contient.{" "}
						<a href="/rules/aria-prohibited-children/">
							<code>aria-prohibited-children</code>
						</a>{" "}
						ne signale plus un champ de recherche qu’une surcouche sort d’une listbox.{" "}
						<a href="/rules/aria-required-parent/">
							<code>aria-required-parent</code>
						</a>{" "}
						et{" "}
						<a href="/rules/aria-required-children/">
							<code>aria-required-children</code>
						</a>{" "}
						trouvent un élément déplacé hors de sa liste.
					</dd>

					<dt>La 1.19.2 mesure le texte défilé hors de la vue</dt>
					<dd>
						Les règles de contraste mesurent le texte qu’un conteneur à défilement garde hors de la
						vue, quelle que soit la position de défilement. Cela comprend une coquille
						d’application : <code>overflow: hidden</code> sur <code>&lt;html&gt;</code> ou{" "}
						<code>&lt;body&gt;</code>, ou une coquille de <code>100vh</code> autour d’un{" "}
						<code>&lt;main&gt;</code> qui défile. Ce texte était laissé de côté sans aucun constat, si
						bien qu’une analyse peut montrer de nouveaux échecs de contraste.
					</dd>
					<dd>
						<a href="/rules/text-spacing-content-loss/">
							<code>text-spacing-content-loss</code>
						</a>{" "}
						trouve le texte que l’espacement fait se chevaucher n’importe où dans son conteneur à
						défilement, pas seulement dans la partie visible. Le texte qu’une boîte coupe sans
						conteneur à défilement pour le ramener reste laissé de côté.
					</dd>

					<dt>La 1.19.2 laisse de côté davantage de libellés de contrôles désactivés</dt>
					<dd>
						Les règles de contraste laissent de côté le texte par lequel <code>aria-labelledby</code>{" "}
						ne nomme que des contrôles désactivés, ainsi que le libellé d’un groupe dont tous les
						contrôles sont désactivés, comme un <code>&lt;fieldset&gt;</code> de champs désactivés. Un
						libellé partagé avec un contrôle activé est mesuré, tout comme le titre d’une boîte de
						dialogue, d’un formulaire ou d’une région. Voir{" "}
						<a href="/rules/contrast-minimum/">
							<code>contrast-minimum</code>
						</a>
						.
					</dd>
				</dl>
				<p>
					La liste complète se trouve dans le{" "}
					<a href={`${core}/CHANGELOG.md`}>
						<code>CHANGELOG.md</code>
					</a>{" "}
					de core.
				</p>
			</article>

			<article>
				<h2 id="runonly-threw">
					« <code>runOnly</code> a levé une erreur : <span lang="en">no rule or tag named …</span>,
					ou <span lang="en">either rule ids or tags</span> »
				</h2>
				<p>
					Un simple tableau ou une chaîne dans <code>runOnly</code> doit ne contenir que des
					identifiants de règles ou que des tags, et chaque valeur doit exister. Depuis la version
					1.10.0, il est lu comme l’un ou l’autre (voir{" "}
					<a href="/configuration/engine-options/">Options du moteur</a>). Il lève une erreur dans
					deux cas :
				</p>
				<dl>
					<dt>Une valeur qui ne désigne aucune règle ni aucun tag</dt>
					<dd>
						En général une faute de frappe : <code>runOnly: ['img-alt-presnt']</code>. Vérifiez
						l’identifiant avec <code>getChecksCatalog()</code>. La casse n’y est pour rien : les
						identifiants de règles et les tags sont reconnus quelle que soit leur casse, donc{" "}
						<code>IMG-ALT-PRESENT</code> sélectionne <code>img-alt-present</code>.
					</dd>
					<dt>Des identifiants de règles et des tags dans un même tableau</dt>
					<dd>
						Par exemple <code>runOnly: ['img-alt-present', 'wcag2a']</code>. Utilisez la forme objet
						pour les combiner :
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
				<p>Avant la version 1.10.0, un simple tableau était ignoré et toutes les règles s’exécutaient.</p>
				<p>
					La forme objet lève aussi une erreur, avec <code>code: 'INVALID_RUN_ONLY'</code>, quand
					aucune valeur de la liste ne désigne une règle ou un tag. Cela concerne{" "}
					<code>{"{ includeRuleIds }"}</code>, <code>{"{ tags }"}</code>,{" "}
					<code>{"{ type: 'tag', values }"}</code>, <code>engineOptions.rules.include</code> et{" "}
					<code>.tags.include</code>. Le message ressemble à{" "}
					<code>runOnly.tags: no tag named "wcag2.2aa".</code>
				</p>
				<p>
					Auparavant, ces formes n’exécutaient aucune règle, ce qui se lit comme une analyse sans
					constat. Une seule valeur inconnue à côté de valeurs connues, ou dans une liste
					d’exclusion, ne produit qu’un <code>console.warn</code>.
				</p>
			</article>

			<article>
				<h2 id="tags-and-rules-run-nothing">
					« J’ai sélectionné des tags et des identifiants de règles, et l’analyse n’a exécuté aucune
					règle mais paraît sans erreur »
				</h2>
				<p>
					Vos tags et vos identifiants de règles n’ont aucune règle en commun. Avec le{" "}
					<code>includeMode: 'and'</code> par défaut, une sélection qui contient les deux n’exécute
					que les règles qui correspondent aux deux.
				</p>
				<p>
					<code>.withTags('wcag2a').withRules('region')</code> n’exécute rien, puisque{" "}
					<code>region</code> est une bonne pratique sans tag <code>wcag2a</code>. Une analyse sans
					aucune règle n’a aucun échec. Le moteur affiche un avertissement dans la console de la
					page, qu’une exécution de tests ne montre pas. Il ne lève <code>INVALID_RUN_ONLY</code>{" "}
					qu’avec <code>strictOptions</code>.
				</p>
				<p>Pour exécuter les règles qui correspondent à l’un ou à l’autre, demandez-le :</p>
				<ul>
					<li>
						<code>.includeMode('or')</code> dans les bindings ;
					</li>
					<li>
						<code>includeMode: 'or'</code> dans <code>runOnly</code> (comme dans l’entrée
						ci-dessus) ;
					</li>
					<li>
						<code>--include-mode or</code> dans la <a href="/getting-started/cli/">CLI</a>. À partir
						de sa version 1.3.0, la CLI se termine avec le code <code>2</code> et cette suggestion
						quand les deux n’ont aucune règle en commun.
					</li>
				</ul>
				<p>
					Pour repérer avant l’exécution une sélection qui ne retient rien, vérifiez{" "}
					<code>plannedChecks()</code> sur le builder : les règles que l’analyse exécutera,
					calculées sans page (un chainable dans Cypress).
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
					Voir <a href="/configuration/engine-options/#via-runonly-4th-argument">Options du moteur</a>{" "}
					pour la façon dont les parties d’une sélection se combinent.
				</p>
			</article>

			<article>
				<h2 id="untested-wcag-tag">
					« <code>runOnly.tags: no rules for WCAG 2.2 Level A ("wcag22a")</code> »
				</h2>
				<p>
					Ce tag ne porte aucune règle : ses critères demandent donc une vérification manuelle. Le
					reste de votre liste s’exécute quand même.
				</p>
				<p>
					Les neuf tags de version et de niveau WCAG, de <code>wcag2a</code> à{" "}
					<code>wcag22aaa</code>, sont toujours reconnus. Trois ne portent aucune règle, car leurs
					critères n’ont aucune vérification automatisée : <code>wcag21aaa</code>,{" "}
					<code>wcag22a</code> et <code>wcag22aaa</code>. En nommer un à côté d’autres tags
					journalise cette ligne avec <code>console.info</code>.
				</p>
				<p>Pour omettre la ligne :</p>
				<ul>
					<li>
						passez <code>engineOptions.logUntestedWcag: false</code> ;
					</li>
					<li>
						ou sélectionnez plutôt par cible, ce qui ne nomme aucun tag :{" "}
						<code>{"runOnly: { wcag: { version: '2.2', level: 'AA' } }"}</code>. Voir{" "}
						<a href="/configuration/engine-options/#selecting-by-wcag-target-runonlywcag">
							Sélectionner par cible WCAG
						</a>
						.
					</li>
				</ul>
				<p>
					Une liste composée uniquement de tels tags n’exécuterait rien : elle lève donc{" "}
					<code>INVALID_RUN_ONLY</code> avec la même explication.
				</p>
			</article>

			<article>
				<h2 id="invalid-wcag-target">
					« <code>runOnly.wcag.version must be …</code> » ou{" "}
					« <code>runOnly.bestPractices must be true or false …</code> »
				</h2>
				<p>
					Un champ de la cible WCAG a une valeur qu’il n’accepte pas. L’analyse lève{" "}
					<code>INVALID_RUN_ONLY</code> en nommant le champ et la valeur, plutôt que d’exécuter une
					sélection que vous n’aviez pas voulue. Les valeurs acceptées :
				</p>
				<dl>
					<dt>
						<code>runOnly.wcag.version</code>
					</dt>
					<dd>
						<code>'2.0'</code>, <code>'2.1'</code> ou <code>'2.2'</code>, sous forme de chaîne.{" "}
						<code>2.2</code> sous forme de nombre est refusé.
					</dd>
					<dt>
						<code>runOnly.wcag.level</code>
					</dt>
					<dd>
						<code>'A'</code>, <code>'AA'</code> ou <code>'AAA'</code>.
					</dd>
					<dt>
						<code>runOnly.bestPractices</code>
					</dt>
					<dd>
						<code>true</code> ou <code>false</code>.
					</dd>
				</dl>
			</article>

			<article>
				<h2 id="invalid-engine-options">
					« <code>engineOptions: unknown option "lcoale" (did you mean "locale"?)</code> », ou une
					analyse a levé <code>INVALID_ENGINE_OPTIONS</code>
				</h2>
				<p>
					Une clé d’option est mal orthographiée. Corrigez l’orthographe : l’analyse s’exécute comme
					si la clé n’était pas là.
				</p>
				<p>
					Une clé à une ou deux lettres près d’une clé connue, quelle que soit la casse, déclenche
					un avertissement et est ignorée. Les autres clés inconnues restent silencieuses, puisqu’une
					règle personnalisée peut lire ses propres réglages dans <code>ctx.engineOptions</code>.
				</p>
				<p>
					Avec <code>engineOptions.strictOptions: true</code>, l’analyse lève plutôt une erreur, avec{" "}
					<code>code: 'INVALID_ENGINE_OPTIONS'</code>. Elle le fait pour toute clé que le moteur ne
					lit pas, clés imbriquées comprises, et pour une valeur de mauvais type ou hors de son
					ensemble. Chacune est nommée avec la clé connue la plus proche, et la propriété{" "}
					<code>problems</code> de l’erreur les liste. Voir{" "}
					<a href="/configuration/engine-options/#catching-mistakes-in-the-options-strictoptions">
						Repérer les erreurs dans les options
					</a>
					.
				</p>
			</article>

			<article>
				<h2 id="custom-rule-rollup">« Ma règle personnalisée échoue, mais pas l’agrégat WCAG »</h2>
				<p>
					La règle n’est associée à aucun critère. Une règle personnalisée ne compte dans l’agrégat
					WCAG (<code>rulesResults</code>) que de chaque critère auquel elle est associée.
				</p>
				<p>
					Donnez-lui <code>meta.wcagSc: ['1.1.1']</code>, ou une entrée WCAG dans{" "}
					<code>meta.normativeMappings</code>. Sans l’un ni l’autre, elle n’entre dans aucun
					agrégat. Une règle personnalisée qui ne s’est pas exécutée (listée dans{" "}
					<code>skippedCustomRules</code>) ne compte pas non plus.
				</p>
				<p>
					Une surcharge d’une règle intégrée ne compte que là où sa propre correspondance l’indique.
					Si elle n’en déclare aucune, elle quitte les agrégats dans lesquels comptait la règle
					intégrée. Un avertissement les nomme :{" "}
					<code>customRules: "…" overrides a built-in rule but maps to none of the criteria of …</code>
					. Donnez-lui les critères de la règle intégrée pour qu’elle y reste.
				</p>
			</article>

			<article>
				<h2 id="contextselector-matched-nothing">
					« Mon analyse ciblée renvoie <code>notApplicable</code> partout », ou « <code>contextSelector</code>{" "}
					a levé une erreur :{" "}
					<span lang="en">… is not a valid CSS selector</span> »
				</h2>
				<p>
					Votre <code>contextSelector</code> ne correspond à aucun élément, ou n’est pas valide.
					Depuis la version 1.10.0, un sélecteur qui ne correspond à aucun élément n’analyse rien,
					et un sélecteur que le navigateur ne sait pas interpréter lève une erreur (voir{" "}
					<a href="/configuration/engine-options/">Options du moteur</a>).
				</p>
				<dl>
					<dt>
						Tout est <code>notApplicable</code>
					</dt>
					<dd>
						Regardez <code>result.contextMatch</code>. <code>elementCount: 0</code> signifie que le
						sélecteur n’a rien trouvé, donc que rien n’a été analysé : ce n’est pas un résultat sans
						erreur. <code>unmatchedSelectors</code> nomme le sélecteur.
					</dd>
					<dd>
						Vérifiez qu’il ne contient pas de faute de frappe. Vérifiez aussi que l’élément est déjà
						sur la page au moment de l’analyse, pour un contenu qu’un script rend après le
						chargement.
					</dd>
					<dt>
						L’analyse a levé une erreur avec <code>code: 'INVALID_CONTEXT_SELECTOR'</code>
					</dt>
					<dd>
						Le sélecteur cité dans le message, et dans la propriété <code>selector</code> de
						l’erreur, n’est pas du CSS valide. Par exemple <code>'#main['</code>, ou un combinateur{" "}
						<code>&gt;&gt;&gt;</code>.
					</dd>
					<dd>
						Ou bien la portée n’est pas du tout un sélecteur, par exemple un élément ou un objet{" "}
						<code>{"{ include, exclude }"}</code>. Le message indique ce qui a été passé. Passez un
						sélecteur qui correspond à l’élément, et placez les exclusions dans{" "}
						<code>engineOptions.excludeSelectors</code>.
					</dd>
				</dl>
				<p>
					Dans chacun de ces cas, toute la page était analysée auparavant : jusqu’à la version
					1.10.0 pour un sélecteur qui ne correspondait à rien ou ne pouvait pas être interprété, et
					dans la version 1.10.0 encore pour une portée qui n’est pas un sélecteur.
				</p>
			</article>

			<article>
				<h2 id="page-builtins-broken">« Une analyse a levé <code>PAGE_BUILTINS_BROKEN</code> »</h2>
				<p>
					Les scripts de la page ont modifié un objet natif JavaScript sur lequel le moteur
					s’appuie. Une analyse de cette page pourrait donner un résultat qui paraît correct et qui
					est faux : le moteur s’arrête donc.
				</p>
				<p>
					Ces objets natifs comprennent <code>Array.prototype.filter</code>, <code>Map</code>,{" "}
					<code>JSON.stringify</code> et d’autres, ou un accesseur placé sur{" "}
					<code>Object.prototype</code>. Le message de l’erreur et sa liste <code>broken</code>{" "}
					nomment chacun d’eux. La liste est vide quand un objet natif est cassé au point que la
					vérification elle-même a levé une erreur.
				</p>
				<p>
					Analysez la page avant que ses scripts ne les modifient : injectez le bundle plus tôt, ou
					analysez un build sans le script en cause. Voir{" "}
					<a href="/help/known-limitations/">Limites connues</a>.
				</p>
				<h3>Simples valeurs sur Object.prototype</h3>
				<p>
					Une simple valeur qu’un script a placée sur <code>Object.prototype</code> (
					<code>Object.prototype.type = 'x'</code>, en lecture seule ou non) n’arrête pas l’analyse,
					depuis core 1.18. Le moteur définit les clés qu’il pose sur ses propres objets au lieu de
					les affecter. Il lit ses options, les résultats des règles et les enregistrements dont
					dépendent les résultats comme ses propres clés : une telle valeur ne les change donc pas.
				</p>
				<p>
					Tous les enregistrements internes ne sont pas encore lus ainsi : une valeur portant un tel
					nom peut donc encore changer un résultat. Les noms dont on sait qu’ils en ont changé un
					sont testés dans jsdom et dans Chromium.
				</p>
				<p>
					Une valeur sur une propriété dont héritent les objets DOM de la page (
					<code>disabled</code>, <code>getAttribute</code>) change ces objets, et le moteur les lit
					tels que la page les a laissés. L’analyse ne modifie jamais <code>Object.prototype</code>{" "}
					non plus : le code de la page qui s’exécute pendant l’analyse le voit tel que la page l’a
					laissé.
				</p>
				<p>
					Un accesseur placé là qui lève une erreur ou donne une valeur arrête toujours l’analyse,
					comme ci-dessus.
				</p>
				<h3>
					Quand <code>broken</code> ne contient que <code>Array.from</code>
				</h3>
				<p>
					La page l’a remplacé (Prototype et MooTools le font), et une règle de pack ou
					personnalisée de l’analyse l’utilise. Les règles propres à core ne l’utilisent pas depuis
					la 1.16.
				</p>
				<p>
					Écrivez cette règle avec la syntaxe de décomposition (<code>[...x]</code>,{" "}
					<code>[...x].map(f)</code>), ou laissez-la hors de la sélection. Le{" "}
					<a href="/configuration/packs/#wai-aria-pack">pack WAI-ARIA</a> utilisait{" "}
					<code>Array.from</code> jusqu’à sa version 1.0.2 : mettez-le à jour.
				</p>
			</article>

			<article>
				<h2 id="scan-never-returns">« Mon analyse ne se termine jamais »</h2>
				<p>
					Quelque chose dans la page bloque l’analyse : un getter ou un script qui ne rend jamais la
					main, ou une boucle dans un pack ou une règle personnalisée. Rien à l’intérieur de la page
					ne peut arrêter une analyse une fois lancée.
				</p>
				<p>
					Placez la limite de temps là où vous lancez l’analyse, et abandonnez l’onglet quand elle
					est dépassée. <a href="/getting-started/standalone/#a-time-limit-on-a-scan">Autonome</a>{" "}
					montre comment faire avec Playwright et Puppeteer. Dans jsdom, exécutez l’analyse dans un
					worker thread ou un processus enfant.
				</p>
			</article>

			<article>
				<h2 id="scan-time">« Une analyse prend plus de temps après une mise à jour »</h2>
				<p>
					Une version peut rendre une règle plus coûteuse, en général parce qu’elle vérifie une plus
					grande partie de la page. Le{" "}
					<a href={`${core}/CHANGELOG.md`}>
						<code>CHANGELOG.md</code>
					</a>{" "}
					de core indique quand une version change le coût d’une règle.
				</p>
				<p>
					L’essentiel du temps d’une analyse est consacré au calcul des styles et de la mise en page
					dans le navigateur. Il dépend de la page, de la machine et du navigateur autant que du
					moteur.
				</p>
				<p>
					<a href={`${core}/docs/PERFORMANCE.md`}>
						<code>PERFORMANCE.md</code>
					</a>
					, sur GitHub, consigne la durée d’une analyse version après version, en proportion d’une
					version antérieure sur les mêmes pages, ainsi que la façon dont elle est mesurée.
				</p>
				<p>
					Une règle plus lente qui trouve davantage paie peut-être ce qu’elle trouve. Une règle plus
					lente avec les mêmes résultats est une régression qui mérite d’être{" "}
					<a href="https://github.com/SureA11y/core/issues">signalée</a>.
				</p>
				<p>
					Une analyse de plusieurs profils à la fois (
					<code>profile: ['wcag22-aa', 'wai-aria-1.2']</code>) analyse la page une fois par profil.
					Elle dure à peu près autant que ce nombre d’analyses.
				</p>
			</article>

			<article>
				<h2 id="profile-not-run">
					« Un profil ne s’est pas exécuté », ou <code>engine.profilesNotRun</code> n’est pas vide
				</h2>
				<p>
					Dans une analyse de plusieurs profils, un profil n’a pas pu s’exécuter. Il est listé dans{" "}
					<code>engine.profilesNotRun</code> avec sa raison, et les autres s’exécutent quand même.
					Les raisons :
				</p>
				<dl>
					<dt>
						<code>unknown-profile</code>
					</dt>
					<dd>
						Ce profil n’existe pas. Le profil d’un pack a besoin de son pack dans{" "}
						<code>packs</code>.
					</dd>
					<dt>
						<code>pack-skipped</code>
					</dt>
					<dd>
						Son pack ne s’est pas exécuté. Voir{" "}
						<a href="#pack-did-not-run">« Un pack ne s’est pas exécuté »</a>.
					</dd>
					<dt>
						<code>overridden-by-selection</code>
					</dt>
					<dd>
						Une inclusion <code>runOnly</code>, ou des identifiants de règle ou des tags dans{" "}
						<code>engineOptions</code>, a choisi les règles à sa place, pour chaque profil.
					</dd>
				</dl>
				<p>Une telle analyse a jugé moins que ce qui lui était demandé, donc :</p>
				<ul>
					<li>
						SARIF et JUnit signalent une erreur, sauf avec <code>allowProfilesNotRun: true</code> ;
					</li>
					<li>
						la CLI se termine avec le code <code>2</code>, sauf avec{" "}
						<code>--allow-profiles-not-run</code> ;
					</li>
					<li>
						les bindings signalent une lacune <code>'profile-not-run'</code> ;
					</li>
					<li>test-matchers fait échouer l’assertion.</li>
				</ul>
				<p>
					Voir <a href="/configuration/engine-options/#several-profiles">Options du moteur</a>.
				</p>
			</article>

			<article>
				<h2 id="pack-did-not-run">« Un pack ne s’est pas exécuté », ou <code>skippedPacks</code> n’est pas vide</h2>
				<p>
					Le pack ne convient pas à la version de core installée : l’analyse s’est donc exécutée
					sans lui. Elle affiche un avertissement et liste le pack dans{" "}
					<code>result.skippedPacks</code> avec la raison. Avec <code>strictOptions</code>, elle lève
					une erreur.
				</p>
				<p>Un pack est ignoré quand :</p>
				<ul>
					<li>
						sa plage <code>core</code> exclut la version de core installée ;
					</li>
					<li>il n’est pas valide ;</li>
					<li>
						il n’est pas compatible avec core : un identifiant de règle hors de son espace de noms,
						ou une clé de dictionnaire que core possède déjà ;
					</li>
					<li>
						dans une page, il est nommé dans <code>engineOptions.packs</code> mais aucun appel à{" "}
						<code>packScript</code> ne l’a enregistré, ou un appel l’a enregistré avec une autre
						version de core.
					</li>
				</ul>
				<p>
					Les bindings le signalent comme une lacune <code>'pack-skipped'</code>, test-matchers fait
					échouer l’assertion, et la CLI se termine avec le code <code>2</code>.
				</p>
				<p>
					Installez le pack à côté de <code>@surea11y/core</code> et du paquet qui l’exécute, pour
					que les trois partagent une seule copie de core. Voir{" "}
					<a href="/configuration/packs/#when-a-pack-doesnt-run">Packs</a>.
				</p>
			</article>

			<article>
				<h2>« Ma règle personnalisée renvoie toujours <code>cantTell</code> sans raison claire »</h2>
				<p>
					Votre <code>runInPage</code> utilise très probablement une variable extérieure à son
					propre corps. Regardez le champ <code>error</code> du résultat : il indique{" "}
					<code>"&lt;something&gt; is not defined"</code>.
				</p>
				<p>
					Cette variable peut être une <code>const</code> au niveau du module, un helper importé, ou
					tout ce qui n’est pas atteint via <code>ctx.*</code>. <code>runInPage</code> est sérialisé
					en texte source puis réévalué plus tard dans la page. Donc{" "}
					<strong>le build ne le détecte jamais ; seule l’exécution de la règle le révèle</strong>.
					L’échec ressemble à un résultat normal, quoique peu informatif, pas à un plantage.
				</p>
				<p>
					La correction : déplacez la valeur dans <code>runInPage</code>, ou faites-la passer par{" "}
					<code>ctx.rule</code>/<code>ctx.helpers</code>. Voir le §1.1 de{" "}
					<a href={`${core}/docs/RULE_AUTHORING.md`}>
						<code>RULE_AUTHORING.md</code>
					</a>
					, sur GitHub, pour l’explication complète.
				</p>
			</article>

			<article>
				<h2>
					« Une règle dépendant de la géométrie (par exemple <code>target-size-minimum</code>)
					indique toujours <code>notApplicable</code> »
				</h2>
				<p>
					Vous analysez sous jsdom, qui n’a pas de mise en page CSS.{" "}
					<strong>
						Les règles qui ont besoin d’une vraie mise en page indiquent <code>notApplicable</code>{" "}
						sous jsdom plutôt que de deviner.
					</strong>{" "}
					<code>getBoundingClientRect()</code> y renvoie toujours une géométrie nulle.
				</p>
				<p>
					Exécutez l’analyse dans un vrai navigateur, avec Puppeteer ou Playwright, pour obtenir de
					vrais résultats de ces règles. Le <span lang="en">Pattern 2</span> de{" "}
					<a href={`${core}/docs/INTEGRATION.md`}>
						<code>INTEGRATION.md</code>
					</a>
					, sur GitHub, montre comment faire. Voir aussi{" "}
					<a href="/help/known-limitations/">Limites connues</a>.
				</p>
			</article>

			<article>
				<h2 id="framed-page-rules">
					« Les règles de titre, de langue et de landmarks sont <code>notApplicable</code> dans une
					frame »
				</h2>
				<p>
					Un document affiché dans une frame n’est pas une page à part entière, depuis core 1.15.
					C’est la page autour de la frame qui a le titre, la langue et les landmarks qu’utilisent
					les personnes. Un navigateur ignore aussi le <code>&lt;meta&gt;</code> viewport d’un
					document affiché dans une frame.
				</p>
				<p>
					Ces règles sont <code>notApplicable</code> dans une frame :
				</p>
				<ul>
					<li>
						<code>page-title-present</code>, <code>page-title-patterns</code> ;
					</li>
					<li>
						<code>html-lang-attr-present</code> ;
					</li>
					<li>
						<code>meta-viewport-zoom-enabled</code>, <code>meta-viewport-large</code> ;
					</li>
					<li>
						<code>region</code>, <code>bypass-blocks-present</code>,{" "}
						<code>landmark-one-main</code>, <code>page-has-heading-one</code>.
					</li>
				</ul>
				<p>
					Un exécuteur de tests qui affiche la page testée dans une frame à lui définit{" "}
					<code>engineOptions.topLevelDocument: true</code>.{" "}
					<a href="/getting-started/cypress/">@surea11y/cypress</a> 1.6.0 le fait pour vous. Voir{" "}
					<a href="/configuration/engine-options/">Options du moteur</a>.
				</p>
			</article>

			<article>
				<h2 id="web-component-canttell">
					« Un composant web revient en <code>cantTell</code> (<code>name_internals</code>) »
				</h2>
				<p>
					Le composant conserve son <code>ElementInternals</code> dans un champ privé, où aucun
					script de la page ne peut le lire. Installez le hook des internals pour que l’analyse
					puisse le juger.
				</p>
				<p>
					Un élément personnalisé peut se nommer, définir ses états ou se donner un rôle par un{" "}
					<code>ElementInternals</code>. Conservés dans un champ privé (<code>#internals</code>), ils
					sont exposés par le navigateur mais ne peuvent pas être relus. Depuis la 1.12, le moteur
					lit les internals conservés dans une propriété (<code>_internals</code>,{" "}
					<code>internals</code>, …).
				</p>
				<p>
					Pour tout autre élément personnalisé défini sans nom lisible ni état requis, le moteur pose
					la question (<code>name_internals</code>, <code>state_internals</code>) au lieu de le
					faire échouer.
				</p>
				<p>
					Installez le hook avant l’exécution des scripts de la page.{" "}
					<code>installInternalsHook()</code> prend :
				</p>
				<ul>
					<li>
						la page ou le contexte dans <a href="/getting-started/playwright/">Playwright</a> ;
					</li>
					<li>
						la page dans <a href="/getting-started/puppeteer/">Puppeteer</a> ;
					</li>
					<li>
						le driver dans <a href="/getting-started/selenium/">Selenium</a> ;
					</li>
					<li>
						le navigateur dans <a href="/getting-started/webdriverio/">WebdriverIO</a> ;
					</li>
					<li>
						le fichier de support ou <code>onBeforeLoad</code> dans{" "}
						<a href="/getting-started/cypress/">Cypress</a> ;
					</li>
					<li>
						le fichier de configuration de{" "}
						<a href="/getting-started/test-matchers/">test-matchers</a>.
					</li>
				</ul>
				<p>
					Pour une page à vous, utilisez <code>internalsHookScript()</code> de core. La propriété{" "}
					<code>engine.environment.internalsHook</code> du résultat indique s’il s’est exécuté (
					<code>'early'</code> ou <code>'late'</code>).
				</p>
				<p>
					Le hook permet à n’importe quel script de la page de lire les internals de chaque
					composant : il est donc destiné aux exécutions de test et d’audit. Voir{" "}
					<a href="/help/known-limitations/">Limites connues</a>.
				</p>
			</article>

			<article>
				<h2>
					« Je ne vois que des occurrences <code>fail</code>/<code>cantTell</code> : où est la
					liste des éléments qui ont réussi ? »
				</h2>
				<p>
					<strong>
						Il n’y en a pas, par conception : le moteur ne liste que les éléments qu’une règle a
						signalés, jamais ceux qu’elle a <em>validés</em>.
					</strong>
				</p>
				<p>
					Un <code>outcome: 'pass'</code> global pour une règle signifie « des cibles applicables
					existaient et aucune n’a été signalée », et <code>occurrences</code> vaut{" "}
					<code>[]</code>. Les éléments vérifiés et jugés corrects ne sont pas exposés. Voir{" "}
					<a href="/results-reports/output-schema/">Schéma de sortie</a>.
				</p>
				<p>
					Les règles de contraste font exception. Leur <code>pass</code> porte une occurrence au{" "}
					<code>selector</code> vide. Elle décrit l’analyse (la quantité de texte éligible et
					calculable), et non un élément.
				</p>
			</article>

			<article>
				<h2>
					« Une règle qui devait se déclencher a renvoyé <code>notApplicable</code> / n’a rien
					trouvé sur une page dont je sais qu’elle a le problème »
				</h2>
				<p>Deux causes courantes, de la plus probable à la moins probable :</p>
				<ol>
					<li>
						<strong>L’élément est exclu de l’arbre d’accessibilité</strong> : par{" "}
						<code>aria-hidden="true"</code>, <code>display: none</code>,{" "}
						<code>visibility: hidden</code>, <code>hidden</code>, ou un ancêtre <code>inert</code>.
						La plupart des règles ignorent le contenu déjà invisible pour les technologies
						d’assistance. Le vérifier n’aurait pas de sens, et pourrait produire un{" "}
						<code>fail</code> trompeur sur un contenu qu’aucun utilisateur ne rencontre.
					</li>
					<li>
						<strong>
							<code>excludeSelectors</code>
						</strong>{"\u00a0"}: si vous l’avez configuré, directement ou via une configuration partagée, vérifiez
						qu’il ne correspond pas à l’élément.
					</li>
				</ol>
				<p>
					Certaines règles se soustraient au premier filtrage quand il n’aurait pas de sens.{" "}
					<code>no-autoplay-audio</code> en fait partie : un audio masqué produit quand même du son.
					Le commentaire d’en-tête de chaque règle (<code>@applicability</code>) dans{" "}
					<code>src/checks/</code> l’indique.
				</p>
				<p>
					<code>excludeSelectors</code> peut aussi être défini pour une seule règle, dans{" "}
					<code>engineOptions.rules[ruleId].excludeSelectors</code> (voir{" "}
					<a href="/configuration/engine-options/#rule-scoped-excludeselectors">Options du moteur</a>
					). Si une règle renvoie toujours <code>notApplicable</code>/<code>pass</code> pour un seul
					élément, vérifiez la liste d’exclusion propre à cette règle, et pas seulement la liste
					globale.
				</p>
			</article>

			<article>
				<h2 id="why-criterion-canttell">
					« Toutes les vérifications renvoient <code>pass</code> : pourquoi chaque critère WCAG
					est-il <code>cantTell</code> ? »
				</h2>
				<p>
					Parce que les règles ne vérifient qu’une partie de ce que demande chaque critère. Une règle
					composite WCAG dans <code>rulesResults</code> ne renvoie <code>pass</code> que pour un
					critère dont les règles le vérifient entièrement, et aucun critère n’est encore listé
					ainsi (<code>COMPLETE_CHECK</code> dans{" "}
					<code>src/coverage/complete-applicability.js</code>). C’est le cas depuis la 1.14.
				</p>
				<p>
					Quand toutes les règles d’un critère renvoient <code>pass</code>, sa règle composite est{" "}
					<code>cantTell</code>, avec le <code>reasonCode</code>{" "}
					<code>composite.rollup.cantTell.partialCheck</code>. Les parties que vérifient les règles
					sont respectées, et une personne vérifie le reste. Par exemple,{" "}
					<a href="/rules/html-lang-attr-present/">
						<code>html-lang-attr-present</code>
					</a>{" "}
					constate que <code>{'<html lang="fr">'}</code> désigne une langue, pas que la page est en
					français.
				</p>
				<p>
					De même, un critère dont les règles n’ont rien trouvé n’est <code>notApplicable</code> que
					si elles trouvent tous les cas auxquels il s’applique. Sinon, il est{" "}
					<code>cantTell</code>, avec <code>composite.rollup.cantTell.partialCoverage</code>.
				</p>
				<p>
					Une règle en échec fait toujours échouer son critère. Présentez-les comme « vérifications
					réussies, revue nécessaire » et « rien trouvé à vérifier », jamais comme réussis. Voir{" "}
					<a href="/conformance/wcag-mapping/#when-a-criterion-passes">
						Correspondance de conformité WCAG
					</a>
					.
				</p>
			</article>

			<article>
				<h2>« Une analyse sans échec signifie-t-elle que la page est conforme WCAG ? »</h2>
				<p>
					Non.{" "}
					<strong>
						Le <code>pass</code> d’une règle signifie que les vérifications exécutées sont revenues
						sans erreur sur la partie de la page qu’elles ont analysée.
					</strong>{" "}
					Voir <a href="/conformance/wcag-mapping/">Correspondance de conformité WCAG</a>.
				</p>
				<p>
					Une analyse limitée à une partie de la page, à certaines règles, ou exécutée sous jsdom
					vérifie moins qu’elle ne le pourrait.
				</p>
				<p>
					Une part non négligeable de WCAG exige un jugement humain, comme un texte alternatif
					pertinent ou des messages d’erreur compréhensibles. Une autre exige des tests dynamiques
					que le moteur ne permet pas du tout, comme les pièges au clavier ou la redistribution du
					contenu en cas de zoom. <a href="/help/known-limitations/">Limites connues</a> les liste,
					volontairement de façon non exhaustive.
				</p>
				<p>
					Ce qui reste revient à une personne. Les{" "}
					<a href="/conformance/procedures/">procédures de test</a> de core indiquent comment le
					vérifier, critère par critère.
				</p>
			</article>

			<article>
				<h2>« Dois-je traiter <code>cantTell</code> comme un échec ? »</h2>
				<p>
					<strong>
						Traitez-le comme « une personne doit regarder » : par conception, ce n’est ni une
						réussite ni un échec.
					</strong>{" "}
					Quel que soit votre choix, gardez ces constats à part des échecs. Trois choix courants :
				</p>
				<dl>
					<dt>Les consigner sans bloquer dessus</dt>
					<dd>
						Faire échouer un build sur quelque chose que le moteur n’a explicitement pas pu
						déterminer habitue les gens à ignorer le contrôle.
					</dd>
					<dt>Bloquer sur tous</dt>
					<dd>Pour une équipe qui veut que chacun soit examiné avant une fusion.</dd>
					<dt>Ne bloquer que sur ceux qui penchent vers l’échec</dt>
					<dd>
						Là où les indices de la page pointent vers un échec. Utilisez <code>leanFailAs</code>{" "}
						dans les rapports <a href="/results-reports/junit-report/#options">JUnit</a> et{" "}
						<a href="/results-reports/sarif-report/#options">SARIF</a>, ou{" "}
						<code>leaningFailures(result)</code>. Voir{" "}
						<a href="/results-reports/output-schema/#leans">Tendances</a>.
					</dd>
				</dl>
				<p>
					Chaque constat <code>cantTell</code> d’une règle de core dit comment y répondre, dans{" "}
					<code>howToCheck</code>.
				</p>
				<p>
					Pour modifier ce comportement, par exemple avec un contrat de politique personnalisé,
					voir{" "}
					<a href={`${core}/docs/POLICY.md`}>
						<code>POLICY.md</code>
					</a>
					. Pour un exemple concret de contrôle en CI, voir{" "}
					<a href={`${core}/docs/INTEGRATION.md#ci-gating-a-build-on-the-result`}>
						<code>INTEGRATION.md</code>
					</a>
					. Les deux sont sur GitHub.
				</p>
			</article>

			<article>
				<h2>« Que se passe-t-il si une langue n’est que partiellement traduite ? »</h2>
				<p>
					<strong>
						Les chaînes manquantes se replient sur l’anglais, une par une, jamais sur un résultat
						vide ou cassé.
					</strong>{" "}
					Une langue partiellement traduite reste donc utilisable au lieu d’échouer. Voir{" "}
					<a href="/configuration/locales/">Langues</a> pour le mécanisme et la couverture
					actuelle.
				</p>
				<p>
					Le build de core impose lui-même la parité des clés. Toute clé anglaise nouvelle ou
					renommée est reportée dans chaque autre fichier de langue, avec le texte anglais jusqu’à
					ce que quelqu’un la traduise. Une langue peut être en retard sur la formulation, jamais sur
					les clés.
				</p>
			</article>

			<article>
				<h2>
					« <code>runDomRulesInPage</code> ou <code>runa11yCoreInPage</code> : lequel me
					faut-il ? »
				</h2>
				<dl>
					<dt>
						<code>runDomRulesInPage</code>
					</dt>
					<dd>Si vous l’appelez directement, dans le même processus Node (jsdom).</dd>
					<dt>
						<code>runa11yCoreInPage</code>
					</dt>
					<dd>
						Si vous transmettez <em>la fonction elle-même</em> à un autre realm JavaScript. C’est
						presque toujours <code>page.evaluate</code> dans Puppeteer ou Playwright, qui sérialise
						la fonction en texte source et la réexécute dans l’onglet du navigateur. L’onglet n’a pas
						accès à la portée de vos modules Node.
					</dd>
				</dl>
				<p>
					<a href={`${core}/docs/INTEGRATION.md`}>
						<code>INTEGRATION.md</code>
					</a>
					, sur GitHub, détaille les deux patterns.
				</p>
			</article>

			<article>
				<h2 id="baseline-after-upgrade">
					« Après une mise à jour, ma baseline signale des constats connus comme nouveaux et leurs
					entrées comme obsolètes »
				</h2>
				<p>
					Une version a changé certains codes de raison, et l’identité d’un constat comprend son
					code de raison. Chaque version qui déplace des codes continue de reconnaître les anciens
					pendant une ligne mineure, puis retire ces déplacements. Réécrivez ou régénérez la
					baseline avant d’aller plus loin.
				</p>
				<dl>
					<dt>Depuis la 1.13</dt>
					<dd>
						La 1.14 a donné des codes à dix-sept règles qui n’en avaient pas et a scindé quelques
						codes selon la cause. Une baseline écrite par la 1.13 continue de correspondre à ces
						constats avec la 1.14.x, grâce à <code>src/baseline-moves.json</code>. Avec la 1.15, qui
						a retiré ces déplacements, une entrée sous un ancien code est périmée et son constat est
						nouveau.
					</dd>
					<dd>
						Réécrivez les codes du fichier avec la 1.14.x grâce à{" "}
						<code>migrateBaselineEntries</code> de <code>@surea11y/core/baseline</code>, puis faites
						la mise à jour. Ou régénérez-le avec la 1.15 et examinez le diff.
					</dd>
					<dt>De la 1.14 à la 1.17</dt>
					<dd>
						La 1.15, la 1.16 et la 1.17 n’ont déplacé aucun code. Une baseline écrite par la 1.14
						continue de correspondre jusqu’à la 1.17.
					</dd>
					<dt>Depuis la 1.17</dt>
					<dd>
						La 1.18 scinde deux codes selon la cause : <code>MARQUEE_STOPS_ONLY_ON_HOVER</code> de{" "}
						<code>deprecated-elements-not-used</code> et <code>placeholderTitle</code> de{" "}
						<code>page-title-patterns</code>. Une baseline écrite par la 1.17 continue de
						correspondre à ces constats avec la 1.18.x. La 1.19 retire ces déplacements :
						réécrivez-la ou régénérez-la donc avec la 1.18 avant d’aller plus loin.
					</dd>
					<dt>Depuis la 1.18</dt>
					<dd>
						La 1.19 n’a déplacé aucun code. Une baseline écrite par la 1.18 continue de correspondre
						avec la 1.19.
					</dd>
				</dl>
				<p>
					Un constat dont le résultat a changé avec la mise à jour est nouveau ou disparaît malgré
					tout ; le journal des modifications explique pourquoi. Voir{" "}
					<a href="/conformance/baseline/#upgrading">Baseline / allowlist</a>.
				</p>
			</article>

			<article>
				<h2 id="stylesheets-not-readable">
					« <code>css-orientation-lock</code> pose une question avec{" "}
					<code>STYLESHEETS_NOT_READABLE</code> »
				</h2>
				<p>
					La page utilise une feuille de style d’une autre origine, comme un CDN ou un service de
					polices. Le script d’une page ne peut pas la lire : les règles qui lisent le CSS ne peuvent
					donc pas savoir ce qu’elle contient.
				</p>
				<p>
					Donnez son texte à l’analyse dans <code>engineOptions.styleSheetTexts</code> :
				</p>
				<ul>
					<li>
						<code>preloadStyleSheets()</code>, ou <code>runa11yCoreInPageAsync</code> dans le bundle
						navigateur, récupère celles que le serveur partage ;
					</li>
					<li>
						un outil qui pilote le navigateur peut récupérer les autres depuis l’extérieur de la
						page.
					</li>
				</ul>
				<p>
					Voir « Style sheets from another origin » dans{" "}
					<a href={`${core}/docs/INTEGRATION.md#style-sheets-from-another-origin`}>
						<code>INTEGRATION.md</code>
					</a>
					, le guide d’intégration sur GitHub.
				</p>
			</article>

			<article>
				<h2 id="results-changed-1-18">« Mes résultats ont changé après la mise à jour vers core 1.18 »</h2>
				<p>
					La 1.18 ajoute cinq règles qui posent des questions, transforme quelques échecs en
					questions là où les éléments de la page ne permettent pas de trancher, et mesure davantage
					de ce que dessine un navigateur. Les changements les plus susceptibles de se voir dans un
					pipeline :
				</p>
				<dl>
					<dt>De nouvelles questions, jamais de nouveaux échecs</dt>
					<dd>
						Les cinq nouvelles règles renvoient <code>cantTell</code>, certaines avec une tendance
						vers l’échec.
					</dd>
					<dd>
						<a href="/rules/form-group-name-present/">
							<code>form-group-name-present</code>
						</a>{" "}
						(1.3.1) pose une question sur les boutons radio et les cases à cocher qui partagent un nom
						sans se trouver dans un groupe nommé. Elle s’exécute dans une analyse WCAG 2.2 AA.
					</dd>
					<dd>
						<a href="/rules/symbol-graphic-contrast/">
							<code>symbol-graphic-contrast</code>
						</a>{" "}
						(1.4.11) pose une question sur les symboles comme ★ en dessous de 3:1. Elle s’exécute
						dans une analyse WCAG 2.2 AA.
					</dd>
					<dd>
						<a href="/rules/reflow-horizontal-scroll/">
							<code>reflow-horizontal-scroll</code>
						</a>{" "}
						(1.4.10) et{" "}
						<a href="/rules/resize-text-content-loss/">
							<code>resize-text-content-loss</code>
						</a>{" "}
						(1.4.4) ne s’appliquent qu’à une page mise en page à 320 ou 640 pixels CSS de large ou
						moins, dans un navigateur. Une analyse à une largeur habituelle ne change pas. Voir{" "}
						<a href="/help/known-limitations/">Limites connues</a>.
					</dd>
					<dd>
						<a href="/rules/link-name-quality-link-only/">
							<code>link-name-quality-link-only</code>
						</a>{" "}
						(2.4.9) ne s’exécute que dans une analyse qui vise AAA.
					</dd>

					<dt>Quelques échecs deviennent des questions</dt>
					<dd>
						Les deux penchent vers l’échec :
						<ul>
							<li>
								Une vidéo sans nom avec une image de présentation (
								<a href="/rules/video-poster-text-alternative-present/">
									<code>video-poster-text-alternative-present</code>
								</a>
								). Ses clés de message passent de <code>_fail</code> à <code>_cantTell</code>.
							</li>
							<li>
								Un élément de liste dont la liste a un rôle de landmark ou de structure qui remplace
								list, comme <code>&lt;ul role="navigation"&gt;</code> (
								<a href="/rules/listitem-parent-valid/">
									<code>listitem-parent-valid</code>
								</a>
								). Sous un rôle de widget comme <code>tablist</code> ou <code>menu</code>, c’est
								toujours un échec.
							</li>
						</ul>
					</dd>

					<dt>
						La taille des cibles mesure davantage, et exempte les contrôles natifs tels que les
						navigateurs les dessinent
					</dt>
					<dd>
						<a href="/rules/target-size-minimum/">
							<code>target-size-minimum</code>
						</a>{" "}
						et{" "}
						<a href="/rules/target-size-enhanced/">
							<code>target-size-enhanced</code>
						</a>{" "}
						mesurent chaque widget interactif (case à cocher, combobox, option, curseur, onglet et
						autres), pas seulement les boutons et les liens. De nouveaux échecs peuvent apparaître.
					</dd>
					<dd>
						Un contrôle natif sans style bénéficie de l’exception de l’agent utilisateur. Les
						réinitialisations courantes (normalize.css, <code>{"* { padding: 0 }"}</code>, Bootstrap
						Reboot) ne font plus échouer les listes de cases à cocher et de boutons radio. Un champ
						de texte doté de sa propre hauteur, ou une case à cocher redimensionnée hors de 12 à 16
						pixels, le peut encore.
					</dd>
					<dd>
						Une cible fixe ou sticky n’est espacée que par rapport aux cibles qui se déplacent avec
						elle.
					</dd>

					<dt>Le contraste change à trois endroits</dt>
					<dd>
						Un symbole monétaire à côté de ses chiffres (<code>&lt;span&gt;€&lt;/span&gt;45,00</code>)
						est jugé comme du texte, à 4,5:1, par <code>contrast-minimum</code>.
					</dd>
					<dd>
						<code>aria-disabled</code> n’exempte le texte que sur un contrôle, un rôle de widget ou un
						élément focalisable, ou à l’intérieur de l’un d’eux. Sur un simple{" "}
						<code>&lt;span&gt;</code> ou <code>&lt;div&gt;</code>, il n’exempte rien.
					</dd>
					<dd>
						Sous jsdom, un texte SVG placé après une forme dessinée, et un texte sous un{" "}
						<code>::before</code> ou un <code>::after</code> positionné doté d’un arrière-plan, font
						l’objet d’une question (<code>contrast-computable</code>, <code>BACKGROUND_OVERLAP</code>).
						Ils ne sont plus mesurés d’après une géométrie devinée. Chromium ne change pas.
					</dd>

					<dt>Les petits tableaux sont vérifiés</dt>
					<dd>
						<a href="/rules/td-has-header/">
							<code>td-has-header</code>
						</a>{" "}
						vérifie les tableaux à partir de 2 cellules sur 2, là où elle ne regardait que ceux de 4
						sur 4 ou plus. Un petit tableau sans cellule d’en-tête fait l’objet d’une question. Une
						cellule de données laissée sans en-tête, dans un tableau qui en a, échoue.
					</dd>

					<dt>Certains constats passent à une autre règle ou à un autre code</dt>
					<dd>
						<code>button-name-present</code> laisse un <code>&lt;button role="tab"&gt;</code>, ou un
						autre rôle nommé, à la règle de ce rôle, qui est donc signalé une seule fois.
					</dd>
					<dd>
						<code>aria-prohibited-attr</code> nomme le rôle d’un <code>&lt;p&gt;</code>, d’un{" "}
						<code>&lt;strong&gt;</code> et d’éléments semblables (<code>ARIA_ATTR_PROHIBITED</code>,
						sans tendance). Une entrée de baseline écrite avec <code>leanFail: true</code> pour
						l’ancien code est périmée.
					</dd>
					<dd>
						Deux codes sont scindés selon la cause : <code>MARQUEE_STOPS_ONLY_ON_HOVER</code> de{" "}
						<code>deprecated-elements-not-used</code> et <code>placeholderTitle</code> de{" "}
						<code>page-title-patterns</code>. Une baseline de la 1.17 correspond toujours aux constats
						déplacés. Voir{" "}
						<a href="#baseline-after-upgrade">
							« Après une mise à jour, ma baseline signale des constats connus comme nouveaux »
						</a>
						.
					</dd>

					<dt>Les zones exclues servent de contexte</dt>
					<dd>
						<code>heading-order</code>, <code>page-has-heading-one</code>,{" "}
						<code>landmark-one-main</code> et <code>bypass-blocks-present</code> lisent les titres et
						le landmark principal d’une zone écartée avec <code>excludeSelectors</code>. Exclure
						l’en-tête d’un site n’invente plus un <code>&lt;h1&gt;</code> manquant ni un niveau sauté.
					</dd>

					<dt>
						Une occurrence marquée <code>pass</code> compte comme telle
					</dt>
					<dd>
						<code>occurrenceOutcome()</code> renvoie <code>'pass'</code> pour elle, y compris dans une
						vérification en échec. SARIF, JUnit, le rapport HTML et les baselines ne la comptent plus
						comme un échec. Un <code>switch</code> exhaustif sur cette valeur a besoin d’un cas{" "}
						<code>'pass'</code>.
					</dd>

					<dt>Des packs conçus pour la 1.17 peuvent être ignorés</dt>
					<dd>
						Un pack dont la plage <code>core</code> exclut la 1.18, comme <code>~1.17.0</code>, est
						ignoré, et <code>skippedPacks</code> dit pourquoi. Voir{" "}
						<a href="#pack-did-not-run">« Un pack ne s’est pas exécuté »</a>. Le{" "}
						<a href="/configuration/packs/#en-301-549-pack">pack EN 301 549</a> a besoin de la 1.5.0.
					</dd>
					<dd>
						Les API de pack expérimentales depuis la 1.16 sont désormais stables : un pack peut donc
						élargir sa plage à <code>^1.18.0</code>.
					</dd>

					<dt>Les frames ont plus de temps pour répondre</dt>
					<dd>
						<code>runa11yCoreAcrossFrames</code> attend 2 secondes la réponse d’un frame enfant à son
						ping, et non plus 500 ms : un frame occupé n’est donc plus ignoré comme injoignable. Une
						page avec un contenu intégré qui ne répond jamais prend jusqu’à 1,5 s de plus par niveau
						de frames. Définissez <code>engineOptions.pingWaitTime</code> pour garder l’ancienne
						attente.
					</dd>

					<dt>Les messages écrivent les décimales comme leur langue</dt>
					<dd>
						« 2,85:1 » en français, en allemand et en espagnol, « 2.85:1 » en anglais et en japonais.
						Un test qui compare le texte des messages doit être mis à jour. <code>data.details</code>{" "}
						et <code>i18n.params</code> gardent les nombres tels qu’ils étaient. Voir{" "}
						<a href="/configuration/locales/">Langues</a>.
					</dd>

					<dt>Les options sont vérifiées de plus près</dt>
					<dd>
						Ces cas donnent lieu à un avertissement, et sont refusés sous <code>strictOptions</code> :
						<ul>
							<li>
								une liste <code>runOnly</code> vide ;
							</li>
							<li>
								un filtre <code>rules</code> ou <code>tags</code> à côté de <code>runOnly</code> ;
							</li>
							<li>
								un <code>timestamp</code> qui n’est pas une date ISO 8601.
							</li>
						</ul>
						Les valeurs que la 1.17 acceptait fonctionnent toujours. Voir{" "}
						<a href="#invalid-engine-options">« engineOptions: unknown option »</a>.
					</dd>

					<dt>La 1.18.1 modifie deux règles</dt>
					<dd>
						<a href="/rules/p-as-heading/">
							<code>p-as-heading</code>
						</a>{" "}
						pose aussi une question sur une ligne en gras dans une page dont le corps de texte fait
						18px ou plus. Elle la pose quand la ligne n’est pas plus grande que le texte qui la suit,
						seulement plus grasse, comme certains thèmes composent <code>&lt;strong&gt;</code>. La
						1.18.0 ne posait la question qu’en dessous de 18px.
					</dd>
					<dd>
						<a href="/rules/link-in-text-block/">
							<code>link-in-text-block</code>
						</a>{" "}
						compare un lien à son bloc de texte, l’ancêtre le plus proche disposé en bloc, et non à un
						élément en ligne placé à côté. Un lien souligné à côté d’un <code>&lt;abbr&gt;</code>{" "}
						souligné n’échoue plus.
					</dd>
					<dd>
						Un lien sans style à côté d’un libellé en gras ou d’un span d’une autre couleur n’en est
						plus distingué. Là où c’était la seule différence, il échoue désormais, ou donne lieu à
						une question à 3:1 ou plus, là où il réussissait avant.
					</dd>

					<dt>La 1.18.2 lit le rognage par dépassement comme les navigateurs</dt>
					<dd>
						Une boîte qui masque son dépassement ne rogne que ce qui est disposé à l’intérieur :
						<ul>
							<li>
								une boîte en position absolue par rapport à une boîte extérieure, une boîte fixe et
								une boîte de dialogue modale y échappent ;
							</li>
							<li>le dépassement sur une boîte en ligne ne rogne rien ;</li>
							<li>
								un <code>&lt;svg&gt;</code> rogne ce qu’il dessine ;
							</li>
							<li>une boîte sans hauteur dessine toujours ce qui la dépasse.</li>
						</ul>
					</dd>
					<dd>
						Cela touche la taille des cibles, le contraste, le reflow, l’espacement du texte, le
						redimensionnement du texte, le focus masqué et huit autres règles. Les effets visibles :
						<ul>
							<li>
								Le contenu qu’une cible masque par son propre dépassement ne compte plus. Un
								bouton à icône est mesuré comme l’icône ; certains échouent à{" "}
								<a href="/rules/target-size-minimum/">
									<code>target-size-minimum</code>
								</a>{" "}
								désormais.
							</li>
							<li>Un texte qui dépasse d’une boîte sans hauteur est vérifié au contraste.</li>
							<li>
								Un paragraphe dans une boîte à défilement vertical seul échoue à{" "}
								<a href="/rules/avoid-inline-spacing/">
									<code>avoid-inline-spacing</code>
								</a>{" "}
								au lieu d’une question.
							</li>
						</ul>
					</dd>

					<dt>La 1.18.3 juge la couche supérieure comme les navigateurs la dessinent</dt>
					<dd>
						Une boîte de dialogue modale ou un popover ouvert est dessiné à part de ses ancêtres.
						Leur opacité, filtre, masque, mode de fusion, clip, clip-path et transformation ne
						s’appliquent plus à lui ; seul <code>display: none</code> le masque encore. Une boîte de
						dialogue modale dans un conteneur estompé, filtré ou rogné est donc vérifiée, et son
						contenu peut échouer.
					</dd>

					<dt>La 1.18.3 rogne là où rognent les navigateurs</dt>
					<dd>
						<ul>
							<li>Une boîte rogne à sa boîte de remplissage, pas à sa boîte de bordure.</li>
							<li>
								<code>overflow-clip-margin</code> n’affiche du contenu qu’avec{" "}
								<code>overflow: clip</code> sur les deux axes, ou avec un confinement de peinture.
							</li>
							<li>
								Une boîte en <code>overflow: clip</code> ne défile jamais : ce qu’elle coupe est
								jugé là où il se trouve. Une cible qu’elle coupe est mesurée par sa partie visible,
								et certaines échouent à{" "}
								<a href="/rules/target-size-minimum/">
									<code>target-size-minimum</code>
								</a>
								.
							</li>
						</ul>
					</dd>

					<dt>La 1.18.3 corrige deux cas de contraste et un indice de lien</dt>
					<dd>
						<ul>
							<li>
								Un texte blanc sur blanc dans un conteneur semi-transparent est écarté comme
								invisible, au lieu d’échouer à 1:1.
							</li>
							<li>
								Un texte qui entre dans la bordure d’une boîte se trouve sur deux couleurs.{" "}
								<a href="/rules/contrast-computable/">
									<code>contrast-computable</code>
								</a>{" "}
								pose une question (<code>BACKGROUND_OVERLAP</code>).
							</li>
							<li>
								<a href="/rules/link-in-text-block/">
									<code>link-in-text-block</code>
								</a>{" "}
								ne prend plus pour indice d’un lien un anneau de focus présent pendant l’analyse,
								comme au premier focus d’une boîte de dialogue modale.
							</li>
						</ul>
					</dd>
					<dt>La 1.18.4 rend aux analyses leur rapidité</dt>
					<dd>
						La 1.18.3 rendait les analyses de 6 à 50 % plus lentes que la 1.18.2, avec les mêmes
						résultats. La 1.18.4 rétablit la durée et ne change aucun résultat. Voir{" "}
						<a href="#scan-time">« Une analyse prend plus de temps après une mise à jour »</a>.
					</dd>
				</dl>
				<p>Nouveau, et sans rien changer tant que vous ne l’utilisez pas :</p>
				<ul>
					<li>
						Un budget de temps pour une analyse (<code>engineOptions.timeBudgetMs</code>). Il liste
						ce qu’il n’a pas exécuté dans <code>notRun</code> et ne se lit jamais comme un succès.
					</li>
					<li>
						Un plafond sur les occurrences gardées par règle (
						<code>engineOptions.output.maxOccurrencesPerRule</code>). Il ne change aucun résultat.
					</li>
				</ul>
				<p>
					Les deux se trouvent dans{" "}
					<a href="/configuration/engine-options/#a-time-budget-timebudgetms">Options du moteur</a>.
					Les bindings, la CLI (
					<a href="/getting-started/cli/#time-budget">
						<code>--time-budget</code>
					</a>
					) et test-matchers les prennent en charge depuis la 1.7.0.
				</p>
				<p>
					Une page qui place des valeurs sur <code>Object.prototype</code> ne change plus une
					analyse. Voir{" "}
					<a href="#page-builtins-broken">« Une analyse a levé PAGE_BUILTINS_BROKEN »</a>.
				</p>
				<p>
					Une analyse complète dans Chromium est environ 9 % plus lente qu’avec la 1.17.0, le coût
					des nouvelles vérifications. Le bundle pour navigateur passe de 1 829 à 2 088 Ko. La liste
					complète se trouve dans le{" "}
					<a href={`${core}/CHANGELOG.md`}>
						<code>CHANGELOG.md</code>
					</a>{" "}
					de core.
				</p>
			</article>

			<article>
				<h2 id="results-changed-1-15">« Mes résultats ont changé après la mise à jour vers core 1.15 »</h2>
				<p>
					La 1.15 ne fait échouer un critère WCAG que là où les WCAG le font échouer, et lit les
					frames comme le navigateur les affiche. Les changements les plus susceptibles de se voir
					dans un pipeline :
				</p>
				<dl>
					<dt>Moins d’échecs de structure ARIA et HTML</dt>
					<dd>
						Huit règles ARIA et les règles de structure HTML ne font plus échouer un critère là où
						seul WAI-ARIA ou le modèle de contenu HTML est enfreint. Ces constats sont{" "}
						<code>cantTell</code>, avec l’incertitude <code>spec-only</code> et des étapes pour
						vérifier. Sont concernées :
					</dd>
					<dd>
						<ul>
							<li>
								<a href="/rules/aria-role-name-present/">
									<code>aria-role-name-present</code>
								</a>{" "}
								(grid, tree, radiogroup, meter, progressbar) ;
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
								</a>{"\u00a0"};
							</li>
							<li>
								<a href="/rules/aria-valid-attr-value/">
									<code>aria-valid-attr-value</code>
								</a>{" "}
								(sauf pour l’état, la valeur ou le focus d’un contrôle) ;
							</li>
							<li>
								<a href="/rules/aria-roles-valid/">
									<code>aria-roles-valid</code>
								</a>{" "}
								(sauf sur un élément focalisable) ;
							</li>
							<li>
								<a href="/rules/aria-owns-valid/">
									<code>aria-owns-valid</code>
								</a>{" "}
								(un ancêtre ; elle n’est plus associée qu’au critère 1.3.1) ;
							</li>
							<li>
								<a href="/rules/list-children-valid/">
									<code>list-children-valid</code>
								</a>{" "}
								et{" "}
								<a href="/rules/listitem-parent-valid/">
									<code>listitem-parent-valid</code>
								</a>{" "}
								(sauf là où la page dessine l’élément de liste défectueux) ;
							</li>
							<li>
								<a href="/rules/definition-list-children-valid/">
									<code>definition-list-children-valid</code>
								</a>
								, <a href="/rules/dlitem-parent-valid/">
									<code>dlitem-parent-valid</code>
								</a>{"\u00a0"};
							</li>
							<li>
								<a href="/rules/nested-interactive-controls-absent/">
									<code>nested-interactive-controls-absent</code>
								</a>{" "}
								(sauf à l’intérieur d’un contrôle aux enfants de présentation).
							</li>
						</ul>
					</dd>
					<dd>
						Chaque constat garde son code de raison : les baselines correspondent donc toujours. Mais
						un contrôle ou une agrégation que seuls ces constats faisaient échouer réussit désormais
						ou est <code>cantTell</code>. Pour juger les mêmes constats selon WAI-ARIA, où ils
						échouent, ajoutez le <a href="/configuration/packs/#wai-aria-pack">pack WAI-ARIA</a>.
					</dd>

					<dt>Un document affiché dans une frame n’est pas une page à part entière</dt>
					<dd>
						Dans une frame, <code>page-title-present</code>, <code>html-lang-attr-present</code>,
						les règles de viewport, de contournement des blocs et de landmarks sont{" "}
						<code>notApplicable</code>. Voir{" "}
						<a href="#framed-page-rules">
							« Les règles de titre, de langue et de landmarks sont notApplicable dans une frame »
						</a>
						.
					</dd>
					<dd>
						Une frame sous <code>aria-hidden</code> ou <code>inert</code> est lue comme telle. Une
						frame derrière une boîte de dialogue modale ouverte est laissée de côté.
					</dd>

					<dt>Les rôles suivent WAI-ARIA de plus près</dt>
					<dd>
						<ul>
							<li>
								<code>role="text"</code> ne nomme aucun rôle valide.
							</li>
							<li>
								Une image avec un rôle de présentation et un attribut ARIA global garde son rôle, et
								échoue à{" "}
								<a href="/rules/img-alt-present/">
									<code>img-alt-present</code>
								</a>{" "}
								sans <code>alt</code>.
							</li>
							<li>
								Les quatre attributs globaux que WAI-ARIA 1.2 rend obsolètes ne rendent plus son
								rôle à un élément de présentation.
							</li>
						</ul>
					</dd>

					<dt>Un niveau de titre sauté relève des bonnes pratiques</dt>
					<dd>
						Et non d’un échec au critère 1.3.1, dans les{" "}
						<a href="/conformance/procedures/">procédures de test</a> révisées. Elles donnent aussi
						les étapes « Comment vérifier » de six nouvelles questions.
					</dd>

					<dt>Une baseline de la 1.13 doit d’abord être mise à jour</dt>
					<dd>
						La 1.15 n’a déplacé aucun code de raison, et a retiré les déplacements de la 1.13 à la
						1.14. Voir{" "}
						<a href="#baseline-after-upgrade">
							« Après une mise à jour, ma baseline signale des constats connus comme nouveaux »
						</a>
						.
					</dd>
				</dl>
				<p>Nouveau, et sans rien changer tant que vous ne l’utilisez pas :</p>
				<ul>
					<li>
						les analyses de plusieurs profils à la fois (voir{" "}
						<a href="/configuration/engine-options/#several-profiles">Options du moteur</a>) ;
					</li>
					<li>
						les profils <code>wcag22-a</code> et <code>wcag22-aaa</code> ;
					</li>
					<li>les procédures de test pour évaluer à la main ;</li>
					<li>la section « Ce qui reste à vérifier par une personne » du rapport HTML.</li>
				</ul>
				<p>
					La liste complète se trouve dans le{" "}
					<a href={`${core}/CHANGELOG.md`}>
						<code>CHANGELOG.md</code>
					</a>{" "}
					de core.
				</p>
			</article>
		</>
	);
}
