import React from "react";
import { CodeBlock } from "./design-system/core/CodeBlock.jsx";

const core = "https://github.com/SureA11y/core/blob/main";

export function FaqContent() {
	return (
		<>
			<article>
				<h2 id="results-changed-1-22">« Mes résultats ont changé après la mise à jour vers core 1.22 »</h2>
				<p>Ce que vous pouvez remarquer, en commençant par ce qui change le plus :</p>
				<dl>
					<dt>Les liens de la même couleur que leur texte donnent lieu à une question</dt>
					<dd>
						<a href="/rules/link-in-text-block/"><code>link-in-text-block</code></a> ne met plus en échec un lien que rien ne distingue, pas même sa couleur. Elle pose une question, qui penche vers l’échec. Un lien d’une autre couleur sous 3:1 échoue toujours.
					</dd>
					<dt>De nouvelles questions sur les tableaux</dt>
					<dd>
						<a href="/rules/td-has-header/"><code>td-has-header</code></a> pose une question sur les données dont la seule cellule d’en-tête est vide, qui réussissaient auparavant. Elle en pose une aussi sur les tableaux avec des cellules fusionnées et sans en-têtes, qu’elle ignorait.
					</dd>
					<dt>Les liens soulignés sur une image n’échouent plus</dt>
					<dd>
						Un soulignement blanc sur une bannière sombre pouvait compter comme invisible dans <a href="/rules/link-in-text-block/"><code>link-in-text-block</code></a>. Les bordures et les outlines avaient le même problème.
					</dd>
					<dt>Une question sur les zones de texte</dt>
					<dd>
						<a href="/rules/aria-allowed-role/"><code>aria-allowed-role</code></a> pose une question sur un <code>&lt;textarea&gt;</code> dont le rôle n’est pas <code>textbox</code>. C’est une bonne pratique : elle ne s’exécute que sur demande.
					</dd>
					<dt>Si les échecs probables bloquent votre build</dt>
					<dd>
						Avec <code>leanFail</code>, les liens ci-dessus comptent comme nouveaux, et certaines questions sur les tableaux aussi, parfois.
					</dd>
					<dt>1.22.1 mesure le texte sur plusieurs couches d’arrière-plan</dt>
					<dd>
						Dans les navigateurs les plus récents (Chromium 159 et suivants, et le moteur de Safari), le texte sur plusieurs couches d’arrière-plan donnait lieu à une question. <a href="/rules/contrast-minimum/"><code>contrast-minimum</code></a> le mesure de nouveau : il peut donc réussir ou échouer. Les liens soulignés par un arrière-plan en sont un cas fréquent.
					</dd>
				</dl>
				<p>
					La liste complète est dans le <a href="https://github.com/SureA11y/core/blob/main/CHANGELOG.md">journal des modifications</a> de core. Pour une baseline enregistrée, voir <a href="#baseline-after-upgrade">l’entrée sur les baselines</a>.
				</p>
			</article>

			<article>
				<h2 id="results-changed-1-21">« Mes résultats ont changé après la mise à jour vers core 1.21 »</h2>
				<p>Ce que vous pouvez remarquer, en commençant par ce qui change le plus :</p>
				<dl>
					<dt>Les bonnes pratiques ne s’exécutent plus par défaut</dt>
					<dd>
						Une analyse qui ne choisit aucune règle les laisse de côté. Ajoutez <code>runOnly: {"{ bestPractices: true }"}</code> à côté de <code>wcag</code> ou d’un profil pour les garder. Pour toutes les règles, comme avant, utilisez <code>runOnly: {"{ tags: ['a11ycore'] }"}</code>.
					</dd>
					<dt>Dix-huit règles de bonnes pratiques échouent au lieu de poser une question</dt>
					<dd>
						La page elle-même montre le problème : un niveau de titre sauté (<a href="/rules/heading-order/"><code>heading-order</code></a>), aucun landmark <code>main</code>, deux bannières. Aucune ne correspond à un critère WCAG : les résultats WCAG ne changent donc pas.
					</dd>
					<dt>RGAA et RAWeb : mettez à jour le pack RGAA</dt>
					<dd>
						Avant de passer à core 1.21, mettez à jour <code>@surea11y/pack-rgaa</code> vers la 1.4.1 ou ultérieure. Les versions antérieures font échouer le critère 9.1 pour chaque niveau de titre sauté, ce que le référentiel laisse à l’appréciation d’une personne.
					</dd>
					<dt>Davantage de résultats de contraste</dt>
					<dd>
						Le texte sur un dégradé simple est mesuré : il réussit ou échoue quand toutes les couleurs du dégradé concordent, et donne lieu à une question sinon. Les règles de contraste listent jusqu’à 500 éléments au lieu de 50. Pour revenir à 50, sur toutes les règles, utilisez <code>output.maxOccurrencesPerRule: 50</code>.
					</dd>
					<dt>Une nouvelle question sur les soulignements peu visibles</dt>
					<dd>
						<a href="/rules/link-line-contrast/"><code>link-line-contrast</code></a> pose la question pour un lien que seul un soulignement ou une bordure sous 3:1 distingue de son texte. Elle n’échoue jamais.
					</dd>
					<dt>Certains échecs sont devenus des questions</dt>
					<dd>
						<a href="/rules/aria-prohibited-attr/"><code>aria-prohibited-attr</code></a>, <a href="/rules/label-in-name/"><code>label-in-name</code></a> et <a href="/rules/link-in-text-block/"><code>link-in-text-block</code></a> posent une question là où la page ne prouve pas de problème.
					</dd>
					<dt>La 1.21.1 mesure davantage de texte</dt>
					<dd>
						Trois sortes de texte donnaient lieu à une question : à côté d’une icône, dans une barre latérale fixe sous laquelle rien ne passe, ou avec une ombre qui le laisse à 7:1 ou plus. Les deux premières peuvent désormais réussir ou échouer. La troisième réussit.
					</dd>
					<dt>La 1.21.1 modifie trois règles</dt>
					<dd>
						<a href="/rules/table-th-has-data-cells/"><code>table-th-has-data-cells</code></a> échoue, au lieu de poser une question, quand toutes les cellules d’un en-tête en nomment d’autres. <a href="/rules/aria-allowed-attr/"><code>aria-allowed-attr</code></a> vérifie aussi les éléments de liste simples. <a href="/rules/css-hidden-focus/"><code>css-hidden-focus</code></a> pose une question sur un élément qui reste hors de vue alors que sa règle de focus le modifie.
					</dd>
				</dl>
				<p>
					La liste complète est dans le <a href="https://github.com/SureA11y/core/blob/main/CHANGELOG.md">journal des modifications</a> de core. Pour une baseline enregistrée, voir <a href="#baseline-after-upgrade">l’entrée sur les baselines</a>.
				</p>
			</article>

			<article>
				<h2 id="results-changed-1-20">« Mes résultats ont changé après la mise à jour vers core 1.20 »</h2>
				<p>
					La 1.20.0 attribue à chaque constat une gravité selon son impact sur une personne, et
					change la gravité par défaut de 59 règles. Les résultats restent les mêmes, sauf pour une
					règle ARIA. Avec la 1.20.1, les résultats sous jsdom 31 sont ceux d’un navigateur. Ce que
					vous pourriez remarquer :
				</p>
				<dl>
					<dt>Une gravité par constat</dt>
					<dd>
						Chaque constat en échec ou non tranché porte sa propre <code>severity</code>, et un{" "}
						<code>severityBasis</code> qui dit pourquoi. La gravité d’un résultat est la plus haute
						de ses constats ; sur une page, elle peut donc être inférieure à la gravité par défaut
						de sa règle. Chaque page de règle liste ses niveaux. Voir{" "}
						<a href="/results-reports/output-schema/#severity-per-finding">Une gravité par constat</a>.
					</dd>
					<dt>Nouvelles gravités par défaut pour 59 règles</dt>
					<dd>
						Chacune est désormais le niveau le plus haut que donnent ses critères. Vérifiez votre
						seuil de CI. Sur 1 737 pages de test, un seuil à <code>critical</code> fait échouer 75
						pages de plus, surtout pour des liens, des boutons et des éléments de menu sans nom.
					</dd>
					<dd>
						Un seuil à <code>serious</code> en fait échouer 243 de moins, surtout pour un titre de
						page manquant, désormais <code>moderate</code>. Un seuil à <code>moderate</code> en fait
						échouer 18 de moins. Quelques-uns des changements :
					</dd>
					<dd>
						<ul>
							<li>
								<code>button-name-present</code>, <code>link-name-present</code> et{" "}
								<code>menuitem-name-present</code> : de <code>serious</code> à{" "}
								<code>critical</code> ;
							</li>
							<li>
								<code>img-alt-quality</code> et <code>link-name-quality</code> : de{" "}
								<code>minor</code> à <code>serious</code> ;
							</li>
							<li>
								<code>page-title-present</code> et <code>iframe-name-present</code> : de{" "}
								<code>serious</code> à <code>moderate</code> ;
							</li>
							<li>
								<code>heading-order</code> : de <code>minor</code> à <code>moderate</code>.
							</li>
						</ul>
					</dd>
					<dt>Le contraste évalué selon les rapports de WCAG</dt>
					<dd>
						Un texte de 3:1 jusqu’à son seuil est <code>moderate</code>, sous 3:1{" "}
						<code>serious</code>. Un texte de <code>contrast-enhanced</code> qui atteint le rapport
						AA est <code>minor</code>. <code>contrast-minimum</code> et{" "}
						<code>contrast-enhanced</code> listent 50 constats au plus, et leur gravité prend le pire
						de tout ce qu’elles ont trouvé.
					</dd>
					<dt>
						<code>text-spacing-content-loss</code> dit ce qu’elle a coupé
					</dt>
					<dd>
						Un constat <code>TEXT_CLIPPED</code> porte <code>data.details.hiddenText</code>. Celui
						qui ne masque que la fin de son dernier mot est <code>moderate</code>. Un mot entier ou
						plus, un chiffre ou un symbole, ou tout le texte est <code>serious</code>.
					</dd>
					<dd>
						Un seuil à <code>serious</code> n’échoue donc plus sur une page dont les seuls échecs
						d’espacement du texte coupent des fins de mots. La règle y échoue toujours. Voir{" "}
						<a href="/rules/text-spacing-content-loss/">
							<code>text-spacing-content-loss</code>
						</a>
						.
					</dd>
					<dt>Le reste du contenu d’un radiogroup est une question</dt>
					<dd>
						Une image, un titre ou un lien à côté des boutons radio d’un{" "}
						<code>role="radiogroup"</code>, comme dans des cartes sélectionnables, échouait à{" "}
						<a href="/rules/aria-prohibited-children/">
							<code>aria-prohibited-children</code>
						</a>
						. WAI-ARIA 1.3 permet d’autres contenus dans un radiogroup ; c’est donc désormais{" "}
						<code>cantTell</code>, sous <code>ARIA_PROHIBITED_CHILD_RADIOGROUP</code>.
					</dd>
					<dd>
						Ses étapes vérifient que chaque bouton radio est toujours annoncé avec son libellé et sa
						place dans le groupe. Un radiogroup sans bouton radio échoue toujours à{" "}
						<code>aria-required-children</code>. Une baseline écrite par la 1.19 correspond toujours
						aux constats déplacés.
					</dd>
					<dt>Des seuils qui lisent chaque constat</dt>
					<dd>
						Avec la CLI 1.8.0, un nouvel échec sous <code>--baseline</code> et un échec probable sous{" "}
						<code>--fail-on-lean</code> comptent à leur propre gravité. Le résumé donne la gravité de
						chaque constat qui en a une propre, et sa raison. Voir{" "}
						<a href="/getting-started/cli/#failing-only-on-serious-problems">
							N’échouer que sur les problèmes graves
						</a>{" "}
						dans CLI.
					</dd>
					<dd>
						Les bindings et test-matchers en 2.1.0 marquent chaque constat d’un message d’échec selon
						sa propre gravité. C’est toujours la gravité de la règle qui décide si un test échoue.
					</dd>
					<dt>Packs</dt>
					<dd>
						Les <code>laws</code> d’une exigence sont stables : un pack qui les utilise peut donc
						déclarer une plage <code>^</code>. Une règle d’un pack peut donner à chacun de ses constats sa propre gravité, avec
						core 1.20 ou ultérieur. Le pack WAI-ARIA 1.2.0 requiert core 1.20. Voir{" "}
						<a href="/configuration/packs/#severity-levels">La gravité de chaque constat</a> dans
						Packs.
					</dd>
					<dt>La 1.20.1 rejoint un navigateur sous jsdom 31</dt>
					<dd>
						jsdom 31 calcule <code>var()</code>, <code>em</code>, <code>calc()</code>, les mots-clés de taille de police et les éléments flex comme un navigateur, et applique lui-même <code>@layer</code>, <code>@supports</code> et <code>@media</code>. Le moteur les lui laisse, si bien que <code>hidden md:block</code> de Tailwind n’est plus pris pour masqué. Sous jsdom 29, rien ne change. Voir <a href="/help/known-limitations/">Limites connues</a>.
					</dd>
					<dd>
						Une analyse sous jsdom 31 prend aussi beaucoup moins de temps. Une grande page de test est passée de 56 s à 6,7 s. Dans un fichier de setup jsdom, <code>{"liveRegionHookScript({ early: true })"}</code> observe le document dès le début, même si jsdom 31 déclenche <code>load</code> plus tard que jsdom 29.
					</dd>
					<dt>Les corrections mineures de la 1.20.1</dt>
					<dd>
						<ul>
							<li><code>contrast.rootCanvasFallback</code> est accepté dans une fenêtre qui ne calcule aucun style, comme une fenêtre fermée.</li>
							<li><code>engine.incomplete.timeBudgetMs</code> est le budget complet de l’analyse quand les règles manquent de temps après la récupération des feuilles de style de la page.</li>
							<li>Le bouton « Comment vérifier » du rapport HTML, fermé, mesure 24 px de haut, et la page des procédures ne défile plus horizontalement à 320 px.</li>
						</ul>
					</dd>
				</dl>
				<p>
					La liste complète, avec chaque règle dont la gravité a changé, se trouve dans le{" "}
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
					<dt>Depuis la 1.19</dt>
					<dd>
						La 1.20 scinde deux codes de <code>aria-prohibited-children</code> : un enfant d’un
						radiogroup qui n’est pas un bouton radio est <code>ARIA_PROHIBITED_CHILD_RADIOGROUP</code>.
						Une baseline écrite par la 1.19 continue de correspondre à ces constats avec la 1.20.x.
						La 1.21 retire ce déplacement : réécrivez-la ou régénérez-la donc avec la 1.20 avant
						d’aller plus loin.
					</dd>
					<dt>Depuis la 1.20</dt>
					<dd>
						La 1.21 déplace un code, sur <code>contrast-enhanced</code> : voir <a href="/conformance/baseline/#moves-by-release">Déplacements par version</a>. Une baseline écrite par la 1.20 continue de lui correspondre avec la 1.21.x. Les pages qui avaient plus de 50 constats de contraste signalent les autres comme nouveaux.
					</dd>
					<dt>Depuis la 1.21</dt>
					<dd>
						La 1.22 scinde un code de <code>link-in-text-block</code>, pour un lien de la couleur de son texte : voir <a href="/conformance/baseline/#moves-by-release">Déplacements par version</a>. Ce lien n’est plus un échec : son entrée devient donc obsolète et peut être retirée.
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
						dépendance peer, <code>^1.18.0</code> : ils analysent avec le core que votre projet
						installe. Un <code>package.json</code> qui liste core, comme chaque ligne d’installation de
						ce site, n’a rien à changer. npm et pnpm installent une dépendance peer manquante ; Yarn ne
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
