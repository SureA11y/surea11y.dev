import React from "react";
import engine from "../data/engine.generated.json";
import { CodeBlock } from "./design-system/core/CodeBlock.jsx";
import { DataTable } from "./design-system/data/DataTable.jsx";
import { Callout } from "./design-system/feedback/Callout.jsx";

const core = "https://github.com/SureA11y/core/blob/main";
const pack = "/configuration/packs/#en-301-549-pack";

const precedenceRows = [
	{
		id: "fail",
		condition: (
			<>
				Au moins un contributeur <code>fail</code>
			</>
		),
		outcome: <code>fail</code>,
	},
	{
		id: "canttell",
		condition: (
			<>
				Aucun <code>fail</code>, mais au moins un contributeur <code>cantTell</code>, ou un
				contributeur listé qui ne s’est pas exécuté du tout
			</>
		),
		outcome: <code>cantTell</code>,
	},
	{
		id: "na",
		condition: (
			<>
				Tous les contributeurs <code>notApplicable</code>, pour un critère dont les règles trouvent
				tous les cas auxquels il s’applique
			</>
		),
		outcome: <code>notApplicable</code>,
	},
	{
		id: "na-partial",
		condition: (
			<>
				Tous les contributeurs <code>notApplicable</code>, pour tout autre critère
			</>
		),
		outcome: (
			<>
				<code>cantTell</code> (<code>composite.rollup.cantTell.partialCoverage</code>)
			</>
		),
	},
	{
		id: "pass",
		condition: "Sinon (tous exécutés, aucun fail/cantTell, pas tous N/A), pour un critère dont les règles vérifient tout ce qu’il demande",
		outcome: <code>pass</code>,
	},
	{
		id: "pass-partial",
		condition: "Sinon, pour tout autre critère",
		outcome: (
			<>
				<code>cantTell</code> (<code>composite.rollup.cantTell.partialCheck</code>)
			</>
		),
	},
];

export function WcagMappingContent() {
	return (
		<>
			<p>
				Comment les résultats de chaque règle se rapportent à un critère de succès (CS) WCAG, et ce
				que surea11y peut et ne peut pas vous dire sur la conformité globale.
			</p>

			<h2>Les trois couches</h2>
			<dl>
				<dt>Règles atomiques (<code>checksResults[]</code>)</dt>
				<dd>
					Chacune porte une seule décision normative, par exemple « cet <code>&lt;img&gt;</code>{" "}
					a-t-il un attribut <code>alt</code> ». Le <a href="/rules/">catalogue des règles</a> les
					liste toutes.
				</dd>
				<dt>Facettes</dt>
				<dd>
					Un CS WCAG est généralement plus vaste que ce qu’une seule règle peut trancher de façon
					déterministe. En interne, chaque CS est découpé en « facettes » nommées, suivies dans{" "}
					<code>src/coverage/wcag-facets.js</code>. Par exemple, 1.1.1 Contenu non textuel a des
					facettes comme <code>img-alt-attr-present</code>, <code>text-alternative-quality</code> et{" "}
					<code>decorative-null</code>.
				</dd>
				<dt>Règles composites (agrégation par CS WCAG) (<code>rulesResults[]</code>)</dt>
				<dd>
					Un agrégat généré de toutes les règles atomiques associées à un CS. Il vous donne un
					verdict pass/fail/cantTell/notApplicable par CS, au lieu d’agréger vous-même des dizaines
					de résultats atomiques. Voir{" "}
					<a href={`${core}/docs/RULE_CATALOG.md#composite-wcag-sc-rollup-rules-${engine.composites}`}>
						la liste complète
					</a>{" "}
					(par exemple, <code>wcag-1.1.1-non-text-content</code> agrège 21 règles atomiques).
				</dd>
			</dl>
			<p>Chaque facette est marquée selon la part qu’en tranchent les règles :</p>
			<dl>
				<dt><code>full</code></dt>
				<dd>Une règle la tranche avec un haut niveau de confiance.</dd>
				<dt><code>partial</code></dt>
				<dd>Une règle en tranche <em>une partie</em> ; voir les notes de périmètre de chaque règle.</dd>
				<dt><code>manual</code></dt>
				<dd>Aucune heuristique automatisée sûre n’existe.</dd>
			</dl>
			<p>
				Lancez <code>npm run coverage</code> pour régénérer <code>coverage/coverage-report.md</code>,
				le détail des facettes par CS. Chaque facette d’un critère qu’évalue une règle a aussi une
				procédure : la façon dont une personne l’évalue à la main (core 1.15.0 et ultérieur). Voir{" "}
				<a href="/conformance/procedures/">Procédures de test</a>.
			</p>

			<h2>Comment le résultat d’une règle composite est calculé</h2>
			<p>Une priorité déterministe, évaluée sur les contributeurs atomiques de la règle composite :</p>
			<DataTable
				caption="Priorité des résultats composites"
				rowKey="id"
				columns={[
					{ key: "condition", label: "Condition", wrap: true, width: "75%" },
					{ key: "outcome", label: "Résultat composite", width: "25%" },
				]}
				rows={precedenceRows}
			/>
			<h3 id="when-a-criterion-passes">Quand un critère est satisfait, et quand il est non applicable</h3>
			<p>
				Un critère n’est satisfait que si ses règles vérifient tout ce qu’il demande, comme les WCAG
				ne le tiennent pour satisfait que s’il l’est entièrement (core 1.14 et ultérieur). Des règles
				qui renvoient toutes <code>pass</code> disent seulement que les parties qu’elles vérifient
				sont respectées.
			</p>
			<ul>
				<li>
					<a href="/rules/html-lang-attr-present/"><code>html-lang-attr-present</code></a> constate
					que <code>{'<html lang="fr">'}</code> désigne une langue, pas que la page est en français
					(3.1.1).
				</li>
				<li>
					<a href="/rules/page-title-present/"><code>page-title-present</code></a> constate que la
					page a un titre, pas qu’il décrit la page (2.4.2).
				</li>
			</ul>
			<p>
				Un tel critère est <code>cantTell</code>, avec le code de raison{" "}
				<code>composite.rollup.cantTell.partialCheck</code>. Le{" "}
				<a href="/results-reports/html-report/">rapport HTML</a> indique qu’il a été vérifié en
				partie (« Vérifié en partie ») : une personne vérifie le reste.
			</p>
			<p>
				Les critères que leurs règles vérifient entièrement sont listés dans{" "}
				<code>src/coverage/complete-applicability.js</code> (<code>COMPLETE_CHECK</code>), chacun
				avec sa raison. Il n’y en a encore aucun. Chacun demande quelque chose que les règles ne
				voient pas : si une alternative textuelle, un libellé, un titre ou le texte d’un lien dit ce
				qu’il faut, ou comment un contenu qu’un script dessine ou modifie y répond.{" "}
				<strong>Aucune règle composite WCAG ne renvoie donc encore <code>pass</code>.</strong>
			</p>
			<p>
				De même, un critère n’est <code>notApplicable</code> que si ses règles trouvent tous les cas
				auxquels il s’applique :
			</p>
			<ul>
				<li>les liens, pour 2.4.4 et 2.4.9 ;</li>
				<li>les éléments focalisables, pour 2.4.3 et 2.4.7 ;</li>
				<li>les composants munis d’un libellé, pour 2.5.3 ;</li>
				<li>le balisage, pour 4.1.1.</li>
			</ul>
			<p>
				Les champs de formulaire (1.3.5, 3.3.2) et les cibles de pointeur (2.5.8) ne figurent pas
				dans cette liste. Un champ construit avec un rôle ARIA, un champ sans{" "}
				<code>autocomplete</code> ou un élément qui n’est une cible que par un script peuvent se
				trouver sur une page où ces règles n’ont rien trouvé.
			</p>
			<p>
				Pour tout autre critère, des règles qui n’ont rien trouvé disent seulement que les cas
				qu’elles cherchent sont absents. Un script qui redirige après un délai est une limite de
				temps (2.2.1) sans <code>{'<meta http-equiv="refresh">'}</code>. Un passage dans une autre
				langue (3.1.2) n’a pas forcément de <code>lang</code>.
			</p>
			<p>
				Dans les termes de WCAG-EM, « absent » suppose d’avoir regardé partout où le contenu
				pourrait se trouver. Un tel critère est donc <code>cantTell</code>, avec le code de raison{" "}
				<code>composite.rollup.cantTell.partialCoverage</code>.
			</p>

			<h3 id="reading-a-composite">Lire une règle composite</h3>
			<p>
				<strong>Un <code>fail</code> composite est une violation réelle et déterministe. Un{" "}
				<code>cantTell</code> composite dont tous les contributeurs ont renvoyé <code>pass</code> (
				<code>partialCheck</code>) dit que toutes les vérifications automatisées de ce critère sont
				revenues sans problème, et que le reste revient à une personne.</strong>
			</p>
			<p>
				Ce n’est pas à lui seul une déclaration de conformité. Le tableau des facettes (
				<code>coverage-report.md</code>) montre quelles parties de chaque critère ont une couverture
				automatisée, et lesquelles une personne vérifie. Présentez-les comme « vérifications
				réussies, revue nécessaire » et « rien trouvé à vérifier », jamais comme réussis.
			</p>
			<p>
				Le tableau <code>data.details.contributors</code> d’une règle composite liste chaque règle
				atomique et son résultat individuel (voir{" "}
				<a href="/results-reports/output-schema/">Schéma de sortie</a>). Servez-vous-en pour voir
				précisément quelles facettes ont conduit à un <code>fail</code> ou un <code>cantTell</code>,
				plutôt que de traiter la règle composite comme une boîte noire.
			</p>

			<h3 id="custom-and-pack-rules-in-a-composite">Règles personnalisées et de pack dans une règle composite</h3>
			<p>
				Une règle personnalisée (<code>engineOptions.customRules</code>) ou une règle d’un{" "}
				<a href="/configuration/packs/">pack</a> qui s’est exécutée compte dans la règle composite
				de chaque critère auquel elle est associée, comme une règle intégrée. Elle y est associée
				par <code>meta.wcagSc</code> ou par une entrée WCAG dans{" "}
				<code>meta.normativeMappings</code>. Si elle échoue, la règle composite échoue.
			</p>
			<p>
				La règle composite marque une règle personnalisée <code>custom: true</code> parmi ses
				contributeurs et la liste dans <code>data.details.customChecksIds</code>, puisque les règles
				personnalisées ne sont pas vérifiées par rapport aux spécifications comme le sont les règles
				intégrées.
			</p>
			<p>
				Une surcharge d’une règle intégrée compte là où sa propre correspondance l’indique : à la
				place de la règle intégrée quand elle est associée à ce critère, nulle part quand elle n’est
				associée à aucun (avec un avertissement).
			</p>

			<h3 id="scans-that-name-rules">Analyses qui nomment des règles</h3>
			<p>
				Une analyse peut nommer des règles plutôt que des critères : par identifiant (
				<code>{"includeRuleIds: ['link-name-present']"}</code>), par un tag qui n’est pas un tag
				WCAG, par <code>optInRules</code>, ou en tant que bonnes pratiques. Elle obtient aussi les
				règles composites des critères que ces règles vérifient. Un tag de critère comme{" "}
				<code>wcag244</code> rapporte ce seul critère. Voir{" "}
				<a href="/configuration/engine-options/#which-criteria-a-scan-reports">Les critères que rapporte une analyse</a>.
			</p>
			<p>
				Le tableau ci-dessus les tranche. Une règle qui échoue fait échouer le critère. Les règles
				que l’analyse n’a pas sélectionnées sont des contributeurs qui ne se sont pas exécutés : le
				critère est donc au mieux <code>cantTell</code>, vérifié en partie.
			</p>
			<ul>
				<li>
					Le <code>reasonCode</code> est <code>composite.rollup.cantTell.notSelectedChild</code>.
				</li>
				<li>Chacun de ces contributeurs est marqué <code>notSelected: true</code>.</li>
				<li>
					Le <a href="/results-reports/html-report/">rapport HTML</a> affiche « Vérifié en partie ».
				</li>
			</ul>

			<h2>Cibler un niveau de conformité (A / AA / AAA)</h2>
			<p>Nommez la version et le niveau WCAG dans <code>runOnly.wcag</code> :</p>
			<CodeBlock
				lang="js"
				lines={[
					"// WCAG 2.2 Level A and AA:",
					"runDomRulesInPage(url, null, {}, { wcag: { version: '2.2', level: 'AA' } });",
					"",
					"// The same, and the best-practice rules, which test no WCAG criterion:",
					"runDomRulesInPage(url, null, {}, { wcag: { version: '2.2', level: 'AA' }, bestPractices: true });",
				]}
			/>
			<p>
				Une cible exécute les règles de chaque critère en vigueur dans cette version à ce niveau et
				en dessous. Elle suit le niveau de chaque critère dans cette version (
				<code>WCAG_CRITERIA</code> dans <code>@surea11y/core/wcag</code>). 4.1.1 Analyse syntaxique
				fait donc partie des cibles 2.0 et 2.1, et non des cibles 2.2.
			</p>
			<p>
				Une cible fixe aussi la version WCAG de l’exécution et le niveau des agrégations rapportées.
				Voir{" "}
				<a href="/configuration/engine-options/#selecting-by-wcag-target-runonlywcag">Sélectionner par cible WCAG</a>.
			</p>
			<p>
				Chaque entrée de <code>WCAG_CRITERIA</code> a aussi l’<code>id</code> que le W3C donne au
				critère dans WCAG 2.2 (<code>non-text-content</code>). Chaque correspondance WCAG que porte
				une règle renvoie, pour 2.1 et 2.2 :
			</p>
			<ul>
				<li>à la section de son critère dans la Recommandation de cette version (<code>url</code>) ;</li>
				<li>
					à son document <span lang="en">Understanding</span> (<code>understandingUrl</code>).
				</li>
			</ul>
			<p>
				Les reporters utilisent le document <span lang="en">Understanding</span> comme lien d’aide
				d’une règle quand la règle n’en a pas de propre.
			</p>

			<h3 id="with-tags">Avec des tags</h3>
			<p>
				Les mêmes cibles peuvent s’écrire avec des tags de niveau, dans <code>runOnly.tags</code>{" "}
				(ou <code>engineOptions.tags.include</code>) :
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"// WCAG 2.0 A and AA. Both tags are required: they are not cumulative.",
					"runDomRulesInPage(url, null, {}, { tags: ['wcag2a', 'wcag2aa'] });",
				]}
			/>
			<p>
				<strong>Les tags de niveau ne s’emboîtent pas, et c’est l’erreur la plus facile à faire
				ici.</strong> Une règle porte un tag de niveau par critère de succès auquel elle correspond,
				et rien de plus. Une règle associée uniquement à un critère AA porte le tag{" "}
				<code>wcag2aa</code> et <em>pas</em> <code>wcag2a</code>.
			</p>
			<p>
				Demander <code>{"{ tags: ['wcag2aa'] }"}</code> seul exécute donc les 12 règles associées à
				un critère AA de la version 2.0, et non les 107 qui constituent une cible A + AA en 2.0.
				Listez chaque niveau que vous visez, ou utilisez <code>runOnly.wcag</code>, qui n’a pas ce
				problème.
			</p>
			<p>
				<code>engineOptions.profile</code> le fait aussi pour vous : <code>wcag20-aa</code>,{" "}
				<code>wcag21-aa</code>, <code>wcag22-aa</code> et les autres versions et niveaux WCAG. Voir{" "}
				<a href="/configuration/engine-options/#conformance-profiles">Profils de conformité</a>.
			</p>
			<p>
				Il en va de même d’une version des WCAG à l’autre : un critère introduit en 2.1 ou 2.2 ne
				porte que le tag de sa version d’origine. Une cible de conformité complète est donc une union
				d’ensembles de tags. Voir{" "}
				<a href="/configuration/engine-options/#filtering-by-wcag-version">Filtrer par version de WCAG</a>{" "}
				pour les ensembles prêts à l’emploi par version, y compris le seul critère que les WCAG 2.2
				ont retiré plutôt qu’ajouté.
			</p>

			<h3 id="the-removed-criterion">Le critère retiré</h3>
			<p>
				<strong>Le critère retiré est géré pour vous.</strong> Chaque exécution détermine une
				version WCAG cible et la renvoie dans <code>engine.wcagVersion</code>. Elle prend la
				première de celles-ci :
			</p>
			<ol>
				<li><code>engineOptions.wcagVersion</code> ;</li>
				<li>
					la <code>wcagVersion</code> du profil de <a href="/configuration/packs/">pack</a> que
					l’exécution applique ;
				</li>
				<li>la version de <code>runOnly.wcag</code> ;</li>
				<li>celle qu’impliquent vos tags de version ;</li>
				<li><code>2.2</code>.</li>
			</ol>
			<p>
				Avec une cible 2.2, une règle associée uniquement au CS 4.1.1 Analyse syntaxique ne peut pas
				renvoyer <code>fail</code>. Elle s’exécute, rapporte ses occurrences et renvoie{" "}
				<code>cantTell</code> avec un champ <code>wcagVersionScope</code> qui explique cette
				conversion.
			</p>
			<p>
				Avec une cible 2.0 ou 2.1, elle fait de même, avec{" "}
				<code>wcagVersionScope.by: "errata"</code> (core 1.14 et ultérieur). Les errata de 2023 du
				W3C à ces versions considèrent le 4.1.1 comme toujours satisfait pour un contenu en HTML ou
				en XML.
			</p>
			<p>
				Aucune analyse WCAG ne bloque donc sur le 4.1.1. Seul un profil dont la norme en garde le
				texte, un profil qui déclare <code>keepsParsing: true</code> comme le fait{" "}
				<code>en301549-v3.2.1</code>, peut encore le faire échouer.
			</p>

			<h3 id="composites-and-the-target-level">Les règles composites et le niveau cible</h3>
			<p>
				Les règles composites, contrairement aux règles atomiques, <em>sont</em> filtrées de façon
				cumulative. Le runner lit <code>engineOptions.wcagLevel</code>, sinon le niveau de{" "}
				<code>runOnly.wcag</code>, ou le niveau le plus élevé indiqué dans <code>tags</code>. Il
				écarte toutes les règles composites au-dessus. Demander{" "}
				<code>{"['wcag2a', 'wcag2aa']"}</code> ne renvoie donc aucune entrée{" "}
				<code>rulesResults</code> pour un CS de niveau AAA uniquement.
			</p>
			<p>
				<code>wcagLevel</code> (<code>'A'</code>, <code>'AA'</code> ou <code>'AAA'</code>) est
				l’option à définir pour une analyse qui nomme des vérifications plutôt qu’une cible. Toutes
				les règles sélectionnées s’exécutent toujours, et seuls les critères rapportés sont limités à
				ce niveau. Une analyse de <code>contrast-computable</code> au niveau <code>'AA'</code>{" "}
				rapporte le 1.4.3 et non le 1.4.6, de niveau AAA.
			</p>
			<p>
				L’exécution l’enregistre dans <code>engine.wcagLevel</code>. Pour l’ordre de priorité exact,
				voir <code>targetWcagLevelOf</code>/<code>isAllowedByTargetLevel</code> dans{" "}
				<code>src/core/dom-runner.js</code>.
			</p>
			<p>
				Omettez complètement <code>tags</code> (le comportement par défaut) et toutes les règles WCAG de tous les niveaux s’exécutent, sans suppression de règles composites. Les règles de bonnes pratiques ne s’exécutent que si on les demande.
			</p>

			<h2 id="en-301-549">EN 301 549</h2>
			<Callout tone="note" title="Obsolète">
				<p>
					EN 301 549 passe dans son propre pack, <a href={pack}><code>@surea11y/pack-en301549</code></a>,
					et quitte core en 2.0.0, avec ses profils, sa clé <code>mappings</code> et{" "}
					<code>@surea11y/core/en301549</code>. Tout fonctionne comme avant, avec un{" "}
					<code>console.warn</code> par processus.
				</p>
				<p>
					Pour changer, passez le pack dans <code>engineOptions.packs</code> : l’analyse prend chez
					lui les mêmes noms, et <code>@surea11y/pack-en301549/public</code> a les exports de la
					table. Voir{" "}
					<a href={`${core}/docs/API_STABILITY.md#deprecating-a-standard-a-profile-or-an-entry-point`}>comment core rend une norme obsolète</a>.
				</p>
			</Callout>
			<p>
				Le chapitre 9 d’EN 301 549 reprend les critères de succès WCAG de niveau A et AA sous forme
				de clauses numérotées <code>9.</code> suivi du numéro du critère : WCAG 1.4.3 est la clause
				9.1.4.3.
			</p>
			<p>
				Quand une analyse les demande, chaque résultat atomique et composite porte la clause de
				chacun de ses critères, après ses entrées WCAG dans <code>meta.normativeMappings</code>. Il en
				porte une par version de la norme qui inclut ce critère.
			</p>
			<p>Une analyse demande les clauses de l’une de ces façons :</p>
			<ul>
				<li><code>engineOptions.mappings: ['en301549']</code>, pour les deux versions ;</li>
				<li><code>['en301549:V3.2.1']</code>, pour une seule ;</li>
				<li>en ciblant un profil EN 301 549, qui ajoute la version qu’il nomme.</li>
			</ul>
			<p>
				Par défaut, les résultats ne nomment que WCAG. Voir{" "}
				<a href="/configuration/engine-options/#other-standards-mappings">Autres normes</a>.
			</p>
			<DataTable
				label="Versions d’EN 301 549"
				rowKey="version"
				columns={[
					{ key: "version", label: "Version", width: "20%" },
					{ key: "builtOn", label: "Fondée sur", wrap: true },
					{ key: "differs", label: "Diffère de l’autre par", wrap: true },
				]}
				rows={[
					{ version: "V3.2.1 (2021-03)", builtOn: "WCAG 2.1 A et AA, 50 critères", differs: "Inclut 9.4.1.1 Analyse syntaxique" },
					{ version: "V4.1.1 (2026-09)", builtOn: "WCAG 2.2 A et AA, 55 critères", differs: "Ajoute 2.4.11, 2.5.7, 2.5.8, 3.2.6, 3.3.7, 3.3.8 ; 9.4.1.1 est sans objet" },
				]}
			/>
			<p>
				Chaque entrée de clause nomme aussi le critère qu’elle reprend, sous la forme{" "}
				<code>{'wcagSc: ["1.4.3"]'}</code>. Une vue regroupée par critère la place ainsi sous le bon
				critère, même pour une règle associée à plusieurs. Ces vues sont les suites{" "}
				<a href="/results-reports/junit-report/">JUnit</a> et l’agrégation du{" "}
				<a href="/results-reports/html-report/">rapport HTML</a>. Les critères AAA n’ont de clause
				dans aucune version.
			</p>
			<p>
				Les catalogues nomment les clauses avec les mêmes options ; on peut donc lire les clauses
				d’un critère sans lancer d’analyse :
			</p>
			<ul>
				<li>
					<code>{"getChecksCatalog({ mappings: ['en301549'] })"}</code>, dans le{" "}
					<code>normativeMappings</code> de chaque entrée ;
				</li>
				<li>
					les entrées composites renvoyées par{" "}
					<code>{"getRulesCatalog({ mappings: ['en301549'] })"}</code>, sous{" "}
					<code>meta.standardMappings</code>.
				</li>
			</ul>
			<p>
				La table est publique sous <code>@surea11y/core/en301549</code>, pour les outils qui ont
				besoin de la vue inverse, par exemple les critères qu’une version exige et qu’une analyse n’a
				pas couverts :
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"const { EN301549_CLAUSES, en301549ClausesForSc } = require('@surea11y/core/en301549');",
					"",
					"Object.keys(EN301549_CLAUSES['V3.2.1']);  // the 50 WCAG 2.1 A and AA criteria V3.2.1 restates",
					"en301549ClausesForSc('2.5.8');            // [{ version: 'V4.1.1', clause: '9.2.5.8', title: 'Target size (minimum)' }]",
				]}
			/>
			<p>
				<strong>C’est une correspondance entre deux documents publiés, pas une déclaration de
				conformité</strong> : une clause sur un résultat indique quelle exigence d’EN 301 549 est ce
				critère WCAG, rien de plus. Quelle version une loi donnée exige ne relève pas du moteur.
			</p>

			<h3 id="other-standards">Autres normes</h3>
			<p>
				EN 301 549 est une entrée d’un registre de normes que lisent l’exécuteur, le catalogue de
				règles et les générateurs de rapports.
			</p>
			<p>
				Une norme qui a ses propres verdicts prend la forme d’un{" "}
				<a href="/configuration/packs/">pack</a>. C’est une norme dont les propres règles vérifient
				les exigences (par exemple une norme nationale comme le RGAA), ou la liste de contrôle d’une
				organisation. Un pack est un paquet à part, hors de core. Une analyse le reçoit dans{" "}
				<code>engineOptions.packs</code>, et son entrée rejoint le registre pour cette analyse, avec
				ses propres profils, règles et agrégations.
			</p>
			<p>
				Une règle personnalisée peut nommer n’importe quelle norme dans ses propres{" "}
				<code>normativeMappings</code>. Mais seules les normes enregistrées (celles de core et celles
				des packs de l’analyse) ont un profil, un commutateur <code>mappings</code>, des règles
				optionnelles, des agrégations ou une place dans SARIF, JUnit et le rapport HTML.
			</p>
			<p>
				La façon d’intégrer une norme à core lui-même est décrite dans{" "}
				<a href={`${core}/docs/WCAG_CONFORMANCE.md#adding-another-standard`}>
					<code>WCAG_CONFORMANCE.md</code>
				</a>
				, le guide des contributeurs (sur GitHub).
			</p>

			<h2 id="what-this-engine-cannot-tell-you">Ce que ce moteur ne peut pas vous dire</h2>
			<p>
				<strong>Aucun outil automatisé, celui-ci compris, ne peut certifier une conformité WCAG
				complète.</strong> Ce n’est pas une limite propre à surea11y ; elle est inhérente aux WCAG
				elles-mêmes. Une part importante des critères de succès exige l’un de ces éléments :
			</p>
			<ul>
				<li>
					un jugement humain : ce texte alternatif est-il <em>exact</em>, et pas seulement{" "}
					<em>présent</em> ; ce message d’erreur est-il <em>compréhensible</em> ;
				</li>
				<li>
					des tests dynamiques que l’architecture d’analyse statique du DOM de ce moteur ne permet
					pas du tout : détection des pièges au clavier, mise en page et redistribution réelles au
					zoom.
				</li>
			</ul>
			<p>
				Voir <a href="/help/known-limitations/">Limites connues</a> pour la liste complète et
				explicite de ce qui est hors périmètre, et pourquoi.
			</p>

			<h3 id="what-surea11y-can-give-you">Ce que surea11y peut vous apporter</h3>
			<p>Ce que surea11y <em>peut</em> vous apporter, honnêtement :</p>
			<dl>
				<dt>Des échecs seulement sur de vraies violations</dt>
				<dd>
					Les règles intégrées à core sont écrites pour ne renvoyer <code>fail</code> que sur une
					violation normative et déterministe de la norme et de la version ciblées, et pour renvoyer{" "}
					<code>cantTell</code> quand elles ne peuvent pas être sûres. Par défaut, cette norme est
					WCAG.
				</dd>
				<dd>
					C’est un objectif de conception, pas une garantie. Les{" "}
					<a href="/help/known-limitations/">limites connues</a> listent des cas limites où une règle
					peut encore se tromper. Les occurrences de chaque constat montrent sur quoi il a été
					décidé, et le <a href="/rules/">catalogue des règles</a> donne la confiance de chaque
					règle. La précision d’une règle personnalisée, d’une règle de pack ou d’une surcharge
					dépend de la façon dont elle a été implémentée.
				</dd>
				<dt>Des échecs WCAG seulement là où les WCAG échouent</dt>
				<dd>
					Là où seul WAI-ARIA ou le modèle de contenu HTML est enfreint et que le nom, le rôle et la
					valeur de la page y survivent, les règles de structure ARIA et HTML posent la question à
					la place (<code>cantTell</code>, incertitude <code>spec-only</code> ; core 1.15.0 et
					ultérieur). Un échec WCAG ne représente ainsi jamais une violation de spécification que
					les WCAG ne comptent pas.
				</dd>
				<dd>
					Pour juger ces constats selon WAI-ARIA lui-même, exécutez le profil du{" "}
					<a href="/configuration/packs/#wai-aria-pack">pack WAI-ARIA</a> à côté de celui des WCAG.
				</dd>
				<dt>Aucune incertitude passée sous silence</dt>
				<dd>
					Chaque <code>cantTell</code> est un signalement explicite pour une revue humaine, pas une
					incertitude passée sous silence.
				</dd>
				<dt>Aucune réussite silencieuse</dt>
				<dd>
					Une règle composite ne renvoie jamais <code>pass</code> pour un critère que ses règles ne
					vérifient qu’en partie. Quand elles renvoient toutes <code>pass</code>, elle est{" "}
					<code>cantTell</code> (<code>composite.rollup.cantTell.partialCheck</code>). Un{" "}
					<code>pass</code> ne passe donc jamais sous silence une partie qu’aucune règle ne vérifie.
				</dd>
				<dt>Une carte de ce qui reste</dt>
				<dd>
					Le tableau de couverture des facettes vous indique exactement quelles parties de quels CS
					n’ont aucune couverture automatisée, et donc ce qui revient à une personne. Les{" "}
					<a href="/conformance/procedures/">procédures de test</a> de core indiquent comment une
					personne vérifie chacune d’elles, pour chaque critère qu’évalue une règle.
				</dd>
			</dl>

			<h3 id="which-rules-a-scan-runs">Quelles règles une analyse exécute</h3>
			<p>
				Une règle portant sur une exigence que seule une autre norme impose est optionnelle : par
				défaut, elle ne s’exécute que si vous ciblez cette norme. Voir{" "}
				<a href="/configuration/engine-options/#opt-in-rules">Règles optionnelles</a>.
			</p>
			<p>
				<code>engineOptions.optInRules</code> débloque les règles optionnelles sans retirer le
				profil ni les filtres de l’analyse :
			</p>
			<ul>
				<li>
					avec <code>optInRules: 'all'</code> et sans profil ni filtre, l’exécution couvre toutes les
					règles et ne vise aucune norme en particulier ;
				</li>
				<li>une liste de tags ne débloque que ces groupes de règles optionnelles ;</li>
				<li><code>engine.optInRules</code> liste les tags dont les règles se sont exécutées ;</li>
				<li>
					sous un profil WCAG, une règle débloquée ne s’exécute que si ses tags correspondent à ce
					profil, et l’exécution vise toujours WCAG.
				</li>
			</ul>
			<p>
				Parmi les règles de core, une analyse qui vise WCAG n’exécute donc que celles des critères
				ciblés, plus les règles de bonnes pratiques si vous les ajoutez.
			</p>
			<p>
				Une règle de bonne pratique ne nomme aucun critère. Elle renvoie quand même <code>fail</code> pour un fait que la page elle-même établit, comme un niveau de titre sauté ou un titre vide ; aucune règle composite WCAG
				n’en tient compte.
			</p>
			<p>
				Une règle personnalisée, une surcharge ou une règle de pack sans tag optionnel s’exécute
				quand la sélection l’inclut. Elle peut alors renvoyer un <code>fail</code> pour une
				vérification qui lui est propre et que WCAG n’exige pas.
			</p>

			<h3 id="what-a-clean-result-means">Ce que signifie un résultat sans échec</h3>
			<p>
				L’absence de <code>fail</code> composite sur tous les CS de votre niveau cible signifie :{" "}
				<em>toutes les vérifications automatisables pour ce niveau sont revenues sans problème.</em>{" "}
				C’est la part automatisable de la conformité, énoncée précisément. Ce n’est pas un
				substitut à la revue manuelle que les WCAG exigent elles-mêmes.
			</p>
		</>
	);
}
