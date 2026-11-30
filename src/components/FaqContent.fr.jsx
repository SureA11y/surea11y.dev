import React from "react";
import { CodeBlock } from "./design-system/core/CodeBlock.jsx";

const core = "https://github.com/SureA11y/core/blob/main";

export function FaqContent() {
	return (
		<>
			<article>
				<h2 id="results-changed-1-18">« Mes résultats ont changé après la mise à jour vers core 1.18 »</h2>
				<p>
					La 1.18 ajoute cinq règles qui posent des questions, transforme quelques échecs en
					questions là où les éléments de la page ne permettent pas de trancher, et mesure davantage
					de ce que dessine un navigateur. Les changements les plus susceptibles de se voir dans un
					pipeline :
				</p>
				<ul>
					<li>
						<strong>De nouvelles questions, jamais de nouveaux échecs.</strong>{" "}
						<a href="/rules/form-group-name-present/">
							<code>form-group-name-present</code>
						</a>{" "}
						(1.3.1) pose une question sur les boutons radio et les cases à cocher qui partagent un
						nom sans se trouver dans un groupe nommé, et{" "}
						<a href="/rules/symbol-graphic-contrast/">
							<code>symbol-graphic-contrast</code>
						</a>{" "}
						(1.4.11) sur les symboles comme ★ en dessous de 3:1 ; les deux s’exécutent dans une
						analyse WCAG 2.2 AA.{" "}
						<a href="/rules/reflow-horizontal-scroll/">
							<code>reflow-horizontal-scroll</code>
						</a>{" "}
						(1.4.10) et{" "}
						<a href="/rules/resize-text-content-loss/">
							<code>resize-text-content-loss</code>
						</a>{" "}
						(1.4.4) ne s’appliquent qu’à une page mise en page à 320 ou 640 pixels CSS de large ou
						moins, dans un navigateur : une analyse à une largeur habituelle ne change donc pas
						(voir <a href="/help/known-limitations/">Limites connues</a>).{" "}
						<a href="/rules/link-name-quality-link-only/">
							<code>link-name-quality-link-only</code>
						</a>{" "}
						(2.4.9) ne s’exécute que dans une analyse qui vise AAA. Les cinq renvoient{" "}
						<code>cantTell</code>, certaines avec une tendance vers l’échec.
					</li>
					<li>
						<strong>Quelques échecs deviennent des questions.</strong> Une vidéo sans nom avec une
						image de présentation (
						<a href="/rules/video-poster-text-alternative-present/">
							<code>video-poster-text-alternative-present</code>
						</a>
						, dont les clés de message passent de <code>_fail</code> à <code>_cantTell</code>), et
						un élément de liste dont la liste a un rôle de landmark ou de structure qui remplace
						list, comme <code>&lt;ul role="navigation"&gt;</code> (
						<a href="/rules/listitem-parent-valid/">
							<code>listitem-parent-valid</code>
						</a>
						, toujours un échec sous un rôle de widget comme <code>tablist</code> ou{" "}
						<code>menu</code>). Les deux penchent vers l’échec.
					</li>
					<li>
						<strong>La taille des cibles mesure davantage, et exempte les contrôles natifs tels
						que les navigateurs les dessinent.</strong>{" "}
						<a href="/rules/target-size-minimum/">
							<code>target-size-minimum</code>
						</a>{" "}
						et{" "}
						<a href="/rules/target-size-enhanced/">
							<code>target-size-enhanced</code>
						</a>{" "}
						mesurent chaque widget interactif (case à cocher, combobox, option, curseur, onglet et
						autres), pas seulement les boutons et les liens : de nouveaux échecs peuvent donc
						apparaître. Un contrôle natif sans style bénéficie de l’exception de l’agent
						utilisateur : les réinitialisations courantes (normalize.css,{" "}
						<code>{"* { padding: 0 }"}</code>, Bootstrap Reboot) ne font plus échouer les listes de
						cases à cocher et de boutons radio ; un champ de texte doté de sa propre hauteur, ou une
						case à cocher redimensionnée hors de 12 à 16 pixels, le peut encore. Une cible fixe ou
						sticky n’est espacée que par rapport aux cibles qui se déplacent avec elle.
					</li>
					<li>
						<strong>Le contraste change à trois endroits.</strong> Un symbole monétaire à côté de
						ses chiffres (<code>&lt;span&gt;€&lt;/span&gt;45,00</code>) est jugé comme du texte, à
						4,5:1, par <code>contrast-minimum</code>. <code>aria-disabled</code> n’exempte le texte
						que sur un contrôle, un rôle de widget ou un élément focalisable, ou à l’intérieur de
						l’un d’eux ; sur un simple <code>&lt;span&gt;</code> ou <code>&lt;div&gt;</code>, il
						n’exempte rien. Sous jsdom, un texte SVG placé après une forme dessinée, et un texte
						sous un <code>::before</code> ou un <code>::after</code> positionné doté d’un
						arrière-plan, font l’objet d’une question (<code>contrast-computable</code>,{" "}
						<code>BACKGROUND_OVERLAP</code>) au lieu d’être mesurés d’après une géométrie devinée ;
						Chromium ne change pas.
					</li>
					<li>
						<strong>Les petits tableaux sont vérifiés.</strong>{" "}
						<a href="/rules/td-has-header/">
							<code>td-has-header</code>
						</a>{" "}
						vérifie les tableaux à partir de 2 cellules sur 2, là où elle ne regardait que ceux de
						4 sur 4 ou plus : un petit tableau sans cellule d’en-tête fait l’objet d’une question,
						et une cellule de données laissée sans en-tête dans un tableau qui en a échoue.
					</li>
					<li>
						<strong>Certains constats passent à une autre règle ou à un autre code.</strong>{" "}
						<code>button-name-present</code> laisse un <code>&lt;button role="tab"&gt;</code>, ou un
						autre rôle nommé, à la règle de ce rôle, qui est donc signalé une seule fois.{" "}
						<code>aria-prohibited-attr</code> nomme le rôle d’un <code>&lt;p&gt;</code>, d’un{" "}
						<code>&lt;strong&gt;</code> et d’éléments semblables (<code>ARIA_ATTR_PROHIBITED</code>,
						sans tendance) : une entrée de baseline écrite avec <code>leanFail: true</code> pour
						l’ancien code est donc périmée. Deux codes sont scindés selon la cause (
						<code>MARQUEE_STOPS_ONLY_ON_HOVER</code> de <code>deprecated-elements-not-used</code>,{" "}
						<code>placeholderTitle</code> de <code>page-title-patterns</code>), et une baseline de
						la 1.17 correspond toujours aux constats déplacés (voir{" "}
						<a href="#baseline-after-upgrade">l’entrée ci-dessous</a>).
					</li>
					<li>
						<strong>Les zones exclues servent de contexte.</strong> <code>heading-order</code>,{" "}
						<code>page-has-heading-one</code>, <code>landmark-one-main</code> et{" "}
						<code>bypass-blocks-present</code> lisent les titres et le landmark principal d’une zone
						écartée avec <code>excludeSelectors</code> : exclure l’en-tête d’un site n’invente donc
						plus un <code>&lt;h1&gt;</code> manquant ni un niveau sauté.
					</li>
					<li>
						<strong>Une occurrence marquée <code>pass</code> compte comme telle.</strong>{" "}
						<code>occurrenceOutcome()</code> renvoie <code>'pass'</code> pour elle, y compris dans
						une vérification en échec : SARIF, JUnit, le rapport HTML et les baselines ne la
						comptent plus comme un échec. Un <code>switch</code> exhaustif sur cette valeur a besoin
						d’un cas <code>'pass'</code>.
					</li>
					<li>
						<strong>Des packs conçus pour la 1.17 peuvent être ignorés.</strong> Un pack dont la
						plage <code>core</code> exclut la 1.18, comme <code>~1.17.0</code>, est ignoré, et{" "}
						<code>skippedPacks</code> dit pourquoi (voir{" "}
						<a href="#pack-did-not-run">l’entrée ci-dessous</a>) : le{" "}
						<a href="/configuration/packs/#en-301-549-pack">pack EN 301 549</a> a besoin de la
						1.5.0. Les API de pack expérimentales depuis la 1.16 sont désormais stables : un pack
						peut donc élargir sa plage à <code>^1.18.0</code>.
					</li>
					<li>
						<strong>Les frames ont plus de temps pour répondre.</strong>{" "}
						<code>runa11yCoreAcrossFrames</code> attend 2 secondes la réponse d’un frame enfant à
						son ping, et non plus 500 ms : un frame occupé n’est donc plus ignoré comme
						injoignable ; une page avec un contenu intégré qui ne répond jamais prend jusqu’à 1,5 s
						de plus par niveau de frames. Définissez <code>engineOptions.pingWaitTime</code> pour
						garder l’ancienne attente.
					</li>
					<li>
						<strong>Les messages écrivent les décimales comme leur langue</strong> : « 2,85:1 » en
						français, en allemand et en espagnol, « 2.85:1 » en anglais et en japonais. Un test qui
						compare le texte des messages doit être mis à jour ; <code>data.details</code> et{" "}
						<code>i18n.params</code> gardent les nombres tels qu’ils étaient (voir{" "}
						<a href="/configuration/locales/">Langues</a>).
					</li>
					<li>
						<strong>Les options sont vérifiées de plus près.</strong> Une liste{" "}
						<code>runOnly</code> vide, un filtre <code>rules</code> ou <code>tags</code> à côté de{" "}
						<code>runOnly</code>, ou un <code>timestamp</code> qui n’est pas une date ISO 8601
						donnent lieu à un avertissement, et sont refusés sous <code>strictOptions</code> (voir{" "}
						<a href="#invalid-engine-options">l’entrée ci-dessous</a>). Les valeurs que la 1.17
						acceptait fonctionnent toujours.
					</li>
					<li>
						<strong>La 1.18.1 modifie deux règles.</strong>{" "}
						<a href="/rules/p-as-heading/">
							<code>p-as-heading</code>
						</a>{" "}
						pose aussi une question sur une ligne en gras dans une page dont le corps de texte fait
						18px ou plus, lorsque la ligne n’est pas plus grande que le texte qui la suit, seulement
						plus grasse, comme certains thèmes composent <code>&lt;strong&gt;</code> ; la 1.18.0
						ne posait la question qu’en dessous de 18px.{" "}
						<a href="/rules/link-in-text-block/">
							<code>link-in-text-block</code>
						</a>{" "}
						compare un lien à son bloc de texte, l’ancêtre le plus proche disposé en bloc, et non à
						un élément en ligne placé à côté. Un lien souligné à côté d’un{" "}
						<code>&lt;abbr&gt;</code> souligné n’échoue plus ; un lien sans style à côté d’un
						libellé en gras ou d’un span d’une autre couleur n’en est plus distingué, si bien que là
						où c’était la seule différence, il échoue désormais, ou donne lieu à une question à 3:1
						ou plus, là où il réussissait avant.
					</li>
					<li>
						<strong>La 1.18.2 lit le rognage par dépassement comme les navigateurs.</strong> Une
						boîte qui masque son dépassement ne rogne que ce qui est disposé à l’intérieur : une
						boîte en position absolue par rapport à une boîte extérieure, une boîte fixe et une
						boîte de dialogue modale y échappent, le dépassement sur une boîte en ligne ne rogne
						rien, un <code>&lt;svg&gt;</code> rogne ce qu’il dessine, et une boîte sans hauteur
						dessine toujours ce qui la dépasse. Cela touche la taille des cibles, le contraste, le
						reflow, l’espacement du texte, le redimensionnement du texte, le focus masqué et huit
						autres règles. Le contenu d’une cible que son propre dépassement masque ne compte plus
						dans sa taille, si bien qu’un bouton à icône est mesuré comme l’icône, et que certains
						échouent à{" "}
						<a href="/rules/target-size-minimum/">
							<code>target-size-minimum</code>
						</a>{" "}
						là où ils réussissaient ; un texte qui dépasse d’une boîte sans hauteur est vérifié pour
						le contraste ; et un paragraphe dans une boîte qui ne défile que verticalement échoue à{" "}
						<a href="/rules/avoid-inline-spacing/">
							<code>avoid-inline-spacing</code>
						</a>{" "}
						au lieu de donner lieu à une question.
					</li>
				</ul>
				<p>
					Nouveau, et sans rien changer tant que vous ne l’utilisez pas : un budget de temps pour
					une analyse (<code>engineOptions.timeBudgetMs</code>, qui liste ce qu’il n’a pas exécuté
					dans <code>notRun</code> et ne se lit jamais comme un succès) et un plafond sur les
					occurrences gardées par règle (<code>engineOptions.output.maxOccurrencesPerRule</code>,
					qui ne change aucun résultat), tous deux dans{" "}
					<a href="/configuration/engine-options/#a-time-budget-timebudgetms">Options du moteur</a> ; les
					bindings, la CLI (<a href="/getting-started/cli/#time-budget"><code>--time-budget</code></a>
					) et test-matchers les prennent en charge depuis la 1.7.0. Une page qui place des
					valeurs sur <code>Object.prototype</code> ne change plus une analyse (voir{" "}
					<a href="#page-builtins-broken">l’entrée ci-dessous</a>). Une analyse complète dans
					Chromium est environ 9 % plus lente qu’avec la 1.17.0, le coût des nouvelles
					vérifications, et le bundle pour navigateur passe de 1 829 à 2 088 Ko. La liste complète
					se trouve dans le{" "}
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
					Depuis la version 1.10.0, un <code>runOnly</code> passé sous forme de simple tableau ou
					de chaîne est lu comme des identifiants de règles ou comme des tags (voir{" "}
					<a href="/configuration/engine-options/"><code>ENGINE_OPTIONS.md</code></a>).
					Il lève une erreur dans deux cas :
				</p>
				<ul>
					<li>
						<strong>Une valeur qui ne désigne aucune règle ni aucun tag</strong>, en général une
						faute de frappe : <code>runOnly: ['img-alt-presnt']</code>. Vérifiez l’identifiant
						avec <code>getChecksCatalog()</code>. La casse n’y est pour rien : les identifiants de
						règles et les tags sont reconnus quelle que soit leur casse, donc{" "}
						<code>IMG-ALT-PRESENT</code> sélectionne <code>img-alt-present</code>.
					</li>
					<li>
						<strong>Des identifiants de règles et des tags dans un même tableau</strong> :{" "}
						<code>runOnly: ['img-alt-present', 'wcag2a']</code>. Utilisez la forme objet pour les
						combiner :
					</li>
				</ul>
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
					La forme objet, <code>{"{ includeRuleIds }"}</code>, <code>{"{ tags }"}</code> ou{" "}
					<code>{"{ type: 'tag', values }"}</code>, ainsi que{" "}
					<code>engineOptions.rules.include</code> / <code>.tags.include</code>, lèvent aussi une
					erreur, avec <code>code: 'INVALID_RUN_ONLY'</code>, quand aucune valeur de la liste ne
					désigne une règle ou un tag (<code>runOnly.tags: no tag named "wcag2.2aa".</code>).
					Auparavant, elles n’exécutaient aucune règle, ce qui se lit comme une analyse sans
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
					Avec le <code>includeMode: 'and'</code> par défaut, une sélection qui contient à la fois
					des tags et des identifiants de règles n’exécute que les règles qui correspondent aux
					deux. <code>.withTags('wcag2a').withRules('region')</code> n’exécute rien, puisque{" "}
					<code>region</code> est une bonne pratique sans tag <code>wcag2a</code>, et une analyse
					sans aucune règle n’a aucun échec. Le moteur affiche un avertissement dans la console de
					la page, qu’une exécution de tests ne montre pas, et ne lève{" "}
					<code>INVALID_RUN_ONLY</code> qu’avec <code>strictOptions</code>. Pour exécuter l’un ou
					l’autre, demandez-le : <code>.includeMode('or')</code> dans les bindings,{" "}
					<code>includeMode: 'or'</code> dans <code>runOnly</code> (ci-dessus), ou{" "}
					<code>--include-mode or</code> dans la <a href="/getting-started/cli/">CLI</a>. À partir
					de sa version 1.3.0, la CLI se termine avec le code <code>2</code> et cette suggestion
					quand les deux n’ont aucune règle en commun.
				</p>
				<p>
					Pour repérer avant l’exécution une sélection qui ne retient rien, vérifiez{" "}
					<code>plannedChecks()</code> sur le builder : les règles que l’analyse exécutera,
					calculées sans page (un chainable dans Cypress) :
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
					Les neuf tags de version et de niveau WCAG, de <code>wcag2a</code> à{" "}
					<code>wcag22aaa</code>, sont toujours reconnus, mais trois ne portent aucune règle :{" "}
					<code>wcag21aaa</code>, <code>wcag22a</code> et <code>wcag22aaa</code>, dont les
					critères n’ont aucune vérification automatisée. En nommer un à côté d’autres tags
					journalise cette ligne avec <code>console.info</code> : le reste de la liste s’exécute,
					et ces critères demandent une vérification manuelle. Passez{" "}
					<code>engineOptions.logUntestedWcag: false</code> pour l’omettre, ou sélectionnez plutôt
					par cible, ce qui ne nomme aucun tag :{" "}
					<code>{"runOnly: { wcag: { version: '2.2', level: 'AA' } }"}</code> (voir{" "}
					<a href="/configuration/engine-options/#selecting-by-wcag-target-runonlywcag">
						Sélectionner par cible WCAG
					</a>
					). Une liste composée uniquement de tels tags n’exécuterait rien : elle lève donc{" "}
					<code>INVALID_RUN_ONLY</code> avec la même explication.
				</p>
			</article>

			<article>
				<h2 id="invalid-wcag-target">
					« <code>runOnly.wcag.version must be …</code> » ou{" "}
					« <code>runOnly.bestPractices must be true or false …</code> »
				</h2>
				<p>
					<code>runOnly.wcag</code> accepte <code>{"{ version, level }"}</code>, avec pour{" "}
					<code>version</code> l’une des valeurs <code>'2.0'</code>, <code>'2.1'</code>,{" "}
					<code>'2.2'</code> (une chaîne : <code>2.2</code> sous forme de nombre est refusé) et
					pour <code>level</code> l’une des valeurs <code>'A'</code>, <code>'AA'</code>,{" "}
					<code>'AAA'</code> ; <code>runOnly.bestPractices</code> accepte <code>true</code> ou{" "}
					<code>false</code>. Toute autre valeur lève <code>INVALID_RUN_ONLY</code> en nommant le
					champ et la valeur, plutôt que d’exécuter une sélection que vous n’aviez pas voulue.
				</p>
			</article>

			<article>
				<h2 id="invalid-engine-options">
					« <code>engineOptions: unknown option "lcoale" (did you mean "locale"?)</code> », ou une
					analyse a levé <code>INVALID_ENGINE_OPTIONS</code>
				</h2>
				<p>
					Une clé d’option à une ou deux lettres près d’une clé connue, quelle que soit la casse,
					déclenche un avertissement et est ignorée : l’analyse s’exécute comme si elle n’était
					pas là, corrigez donc l’orthographe. Les autres clés inconnues restent silencieuses,
					puisqu’une règle personnalisée peut lire ses propres réglages dans{" "}
					<code>ctx.engineOptions</code>. Avec <code>engineOptions.strictOptions: true</code>,
					l’analyse lève plutôt une erreur, avec <code>code: 'INVALID_ENGINE_OPTIONS'</code>, pour
					toute clé que le moteur ne lit pas (clés imbriquées comprises) et pour une valeur de
					mauvais type ou hors de son ensemble, en nommant chacune avec la clé connue la plus
					proche ; la propriété <code>problems</code> de l’erreur les liste. Voir{" "}
					<a href="/configuration/engine-options/#catching-mistakes-in-the-options-strictoptions">
						Repérer les erreurs dans les options
					</a>
					.
				</p>
			</article>

			<article>
				<h2 id="custom-rule-rollup">
					« Ma règle personnalisée échoue, mais pas l’agrégat WCAG »
				</h2>
				<p>
					Une règle personnalisée compte dans l’agrégat WCAG (<code>rulesResults</code>) de chaque
					critère auquel elle est associée : donnez-lui <code>meta.wcagSc: ['1.1.1']</code>, ou
					une entrée WCAG dans <code>meta.normativeMappings</code>. Sans l’un ni l’autre, elle
					n’entre dans aucun agrégat. Une règle personnalisée qui ne s’est pas exécutée (listée
					dans <code>skippedCustomRules</code>) ne compte pas non plus. Une surcharge d’une règle
					intégrée ne compte que là où sa propre correspondance l’indique : si elle n’en déclare
					aucune, elle quitte les agrégats dans lesquels comptait la règle intégrée, et un
					avertissement (
					<code>customRules: "…" overrides a built-in rule but maps to none of the criteria of …</code>
					) les nomme ; donnez-lui les critères de la règle intégrée pour qu’elle y reste.
				</p>
			</article>

			<article>
				<h2 id="contextselector-matched-nothing">
					« Mon analyse ciblée renvoie <code>notApplicable</code> partout », ou « <code>contextSelector</code>{" "}
					a levé une erreur :{" "}
					<span lang="en">… is not a valid CSS selector</span> »
				</h2>
				<p>
					Depuis la version 1.10.0, un <code>contextSelector</code> qui ne correspond à aucun
					élément n’analyse rien, et un sélecteur que le navigateur ne sait pas interpréter lève
					une erreur (voir <a href="/configuration/engine-options/"><code>ENGINE_OPTIONS.md</code></a>).
				</p>
				<ul>
					<li>
						<strong>Tout est <code>notApplicable</code></strong> : regardez{" "}
						<code>result.contextMatch</code>. <code>elementCount: 0</code> signifie que le
						sélecteur n’a rien trouvé, donc que rien n’a été analysé : ce n’est pas un résultat
						sans erreur. <code>unmatchedSelectors</code> nomme le sélecteur. Vérifiez qu’il
						ne contient pas de faute de frappe, ou que l’élément est déjà sur la page au moment de
						l’analyse (un contenu rendu par un script après le chargement, par exemple).
					</li>
					<li>
						<strong>
							L’analyse a levé une erreur avec <code>code: 'INVALID_CONTEXT_SELECTOR'</code>
						</strong> : le sélecteur cité dans le message, et dans la propriété <code>selector</code> de
						l’erreur, n’est pas du CSS valide, par exemple <code>'#main['</code> ou un combinateur{" "}
						<code>&gt;&gt;&gt;</code>. Ou bien la portée n’est pas du tout un sélecteur, par exemple
						un élément ou un objet <code>{"{ include, exclude }"}</code>, et le message indique ce
						qui a été passé : passez un sélecteur qui correspond à l’élément, et les exclusions dans{" "}
						<code>engineOptions.excludeSelectors</code>.
					</li>
				</ul>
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
					s’appuie (<code>Array.prototype.filter</code>, <code>Map</code>,{" "}
					<code>JSON.stringify</code> et d’autres, ou un accesseur placé sur{" "}
					<code>Object.prototype</code>), si bien qu’une analyse de cette page pourrait donner un
					résultat qui paraît correct et qui est faux. Le message de l’erreur et sa liste{" "}
					<code>broken</code> nomment chacun d’eux ; la liste est vide quand un objet natif est
					cassé au point que la vérification elle-même a levé une erreur. Analysez la page avant que ses scripts ne les
					modifient (injectez le bundle plus tôt, ou analysez un build sans le script en cause).
					Voir <a href="/help/known-limitations/">Limites connues</a>.
				</p>
				<p>
					Quand <code>broken</code> ne contient que <code>Array.from</code>, la page l’a remplacé
					(Prototype et MooTools le font) et une règle de pack ou personnalisée de l’analyse
					l’utilise : les règles propres à core ne l’utilisent plus depuis la 1.16. Écrivez cette
					règle avec la syntaxe de décomposition (<code>[...x]</code>,{" "}
					<code>[...x].map(f)</code>), ou laissez-la hors de la sélection. Le{" "}
					<a href="/configuration/packs/#wai-aria-pack">pack WAI-ARIA</a> le faisait jusqu’à sa
					version 1.0.2 : mettez-le à jour.
				</p>
				<p>
					Une simple valeur qu’un script a placée sur <code>Object.prototype</code> (
					<code>Object.prototype.type = 'x'</code>, en lecture seule ou non) n’arrête pas
					l’analyse, depuis core 1.18 : le moteur définit les clés qu’il pose sur ses propres objets
					au lieu de les affecter, et lit ses options, les résultats des règles et les
					enregistrements dont dépendent les résultats comme ses propres clés, si bien qu’une telle
					valeur ne les change pas. Tous les enregistrements internes ne sont pas encore lus ainsi :
					une valeur portant un tel nom peut donc encore changer un résultat ; les noms dont on sait
					qu’ils en ont changé un sont testés dans jsdom et dans Chromium. Une valeur sur une
					propriété dont héritent les objets DOM de la page (<code>disabled</code>,{" "}
					<code>getAttribute</code>) change ces objets, et le moteur les lit tels que la page les a
					laissés. L’analyse ne modifie jamais <code>Object.prototype</code> non plus : le code de
					la page qui s’exécute pendant l’analyse (un gestionnaire de focus) le voit tel que la page
					l’a laissé. Un accesseur placé là qui lève une erreur ou donne une valeur arrête toujours
					l’analyse, comme ci-dessus.
				</p>
			</article>

			<article>
				<h2 id="scan-never-returns">« Mon analyse ne se termine jamais »</h2>
				<p>
					Quelque chose dans la page bloque l’analyse : un getter ou un script qui ne rend jamais
					la main, ou une boucle dans un pack ou une règle personnalisée. Rien à l’intérieur de la
					page ne peut arrêter une analyse une fois lancée : placez donc la limite de temps là où
					vous la lancez, et abandonnez l’onglet quand elle est dépassée.{" "}
					<a href="/getting-started/standalone/#a-time-limit-on-a-scan">Autonome</a> montre
					comment faire avec Playwright et Puppeteer ; dans jsdom, exécutez l’analyse dans un
					worker thread ou un processus enfant.
				</p>
			</article>

			<article>
				<h2 id="scan-time">« Une analyse prend plus de temps après une mise à jour »</h2>
				<p>
					L’essentiel du temps d’une analyse est consacré au calcul des styles et de la mise en page
					dans le navigateur : il dépend donc de la page, de la machine et du navigateur autant que du
					moteur. Une version peut tout de même le modifier : une règle qui vérifie désormais une plus
					grande partie de la page coûte davantage, et le <a href={`${core}/CHANGELOG.md`}><code>CHANGELOG.md</code></a> de core
					indique quand une version change le coût d’une règle. <a href={`${core}/docs/PERFORMANCE.md`}><code>PERFORMANCE.md</code></a>,
					sur GitHub, consigne la durée d’une analyse version après version, en proportion d’une
					version antérieure sur les mêmes pages, ainsi que la façon dont elle est mesurée. Une règle
					plus lente qui trouve davantage paie peut-être ce qu’elle trouve désormais ; une règle plus
					lente avec les mêmes résultats est une régression qui mérite d’être <a href="https://github.com/SureA11y/core/issues">signalée</a>.
				</p>
				<p>
					Une analyse de plusieurs profils à la fois (<code>profile: ['wcag22-aa', 'wai-aria-1.2']</code>)
					analyse la page une fois par profil : elle dure donc à peu près autant que ce nombre
					d’analyses.
				</p>
			</article>

			<article>
				<h2 id="profile-not-run">
					« Un profil ne s’est pas exécuté », ou <code>engine.profilesNotRun</code> n’est pas vide
				</h2>
				<p>
					Dans une analyse de plusieurs profils, un profil qui n’a pas pu s’exécuter est listé dans{" "}
					<code>engine.profilesNotRun</code> avec sa raison, et les autres s’exécutent quand même :{" "}
					<code>unknown-profile</code> (profil inexistant : le profil d’un pack a besoin de son pack
					dans <code>packs</code>), <code>pack-skipped</code> (son pack ne s’est pas exécuté, voir{" "}
					<a href="#pack-did-not-run">l’entrée ci-dessous</a>) ou{" "}
					<code>overridden-by-selection</code> (une inclusion <code>runOnly</code>, ou des
					identifiants de règle ou des tags dans <code>engineOptions</code>, a choisi les règles à
					sa place, pour chaque profil). Une telle analyse a jugé moins que ce qui lui était
					demandé : SARIF et JUnit signalent donc une erreur, sauf avec{" "}
					<code>allowProfilesNotRun: true</code>, la CLI se termine avec le code <code>2</code>,
					sauf avec <code>--allow-profiles-not-run</code>, les bindings signalent une lacune{" "}
					<code>'profile-not-run'</code>, et test-matchers fait échouer l’assertion. Voir{" "}
					<a href="/configuration/engine-options/#several-profiles">Options du moteur</a>.
				</p>
			</article>

			<article>
				<h2 id="pack-did-not-run">« Un pack ne s’est pas exécuté », ou <code>skippedPacks</code> n’est pas vide</h2>
				<p>
					Un pack dont la plage <code>core</code> exclut la version de core installée, qui n’est
					pas valide, ou qui n’est pas compatible avec core (un identifiant de règle hors de son
					espace de noms, une clé de dictionnaire que core possède déjà) est ignoré : l’analyse
					s’exécute sans lui, affiche un avertissement et le liste dans{" "}
					<code>result.skippedPacks</code> avec la raison ; avec <code>strictOptions</code>, elle
					lève une erreur. Dans une page, un pack nommé dans <code>engineOptions.packs</code>{" "}
					qu’aucun appel à <code>packScript</code> n’a enregistré, ou qui a été enregistré avec une
					autre version de core, est listé de la même façon. Les bindings le signalent comme une
					lacune <code>'pack-skipped'</code>, test-matchers fait échouer l’assertion, et la CLI
					se termine avec le code <code>2</code>. Installez le pack à côté de <code>@surea11y/core</code> et du
					paquet qui l’exécute, pour que les trois partagent une seule copie de core. Voir{" "}
					<a href="/configuration/packs/#when-a-pack-doesnt-run">Packs</a>.
				</p>
			</article>

			<article>
				<h2>« Ma règle personnalisée renvoie toujours <code>cantTell</code> sans raison claire »</h2>
				<p>
					Regardez d’abord le champ <code>error</code> du résultat : s’il indique{" "}
					<code>"&lt;something&gt; is not defined"</code>, votre <code>runInPage</code> fait
					référence à une variable extérieure au corps de la fonction (une <code>const</code> au
					niveau du module, un helper importé, tout ce qui n’est pas atteint via{" "}
					<code>ctx.*</code>). C’est un piège réel et courant : <code>runInPage</code> est
					sérialisé en texte source puis réévalué plus tard dans le contexte de la page, donc{" "}
					<strong>le build ne le détecte jamais, seule l’exécution de la règle le révèle</strong>,
					et l’échec ressemble à un résultat normal (quoique peu informatif), pas à un plantage.
					Voir <a href={`${core}/docs/RULE_AUTHORING.md`}><code>RULE_AUTHORING.md</code></a>{" "}
					§1.1 pour l’explication complète et la correction (déplacer la valeur dans{" "}
					<code>runInPage</code>, ou la faire passer par <code>ctx.rule</code>/<code>ctx.helpers</code>).
				</p>
			</article>

			<article>
				<h2>
					« Une règle dépendant de la géométrie (par exemple <code>target-size-minimum</code>)
					indique toujours <code>notApplicable</code> »
				</h2>
				<p>
					jsdom seul (sans vrai navigateur) n’implémente pas la mise en page CSS :{" "}
					<code>getBoundingClientRect()</code> renvoie toujours une géométrie nulle.{" "}
					<strong>Les règles qui ont besoin d’une vraie mise en page indiquent{" "}
					<code>notApplicable</code> sous jsdom plutôt que de deviner.</strong> Passez plutôt par
					un vrai navigateur (Puppeteer/Playwright, voir{" "}
					<a href={`${core}/docs/INTEGRATION.md`}><code>INTEGRATION.md</code></a>, <span lang="en">Pattern 2</span>)
					pour obtenir de vrais résultats de ces règles. Voir{" "}
					<a href="/help/known-limitations/"><code>LIMITATIONS.md</code></a>.
				</p>
			</article>

			<article>
				<h2 id="framed-page-rules">
					« Les règles de titre, de langue et de landmarks sont <code>notApplicable</code> dans une
					frame »
				</h2>
				<p>
					Depuis la 1.15, un document affiché dans une frame n’est pas une page à part entière :{" "}
					<code>page-title-present</code>, <code>page-title-patterns</code>,{" "}
					<code>html-lang-attr-present</code>, <code>meta-viewport-zoom-enabled</code>,{" "}
					<code>meta-viewport-large</code>, <code>region</code>,{" "}
					<code>bypass-blocks-present</code>, <code>landmark-one-main</code> et{" "}
					<code>page-has-heading-one</code> y sont <code>notApplicable</code>. C’est la page autour
					de la frame qui a le titre, la langue et les landmarks qu’utilisent les personnes, et un
					navigateur ignore le <code>&lt;meta&gt;</code> viewport d’un document affiché dans une
					frame. Un exécuteur de tests qui affiche la page testée dans une frame à lui définit{" "}
					<code>engineOptions.topLevelDocument: true</code> ;{" "}
					<a href="/getting-started/cypress/">@surea11y/cypress</a> 1.6.0 le fait pour vous. Voir{" "}
					<a href="/configuration/engine-options/">Options du moteur</a>.
				</p>
			</article>

			<article>
				<h2 id="web-component-canttell">
					« Un composant web revient en <code>cantTell</code> (<code>name_internals</code>) »
				</h2>
				<p>
					Un élément personnalisé qui se nomme, définit ses états ou se donne un rôle par un{" "}
					<code>ElementInternals</code> conservé dans un champ privé (<code>#internals</code>) est
					exposé par le navigateur, mais aucun script de la page ne peut le relire. Depuis la 1.12,
					le moteur lit les internals conservés dans une propriété (<code>_internals</code>,{" "}
					<code>internals</code>, …), et pose la question pour tout autre élément personnalisé
					défini sans nom lisible ni état requis (<code>name_internals</code>,{" "}
					<code>state_internals</code>) au lieu de le faire échouer.
				</p>
				<p>
					Pour que l’analyse puisse juger ces éléments, installez le hook des internals avant
					l’exécution des scripts de la page : <code>installInternalsHook()</code> dans chaque
					binding (sur la page ou le contexte dans{" "}
					<a href="/getting-started/playwright/">Playwright</a>, la page dans{" "}
					<a href="/getting-started/puppeteer/">Puppeteer</a>, le driver dans{" "}
					<a href="/getting-started/selenium/">Selenium</a>, le navigateur dans{" "}
					<a href="/getting-started/webdriverio/">WebdriverIO</a>, le fichier de support ou{" "}
					<code>onBeforeLoad</code> dans <a href="/getting-started/cypress/">Cypress</a>) et dans
					le fichier de configuration de{" "}
					<a href="/getting-started/test-matchers/">test-matchers</a>, ou{" "}
					<code>internalsHookScript()</code> de core pour une page à vous. La propriété{" "}
					<code>engine.environment.internalsHook</code> du résultat indique s’il s’est exécuté (
					<code>'early'</code> ou <code>'late'</code>). Le hook permet à n’importe quel script de
					la page de lire les internals de chaque composant : il est donc destiné aux exécutions de
					test et d’audit. Voir <a href="/help/known-limitations/">Limites connues</a>.
				</p>
			</article>

			<article>
				<h2>
					« Je ne vois que des occurrences <code>fail</code>/<code>cantTell</code> : où est la
					liste des éléments qui ont réussi ? »
				</h2>
				<p>
					<strong>Par conception, ce moteur n’énumère jamais les éléments qu’une règle a{" "}
					<em>validés</em>, seulement ceux qu’elle a signalés.</strong> Un{" "}
					<code>outcome: 'pass'</code> global pour une règle signifie « des cibles applicables
					existaient et aucune n’a été signalée », et <code>occurrences</code> vaut{" "}
					<code>[]</code>. Les règles de contraste font exception : leur <code>pass</code> porte
					une occurrence au <code>selector</code> vide qui décrit l’analyse (la quantité de texte
					éligible et calculable), et non un élément. Si vous devez savoir quels éléments précis ont été
					vérifiés et jugés corrects, cette information n’est pas exposée actuellement : voir{" "}
					<a href="/results-reports/output-schema/"><code>OUTPUT_SCHEMA.md</code></a>.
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
						<strong>L’élément est exclu de l’arbre d’accessibilité</strong> :{" "}
						<code>aria-hidden="true"</code>, <code>display: none</code>,{" "}
						<code>visibility: hidden</code>, <code>hidden</code>, ou un ancêtre{" "}
						<code>inert</code>. La plupart des règles ignorent le contenu déjà invisible pour les
						technologies d’assistance, car vérifier un élément masqué n’aurait pas de sens et
						pourrait produire un <code>fail</code> trompeur sur un contenu qu’aucun utilisateur ne
						rencontre. Certaines règles se soustraient explicitement à ce filtrage quand il
						n’aurait pas de sens (par exemple <code>no-autoplay-audio</code> : un audio masqué
						produit quand même du son) ; consultez le commentaire d’en-tête du fichier de la règle
						concernée (<code>@applicability</code>) dans <code>src/checks/</code>.
					</li>
					<li>
						<strong><code>excludeSelectors</code></strong> : si vous l’avez configuré
						(directement ou hérité d’une configuration partagée), vérifiez que l’élément en
						question n’y correspond pas. Rappelez-vous que cette option peut aussi être limitée à
						une seule règle via <code>engineOptions.rules[ruleId].excludeSelectors</code> (voir{" "}
						<a href="/configuration/engine-options/#rule-scoped-excludeselectors"><code>ENGINE_OPTIONS.md</code></a>){"\u00a0"}: si une règle censée se déclencher renvoie toujours{" "}
						<code>notApplicable</code>/<code>pass</code> pour un seul élément, vérifiez si cette
						règle a sa propre liste d’exclusion configurée, et pas seulement la liste globale.
					</li>
				</ol>
			</article>

			<article>
				<h2 id="why-criterion-canttell">
					« Toutes les vérifications renvoient <code>pass</code> : pourquoi chaque critère WCAG
					est-il <code>cantTell</code> ? »
				</h2>
				<p>
					Depuis la 1.14, une règle composite WCAG dans <code>rulesResults</code> ne renvoie{" "}
					<code>pass</code> que pour un critère dont les règles vérifient tout ce qu’il demande, et
					aucun critère n’est encore listé ainsi (<code>COMPLETE_CHECK</code> dans{" "}
					<code>src/coverage/complete-applicability.js</code>). Quand toutes les règles d’un critère
					renvoient <code>pass</code>, sa règle composite est <code>cantTell</code>, avec le{" "}
					<code>reasonCode</code> <code>composite.rollup.cantTell.partialCheck</code> : les parties
					que vérifient les règles sont respectées, et une personne vérifie le reste.{" "}
					<a href="/rules/html-lang-attr-present/"><code>html-lang-attr-present</code></a> constate
					que <code>{'<html lang="fr">'}</code> désigne une langue, pas que la page est en français.
					De même, un critère dont les règles n’ont rien trouvé n’est <code>notApplicable</code> que
					si elles trouvent tous les cas auxquels il s’applique, et sinon <code>cantTell</code>, avec{" "}
					<code>composite.rollup.cantTell.partialCoverage</code>. Une règle en échec fait toujours
					échouer son critère. Présentez-les comme « vérifications réussies, revue nécessaire » et
					« rien trouvé à vérifier », jamais comme réussis ; voir{" "}
					<a href="/conformance/wcag-mapping/#when-a-criterion-passes">Correspondance de conformité WCAG</a>.
				</p>
			</article>

			<article>
				<h2>« Une analyse sans échec signifie-t-elle que la page est conforme WCAG ? »</h2>
				<p>
					Non : voir <a href="/conformance/wcag-mapping/"><code>WCAG_CONFORMANCE.md</code></a>.{" "}
					<strong>
						Le <code>pass</code> d’une règle signifie que les vérifications exécutées sont revenues sans erreur
						sur la partie de la page qu’elles ont analysée.
					</strong>{" "}
					Une analyse limitée à une partie de la page, à certaines règles, ou exécutée sous jsdom
					vérifie moins qu’elle ne le pourrait. Une part non négligeable de WCAG exige un jugement humain
					(texte alternatif pertinent, messages d’erreur compréhensibles) ou des tests dynamiques
					que l’architecture de ce moteur ne permet pas du tout (pièges au clavier, redistribution
					du contenu en cas de zoom) : voir{" "}
					<a href="/help/known-limitations/"><code>LIMITATIONS.md</code></a> pour la liste
					explicite, volontairement non exhaustive. Ce qui reste revient à une personne, et les{" "}
					<a href="/conformance/procedures/">procédures de test</a> de core indiquent comment le
					vérifier, critère par critère.
				</p>
			</article>

			<article>
				<h2>« Dois-je traiter <code>cantTell</code> comme un échec ? »</h2>
				<p>
					<strong>Traitez-le comme « une personne doit regarder » : par conception, ce n’est ni une
					réussite ni un échec.</strong> Un choix courant consiste à consigner les résultats{" "}
					<code>cantTell</code> sans faire échouer la CI, car faire échouer un build sur quelque
					chose que le moteur n’a explicitement pas pu déterminer habitue les gens à ignorer le
					contrôle. Une équipe qui veut que chacun soit examiné avant une fusion peut au contraire
					bloquer sur eux ; dans les deux cas, gardez-les à part des échecs. Entre les deux, un build
					peut ne bloquer que sur les constats qui penchent vers l’échec, là où les indices de la page
					pointent vers un échec : <code>leanFailAs</code> dans les rapports{" "}
					<a href="/results-reports/junit-report/#options">JUnit</a> et{" "}
					<a href="/results-reports/sarif-report/#options">SARIF</a>, ou{" "}
					<code>leaningFailures(result)</code> (voir le{" "}
					<a href="/results-reports/output-schema/#leans">schéma de sortie</a>). Chaque constat{" "}
					<code>cantTell</code> d’une règle de core dit comment y répondre dans{" "}
					<code>howToCheck</code>. Voir <a href={`${core}/docs/POLICY.md`}><code>POLICY.md</code></a> si vous
					voulez modifier ce comportement (par exemple via un contrat de politique personnalisé),
					et{" "}
					<a href={`${core}/docs/INTEGRATION.md#ci-gating-a-build-on-the-result`}>
						<code>INTEGRATION.md</code>
					</a>{" "}
					pour un exemple concret de contrôle en CI.
				</p>
			</article>

			<article>
				<h2>« Que se passe-t-il si une langue n’est que partiellement traduite ? »</h2>
				<p>
					<strong>Les clés manquantes se replient sur l’anglais chaîne par chaîne (jamais de
					résultat vide ou cassé) : une langue partiellement traduite reste donc utilisable au
					lieu d’échouer.</strong> Voir <a href="/configuration/locales/"><code>I18N.md</code></a> pour
					le mécanisme et la couverture actuelle. La parité des clés est imposée par le build de
					core lui-même, pas espérée : toute clé anglaise nouvelle ou renommée est reportée dans
					chaque autre fichier de langue, avec le texte anglais jusqu’à ce que quelqu’un la
					traduise, si bien qu’une langue peut être en retard sur la formulation, jamais sur les
					clés.
				</p>
			</article>

			<article>
				<h2>
					« <code>runDomRulesInPage</code> ou <code>runa11yCoreInPage</code> : lequel me
					faut-il ? »
				</h2>
				<p>
					<code>runDomRulesInPage</code> si vous l’appelez directement dans le même processus
					Node (jsdom).{" "}
					<code>runa11yCoreInPage</code> si vous transmettez <em>la fonction elle-même</em> à un
					autre realm JS, presque toujours <code>page.evaluate</code> dans Puppeteer/Playwright,
					qui sérialise la fonction en texte source et la réexécute dans l’onglet du navigateur
					(qui n’a pas accès à la portée de vos modules Node). Voir{" "}
					<a href={`${core}/docs/INTEGRATION.md`}><code>INTEGRATION.md</code></a> pour les deux
					patterns détaillés.
				</p>
			</article>

			<article>
				<h2 id="baseline-after-upgrade">
					« Après une mise à jour, ma baseline signale des constats connus comme nouveaux et leurs
					entrées comme obsolètes »
				</h2>
				<p>
					L’identité d’un constat comprend son code de raison, et la 1.14 a donné des codes à
					dix-sept règles qui n’en avaient pas et a scindé quelques codes selon la cause. Une
					baseline écrite par la 1.13 continue de correspondre à ces constats avec la 1.14.x, grâce
					à <code>src/baseline-moves.json</code>, mais pas avec la 1.15, qui a retiré ces
					déplacements : là, une entrée sous un ancien code est périmée et son constat est nouveau.
					Réécrivez les codes du fichier avec la 1.14.x grâce à <code>migrateBaselineEntries</code>{" "}
					de <code>@surea11y/core/baseline</code>, puis faites la mise à jour, ou régénérez-le avec
					la 1.15 et examinez le diff. La 1.15, la 1.16 et la 1.17 n’ont déplacé aucun code : une
					baseline écrite par la 1.14 continue donc de correspondre jusqu’à la 1.17. La 1.18 scinde
					deux codes selon la cause (<code>MARQUEE_STOPS_ONLY_ON_HOVER</code> de{" "}
					<code>deprecated-elements-not-used</code>, <code>placeholderTitle</code> de{" "}
					<code>page-title-patterns</code>) : une baseline écrite par la 1.17 continue de
					correspondre à ces constats avec la 1.18.x, et la 1.19 retire ces déplacements ;
					réécrivez-la ou régénérez-la donc avec la 1.18 avant d’aller plus loin. Un constat dont le
					résultat a changé avec la mise à jour est nouveau ou disparaît malgré tout, et le journal
					des modifications explique pourquoi. Voir <a href="/conformance/baseline/#upgrading">Baseline / allowlist</a>.
				</p>
			</article>

			<article>
				<h2 id="stylesheets-not-readable">
					« <code>css-orientation-lock</code> pose une question avec{" "}
					<code>STYLESHEETS_NOT_READABLE</code> »
				</h2>
				<p>
					Le script d’une page ne peut pas lire une feuille de style servie par une autre origine
					(un CDN, un service de polices) : les règles qui lisent le CSS ne peuvent donc pas savoir
					ce qu’elle contient. Donnez son texte à l’analyse dans{" "}
					<code>engineOptions.styleSheetTexts</code> : <code>preloadStyleSheets()</code>, ou{" "}
					<code>runa11yCoreInPageAsync</code> dans le bundle navigateur, récupère celles que le
					serveur partage, et un outil qui pilote le navigateur peut récupérer les autres depuis
					l’extérieur de la page. Voir « Style sheets from another origin » dans{" "}
					<a href={`${core}/docs/INTEGRATION.md#style-sheets-from-another-origin`}>
						<code>INTEGRATION.md</code>
					</a>
					, le guide d’intégration sur GitHub.
				</p>
			</article>

			<article>
				<h2 id="results-changed-1-17">« Mes résultats ont changé après la mise à jour vers core 1.17 »</h2>
				<p>
					La 1.17 ajoute quatre règles, fait correspondre certaines règles à davantage de critères
					et fait nommer aux messages la cause d’un constat. Pour le reste, les résultats et les
					codes de raison des règles existantes ne changent pas. Les changements les plus
					susceptibles de se voir dans un pipeline :
				</p>
				<ul>
					<li>
						<strong>Une analyse WCAG 2.2 AA dans un navigateur pose une question sur 2.4.11.</strong>{" "}
						<a href="/rules/focus-not-obscured-minimum/">
							<code>focus-not-obscured-minimum</code>
						</a>{" "}
						pose une question (<code>cantTell</code>) sur une boîte fixe ou sticky, comme un
						en-tête, un pied de page ou un bandeau, derrière laquelle des éléments de l’ordre de
						tabulation peuvent recevoir le focus en étant masqués, et{" "}
						<a href="/rules/focus-not-obscured-enhanced/">
							<code>focus-not-obscured-enhanced</code>
						</a>{" "}
						fait de même pour 2.4.12 (AAA). Sous jsdom, les deux sont <code>notApplicable</code>.
						Une telle analyse prend environ 4 % de temps en plus dans Chromium (voir{" "}
						<a href="/help/known-limitations/">Limites connues</a> pour ce qu’elles laissent de
						côté).
					</li>
					<li>
						<strong>Une analyse qui exécute les règles AAA fait échouer les cibles de moins de
						44 px.</strong>{" "}
						<a href="/rules/target-size-enhanced/">
							<code>target-size-enhanced</code>
						</a>{" "}
						(2.5.5) s’exécute dans une analyse complète, sans cible WCAG, et sous une cible AAA. Un
						pipeline qui échoue sur tout <code>fail</code> d’une analyse complète peut voir de
						nouveaux échecs : analysez avec une cible, comme le profil <code>wcag22-aa</code>, pour
						ne juger que selon A et AA (voir{" "}
						<a href="/configuration/engine-options/">Options du moteur</a>). Avec les bonnes
						pratiques,{" "}
						<a href="/rules/page-zones-landmark/">
							<code>page-zones-landmark</code>
						</a>{" "}
						pose une question sur un en-tête, une navigation, une recherche ou un pied de page qui
						n’est pas son landmark.
					</li>
					<li>
						<strong>Certaines règles comptent pour davantage de critères.</strong>{" "}
						<code>css-focus-indicator-suppressed</code> correspond aussi à 1.4.11 et 2.4.13 : ses
						constats apparaissent donc désormais dans le résultat de 1.4.11 ;{" "}
						<code>focus-not-removed-by-script</code> correspond à 2.4.13, et quatre règles qui
						correspondent à 2.1.1 correspondent aussi à 2.1.3.
					</li>
					<li>
						<strong>Les messages nomment la cause première</strong> que trouvent les règles :
						pourquoi un élément n’a pas de nom (<code>data.details.nameCause</code>), une faute de
						frappe probable dans un rôle, un attribut ou une valeur{" "}
						<code>autocomplete</code>, ce qui masque un élément, le contraste dans un échec de{" "}
						<code>link-in-text-block</code>, ce qui sépare une cible de la réussite de{" "}
						<code>target-size-minimum</code>. Un test qui compare le texte des messages, ou la clé
						d’indication de <code>target-size-minimum</code> (désormais{" "}
						<code>_centerDistance</code> ou <code>_regionDistance</code>), doit être mis à jour.
					</li>
					<li>
						<strong>Quelques constats changent.</strong> <code>css-hidden-focus</code> tend vers
						l’échec lorsque l’élément est hors de vue et que rien de connu ne l’y ramène ;{" "}
						<code>aria-hidden-focus</code> fait échouer un élément focalisable remis en{" "}
						<code>visibility: visible</code> à l’intérieur d’une racine <code>aria-hidden</code>{" "}
						masquée ; <code>aria-conditional-attr</code> fait réussir une valeur{" "}
						<code>aria-invalid</code> hors de ses jetons ; <code>link-in-text-block</code> ne
						compte que le texte de la ligne même du lien.
					</li>
					<li>
						<strong>Les packs conçus pour la 1.16 peuvent être ignorés.</strong> Un pack qui
						utilise les API expérimentales de core n’accepte aucune version mineure ultérieure :
						une analyse avec la 1.17 l’ignore donc tant qu’il n’a pas de version pour la 1.17. Le{" "}
						<a href="/configuration/packs/#en-301-549-pack">pack EN 301 549</a> a besoin de la
						1.4.0. Et la 1.17 a supprimé quatre champs des lois d’une norme, pour lesquels un pack
						qui les a encore est refusé (voir <a href="/configuration/packs/#laws">Packs</a>).
					</li>
				</ul>
				<p>
					Nouveau, et sans rien changer tant que vous ne l’utilisez pas : un pack fondé sur un
					autre pack (<code>uses</code>, <code>surea11y-pack new --kind derived</code>),
					expérimental jusqu’à la 1.19.0 (
					<a href="/configuration/packs/#a-pack-built-on-another-pack">Packs</a>). Le bundle pour
					navigateur passe de 1 565 à 1 829 Ko, surtout à cause des nouveaux messages. La liste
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
				<ul>
					<li>
						<strong>Moins d’échecs de structure ARIA et HTML.</strong> Huit règles ARIA et les
						règles de structure HTML ne font plus échouer un critère là où seul WAI-ARIA ou le
						modèle de contenu HTML est enfreint : ces constats sont <code>cantTell</code>, avec
						l’incertitude <code>spec-only</code> et des étapes pour vérifier. Sont concernées :{" "}
						<a href="/rules/aria-role-name-present/"><code>aria-role-name-present</code></a> (grid,
						tree, radiogroup, meter, progressbar),{" "}
						<a href="/rules/dialog-name-present/"><code>dialog-name-present</code></a>,{" "}
						<a href="/rules/tooltip-name-present/"><code>tooltip-name-present</code></a>,{" "}
						<a href="/rules/aria-allowed-attr/"><code>aria-allowed-attr</code></a>,{" "}
						<a href="/rules/aria-valid-attr-value/"><code>aria-valid-attr-value</code></a> (sauf
						pour l’état, la valeur ou le focus d’un contrôle),{" "}
						<a href="/rules/aria-prohibited-attr/"><code>aria-prohibited-attr</code></a>,{" "}
						<a href="/rules/aria-roles-valid/"><code>aria-roles-valid</code></a> (sauf sur un
						élément focalisable), <a href="/rules/aria-owns-valid/"><code>aria-owns-valid</code></a>{" "}
						(un ancêtre ; elle n’est plus associée qu’au critère 1.3.1),{" "}
						<a href="/rules/list-children-valid/"><code>list-children-valid</code></a> et{" "}
						<a href="/rules/listitem-parent-valid/"><code>listitem-parent-valid</code></a> (sauf là
						où la page dessine l’élément de liste défectueux),{" "}
						<a href="/rules/definition-list-children-valid/"><code>definition-list-children-valid</code></a>,{" "}
						<a href="/rules/dlitem-parent-valid/"><code>dlitem-parent-valid</code></a> et{" "}
						<a href="/rules/nested-interactive-controls-absent/"><code>nested-interactive-controls-absent</code></a>{" "}
						(sauf à l’intérieur d’un contrôle aux enfants de présentation). Chaque constat garde son
						code de raison, si bien que les baselines correspondent toujours, mais un contrôle ou une
						agrégation que seuls ces constats faisaient échouer réussit désormais ou est{" "}
						<code>cantTell</code>. Pour juger les mêmes constats selon WAI-ARIA, où ils échouent,
						ajoutez le <a href="/configuration/packs/#wai-aria-pack">pack WAI-ARIA</a>.
					</li>
					<li>
						<strong>Un document affiché dans une frame n’est pas une page à part entière.</strong>{" "}
						Dans une frame, <code>page-title-present</code>, <code>html-lang-attr-present</code>,
						les règles de viewport, de contournement des blocs et de landmarks sont{" "}
						<code>notApplicable</code> (voir <a href="#framed-page-rules">l’entrée ci-dessus</a>).
						Une frame sous <code>aria-hidden</code> ou <code>inert</code> est lue comme telle, et une
						frame derrière une boîte de dialogue modale ouverte est laissée de côté.
					</li>
					<li>
						<strong>Les rôles suivent WAI-ARIA de plus près.</strong> <code>role="text"</code> ne
						nomme aucun rôle valide ; une image avec un rôle de présentation et un attribut ARIA
						global garde son rôle, et échoue à{" "}
						<a href="/rules/img-alt-present/"><code>img-alt-present</code></a> sans{" "}
						<code>alt</code> ; les quatre attributs globaux que WAI-ARIA 1.2 rend obsolètes ne
						rendent plus son rôle à un élément de présentation.
					</li>
					<li>
						<strong>Un niveau de titre sauté relève des bonnes pratiques</strong>, et non d’un échec
						au critère 1.3.1, dans les <a href="/conformance/procedures/">procédures de test</a>{" "}
						révisées, qui donnent aussi les étapes « Comment vérifier » de six nouvelles questions.
					</li>
					<li>
						<strong>Une baseline de la 1.13 doit d’abord être mise à jour.</strong> La 1.15 n’a
						déplacé aucun code de raison, et a retiré les déplacements de la 1.13 à la 1.14 (voir{" "}
						<a href="#baseline-after-upgrade">l’entrée ci-dessus</a>).
					</li>
				</ul>
				<p>
					Nouveau, et sans rien changer tant que vous ne l’utilisez pas : les analyses de plusieurs
					profils à la fois (
					<a href="/configuration/engine-options/#several-profiles">Options du moteur</a>), les
					profils <code>wcag22-a</code> et <code>wcag22-aaa</code>, les procédures de test pour
					évaluer à la main, et la section « Ce qui reste à vérifier par une personne » du rapport
					HTML. La liste complète se trouve dans le{" "}
					<a href={`${core}/CHANGELOG.md`}>
						<code>CHANGELOG.md</code>
					</a>{" "}
					de core.
				</p>
			</article>
		</>
	);
}
