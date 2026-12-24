import React from "react";
import { DataTable } from "./design-system/data/DataTable.jsx";

const core = "https://github.com/SureA11y/core/blob/main";

const remedyRows = [
	{
		id: "interaction",
		situation: "Un contenu n’apparaît qu’après un clic, un survol ou un chargement de données",
		remedy: "Amenez vous-même la page dans cet état, puis analysez-la. Analysez chaque état qui compte.",
	},
	{
		id: "layout",
		situation:
			"Une vérification a besoin de la mise en page : taille des cibles, espacement du texte, contraste par rapport à ce qui est peint sous le texte",
		remedy: (
			<>
				Analysez dans un vrai navigateur. jsdom n’a pas de mise en page (la propriété{" "}
				<code>engine.environment.layout</code> du résultat vaut <code>false</code>) : ces règles
				y mesurent donc moins, ou renvoient <code>notApplicable</code>, comme l’indiquent les
				sections ci-dessous.
			</>
		),
	},
	{
		id: "keyboard",
		situation: "Une exigence porte sur l’utilisation au clavier, comme un piège au clavier",
		remedy: "Testez-la au clavier. Aucune analyse ne la couvre.",
	},
	{
		id: "canttell",
		situation: (
			<>
				Un résultat est <code>cantTell</code>
			</>
		),
		remedy: (
			<>
				Suivez les étapes de <code>howToCheck</code> de l’occurrence, et tranchez à la main.{" "}
				<code>uncertainty</code> dit ce qui manquait, et <code>lean</code> vers où pointent les
				indices de la page (voir le{" "}
				<a href="/results-reports/output-schema/#how-to-check">schéma de sortie</a>).
			</>
		),
	},
	{
		id: "responsive",
		situation: "La page est responsive",
		remedy: "Analysez à chaque largeur qui vous importe.",
	},
	{
		id: "differ",
		situation: "Deux exécutions sur la même page diffèrent",
		remedy: (
			<>
				Comparez <code>engine.version</code> et <code>engine.environment</code> (viewport,
				polices et images encore en cours de chargement), et rechargez la page entre les analyses.
			</>
		),
	},
	{
		id: "no-failures",
		situation: "Une analyse ne rapporte aucun échec",
		remedy: (
			<>
				Ce n’est pas une déclaration de conformité. Voir{" "}
				<a href="/conformance/wcag-mapping/">Correspondance de conformité WCAG</a>.
			</>
		),
	},
];


export function KnownLimitationsContent() {
	return (
		<>
			<p>
				Ce que le moteur n’évalue pas, ce qui dépend de l’endroit où une analyse s’exécute (jsdom,
				un navigateur, ou les scripts de la page elle-même), et ce qui demande une revue par une
				personne. Lisez ceci avant de vous fier à un résultat sans constat.
			</p>
			<p>
				Certains points sont des choix de conception, chacun avec sa justification. Chacun indique
				ce qu’une analyse ne peut pas établir et, quand il existe, ce qu’il faut faire.
			</p>

			<h2>Que faire</h2>
			<DataTable
				label="Que faire pour chaque limite"
				rowKey="id"
				columns={[
					{ key: "situation", label: "Si…", width: "40%" },
					{ key: "remedy", label: "Alors…" },
				]}
				rows={remedyRows}
			/>
			<p>Les sections ci-dessous en donnent les raisons.</p>

			<h2 id="outside-what-one-scan-can-see">Hors de ce qu’une analyse peut voir</h2>
			<p>
				Une analyse lit la page à un moment donné, dans un seul état, à un seul viewport : le DOM,
				ses styles calculés et, dans un vrai navigateur, sa mise en page. Elle n’utilise pas la
				page comme le fait une personne. Elle ne la parcourt pas au clavier, n’ouvre pas ses menus,
				n’attend pas ses données et ne la redimensionne pas.
			</p>
			<p>
				Dans un navigateur, quelques règles donnent le focus à un élément ou ajoutent une feuille de
				style le temps de leur vérification, puis rétablissent la page. Voir{" "}
				<a href="#rules-that-change-the-page">
					Vérifications qui modifient la page, dans un navigateur
				</a>
				.
			</p>
			<p>
				Les points ci-dessous demandent une interaction dans la durée : une règle de plus ne peut
				donc pas les couvrir. Ils demandent un test d’interaction ou une personne.
			</p>
			<dl>
				<dt>Détection des pièges au clavier (WCAG 2.1.2)</dt>
				<dd>
					Il faut déplacer le focus dans la page et observer où il arrive, ce qu’aucune lecture
					ponctuelle du DOM ne permet. Rien dans le balisage statique ne peut la remplacer.
				</dd>
				<dd>
					Une technique viable a été étudiée, mais elle n’est pas implémentée. Voir la section sur
					les pièges au clavier de{" "}
					<a href={`${core}/docs/ACT_RULE_MAPPING.md#keyboard-trap-detection-scoping-notes`}>
						<code>ACT_RULE_MAPPING.md</code>
					</a>
					, sur GitHub. Une analyse n’explore pas les interactions des utilisateurs ni les états
					auxquels elles mènent. Aucune des vérifications qui modifient brièvement la page ne lui
					fait parcourir le focus comme le ferait la détection des pièges.
				</dd>

				<dt>Zoomer sur la page (WCAG 1.4.4, 1.4.10)</dt>
				<dd>
					Le moteur ne zoome pas sur la page et ne redimensionne pas le viewport.{" "}
					<code>reflow-horizontal-scroll</code> et <code>resize-text-content-loss</code> mesurent
					une page mise en page à 320 et 640 pixels CSS de large, et seulement quand elle est
					analysée à cette largeur. Voir <a href="#reflow">Redistribution</a> et{" "}
					<a href="#resize-text">Redimensionnement du texte</a>. Savoir si un contenu ou une
					fonction s’y perd reste à une personne.
				</dd>

				<dt>État dynamique, après interaction</dt>
				<dd>
					Tout ce qui n’existe qu’après un clic, un survol ou un chargement de données asynchrone
					est invisible pour une analyse du DOM <em>actuel</em> de la page : le contenu d’une
					modale, les options d’une liste déroulante, les messages d’erreur de validation d’un
					formulaire.
				</dd>
				<dd>
					Si votre framework le rend d’emblée, même hors écran ou <code>hidden</code>, il peut être
					analysé. S’il n’existe qu’après une interaction, déclenchez vous-même cette interaction
					avant l’analyse : cliquez sur le bouton, <em>puis</em> analysez.
				</dd>
				<dd>
					Analyser l’état ouvert vérifie ce qu’il contient. Cela ne vérifie pas si une personne qui
					utilise le clavier ou un lecteur d’écran peut l’ouvrir, l’utiliser et le refermer.
				</dd>
			</dl>

			<h2>Dépendantes de l’environnement : selon la façon dont vous l’exécutez</h2>
			<p>
				Ce qu’une analyse peut mesurer dépend de l’endroit où elle s’exécute : jsdom dans Node, un
				vrai navigateur, ou la CLI. Cette section couvre ce qui vaut pour tous. Les sections
				suivantes couvrent jsdom, le navigateur, le contraste, les scripts de la page et le shadow
				DOM.
			</p>

			<h3>jsdom n’a pas de moteur de mise en page</h3>
			<p>
				jsdom, dans Node et sans vrai navigateur, n’a pas de mise en page CSS. Les règles qui ont
				besoin d’une géométrie réelle renvoient <code>notApplicable</code> sous jsdom seul plutôt
				que de deviner. La plus notable est <code>target-size-minimum</code> (WCAG 2.5.8), qui
				nécessite un vrai <code>getBoundingClientRect()</code>.
			</p>
			<p>
				Utilisez un vrai navigateur, avec Puppeteer ou Playwright, pour obtenir de vrais résultats
				de ces règles. Le <span lang="en">Pattern 2</span> de{" "}
				<a href={`${core}/docs/INTEGRATION.md`}>
					<code>INTEGRATION.md</code>
				</a>
				, sur GitHub, montre comment faire.
			</p>

			<h3>Balisage statique et page en direct, après hydratation</h3>
			<p>
				La logique des règles évalue le DOM qu’on lui fournit. Ce peut être du HTML statique analysé
				par jsdom (<span lang="en">Pattern 1</span>) ou un onglet de navigateur déjà chargé et
				hydraté (<span lang="en">Pattern 2</span>, voir{" "}
				<a href={`${core}/docs/INTEGRATION.md`}>
					<code>INTEGRATION.md</code>
				</a>
				).
			</p>
			<p>
				En revanche, <code>npx @surea11y/cli scan &lt;url&gt;</code> ne récupère que du HTML
				statique, sans exécuter de JavaScript. Voir{" "}
				<a href="https://github.com/SureA11y/cli/blob/main/docs/CLI.md">la documentation de la CLI</a>.
			</p>
			<p>
				Certains widgets de framework livrent un balisage rendu côté serveur dans un état, avant que
				le JavaScript client ne le synchronise. Par exemple,{" "}
				<code>&lt;input type="checkbox" aria-checked="true"&gt;</code> est livré avant que le code
				client ne définisse la propriété native <code>checked</code> en conséquence lors de
				l’hydratation. C’est un motif courant et tout à fait légitime.
			</p>
			<p>
				Une analyse CLI ne voit que le balisage d’avant l’hydratation. Une analyse dans un onglet de
				navigateur chargé voit l’état d’après. Les deux peuvent diverger précisément sur ce type
				d’élément, pour des raisons sans aucun rapport avec l’exactitude des règles.
			</p>
			<p>
				C’est pourquoi <code>aria-checked-state-mismatch</code> est plafonnée à{" "}
				<code>manual</code>/<code>cantTell</code> plutôt qu’à un <code>fail</code> strict. Pour la
				précision du DOM en direct sur ces vérifications, exécutez la bibliothèque sur une page
				déjà chargée via le <span lang="en">Pattern 2</span>, et non via la CLI qui récupère du
				HTML statique.
			</p>

			<h3>Savoir si un texte passe à la ligne nécessite la mise en page</h3>
			<p>
				Les résultats d’espacement du texte sur un texte qui ne passe pas à la ligne sont donc
				signalés pour revue. Le WCAG 1.4.12 et les règles ACT associées ne s’appliquent qu’à un
				texte contenant une possibilité de retour à la ligne, ce qu’une analyse statique ne peut pas
				établir.
			</p>
			<p>
				<code>avoid-inline-spacing</code> considère par défaut que le texte passe à la ligne : une
				valeur forcée ordinaire inférieure au seuil échoue donc toujours. Elle renvoie{" "}
				<code>cantTell</code> à la place quand aucun retour à la ligne n’est possible pour une
				raison qui <em>est</em> visible sans mise en page :
			</p>
			<ul>
				<li>un texte non autorisé à passer à la ligne ;</li>
				<li>un élément à largeur fixe dans un ancêtre à défilement horizontal.</li>
			</ul>
			<p>
				Un texte qui ne passe jamais à la ligne pour une autre raison est toujours signalé comme un
				échec.
			</p>

			<h3>Une mise en page est mesurée à un seul viewport, avec les polices du moment</h3>
			<p>
				Les règles qui mesurent ce que dessine le navigateur valent pour le viewport auquel la page
				a été analysée :
			</p>
			<ul>
				<li>
					<a href="/rules/text-spacing-content-loss/">
						<code>text-spacing-content-loss</code>
					</a>
				</li>
				<li>
					<a href="/rules/target-size-minimum/">
						<code>target-size-minimum</code>
					</a>
				</li>
				<li>
					<a href="/rules/reflow-horizontal-scroll/">
						<code>reflow-horizontal-scroll</code>
					</a>
				</li>
				<li>
					<a href="/rules/resize-text-content-loss/">
						<code>resize-text-content-loss</code>
					</a>
				</li>
				<li>
					<a href="/rules/skip-link/">
						<code>skip-link</code>
					</a>
				</li>
			</ul>
			<p>
				Une page responsive peut couper du texte, ou rétrécir une cible, à une largeur et pas à une
				autre. Un texte mesuré avant le chargement de sa police web n’a pas la même largeur.
			</p>
			<p>
				Le résultat enregistre les deux dans <code>engine.environment</code> (voir le{" "}
				<a href="/results-reports/output-schema/">Schéma de sortie</a>). Les constats de ces règles
				reprennent leur viewport et indiquent ce qui a été mesuré : de combien le texte a dépassé le
				bord, la taille d’une cible et sa proximité avec sa voisine. Un constat qui diffère d’une
				exécution à l’autre peut ainsi être rattaché aux conditions.
			</p>
			<p>
				Analysez à chaque largeur qui vous importe, et attendez que la page soit stable avant
				d’analyser. <code>waitForPageReady()</code> attend l’événement load, les polices web et
				les images.{" "}
				<a href={`${core}/docs/INTEGRATION.md#waiting-for-the-page-before-a-scan`}>
					<code>INTEGRATION.md</code>
				</a>
				, sur GitHub, montre comment l’appeler avant une analyse. Le résultat enregistre dans{" "}
				<code>engine.environment</code> si des polices ou des images étaient encore en cours de
				chargement.
			</p>

			<h3>Une feuille de style d’une autre origine ne peut pas être lue depuis la page</h3>
			<p>
				Le script d’une page ne peut pas lister les règles d’une feuille servie par une autre
				origine, comme un CDN ou un service de polices. <code>css-orientation-lock</code> pose donc
				la question (<code>STYLESHEETS_NOT_READABLE</code>), et <code>css-hidden-focus</code> et{" "}
				<code>css-focus-indicator-suppressed</code> ne peuvent pas y voir une règle de focus.
			</p>
			<p>
				Passez son texte dans <code>engineOptions.styleSheetTexts</code>.{" "}
				<code>preloadStyleSheets()</code> récupère celles que le serveur partage (CORS). Un outil
				qui pilote le navigateur peut récupérer les autres depuis l’extérieur de la page. Voir{" "}
				<a href={`${core}/docs/INTEGRATION.md#style-sheets-from-another-origin`}>
					<code>INTEGRATION.md</code>
				</a>
				, sur GitHub.
			</p>

			<h3>Le contenu masqué est écarté par défaut</h3>
			<p>
				Ces éléments sont <strong>exclus de l’évaluation des règles par défaut</strong> :
			</p>
			<ul>
				<li>
					<code>&lt;dialog&gt;</code> et les autres éléments que masque la feuille de style par
					défaut du navigateur (sans attribut <code>open</code>, <code>display: none</code> selon la
					spécification) ;
				</li>
				<li>
					tout autre sous-arbre masqué via <code>display:none</code>,{" "}
					<code>visibility:hidden</code>, <code>[hidden]</code> ou un{" "}
					<code>&lt;details&gt;</code> fermé ;
				</li>
				<li>
					un sous-arbre <code>[inert]</code>. Les règles portant sur l’apparence du contenu, comme
					le contraste et l’espacement du texte, le jugent quand même, puisqu’il est dessiné.
				</li>
			</ul>
			<p>
				C’est un choix par défaut délibéré (<code>engineOptions.includeHiddenElements: false</code>),
				pas un oubli. Un contenu masqué n’est pas accessible aux technologies d’assistance ni au
				clavier tant qu’il n’est pas affiché : signaler par défaut un défaut de balisage qu’il
				contient serait donc souvent du bruit.
			</p>
			<p>
				Définissez <code>engineOptions.includeHiddenElements: true</code> pour évaluer malgré tout
				les sous-arbres masqués ou repliés. Par exemple, pour repérer une référence d’ID ARIA cassée
				avant même l’ouverture d’une boîte de dialogue. Voir{" "}
				<a href="/configuration/engine-options/">Options du moteur</a> pour l’option et la liste
				exacte des mécanismes de masquage qu’elle couvre.
			</p>

			<h3>
				Un <code>aria-details</code> qui désigne un contenu masqué n’est pas signalé
			</h3>
			<p>
				<a href="/rules/aria-valid-attr-value/">
					<code>aria-valid-attr-value</code>
				</a>{" "}
				vérifie que l’id désigne un élément, pas que l’élément est affiché.
			</p>
			<p>
				Chromium écarte la relation de son arbre d’accessibilité tant que l’élément est masqué, et la
				rétablit dès qu’il est affiché. Des détails qui s’ouvrent à la demande sont donc annoncés une
				fois ouverts, et les WCAG n’en demandent pas plus. Pour vérifier la relation telle que la
				reçoivent les technologies d’assistance, analysez la page avec les détails affichés.
			</p>

			<h3>
				Une analyse faite pendant qu’une boîte de dialogue modale est ouverte voit la boîte de
				dialogue, pas la page
			</h3>
			<p>
				Un <code>&lt;dialog&gt;</code> ouvert avec <code>showModal()</code> rend inerte le reste du
				document. Les navigateurs ne présentent que la boîte de dialogue aux technologies
				d’assistance.
			</p>
			<p>
				Une boîte de dialogue ouverte avec l’attribut <code>open</code> ou <code>show()</code> n’est
				pas modale, même avec <code>aria-modal="true"</code>. La page derrière reste atteignable, et
				le moteur la juge.
			</p>
			<p>
				Le moteur suit la boîte de dialogue modale. Le contenu derrière elle est écarté de toutes
				les règles, comme tout autre contenu masqué, et ne reçoit pas le focus. De plusieurs boîtes
				de dialogue modales, seule celle du dessus est jugée.
			</p>
			<p>
				Les règles portant sur la structure de la page elle-même renvoient{" "}
				<code>notApplicable</code>, puisque l’analyse ne peut pas voir cette structure :
			</p>
			<ul>
				<li>
					<a href="/rules/page-has-heading-one/">
						<code>page-has-heading-one</code>
					</a>
				</li>
				<li>
					<a href="/rules/landmark-one-main/">
						<code>landmark-one-main</code>
					</a>
				</li>
				<li>
					<a href="/rules/bypass-blocks-present/">
						<code>bypass-blocks-present</code>
					</a>
				</li>
				<li>
					<a href="/rules/region/">
						<code>region</code>
					</a>
				</li>
			</ul>
			<p>
				Analysez à nouveau la page avec la boîte de dialogue fermée pour juger ce qu’il y a
				derrière.
			</p>
			<p>
				Une modale personnalisée, un élément affiché avec <code>role="dialog"</code> ou{" "}
				<code>role="alertdialog"</code> et <code>aria-modal="true"</code>, rend aussi ces règles de
				structure <code>notApplicable</code>. <code>aria-modal</code> ne rend rien inerte : toutes
				les autres règles jugent donc toujours la page derrière.
			</p>
			<p>
				Une modale personnalisée sans <code>aria-modal="true"</code> n’est traitée qu’à travers le{" "}
				<code>inert</code> ou le <code>aria-hidden</code> que la page met sur le reste. Ceux-ci
				masquent la page sans indiquer aux règles de structure qu’une boîte de dialogue est ouverte.
			</p>
			<p>
				Une boîte de dialogue modale dans une shadow root ouverte compte comme une boîte de dialogue
				du document. Une boîte de dialogue dans une shadow root fermée ne peut pas être trouvée.
			</p>
			<p>
				jsdom n’a pas de top layer et ne peut pas ouvrir de boîte de dialogue modale : sous jsdom,
				rien ne se trouve donc derrière l’une d’elles. Le même balisage reçoit les mêmes verdicts
				que dans un navigateur (core 1.16.0 ou ultérieur).
			</p>
			<p>
				Un test jsdom qui remplace <code>showModal()</code> en définissant <code>open</code> et{" "}
				<code>aria-modal="true"</code> sur la boîte de dialogue définit{" "}
				<a href="/configuration/engine-options/">
					<code>engineOptions.assumeModal: true</code>
				</a>
				. Une telle boîte de dialogue est alors considérée comme modale.
			</p>

			<h3 id="framed-documents">
				Un document affiché dans une frame n’est pas jugé comme une page à part entière
			</h3>
			<p>
				Dans une frame, les règles qui portent sur la page sont <code>notApplicable</code> :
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
					<code>page-has-heading-one</code>, <code>landmark-one-main</code>,{" "}
					<code>bypass-blocks-present</code>, <code>region</code>.
				</li>
			</ul>
			<p>
				C’est la page autour de la frame qui a le titre, la langue et les landmarks qu’utilisent les
				personnes. Un navigateur ignore le <code>&lt;meta&gt;</code> viewport d’un document affiché
				dans une frame.
			</p>
			<p>
				Un exécuteur de tests qui affiche la page testée dans une frame à lui définit{" "}
				<code>engineOptions.topLevelDocument: true</code>, pour que cette page soit jugée comme la
				page. C’est le cas de <a href="/getting-started/cypress/">@surea11y/cypress</a>.
			</p>
			<p>
				<code>runa11yCoreAcrossFrames</code> lit une frame sous <code>aria-hidden="true"</code>{" "}
				comme du contenu aria-hidden, et une frame sous <code>[inert]</code> comme du contenu inerte,
				dont seul l’aspect visuel est jugé. Il laisse de côté une frame derrière une boîte de
				dialogue modale ouverte.
			</p>
			<p>
				Un binding qui analyse les frames une par une définit lui-même{" "}
				<code>embeddedAriaHidden</code> et <code>embeddedInert</code>. Voir{" "}
				<a href="/configuration/engine-options/">Options du moteur</a>. Cela nécessite core 1.15.0
				ou ultérieur.
			</p>

			<h2>Sous jsdom</h2>
			<p>
				jsdom ne calcule aucune mise en page et a ses propres lacunes et bugs. Là où ils
				changeraient un verdict, le moteur les contourne ou pose une question au lieu de deviner.
				Pour une page qui dépend de l’un d’eux, analysez dans un vrai navigateur.
			</p>

			<h3>jsdom n’a pas de popovers</h3>
			<p>
				Il intègre la règle HTML qui masque un <code>[popover]</code> fermé, mais pas{" "}
				<code>showPopover()</code>, et lit <code>:popover-open</code> de façon incohérente.
			</p>
			<p>
				Là où le DOM n’a pas de <code>showPopover</code>, le moteur traite tout{" "}
				<code>[popover]</code> autre qu’un <code>&lt;dialog&gt;</code> ouvert comme fermé et masqué :
				son contenu n’est donc pas vérifié. Un popover que le CSS de la page garde visible n’est pas
				vérifié non plus sous jsdom.
			</p>
			<p>
				Dans un navigateur, le moteur lit ce qui est affiché. Pour vérifier le contenu d’un popover,
				analysez la page dans un navigateur avec le popover ouvert.
			</p>

			<h3>
				Le texte d’un <code>content</code> CSS ne nomme rien
			</h3>
			<p>
				jsdom ne calcule aucun style pour <code>::before</code> et <code>::after</code>. Un bouton ou
				un lien dont le seul texte est généré (<code>content: "Save"</code>,{" "}
				<code>content: attr(data-label)</code>) a un nom dans un navigateur et n’en a pas sous jsdom.
			</p>
			<p>
				Là, <code>button-name-present</code>, <code>link-name-present</code> et les autres règles de
				nom le font échouer. Analysez ces pages dans un navigateur.
			</p>

			<h3 id="jsdom-font-size">jsdom 29 et les versions antérieures conservent une taille de police telle qu’elle est écrite</h3>
			<p>
				Un navigateur renvoie une taille de police calculée en px, jsdom 31 aussi. jsdom 29 conserve un mot-clé ou un{" "}
				<code>calc()</code> tel qu’il est écrit.
			</p>
			<p>
				Le moteur lit les mots-clés aux tailles d’un navigateur pour une taille par défaut de 16px (
				<code>xx-large</code> vaut 32px), ainsi que les <code>calc()</code> de longueurs et de
				nombres. Le texte de grande taille est donc distingué comme dans un navigateur.
			</p>
			<p>
				<code>larger</code> et <code>smaller</code>, qui dépendent de la taille du parent, ne sont pas
				résolus sous jsdom 29. Un tel texte est soumis au rapport du texte normal, et son message
				indique une taille de 0px. Un navigateur et jsdom 31 résolvent les deux.
			</p>

			<h3>Les feuilles de style propres à une shadow root sont ignorées</h3>
			<p>
				Constaté avec jsdom 29.1.1 : ni un <code>&lt;style&gt;</code> dans une shadow root ni ses{" "}
				<code>adoptedStyleSheets</code> n’atteignent le style calculé de ses éléments. Sous jsdom,
				les couleurs, les tailles, et un <code>display: none</code> ou un{" "}
				<code>visibility: hidden</code> qui y sont définis ne sont donc pas vus.
			</p>
			<p>
				Les règles jugent alors le contenu d’un composant comme s’il n’avait pas de style. Le
				contraste est mesuré sur les couleurs par défaut, et un contenu que son CSS masque est jugé
				comme affiché. Seule exception : la couleur d’un lien, que les helpers de contraste
				calculent eux-mêmes à partir des feuilles de la shadow root.
			</p>
			<p>Analysez dans un navigateur les pages construites avec des composants web stylés.</p>

			<h3>
				Le <code>text-shadow</code> calculé dépend de ce qui a été lu avant
			</h3>
			<p>
				Confirmé avec jsdom 29.1.1 : la valeur que jsdom donne pour un élément peut changer d’une
				lecture à l’autre. C’est vrai par n’importe quel accesseur et depuis une{" "}
				<code>CSSStyleDeclaration</code> nouvellement obtenue.
			</p>
			<p>
				Pour la plupart des éléments, la première lecture donne la valeur déclarée et une lecture
				suivante un « pas d’ombre » faux.
			</p>
			<p>
				Pour un <code>button</code>, un <code>input</code>, un <code>select</code> ou un{" "}
				<code>textarea</code> placé dans un élément qui a une ombre, c’est l’inverse. La première
				lecture ne donne pas d’ombre, et une suivante l’ombre héritée. Un navigateur ne dessine
				jamais cette ombre : sa propre feuille de style donne <code>text-shadow: none</code> aux
				contrôles de formulaire.
			</p>
			<p>
				Le moteur lit le <code>text-shadow</code> de chaque élément une seule fois par analyse et le
				conserve (voir <code>__textShadowInfoEl</code> dans{" "}
				<code>src/core/contrast-helpers.js</code>). Sous jsdom, il prend celui d’un contrôle de
				formulaire dans les règles de la page elle-même : son attribut style, ou une règle qui le
				cible (<code>inherit</code> prend celui de son parent). Sans l’un ni l’autre, il n’en prend
				aucun.
			</p>
			<p>
				Une analyse lit ainsi les mêmes ombres que Chromium, et une deuxième analyse du même DOM les
				mêmes que la première. Quand une feuille ou un sélecteur ne peut pas être lu, la valeur
				calculée du contrôle de formulaire est lue comme pour tout élément.
			</p>
			<p>
				Le bug n’apparaît que si vous lisez vous-même <code>getComputedStyle(el).textShadow</code>,
				plus d’une fois, sur le même élément analysé par jsdom. Un vrai navigateur n’a pas ce bug.
			</p>

			<h3>
				Une deuxième analyse du même DOM peut perdre un style qui surcharge une propriété raccourcie
			</h3>
			<p>
				jsdom conserve le style calculé d’un élément une fois lu, jusqu’à la prochaine modification
				du DOM. La copie qu’il renvoie depuis ce cache perd une propriété détaillée qui surcharge une
				propriété raccourcie venant d’une règle moins spécifique.
			</p>
			<p>
				Avec <code>{"*{background:#888}"}</code> et{" "}
				<code>style="background-image:url(hero.png)"</code>, la première lecture donne l’image et
				toutes les suivantes <code>none</code>.
			</p>
			<p>
				Une analyse garde le style lu en premier : elle n’est donc pas affectée. Mais une deuxième
				analyse du même DOM inchangé peut manquer l’image, et valider un texte sur lequel la première
				posait la question (<code>contrast-computable</code>).
			</p>
			<p>
				Analysez un nouveau parsing, ou modifiez le DOM entre les analyses, ce qui vide le cache de
				jsdom. <code>@surea11y/core/testing</code> le fait pour sa propre deuxième analyse. Un vrai
				navigateur n’a pas ce bug.
			</p>

			<h3 id="jsdom-synchronous-loop">
				jsdom garde chaque page créée dans une même exécution synchrone jusqu’au prochain tour de la
				boucle d’événements
			</h3>
			<p>
				Confirmé avec jsdom 29.1.1 : un nouveau <code>JSDOM</code> met son travail de{" "}
				<code>DOMContentLoaded</code> et de <code>load</code> en file sous forme de tâches de
				promesse. Celles-ci retiennent le document et sa fenêtre jusqu’à leur exécution, et ne
				s’exécutent qu’une fois que le code qui l’a créé rend la main.{" "}
				<code>window.close()</code> ne les libère pas.
			</p>
			<p>
				Des analyses enchaînées dans une simple boucle <code>for</code>, sans <code>await</code>{" "}
				entre elles, gardent donc chaque page en vie. Avec <code>runa11yCoreOnHtml</code> sur des
				pages de 75 Ko, c’est environ 80 Mo par analyse, jusqu’à ce que Node manque de mémoire. core
				n’en retient rien.
			</p>
			<p>
				Rendez la main entre les analyses,{" "}
				<code>{"await new Promise((r) => setImmediate(r))"}</code>, et la mémoire reste stable : 20
				analyses de la même page sont restées à environ 210 Mo. Un exécuteur de tests rend la main
				entre les tests : cela concerne donc une boucle à l’intérieur d’un seul test ou d’un script.
			</p>

			<h3>
				Le temps d’analyse croît avec le carré de la profondeur du DOM, et non avec le nombre
				d’éléments
			</h3>
			<p>
				jsdom résout le CSS hérité en parcourant la chaîne des ancêtres d’un élément à chaque appel
				de <code>getComputedStyle</code>. Un appel par élément coûte O(éléments x profondeur).
			</p>
			<p>
				Mesuré sur jsdom 29.1.1 sans aucun code du moteur : 4000 éléments dans une seule chaîne
				prennent 8,3 s rien qu’en <code>getComputedStyle</code>, contre 0,25 s pour les mêmes 4000
				éléments placés côte à côte.
			</p>
			<p>
				Le moteur lit les ancêtres de chaque élément jusqu’à la racine, une fois par analyse, même si
				les règles de contraste mesurent chaque texte par rapport à chaque arrière-plan situé
				au-dessus de lui. L’essentiel du temps revient toujours à jsdom.
			</p>
			<p>
				jsdom résout aussi une valeur héritée en remontant récursivement les éléments au-dessus. Cela
				épuise la pile vers un millier de niveaux de profondeur. Le moteur lit une propriété d’un
				élément situé à plus de 100 niveaux de profondeur en résolvant d’abord les éléments au-dessus
				de lui : chaque analyse lit donc la même valeur.
			</p>
			<p>
				Cela concerne <code>runDomRulesInPage</code> et tout ce qui repose dessus, y compris{" "}
				<code>@surea11y/test-matchers</code>. Un vrai navigateur calcule le style hérité nativement
				et ne présente pas ce comportement. Les frameworks de composants imbriquent couramment sur
				100 à 300 niveaux, ce qui reste largement rapide. Cela devient sensible au-delà d’environ
				1000.
			</p>

			<h3>Le temps d’analyse croît aussi avec la taille de la feuille de style</h3>
			<p>
				jsdom calcule un style en confrontant chaque règle CSS à l’élément. Le moteur ne modifie pas
				le DOM pendant une analyse, donc chaque élément n’est calculé qu’une fois, mais cette fois
				coûte O(règles).
			</p>
			<p>
				Sur une page d’actualités enregistrée (7 916 éléments, 2 683 règles CSS, jsdom 29.1.1), le
				premier calcul de 5 735 éléments prend environ 224 s d’une analyse de 243 s. Ce coût vient de
				jsdom. Un vrai navigateur calcule la même page en une fraction de seconde.
			</p>
			<p>
				jsdom laisse aussi les propriétés personnalisées non substituées : une couleur définie avec{" "}
				<code>var()</code> y est donc illisible. Le texte ou l’arrière-plan fait l’objet d’une
				question (<code>contrast-computable</code>) au lieu d’être mesuré. Utilisez un vrai
				navigateur pour les grandes pages de production.
			</p>

			<h3 id="jsdom-contrast-asks">
				Le contraste n’est pas mesuré là où l’arrière-plan a besoin d’une mise en page pour être
				placé ; le texte fait l’objet d’une question
			</h3>
			<p>
				jsdom n’a pas de géométrie, et le moteur n’en devine pas. Voir la politique sur le contraste
				dans{" "}
				<a href={`${core}/docs/RULE_AUTHORING.md#87-contrast-edge-cases`}>
					<code>RULE_AUTHORING.md</code>
				</a>
				, sur GitHub.
			</p>
			<p>
				<code>contrast-computable</code> pose la question (<code>BACKGROUND_OVERLAP</code>, avec{" "}
				<code>blockerNoLayout</code> et un message qui dit qu’aucune mise en page n’était là pour
				mesurer) sur :
			</p>
			<ul>
				<li>
					un texte SVG peint après une forme de son <code>&lt;svg&gt;</code> qui a un remplissage ou
					un contour et qui est dessinée (non masquée par <code>display</code> ou{" "}
					<code>visibility</code>, en attribut ou en CSS), même un <code>&lt;rect&gt;</code> qui
					semble couvrir le texte. Dans un navigateur, un <code>&lt;rect&gt;</code>, un{" "}
					<code>&lt;circle&gt;</code> ou un <code>&lt;ellipse&gt;</code> plein qui couvre tout le
					texte est mesuré d’après la mise en page ;
				</li>
				<li>
					un texte dont l’élément propre, ou l’élément qui lui donne son arrière-plan (l’ancêtre le
					plus proche qui a son propre arrière-plan opaque), a un <code>::before</code> ou un{" "}
					<code>::after</code> auquel les feuilles de style donnent un contenu, une position{" "}
					<code>absolute</code> ou <code>fixed</code> et un arrière-plan, sans le masquer (
					<code>display: none</code>, <code>visibility: hidden</code>).
				</li>
			</ul>
			<p>
				Dans le second cas, la taille et les décalages du pseudo-élément ne sont pas lus : un petit
				badge dans un coin de ces éléments fait donc aussi du texte une question. Un pseudo-élément
				sur un autre ancêtre entre les deux n’est pas examiné. Un texte imbriqué dans un hôte de
				superposition sans arrière-plan propre est mesuré par rapport à l’arrière-plan situé
				derrière, ce qui peut être faux.
			</p>
			<p>Dans un navigateur, la boîte du pseudo-élément est mesurée.</p>

			<h3 id="jsdom-link-underline">Sous jsdom 29 et antérieur, la plupart des liens soulignés sont laissés de côté par link-line-contrast</h3>
			<p>
				jsdom 29 donne <code>text-decoration-line: none</code> pour un lien souligné par défaut ou par la propriété raccourcie <code>text-decoration</code>, et un soulignement pour un lien qu’une feuille de styles met à <code>none</code>. <a href="/rules/link-line-contrast/"><code>link-line-contrast</code></a> ne peut pas savoir si un tel lien a un trait, et ne le signale donc pas. Un navigateur et jsdom 31 calculent les deux.
			</p>

			<h3 id="jsdom-currency-sign">
				Sous jsdom 29 et les versions antérieures, un symbole monétaire placé dans un élément flex ou grid, un flottant ou une boîte
				positionnée est lu avec le texte voisin
			</h3>
			<p>
				Un navigateur calcule le <code>display</code> d’un élément flex ou grid, d’un flottant et
				d’une boîte en position absolue comme un bloc. Un symbole placé là n’est donc pas sur la même
				ligne que les chiffres voisins, et{" "}
				<a href="/rules/symbol-graphic-contrast/">
					<code>symbol-graphic-contrast</code>
				</a>{" "}
				le juge comme un graphique.
			</p>
			<p>
				jsdom 29 ne calcule pas ce <code>display</code>, et le moteur ne déduit pas de boîtes de{" "}
				<code>flex</code>, <code>grid</code>, <code>float</code> ou <code>position</code>. Seuls les
				éléments de bloc, <code>&lt;br&gt;</code> et le texte d’un lien (sauf si son caractère le
				plus proche est un chiffre) terminent une suite.
			</p>
			<p>
				Ainsi, <code>{'<div style="display:flex"><span>$</span><span>45.00</span></div>'}</code> y
				est du texte, soumis au rapport du texte par <code>contrast-minimum</code>. jsdom 31 calcule
				ces boîtes comme des blocs, comme un navigateur. Analysez dans un navigateur, ou sous
				jsdom 31, pour obtenir la réponse de la mise en page.
			</p>

			<h3 id="jsdom-layered-css">
				Sous jsdom 29 et les versions antérieures, le CSS en couches et conditionnel est appliqué à ce qui masque un élément, avec les médias
				de jsdom
			</h3>
			<p>
				Le <code>getComputedStyle</code> de jsdom 29 ne lit aucune règle à l’intérieur de{" "}
				<code>@layer</code>, <code>@supports</code> ou <code>@container</code>. Sur une page
				Tailwind v4, <code>hidden</code> et <code>sr-only</code> n’y masquaient donc rien.
			</p>
			<p>
				Le moteur applique lui-même ces règles aux propriétés qu’il lit pour savoir si un élément est
				affiché (core 1.16.0 ou ultérieur). Il traite <code>@media</code> comme jsdom : seuls{" "}
				<code>all</code> et <code>screen</code> s’appliquent.
			</p>
			<p>
				Une règle sous <code>(width &gt;= 48rem)</code> ne compte donc pas plus dans une couche
				qu’en dehors. <code>hidden md:block</code> de Tailwind reste masqué sous jsdom, là où un
				navigateur de bureau l’affiche.
			</p>
			<p>
				<code>@supports</code> est vrai pour tout test de propriété et pour un{" "}
				<code>selector()</code> qui s’analyse. <code>@container</code> ne s’applique pas. Une valeur{" "}
				<code>revert</code>, <code>revert-layer</code> ou <code>var()</code> laisse celle de jsdom.
				Les autres propriétés, dont les couleurs, restent celles de jsdom.
			</p>
			<p>
				jsdom 31 applique lui-même <code>@layer</code>, <code>@supports</code> et <code>@media</code>,
				en mesurant les requêtes de largeur sur sa fenêtre (1024px de large par défaut). Le moteur
				les lui laisse.
			</p>
			<p>Analysez dans un navigateur une page qui change ce qu’elle affiche selon le viewport.</p>

			<h3>La couleur d’un lien est calculée à partir des règles de la page</h3>
			<p>
				jsdom classe son propre <code>{":link { color: #0000EE }"}</code> avec les règles de la
				page selon la seule spécificité. Le <code>{"a { color: #fff }"}</code> d’une page perd donc
				face à lui, alors qu’un navigateur applique la règle de la page.
			</p>
			<p>
				Sous jsdom, le moteur calcule la couleur d’un lien, et du texte qu’il contient, à partir des
				règles de la page comme le fait la cascade d’un navigateur. Un lien qu’aucune règle de la
				page ne colore garde la couleur de lien du navigateur. Un lien est considéré comme non
				visité.
			</p>
			<p>
				Là où ce n’est pas possible, le texte fait l’objet d’une question (
				<code>contrast-computable</code>, <code>FOREGROUND_UNPARSABLE</code>) au lieu d’être mesuré
				dans le bleu de jsdom. C’est le cas pour une feuille de style illisible, un{" "}
				<code>var()</code>, ou une règle sous <code>@supports</code>, <code>@layer</code>,{" "}
				<code>@container</code> ou imbriquée dans une autre.
			</p>
			<p>Dans un navigateur, la couleur calculée est lue telle quelle.</p>

			<h3>
				Le texte est jugé sur son <code>font-size</code> calculé
			</h3>
			<p>
				Dans un navigateur, les règles de contraste et <code>p-as-heading</code> jugent le texte à la
				taille où il est dessiné. Cela comprend le <code>zoom</code> CSS, une mise à l’échelle
				uniforme par transformation, une transformation SVG et <code>font-size-adjust</code>, ce
				dernier d’après les métriques de la police. (
				<code>font-size: 24px; font-size-adjust: 0.3</code> dessine Arial à environ 14px, ce qui
				n’est pas du texte de grande taille.)
			</p>
			<p>
				jsdom ne met rien en page et ne lit aucune police : le <code>font-size</code> y est pris tel
				quel. Analysez dans un navigateur une page qui met ainsi son texte à l’échelle.
			</p>

			<h3>
				Le texte est mesuré dans les couleurs du schéma de la page là où elles peuvent être
				calculées
			</h3>
			<p>
				jsdom calcule les couleurs du schéma clair et n’applique aucune règle{" "}
				<code>prefers-color-scheme</code>.
			</p>
			<p>
				Sur une page dessinée en sombre (<code>color-scheme: dark</code> sur la racine ou dans{" "}
				<code>&lt;meta name="color-scheme"&gt;</code>), le texte que colore le schéma prend les
				couleurs du schéma sombre (celles de Chromium). Une couleur de texte donnée en{" "}
				<code>light-dark()</code>, <code>CanvasText</code>, <code>LinkText</code> ou{" "}
				<code>Canvas</code> est calculée pour le sombre.
			</p>
			<p>
				Le texte dont les couleurs dans ce schéma ne peuvent pas être calculées fait l’objet d’une
				question au lieu d’être mesuré dans les couleurs claires : <code>contrast-computable</code>{" "}
				avec <code>COLOR_SCHEME_NOT_RENDERED</code>, <code>link-in-text-block</code> avec{" "}
				<code>COLOR_NOT_COMPUTABLE</code>. Dans un navigateur, les couleurs sont celles qu’il
				dessine.
			</p>

			<h2 id="rules-that-change-the-page">Vérifications qui modifient la page, dans un navigateur</h2>
			<p>
				Dans un vrai navigateur, certaines règles modifient la page le temps de leur vérification,
				pour mesurer ce que dessine le navigateur. Les scripts de la page peuvent réagir.
			</p>

			<h3>Ce que les règles modifient</h3>
			<ul>
				<li>
					<code>css-hidden-focus</code> donne le focus aux éléments comme le ferait le clavier, et
					désactive les transitions sur l’élément qu’il mesure.
				</li>
				<li>
					<code>aria-hidden-focus</code> donne le focus à un élément situé dans un sous-arbre{" "}
					<code>aria-hidden</code>, pour voir si la page déplace aussitôt le focus ailleurs (une
					sentinelle de piège à focus).
				</li>
				<li>
					<code>text-spacing-content-loss</code> ajoute une feuille de style avec l’espacement de
					WCAG 1.4.12.
				</li>
				<li>
					<code>focus-not-obscured-minimum</code> et <code>-enhanced</code> font défiler la page
					pour amener un élément sous une boîte fixe ou sticky, et y effectuer un test d’atteinte.
				</li>
				<li>
					Les règles de contraste ajoutent un frame vide, un seul pour l’analyse, pour lire les
					couleurs propres du navigateur pour un placeholder ou un <code>&lt;select&gt;</code>{" "}
					déroulant.
				</li>
				<li>
					Elles ajoutent aussi un élément masqué avec lequel elles mesurent une couleur, une police
					ou le canevas, et le retirent aussitôt.
				</li>
			</ul>
			<p>
				Sur une page qui empêche ce défilement, par exemple une page dont <code>scrollTo</code> ne
				fait rien, aucun test d’atteinte n’est possible. Chaque boîte fixe ou sticky fait alors
				l’objet d’une question sans tendance, avec <code>notScrolled: true</code>.
			</p>
			<p>
				Les événements <code>scroll</code> et <code>scrollend</code> que le navigateur déclenche pour
				ce défilement sont tenus à l’écart des écouteurs de la page. Seul un écouteur en phase de
				capture que la page a placé sur la fenêtre avant l’analyse les reçoit. Un widget qu’une page
				charge à son premier défilement reste donc non chargé.
			</p>
			<p>
				Le frame des règles de contraste est gardé dans une shadow root fermée d’un élément{" "}
				<code>&lt;surea11y-probe&gt;</code> masqué à la fin de <code>&lt;html&gt;</code> : aucune
				règle ne le trouve. Son événement <code>load</code> ne traverse pas la shadow root : il
				n’atteint donc aucun écouteur de la page, même en phase de capture.
			</p>
			<p>
				Un <code>MutationObserver</code> de la page voit ces ajouts : le conteneur du frame une
				fois, ajouté puis retiré, et le <code>&lt;style&gt;</code> de{" "}
				<code>text-spacing-content-loss</code>, ajouté puis retiré. Il est appelé avec ces
				enregistrements une fois l’analyse terminée. Un script qui réagit à toute modification du
				document, en refaisant son rendu ou en comptant ses nœuds, s’exécute alors.
			</p>
			<p>
				L’analyse amène aussi chaque animation en cours à un point fixe pendant l’exécution des
				règles : une animation finie à sa fin, une animation infinie à son début. Un fondu
				d’apparition est donc mesuré une fois stabilisé. Cela comprend les animations des éléments
				situés dans des shadow roots ouvertes, sauf si <code>includeShadowDom</code> est désactivé.
				Une animation dans une shadow root fermée n’est pas atteinte.
			</p>

			<h3>Ce qui est rétabli</h3>
			<p>Tout cela est rétabli avant que la règle ou l’analyse ne se termine :</p>
			<ul>
				<li>le focus ;</li>
				<li>
					la sélection de la page et le curseur de saisie, dans le document et dans un champ de
					texte qui a le focus ;
				</li>
				<li>la position de défilement ;</li>
				<li>les attributs style ;</li>
				<li>les animations ;</li>
				<li>la feuille de style ajoutée et le frame.</li>
			</ul>
			<p>
				Le focus est suivi dans les shadow roots ouvertes et les frames de même origine, et y est
				rétabli. Le focus à l’intérieur d’une shadow root fermée est le seul endroit où il ne
				pourrait pas l’être. Le moteur ne voit que l’hôte, et déplacer le focus ferait perdre sa
				position dans la racine.
			</p>
			<p>
				<code>aria-hidden-focus</code> ne fait donc pas son essai dans ce cas. Le focus reste où il
				est, et les éléments focalisables masqués sont jugés sans l’essai. Ils sont signalés comme
				ils le seraient en l’absence de sentinelle à trouver, jamais transmis pour revue comme tels.
			</p>
			<p>
				Un élément personnalisé qui a le focus et dont le moteur ne peut pas lire la shadow root est
				pris pour un tel hôte, même s’il a un <code>tabindex</code> et a lui-même le focus, puisque
				les deux cas ne peuvent pas être distingués. Il en va de même d’un{" "}
				<code>&lt;div&gt;</code>, d’un <code>&lt;span&gt;</code> ou d’un autre élément qui a le
				focus, qui peut porter une shadow root et ne peut pas recevoir le focus par lui-même.
			</p>

			<h3>Ce que font les scripts de la page en réaction</h3>
			<p>
				Cela ne peut pas être rétabli. Donner le focus à un élément déclenche ses gestionnaires{" "}
				<code>focus</code> et <code>focusin</code>. Un carrousel peut passer à la diapositive
				focalisée, en déplaçant <code>aria-hidden</code> avec elle, ou activer un bouton.
			</p>
			<p>
				Les résultats de cette analyse sont ceux de la page telle qu’elle a été trouvée.{" "}
				<code>aria-hidden-focus</code> lit quels sous-arbres sont masqués, ainsi que le balisage
				qu’il rapporte, avant de donner le focus à quoi que ce soit.
			</p>
			<p>
				Mais la page reste dans l’état où ses scripts l’ont mise : une deuxième analyse de la même
				page peut donc trouver autre chose. Si vous analysez une page que vous continuez d’utiliser,
				ou analysez deux fois la même page, rechargez-la entre-temps.
			</p>
			<p>
				Comme l’espacement est retiré ensuite, une capture d’écran prise après l’analyse montre comme
				tenant dans son espace un texte que <code>text-spacing-content-loss</code> a trouvé coupé. Un
				tel constat nomme l’état dans lequel il a été établi (
				<code>data.details.evidenceState: 'text-spacing'</code>). <code>evidenceState()</code> de{" "}
				<code>@surea11y/core</code> remet la page dans cet état pour la capture, comme le font les{" "}
				<code>.screenshots()</code> des bindings.
			</p>

			<h2>Dans un vrai navigateur</h2>
			<p>
				Un navigateur met la page en page : ces règles mesurent donc ce qu’il dessine. Chacune mesure
				d’une façon définie, avec des limites.
			</p>

			<h3 id="reflow">La redistribution (1.4.10) n’est vérifiée qu’à la largeur qu’elle indique</h3>
			<p>
				<a href="/rules/reflow-horizontal-scroll/">
					<code>reflow-horizontal-scroll</code>
				</a>{" "}
				s’applique à une page mise en page à 320 pixels CSS de large ou moins. Elle renvoie{" "}
				<code>notApplicable</code> à tout viewport plus large.
			</p>
			<p>
				Analysez la page à cette largeur pour vérifier la redistribution : le viewport d’un
				téléphone, ou un frame de 320 pixels de large dont l’hôte désigne le document comme la page
				avec <code>topLevelDocument</code>.
			</p>
			<p>
				Elle mesure le défilement horizontal, et pose une question sur ce que le bord coupe là où la
				page rogne ses côtés. Savoir si un contenu ou une fonction se perd une fois un menu replié,
				ou un contrôle déplacé, reste l’affaire d’une personne. Voir{" "}
				<a href={`${core}/docs/LAYOUT_MEASUREMENT.md#reflow`}>
					<code>LAYOUT_MEASUREMENT.md</code>
				</a>
				, sur GitHub.
			</p>
			<p>Le texte vertical, que 1.4.10 mesure à 256 pixels de haut, n’est pas vérifié.</p>

			<h3 id="resize-text">
				Le redimensionnement du texte (1.4.4) n’est vérifié pour le texte coupé qu’à 640 pixels CSS
				de large ou moins
			</h3>
			<p>
				<a href="/rules/resize-text-content-loss/">
					<code>resize-text-content-loss</code>
				</a>{" "}
				s’applique à une page mise en page dans un viewport de 640 pixels CSS de large ou moins,
				comme une fenêtre de 1280 pixels l’affiche à un zoom de 200 %. Elle renvoie{" "}
				<code>notApplicable</code> à tout viewport plus large.
			</p>
			<p>
				Analysez la page à cette largeur : un frame de 640 pixels de large dont l’hôte désigne le
				document comme la page avec <code>topLevelDocument</code>, ou une fenêtre de cette taille.
			</p>
			<p>
				Le moteur ne zoome pas la page et ne redimensionne pas le viewport lui-même. Le script d’une
				page ne peut faire ni l’un ni l’autre, et un <code>zoom</code> CSS sur la racine ne
				déclencherait pas les media queries comme le fait le zoom du navigateur.
			</p>
			<p>
				Elle pose une question sur le texte qu’une boîte à débordement masqué coupe ou raccourcit
				(points de suspension, limitation du nombre de lignes), et n’échoue jamais. Savoir si le
				texte complet est proposé autrement reste l’affaire d’une personne.
			</p>
			<p>
				Ne sont pas mesurés : le texte coupé seulement par le débordement propre du viewport, le
				texte qui ne grandit pas au zoom et les contrôles qui cessent de fonctionner à 200 %. Voir{" "}
				<a href={`${core}/docs/LAYOUT_MEASUREMENT.md#resize-text`}>
					<code>LAYOUT_MEASUREMENT.md</code>
				</a>
				, sur GitHub.
			</p>

			<h3>La taille des cibles est calculée à partir de la mise en page, pas par un test d’atteinte</h3>
			<p>
				<a href="/rules/target-size-minimum/">
					<code>target-size-minimum</code>
				</a>{" "}
				calcule la zone atteignable à partir de la mise en page. Ainsi :
			</p>
			<ul>
				<li>
					Les cibles sous la ligne de flottaison ou dans une boîte défilante sont mesurées en
					entier, comme si elles étaient défilées jusqu’à être visibles.
				</li>
				<li>
					Ce qui est peint au-dessus d’une cible (une superposition, une boîte fixe ou sticky) ne lui
					retire rien.
				</li>
				<li>
					Les transformations 3D, la plupart des formes de <code>clip-path</code> et le rognage
					arrondi d’un ancêtre sont mesurés par leur boîte englobante.
				</li>
				<li>
					Les liens séparés uniquement par des séparateurs (« Edit | Delete ») qui se gênent
					mutuellement font l’objet d’une question plutôt que d’être exemptés.
				</li>
			</ul>
			<p>
				Sous jsdom, la règle renvoie <code>notApplicable</code>. Détails :{" "}
				<a href={`${core}/docs/LAYOUT_MEASUREMENT.md#target-size`}>
					<code>LAYOUT_MEASUREMENT.md</code>
				</a>
				, sur GitHub.
			</p>

			<h3>
				Le fait qu’un contenu couvre un élément qui a le focus est déterminé pour les boîtes fixes et
				sticky
			</h3>
			<p>
				<a href="/rules/focus-not-obscured-minimum/">
					<code>focus-not-obscured-minimum</code>
				</a>{" "}
				(2.4.11) et{" "}
				<a href="/rules/focus-not-obscured-enhanced/">
					<code>focus-not-obscured-enhanced</code>
				</a>{" "}
				(2.4.12) nécessitent un navigateur. Sous jsdom, elles renvoient <code>notApplicable</code>{" "}
				(<code>data.reason: 'noLayout'</code>).
			</p>
			<p>
				Dans un navigateur, elles déterminent quels éléments de l’ordre de tabulation une boîte en{" "}
				<code>position: fixed</code> ou <code>sticky</code> peut masquer, compte tenu de la fenêtre
				qu’utilise l’analyse et du <code>scroll-padding</code> de la page. Elles le confirment par
				un test d’atteinte sur quelques-uns d’entre eux. Une telle boîte compte si elle dessine
				quelque chose :
			</p>
			<ul>
				<li>un arrière-plan ou une image ;</li>
				<li>
					une <code>box-shadow</code> intérieure qui la remplit ;
				</li>
				<li>
					un <code>::before</code> ou un <code>::after</code> doté d’un arrière-plan et positionné
					dessus.
				</li>
			</ul>
			<p>
				Une boîte fixe à l’intérieur d’un ancêtre qui est son bloc conteneur défile avec cet
				ancêtre, et n’en est pas une. Cet ancêtre peut être son bloc conteneur par une
				transformation, un filtre, <code>perspective</code>, un confinement, un type de conteneur ou{" "}
				<code>will-change</code>.
			</p>
			<p>Sont laissés de côté :</p>
			<ul>
				<li>
					un élément situé dans une boîte qui a son propre défilement, ou dans une boîte fixe ou
					sticky ;
				</li>
				<li>le défilement horizontal ;</li>
				<li>
					tout autre contenu posé sur un élément : une boîte en position absolue, une fenêtre
					contextuelle non modale qui n’est pas fixe ;
				</li>
				<li>
					une boîte en <code>pointer-events: none</code>, que le test d’atteinte du navigateur
					traverse ;
				</li>
				<li>
					ce qui apparaît plus tard (une bulle de discussion après un délai) ou à une autre taille
					de fenêtre.
				</li>
			</ul>
			<p>
				Qui a ouvert une boîte ne se voit pas non plus. Les critères admettent un contenu que la
				personne a ouvert et peut fermer sans déplacer le focus. Une boîte qu’un contrôle marque
				comme développée (<code>aria-expanded="true"</code> avec <code>aria-controls</code>) fait
				donc l’objet d’une question sans tendance, et toute autre avec un avertissement qui le
				précise.
			</p>

			<h3>
				<code>text-spacing-content-loss</code> est lente sur une très grande page qui contient
				beaucoup d’images cassées ou sans <code>src</code>
			</h3>
			<p>
				La règle ajoute l’espacement de WCAG 1.4.12 sous forme de feuille de style et mesure de
				nouveau le texte. Le recalcul des styles qui suit est celui de Chromium. Pour une image qui
				affiche son texte alternatif à la place d’une image (une image dont le <code>src</code>{" "}
				manque ou ne se charge pas), son temps croît avec le carré du nombre de ces images.
			</p>
			<p>
				Mesuré : environ 1,3 s pour 4 000 d’entre elles, 5,4 s pour 8 000. Une page qui en a
				quelques centaines n’est pas concernée.
			</p>
			<p>
				Écartez la règle d’une telle analyse (
				<code>{"runOnly.excludeRuleIds: ['text-spacing-content-loss']"}</code>, ou{" "}
				<code>engineOptions.rules.exclude</code>), ou la zone qui contient les images (
				<code>excludeSelectors</code>).
			</p>

			<h2>Contraste</h2>
			<p>
				Comment les règles de contraste mesurent, dans un navigateur et sous jsdom, et où elles
				posent une question à la place.{" "}
				<a href={`${core}/docs/LAYOUT_MEASUREMENT.md#contrast`}>
					<code>LAYOUT_MEASUREMENT.md</code>
				</a>
				, sur GitHub, décrit la mesure étape par étape.
			</p>

			<h3>Dans un navigateur, le contraste est mesuré par rapport à ce qui est peint sous le texte</h3>
			<p>
				Il est mesuré tel que la page se présente à ce moment-là. Un texte sur une image, sur un dégradé dont seules certaines couleurs lui donnent un contraste suffisant, ou sur un rendu qui n’en couvre qu’une partie fait l’objet d’une question (
				<a href="/rules/contrast-computable/">
					<code>contrast-computable</code>
				</a>
				, <code>reasonCode</code> <code>BACKGROUND_OVERLAP</code>) au lieu d’être mesuré.
			</p>
			<p>
				Un texte qu’une boîte en <code>overflow: hidden</code> garde entièrement hors de vue, comme
				une diapositive de carrousel hors de son rail, est écarté tant qu’il n’est pas visible.
				Analysez la page dans cet état pour le vérifier.
			</p>
			<p>
				Les boîtes fixes et sticky au-dessus du texte sont ignorées. Sous jsdom, le texte est mesuré
				par rapport à ses seuls ancêtres.
			</p>
			<p>
				Analysée en couleurs forcées (contraste élevé de Windows, ou{" "}
				<code>forced-colors: active</code> émulé), la page est maintenue dans ses propres couleurs
				pendant la mesure. Les résultats sont ceux obtenus sans couleurs forcées.
			</p>
			<p>
				L’exception est une page dont le CSS réagit aux couleurs forcées : une media query{" "}
				<code>forced-colors</code>, ou une couleur système comme <code>GrayText</code>. L’analyse le
				signale dans <code>engine.environment.forcedColorsCss</code>.
			</p>
			<p>
				Parfois, la page ne peut pas être maintenue dans ses propres couleurs : une Content Security
				Policy bloque le <code>&lt;style&gt;</code> du moteur dans un navigateur qui ne sait pas
				adopter une feuille de style. Les couleurs mesurées sont alors en partie celles du
				navigateur, et chaque occurrence de contraste le signale (<code>details.forcedColors</code>).
			</p>

			<h3>Le texte d’une page sans arrière-plan est mesuré sur le canevas, là où il est connu</h3>
			<p>
				Le navigateur peint son canevas derrière une page qui ne peint aucun arrière-plan opaque. Il
				utilise la couleur <code>Canvas</code> du schéma de couleurs dans lequel la page est
				dessinée, que décide le <code>color-scheme</code> de la page.
			</p>
			<p>
				C’est le blanc pour une page qui n’en déclare aucun, quelle que soit la préférence de
				l’utilisateur, et le canevas sombre pour une page dessinée en sombre. Les règles de contraste
				y mesurent le texte dans les deux modes.
			</p>
			<p>
				Non mesurés, et objets d’une question de <code>contrast-computable</code> (
				<code>BACKGROUND_NOT_OPAQUE_AT_ROOT</code>) :
			</p>
			<ul>
				<li>le texte dans un frame, dont le canevas peut laisser voir la page qui l’entoure ;</li>
				<li>le texte en couleurs forcées, où le canevas est la palette de l’utilisateur.</li>
			</ul>

			<h3>
				Sur une page qui prend en charge le clair et le sombre, l’autre schéma n’est mesuré que là
				où les couleurs ne peuvent pas changer
			</h3>
			<p>
				Une analyse voit le schéma que préfère le navigateur (jsdom : clair). Le texte sur le canevas
				est aussi mesuré dans l’autre schéma, sauf :
			</p>
			<ul>
				<li>
					là où une règle <code>prefers-color-scheme</code>, une valeur <code>light-dark()</code> ou
					une couleur système que définit la page atteint la couleur du texte ou un arrière-plan
					derrière lui ;
				</li>
				<li>là où une feuille de style est illisible ;</li>
				<li>
					le texte dessiné par un contour, une ombre, <code>::first-line</code> ou un
					pseudo-élément ;
				</li>
				<li>le texte mesuré sur une autre peinture.</li>
			</ul>
			<p>
				<code>data.details.colorSchemesChecked</code> liste les schémas mesurés. Analysez à nouveau
				avec le navigateur dans l’autre schéma pour le vérifier.
			</p>

			<h3>Le texte généré n’est mesuré que dans un navigateur, et seulement là où il peut être lu</h3>
			<p>
				Le texte qu’écrit le <code>content</code> d’un <code>::before</code> ou d’un{" "}
				<code>::after</code>, et le <code>::marker</code> d’un élément de liste, sont mesurés dans la
				couleur et la police du pseudo-élément. Les marqueurs ne sont recherchés que sur{" "}
				<code>&lt;li&gt;</code>.
			</p>
			<p>
				Font l’objet d’une question à la place (<code>contrast-computable</code>) : un contenu
				illisible, comme un compteur dans un <code>@counter-style</code> propre à la page ; et un{" "}
				<code>::before</code> ou un <code>::after</code> positionné hors du flux sans arrière-plan
				propre.
			</p>
			<p>
				Sous jsdom, qui ne calcule aucun style de pseudo-élément, le texte généré est écarté.
			</p>

			<h3>
				Le texte et le placeholder d’un champ de formulaire sont mesurés tels que le champ les
				dessine, avec des lacunes
			</h3>
			<ul>
				<li>
					Le texte que le navigateur dessine dans un champ de date ou d’heure vide, ainsi que le
					bouton et le nom de fichier d’un champ de fichier, ne sont pas mesurés.
				</li>
				<li>
					Un <code>&lt;select&gt;</code> déroulant est mesuré tel que le contrôle fermé le dessine :
					son option affichée, dans les couleurs du select.
				</li>
				<li>
					Une autre option avec ses propres couleurs n’apparaît que dans la liste que la plateforme
					dessine à l’ouverture. Elle donne <code>cantTell</code> (<code>SELECT_OPTION_COLOR</code>).
				</li>
				<li>
					Un placeholder sous son rapport échoue (<code>PLACEHOLDER_BELOW_THRESHOLD</code>) quand la
					page a choisi ses couleurs. Il respecte le rapport quand elles sont toutes celles du
					navigateur (technique G148), et donne <code>cantTell</code> quand on ne peut pas le savoir.
				</li>
				<li>Sous jsdom, les placeholders ne sont pas mesurés du tout.</li>
			</ul>
			<p>
				Détails :{" "}
				<a href={`${core}/docs/LAYOUT_MEASUREMENT.md#form-fields`}>
					<code>LAYOUT_MEASUREMENT.md</code>
				</a>
				, sur GitHub.
			</p>

			<h3>Le contraste est calculé en sRGB</h3>
			<p>
				Les couleurs exprimées en <code>oklch()</code>, <code>oklab()</code>, <code>lab()</code>,{" "}
				<code>lch()</code> ou <code>color()</code> sont converties en sRGB, comme un écran standard
				les affiche. Cela comprend la forme calculée de <code>color-mix()</code> et des couleurs
				relatives.
			</p>
			<p>
				Une couleur hors de sRGB, comme un rouge <code>display-p3</code> saturé, est ramenée à sa
				limite, ce que Chromium dessine sur un écran sRGB. Un écran à large gamut peut afficher cette
				couleur plus saturée que ne le suppose le rapport.
			</p>
			<p>
				Une couleur d’arrière-plan que le moteur ne sait pas convertir, un <code>color()</code> dans
				un espace qu’il ne connaît pas, n’est pas traitée comme transparente.{" "}
				<code>contrast-computable</code> pose la question pour ce texte avec le{" "}
				<code>reasonCode</code> <code>BACKGROUND_UNPARSABLE</code>, et les autres règles de
				contraste l’écartent.
			</p>

			<h2>Les scripts de la page elle-même</h2>
			<p>
				Le moteur s’exécute dans la page, à côté de ses scripts. Ce que ces scripts modifient, et ce
				qu’ils ajoutent sans laisser de trace dans le balisage, limite ce qu’une analyse peut lire.
			</p>

			<h3>Le moteur s’exécute sur les objets natifs JavaScript de la page elle-même</h3>
			<p>
				Une page dont les scripts cassent un objet natif sur lequel le moteur s’appuie arrête
				l’analyse, avec une erreur de code <code>PAGE_BUILTINS_BROKEN</code> qui nomme chacun d’eux.
				Cela vaut mieux qu’un résultat qui paraît correct et qui est faux. Ces objets natifs
				comprennent :
			</p>
			<ul>
				<li>
					<code>Array.prototype.filter</code>, <code>Array.prototype.shift</code>,{" "}
					<code>Array.isArray</code>, <code>Map</code>, <code>WeakMap.prototype.has</code> ;
				</li>
				<li>
					<code>JSON.stringify</code>, <code>String.prototype.split</code>,{" "}
					<code>String.prototype.indexOf</code>, <code>RegExp.prototype.test</code> ;
				</li>
				<li>
					<code>Math.round</code>, <code>Math.max</code> avec plus de deux valeurs,{" "}
					<code>parseFloat</code>, <code>parseInt</code> ;
				</li>
				<li>
					<code>URL</code>, <code>NodeFilter</code> et d’autres.
				</li>
			</ul>
			<p>L’analyse s’arrête de la même façon sur :</p>
			<ul>
				<li>
					un accesseur (getter) qu’un script a placé sur <code>Object.prototype</code> et qui lève
					une erreur ou donne une valeur (<code>Object.prototype.type</code>) ;
				</li>
				<li>
					un objet natif cassé au point que la vérification elle-même lève une erreur. Sa liste{" "}
					<code>broken</code> est alors vide.
				</li>
			</ul>
			<p>
				Un objet cassé avant l’injection du bundle (<code>Object.keys</code>) empêche le chargement
				du bundle.
			</p>
			<p>Certaines modifications ne l’arrêtent pas :</p>
			<ul>
				<li>
					Une page qui ajoute <code>then</code> à <code>Object.prototype</code> est analysée comme
					n’importe quelle autre.
				</li>
				<li>
					Une page qui remplace <code>Array.from</code>, comme le font Prototype et MooTools, est
					analysée elle aussi (core 1.16.0 ou ultérieur) : le code propre à core ne l’utilise pas.
					Une règle de pack ou personnalisée qui l’utilise arrête l’analyse à cet endroit, avec{" "}
					<code>PAGE_BUILTINS_BROKEN</code> qui nomme <code>Array.from</code>, sauf si la sélection
					écarte la règle.
				</li>
			</ul>
			<p>
				Les méthodes du DOM qu’une page remplace (<code>getComputedStyle</code>,{" "}
				<code>querySelectorAll</code>, <code>getBoundingClientRect</code>) ne sont pas vérifiées :
				les règles lisent ce qu’elles renvoient.
			</p>

			<h3>Les gestionnaires d’événements ajoutés par script ne peuvent pas être listés</h3>
			<p>
				Un gestionnaire ajouté avec <code>addEventListener</code>, ou défini comme propriété (
				<code>el.onclick = fn</code>), ne laisse rien dans le balisage, et aucun script ne peut le
				relire. Les règles de clavier (
				<a href="/rules/click-handler-keyboard-operable/">
					<code>click-handler-keyboard-operable</code>
				</a>
				,{" "}
				<a href="/rules/mouse-only-event-handlers/">
					<code>mouse-only-event-handlers</code>
				</a>
				) ne jugent donc que les attributs de gestionnaire en ligne. Ce que cela signifie :
			</p>
			<ul>
				<li>
					Un <code>role="button"</code> focalisable dont le gestionnaire de clic est ajouté par
					script n’est pas signalé. Un élément qui ne peut pas recevoir le focus fait tout de même
					l’objet d’une question de{" "}
					<a href="/rules/widget-keyboard-focusable/">
						<code>widget-keyboard-focusable</code>
					</a>
					.
				</li>
				<li>
					Un gestionnaire de clavier ajouté par script ne peut pas justifier un{" "}
					<code>onclick</code> en ligne.
				</li>
				<li>
					<code>password-paste-enabled</code> ne peut pas savoir si un gestionnaire de collage
					ajouté par script remet le texte qu’un <code>onpaste</code> en ligne annule.
				</li>
			</ul>
			<p>
				Installez le hook facultatif des gestionnaires (<code>listenerHookScript()</code>) avant
				l’exécution des scripts de la page. Les règles jugent alors aussi les gestionnaires qu’il
				enregistre. Là où il n’a vu aucun gestionnaire de clavier, elles font échouer un contrôle
				qu’Entrée et Espace ne peuvent pas actionner.
			</p>
			<p>
				Un gestionnaire de clic qu’un framework ajoute à son élément racine sert des éléments que
				rien ne désigne. Même avec le hook, ceux-là sont jugés sur leur balisage.
			</p>
			<p>
				<a href={`${core}/docs/INTEGRATION.md#seeing-listeners-added-from-script-the-listener-hook`}>
					<code>INTEGRATION.md</code>
				</a>
				, sur GitHub, montre où installer le hook.
			</p>

			<h3>La façon dont une région live a été remplie ne se voit pas après coup</h3>
			<p>
				Un message d’état est annoncé quand une région live change alors que les technologies
				d’assistance peuvent l’atteindre (4.1.3). Une analyse voit la page à un instant donné.
			</p>
			<p>
				Sans aide,{" "}
				<a href="/rules/live-region-announcements/">
					<code>live-region-announcements</code>
				</a>{" "}
				ne juge que ce qui est là. Elle trouve une région live :
			</p>
			<ul>
				<li>
					masquée aux technologies d’assistance par <code>aria-hidden</code> ou{" "}
					<code>inert</code> ;
				</li>
				<li>
					derrière un <code>&lt;dialog&gt;</code> modal ouvert ;
				</li>
				<li>
					laissée en <code>aria-busy</code>.
				</li>
			</ul>
			<p>
				Avec le hook facultatif des régions live (<code>liveRegionHookScript()</code>), la règle
				pose aussi la question pour une région que la page a ajoutée avec son texte déjà dedans, ou
				affichée et remplie d’un coup. <code>getAnnouncements()</code> liste ce que la page a rendu
				disponible à l’annonce.
			</p>
			<p>
				Aucun des deux ne dit ce qu’un lecteur d’écran a prononcé : cela dépend du lecteur d’écran.
				Le hook ne voit pas à l’intérieur des shadow roots. Détails :{" "}
				<a href={`${core}/docs/INTEGRATION.md#seeing-what-live-regions-are-given-the-live-region-hook`}>
					<code>INTEGRATION.md</code>
				</a>
				, sur GitHub.
			</p>

			<h2>Shadow DOM et éléments personnalisés</h2>
			<p>
				Ce qu’un composant cache aux scripts de la page, le moteur ne peut pas le lire non plus. Là
				où cela déciderait d’un verdict, il pose une question.
			</p>

			<h3>Le contenu d’une shadow root fermée ne peut pas être lu</h3>
			<p>
				Aucun script n’accède à l’intérieur d’un <code>{"attachShadow({ mode: 'closed' })"}</code>{" "}
				ou d’un <code>shadowrootmode="closed"</code> déclaratif. Le moteur ne peut donc pas voir ce
				qu’un navigateur en tire comme nom.
			</p>
			<p>
				<code>button-name-present</code> et <code>link-name-present</code>, ainsi que les règles de
				nom des éléments de menu, options, onglets, éléments d’arbre, éléments summary et
				infobulles, posent la question pour un élément dont le nom pourrait provenir d’un élément
				personnalisé qui s’affiche sans montrer de contenu lisible. Elles ne le font pas échouer.
			</p>
			<p>
				Une racine fermée sur un élément intégré (un <code>&lt;span&gt;</code>) ressemble à une
				racine vide, comme une icône dessinée en CSS. Un bouton qui en contient une échoue donc
				toujours.
			</p>
			<p>
				Rien de ce qui se trouve dans une racine fermée n’est vérifié : aucune règle n’en trouve les
				éléments, le texte ni les champs de formulaire.
			</p>
			<p>
				Ce que la page y insère par un slot est vérifié, mais la structure propre de la racine fermée
				autour n’est pas vue. Des boutons radio insérés dans un <code>&lt;fieldset&gt;</code> doté
				d’un <code>&lt;legend&gt;</code> à l’intérieur d’une racine fermée font toujours l’objet d’une
				question de{" "}
				<a href="/rules/form-group-name-present/">
					<code>form-group-name-present</code>
				</a>{" "}
				(<code>RADIO_GROUP_NO_NAME</code>). L’arbre d’accessibilité de Chromium nomme pourtant leur
				groupe.
			</p>
			<p>
				Vérifiez à la main ce qu’expose un tel composant, par exemple avec un lecteur d’écran. Ou
				ouvrez les racines pour l’analyse : voir{" "}
				<a href="#opening-closed-shadow-roots">
					Ouvrir les shadow roots fermées pour une analyse
				</a>
				.
			</p>

			<h3 id="opening-closed-shadow-roots">Ouvrir les shadow roots fermées pour une analyse</h3>
			<p>
				core n’offre aucun hook pour les racines fermées, mais un hôte qui pilote le navigateur peut
				les ouvrir pour une analyse. Exécutez avant les scripts de la page un script qui enveloppe{" "}
				<code>Element.prototype.attachShadow</code> pour créer chaque racine ouverte (
				<code>{"{ ...init, mode: 'open' }"}</code>).
			</p>
			<p>
				<code>addInitScript</code> de Playwright ou{" "}
				<code>Page.addScriptToEvaluateOnNewDocument</code> de CDP peuvent en exécuter un. Le moteur
				lit alors ces racines comme des racines ouvertes. Vérifié dans Chromium : avec le hook, les
				boutons radio ci-dessus passent <code>form-group-name-present</code>.
			</p>
			<p>Deux limites :</p>
			<ul>
				<li>
					Une racine déclarative <code>shadowrootmode="closed"</code> est créée par l’analyseur
					HTML, pas par <code>attachShadow</code> : elle reste donc fermée.
				</li>
				<li>
					Le hook modifie la page. Ses propres scripts peuvent alors aussi atteindre les racines (
					<code>host.shadowRoot</code> n’est plus <code>null</code>) : utilisez-le pour une
					analyse, pas pour la page que les gens utilisent.
				</li>
			</ul>

			<h3>
				Un nom ou un état qu’un élément personnalisé définit par <code>ElementInternals</code> ne
				peut pas être lu
			</h3>
			<p>
				<code>{"this.attachInternals().ariaLabel = 'Save'"}</code> nomme l’élément dans tous les
				navigateurs, mais aucun script ne peut le relire.
			</p>
			<p>
				Quand un composant conserve ses internals dans une propriété (<code>_internals</code>,{" "}
				<code>internals</code>, <code>internals_</code>, <code>__internals</code>), le moteur les lit
				par elle. Il fait réussir ou échouer l’élément selon ce qu’ils indiquent.
			</p>
			<p>
				Pour tout autre élément personnalisé défini sans nom (ou sans état requis), les règles de nom
				et{" "}
				<a href="/rules/aria-required-attr/">
					<code>aria-required-attr</code>
				</a>{" "}
				posent la question (<code>name_internals</code>, <code>state_internals</code>) au lieu de le
				faire échouer.
			</p>
			<p>
				Vérifiez ces éléments dans l’arbre d’accessibilité du navigateur, ou installez le hook
				optionnel des internals avant l’exécution des scripts de la page :
			</p>
			<ul>
				<li>
					<code>installInternalsHook()</code> dans chaque binding (voir{" "}
					<a href="/getting-started/">Premiers pas</a>) et dans test-matchers ;
				</li>
				<li>
					<code>internalsHookScript()</code> de core pour une page à vous.
				</li>
			</ul>
			<p>
				<a href={`${core}/docs/INTEGRATION.md#reading-private-elementinternals-the-internals-hook`}>
					<code>INTEGRATION.md</code>
				</a>
				, sur GitHub, montre où l’installer. Le hook enregistre les internals de chaque élément pour
				l’analyse : il signale donc aussi un élément qui n’en a jamais attaché.
			</p>
			<p>
				Un rôle défini uniquement par les internals (<code>internals.role</code>) est lu là où se
				trouvent les internals, par une propriété ou par le hook, comme rôle par défaut de l’élément.
				Conservé dans un champ privé sans le hook, il n’est pas vu. L’élément ne fait alors pas
				l’objet d’une question, puisque presque tous les composants pourraient en avoir un.
			</p>
			<p>
				Les éléments intégrés, et les éléments personnalisés non définis, sont jugés comme
				d’habitude.
			</p>

			<h3>Un élément personnalisé qui redéfinit des membres du DOM est lu tel qu’il répond</h3>
			<p>
				Le moteur lit les propriétés et méthodes d’un élément comme le feraient les scripts de la
				page. Ce n’est que sur un formulaire ou sur le document qu’il passe outre les contrôles
				nommés qui les masquent.
			</p>
			<p>
				Une classe d’élément personnalisé qui définit son propre <code>tagName</code>,{" "}
				<code>parentNode</code>, <code>getAttribute</code>, <code>textContent</code> ou un autre
				membre, sur la classe ou sur l’instance, est donc lue à travers ce membre.
			</p>
			<p>
				Quand l’un d’eux renvoie autre chose que ce que renverrait le DOM, les règles jugent ce qu’il
				renvoie. Quand l’un d’eux lève une erreur, une règle qui le lit signale l’erreur (
				<code>error</code> dans son résultat, résultat <code>cantTell</code>) plutôt qu’un verdict.
				Les autres règles continuent.
			</p>

			<h3>Un nom n’est pas calculé à partir d’un contenu imbriqué sur plus de 256 niveaux</h3>
			<p>
				Le parcours s’arrête là. Chrome ne donne aucun nom à partir d’un contenu situé 100 niveaux
				plus bas.
			</p>
			<p>
				Un élément dont le seul nom se trouve plus profond fait l’objet d’une question (
				<code>name_contentTooDeep</code>) de{" "}
				<a href="/rules/button-name-present/">
					<code>button-name-present</code>
				</a>
				,{" "}
				<a href="/rules/link-name-present/">
					<code>link-name-present</code>
				</a>
				, des règles de nom des éléments de menu, options, éléments summary, onglets, infobulles et
				éléments d’arbre, et de{" "}
				<a href="/rules/empty-heading/">
					<code>empty-heading</code>
				</a>
				. Les autres règles qui calculent un nom à partir du contenu lisent un tel contenu comme
				vide.
			</p>

			<h2>Non tentées : des jugements qu’on ne peut pas automatiser sans risque</h2>
			<p>
				Il n’existe pour ces cas aucune heuristique aussi sûre au niveau d’exigence de ce moteur :{" "}
				<code>fail</code> doit rester réservé aux violations déterministes, point final. Les
				implémenter malgré tout reviendrait soit à ne détecter presque rien (trop restrictif pour
				être utile), soit à risquer de vrais faux positifs (trop large pour être fiable).
			</p>
			<dl>
				<dt>« Ce texte de titre ou d’étiquette a-t-il du sens ? »</dt>
				<dd>
					Les titres et les étiquettes réels sont extrêmement variés et légitimement courts (« FAQ »,
					« Nom », « Présentation » conviennent tous). Rien dans le balisage ne permet de décider si
					un titre décrit la section qu’il introduit ou si une étiquette décrit le champ à côté
					d’elle.
				</dd>
				<dd>
					Ce qui <em>est</em> décidable, c’est que certaines chaînes ne peuvent rien décrire.{" "}
					<code>heading-quality</code> et <code>form-control-label-quality</code> signalent les
					textes d’exemple oubliés, les emplacements de gabarit numérotés, les noms de fichiers et
					les URL à partir de listes de correspondances exactes. C’est le même compromis précision
					plutôt que rappel que fait <code>link-name-quality</code>.
				</dd>
				<dd>
					Ce sont toutes deux des règles <code>manual</code> plafonnées à <code>cantTell</code>.
					Elles proposent un candidat à la revue ; elles n’affirment jamais que le texte est
					incorrect.
				</dd>

				<dt>« Ce message d’erreur décrit-il le problème ? »</dt>
				<dd>
					Ce qui déclenche une erreur de validation, et son contenu, dépendent presque toujours du
					JavaScript ou d’une bibliothèque de validation. Ils sont invisibles pour une analyse
					statique dès le départ : ce n’est donc pas seulement un problème de conception
					d’heuristique.
				</dd>

				<dt>Sous-vérifications fines sur les médias temporels</dt>
				<dd>
					WCAG 1.2.x compte 13 règles ACT sans règle correspondante ici. Voir la section des
					lacunes de{" "}
					<a href={`${core}/docs/ACT_RULE_MAPPING.md#gaps-no-corresponding-rule`}>
						<code>ACT_RULE_MAPPING.md</code>
					</a>
					, sur GitHub.
				</dd>
				<dd>
					Le contenu audio et vidéo lui-même est fondamentalement invérifiable à partir du balisage
					statique. Les deux cas les plus larges et les plus sûrs sont couverts (
					<code>media-alternative-transcript-evidence</code>, <code>video-caption</code>). Les plus
					spécifiques ne le sont pas, par choix.
				</dd>

				<dt>Analyse du contenu des textes sous forme d’image (WCAG 1.4.5/1.4.9)</dt>
				<dd>
					Savoir si une image contient du texte tient à ses pixels, ce qui demanderait une
					compréhension d’image équivalente à de l’OCR.
				</dd>
				<dd>
					<a href="/rules/image-of-text/">
						<code>image-of-text</code>
					</a>{" "}
					ne pose la question que là où le balisage montre un indice : un{" "}
					<code>&lt;input type="image"&gt;</code>, et un <code>&lt;img&gt;</code> affichant une
					data URL SVG dont le balisage contient <code>&lt;text&gt;</code>.
				</dd>
				<dd>
					La photo d’une phrase, une bannière au texte incrusté ou une image d’arrière-plan CSS
					contenant du texte ne donnent aucun indice, et ne font l’objet d’aucune question. Le
					1.4.9, qui n’admet aucune exception, n’a pas de règle.
				</dd>

				<dt>Activation par le mouvement (WCAG 2.5.4)</dt>
				<dd>
					Cas de niche, peu fréquent en pratique. Non prioritaire, mais pas structurellement
					impossible.
				</dd>

				<dt>
					Les deux cas limites ACT de <code>img-alt-decorative</code>
				</dt>
				<dd>
					L’applicabilité d’ACT les exclut tous deux : un <code>&lt;img&gt;</code> dont la requête
					réseau n’est pas dans l’état « <span lang="en">completely available</span> » (encore en
					chargement, ou cassée), et un <code>&lt;canvas&gt;</code> entièrement transparent (rien
					n’y est réellement dessiné).
				</dd>
				<dd>
					Aucun des deux n’est décidable par une analyse statique du DOM : pas de décodage d’image,
					pas de lecture des pixels du canvas. Ils restent donc dans le périmètre plutôt que d’être
					exclus. Un faux positif rare, qu’un humain écarte d’un coup d’œil, est plus sûr que de
					sous-signaler en silence un vrai élément exclu ou non décoratif.
				</dd>
			</dl>

			<h2>Ce que cela signifie en pratique</h2>
			<p>
				L’essentiel de ce qui précède n’est pas propre à surea11y. Tout outil qui juge un seul état
				du DOM partage les limites décrites dans{" "}
				<a href="#outside-what-one-scan-can-see">Hors de ce qu’une analyse peut voir</a>. La plupart
				des outils automatisés laissent aussi les jugements à une personne. Les outils diffèrent par
				leur façon de s’exécuter, ce qu’ils vérifient et la façon dont ils rapportent ce qu’ils ne
				peuvent pas trancher.
			</p>
			<p>
				Si nous le disons explicitement ici, c’est pour une raison :{" "}
				<strong>
					un <code>pass</code> de ce moteur (ou de tout outil automatisé) ne remplace jamais la
					revue manuelle que les WCAG exigent elles-mêmes pour les critères ci-dessus.
				</strong>
			</p>
			<p>
				Voir <a href="/conformance/wcag-mapping/">Correspondance de conformité WCAG</a> pour savoir
				exactement ce que le <code>pass</code> d’une règle affirme, et ce qu’il n’affirme pas. Cette
				page explique aussi pourquoi un critère WCAG dont toutes les règles renvoient{" "}
				<code>pass</code> reste <code>cantTell</code>.
			</p>
		</>
	);
}
