import React from "react";
import { CodeBlock } from "./design-system/core/CodeBlock.jsx";
import { DataTable } from "./design-system/data/DataTable.jsx";

const core = "https://github.com/SureA11y/core/blob/main";

const uncertaintyRows = [
	{ id: "not-computable", code: <code>not-computable</code>, meaning: "Les éléments dont la règle avait besoin n’ont pas pu être lus dans cet environnement.", shape: "Une feuille de style d’une autre origine, une couleur d’arrière-plan qui ne se résout en aucune valeur, un src qui ne se résout pas." },
	{ id: "runtime-dependent", code: <code>runtime-dependent</code>, meaning: "Le balisage ne permet pas de trancher, car c’est un script qui décide à l’exécution.", shape: "Un aria-controls qui désigne un élément que le widget construit à son ouverture." },
	{ id: "spec-only", code: <code>spec-only</code>, meaning: "Une vraie violation de la spécification, mais le nom, le rôle et la valeur exposés n’en souffrent pas : aucun critère de succès n’est donc établi comme non satisfait.", shape: "Un attribut ARIA dont la spécification fournit une valeur par défaut en cas d’absence." },
	{ id: "equivalence-unknown", code: <code>equivalence-unknown</code>, meaning: "Deux éléments servent peut-être le même objectif, peut-être pas, et ni le balisage ni le contenu ne permettent de trancher.", shape: "Deux frames qui partagent un nom accessible mais intègrent des ressources différentes." },
	{ id: "judgement-required", code: <code>judgement-required</code>, meaning: "La question relève par nature d’une décision humaine.", shape: "Savoir si une cible trop petite est essentielle ; toute règle type: \"manual\"." },
	{ id: "out-of-scope", code: <code>out-of-scope</code>, meaning: "Le constat est réel, mais sort du cadre de la norme visée par cette exécution.", shape: "Une règle associée uniquement à un critère que la version WCAG cible a retiré." },
];

const rollupReasonRows = [
	{ id: "anyFail", code: <code>composite.rollup.fail.anyFail</code>, outcome: <code>fail</code>, when: "Une contributrice a échoué." },
	{ id: "anyCantTell", code: <code>composite.rollup.cantTell.anyCantTell</code>, outcome: <code>cantTell</code>, when: <>Aucune n’a échoué, et l’une est <code>cantTell</code>.</> },
	{ id: "notSelectedChild", code: <code>composite.rollup.cantTell.notSelectedChild</code>, outcome: <code>cantTell</code>, when: <>Aucune n’a échoué ni n’est <code>cantTell</code>, et certaines ne se sont pas exécutées parce que l’analyse ne les a pas sélectionnées : partiellement vérifié.</> },
	{ id: "missingChild", code: <code>composite.rollup.cantTell.missingChild</code>, outcome: <code>cantTell</code>, when: <>Aucune n’a échoué ni n’est <code>cantTell</code>, et certaines ne se sont pas exécutées pour une autre raison.</> },
	{ id: "allInapplicable", code: <code>composite.rollup.notApplicable.allInapplicable</code>, outcome: <code>notApplicable</code>, when: <>Toutes les contributrices sont <code>notApplicable</code>, et elles trouvent chaque cas auquel le critère s’applique.</> },
	{ id: "partialCoverage", code: <code>composite.rollup.cantTell.partialCoverage</code>, outcome: <code>cantTell</code>, when: <>Toutes les contributrices sont <code>notApplicable</code>, mais le critère (ou l’exigence d’une norme marquée <code>partial</code>) peut s’appliquer à des contenus qu’elles ne recherchent pas : il n’a donc pas été montré que la page n’en a aucun.</> },
	{ id: "emptyComposite", code: <code>composite.rollup.cantTell.emptyComposite</code>, outcome: <code>cantTell</code>, when: "L’agrégation n’a aucune règle." },
	{ id: "partialCheck", code: <code>composite.rollup.cantTell.partialCheck</code>, outcome: <code>cantTell</code>, when: <>Aucune n’a échoué ni n’est <code>cantTell</code>, et toutes ne sont pas <code>notApplicable</code>, mais les règles ne vérifient qu’une partie de ce que demande le critère (ou l’exigence d’une norme marquée <code>partial</code>) : une personne vérifie le reste.</> },
	{ id: "otherwise", code: <code>composite.rollup.pass.otherwise</code>, outcome: <code>pass</code>, when: "Dans tous les autres cas." },
];

const severityRows = [
	{ id: "critical", severity: <code>critical</code>, impact: "Une personne ne peut pas du tout percevoir le contenu ni accomplir la tâche, sans solution de contournement à sa portée : un contrôle qui ne peut pas être utilisé au clavier, un contenu masqué aux technologies d’assistance, un lien ou un bouton sans nom accessible." },
	{ id: "serious", severity: <code>serious</code>, impact: "Une personne ne peut pas utiliser le contenu ou la fonction comme prévu sans un effort considérable ou une aide extérieure : un champ de formulaire sans libellé, un texte nettement sous son seuil de contraste, des mots entiers perdus quand l’espacement du texte augmente." },
	{ id: "moderate", severity: <code>moderate</code>, impact: "Le contenu ou la fonction reste utilisable, avec une gêne ou une perte partielle que le contexte permet en général de compenser : la fin d’un mot coupée, un contraste sous son seuil mais qui atteint le seuil plus bas que WCAG fixe ailleurs, un niveau de titre sauté." },
	{ id: "minor", severity: <code>minor</code>, impact: "Un désagrément ou un écart aux bonnes pratiques, avec peu d’effet concret sur l’accès : un rôle obsolète mais encore pris en charge, des alternatives textuelles redondantes." },
];

const outcomeRows = [
	{ id: "fail", outcome: <code>fail</code>, meaning: "La règle signale que l’exigence qu’elle vérifie n’est pas satisfaite. Lisez sa correspondance, sa confiance et ses occurrences pour interpréter le constat.", manual: "Non, sous la politique par défaut (converti en cantTell)" },
	{ id: "pass", outcome: <code>pass</code>, meaning: "La ou les cibles applicables de la règle existent et aucune n’a été signalée.", manual: "Oui" },
	{ id: "cantTell", outcome: <code>cantTell</code>, meaning: "Nécessite un jugement humain : soit c’est réellement ambigu, soit c’est le constat indicatif d’une règle manuelle.", manual: "Oui" },
	{ id: "notApplicable", outcome: <code>notApplicable</code>, meaning: "La règle n’a trouvé aucun élément auquel elle s’applique sur cette page ou dans ce périmètre.", manual: "Oui" },
];


export function OutputSchemaContent() {
	return (
		<>
			<p>
				Voici la forme exacte de l’objet renvoyé par <code>runDomRulesInPage(...)</code> /{" "}
				<code>runa11yCoreInPage(...)</code>. Voir{" "}
				<a href={`${core}/docs/INTEGRATION.md`}><code>INTEGRATION.md</code></a> pour savoir lequel
				appeler. Chaque exemple de cette page est une sortie réelle du moteur actuel (
				<code>schemaVersion: "1.0.0"</code>), pas un exemple écrit à la main.
			</p>
			<p>
				<code>runa11yCoreAcrossFrames</code> renvoie une forme différente, récursive, qui enveloppe
				celle-ci. Voir <a href="#cross-frame-result">Résultat multi-frames</a> ci-dessous.
			</p>

			<h2 id="top-level-result">Résultat de premier niveau</h2>
			<CodeBlock
				lines={[
					"{",
					"  engine: {",
					"    tag: string,",
					"    version: string,       // the @surea11y/core release that produced the result",
					"    schemaVersion: string,",
					"    locale: { requested: string, resolved: string, reason: string },",
					'    wcagVersion: "2.0" | "2.1" | "2.2",',
					'    wcagLevel?: "A" | "AA" | "AAA",',
'    profile?: string,      // "wcag20-a" … "wcag22-aaa" (wcag<version>-<level>), the deprecated "en301549-v4.1.1", "en301549-v3.2.1" and "section508", or a pack\'s own',
					"    profiles?: string[],   // a scan of several profiles only: the profiles that ran",
					"    profilesNotRun?: { profile: string, reason: string }[],  // a scan of several profiles only",
					'    mappings?: string[],   // e.g. ["en301549"] or ["en301549:V3.2.1"]',
					"    profileExcludes?: { rules: string[], criteria: string[], requirements?: string[] },",
					"    law?: { id: string, name: string, jurisdiction: string, lang: string },",
					"    optInRules?: string[],",
					'    outputDetail?: "findings",',
					"    packs?: string[],      // name@version",
					'    incomplete?: { reason: "timeBudget", timeBudgetMs: number, rulesNotRun: number, profilesNotRun?: number, styleSheetsNotRead?: string[] },',
					"    occurrenceCap?: { maxOccurrencesPerRule: number, occurrencesOmitted: number, rulesCapped: number },",
					"    environment: {",
					"      layout: boolean,",
					"      viewport?: { width: number, height: number },  // CSS px",
					"      devicePixelRatio?: number,",
					'      colorScheme?: "light" | "dark",',
					'      forcedColors?: "active" | "none",',
					"      forcedColorsCss?: true,          // under forced colors, when the page's own CSS reacts to them",
					'      fonts?: "loaded" | "loading",',
					'      images?: "loaded" | "loading",',
					"      animationsSettled?: number,",
					"      contentVisibilitySkipped?: number, // elements whose content-visibility: auto content was skipped",
					'      internalsHook?: "early" | "late",  // only where the page runs the internals hook',
					'      listenerHook?: "early" | "late",   // only where the page runs the listener hook',
					'      liveRegionHook?: "early" | "late"  // only where the page runs the live-region hook',
					"    }",
					"  },",
					"  url: string | null,",
					"  title: string | null,",
					"  timestamp: string | null,",
					"  perfStats: object | null,",
					"  contextSelector: string | string[] | null,",
					"  contextMatch: { elementCount: number, unmatchedSelectors: string[] } | null,",
					"  checksResults: CheckResult[],",
					"  rulesResults: CompositeResult[],",
					"  standards?: Array<{ key: string, standard: string, titleLang?: string, note?: string }>,",
					"  overriddenBuiltinIds: string[],",
					"  skippedCustomRules: Array<{ id: string | null, reason: string, excluded?: true }>,",
					"  skippedPacks?: Array<{ name: string | null, reason: string }>,",
					'  notRun?: Array<{ ruleId: string, reason: "timeBudget", profile?: string }>,',
					"  profiles?: { [profile: string]: { wcagVersion, wcagLevel?, standards, rulesResults } }  // a scan of several profiles only",
					"}",
				]}
			/>

			<h3 id="engine-fields">Champs du moteur</h3>
			<dl>
				<dt><code>engine.tag</code></dt>
				<dd>
					Le tag d’identité propre au moteur, actuellement <code>"a11ycore"</code>. Chaque règle,
					intégrée ou personnalisée, le porte dans <code>meta.tags</code>. Les <code>ruleId</code>{" "}
					des règles, eux, sont nus, sans préfixe.
				</dd>

				<dt><code>engine.version</code></dt>
				<dd>
					La version de <code>@surea11y/core</code> qui a produit le résultat, par exemple{" "}
					<code>"1.11.1"</code>. Citez-la dans un rapport de bug, et servez-vous-en pour distinguer
					des résultats de deux versions.
				</dd>
				<dd>
					Un résultat peut changer d’une version à l’autre sans que sa forme change, donc ce n’est
					pas <code>schemaVersion</code>. Les générateurs{" "}
					<a href="/results-reports/sarif-report/">SARIF</a> et{" "}
					<a href="/results-reports/earl-report/">EARL</a> l’utilisent comme version de l’outil
					lorsque vous n’en indiquez aucune.
				</dd>

				<dt><code>engine.schemaVersion</code></dt>
				<dd>
					La version du schéma de résultat (<code>"1.0.0"</code>). Elle change si la forme décrite
					ici évolue un jour de façon incompatible : fixez-vous dessus si vous analysez la sortie
					par programme. Voir{" "}
					<a href={`${core}/docs/API_STABILITY.md`}><code>API_STABILITY.md</code></a> pour la liste
					complète des champs stables et instables et la politique d’incrément de version.
				</dd>

				<dt><code>engine.locale</code></dt>
				<dd>
					Le dictionnaire que l’exécution a réellement utilisé. <code>requested</code> est votre{" "}
					<code>engineOptions.locale</code> après suppression des espaces (<code>"en"</code> si vous
					n’avez rien passé ou autre chose qu’une chaîne). <code>resolved</code> est la locale dont
					le dictionnaire a été utilisé. <code>reason</code> explique la correspondance entre les
					deux.
				</dd>
				<dd>
					Le repli vers une autre langue se fait en douceur et chaîne par chaîne, si bien que{" "}
					<strong>demander une langue que le build n’embarque pas produit du texte en anglais, et
					non une erreur</strong>. Ce champ vous permet de le savoir sans lire les chaînes. Il est
					indiqué une fois par résultat : une exécution utilise un seul dictionnaire du début à la
					fin.
				</dd>

				<dt><code>engine.locale.reason</code></dt>
				<dd>
					Pourquoi l’exécution a reçu ce dictionnaire. Considérez cet ensemble comme ouvert : de
					futures versions pourront le compléter.
				</dd>
				<dd>
					<code>"ok"</code> : vous avez obtenu le dictionnaire demandé, et il contient toutes les
					clés.
				</dd>
				<dd>
					<code>"primary-subtag"</code> : votre code comportait une sous-étiquette sans dictionnaire
					propre, donc sa langue de base a été utilisée. <code>"de-DE"</code> se résout en{" "}
					<code>"de"</code>.
				</dd>
				<dd>
					<code>"dictionary-not-loaded"</code> : le projet fournit cette langue, mais ce build ne
					l’embarque pas et aucune n’a été fournie (le bundle navigateur autonome, sans son fichier
					de langue séparé).
				</dd>
				<dd>
					<code>"unknown-locale"</code> : le projet n’a aucune traduction de ce type.
				</dd>
				<dd>
					<code>"partial-dictionary"</code> : le dictionnaire a été utilisé, mais il lui manque des
					clés présentes en anglais, si bien que ces chaînes se sont rabattues sur l’anglais.
				</dd>

				<dt><code>engine.wcagVersion</code></dt>
				<dd>
					La version de WCAG par rapport à laquelle cette exécution a vérifié : votre{" "}
					<code>engineOptions.wcagVersion</code>, le <code>wcagVersion</code> du profil de pack que
					l’exécution a appliqué, ce qu’impliquaient vos tags d’origine de version, ou sinon la
					valeur par défaut <code>"2.2"</code>. Elle est indiquée une fois par résultat : une
					exécution a une seule cible du début à la fin.
				</dd>
				<dd>
					Pour le critère 4.1.1 Analyse syntaxique, elle explique pourquoi{" "}
					<strong>une règle associée uniquement à ce critère ne peut pas renvoyer{" "}
					<code>fail</code></strong> : la version 2.2 l’a retiré, et les errata de 2023 des versions
					2.0 et 2.1 le considèrent comme toujours satisfait. Voir <code>wcagVersionScope</code>{" "}
					dans <a href="#check-result">Un résultat de vérification</a>.
				</dd>

				<dt><code>engine.wcagLevel</code></dt>
				<dd>
					Le niveau WCAG qui a filtré les critères signalés : <code>"A"</code>, <code>"AA"</code>{" "}
					ou <code>"AAA"</code>. C’est <code>engineOptions.wcagLevel</code> quand il a été fourni
					et est valide. Sinon, c’est le niveau que donne la sélection : <code>runOnly.wcag.level</code>,
					ou le niveau le plus élevé que nomment ses tags de version et de niveau, ceux d’un profil
					compris.
				</dd>
				<dd>
					Les agrégations WCAG au-dessus de ce niveau ne figurent pas dans{" "}
					<code>rulesResults</code>, bien que leurs règles se soient exécutées et figurent dans{" "}
					<code>checksResults</code>. Une agrégation que la sélection a nommée par son id est
					signalée quoi que dise <code>engineOptions.wcagLevel</code>. Les reporters filtrent par ce
					niveau les critères qu’ils nomment.
				</dd>
				<dd>
					Absent quand l’analyse n’avait pas de niveau, comme une analyse complète ou une analyse
					qui ne nomme que des règles, qui signale tous les niveaux. Voir{" "}
					<a href="/configuration/engine-options/#giving-the-level-of-a-scan-that-names-checks-wcaglevel">
						Donner le niveau d’une analyse qui nomme des vérifications
					</a>
					.
				</dd>

				<dt><code>engine.profile</code></dt>
				<dd>
					Le profil qui a sélectionné les règles de cette exécution (
					<code>engineOptions.profile</code>), en minuscules. Dans une analyse de plusieurs profils,
					le premier qui s’est exécuté.
				</dd>
				<dd>
					Absent quand aucun n’a été demandé. Absent aussi quand un profil a été demandé mais ne
					s’est pas appliqué : nom inconnu, ou un include dans <code>runOnly</code> ou{" "}
					<code>engineOptions</code> a choisi les règles à sa place. Sa présence est donc ce qui
					confirme qu’une exécution a vraiment visé ce profil. Voir{" "}
					<a href="/configuration/engine-options/#conformance-profiles">Profils de conformité</a>.
				</dd>

				<dt><code>engine.profiles</code></dt>
				<dd>
					Une analyse de plusieurs profils uniquement (<code>engineOptions.profile</code> sous forme
					de liste) : les profils qui se sont exécutés, dans l’ordre demandé.{" "}
					<code>engine.profile</code> est alors le premier d’entre eux. Voir{" "}
					<a href="#several-profiles">Plusieurs profils</a>.
				</dd>

				<dt><code>engine.profilesNotRun</code></dt>
				<dd>
					Une analyse de plusieurs profils uniquement, et seulement quand l’un d’eux ne s’est pas
					exécuté : <code>{"[{ profile, reason }]"}</code>. L’ensemble des raisons est ouvert :
				</dd>
				<dd>
					<code>unknown-profile</code> : profil inexistant.
				</dd>
				<dd>
					<code>pack-skipped</code> : son pack a été ignoré ; voir <code>skippedPacks</code>.
				</dd>
				<dd>
					<code>timeBudget</code> : le budget de temps de l’analyse s’est épuisé avant son
					démarrage ; voir <a href="#incomplete-scan">Une analyse incomplète</a>.
				</dd>
				<dd>
					<code>overridden-by-selection</code> : une inclusion dans <code>runOnly</code>, ou des
					identifiants de règle ou des tags dans <code>engineOptions</code>, choisit les règles à sa
					place, comme pour un seul profil. C’est le cas pour l’analyse de chaque profil.
				</dd>

				<dt><code>engine.profileExcludes</code></dt>
				<dd>
					Présent seulement quand le profil appliqué écarte des règles :{" "}
					<code>{"{ rules, criteria, requirements }"}</code>. <code>rules</code> sont les règles
					qu’il nomme, et <code>criteria</code> les critères WCAG qu’il écarte.{" "}
					<code>requirements</code> sont les exigences de sa norme que la loi qu’il sert ne demande
					pas, présent seulement quand il y en a (voir{" "}
					<a href="/configuration/packs/#laws">La loi pour laquelle un profil est utilisé</a>).
				</dd>
				<dd>
					Les règles qu’il nomme, les règles dont il écarte tous les critères, les agrégations WCAG
					de ces critères et celles de ces exigences ne se sont pas exécutées. Une règle qui
					vérifie aussi un critère que le profil conserve s’est exécutée, et compte pour ce critère.
				</dd>
				<dd>
					Cela restreint l’analyse sans changer ce que WCAG exige. Aucun profil intégré n’écarte
					quoi que ce soit.
				</dd>

				<dt><code>engine.law</code></dt>
				<dd>
					Présent seulement quand le profil appliqué nomme une loi, celle au titre de laquelle la
					norme d’un pack est évaluée : <code>{"{ id, name, jurisdiction, lang }"}</code>, avec dans{" "}
					<code>lang</code> la langue dans laquelle est rédigé <code>name</code>. Core énonce la
					loi ; il ne décide jamais à qui elle s’applique. Stable depuis core 1.18.0.
				</dd>
				<dd>
					Dans une analyse de plusieurs profils, présent seulement quand tous servent la même loi.
					Celle de chaque profil est dans <code>profiles[name].law</code>. Voir{" "}
					<a href="/configuration/packs/#laws">La loi pour laquelle un profil est utilisé</a>.
				</dd>

				<dt><code>engine.optInRules</code></dt>
				<dd>
					Présent seulement quand <code>engineOptions.optInRules</code> a exécuté au moins une règle
					optionnelle que le reste de la sélection n’aurait pas exécutée. Liste leurs tags. Sa
					présence signifie que le résultat inclut des règles pour des exigences au-delà de la norme
					visée : un échec peut donc ne pas être un échec WCAG. Voir{" "}
					<a href="/configuration/engine-options/#running-every-rule-optinrules">Exécuter toutes les règles</a>.
				</dd>

				<dt><code>engine.mappings</code></dt>
				<dd>
					Présent seulement quand l’exécution nomme une norme autre que WCAG dans{" "}
					<code>meta.normativeMappings</code>, via <code>engineOptions.mappings</code> ou le profil
					d’une norme. Les liste sous forme canonique : <code>"en301549"</code> pour toutes les
					versions, <code>"en301549:V3.2.1"</code> pour une seule. Son absence signifie que chaque
					résultat ne nomme que WCAG. Voir{" "}
					<a href="/configuration/engine-options/#other-standards-mappings">Autres normes</a>.
				</dd>

				<dt><code>engine.packs</code></dt>
				<dd>
					Présent seulement quand l’analyse s’est exécutée avec <code>engineOptions.packs</code> :
					chaque pack qui s’est exécuté, sous la forme <code>name@version</code>, trié par nom. Voir{" "}
					<a href="/configuration/packs/">Packs</a>.
				</dd>

				<dt><code>engine.outputDetail</code></dt>
				<dd>
					Présent seulement quand <code>engineOptions.output.detail</code> vaut{" "}
					<code>'findings'</code>, sous la forme <code>"findings"</code>. Chaque résultat de
					vérification <code>pass</code> ou <code>notApplicable</code> qui ne liste aucune
					occurrence est alors compact : <code>{"{ ruleId, outcome, type }"}</code>, plus sa{" "}
					<code>margin</code> ou son <code>error</code> s’il en a. Le résultat d’une page vide passe
					d’environ 263 Ko à 90 Ko.
				</dd>
				<dd>
					Le titre, la description et le <code>meta</code> sont omis : ils appartiennent au
					catalogue et sont les mêmes sur chaque page. Les résultats <code>fail</code> et{" "}
					<code>cantTell</code>, les agrégations et <code>engine</code> restent complets : aucun
					verdict ne change.
				</dd>
				<dd>
					Les reporters (SARIF, JUnit, le rapport HTML, EARL, les fonctions de baseline) lisent un
					résultat compact comme le résultat complet, en le complétant à partir du catalogue de
					core. Un résultat que le catalogue ne pourrait pas compléter reste complet : chaque
					résultat de vérification d’une analyse avec <code>packs</code>, celui d’une règle
					personnalisée, et celui dont les <code>messages</code> de l’analyse ont modifié le titre
					ou la description.
				</dd>

				<dt><code>engine.incomplete</code></dt>
				<dd>
					Présent seulement quand <code>engineOptions.timeBudgetMs</code> s’est épuisé avant que
					l’analyse ait exécuté toutes les règles qu’elle a sélectionnées, ou lu toutes les feuilles
					de style qu’elle récupère : <code>{"{ reason, timeBudgetMs, rulesNotRun }"}</code>.{" "}
					<code>reason</code> vaut <code>"timeBudget"</code>, <code>timeBudgetMs</code> est le
					budget donné et <code>rulesNotRun</code> le nombre d’entrées de <code>notRun</code>. Voir{" "}
					<a href="#incomplete-scan">Une analyse incomplète</a>.
				</dd>
				<dd>
					Dans une analyse de plusieurs profils, <code>profilesNotRun</code> compte les profils non
					démarrés. Depuis <code>runa11yCoreInPageAsync</code>, du bundle pour navigateur,{" "}
					<code>styleSheetsNotRead</code> liste les feuilles de style pas encore récupérées quand la
					moitié du budget que peut prendre la récupération s’est épuisée. <code>rulesNotRun</code>{" "}
					vaut alors <code>0</code> si toutes les règles se sont exécutées.
				</dd>
				<dd>
					Un tel résultat n’est jamais un résultat sans constat : les règles de <code>notRun</code>{" "}
					n’ont rien vérifié, et les agrégations qui les regroupent sont <code>cantTell</code>.
				</dd>

				<dt><code>engine.occurrenceCap</code></dt>
				<dd>
					Présent seulement quand <code>engineOptions.output.maxOccurrencesPerRule</code> a laissé
					des occurrences hors du résultat :{" "}
					<code>{"{ maxOccurrencesPerRule, occurrencesOmitted, rulesCapped }"}</code>, le plafond, le
					nombre total d’occurrences laissées de côté, et pour combien de règles. Chacun de ces
					résultats de vérification indique les siennes (<code>occurrencesOmitted</code>). Aucun
					résultat, aucune agrégation ni aucun décompte ne change ; voir{" "}
					<a href="#occurrence-cap">Un résultat plafonné</a>.
				</dd>

				<dt><code>engine.environment</code></dt>
				<dd>
					Les conditions dans lesquelles la page a été rendue, lues au début de l’analyse, avant
					l’exécution de toute règle. Les règles qui mesurent la mise en page, comme{" "}
					<a href="/rules/text-spacing-content-loss/">
						<code>text-spacing-content-loss</code>
					</a>
					, peuvent donner un autre résultat pour le même balisage à une autre largeur de viewport
					ou pendant le chargement des polices web. C’est ce dont vous avez besoin pour reproduire
					une exécution. Voir <a href="#rendering-conditions">Conditions de rendu</a>.
				</dd>
			</dl>

			<h3 id="rendering-conditions">Conditions de rendu</h3>
			<p>
				Les champs de <code>engine.environment</code>. Un champ que la page ne peut pas fournir est
				omis. Lire ces valeurs n’ajoute aucun non-déterminisme : comme le DOM, ce sont des entrées.
				Chaque frame d’un <a href="#cross-frame-result">résultat multi-frames</a> porte les siennes.
			</p>
			<p>
				Pour des résultats comparables d’une exécution à l’autre, attendez{" "}
				<code>document.fonts.ready</code> et l’événement <code>load</code> de la page avant
				d’analyser.
			</p>
			<dl>
				<dt><code>layout</code></dt>
				<dd>
					Indique si la page avait une mise en page : <code>false</code> dans jsdom et les autres
					émulateurs de DOM. Le viewport et les autres champs de rendu sont alors omis, puisqu’ils
					ne décrivent rien de mesuré. Seuls <code>internalsHook</code>, <code>listenerHook</code>{" "}
					et <code>liveRegionHook</code> peuvent figurer à côté, là où la page les exécute.
				</dd>

				<dt><code>viewport</code></dt>
				<dd>
					<code>innerWidth</code> et <code>innerHeight</code>, en pixels CSS.
				</dd>

				<dt><code>devicePixelRatio</code></dt>
				<dd>Celui de la page. Le zoom du navigateur s’y reflète aussi.</dd>

				<dt><code>colorScheme</code></dt>
				<dd>
					Ce à quoi correspond <code>prefers-color-scheme</code>.
				</dd>

				<dt><code>forcedColors</code></dt>
				<dd>
					Indique si <code>forced-colors: active</code> correspond : <code>"active"</code> sous le
					contraste élevé de Windows ou les couleurs forcées émulées de Chromium, <code>"none"</code>{" "}
					sinon. Les règles mesurent les propres couleurs de la page dans les deux cas ; voir{" "}
					<a href={`${core}/docs/LAYOUT_MEASUREMENT.md#forced-colors`}><span lang="en">Forced colors</span></a>.
				</dd>

				<dt><code>forcedColorsCss</code></dt>
				<dd>
					<code>true</code> sous couleurs forcées lorsque le CSS de la page elle-même y réagit d’une
					façon que l’analyse ne peut pas neutraliser : une media query <code>forced-colors</code>,
					qui correspond toujours, ou une couleur système comme <code>GrayText</code>, qui prend
					toujours celle de la palette forcée. Les résultats de contraste peuvent alors différer
					d’une analyse sans couleurs forcées.
				</dd>

				<dt><code>fonts</code></dt>
				<dd>
					<code>"loading"</code> tant qu’une des polices de la page est encore en cours de
					chargement, <code>"loaded"</code> sinon.
				</dd>

				<dt><code>images</code></dt>
				<dd>
					<code>"loading"</code> tant qu’une image est encore en cours de chargement,{" "}
					<code>"loaded"</code> sinon. Une image qui arrive plus tard peut déplacer ce que les
					règles de mise en page ont mesuré. Une image avec <code>loading="lazy"</code> est ignorée,
					puisqu’elle attend que le lecteur fasse défiler la page.
				</dd>

				<dt><code>animationsSettled</code></dt>
				<dd>
					Le nombre d’animations et de transitions en cours que l’analyse a figées. Une animation
					finie (un fondu d’apparition) est lue à sa fin, et une animation qui se répète
					indéfiniment (un texte défilant, un indicateur de chargement) à son début.
				</dd>
				<dd>
					Chacune est remise exactement où elle était ensuite, si bien qu’une page analysée pendant
					un fondu d’apparition donne le même résultat qu’une page analysée après. Le navigateur
					n’affiche jamais l’état figé, puisque l’analyse est une seule tâche synchrone.
				</dd>

				<dt><code>contentVisibilitySkipped</code></dt>
				<dd>
					Le nombre d’éléments avec <code>content-visibility: auto</code> dont le navigateur avait
					sauté le contenu, comme il le fait hors de l’écran. L’analyse met ce contenu en page tel
					qu’il est une fois près du viewport, puis laisse le navigateur le sauter à nouveau. Absent
					s’il n’y en avait aucun. Voir{" "}
					<a href={`${core}/docs/LAYOUT_MEASUREMENT.md#skipped-content`}><code>LAYOUT_MEASUREMENT.md</code></a>{" "}
					sur GitHub.
				</dd>

				<dt><code>internalsHook</code></dt>
				<dd>
					Présent seulement là où la page exécute le hook d’internals optionnel (
					<code>internalsHookScript()</code>, voir{" "}
					<a href={`${core}/docs/INTEGRATION.md#reading-private-elementinternals-the-internals-hook`}>
						<code>INTEGRATION.md</code>
					</a>
					) dans le document analysé, avec ou sans mise en page. Sans hook, le champ est absent.
				</dd>
				<dd>
					<code>"early"</code> : installé avant les scripts de la page, et toujours
					l’<code>attachInternals</code> de la page. L’analyse a lu les <code>ElementInternals</code>{" "}
					de chaque élément personnalisé, si bien qu’un élément qui n’en a pas ne pose aucune
					question.
				</dd>
				<dd>
					<code>"late"</code> : installé après eux, ou la page a remplacé{" "}
					<code>attachInternals</code> après lui. Seuls les internals attachés après lui ont été
					lus.
				</dd>

				<dt><code>listenerHook</code></dt>
				<dd>
					De même pour le hook d’écouteurs optionnel (<code>listenerHookScript()</code>, voir{" "}
					<a href={`${core}/docs/INTEGRATION.md#seeing-listeners-added-from-script-the-listener-hook`}>
						<code>INTEGRATION.md</code>
					</a>
					).
				</dd>
				<dd>
					<code>"early"</code> : installé avant les scripts de la page, et toujours
					l’<code>addEventListener</code> de la page. Les règles clavier ont vu chaque écouteur ajouté
					par script, si bien qu’un écouteur absent prouve qu’il n’y en a pas.
				</dd>
				<dd>
					<code>"late"</code> : installé après eux, ou la page a remplacé{" "}
					<code>addEventListener</code> après lui.
				</dd>

				<dt><code>liveRegionHook</code></dt>
				<dd>
					Présent seulement là où la page exécute le hook de régions live optionnel (
					<code>liveRegionHookScript()</code>, voir{" "}
					<a href={`${core}/docs/INTEGRATION.md#seeing-what-live-regions-are-given-the-live-region-hook`}>
						<code>INTEGRATION.md</code>
					</a>
					).
				</dd>
				<dd>
					<code>"early"</code> : installé avant la fin du chargement du document, si bien qu’il a vu
					chaque changement des régions live de la page depuis. <code>"late"</code> sinon.
				</dd>
			</dl>

			<h3 id="result-fields">Champs du résultat</h3>
			<dl>
				<dt><code>url</code></dt>
				<dd>
					L’argument <code>pageUrl</code> que vous avez passé. Si vous avez passé <code>null</code>,
					l’avez omis ou avez passé autre chose qu’une chaîne (ce qui journalise aussi un{" "}
					<code>console.warn</code>), <code>document.location.href</code>. <code>null</code> si ni
					l’un ni l’autre n’est disponible.
				</dd>

				<dt><code>title</code></dt>
				<dd>
					<code>document.title</code> au moment de l’analyse, ou <code>null</code>.
				</dd>

				<dt><code>timestamp</code></dt>
				<dd>
					<strong>Non généré automatiquement.</strong> Défini uniquement si vous passez{" "}
					<code>engineOptions.timestamp</code> sous forme de date et heure ISO 8601 (
					<code>new Date().toISOString()</code>) ; tout autre texte est écarté avec un
					avertissement. Le moteur n’a pas d’horloge intégrée, par conception, pour rester
					déterministe. Si vous voulez un horodatage d’analyse dans le résultat, fournissez-le
					vous-même.
				</dd>

				<dt><code>perfStats</code></dt>
				<dd>
					<code>null</code> sauf si <code>engineOptions.perfStats: true</code>. Temps et compteurs
					internes. Leur forme n’est pas couverte par ce document : considérez-les comme réservés au
					débogage.
				</dd>

				<dt><code>contextSelector</code></dt>
				<dd>
					L’argument <code>contextSelector</code> que vous avez passé, sans espaces superflus : une
					chaîne, un tableau de chaînes (analyse multizone, voir{" "}
					<a href="/configuration/engine-options/">Options du moteur</a>), ou <code>null</code> s’il
					est absent ou vide.
				</dd>

				<dt><code>contextMatch</code></dt>
				<dd>
					La façon dont le <code>contextSelector</code> a été résolu, ou <code>null</code> s’il n’y
					en avait pas. <code>elementCount</code> est le nombre d’éléments distincts trouvés : les
					racines de l’analyse. <code>unmatchedSelectors</code> liste chaque sélecteur, tel que vous
					l’avez donné, qui ne correspondait à aucun élément. Une chaîne séparée par des virgules
					compte ici pour un seul sélecteur, comme elle compte pour un seul appel à{" "}
					<code>querySelectorAll</code>.
				</dd>
				<dd>
					<strong>Un <code>elementCount</code> de 0 signifie que rien n’a été analysé</strong> : la
					page n’a pas cette zone, chaque entrée de <code>checksResults</code> et de{" "}
					<code>rulesResults</code> vaut <code>notApplicable</code>, et le résultat ne dit rien de
					la page. Présentez-le comme une zone introuvable, pas comme une analyse sans constat.
				</dd>
				<dd>
					Un sélecteur que le navigateur ne sait pas analyser n’atteint jamais un résultat :
					l’analyse lève une erreur avec <code>code: 'INVALID_CONTEXT_SELECTOR'</code> (voir{" "}
					<a href="/configuration/engine-options/">Options du moteur</a>).
				</dd>

				<dt><code>checksResults</code></dt>
				<dd>
					Une entrée par <strong>règle atomique</strong> exécutée : toute règle non écartée par{" "}
					<code>runOnly</code> (voir <a href="/configuration/engine-options/">Options du moteur</a>
					).{" "}
					<strong>Chaque règle chargée produit une entrée, même celles dont le résultat est{" "}
					<code>notApplicable</code></strong> : ce n’est pas une liste limitée aux violations.
				</dd>

				<dt><code>rulesResults</code></dt>
				<dd>
					Une entrée par <strong>règle composite (agrégation)</strong> exécutée ; voir{" "}
					<a href="#composite-result">Un résultat composite</a> et{" "}
					<a href="/conformance/wcag-mapping/">Correspondance de conformité WCAG</a>. En principe une
					par critère de succès WCAG. Une exécution sous le profil d’une norme dotée de ses propres
					agrégations reçoit aussi celles-ci (avec <code>meta.standard</code>).
				</dd>
				<dd>
					Il contient les agrégations que la sélection retient. Il contient aussi les agrégations
					des critères vérifiés par une règle que la sélection a nommée seule (par son id, par
					exemple), qui peuvent être <a href="#partly-checked">partiellement vérifiés</a> ; voir{" "}
					<a href="/configuration/engine-options/#which-criteria-a-scan-reports">Les critères que rapporte une analyse</a>.
					Tableau vide quand ni l’une ni l’autre n’en donne.
				</dd>

				<dt><code>standards</code></dt>
				<dd>
					Présent seulement quand le résultat nomme une norme autre que WCAG, dans une entrée de{" "}
					<code>meta.normativeMappings</code> ou dans le <code>meta.standard</code> d’une
					agrégation. Un <code>{"{ key, standard, titleLang?, note? }"}</code> par norme enregistrée
					qu’il nomme, y compris celle d’un pack, dans l’ordre du registre.
				</dd>
				<dd>
					<code>key</code> est la clé de la norme (<code>"en301549"</code>). <code>standard</code>{" "}
					est le nom que portent ses entrées (<code>"EN 301 549"</code>). <code>titleLang</code> est
					la langue dans laquelle sont rédigés les titres de ses propres agrégations, quand ce n’est
					pas celle de l’analyse. <code>note</code> est le texte affiché au-dessus de ses propres
					agrégations dans le rapport HTML, dans la langue de l’analyse.
				</dd>
				<dd>
					Les reporters le lisent à la place du registre, si bien qu’un résultat enregistré
					s’affiche de la même façon où qu’il soit rendu, que cette installation connaisse la norme
					ou non. Une norme que seule une règle personnalisée nomme n’est pas listée.
				</dd>

				<dt><code>skippedPacks</code></dt>
				<dd>
					Présent seulement quand un pack de <code>engineOptions.packs</code> ne s’est pas exécuté :
					chacun sous la forme <code>{"{ name, reason }"}</code>, <code>name</code> valant{" "}
					<code>null</code> quand le pack n’en avait pas. Chacun est aussi journalisé avec{" "}
					<code>console.warn</code>.
				</dd>
				<dd>
					Dans une page (<code>runa11yCoreInPage</code>), <code>name</code> est le{" "}
					<code>name@version</code> fourni, et la raison indique pourquoi la page ne l’a pas
					exécuté : aucun appel à <code>packScript</code> n’a enregistré exactement l’ensemble nommé,
					ou le script a été préparé avec une autre version de core.
				</dd>

				<dt><code>notRun</code></dt>
				<dd>
					Présent seulement quand le budget de temps de l’analyse (
					<code>engineOptions.timeBudgetMs</code>) s’est épuisé avant que toutes les règles
					sélectionnées aient démarré. Chaque règle non démarrée est listée sous la forme{" "}
					<code>{'{ ruleId, reason: "timeBudget" }'}</code>, avec <code>profile</code> dans une
					analyse de plusieurs profils. Une telle règle n’a pas d’entrée dans{" "}
					<code>checksResults</code>. <code>engine.incomplete</code> est alors défini.
				</dd>
				<dd>
					Un profil que le budget a laissé sans démarrer (<code>engine.profilesNotRun</code>, raison{" "}
					<code>timeBudget</code>) a toutes les règles qu’il sélectionne listées, avec son{" "}
					<code>profile</code>. Celle qu’un autre profil a exécutée garde l’entrée de ce profil dans{" "}
					<code>checksResults</code>.
				</dd>

				<dt><code>overriddenBuiltinIds</code></dt>
				<dd>
					Les ids de règle pour lesquels une entrée de <code>engineOptions.customRules</code>{" "}
					partageait son <code>id</code> avec une règle intégrée, si bien que l’implémentation
					personnalisée a remplacé la règle intégrée pour cette analyse (voir{" "}
					<a href="/configuration/engine-options/">Options du moteur</a>). Toujours un tableau ;
					vide en l’absence de collision.
				</dd>
				<dd>
					Également journalisé avec <code>console.warn</code> au moment de l’analyse, puisqu’une
					règle personnalisée homonyme a autant de chances d’être une collision accidentelle qu’un
					remplacement délibéré.
				</dd>

				<dt><code>skippedCustomRules</code></dt>
				<dd>
					Les entrées de <code>engineOptions.customRules</code> qui n’ont pas été exécutées, chacune
					sous la forme <code>{"{ id, reason }"}</code> ; <code>id</code> vaut <code>null</code>{" "}
					lorsque l’entrée n’en avait pas. Toujours un tableau ; vide lorsque toutes les règles
					personnalisées ont été exécutées. Une règle listée ici ne figure dans aucun résultat, ce
					qui permet de distinguer une analyse qui l’a écartée d’une analyse où elle a donné{" "}
					<code>pass</code>.
				</dd>
				<dd>
					Entrées invalides : pas d’id, un <code>runInPage</code> qui n’est pas une fonction ou ne
					peut pas être reconstruit à partir de son code source, un <code>meta</code> qui échoue à
					la validation, un id qu’une autre règle personnalisée porte déjà, ou l’id d’une règle
					composite.
				</dd>
				<dd>
					Règles non sélectionnées : une règle valide que la sélection de l’exécution ne retient
					pas, comme une règle portant le tag <code>best-practice</code> ou sans tag WCAG sous un
					profil ou une cible WCAG. Sa <code>reason</code> indique comment la sélectionner.
				</dd>
				<dd>
					Règles exclues : une règle que les exclusions de la sélection écartent (
					<code>excludeRuleIds</code>, <code>excludeTestIds</code>, <code>excludeTags</code>,{" "}
					<code>rules.exclude</code>…). Sa <code>reason</code> est{" "}
					<code>excluded by the selection.</code> et elle a <code>excluded: true</code>, pour qu’un
					outil distingue le choix de l’appelant d’une lacune sans lire la raison.
				</dd>
				<dd>
					Chacune est aussi journalisée avec <code>console.warn</code>, sauf une règle exclue, que
					l’appelant a demandé d’écarter.
				</dd>
			</dl>

			<h2 id="several-profiles">Plusieurs profils</h2>
			<p>
				Quand <code>engineOptions.profile</code> est une liste de deux profils ou plus (
				<code>['wcag22-aa', 'wai-aria-1.2']</code>, voir{" "}
				<a href="/configuration/engine-options/#several-profiles">Plusieurs profils à la fois</a>),
				chaque profil juge la page comme le ferait une analyse de ce seul profil. Le résultat se lit
				comme l’analyse d’un seul profil doté des règles de tous. Core 1.15.0 et ultérieur.
			</p>
			<p>
				Un nom unique, ou une liste d’un seul élément, donne exactement le résultat de toujours,
				sans aucun des champs ci-dessous.
			</p>
			<dl>
				<dt><code>checksResults</code></dt>
				<dd>
					Chaque règle une seule fois. <code>verdicts</code> est le résultat de chaque profil pour
					elle, avec pour clé le profil, pour les profils qui l’ont exécutée (
					<code>{"{ 'wcag22-aa': 'cantTell', 'wai-aria-1.2': 'fail' }"}</code>).
				</dd>
				<dd>
					<code>outcome</code> est le pire d’entre eux : <code>fail</code>, puis{" "}
					<code>cantTell</code>, puis <code>pass</code>, puis <code>notApplicable</code>. Un reporter
					qui lit <code>outcome</code> compte l’analyse comme ce profil unique.
				</dd>
				<dd>
					<code>checkOutcome</code> est le résultat propre de la règle, avant qu’une norme ne juge
					ses constats par code de raison. C’est ce que lisent ses critères WCAG, puisque l’échec,
					au sens d’une norme, d’un constat que les WCAG ne font que questionner n’est pas un échec
					WCAG.
				</dd>

				<dt>Chaque occurrence</dt>
				<dd>
					Listée une seule fois, avec <code>verdicts</code> : ce que chaque profil en conclut. C’est
					son niveau, sauf si les agrégations d’une norme jugent la règle par les codes de raison de
					ses constats. C’est alors ce qu’elles en concluent (un <code>cantTell</code> WCAG dont une
					norme est certaine y est un <code>fail</code>), ou <code>notApplicable</code> là où la
					norme ne le compte pas.
				</dd>
				<dd>
					Un constat qui échoue pour un profil et pose une question pour un autre dit les deux.{" "}
					<code>occurrenceOutcome</code> est le pire d’entre eux, quand il diffère de celui de la
					vérification.
				</dd>

				<dt><code>rulesResults</code></dt>
				<dd>
					Les agrégations de chaque profil, chacune une seule fois, avec <code>profiles</code>, les
					profils qui la donnent. Une agrégation que deux profils donnent avec des résultats
					différents (deux versions des WCAG, par exemple) prend le pire.
				</dd>

				<dt><code>profiles</code></dt>
				<dd>
					Pour chaque profil exécuté,{" "}
					<code>{"{ wcagVersion, wcagLevel, standards, rulesResults }"}</code>.{" "}
					<code>wcagLevel</code> n’y figure que pour un profil qui vise un niveau WCAG.{" "}
					<code>rulesResults</code> est le résultat de chacune de ses agrégations, par id : ce
					qu’une analyse de ce seul profil aurait rapporté. Un profil qui nomme une loi a aussi{" "}
					<code>law</code>, comme <code>engine.law</code>.
				</dd>

				<dt>Un profil qui ne compte aucun des constats d’une règle</dt>
				<dd>
					Il sélectionne la règle, mais sa norme n’envoie ses constats vers aucune exigence. Il
					donne à la vérification le résultat que lui donne une analyse de ce seul profil, celui de
					la règle, et non <code>pass</code>.
				</dd>

				<dt>La <code>policy</code> de l’analyse</dt>
				<dd>
					Elle (ou <code>policyContract</code>) s’applique à chaque verdict. Là où elle n’autorise
					pas <code>fail</code>, une vérification qu’une norme met en échec est{" "}
					<code>cantTell</code>, avec <code>policyOutcome: 'fail'</code>, dans une analyse d’un
					profil comme de plusieurs.
				</dd>

				<dt>Le budget de temps</dt>
				<dd>
					<code>engineOptions.timeBudgetMs</code> est celui de toute l’analyse, non de chaque
					profil. Chaque profil après le premier reçoit ce qu’il en reste. Celui qui démarrerait sans
					rien est dans <code>engine.profilesNotRun</code> comme <code>timeBudget</code> : une erreur
					dans SARIF et JUnit, même avec <code>allowProfilesNotRun</code>.
				</dd>
				<dd>
					Les règles que l’analyse d’un profil n’a pas démarrées sont dans <code>notRun</code>,
					chacune avec son <code>profile</code>. Un profil non démarré y a toutes ses règles.
				</dd>

				<dt><code>severity</code></dt>
				<dd>
					La plus élevée que lui donne un profil qui fait échouer la règle ou pose une question à
					son sujet, quel que soit l’ordre dans lequel les profils sont listés.
				</dd>
			</dl>
			<DataTable
				label="Ce qui lit un résultat de plusieurs profils"
				rowKey="id"
				columns={[
					{ key: "reader", label: "Lecteur", width: "22%" },
					{ key: "does", label: "Ce qu’il fait avec plusieurs profils", wrap: true },
				]}
				rows={[
					{
						id: "gates",
						reader: "SARIF, JUnit",
						does: (
							<>
								Se basent sur <code>outcome</code> : l’échec de n’importe quel profil fait échouer le
								build. Un profil demandé et non exécuté est une erreur, sauf avec{" "}
								<code>allowProfilesNotRun</code> (
								<a href="/results-reports/sarif-report/#options">SARIF</a>,{" "}
								<a href="/results-reports/junit-report/#options">JUnit</a>).
							</>
						),
					},
					{
						id: "earl",
						reader: "EARL",
						does: (
							<>
								Affirme chaque règle par rapport à ses critères WCAG selon <code>checkOutcome</code>,
								si bien que l’échec au sens d’une norme n’est jamais affirmé comme un échec WCAG (
								<a href="/results-reports/earl-report/#several-profiles">Rapport EARL</a>).
							</>
						),
					},
					{
						id: "html",
						reader: "Le rapport HTML",
						does: (
							<>
								Nomme chaque profil dans son en-tête, et montre le verdict de chaque profil sur la
								carte d’un constat (<code>wai-aria-1.2: Fail</code>) à côté de ses critères WCAG (
								<a href="/results-reports/html-report/">Rapport HTML</a>).
							</>
						),
					},
					{
						id: "baselines",
						reader: "Baselines",
						does: (
							<>
								Font correspondre les constats par règle, code de raison et balisage, comme pour tout
								résultat : un constat est une seule entrée, quels que soient ses verdicts (
								<a href="/conformance/baseline/#several-profiles">Baseline</a>).
							</>
						),
					},
					{
						id: "bindings",
						reader: "Bindings",
						does: (
							<>
								Transmettent <code>engineOptions</code> ; avec des frames, le résultat de chaque frame
								est un résultat fusionné. Un profil non exécuté est une lacune d’analyse{" "}
								<code>profile-not-run</code>.
							</>
						),
					},
				]}
			/>

			<h2 id="incomplete-scan">Une analyse incomplète</h2>
			<p>
				Avec <code>engineOptions.timeBudgetMs</code> (voir{" "}
				<a href="/configuration/engine-options/#a-time-budget-timebudgetms">Un budget de temps</a>),
				une analyse ne démarre plus de règle une fois ce nombre de millisecondes dépensé. Les règles
				qu’elle n’a pas démarrées sont dans <code>notRun</code>, et <code>engine.incomplete</code>{" "}
				indique que l’analyse a été interrompue.
			</p>
			<p>
				<strong>Un tel résultat ne se lit jamais comme une réussite.</strong> Les agrégations qui
				regroupent ces règles sont <code>cantTell</code>, et chaque générateur de rapport signale
				l’interruption :
			</p>
			<ul>
				<li>
					le <a href="/results-reports/html-report/">rapport HTML</a> indique que l’analyse est
					incomplète ;
				</li>
				<li>
					<a href="/results-reports/sarif-report/">SARIF</a> donne une notification d’erreur par
					règle non exécutée (<code>executionSuccessful: false</code>) ;
				</li>
				<li>
					<a href="/results-reports/junit-report/">JUnit</a> donne une erreur par règle ;
				</li>
				<li>
					<a href="/results-reports/earl-report/">EARL</a> donne <code>earl:untested</code> ;
				</li>
				<li>
					<code>matchBaseline</code> ajoute <code>incomplete</code> (voir{" "}
					<a href="/conformance/baseline/#incomplete-scan">Baseline</a>).
				</li>
			</ul>

			<h2 id="occurrence-cap">Un résultat plafonné</h2>
			<p>
				Avec <code>engineOptions.output.maxOccurrencesPerRule</code> (voir{" "}
				<a href="/configuration/engine-options/#a-cap-on-occurrences-outputmaxoccurrencesperrule">Un plafond d’occurrences</a>),
				chaque résultat de vérification garde au plus ce nombre d’occurrences. Il garde d’abord celles
				en échec, puis celles non tranchées qui penchent vers l’échec, puis les autres, dans l’ordre
				de la règle.
			</p>
			<p>
				Chaque résultat de vérification compte celles laissées de côté dans{" "}
				<code>occurrencesOmitted</code>, <code>occurrencesOmittedByOutcome</code> et{" "}
				<code>occurrencesOmittedLeaningFail</code> (voir{" "}
				<a href="#check-result">Un résultat de vérification</a>). <code>engine.occurrenceCap</code>{" "}
				en fait la somme pour l’analyse.
			</p>
			<p>
				<code>outcome</code>, <code>severity</code>, les agrégations, leurs décomptes et les
				blocages, y compris ceux sur la tendance vers l’échec, comptent toutes les occurrences
				trouvées par la règle, celles laissées de côté comprises. Les reporters affichent « +N de
				plus ». Face à une baseline, un échec que le plafond a laissé de côté compte comme nouveau
				(voir <a href="/conformance/baseline/#incomplete-scan">Baseline</a>).
			</p>

			<h2 id="cross-frame-result">Résultat multi-frames (<code>runa11yCoreAcrossFrames</code>)</h2>
			<p>
				<code>runa11yCoreAcrossFrames</code> (voir{" "}
				<a href={`${core}/docs/INTEGRATION.md#cross-frame-scanning-including-cross-origin`}>
					<code>INTEGRATION.md</code>
				</a>
				) renvoie une forme différente, récursive, au lieu d’un simple résultat de premier niveau :
			</p>
			<CodeBlock
				lines={[
					"{",
					"  topFrame: <the normal top-level result shape above>,",
					"  frames: Array<",
					"    | { url: string | null, selector: string | null, title: string | null,",
					"        topFrame: <top-level result>, frames: [...same shape, recursively] }",
					"    | { url: string | null, selector: string | null, title: string | null, error: string }",
					"  >",
					"}",
				]}
			/>
			<ul>
				<li>
					<code>topFrame</code> a exactement la forme du{" "}
					<a href="#top-level-result">résultat de premier niveau</a>, pour le frame dans lequel la
					fonction a été appelée.
				</li>
				<li>
					<code>frames</code> contient une entrée par <code>&lt;iframe&gt;</code>/
					<code>&lt;frame&gt;</code> enfant direct dans le périmètre analysé, shadow roots ouvertes
					comprises, ainsi que le périmètre lui-même quand c’est un frame. Un frame que la page
					n’affiche pas, et un frame qu’exclut <code>excludeSelectors</code>, sont écartés avec tout
					leur document.
				</li>
				<li>
					Chaque entrée nomme son élément frame. <code>selector</code> est un sélecteur CSS de
					l’<code>&lt;iframe&gt;</code>/<code>&lt;frame&gt;</code> dans le document parent.{" "}
					<code>title</code> est l’attribut <code>title</code> de l’élément, ou <code>null</code>,
					si bien que des frames qui chargent le même document se distinguent. <code>url</code> est
					le document qu’affiche le frame ou, pour un frame qui n’a pas encore navigué, son{" "}
					<code>src</code>.
				</li>
				<li>
					Un enfant joignable (qui a appelé <code>a11yCoreEnableFrameResponder()</code>) fournit son
					propre <code>{"{ url, topFrame, frames }"}</code> complet. Cela inclut{" "}
					<em>ses propres</em> <code>frames</code> imbriqués, récursivement, puisqu’un petit-enfant
					plus profond n’est joignable que par l’intermédiaire de son parent immédiat.
				</li>
				<li>
					Un enfant injoignable fournit à la place <code>{"{ url, error }"}</code>, sans interrompre
					le reste de l’analyse. C’est le cas courant pour la plupart des contenus tiers intégrés :
					pas de responder coopératif, ou délai dépassé.
				</li>
				<li>
					Il s’agit d’un <strong>arbre, pas d’une liste à plat</strong>, une différence délibérée
					avec le <code>.frames(true)</code> du binding <code>@surea11y/playwright</code>. Celui-ci{" "}
					<em>peut</em> aplatir, parce que le <code>page.frames()</code> de Playwright fournit déjà
					tous les frames quelle que soit leur profondeur d’imbrication. Un relais{" "}
					<code>postMessage</code> n’a pas cette vue globale, donc l’imbrication est exprimée par la
					structure.
				</li>
				<li>
					<strong>Les générateurs de rapports prennent l’arbre tel quel.</strong>{" "}
					<code>renderHtmlReport</code>, <code>renderSarifReport</code>,{" "}
					<code>renderJunitReport</code>, <code>buildBaselineEntries</code>,{" "}
					<code>matchBaseline</code> et <code>renderEarlReport</code> en rapportent chaque frame.
					Chaque frame qui a répondu donne ses propres constats, localisés dans son propre document.
					Chaque frame qui n’a pas répondu apparaît comme non analysé, pour que le trou dans la
					couverture ne se lise pas comme une réussite.
				</li>
				<li>
					Un frame est nommé par son <strong>chemin</strong> : les <code>selector</code> des
					éléments frame qui y mènent depuis la page, du plus extérieur au plus intérieur (
					<code>#checkout → iframe:nth-of-type(2)</code>).
				</li>
				<li>
					Les générateurs de rapports lèvent une <code>TypeError</code> pour tout ce qui n’est ni un
					résultat d’analyse ni un résultat multi-frames (un tableau, <code>null</code> ou{" "}
					<code>undefined</code> issu d’une analyse qui a échoué), au lieu de le présenter comme une
					analyse qui n’a rien trouvé.
				</li>
				<li>
					<strong>Ils acceptent aussi l’analyse de frames d’un binding.</strong> Le{" "}
					<code>.frames(true)</code> des bindings navigateur renvoie{" "}
					<code>{"{ topFrame, frames }"}</code>, chaque frame étant un résultat simple (ou{" "}
					<code>{"{ url, error }"}</code>) plutôt qu’une entrée imbriquée. Les générateurs de
					rapports, <code>getMargins</code> et <code>flattenCrossFrameResult</code> lisent chacun de
					ces frames comme analysé, nommé par le chemin <code>['iframe']</code>, puisqu’il ne porte
					pas de <code>selector</code>.
				</li>
				<li>
					<code>flattenCrossFrameResult(result)</code>, de <code>@surea11y/core</code>, liste les
					frames tels que les lisent les générateurs de rapports :{" "}
					<code>{"[{ frame: { path, title, url }, result }]"}</code>, ou <code>error</code> à la
					place de <code>result</code> pour un frame qui n’a pas répondu. La page vient d’abord, et
					chaque frame avant les frames qu’il contient. Le <code>path</code> de la page est{" "}
					<code>[]</code>. Un résultat d’analyse simple donne une seule entrée.
				</li>
			</ul>

			<h2 id="check-result">Un résultat de vérification (<code>checksResults[i]</code>)</h2>
			<CodeBlock
				lines={[
					"{",
					"  ruleId: string,",
					'  outcome: "pass" | "fail" | "cantTell" | "notApplicable",',
					'  outcomeNormalized: "pass" | "fail" | "cantTell" | "inapplicable",',
					'  severity: "minor" | "moderate" | "serious" | "critical",',
					'  ruleSeverity?: "minor" | "moderate" | "serious" | "critical", // the rule\'s own, when a profile gave it another',
					"  verdicts?: { [profile: string]: string },  // a scan of several profiles only: each profile's outcome",
					"  checkOutcome?: string,   // a scan of several profiles only: the rule's own outcome, which its WCAG criteria read",
					'  policyOutcome?: "pass" | "fail" | "cantTell" | "notApplicable", // what the rule found, when the policy made it cantTell',
					'  confidence: "high" | "medium" | "low",',
					'  type: "automatic" | "manual",',
					"  occurrences: Occurrence[],",
					"  title: string,",
					"  description: string,",
					"  i18n: { titleKey: string, descriptionKey: string, variantOfTitleKey?: string } | null,",
					"  meta: {",
					"    ruleId: string,",
					"    ruleInterfaceVersion: string,",
					"    ruleVersion: string,",
					"    normative: boolean,",
					"    atomic: boolean,",
					"    deprecated: boolean,",
					"    deprecation: object | null,",
					'    category: "perceivable" | "operable" | "understandable" | "robust" | null,',
					"    helpUrl: string,       // where to read how to fix it; \"\" when there is none",
					"    tags: string[],        // the rule's tags, its own and the engine's",
					"    normativeMappings: Array<{ standard: string, version: string, requirement: string, title: string,",
					"      conformanceLevel?: string, wcagSc?: string[], url?: string, understandingUrl?: string }>,",
					"    standard: string | null,",
					"    applicability: string,",
					"    expectation: string,",
					"    references: string[],",
					"    requirements: object | null,",
					"    mappings: object | null",
					"  },",
					"  engineOptions: object,   // the resolved engineOptions this rule actually ran under",
					"  schemaVersion: string,",
					"  rollupIds: string[],     // the rulesResults entries that group this rule in this run; [] if none",
					"  occurrencesOmitted?: number,  // output.maxOccurrencesPerRule only: how many occurrences were left out",
					"  occurrencesOmittedByOutcome?: { fail?: number, cantTell?: number, pass?: number, notApplicable?: number },",
					"  occurrencesOmittedLeaningFail?: number,  // of the cantTell ones left out, those that lean fail",
					"  variantOf?: string,      // a pack's variant only: the id of the rule it runs at other settings; i18n.variantOfTitleKey is that rule's titleKey",
					"  data?: object,           // page-level data a rule reports whatever its outcome; see below",
					"  margin?: {               // the closest a measurement came to its threshold while meeting it; see below",
					'    measure: string,       // "contrast-ratio" | "overflow-px" | "target-size-px" | ... (open set)',
					'    unit: "px" | "ratio",  // open set',
					'    limit: "min" | "max",',
					"    threshold: number,",
					"    value: number,",
					"    headroom: number,      // >= 0",
					"    measuredCount: number,",
					"    selector?: string,",
					"    shadowHostSelectors?: string[],  // as on an occurrence",
					"    structuralPath?: number[],",
					"    context?: object       // rule-specific; not a stable contract",
					"  },",
					"  wcagVersionScope?: {     // present only when the target WCAG version changed this outcome",
					'    target: "2.0" | "2.1" | "2.2",',
					"    removedSc: string[],",
					'    coercedFrom: "fail",',
					'    by?: "errata"         // 2.0 or 2.1: their errata count the criterion as always satisfied',
					"  },",
					"  ancestorWalkLimit?: {    // present only when a failed element is nested deeper than the engine walks up from it",
					"    limit: number,         // 10000: the ancestors read, the element included",
					"    occurrences: number,   // the fail-tier occurrences made cantTell-tier",
					'    coercedFrom?: "fail"   // no fail-tier occurrence was left, so the outcome went from fail to cantTell',
					"  },",
					"  excludedOccurrences?: {  // present only when the rule reported on elements left out with excludeSelectors",
					"    dropped: number,       // the occurrences dropped",
					'    coercedFrom?: "fail" | "cantTell" | "pass"  // the outcome changed; notApplicable when none was left',
					"  },",
					"  error?: string           // present when the rule did not complete, or the engine noted a change — see below",
					"}",
				]}
			/>
			<p>Remarques sur ses champs :</p>
			<dl>
				<dt><code>outcome</code> et <code>outcomeNormalized</code></dt>
				<dd>
					Identiques, sauf que <code>notApplicable</code> devient <code>"inapplicable"</code> dans{" "}
					<code>outcomeNormalized</code>. Les deux sont fournis pour que vous puissiez vous aligner
					soit sur votre propre vocabulaire, soit sur celui du moteur.
				</dd>

				<dt>Règles manuelles (<code>type: "manual"</code>)</dt>
				<dd>
					<strong>Sous la politique par défaut <code>a11y</code>, elles renvoient{" "}
					<code>cantTell</code> plutôt que <code>fail</code>.</strong> Si la logique propre d’une
					règle manuelle aurait conclu à <code>fail</code>, le moteur le convertit en{" "}
					<code>cantTell</code> et ajoute une note explicative à <code>error</code>.
				</dd>
				<dd>
					Ce comportement est imposé de façon centralisée, et ce n’est pas à chaque règle d’y
					penser : <code>policy.coerceManualFailToCantTell</code>, activé par défaut sous le contrat
					de politique <code>a11y</code> (voir{" "}
					<a href={`${core}/docs/POLICY.md`}><code>POLICY.md</code></a>). Sous cette politique,{" "}
					<code>fail</code> est réservé aux constats déterministes <code>type: "automatic"</code>{" "}
					uniquement.
				</dd>

				<dt><code>meta.normativeMappings</code></dt>
				<dd>
					Ce qui relie un résultat de vérification à un critère de succès WCAG. Voir{" "}
					<a href="/conformance/wcag-mapping/">Correspondance de conformité WCAG</a> pour la façon
					dont elles sont agrégées.
				</dd>
				<dd>
					Une liste vide signifie que la règle n’a aucune correspondance formelle dans ce résultat.
					Elle ne dit pas si la règle est automatique ou manuelle : c’est <code>type</code> qui
					l’indique. <code>aria-allowed-role</code>, par exemple, est automatique et n’a aucune
					correspondance WCAG.
				</dd>
				<dd>
					<strong>La liste n’est pas réservée à WCAG.</strong> Quand l’analyse demande une autre
					norme (<code>engineOptions.mappings</code>, ou le profil d’une norme), chaque critère WCAG
					est suivi de l’exigence correspondante de cette norme. Pour EN 301 549, c’est la clause
					qui le reprend, une entrée par version qui inclut le critère :{" "}
					<code>{'{ standard: "EN 301 549", version: "V3.2.1" | "V4.1.1", requirement: "9.1.1.1", title, wcagSc: ["1.1.1"] }'}</code>
					.
				</dd>
				<dd>
					Une règle peut aussi citer les documents Understanding de WCAG (
					<code>type: "Understanding"</code>). Filtrez sur <code>standard</code>, et sur l’absence
					de <code>type</code>, avant de lire <code>requirement</code> comme un critère de succès.
					L’entrée WCAG d’un composite vient toujours en premier. Voir{" "}
					<a href="/conformance/wcag-mapping/#en-301-549">EN 301 549</a>.
				</dd>

				<dt><code>rollupIds</code></dt>
				<dd>
					Les composites de <code>rulesResults</code> qui regroupent cette règle dans cette
					exécution, y compris celles signalées parce que la sélection a nommé la règle seule. Une
					liste vide signifie que les résultats de la règle n’apparaissent dans aucune agrégation :
					qui ne lit que <code>rulesResults</code> ne les voit jamais. <code>heading-order</code>,
					par exemple, n’appartient à aucune agrégation WCAG.
				</dd>

				<dt><code>wcagVersionScope</code></dt>
				<dd>
					Présent uniquement lorsque la version WCAG cible de l’exécution a transformé le{" "}
					<code>fail</code> de cette règle en <code>cantTell</code>. Cela concerne une règle associée
					au critère 4.1.1 Analyse syntaxique (<code>duplicate-id</code>) : sous 2.2, qui a retiré ce
					critère, et sous 2.0 et 2.1, dont les errata de 2023 le considèrent comme toujours
					satisfait pour HTML et XML (<code>by: "errata"</code>).
				</dd>
				<dd>
					Un profil dont la norme conserve le texte du 4.1.1 (<code>en301549-v3.2.1</code>, ou le
					profil d’un pack avec <code>keepsParsing</code>) n’est pas converti.
				</dd>
				<dd>
					<code>removedSc</code> liste les critères concernés, <code>target</code> est la version de
					l’exécution, et <code>coercedFrom</code> est le résultat que la règle a elle-même renvoyé.
					Les occurrences sont celles de la règle, inchangées : rien n’a été supprimé, seul le
					verdict de conformité l’a été.
				</dd>
				<dd>
					Absent de tous les autres résultats, et <strong>jamais</strong> signalé via{" "}
					<code>error</code> : rien ne s’est mal passé. Voir{" "}
					<a href="/configuration/engine-options/#filtering-by-wcag-version">Filtrer par version de WCAG</a>.
				</dd>

				<dt><code>ancestorWalkLimit</code></dt>
				<dd>
					Core 1.16.0 et ultérieur. Le moteur lit chaque ancêtre d’un élément, à travers les shadow
					roots et les slots, pour savoir si quelque chose autour de lui le masque. Il en lit
					jusqu’à 10 000 : bien plus profond que ce qu’affiche un navigateur.
				</dd>
				<dd>
					Un échec sur un élément imbriqué plus profondément n’est pas certain, puisqu’un élément que
					le moteur n’a pas lu peut le masquer. Son occurrence passe au niveau <code>cantTell</code>,
					en gardant son code de raison, avec <code>uncertainty.code: "not-computable"</code> et des
					étapes propres au moteur qui demandent si l’élément est exposé.
				</dd>
				<dd>
					Le verdict de la règle sur chaque autre élément tient. Le résultat reste{" "}
					<code>fail</code> tant qu’il reste une occurrence de niveau <code>fail</code>, et devient{" "}
					<code>cantTell</code> sinon (<code>coercedFrom: "fail"</code>). Comme{" "}
					<code>wcagVersionScope</code>, il n’est pas signalé via <code>error</code> : la règle
					s’est terminée.
				</dd>

				<dt><code>data</code></dt>
				<dd>
					Présent seulement sur une règle qui rapporte quelque chose sur la page entière, quel que
					soit son résultat. Aucune règle de core ne le fait. Comme <code>data.details</code> sur
					une occurrence, ce n’est pas un contrat stable.
				</dd>

				<dt id="margin"><code>margin</code></dt>
				<dd>
					Présent seulement sur une règle qui en déclare une dans le catalogue (
					<code>getChecksCatalog()[i].margin</code>, <code>{"{ measure, unit, limit, band? }"}</code>
					). Il désigne l’élément qui s’est le plus approché du seuil tout en le respectant. Ainsi,
					un <code>pass</code> à 4,52:1 pour un seuil de 4,5:1, ou à 0,4 px de tronquer le texte, se
					distingue d’un <code>pass</code> confortable.
				</dd>
				<dd>
					Il figure lorsqu’au moins un élément a atteint le seuil de la règle et, si la déclaration
					a une <code>band</code>, s’en est approché dans cette bande. Cela inclut les résultats{" "}
					<code>fail</code> et <code>cantTell</code> lorsque certains éléments ont satisfait la
					règle. Un texte à 21:1 ou un bouton de 48 px n’est proche de rien, et aucune marge ne le
					dit.
				</dd>
				<dd>
					<code>band.relative</code> est une fraction du seuil. <code>contrast-minimum</code>,{" "}
					<code>contrast-enhanced</code> et <code>link-in-text-block</code>, avec <code>0.1</code>,
					ne rapportent une marge que pour un ratio à moins de 10 % de celui requis : de 4,5 à 4,95
					pour 4,5:1, de 3 à 3,3 pour 3:1.
				</dd>
				<dd>
					<code>band.absolute</code> est une quantité en <code>unit</code>.{" "}
					<code>target-size-minimum</code>, avec <code>6</code>, ne rapporte une cible que jusqu’à
					30 px. <code>text-spacing-content-loss</code>, avec <code>8</code>, ne rapporte une ligne
					qu’à partir de 6 px du bord de sa boîte.
				</dd>
				<dd>
					Une marge accompagne le résultat et n’est pas un constat. Elle n’ajoute, ne retire ni ne
					modifie jamais une occurrence, et les baselines, SARIF, JUnit et EARL l’ignorent.
				</dd>
				<dd>
					<code>limit</code> vaut <code>min</code> quand la valeur doit atteindre le seuil
					(contraste, taille) et <code>max</code> quand elle doit rester en dessous (débordement).{" "}
					<code>headroom</code> est la marge restante, en <code>unit</code> :{" "}
					<code>value - threshold</code> pour <code>min</code> et <code>threshold - value</code> pour{" "}
					<code>max</code>, jamais négative.
				</dd>
				<dd>
					<code>threshold</code> est le seuil appliqué à cet élément, qui peut varier d’un élément à
					l’autre (3:1 pour du texte de grande taille). Les pixels sont donnés à une décimale : les
					pixels CSS et des seuils comme la moitié d’une police de 15px sont fractionnaires, et un
					affichage les arrondit pour les personnes. Un rapport de contraste n’est pas arrondi,
					puisque les WCAG n’arrondissent pas le contraste.
				</dd>
				<dd>
					En cas d’égalité, c’est le premier élément dans l’ordre du document qui l’emporte, si bien
					qu’une page donne toujours la même marge. <code>measure</code> et <code>unit</code> sont
					des ensembles ouverts qui peuvent s’enrichir dans une version mineure.{" "}
					<code>context</code> est propre à la règle et, comme <code>data.details</code>, ce n’est
					pas un contrat stable.
				</dd>
				<dd>
					<code>getMargins(result)</code> renvoie toutes les marges d’un résultat sous la forme{" "}
					<code>{"[{ ruleId, ...margin }]"}</code>, triées par <code>ruleId</code>. Pour un résultat
					multi-frames, il renvoie celles de chaque frame, celles d’un frame enfant avec{" "}
					<code>frame</code>, le chemin qui y mène.
				</dd>

				<dt><code>excludedOccurrences</code></dt>
				<dd>
					Les éléments écartés avec <code>excludeSelectors</code> (global, ou celui de la règle dans{" "}
					<code>rules[ruleId]</code>) sont ignorés par toutes les règles, et le moteur y tient chaque
					règle. Une occurrence signalée sur un tel élément est écartée, quelle que soit la façon
					dont la règle l’a trouvée : qu’elle nomme l’élément, un nœud de texte qu’il contient ou
					seulement son sélecteur. Il en va de même pour un élément du document d’un frame situé
					dans une zone écartée.
				</dd>
				<dd>
					Les règles de core n’en signalent jamais. Une règle de pack ou personnalisée qui parcourt
					elle-même le document et oublie <code>helpers.isExcluded</code> le peut.{" "}
					<code>dropped</code> les compte, et c’est aussi noté dans <code>error</code>, pour que
					l’auteur de la règle le sache.
				</dd>
				<dd>
					Un résultat qui se retrouve sans occurrence n’a rien trouvé hors de ces zones. Il devient{" "}
					<code>notApplicable</code>, car le moteur ne peut pas dire si le reste de la page était
					conforme ou si la règle n’avait rien à y juger.
				</dd>
				<dd>
					Un résultat qui garde des occurrences prend le résultat qu’elles indiquent. Un{" "}
					<code>fail</code> dont toutes les occurrences de niveau <code>fail</code> ont été écartées
					devient <code>cantTell</code> s’il reste une occurrence de niveau <code>cantTell</code>,
					et <code>pass</code> s’il ne reste que des occurrences de niveau <code>pass</code>. Un{" "}
					<code>cantTell</code> qui ne garde que des réussites devient <code>pass</code>.
				</dd>
				<dd>
					<code>coercedFrom</code> indique ce que la règle a dit chaque fois que le résultat a
					changé. Absent quand rien n’a été écarté, comme dans toute analyse sans exclusion.
				</dd>

				<dt><code>error</code></dt>
				<dd>
					Présent quand la règle ne s’est pas terminée, ou quand le moteur a modifié ou ignoré une
					partie de ce que la règle a renvoyé.
				</dd>
				<dd>
					Une règle qui a levé une exception, ou renvoyé quelque chose qui n’est pas un résultat,
					apparaît toujours sous la forme <code>outcome: "cantTell"</code> avec{" "}
					<code>occurrences: []</code> et <code>error</code> contenant le message de l’exception.{" "}
					<code>cantTell</code> sans occurrence et avec une <code>error</code> permet donc de
					reconnaître une règle qui ne s’est pas terminée. Le moteur ne laisse jamais une règle
					défaillante faire planter toute l’analyse.
				</dd>
				<dd>
					Sinon, <code>error</code> contient les notes du moteur, jointes par <code>|</code> après
					toute <code>error</code> que la règle a elle-même renvoyée. Ces résultats gardent leurs
					autres occurrences : la règle s’est terminée.
				</dd>
				<dd>
					Le moteur note :
					<ul>
						<li>la conversion des échecs manuels décrite ci-dessus ;</li>
						<li>un <code>outcome</code> ou une <code>severity</code> hors de son ensemble ;</li>
						<li>un <code>type</code> différent de celui de son meta ;</li>
						<li>des occurrences qui ne sont pas des objets (écartées) ;</li>
						<li>
							un <code>policyOutcome</code> ou un <code>ruleSeverity</code> renvoyé par la règle
							(non retenu : le moteur définit les deux) ;
						</li>
						<li>un <code>uncertainty.code</code> hors de l’ensemble fermé ;</li>
						<li>un <code>occurrenceOutcome</code> qui n’est aucun niveau ;</li>
						<li>
							des occurrences sur des éléments écartés (supprimées ; voir{" "}
							<code>excludedOccurrences</code>).
						</li>
					</ul>
				</dd>
				<dd>
					Un résultat de core antérieur à la 1.16.0 notait aussi ici un <code>fail</code> avant
					lequel s’arrêtait le parcours des ancêtres, limité à 200 étapes ; voir{" "}
					<code>ancestorWalkLimit</code>.
				</dd>

				<dt><code>occurrencesOmitted</code>, <code>occurrencesOmittedByOutcome</code></dt>
				<dd>
					Présents seulement quand <code>engineOptions.output.maxOccurrencesPerRule</code> a gardé
					moins d’occurrences que la règle n’en a trouvé (voir{" "}
					<a href="#occurrence-cap">Un résultat plafonné</a>). Combien ont été laissées de côté, et
					combien d’entre elles sont de chaque niveau : <code>fail</code>, <code>cantTell</code>,{" "}
					<code>pass</code>, <code>notApplicable</code>, chacun seulement quand il y en a.
				</dd>

				<dt><code>occurrencesOmittedLeaningFail</code></dt>
				<dd>
					Seulement quand il y en a : les occurrences non tranchées laissées de côté dont la{" "}
					<code>lean</code> penche vers l’échec. Les blocages sur la tendance les comptent (
					<code>leanFailAs</code>, le <code>leanFail</code> de <code>matchBaseline</code>).{" "}
					<code>leaningFailures</code> ne liste que celles gardées.
				</dd>

				<dt><code>policyOutcome</code></dt>
				<dd>
					Présent quand les <code>allowedOutcomes</code> de la politique n’autorisent pas le
					résultat trouvé par la règle. Le résultat est alors <code>cantTell</code>, avec ici le
					résultat propre de la règle et sans <code>error</code>, pour que les générateurs de
					rapports ne le lisent pas comme une règle qui ne s’est pas terminée.
				</dd>

				<dt><code>engineOptions</code></dt>
				<dd>
					L’objet d’options <em>résolu</em>, après application des valeurs par défaut de locale et
					de contraste, et non littéralement ce que vous avez passé. Servez-vous-en pour vérifier ce
					qu’une règle donnée a réellement reçu, en particulier la <code>locale</code> résolue et{" "}
					<code>contrast.mode</code>/<code>contrast.rootCanvasFallback</code>.
				</dd>
				<dd>
					<code>contrast.rootCanvasFallback</code> vaut blanc lorsque l’appelant n’en a donné aucun.{" "}
					<code>contrast.rootCanvasFallbackSet</code> indique lequel des deux : <code>true</code>{" "}
					pour une couleur donnée par l’appelant, <code>false</code> pour la valeur par défaut.
				</dd>
				<dd>
					Il omet <code>messages</code>, les dictionnaires avec lesquels l’exécution a traduit (un
					fichier de locale séparé dans le bundle pour navigateur, ou vos propres chaînes). Ce sont
					des données, pas un réglage, et une copie sur chaque résultat ferait peser une analyse des
					dizaines de mégaoctets. <code>engine.locale</code> indique quel dictionnaire a été utilisé.
				</dd>
				<dd>
					Trois autres options sont reprises telles que les règles les ont vues, pour que le
					résultat reste des données que <code>JSON.stringify</code> et{" "}
					<code>structuredClone</code> (<code>postMessage</code>) transportent :
					<ul>
						<li><code>probes</code>, comme la copie plafonnée que lisent les règles ;</li>
						<li>
							<code>customRules</code>, sous la forme <code>{"[{ id }]"}</code> : une entrée par
							règle personnalisée dotée d’un id, sans ses fonctions ;
						</li>
						<li>
							<code>styleSheetTexts</code>, sous la forme <code>{"[{ href }]"}</code> : une entrée
							par feuille fournie, sans son texte, car le CSS d’une page sur chaque résultat serait
							multiplié par le nombre de règles.
						</li>
					</ul>
				</dd>
			</dl>

			<h2 id="occurrence">Une occurrence (<code>occurrences[i]</code>)</h2>
			<p>
				Un <code>fail</code> a toujours au moins une occurrence. Le <code>fail</code> d’une règle
				personnalisée qui ne nomme aucun élément en reçoit une sur l’élément du document (
				<code>selector: "html"</code>, code de raison <code>FAIL_WITHOUT_OCCURRENCE</code>).
			</p>
			<p>
				Sinon, les occurrences ne sont normalement présentes que lorsque <code>outcome</code> vaut{" "}
				<code>fail</code> ou <code>cantTell</code>. Un résultat <code>pass</code> a{" "}
				<code>occurrences: []</code>, puisque ce moteur n’énumère pas les éléments qu’il a validés,
				seulement ceux qu’il a signalés.
			</p>
			<p>
				Les règles de contraste font exception : leur <code>pass</code> porte une occurrence qui
				décrit l’analyse (la quantité de texte éligible et calculable), avec un{" "}
				<code>selector</code> vide. Ainsi, un <code>pass</code> sans aucun texte se distingue d’un{" "}
				<code>pass</code> sur une page pleine de texte.
			</p>
			<p>
				Un <code>notApplicable</code> de core ne nomme aucune occurrence. Quand les règles de
				contraste sont <code>notApplicable</code> parce qu’aucun texte n’avait d’arrière-plan
				calculable, elles indiquent combien de texte elles ont examiné dans le propre{" "}
				<code>data.details</code> du résultat (<code>eligibleTextCount</code>,{" "}
				<code>computableTextCount</code>). <code>contrast-computable</code> signale chaque texte
				qu’elle n’a pas pu mesurer comme <code>cantTell</code>.
			</p>
			<p>
				La différence entre « vérifié, rien à signaler » et « impossible à vérifier » est une
				différence que ce moteur signale au lieu de la masquer. Une règle de pack ou personnalisée
				qui n’avait rien à juger peut toujours joindre une occurrence unique expliquant pourquoi.
				Une telle occurrence décrit l’analyse, pas un élément, donc son <code>selector</code> est
				vide.
			</p>
			<p>
				<strong>Ne lisez pas <code>occurrences.length</code> comme un nombre de violations sans
				vérifier d’abord <code>outcome</code>.</strong>
			</p>
			<CodeBlock
				lines={[
					"{",
					"  selector: string,",
					"  html: string,",
					"  structuralPath: number[] | null,",
					"  shadowHostSelectors?: string[],",
					"  summary: string,",
					"  hint: string,",
					"  i18n: { summaryKey: string, hintKey: string, params: object } | null,",
					'  occurrenceOutcome?: "fail" | "cantTell" | "pass",   // present when the rule graded its findings into tiers; "pass" marks one that passes',
					"  verdicts?: { [profile: string]: string },  // a scan of several profiles only",
					"  uncertainty?: {          // present only on a cantTell-tier occurrence",
					'    code: "not-computable" | "runtime-dependent" | "spec-only"',
					'        | "equivalence-unknown" | "judgement-required" | "out-of-scope",',
					"    needed?: string,       // what would settle the question",
					"    evidence?: object      // what the rule did establish, rule-specific",
					"  },",
					"  lean?: {                 // present only on a cantTell-tier occurrence, and only with evidence",
					'    toward: "pass" | "fail",',
					"    why: string,           // localized: what in the page points that way",
					"    signals: { signal: string, value: string | number | boolean | null }[],",
					"    caution?: string,      // localized: what could make it wrong",
					"    measured?: { agreed: number, cases: number, corpus?: string, coreVersion?: string },",
					"    i18n?: { whyKey?: string, cautionKey?: string, params?: object }",
					"  },",
					"  howToCheck?: {           // present only on a cantTell-tier occurrence, when the rule says",
					"    steps: string[],       // localized: what a person does, in order",
					"    passWhen: string,      // localized: what they see if it passes",
					"    failWhen: string       // localized: what they see if it fails",
					"  },",
					'  severity?: "minor" | "moderate" | "serious" | "critical",  // a fail- or cantTell-tier finding of a rule that grades them',
					'  ruleSeverity?: "minor" | "moderate" | "serious" | "critical",  // its rule\'s, when the applied profile gave another',
					"  severityBasis?: {        // with severity: which of the rule's severities the finding meets",
					"    key: string,",
					"    why: string,           // localized: why it has that severity",
					"    i18n?: { whyKey: string }",
					"  },",
					"  data?: {               // absent on manual-review's page-level finding",
					"    visibilityFilter?: { eligible?: boolean, targetSet: string, accEligible: boolean | null, reasons: string[] },",
					"    details?: object   // rule-specific, non-normative — see below",
					"  }",
					"}",
				]}
			/>
			<dl>
				<dt><code>selector</code></dt>
				<dd>
					Un sélecteur CSS construit au mieux pour retrouver l’élément signalé (voir{" "}
					<code>helpers.buildSelector</code> dans <code>RULE_AUTHORING.md</code>). Un id, un test
					id, un <code>name</code> ou un <code>aria-label</code> ne sert d’ancre que lorsqu’aucun
					autre élément du document ne le porte, éléments masqués, exclus et hors périmètre compris,
					puisque <code>querySelector</code> le résout sur tout le document. Sinon, le sélecteur est
					un chemin.
				</dd>
				<dd>
					Une valeur de plus de 256 caractères ne sert pas non plus d’ancre, si bien qu’un
					sélecteur reste court quoi que la page mette dans un attribut. Un caractère de contrôle
					dans une valeur est échappé comme le lit CSS (<code>\a </code> pour un saut de ligne).
				</dd>
				<dd>
					Son unicité n’est pas garantie pour toutes les structures DOM. Un élément situé dans une
					shadow root est nommé dans son propre arbre (<code>shadowHostSelectors</code> y mène), et le
					chemin d’un élément très profond est raccourci par le haut. Sur 255 pages de test et pages
					réelles, 15 des 39 857 sélecteurs ne désignaient pas exactement leur élément, tous de ces
					types.
				</dd>
				<dd>
					Pour un élément situé dans un arbre shadow, <code>selector</code> se résout dans sa shadow
					root, et <code>shadowHostSelectors</code> indique comment y parvenir.
				</dd>
				<dd>
					Une exception : une règle dont le constat <em>est</em> un élément absent.{" "}
					<code>page-title-present</code> signale un <code>&lt;title&gt;</code> manquant avec le
					sélecteur de <code>&lt;head&gt;</code>, là où il devrait se trouver (
					<code>&lt;html&gt;</code> sans <code>&lt;head&gt;</code>), et un <code>html</code> valant{" "}
					<code>&lt;title&gt;(missing)&lt;/title&gt;</code>, qui n’existe pas sur la page.
				</dd>
				<dd>
					Ce <code>html</code> est une constante, donc l’empreinte qu’il alimente reste stable.
					Mais{" "}
					<strong>ne le considérez pas comme du vrai balisage sans vérifier que la règle a signalé
					quelque chose qui existe</strong>.
				</dd>

				<dt><code>shadowHostSelectors</code></dt>
				<dd>
					Présent uniquement pour un élément situé dans un arbre shadow : les sélecteurs des shadow
					hosts qui y mènent, du plus externe au plus interne, chacun résolu dans l’arbre qui le
					contient. Ainsi,{" "}
					<code>document.querySelector(s[0]).shadowRoot.querySelector(s[1])…shadowRoot.querySelector(selector)</code>{" "}
					trouve l’élément.
				</dd>
				<dd>
					Deux composants au contenu identique donnent le même <code>selector</code> et se
					distinguent ici. Comme <code>selector</code>, il ne fait pas partie de l’identité d’un
					constat.
				</dd>
				<dd>
					Le <a href="/results-reports/html-report/">rapport HTML</a>,{" "}
					<a href="/results-reports/sarif-report/">SARIF</a> (<code>logicalLocations</code>),{" "}
					<a href="/results-reports/junit-report/">JUnit</a> et les entrées de baseline affichent les
					deux comme un seul emplacement : les hôtes puis le sélecteur, joints par{" "}
					<code>{" >>> "}</code> (<code>{"#card >>> img"}</code>).
				</dd>

				<dt><code>html</code></dt>
				<dd>
					Un extrait outer-HTML de l’élément signalé, coupé à 2 000 caractères. Servez-vous-en pour
					montrer l’élément et, pour un élément situé dans un arbre shadow, lisez-le avec{" "}
					<code>shadowHostSelectors</code>.
				</dd>
				<dd>
					Pour <code>&lt;html&gt;</code>, <code>&lt;head&gt;</code> et <code>&lt;body&gt;</code>,
					qui contiennent toute la page, c’est la seule balise ouvrante (
					<code>&lt;html class="x"&gt;</code>), si bien qu’un constat portant sur la page garde son
					identité quand le reste du contenu change.
				</dd>

				<dt><code>structuralPath</code></dt>
				<dd>
					Le chemin d’indices de frères de l’élément signalé, depuis <code>documentElement</code>{" "}
					jusqu’à lui (par ex. <code>[1, 0, 2]</code>). <code>[]</code> si l’élément <em>est</em>{" "}
					<code>documentElement</code>. <code>null</code> s’il n’a pas pu être déterminé, ce qui
					inclut tout élément situé dans un arbre shadow : utilisez alors{" "}
					<code>shadowHostSelectors</code> et <code>selector</code>.
				</dd>
				<dd>
					Un mécanisme d’identification d’élément plus robuste que <code>selector</code> seul. Il
					résiste à des changements du DOM qui casseraient une chaîne de sélecteur (le renommage
					d’un id ou d’une classe, par exemple), au{" "}
					<strong>prix de ne pas pouvoir servir de vrai sélecteur CSS</strong>.
				</dd>

				<dt><code>summary</code></dt>
				<dd>
					Lisible par un humain, déjà localisé (« <span lang="en">This button has no accessible name.</span> »).
					Le texte de la page qu’il cite (un id, un rôle, un libellé) est coupé à 120 caractères, et
					une liste qu’il cite s’arrête après cinq éléments avec <code>…</code>.
				</dd>
				<dd>
					Un nombre décimal y est écrit avec le séparateur décimal de la langue du message, non de
					sa région : « 2,85:1 » en français, en allemand et en espagnol, « 2.85:1 » en anglais et
					en japonais. Core 1.18.0 et ultérieur.
				</dd>

				<dt><code>hint</code></dt>
				<dd>Conseil de correction lisible par un humain, déjà localisé.</dd>

				<dt><code>i18n</code></dt>
				<dd>
					Les clés de traduction brutes derrière <code>summary</code>/<code>hint</code>, si vous
					voulez les afficher vous-même dans une autre langue sans relancer l’analyse.{" "}
					<code>null</code> si l’occurrence n’a pas utilisé d’i18n à base de clés.
				</dd>
				<dd>
					<code>params</code> garde chaque valeur non formatée, un nombre décimal avec un point (
					<code>ratio: "2.85"</code>, une chaîne). <code>data.details</code> et <code>metrics</code>{" "}
					gardent des nombres : seul le texte du message suit la langue.
				</dd>

				<dt><code>data.visibilityFilter</code></dt>
				<dd>
					Présent sur la plupart des occurrences : pourquoi le moteur a jugé cet élément éligible
					(ou non) selon le modèle d’éligibilité utilisé par la règle.
				</dd>
				<dd>
					<code>eligible</code> en est le résultat. Il est absent sur les constats de niveau page de{" "}
					<code>bypass-blocks-present</code>, <code>html-lang-attr-present</code> et{" "}
					<code>page-title-present</code>.
				</dd>
				<dd>
					<code>targetSet</code> indique quel modèle l’a produit : <code>'dom'</code> est la
					visibilité DOM/CSS brute, pour la plupart des règles ; <code>'acc'</code> est
					l’éligibilité selon l’arbre d’accessibilité. <code>accEligible</code> reprend{" "}
					<code>eligible</code> uniquement lorsque <code>targetSet</code> vaut <code>'acc'</code>,
					sinon <code>null</code>. <code>reasons</code> est une liste de codes d’exclusion lisibles
					par une machine lorsque <code>eligible: false</code>.
				</dd>

				<dt><code>data.details</code></dt>
				<dd>
					Données structurées propres à la règle (métriques calculées, références résolues). Elles
					sont <strong>non normatives</strong> : utiles pour construire une interface plus riche ou
					pour déboguer, mais elles ne changent jamais le sens de <code>outcome</code>/
					<code>severity</code>. Leur forme varie selon la règle ; considérez-les comme un contexte
					supplémentaire fourni au mieux, pas comme un contrat stable.
				</dd>
				<dd>
					La seule exception est <code>data.details.reasonCode</code>, qui <strong>est</strong>{" "}
					stable. Il identifie <em>lequel</em> des constats d’une règle il s’agit, et forme avec{" "}
					<code>ruleId</code> et <code>html</code> l’empreinte sur laquelle reposent les baselines
					et SARIF. Une règle peut recevoir un nouveau code de raison dans une version mineure, ou en
					scinder un selon sa cause ; voir{" "}
					<a href={`${core}/docs/API_STABILITY.md#finding-identity`}>
						<code>API_STABILITY.md</code>
					</a>
					.
				</dd>
				<dd>
					Quelques autres champs sont stables eux aussi ; voir{" "}
					<a href="#stable-detail-fields">Champs de détail stables</a>. La page de chaque règle
					liste les champs que portent ses constats, sous « Ce que rapporte un constat ».
				</dd>

				<dt><code>occurrenceOutcome</code></dt>
				<dd>
					Le niveau auquel appartient cette occurrence, pour une règle qui a réparti ses constats
					entre un niveau <code>fail</code> certain et un niveau <code>cantTell</code> à revoir. Une
					règle qui ne signale qu’un seul niveau l’omet ; l’<code>outcome</code> du résultat
					lui-même est alors le niveau de l’occurrence.
				</dd>
				<dd>
					<code>occurrenceOutcome(check, occurrence)</code>, de <code>@surea11y/core</code>, donne
					le niveau tel que le lit chaque reporter, dans les deux cas. Elle donne{" "}
					<code>'pass'</code> pour une occurrence d’une vérification réussie, et pour une occurrence
					marquée <code>'pass'</code> dans une vérification en échec ou non tranchée. SARIF, JUnit,
					le rapport HTML et les baselines ne comptent pas une telle occurrence comme un échec.
				</dd>
				<dd>
					Un <code>switch</code> exhaustif sur cette valeur a besoin d’un cas <code>'pass'</code>.
					Avant core 1.16.0, elle donnait <code>null</code> pour une occurrence d’une vérification
					réussie, et avant la 1.18.0 le résultat de la vérification pour une occurrence marquée{" "}
					<code>'pass'</code>.
				</dd>
				<dd>
					Le résultat concorde toujours avec les niveaux, si bien que SARIF, JUnit, EARL et les
					baselines donnent une seule réponse. Toute occurrence de niveau <code>fail</code> le rend{" "}
					<code>fail</code>, et un <code>fail</code> dont toutes les occurrences sont de niveau{" "}
					<code>cantTell</code> devient <code>cantTell</code>. Sous la politique par défaut, une
					règle manuelle n’est jamais <code>fail</code>.
				</dd>
				<dd>
					Le moteur tranche pour une règle personnalisée ou de pack qui les renvoie en désaccord, et
					lit le niveau qu’elle donne quelle que soit la casse (<code>'FAIL'</code> est{" "}
					<code>fail</code>). Toute autre valeur (<code>'bogus'</code>) est écartée, si bien que
					l’occurrence prend le résultat de la règle, et l’<code>error</code> du résultat le signale.
				</dd>
				<dd>
					Les reporters lisent un résultat enregistré avant que le moteur ne le fasse selon la même
					règle, sous la politique que consignent ses <code>engineOptions</code>, et recalculent ses
					agrégations WCAG à partir de ce qu’ils ont lu.
				</dd>

				<dt><code>uncertainty</code></dt>
				<dd>
					Pourquoi ce constat n’a pas pu être tranché. Voir{" "}
					<a href="#uncertainty-codes">Codes d’incertitude</a> ci-dessous.
				</dd>

				<dt><code>lean</code></dt>
				<dd>
					De quel côté penche ce constat non tranché, lorsque la page fournit des indices dans un
					sens. Voir <a href="#leans">Tendances</a> ci-dessous.
				</dd>

				<dt><code>howToCheck</code></dt>
				<dd>
					Comment une personne tranche ce constat. Voir{" "}
					<a href="#how-to-check">Comment vérifier</a> ci-dessous.
				</dd>

				<dt><code>severity</code>, <code>severityBasis</code>, <code>ruleSeverity</code></dt>
				<dd>
					La gravité propre du constat, sur un constat en échec ou non tranché d’une règle qui
					attribue une gravité à chacun de ses constats, et le niveau de sa règle qu’il atteint,
					avec la raison. Absents ailleurs : la <code>severity</code> du résultat est alors celle
					du constat. Voir{" "}
					<a href="#severity-and-confidence-values">Valeurs de gravité et de confiance</a>{" "}
					ci-dessous.
				</dd>
			</dl>

			<h3 id="stable-detail-fields">Champs de détail stables</h3>
			<p>
				Outre <code>reasonCode</code>, ces champs de <code>data.details</code> sont stables, pour
				qu’un rapport ou un pack sache quel type de texte, de liste, de widget, de lien ou de message
				a échoué :
			</p>
			<ul>
				<li>
					les champs de taille et de ratio d’un échec de contraste : <code>metrics.ratio</code>,{" "}
					<code>metrics.threshold</code>, et, dans <code>typography</code>,{" "}
					<code>fontSizePx</code>, <code>fontSizePt</code>, <code>fontWeight</code>,{" "}
					<code>isBold</code> et <code>isLargeText</code> ;
				</li>
				<li>
					<code>element</code> dans les constats de <code>list-children-valid</code>,{" "}
					<code>parentElement</code> dans ceux de <code>listitem-parent-valid</code> et{" "}
					<code>role</code> dans ceux de <code>aria-role-name-present</code> ;
				</li>
				<li>
					les mêmes champs <code>typography</code> sur un constat de{" "}
					<code>contrast-computable</code>, le texte dont le contraste n’a pas pu être calculé, avec{" "}
					<code>isLargeText</code> selon la définition de core : 24 px, ou 14 pt et gras (core
					1.16.0 et ultérieur) ;
				</li>
				<li>
					<code>linkKind</code> dans les constats de <code>link-name-quality</code> et de{" "}
					<code>identical-links-same-purpose</code>, ce dont le lien est fait : <code>text</code>,{" "}
					<code>image</code>, <code>composite</code> ou <code>svg</code> (core 1.16.0 et
					ultérieur) ;
				</li>
				<li>
					<code>messageKind</code> dans les constats de <code>live-region-announcements</code>, le
					type de message que la région déclare porter : <code>status</code>, <code>alert</code>,{" "}
					<code>log</code>, <code>progress</code> ou <code>unknown</code>. Il est lu dans son rôle et
					ses attributs de région live, jamais dans son texte (core 1.16.0 et ultérieur) ;
				</li>
				<li>
					<code>data.details.evidenceState</code> (core 1.15.0 et ultérieur), sur un constat qui
					n’apparaît que dans un état où la règle a mis la page et dont elle l’a sortie avant que le
					navigateur ne l’affiche. Il nomme cet état : <code>text-spacing</code>, sur les constats de{" "}
					<code>text-spacing-content-loss</code> portant sur un texte coupé, superposé ou bloqué au
					défilement.
				</li>
			</ul>
			<p>
				<code>linkKind</code> et <code>messageKind</code> peuvent gagner des valeurs dans une version
				mineure. Avec <code>evidenceState</code>, un outil peut remettre la page dans cet état avec{" "}
				<code>evidenceState()</code> afin d’illustrer le constat, comme le font les{" "}
				<code>.screenshots()</code> des bindings.
			</p>

			<h3 id="uncertainty-codes">Codes d’incertitude</h3>
			<p>
				Un <code>cantTell</code> indique que le moteur n’a pas tranché. <code>uncertainty</code>{" "}
				indique <strong>pourquoi</strong>, à partir d’un vocabulaire fermé, pour qu’un consommateur
				puisse agir selon la raison plutôt que d’analyser une chaîne de résumé.
			</p>
			<p>
				Il n’est présent que sur une occurrence de niveau <code>cantTell</code> : une occurrence de
				niveau <code>fail</code> affirmerait que la règle a à la fois tranché et pas tranché, donc
				le moteur le retire. Une incertitude dont le <code>code</code> ne fait pas partie des codes
				ci-dessous est également écartée, et l’<code>error</code> de la règle nomme ce code.
			</p>
			<DataTable
				label="Codes d’incertitude"
				rowKey="id"
				columns={[
					{ key: "code", label: "code", width: "20%" },
					{ key: "meaning", label: "Signification", wrap: true, width: "40%" },
					{ key: "shape", label: "Cas typique", wrap: true },
				]}
				rows={uncertaintyRows}
			/>
			<p>
				<code>needed</code> indique, en une phrase, ce qui permettrait de trancher : ce que la
				personne qui relit doit aller vérifier. <code>evidence</code> contient ce que la règle{" "}
				<em>a</em> établi, pour que cette personne parte du travail du moteur au lieu de le refaire.
				Sa forme est propre à la règle et, comme <code>data.details</code>, ne constitue pas un
				contrat stable.
			</p>
			<p>
				Le <code>code</code>, lui, est stable. De nouveaux codes peuvent être ajoutés dans une
				version mineure, mais un code existant ne change pas de sens. Prévoyez un traitement pour les
				codes que vous connaissez et{" "}
				<strong>traitez un code inconnu comme « à revoir » plutôt que comme une erreur</strong>.
			</p>
			<p>
				Toute règle automatique susceptible de renvoyer <code>cantTell</code> le fournit, et un test
				y veille pour qu’une nouvelle règle ne puisse pas arriver sans lui. Le code{" "}
				<code>out-of-scope</code> est ajouté par le moteur et non par une règle, sur les mêmes
				occurrences que celles qui produisent un <code>wcagVersionScope</code> au niveau du
				résultat.
			</p>
			<p>
				Les règles manuelles ne le portent pas : <code>judgement-required</code> est précisément ce
				que signifie déjà <code>type: "manual"</code>, donc le répéter pour chaque occurrence
				n’apporterait rien que le résultat ne dise déjà.
			</p>

			<h3 id="leans">Tendances</h3>
			<p>
				Un <code>cantTell</code> peut tout de même pencher d’un côté. <code>lean</code> indique
				lequel, lorsque la page fournit des indices en ce sens.{" "}
				<strong>Le résultat reste <code>cantTell</code></strong> : une tendance est un conseil, pas
				un verdict, et rien de ce qui lit les résultats ou les niveaux ne change à cause d’elle.
			</p>
			<dl>
				<dt><code>toward</code></dt>
				<dd>La réponse que ces indices rendent probable.</dd>

				<dt><code>why</code></dt>
				<dd>En quoi consistent ces indices.</dd>

				<dt><code>signals</code></dt>
				<dd>
					Les faits que la règle a lus, chacun sous la forme d’un nom en kebab-case et d’une valeur
					simple, pour qu’un outil puisse les afficher ou les pondérer.
				</dd>

				<dt><code>caution</code></dt>
				<dd>
					Ce qui pourrait rendre la tendance fausse, lorsque <code>uncertainty.needed</code> ne le
					dit pas clairement.
				</dd>

				<dt><code>measured</code></dt>
				<dd>
					Présent une fois qu’une tendance a été comptée sur au moins cinq cas dont la réponse est
					connue : combien de fois elle a eu raison (<code>agreed</code>) sur combien de cas (
					<code>cases</code>), de quel corpus ils proviennent (<code>corpus</code>, avec la date de
					lecture) et quelle version de core les a comptés (<code>coreVersion</code>).
				</dd>

				<dt><code>i18n</code></dt>
				<dd>
					Les clés et paramètres de <code>why</code> et <code>caution</code>, comme le fait le{" "}
					<code>i18n</code> d’une occurrence pour <code>summary</code> et <code>hint</code>.{" "}
					<code>why</code> et <code>caution</code> eux-mêmes sont dans la langue de l’analyse.
				</dd>
			</dl>
			<p>
				<a href={`${core}/docs/LEANS.md`}><code>LEANS.md</code></a> est le guide pour les personnes
				qui lisent des rapports et celles qui construisent des outils : quels constats penchent et
				pourquoi, comment une tendance est mesurée, et quelle confiance lui accorder.
			</p>
			<p>
				<code>lean</code> n’est présent que là où la règle dispose d’indices.{" "}
				<strong>Son absence est aussi une information</strong> : seule une personne peut juger ce
				constat. Comme <code>uncertainty</code>, il n’est présent que sur une occurrence de niveau{" "}
				<code>cantTell</code>. Le moteur le retire d’une occurrence tranchée. Il retire une tendance
				mal formée (un <code>toward</code> autre que <code>pass</code> ou <code>fail</code>, ou sans{" "}
				<code>why</code>) sans toucher au constat.
			</p>
			<p>
				Les comptes de <code>measured</code> se font par règle, code de raison et sens, à partir des
				cas de test des règles ACT du W3C. Le moteur les embarque, si bien qu’un résultat obtenu par
				n’importe quel point d’entrée les a. Une tendance jamais comptée, ou comptée sur moins de
				cas, n’en a pas ; il n’y a pas de score de confiance. Aucune n’en a encore : le premier
				comptage, dans jsdom, a vu 9 tendances, aucune sur cinq cas.
			</p>
			<p>
				Le moteur fait lui-même pencher un constat. Une règle associée uniquement à un critère que
				la version WCAG cible a retiré, ou que les errata de 2023 considèrent comme satisfait,
				penche vers <code>pass</code> à côté de son incertitude <code>out-of-scope</code>.
			</p>
			<p>
				<code>reviewGroupOf(check, occurrence)</code>, de <code>@surea11y/core</code>, indique où
				une occurrence se place dans une revue : <code>'fail'</code>, <code>'leanFail'</code>,{" "}
				<code>'leanPass'</code> ou <code>'open'</code> (seule une personne peut juger). Ce sont les
				groupes du <a href="/results-reports/html-report/">rapport HTML</a>.{" "}
				<code>leaningFailures(result, {"{ wcagOnly }"})</code> liste les constats qui penchent vers
				l’échec, ceux que compte un contrôle avec <code>leanFailAs</code> (
				<a href="/results-reports/junit-report/#options">JUnit</a>,{" "}
				<a href="/results-reports/sarif-report/#options">SARIF</a>).
			</p>
			<p>
				De nouvelles tendances arrivent dans les versions mineures, règle par règle, et une tendance
				peut être retirée si la mesure montre qu’elle se trompe trop souvent. Traitez une tendance
				comme un conseil présent ou absent,{" "}
				<strong>jamais comme une partie de l’identité d’un constat</strong>. Elle n’entre pas dans
				l’empreinte.
			</p>
			<p>
				La correspondance d’une norme répartit les constats selon leur <code>data.details</code>{" "}
				(voir{" "}
				<a href="/configuration/packs/#sending-findings-to-requirements">Envoyer des constats vers des exigences</a>),
				et une tendance se trouve en dehors. <code>skip-link</code> y recopie donc aussi la direction
				de sa tendance : <code>data.details.lean</code> vaut <code>fail</code> ou <code>pass</code>,
				comme <code>lean.toward</code>, et est absent quand le constat n’a pas de tendance. Core
				1.16.0, stable depuis la 1.18.0.
			</p>
			<p>
				Le champ est stable. Les constats sur lesquels <code>skip-link</code> penche, et dans quel
				sens, peuvent encore changer dans une version mineure, comme toute tendance.
			</p>

			<h3 id="how-to-check">Comment vérifier</h3>
			<p>
				Un <code>cantTell</code> confie une question à une personne. <code>howToCheck</code> lui dit
				comment y répondre :
			</p>
			<dl>
				<dt><code>steps</code></dt>
				<dd>
					Quelques actions dans l’ordre, en partant de l’élément que nomme le constat (
					« <span lang="en">Tab to the element.</span> », « <span lang="en">Watch whether the focus indicator stays on it.</span> »).
				</dd>

				<dt><code>passWhen</code></dt>
				<dd>Ce qu’elle constate si la vérification réussit.</dd>

				<dt><code>failWhen</code></dt>
				<dd>Ce qu’elle constate si elle échoue, en nommant le critère en cause.</dd>
			</dl>
			<p>
				Core les a pour chaque code de raison de chaque règle de core susceptible de renvoyer{" "}
				<code>cantTell</code>. Elles sont tenues avec les{" "}
				<a href="/conformance/procedures/">Procédures de test</a> de core et publiées comme
				dictionnaires de revue (<code>{"@surea11y/core/review/<locale>"}</code>). Chaque occurrence
				de niveau <code>cantTell</code> reçoit l’entrée de son code, dans la langue de l’analyse. Le
				constat d’une variante (<code>variantOf</code>) reçoit celle de sa règle de base lorsqu’il
				n’en a pas de propre.
			</p>
			<p>
				Une règle de pack peut aussi les rédiger, en anglais, et les dictionnaires de son pack
				peuvent les traduire (voir{" "}
				<a href="/configuration/packs/#review-steps">Comment une personne vérifie un cantTell</a>).
				Ses constats les reçoivent lorsque les packs sont connus, comme <code>runDomRulesInPage</code>{" "}
				avec <code>engineOptions.packs</code> et <code>addHowToCheck(result, {"{ packs }"})</code>{" "}
				les connaissent.
			</p>
			<p>
				<code>howToCheck</code> est absent d’une occurrence tranchée, du constat d’une règle
				personnalisée, de celui d’une règle de remplacement (une règle personnalisée ou de pack dans{" "}
				<code>overriddenBuiltinIds</code>), et de celui d’une règle de pack qui n’en rédige pas.
			</p>
			<p>
				<strong>Les étapes sont ajoutées après l’analyse, dans Node, et non par le moteur dans la
				page.</strong> Le moteur est injecté dans chaque page et chaque frame qu’ouvre une analyse,
				et n’a que faire d’un millier de phrases qu’aucune règle ne lit.
			</p>
			<p>
				<code>runDomRulesInPage</code> les ajoute à son résultat. Un résultat de{" "}
				<code>runa11yCoreInPage</code> exécuté dans une page (celui d’un binding, d’une extension)
				revient sans elles. <code>addHowToCheck(result)</code> en renvoie une copie qui les contient,
				et <code>howToCheckFor(ruleId, reasonCode, locale)</code> donne celles d’un constat. Les deux
				lisent les dictionnaires de revue de core sur le disque, et ont donc besoin de Node.
			</p>
			<p>
				Un binding dont le code s’exécute dans un navigateur (Cypress) appelle{" "}
				<code>applyHowToCheck(result, {"{ en, fr }"})</code> de{" "}
				<code>@surea11y/core/how-to-check</code>, avec les dictionnaires qu’il importe de{" "}
				<code>{"@surea11y/core/review/<locale>"}</code>, et obtient les mêmes étapes.{" "}
				<a href={`${core}/docs/BINDING_AUTHORS_GUIDE.md`}><code>BINDING_AUTHORS_GUIDE.md</code></a>{" "}
				montre comment un binding s’y prend.
			</p>
			<p>
				Le <a href="/results-reports/html-report/">rapport HTML</a> (<code>renderHtmlReport</code>)
				les ajoute dans Node à un résultat qui arrive sans elles. Dans le navigateur (
				<code>surea11y.report.js</code>), il affiche celles que porte le résultat.
			</p>
			<p>
				Un outil qui affiche un résultat dans une autre langue que celle de l’analyse passe{" "}
				<code>{"{ locale }"}</code> à <code>addHowToCheck</code> ou <code>applyHowToCheck</code> :{" "}
				<code>{"addHowToCheck(result, { locale: 'de' })"}</code>, ou une liste de langues, la plus
				souhaitée en premier. Les étapes sont données dans cette langue, y compris celles déjà
				présentes, avec l’anglais pour toute étape qui manque dans la langue.{" "}
				<code>renderHtmlReport</code> n’en prend aucune.
			</p>
			<p>
				Les étapes supposent un navigateur, ses outils de développement (l’arbre d’accessibilité),
				un clavier et, pour certaines, un lecteur d’écran. Contrairement à{" "}
				<code>uncertainty.needed</code>, qui dit en une phrase ce qui trancherait la question, elles
				disent comment la trancher. Comme une tendance, elles sont une aide, pas une partie de
				l’identité d’un constat, et leur formulation peut s’améliorer dans n’importe quelle version.
			</p>
			<p id="steps-that-name-the-case">
				<strong>Des étapes qui nomment le cas.</strong> Une étape, <code>passWhen</code> ou{" "}
				<code>failWhen</code> peut nommer ce que son constat a trouvé (core 1.15.0 et ultérieur).{" "}
				<code>{"{{name|text}}"}</code> se lit comme la valeur du constat pour <code>name</code>,
				tirée de ses <code>i18n.params</code> ou de ses <code>data.details</code>, et comme{" "}
				<code>text</code> quand il n’en a pas.
			</p>
			<p>
				Ainsi, une étape « <span lang="en">Open the popup, which aria-haspopup says is a {"{{expectedRole|menu}}"}</span> »
				se lit « <span lang="en">…is a listbox</span> » sur un constat dont les détails donnent{" "}
				<code>expectedRole: 'listbox'</code>. Elle se lit « <span lang="en">…is a menu</span> » dans{" "}
				<code>howToCheckFor</code>, qui n’a pas de constat, et sur une page de procédures.
			</p>
			<p>
				Une valeur tient sur une ligne d’au plus 120 caractères, et vient de la page : affichez-la
				comme du texte, comme le fait le rapport HTML.{" "}
				<code>howToCheckFor(ruleId, code, locale, {"{ values }"})</code> les remplit avec les
				valeurs données.
			</p>
			<p>
				<strong>Les propres mots d’une norme.</strong> La norme d’un pack peut donner ses propres
				étapes pour un code d’une règle de core (<code>standard.review</code>). Un constat sur lequel
				seuls les profils de la norme posent une question les lit à la place de celles de core, en
				anglais, si bien que la question d’une analyse WAI-ARIA nomme WAI-ARIA, et non le critère
				WCAG 4.1.2. Là où un profil WCAG pose aussi la question, dans une analyse de plusieurs
				profils, le constat lit celles de core.
			</p>

			<h3 id="questions-asked-once">Des questions posées une seule fois</h3>
			<p>
				Beaucoup de constats non tranchés peuvent poser une même question : quarante liens nommés « <span lang="en">Read more</span> » demandent une seule fois s’ils ont la même fonction. <code>questionGroups(result)</code> les regroupe (core 1.21 et ultérieur) :
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"const { questionGroups } = require('@surea11y/core');",
					"",
					"for (const q of questionGroups(result)) {",
					"  console.log(q.ruleId, q.reviewGroup, `${q.occurrences.length} element(s)`);",
					"}",
				]}
			/>
			<p>
				Chaque groupe est <code>{"{ ruleId, reasonCode, reviewGroup, occurrences, frame? }"}</code>. Chaque constat non tranché est dans un seul groupe, et le résultat lui-même ne change pas. Le rapport HTML compte ainsi ses questions.
			</p>
			<p>
				Une réponse vaut en général pour tout le groupe, mais pas toujours : une icône peut être décorative à un endroit et porter du sens à un autre. Laissez la personne qui examine ouvrir un groupe et répondre à part pour un élément.
			</p>

			<h3 id="checks-as-tasks">Des vérifications par tâches</h3>
			<p>
				Une page avec 28 images peut demander 28 fois si le texte d’une image convient. <code>reviewTasks(result)</code> fait des questions une liste courte (core 1.22 et ultérieur). Les vérifications d’images et de contraste tiennent en six tâches au plus, et tout le reste en une entrée par règle et par tendance :
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"const { reviewTasks } = require('@surea11y/core');",
					"",
					"for (const { task, ruleId, questions, complete } of reviewTasks(result)) {",
					"  const elements = questions.reduce((n, q) => n + q.occurrences.length, 0);",
					"  console.log(task || ruleId, `${elements}${complete ? '' : ' or more'} element(s)`);",
					"}",
				]}
			/>
			<p>
				Chaque entrée est <code>{"{ task, ruleId, reviewGroup, questions, complete }"}</code>, et <code>questions</code> contient des groupes tels que les donne <code>questionGroups</code>. Le résultat lui-même ne change pas.
			</p>
			<ul>
				<li><code>task</code> nomme le type de vérification, comme <code>images-described</code> ou <code>text-over-image</code>. Il vaut <code>null</code> pour l’entrée propre à une règle, que nomme <code>ruleId</code>.</li>
				<li>Chaque élément demande toujours sa propre réponse : montrez donc combien une entrée en contient.</li>
				<li><code>complete</code> vaut <code>false</code> quand une règle n’a listé qu’une partie de ses constats.</li>
			</ul>
			<p>
				Les six tâches sont dans <a href="https://github.com/SureA11y/core/blob/main/docs/OUTPUT_SCHEMA.md#checks-as-tasks"><code>OUTPUT_SCHEMA.md</code></a> (sur GitHub, en anglais).
			</p>

			<h2 id="composite-result">Un résultat composite (<code>rulesResults[i]</code>)</h2>
			<p>
				Les composites agrègent plusieurs règles atomiques en un seul critère de succès WCAG (par
				ex. <code>wcag-1.1.1-non-text-content</code> agrège 21 règles atomiques). Sous le profil
				d’une norme dotée de ses propres agrégations, il y a aussi celles-ci, avec la formulation de
				la norme comme <code>title</code> et son nom comme <code>meta.standard</code>. Leur forme
				reprend l’enveloppe d’un résultat de vérification, avec un <code>data.details</code> propre
				aux composites :
			</p>
			<CodeBlock
				lines={[
					"{",
					'  ruleId: string,              // e.g. "wcag-1.1.1-non-text-content"',
					'  outcome: "pass" | "fail" | "cantTell" | "notApplicable",',
					"  severity, confidence, type, title, description, meta, engineOptions, schemaVersion,  // as on a check result, except that",
					"                                // meta.normativeMappings names the criterion in a shorter form:",
					"                                // { standard, requirement, level }",
					"  occurrences: [],              // always empty — composites are rollups, not element-level findings",
					"  data: {",
					"    details: {",
					'      reasonCode: string,       // e.g. "composite.rollup.fail.anyFail"',
					"      standard?: string,        // a standard's own rollup only, with version and criterion",
					"      version?: string,",
					"      criterion?: string,",
					"      checksIds: string[],      // every atomic ruleId it rolls up, custom rules mapped to its criteria included",
					"      customChecksIds?: string[], // the custom rules among them; absent when none",
					"      restatesWcag?: string[],  // a standard's rollup that restates WCAG criteria (applicability: 'wcag'): those criteria",
					"      partial?: true,           // a standard's requirement its rules don't check in full (partial: true)",
					"      contributors: Array<{ testId: string, outcome: string, severity?: string | null, custom?: true, notSelected?: true,",
					"                            byReasonCode?: true, checkOutcome?: string, requirements?: string[] }>,",
					"      metrics: { failCount, cantTellCount, notApplicableCount, passCount, missingCount }",
					"    }",
					"  }",
					"}",
				]}
			/>
			<p>L’ordre de priorité de l’agrégation est déterministe, dans cet ordre :</p>
			<ol>
				<li>
					<strong>Au moins une règle contributrice en <code>fail</code> → composite{" "}
					<code>fail</code>.</strong>
				</li>
				<li>
					Sinon,{" "}
					<strong>au moins un <code>cantTell</code>, ou une règle contributrice qui ne s’est pas
					exécutée du tout (<code>missingCount &gt; 0</code>) → composite{" "}
					<code>cantTell</code></strong>.
				</li>
				<li>
					Sinon,{" "}
					<strong>toutes les contributrices en <code>notApplicable</code> → composite{" "}
					<code>notApplicable</code></strong>, lorsque les règles trouvent chaque cas auquel le
					critère s’applique, et <code>cantTell</code> (<code>partialCoverage</code>) sinon.
				</li>
				<li>
					Sinon, <strong><code>pass</code></strong>, lorsque les règles vérifient tout ce que
					demande le critère, et <code>cantTell</code> (<code>partialCheck</code>) sinon.
				</li>
			</ol>
			<p>
				<strong>Aucun critère WCAG n’est encore répertorié comme entièrement vérifié, si bien
				qu’aucune agrégation WCAG ne donne <code>pass</code>.</strong> Voir{" "}
				<a href="/conformance/wcag-mapping/">Correspondance de conformité WCAG</a> pour ce que cela
				implique pour une déclaration de conformité globale.
			</p>
			<p>
				L’agrégation propre à une norme peut juger une règle d’après ses constats plutôt que dans
				son ensemble (voir <a href="/configuration/packs/">Packs</a>). Sa contributrice indique
				alors <code>byReasonCode: true</code>. <code>outcome</code> est le résultat de la règle dans
				cette agrégation (un <code>fail</code> dont tous les constats relèvent d’ailleurs y est un{" "}
				<code>pass</code>), et <code>checkOutcome</code> le résultat propre de la règle.
			</p>
			<p>
				Lorsque les constats qui comptent pour l’agrégation nomment l’exigence à laquelle ils se
				rattachent, <code>requirements</code> les liste. Le <code>meta.normativeMappings</code> de
				l’agrégation nomme alors celles-là pour cette règle, et non toutes les exigences que la
				règle vérifie.
			</p>
			<p>
				Les règles d’une agrégation WCAG sont sa propre liste plus chaque règle de{" "}
				<code>engineOptions.customRules</code> qui s’est exécutée et qui est associée à l’un de ses
				critères (par <code>meta.wcagSc</code> ou une entrée WCAG dans{" "}
				<code>meta.normativeMappings</code>). Celles-ci sont marquées <code>custom: true</code> parmi
				les contributrices et listées dans <code>customChecksIds</code>, pour qu’un lecteur voie
				quand une règle personnalisée a déterminé le résultat. Les agrégations propres à une norme
				gardent leurs listes.
			</p>
			<p id="partly-checked">
				<strong>Un critère partiellement vérifié.</strong> Une analyse qui nomme des règles plutôt
				que des critères (<code>{"includeRuleIds: ['link-name-present']"}</code>) reçoit aussi les
				agrégations des critères que ces règles vérifient, quand la sélection ne les retient pas
				elle-même (voir{" "}
				<a href="/configuration/engine-options/#which-criteria-a-scan-reports">Les critères que rapporte une analyse</a>
				).
			</p>
			<p>
				La priorité ci-dessus les tranche comme les autres : une règle en échec fait échouer le
				critère, et les règles que l’analyse n’a pas sélectionnées l’empêchent de donner{" "}
				<code>pass</code>. Chacune d’elles est une contributrice avec{" "}
				<code>outcome: "missing"</code> et <code>notSelected: true</code>, comptée dans{" "}
				<code>missingCount</code>.
			</p>
			<p>
				Quand ce sont elles qui rendent l’agrégation <code>cantTell</code>, son{" "}
				<code>reasonCode</code> est <code>composite.rollup.cantTell.notSelectedChild</code>, et le{" "}
				<a href="/results-reports/html-report/">rapport HTML</a> indique « Vérifié en partie : 1
				contrôle sur 2 n’a pas été sélectionné pour cette analyse ».{" "}
				<code>composite.rollup.cantTell.missingChild</code> désigne une règle qui ne s’est pas
				exécutée pour une autre raison, comme une règle que le profil exclut (
				<code>engine.profileExcludes</code>), qui n’est jamais marquée <code>notSelected</code>.
			</p>
			<DataTable
				label="Codes de raison des agrégations"
				rowKey="id"
				columns={[
					{ key: "code", label: "reasonCode", width: "40%" },
					{ key: "outcome", label: "Résultat", width: "16%" },
					{ key: "when", label: "Quand", wrap: true },
				]}
				rows={rollupReasonRows}
			/>

			<h2>Valeurs de résultat</h2>
			<DataTable
				label="Valeurs de résultat"
				rowKey="id"
				columns={[
					{ key: "outcome", label: "Résultat", width: "16%" },
					{ key: "meaning", label: "Signification", wrap: true },
					{ key: "manual", label: 'Possible avec type: "manual" ?', width: "22%" },
				]}
				rows={outcomeRows}
			/>
			<p>
				Dans les règles intégrées à core, <code>fail</code> est volontairement le résultat le plus
				étroit et le plus exigeant : il est réservé aux violations normatives déterministes ;{" "}
				<strong>la recherche de couverture ne doit jamais le diluer</strong>.
			</p>

			<h2 id="severity-and-confidence-values">Valeurs de gravité et de confiance</h2>
			<h3 id="severity-scale">L’échelle de gravité</h3>
			<p>
				Une seule échelle sert à toutes les règles, si bien que les constats de règles différentes
				peuvent être classés les uns par rapport aux autres. La gravité d’un constat est son impact
				sur une personne qui dépend de ce que la règle vérifie, si le constat est réel.
			</p>
			<p>
				Ce n’est ni le degré de certitude de la règle (c’est <code>confidence</code>), ni l’effort
				pour le corriger, ni le nombre d’éléments qui le partagent, ni le niveau WCAG du critère.
			</p>
			<DataTable
				label="L’échelle de gravité"
				rowKey="id"
				columns={[
					{ key: "severity", label: "Gravité", width: "18%" },
					{ key: "impact", label: "Impact", wrap: true },
				]}
				rows={severityRows}
			/>
			<p>
				Une même perte a la même gravité dans toutes les règles. Quand deux niveaux sont proches,
				on retient celui qui correspond au groupe d’utilisateurs le plus touché : lecteur d’écran,
				clavier, basse vision ou cognitif.
			</p>
			<p>
				Un constat dont la règle n’a pas pu mesurer la perte, comme un texte qu’elle n’a pas lu,
				prend le pire niveau de la règle. Savoir si une perte est réelle, c’est ce que dit{" "}
				<code>cantTell</code>, pas la gravité.
			</p>

			<h3 id="severity-per-finding">Une gravité par constat</h3>
			<p>
				Chaque règle de core attribue une gravité à chacun de ses constats, et une règle de pack ou
				personnalisée peut le faire. Chaque constat en échec ou non tranché porte alors sa propre{" "}
				<code>severity</code> et un <code>severityBasis</code> : le niveau qu’il atteint (
				<code>key</code>) et la raison de la gravité de ce niveau (<code>why</code>, dans la langue
				de l’analyse). Chaque page de règle liste les niveaux de sa règle sous « Gravité ».
			</p>
			<p>
				La <code>severity</code> du résultat est la plus haute parmi les constats de son propre
				niveau : ses échecs, ou ses questions quand aucun n’échoue. Un composite prend la plus
				haute de ses règles. Sur une page, la gravité d’un résultat peut donc être inférieure à la
				gravité par défaut de sa règle.
			</p>
			<ul>
				<li>
					<code>text-spacing-content-loss</code> classe <code>moderate</code> une ligne coupée
					seulement à la fin de son dernier mot, et <code>serious</code> tout autre texte perdu.
				</li>
				<li>
					<code>contrast-minimum</code> classe <code>moderate</code> un texte de 3:1 jusqu’à son
					seuil, et <code>serious</code> sous 3:1.
				</li>
			</ul>
			<p>
				Une règle qui liste au plus un certain nombre de constats compte aussi ceux qu’elle a
				laissés de côté dans la gravité du résultat.{" "}
				<code>occurrenceSeverity(check, occurrence)</code>, de <code>@surea11y/core</code>, lit la
				gravité d’un constat, que sa règle attribue ou non une gravité à chacun de ses constats.{" "}
				<code>leaningFailures</code> donne à chacun sa <code>severity</code>.
			</p>
			<p>
				Le catalogue des règles liste les niveaux de chaque règle (<code>severities</code> de{" "}
				<code>getChecksCatalog()</code>), pour qu’un outil puisse les afficher sans analyse. Quelles
				règles attribuent une gravité à leurs constats, et selon quoi, peut changer dans une version
				mineure. La <code>key</code> d’un niveau garde son sens ; la formulation de{" "}
				<code>why</code> peut s’améliorer dans n’importe quelle version.
			</p>

			<h3 id="severity-and-confidence">Les deux champs</h3>
			<dl>
				<dt><code>severity</code></dt>
				<dd>
					<code>minor</code> &lt; <code>moderate</code> &lt; <code>serious</code> &lt;{" "}
					<code>critical</code> : l’impact sur une personne, selon l’échelle ci-dessus, indépendant
					de <code>confidence</code>.
				</dd>
				<dd>
					Un profil peut donner une autre gravité à une règle (le <code>severity</code> d’un profil
					dans une norme ou dans la liste de contrôle d’un pack). Sous ce profil, le résultat
					et chaque constat affichent celle du profil, et gardent celle de la règle dans{" "}
					<code>ruleSeverity</code> (présent seulement dans ce cas), que le{" "}
					<code>severityBasis</code> du constat explique. Les agrégations prennent celle du profil.
				</dd>
				<dd>
					Dans une analyse de plusieurs profils, c’est la gravité la plus élevée que lui donne un
					profil qui fait échouer la règle ou pose une question à son sujet (la plus élevée de
					toutes quand aucun ne le fait), quel que soit l’ordre dans lequel les profils sont listés.
				</dd>

				<dt><code>confidence</code></dt>
				<dd>
					<code>low</code> &lt; <code>medium</code> &lt; <code>high</code> : le degré de certitude
					du moteur quant à l’exactitude d’un verdict <code>fail</code>/<code>cantTell</code>.
				</dd>
			</dl>
			<p>
				Ce sont deux métadonnées informatives servant à prioriser ; aucune ne change le sens de{" "}
				<code>outcome</code>.
			</p>
			<p>
				<strong>Un <code>fail</code> n’est pas toujours <code>confidence: "high"</code>, et ce
				n’est pas une contradiction.</strong> Le résultat décrit la procédure de décision : elle a
				tranché la question sans deviner. <code>confidence</code> décrit le modèle par rapport
				auquel cette décision a été prise.
			</p>
			<p>
				Quelques règles automatiques décident de façon déterministe par rapport à quelque chose qui
				est lui-même une approximation : les tables de rôles WAI-ARIA maintenues à la main, les
				correspondances de rôles natifs, un arbre d’accessibilité déduit du balisage statique. Elles
				renvoient <code>medium</code> :
			</p>
			<ul>
				<li><code>aria-required-children</code></li>
				<li><code>aria-prohibited-children</code></li>
				<li><code>aria-required-parent</code></li>
				<li><code>aria-allowed-attr</code></li>
				<li><code>form-control-programmatic-label-present</code></li>
				<li><code>identical-iframes-same-purpose</code></li>
				<li><code>svg-image-text-alternative-present</code></li>
				<li><code>target-size-minimum</code></li>
				<li><code>text-spacing-content-loss</code></li>
			</ul>
			<p>
				<code>confidence</code> figure sur chaque résultat, donc un consommateur qui ne veut que les
				échecs les plus certains peut filtrer directement dessus. <code>policy.allowedConfidence</code>{" "}
				ne le fera pas pour vous : une valeur non autorisée est remplacée par le{" "}
				<code>defaultConfidence</code> propre à la règle au lieu de changer le résultat (voir{" "}
				<a href={`${core}/docs/POLICY.md`}><code>POLICY.md</code></a>).
			</p>

			<h2>Exemple commenté</h2>
			<p>
				Analyse de <code>&lt;img src="logo.png"&gt;</code> (sans <code>alt</code>) et de{" "}
				<code>&lt;button&gt;&lt;/button&gt;</code> (sans nom accessible), limitée à ces deux règles
				via <code>runOnly: {"{ includeRuleIds: [...] }"}</code> (voir{" "}
				<a href="/configuration/engine-options/">Options du moteur</a>). Un simple tableau d’ids de
				règles fait la même chose, avec core 1.10.0 et ultérieur.
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"const result = runDomRulesInPage(",
					"  'https://example.test/',",
					"  null,",
					"  {},",
					"  { includeRuleIds: ['img-alt-present', 'button-name-present'] }",
					");",
				]}
			/>
			<CodeBlock
				lang="json"
				lines={[
					"{",
					'  "engine": {',
					'    "tag": "a11ycore",',
					'    "version": "1.22.1",',
					'    "schemaVersion": "1.0.0",',
					'    "locale": { "requested": "en", "resolved": "en", "reason": "ok" },',
					'    "wcagVersion": "2.2",',
					'    "environment": { "layout": false }',
					"  },",
					'  "url": "https://example.test/",',
					'  "title": "Example",',
					'  "timestamp": null,',
					'  "perfStats": null,',
					'  "contextSelector": null,',
					'  "contextMatch": null,',
					'  "checksResults": [',
					"    {",
					'      "ruleId": "button-name-present",',
					'      "outcome": "fail",',
					'      "severity": "serious",',
					'      "confidence": "high",',
					'      "type": "automatic",',
					'      "occurrences": [',
					"        {",
					'          "selector": "html > body > button",',
					'          "html": "<button></button>",',
					'          "structuralPath": [1, 1],',
					'          "summary": "This button has no accessible name.",',
					'          "hint": "Give the button visible text, or name it with aria-label, so screen reader users know what it does.",',
					'          "data": {',
					'            "visibilityFilter": { "eligible": true, "reasons": [], "targetSet": "acc", "accEligible": true },',
					'            "details": { "reasonCode": "name_missing" }',
					"          }",
					"        }",
					"      ]",
					"    },",
					"    {",
					'      "ruleId": "img-alt-present",',
					'      "outcome": "fail",',
					'      "severity": "serious",',
					'      "confidence": "high",',
					'      "type": "automatic",',
					'      "occurrences": [',
					"        {",
					'          "selector": "html > body > img",',
					'          "html": "<img src=\\"logo.png\\">",',
					'          "structuralPath": [1, 0],',
					'          "summary": "This <img> has no alt attribute.",',
					'          "hint": "Add an alt attribute that says what the image shows, or alt=\\"\\" if the image is purely decorative.",',
					'          "data": {',
					'            "details": { "reasonCode": "TEXT_ALTERNATIVE_MISSING" },',
					'            "visibilityFilter": { "eligible": true, "reasons": [], "targetSet": "acc", "accEligible": true }',
					"          }",
					"        }",
					"      ]",
					"    }",
					"  ],",
					'  "rulesResults": [',
					"    {",
					'      "ruleId": "wcag-1.1.1-non-text-content",',
					'      "outcome": "fail",',
					'      "severity": "serious",',
					'      "title": "Non-text content: text alternatives",',
					'      "occurrences": [],',
					'      "data": {',
					'        "details": {',
					'          "reasonCode": "composite.rollup.fail.anyFail",',
					'          "checksIds": ["area-alt-present", "img-alt-decorative", "img-alt-quality", "..."],',
					'          "contributors": [',
					'            { "testId": "area-alt-present", "outcome": "missing", "notSelected": true },',
					'            "...",',
					'            { "testId": "img-alt-present", "outcome": "fail", "severity": "serious" },',
					'            "..."',
					"          ],",
					'          "metrics": { "failCount": 1, "cantTellCount": 0, "notApplicableCount": 0, "passCount": 0, "missingCount": 20 }',
					"        }",
					"      }",
					"    },",
					"    {",
					'      "ruleId": "wcag-4.1.2-name",',
					'      "outcome": "fail",',
					'      "severity": "serious",',
					'      "title": "Name, role, value: accessible name",',
					'      "occurrences": [],',
					'      "data": {',
					'        "details": {',
					'          "reasonCode": "composite.rollup.fail.anyFail",',
					'          "metrics": { "failCount": 1, "cantTellCount": 0, "notApplicableCount": 0, "passCount": 0, "missingCount": 23 }',
					"        }",
					"      }",
					"    }",
					"  ],",
'  "overriddenBuiltinIds": [],',
					'  "skippedCustomRules": []',
					"}",
				]}
			/>
			<p>
				Version abrégée pour la lisibilité. Le résultat réel inclut aussi <code>title</code>,{" "}
				<code>description</code>, <code>i18n</code>, <code>meta</code>, <code>engineOptions</code>{" "}
				et <code>schemaVersion</code> sur chaque entrée, conformément à la forme complète ci-dessus,
				et chaque contributrice de chaque agrégation.
			</p>
			<p>
				<code>rulesResults</code> contient les critères que vérifient les deux règles nommées : 1.1.1
				pour <code>img-alt-present</code> et 4.1.2 pour <code>button-name-present</code>, chacun{" "}
				<code>fail</code> parce que sa règle a échoué. Les autres règles de ces critères n’ont pas
				été sélectionnées, elles sont donc <code>missing</code> avec <code>notSelected: true</code>.
				Sans règle en échec, les critères seraient <code>cantTell</code> (
				<code>notSelectedChild</code>), <a href="#partly-checked">partiellement vérifiés</a>. Le{" "}
				<code>rollupIds</code> de chaque résultat de vérification nomme son agrégation.
			</p>
		</>
	);
}
