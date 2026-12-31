import React from "react";
import { CodeBlock } from "./design-system/core/CodeBlock.jsx";

export function HtmlReportContent() {
	return (
		<>
			<p>
				Un rapport HTML autonome à ouvrir dans un navigateur après une analyse : pas de serveur,
				pas de ressources externes, pas de requêtes réseau. Il est pensé pour les testeurs QA et
				manuels qui veulent parcourir les résultats d’une analyse plutôt que lire du JSON brut ou un
				résumé dans le terminal.
			</p>
			<p>
				<a href="/sample-report.html">Ouvrez un exemple de rapport</a> pour en voir un. C’est une
				petite page de paiement analysée avec les hooks d’écouteurs et de régions live, avec un
				constat dans chaque groupe et ce que l’analyse laisse à une personne.
			</p>
			<CodeBlock lines={[{ text: "surea11y scan ./dist/index.html --html report.html", command: true }]} />
			<p>
				Ouvrez <code>report.html</code> directement depuis le disque. <code>--html</code>{" "}
				fonctionne avec n’importe quel autre mode de sortie. Il ne remplace pas <code>--json</code>{" "}
				ni le résumé par défaut : il écrit un fichier supplémentaire au chemin indiqué.
			</p>

			<h2>Ce qu’il affiche</h2>
			<ul>
				<li id="incomplete-scan">
					<strong>Analyse incomplète</strong> : seulement quand le budget de temps de l’analyse
					s’est épuisé avant que toutes les règles qu’elle a sélectionnées se soient exécutées (
					<code>engine.incomplete</code>, core 1.18.0 et ultérieur ; voir{" "}
					<a href="/configuration/engine-options/#a-time-budget-timebudgetms">Un budget de
					temps</a>).
					<ul>
						<li>
							Une note placée avant tout le reste nomme le budget et les règles (et les profils) qui
							ne se sont pas exécutées. Elle dit que rien dans le rapport ne les donne pour réussies.
						</li>
						<li>
							La barre de métadonnées les compte (« règles non exécutées »). Elle compte aussi les
							feuilles de style qu’une analyse dans le navigateur n’a pas lues parce que le budget
							s’est épuisé pendant qu’elle les récupérait.
						</li>
					</ul>
				</li>
				<li>
					<strong>Une analyse plafonnée</strong> (
					<a href="/configuration/engine-options/#a-cap-on-occurrences-outputmaxoccurrencesperrule"><code>engineOptions.output.maxOccurrencesPerRule</code></a>,
					core 1.18.0 et ultérieur) : le total de la barre de métadonnées compte les occurrences
					laissées de côté, et une pastille indique combien ne sont pas listées. La première carte
					d’une règle les compte aussi et indique « +N de plus, non listées ».
				</li>
				<li>
					<strong>En-tête</strong> : un titre en langage clair (« <span lang="en">N of M applicable checks passed</span> »)
					et une barre empilée ventilée par résultat (<code>fail</code>/<code>cantTell</code>/
					<code>pass</code>/<code>notApplicable</code>). Sa légende donne une icône, un libellé et
					un nombre pour chacun : l’état n’est jamais indiqué par la seule couleur.
					<p>
						Lorsqu’aucune règle n’a échoué et que certaines s’appliquaient, une note sous le titre
						précise que ce n’est pas une déclaration de conformité de la page. Elle nomme ce
						qu’une personne vérifie encore :
					</p>
					<ul>
						<li>les résultats à vérifier ;</li>
						<li>l’utilisation au clavier ;</li>
						<li>la lecture de la page par un lecteur d’écran ;</li>
						<li>le contenu lui-même.</li>
					</ul>
				</li>
				<li>
					<strong>À examiner</strong> : une carte par règle ayant des occurrences{" "}
					<code>fail</code> ou <code>cantTell</code>, et non une par occurrence. Une règle avec de
					nombreuses occurrences identiques est un seul point d’attention, pas plusieurs. Chaque
					carte indique :
					<ul>
						<li>la gravité de la règle et le ou les critères de succès WCAG ;</li>
						<li>
							si la règle attribue une gravité à chacun de ses constats, la gravité propre du constat
							représentatif et sa raison (son{" "}
							<a href="/results-reports/output-schema/#severity-per-finding"><code>severityBasis</code></a>) ;
						</li>
						<li>
							dans une analyse de plusieurs profils, ce que chaque profil en conclut, ses{" "}
							<code>verdicts</code> (« wai-aria-1.2 : Échec » à côté de « wcag22-aa : À
							vérifier ») ;
						</li>
						<li>une occurrence représentative ;</li>
						<li>le nombre total d’occurrences.</li>
					</ul>
					<p>
						Les règles en échec viennent en premier. Les constats à vérifier suivent, en trois
						groupes, tels que les classe <code>reviewGroupOf(check, occurrence)</code> de{" "}
						<code>@surea11y/core</code>, si bien qu’un outil qui trie une file de revue la trie de
						la même façon :
					</p>
					<dl>
						<dt>« Échec probable : à confirmer »</dt>
						<dd>Les indices pointent vers un échec.</dd>
						<dt>« Réussite probable : à confirmer »</dt>
						<dd>Les indices pointent vers une réussite.</dd>
						<dt>« À examiner par une personne »</dt>
						<dd>Seule une personne peut juger.</dd>
					</dl>
					<p>
						Chaque carte des deux premiers groupes dit pourquoi elle penche de ce côté (le{" "}
						<a href="/results-reports/output-schema/#leans"><code>lean</code></a> de
						l’occurrence). Une règle dont les constats penchent de côtés différents a une carte dans
						chaque groupe.
					</p>
					<p>
						Chacune de ces cartes a une section « Comment vérifier », repliée par défaut. Elle donne
						les étapes pour répondre à la question, et ce qui réussit et ce qui échoue (le{" "}
						<a href="/results-reports/output-schema/#how-to-check"><code>howToCheck</code></a> de
						l’occurrence).
					</p>
					<p>
						Les vérifications courantes d’images et de contraste partagent jusqu’à six cartes, une par tâche, à la place de celles de leurs règles (core 1.22 et ultérieur). Chacune liste ce qu’il faut regarder, jusqu’à 100 lignes : une image avec sa description, ou un texte avec ce qui se trouve derrière. Une ligne au-dessus des cartes indique le nombre de questions et d’éléments concernés. Voir <a href="/results-reports/output-schema/#checks-as-tasks">Des vérifications par tâches</a>.
					</p>
					<p>
						Dans chaque groupe, la plus grave vient d’abord (de critique à mineure). À gravité
						égale, celle qui a le plus d’occurrences vient d’abord. La liste est limitée aux 24
						règles les plus prioritaires, avec une note de dépassement au-delà.
					</p>
					<p>
						Une règle qui ne s’est pas terminée (elle a levé une exception) a aussi sa carte, qui
						l’indique avec son erreur, puisque la page n’a pas été vérifiée au regard de cette
						règle.
					</p>
					<p>
						Une règle dotée d’un lien d’aide <code>http(s)</code> (<code>meta.helpUrl</code>, y
						compris celui d’une règle personnalisée) reçoit sur sa carte un lien « 
						<span lang="en">How to fix &lt;rule&gt;</span> ». Une règle qui n’en a pas renvoie au
						document Understanding du critère WCAG qu’elle vérifie (« 
						<span lang="en">Understanding 1.1.1 Non-text Content</span> »).
					</p>
					<p>
						Ce lien nomme le critère dans la langue du rapport (« Comprendre 1.1.1 Contenu non
						textuel ») là où les dictionnaires de procédures de core traduisent son titre. Le titre
						propre d’une version antérieure (le « <span lang="en">Parsing</span> » de WCAG 2.1), ou
						tout titre dans le <code>surea11y.report.js</code> du navigateur, reste en anglais,
						marqué <code>lang="en"</code> dans un rapport dans une autre langue.
					</p>
				</li>
				<li>
					<strong>Frames</strong> : seulement pour un résultat multi-frames (
					<code>runa11yCoreAcrossFrames</code>, ou le <code>.frames(true)</code> d’un binding). Les
					cartes ci-dessus sont celles de la page elle-même, et le reste du rapport décrit la page
					elle-même.
					<ul>
						<li>
							Cette section a un titre par frame, nommé d’après son chemin : les sélecteurs des
							éléments frame qui y mènent.
						</li>
						<li>En dessous figurent le titre et l’URL du frame et ses cartes.</li>
						<li>
							Un frame qui n’a pas répondu affiche « <span lang="en">Not scanned</span> » et la
							raison.
						</li>
					</ul>
				</li>
				<li>
					<strong>Au plus près de la limite</strong> : affiché lorsque l’analyse comporte des marges
					(<a href="/results-reports/output-schema/#margin"><code>margin</code> sur un résultat de vérification</a>).
					Une ligne par règle dont l’élément conforme le plus proche s’est approché de son seuil :
					dans la bande de la règle, par exemple 10 % d’un ratio de contraste, comme le dit la note
					au-dessus du tableau.
					<ul>
						<li>Chaque ligne donne sa valeur conforme la plus proche, la limite, la marge restante et l’élément.</li>
						<li>Les pixels sont arrondis à l’entier, avec « moins de 1 px » en dessous de un ; les rapports affichent deux décimales.</li>
					</ul>
					<p>
						Une règle qui est passée avec peu de marge est une règle qu’un petit changement peut
						faire échouer.
					</p>
				</li>
				<li>
					<strong>Agrégation WCAG</strong> : regroupée par niveau de conformité (A / AA / AAA),
					issue directement des agrégations composites <code>rulesResults[]</code> du moteur
					lui-même (voir{" "}
					<a href="/conformance/wcag-mapping/">Correspondance de conformité WCAG</a>). Une ligne par
					critère de succès, avec :
					<ul>
						<li>
							les exigences de chaque autre norme du champ <code>standards</code> du résultat
							auxquelles ses règles sont associées, comme la clause d’EN 301 549 qui le reprend,
							quand il y en a une et que l’analyse a demandé les clauses d’EN 301 549 ;
						</li>
						<li>son résultat ;</li>
						<li>une ventilation réussite/échec/à examiner/non applicable ;</li>
						<li>les règles atomiques qui y ont contribué, y compris une règle personnalisée associée au critère.</li>
					</ul>
					<p>
						La ventilation porte une ligne « Vérifié en partie » dans deux cas (voir{" "}
						<a href="/results-reports/output-schema/#partly-checked">Un critère partiellement
						vérifié</a>) :
					</p>
					<ul>
						<li>
							les règles du critère ne vérifient qu’une partie de ce qu’il demande, si bien qu’une
							personne vérifie le reste : « Vérifié en partie : ses contrôles ne couvrent qu’une
							partie de ce critère, et une personne vérifie le reste » ;
						</li>
						<li>
							l’analyse n’a sélectionné qu’une partie de ses règles : « Vérifié en partie : 1
							contrôle sur 2 n’a pas été sélectionné pour cette analyse ».
						</li>
					</ul>
					<p>
						Ce sont de vraies données du moteur, pas un regroupement inventé : la même agrégation
						que celle du champ <code>rulesResults</code> du JSON brut.
					</p>
				</li>
				<li>
					<strong>Agrégation propre à une norme</strong> : seulement quand l’analyse a exécuté les
					règles d’une norme qui a ses propres agrégations (son profil, ou{" "}
					<code>engineOptions.optInRules</code>). Il y a un tableau par norme, et par version de
					celle-ci quand une analyse de plusieurs profils a jugé la page selon deux versions (EN 301
					549 V3.2.1 avec V4.1.1, chacune nommée par sa version). Chaque ligne est une agrégation,
					avec :
					<ul>
						<li>la formulation de la norme ;</li>
						<li>les exigences des règles qui ont déterminé le résultat ;</li>
						<li>la ventilation ;</li>
						<li>les règles qui y ont contribué.</li>
					</ul>
					<p>
						Cela couvre la norme d’un <a href="/configuration/packs/">pack</a> et la liste de
						contrôle d’un pack, dont les points sont ses agrégations.
					</p>
					<p>
						Chacune de ces normes figure dans le champ <code>standards</code> du résultat, si bien
						qu’un résultat enregistré s’affiche de la même façon où qu’il soit rendu. Quand cette
						liste est absente ou endommagée, le rapport le signale au-dessus de l’agrégation WCAG.
					</p>
				</li>
				<li id="whats-left-for-a-person">
					<strong>Ce qui reste à vérifier par une personne</strong> (core 1.15.0 et ultérieur) : ce
					que l’analyse ne peut pas trancher dans les exigences qu’évaluent ses règles. Il liste
					chaque exigence de la norme analysée qui a une vérification qu’aucune règle ne tranche
					entièrement. À côté de chacune figure son résultat dans l’analyse : « Analyse : Échec »,
					« Analyse : Réussite » ou « Aucune règle ne la teste ». En dessous, repliées par défaut,
					figurent ces vérifications, chacune avec :
					<ul>
						<li>ce qu’elle évalue ;</li>
						<li>quelle part en tranchent les règles ;</li>
						<li>les outils nécessaires ;</li>
						<li>les étapes ;</li>
						<li>
							ce qui réussit et ce qui échoue (les{" "}
							<a href="/conformance/procedures/">Procédures de test</a> de core).
						</li>
					</ul>
					<p>
						Une phrase au-dessus indique combien il y a de vérifications et d’exigences. Elle dit
						aussi qu’une exigence dont toutes les règles réussissent n’est satisfaite que si ses
						vérifications réussissent aussi.
					</p>
					<p>
						La norme est WCAG, à la version visée par l’analyse et aux niveaux qu’elle a rapportés.
						Quand l’analyse a exécuté le profil d’un pack et que le pack, passé dans{" "}
						<code>options.packs</code>, fournit des procédures, c’est la norme de ce pack, sous ses
						propres numéros. Une analyse de plusieurs profils a une partie pour chaque norme et
						chaque version.
					</p>
					<p>
						Une note en dessous indique comment en faire une liste de travail, pour noter un
						résultat pour chacune : <code>renderProcedures</code>, ou <code>--manual-checks</code>{" "}
						de la CLI. La section est écrite dans Node ; le rapport pour navigateur (
						<code>surea11y.report.js</code>) n’en a pas.
					</p>
				</li>
				<li>
					<strong>Données techniques complètes</strong> (repliées par défaut) : un tableau de
					scores (une tuile par résultat) et un tableau paginé et consultable de chaque occurrence
					de toute l’analyse, filtrable par résultat. Un constat à vérifier qui a une tendance
					l’affiche sous son résumé (« Échec probable : … »), et la recherche la trouve. Quand le
					tableau n’affiche aucune occurrence, il contient une ligne qui le dit : l’analyse n’en a
					enregistré aucune, ou les filtres les masquent toutes.
				</li>
			</ul>

			<h3>Éléments dans un arbre shadow</h3>
			<p>
				Un élément situé dans un arbre shadow est localisé par les sélecteurs des shadow hosts,
				puis par le sien, joints par <code>{" >>> "}</code> :{" "}
				<code>{"html > body > main > x-card >>> button"}</code>. Les cartes, le tableau des marges
				et le tableau des occurrences l’affichent tous ainsi, tout comme{" "}
				<a href="/results-reports/sarif-report/#field-mapping">SARIF</a> et{" "}
				<a href="/results-reports/junit-report/#outcomes">JUnit</a>.
			</p>

			<h3>Couleurs et réorganisation</h3>
			<p>
				Le rapport suit le schéma de couleurs du lecteur, et son propre texte respecte WCAG 1.4.3
				dans les deux. Chaque couleur d’état atteint au moins 4,5:1 sur sa pastille et sa tuile, et
				les règles de contraste du moteur lui-même réussissent sur le rapport rendu, en mode clair
				comme en mode sombre.
			</p>
			<p>
				Le rapport se réorganise à 320 px CSS (WCAG 1.4.10) : la page ne défile jamais
				horizontalement. Un tableau plus large que la fenêtre défile dans une zone qui lui est
				propre. Cette zone est une région nommée par le titre du tableau et reçoit le focus
				clavier, pour qu’on puisse la faire défiler avec les touches fléchées.
			</p>

			<h3>La barre de métadonnées</h3>
			<p>La barre de métadonnées sous l’en-tête indique :</p>
			<ul>
				<li>le nombre de règles et le nombre d’occurrences ;</li>
				<li>le tag du moteur et la version du schéma ;</li>
				<li>
					les packs avec lesquels l’analyse s’est exécutée, quand elle en a exécuté (
					<code>engine.packs</code>), chacun par son nom et sa version, comme{" "}
					<code>@surea11y/pack-en301549 1.5.0</code> ;
				</li>
				<li>la version de WCAG visée par l’analyse ;</li>
				<li>
					le <code>engineOptions.profile</code> utilisé, s’il y en a un : chaque profil d’une
					analyse de plusieurs, joints par <code>+</code>, et ceux qui ne se sont pas exécutés ;
				</li>
				<li>
					à côté du profil, la loi au titre de laquelle il est évalué, quand le profil d’un pack en
					nomme une (core 1.16.0 et ultérieur) ;
				</li>
				<li>
					les tags de règles optionnelles ajoutés par <code>engineOptions.optInRules</code>, s’il
					en a ajouté ;
				</li>
				<li>les conditions dans lesquelles la page a été rendue ;</li>
				<li>la langue retenue pour l’analyse.</li>
			</ul>
			<p>
				Ces conditions sont le viewport (avec le ratio de pixels de l’appareil lorsqu’il ne vaut
				pas 1), le schéma de couleurs, et les polices web lorsqu’elles étaient encore en cours de
				chargement. Une analyse sans mise en page, dans jsdom, l’indique à la place. Un constat qui
				dépend de la mise en page peut apparaître ou disparaître selon la largeur du viewport : la
				pastille indique donc la largeur que décrit le rapport.
			</p>

			<h3>Langue</h3>
			<p>
				Le repli de langue se fait chaîne par chaîne et ne se voit pas dans le texte lui-même.
				Donc <strong>un rapport demandé dans une langue que le moteur ne propose pas se lit comme
				un rapport anglais ordinaire</strong>. La pastille indique la langue demandée à côté de la
				langue retenue quand les deux diffèrent. Voir{" "}
				<a href="/configuration/locales/">Langues</a>.
			</p>
			<p>
				Toute la page est rédigée dans la langue retenue pour l’analyse : titres, colonnes des
				tableaux, noms des résultats et des gravités, phrase de synthèse, pagination et format de
				date. <code>&lt;html lang&gt;</code> indique cette langue. Les codes de résultat des filtres
				d’occurrences (<code>fail</code>, <code>cantTell</code>, …) restent tels quels, car ce sont
				les valeurs qu’on recherche dans le résultat JSON.
			</p>
			<p>
				Un cas garde des libellés anglais : une analyse dans une langue que le moteur ne fournit
				pas, exécutée avec un dictionnaire <code>engineOptions.messages</code> fourni par
				l’appelant. Ce dictionnaire ne fait pas partie du résultat, le rapport ne peut donc pas y
				lire de libellés. Ses résultats sont alors marqués avec leur propre langue
				(<code>lang="nl"</code>, par exemple), pour qu’un lecteur d’écran les lise avec la bonne
				voix.
			</p>

			<h3>Résultats compacts</h3>
			<p>
				Un résultat compact (<code>engineOptions.output.detail: 'findings'</code>, voir{" "}
				<a href="/results-reports/output-schema/#top-level-result">Schéma de sortie</a>) est lu
				comme le résultat complet qu’il représente ; il est donc rapporté de la même façon.
			</p>

			<h2>Utilisation comme bibliothèque</h2>
			<CodeBlock
				lang="js"
				lines={[
					"const { renderHtmlReport } = require('@surea11y/core/report');",
					"const { runDomRulesInPage } = require('@surea11y/core');",
					"",
					"const result = runDomRulesInPage(url, null, {}, null);",
					"const html = renderHtmlReport(result, { title: 'My scan report' });",
					"",
					"require('fs').writeFileSync('report.html', html);",
				]}
			/>
			<p>
				<code>renderHtmlReport(result, options)</code> renvoie une chaîne et{" "}
				<strong>ne touche jamais elle-même au système de fichiers</strong>. C’est le flag{" "}
				<code>--html</code> de la CLI qui se charge de l’écriture.
			</p>
			<p>
				La page est datée par le <code>timestamp</code> du résultat (à définir avec{" "}
				<code>engineOptions.timestamp</code>), affiché en UTC, si bien que le même résultat produit
				toujours la même page. Un résultat qui n’en a pas est daté du moment du rendu.
			</p>
			<dl>
				<dt><code>options.title</code></dt>
				<dd>
					Facultatif. Par défaut, le titre propre à la langue du rapport :{" "}
					<code>"Rapport d’analyse surea11y"</code> en français.
				</dd>
				<dt><code>options.packs</code></dt>
				<dd>
					La liste des packs que l’analyse a exécutés (<code>engineOptions.packs</code>), s’il y en
					a. Avec les packs, « Ce qui reste à vérifier par une personne » suit aussi la norme d’un
					pack quand l’analyse a exécuté son profil.
				</dd>
				<dd>
					Dans Node, le rapport ajoute les étapes « Comment vérifier » aux constats non tranchés
					qui arrivent sans elles. Il les ajoute toujours pour une règle de core et pour la règle
					de base d’une variante. Il ajoute les étapes propres d’une règle de pack (son{" "}
					<code>meta.review</code>, en anglais, ou tel que le traduisent les dictionnaires de son
					pack) seulement quand il reçoit les packs. Voir{" "}
					<a href="/configuration/packs/#review-steps">Comment une personne vérifie un <code>cantTell</code></a>.
				</dd>
				<dd>
					Dans le navigateur (<code>surea11y.report.js</code>), le rapport affiche les étapes que
					porte déjà le résultat.
				</dd>
				<dt><code>options.manualChecks</code></dt>
				<dd><code>options.manualChecks: false</code> retire « Ce qui reste à vérifier par une personne ».</dd>
			</dl>

			<h3>Comment les options sont lues</h3>
			<p>Dans core 1.18.0 et ultérieur :</p>
			<ul>
				<li>
					<code>manualChecks</code> donnée comme l’écrit une ligne de commande ou une variable
					d’environnement (<code>'false'</code>, <code>'0'</code>, <code>0</code>,{" "}
					<code>'true'</code>, <code>'1'</code>, <code>1</code>) est lue comme telle, avec un
					avertissement.
				</li>
				<li>Un <code>title</code> numérique est écrit comme du texte, avec un avertissement.</li>
				<li>
					Une valeur illisible (un <code>BigInt</code>, un objet) lève une <code>TypeError</code>.
				</li>
				<li>
					Avec <code>options.strictOptions: true</code>, un <code>manualChecks</code> autre que{" "}
					<code>true</code> ou <code>false</code>, ou un <code>title</code> qui n’est pas une
					chaîne, lève aussi une <code>TypeError</code>.
				</li>
				<li>Des options <code>null</code> valent absence d’options.</li>
				<li>
					Une clé que le rapport ne lit pas et qui ressemble à une faute de frappe d’une clé qu’il
					lit (<code>titel</code>) est ignorée avec un <code>console.warn</code> qui nomme
					l’option voulue. Une analyse le signale de la même façon pour <code>engineOptions</code> ;
					voir{" "}
					<a href="/configuration/engine-options/#catching-mistakes-in-the-options-strictoptions">Repérer
					les erreurs dans les options</a>.
				</li>
			</ul>

			<h2>Périmètre</h2>
			<p>
				<strong>Il s’agit d’un rapport pour une seule analyse, un instantané à un moment donné, et
				non d’un tableau de bord qui suit les résultats de nombreuses analyses dans le
				temps.</strong>
			</p>
			<p>
				Suivre les résultats sur de nombreuses exécutions est un sujet distinct et plus vaste, qui
				ne fait pas partie de cet outil. Conservez le JSON de chaque analyse et comparez-les
				vous-même, ou envoyez le SARIF vers un tableau de bord qui gère déjà l’historique. Voir{" "}
				<a href="/results-reports/sarif-report/">Rapport SARIF</a>.
			</p>
		</>
	);
}
