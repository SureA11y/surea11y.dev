import React from "react";
import engine from "../data/engine.generated.json";
import { CodeBlock } from "./design-system/core/CodeBlock.jsx";
import { Callout } from "./design-system/feedback/Callout.jsx";
import {
	AtAGlance,
	CaseList,
	FacetBar,
	FacetExample,
	FindingExample,
	NextSteps,
	Statement,
	UnseenCriteria,
	WayCards,
	rule,
} from "./ArticleParts.jsx";

const { procedures } = engine;
const facetTotal = procedures.facets.full + procedures.facets.partial + procedures.facets.manual;
const example = procedures.example;
const exampleTotal = example.facets.full + example.facets.partial + example.facets.manual;

const caseLabels = { whyLabel: "Pourquoi une analyse le laisse passer", engineLabel: "Comment un outil peut aider" };

const inSurea11y = (...ids) => (
	<span className="article-ref">
		Dans surea11y :{" "}
		{ids.map((id, i) => (
			<React.Fragment key={id}>
				{i ? ", " : ""}
				{rule(id)}
			</React.Fragment>
		))}
	</span>
);

const presentRows = [
	{
		id: "link-text",
		case: <>Un lien indique « <span lang="en">Read more</span> » (« En savoir plus »)</>,
		why: "Le lien a un nom. Savoir si ce nom dit où il mène est une affaire de jugement.",
		engine: (
			<>
				Un outil peut reconnaître des formules génériques, en plusieurs langues, et poser la question
				au lieu de les laisser passer.
				{inSurea11y("link-name-quality")}
			</>
		),
	},
	{
		id: "alt-text",
		case: <>Le texte alternatif d’une image est « image », ou un nom de fichier</>,
		why: "Un attribut alt est présent. Seule une personne qui voit l’image sait s’il la décrit.",
		engine: (
			<>
				Un outil peut signaler un nom de fichier ou un mot de remplissage comme échec probable, et
				poser la question pour le reste.
				{inSurea11y("img-alt-quality")}
			</>
		),
	},
	{
		id: "label-source",
		case: "Le seul libellé d’un champ est son placeholder",
		why: "Le champ a un nom. Mais le placeholder disparaît dès que l’on commence à saisir.",
		engine: (
			<>
				Un outil peut poser la question chaque fois que le nom d’un champ vient seulement d’un
				placeholder, d’un title ou d’un texte masqué.
				{inSurea11y("form-control-programmatic-label-quality")}
			</>
		),
	},
	{
		id: "errors",
		case: (
			<>
				Un formulaire affiche « <span lang="en">Invalid input</span> » (« Saisie invalide »), loin du champ
			</>
		),
		why: "Un message d’erreur existe. Savoir s’il aide, et s’il est annoncé, revient à une personne.",
		engine: (
			<>
				Un outil peut vérifier que le message est lié au champ, et demander s’il sera annoncé.
				{inSurea11y("invalid-field-error-message", "live-region-announcements")}
			</>
		),
	},
	{
		id: "contrast",
		case: "Du texte sur une photo ou un dégradé",
		why: "Un outil qui lit le CSS voit une couleur, pas ce qui est peint sous le texte.",
		engine: (
			<>
				Dans un vrai navigateur, un outil peut mesurer ce qui est peint. Là où il ne le peut pas, il
				devrait le dire et en nommer la cause, pas deviner un rapport.
				{inSurea11y("contrast-computable")}
			</>
		),
	},
];

const stateRows = [
	{
		id: "stateful-label",
		case: (
			<>
				Un bouton bascule indique toujours « <span lang="en">Switch to dark mode</span> » (« Passer en
				mode sombre »), même en mode sombre
			</>
		),
		why: "Chaque état a un nom valide. L’erreur est dans le changement, et une analyse lit un seul état.",
		engine: "Aucun outil ne le décide. Analysez chaque état, puis vérifiez à la main que le nom suit.",
	},
	{
		id: "keyboard",
		case: "Une boîte de dialogue ne prend pas le focus, ou ne le rend pas",
		why: "L’analyse d’une page chargée n’ouvre pas la boîte de dialogue et n’appuie sur aucune touche.",
		engine: (
			<>
				Un outil peut vérifier que les widgets sont atteignables avec Tab et que les gestionnaires de
				clic ont un équivalent clavier. L’effet d’une touche demande toujours une personne.
				{inSurea11y("widget-keyboard-focusable", "click-handler-keyboard-operable")}
			</>
		),
	},
	{
		id: "focus-style",
		case: "Un style de focus qui disparaît",
		why: "Un style de focus n’est dessiné que lorsqu’une touche y place le focus.",
		engine: (
			<>
				Un outil peut poser la question quand une feuille de style supprime le contour sans rien pour
				le remplacer.
				{inSurea11y("css-focus-indicator-suppressed")}
			</>
		),
	},
];

const unseenGroups = [
	{
		key: "watch",
		title: "Quelqu’un doit regarder ou écouter",
		why: "La vidéo, l’audio et les flashs se déroulent dans le temps, pas dans le code de la page.",
		ids: ["1.2.3", "1.2.4", "1.2.5", "2.3.1"],
	},
	{
		key: "interact",
		title: "Cela n’arrive que quand quelqu’un agit",
		why: "Une touche, un geste, un survol ou une valeur modifiée. Une analyse n’en produit jamais.",
		ids: ["1.4.13", "2.1.2", "2.1.4", "2.5.1", "2.5.2", "2.5.4", "2.5.7", "3.2.1", "3.2.2"],
	},
	{
		key: "pages",
		title: "Cela compare des pages",
		why: "La cohérence d’un site. Une analyse lit une page à la fois.",
		ids: ["2.4.5", "3.2.3", "3.2.4", "3.2.6"],
	},
	{
		key: "understand",
		title: "Cela demande de comprendre",
		why: "Savoir si l’ordre, les instructions ou la tâche ont du sens pour qui lit.",
		ids: ["1.3.2", "1.3.3", "3.3.3", "3.3.4", "3.3.7"],
	},
];

const facetNotes = {
	"img-alt-attr-present": (
		<>
			Décidée entièrement : {rule("img-alt-present")} fait échouer une image qui n’en a pas.
		</>
	),
	"text-alternative-quality": "Décidée en partie : des règles posent la question sur un texte suspect, une personne juge le reste.",
	"decorative-null": "Décidée par aucune règle : seule une personne peut dire qu’une image est purement décorative.",
};

export function AutomationLimitsContent() {
	return (
		<>
			<p>
				Les tests d’accessibilité automatisés valent la peine, et ils ne sont pas un audit. Le vrai
				problème n’est pas que les outils manquent des choses. C’est qu’une analyse au vert ne dit pas{" "}
				<em>ce</em> qu’elle a manqué.
			</p>
			<p>
				Cette page explique ce qu’une analyse peut décider ou non, et comment organiser le reste. Elle
				vaut pour n’importe quel outil. Ses exemples viennent de surea11y, le moteur open source que
				documente ce site.
			</p>

			<AtAGlance
				id="at-a-glance"
				title="En bref"
				columns={[
					{
						key: "can",
						title: "Une analyse peut",
						items: [
							"repérer ce qui manque : texte alternatif, libellé, titre de page ;",
							"vérifier ce qui suit des règles exactes, comme l’unicité des id ;",
							"mesurer le contraste, la taille des cibles et l’espacement du texte ;",
							"s’exécuter à chaque modification et détecter les régressions ;",
							"signaler ce qui demande une personne.",
						],
					},
					{
						key: "cannot",
						title: "Une analyse ne peut pas",
						items: [
							"dire si un texte dit ce qu’il faut ;",
							"appuyer sur des touches, survoler ou ouvrir une boîte de dialogue ;",
							"regarder une vidéo ou écouter du son ;",
							"comparer une page avec une autre ;",
							"vous dire qu’une page est conforme aux WCAG.",
						],
					},
				]}
			/>

			<h2 id="three-ways">Trois façons dont une analyse au vert induit en erreur</h2>
			<p>
				Une analyse applique des règles au code de la page et, dans un vrai navigateur, à sa mise en
				page. Ces règles vérifient les critères de succès des WCAG : les exigences testables des Règles
				pour l’accessibilité des contenus Web. Elles sont rapides et exactes, d’où leur place en CI.
				Elles restent pourtant insuffisantes de trois façons.
			</p>
			<WayCards
				items={[
					{
						href: "#present-not-right",
						title: "Présent, mais pas juste",
						text: "Elle confirme qu’un texte alternatif existe, pas qu’il décrit l’image.",
					},
					{
						href: "#one-state",
						title: "Un seul état, aucun comportement",
						text: "Elle lit la page telle qu’elle est. Elle n’ouvre jamais la boîte de dialogue et n’appuie sur aucune touche.",
					},
					{
						href: "#no-rule",
						title: "Pas examiné du tout",
						text: "Certains critères n’ont aucune règle, et une analyse au vert n’en dit rien.",
					},
				]}
			/>
			<Statement>La troisième coûte le plus cher, parce qu’elle est silencieuse.</Statement>

			<h2 id="present-not-right">Présent, mais pas juste</h2>
			<p>
				La plupart des règles vérifient que quelque chose est là, ou le mesurent par rapport à une
				limite. Dans chaque cas ci-dessous, la vérification réussit. Savoir si le résultat convient à
				une personne est une affaire de jugement.
			</p>
			<CaseList rows={presentRows} {...caseLabels} />

			<h2 id="one-state">Un seul état, aucun comportement</h2>
			<p>
				Une analyse lit la page telle qu’elle est au moment où elle s’exécute. Tout ce qui n’arrive
				qu’après un clic, une touche ou un envoi lui échappe.
			</p>
			<CaseList rows={stateRows} {...caseLabels} />
			<h3 id="scan-each-state">Analysez chaque état qui compte</h3>
			<p>Mettez la page dans chaque état, puis relancez l’analyse. Avec surea11y et Playwright, par exemple :</p>
			<CodeBlock
				lines={[
					"await page.goto('https://example.com/account');",
					"const atLoad = await new A11yCoreBuilder({ page }).analyze();",
					"",
					"// Open the menu, then scan what it shows.",
					"await page.getByRole('button', { name: 'Menu' }).click();",
					"const menuOpen = await new A11yCoreBuilder({ page }).analyze();",
				]}
			/>
			<p>
				Pour le mode sombre et les écrans étroits, <code>.conditions()</code> le fait pour vous. Voir{" "}
				<a href="/getting-started/playwright/">Playwright</a>. L’effet d’une touche demande toujours une
				personne avec un clavier.
			</p>

			<h2 id="no-rule">Ce qu’aucune règle n’examine</h2>
			<p>
				C’est une liste, pas une estimation. {procedures.criteriaWithoutRules.length} des{" "}
				{procedures.criteria} critères WCAG 2.2 de niveaux A et AA n’ont aucune règle automatisée dans
				surea11y {engine.version}. La plupart demandent quelque chose qu’aucune analyse d’une seule page
				chargée n’a. Pour eux, le silence d’une analyse ne veut rien dire.
			</p>
			<UnseenCriteria
				locale="fr"
				groups={unseenGroups}
				other={{ title: "Autres", why: "Critères qu’aucune règle ne vérifie encore." }}
				level={(level) => `(${level})`}
			/>
			<p>
				Un bon outil les liste comme du travail pour une personne, pour que la liste ne vive pas dans la
				tête de quelqu’un. surea11y fournit une procédure pour chacun : voir{" "}
				<a href="/conformance/procedures/">Procédures de test</a>.
			</p>

			<h2 id="how-much">Quelle part l’automatisation détecte-t-elle ?</h2>
			<p>
				Les pourcentages publiés divergent, car ils ne comptent pas la même chose. Une façon de compter
				ne dépend d’aucun échantillon : découper chaque critère en <em>facettes</em>, les points
				distincts qu’il demande, et indiquer jusqu’où les règles peuvent trancher chacune. surea11y
				publie cette ventilation pour chaque critère.
			</p>
			<h3 id="one-criterion">Un critère, décomposé</h3>
			<p>
				{example.id} {example.title.fr} compte {exampleTotal} facettes : {example.facets.full} décidées
				entièrement, {example.facets.partial} en partie, {example.facets.manual} par une personne seule.
				Trois d’entre elles :
			</p>
			<FacetExample locale="fr" notes={facetNotes} />
			<h3 id="across-wcag">Sur l’ensemble des WCAG 2.2 A et AA</h3>
			<FacetBar
				labels={{
					full: "décidées entièrement par des règles",
					partial: "décidées en partie",
					manual: "décidées par aucune règle",
				}}
				caption={`Les ${facetTotal} facettes des ${procedures.criteria} critères, dans surea11y ${engine.version}.`}
			/>
			<p>
				{procedures.facets.partial + procedures.facets.manual} facettes sur {facetTotal} laissent quelque
				chose à une personne.{" "}
				{procedures.criteriaAllFull === 0
					? "Aucun critère n’est décidé par les règles seules."
					: `Seuls ${procedures.criteriaAllFull} critères sont décidés par les règles seules.`}
			</p>

			<h2 id="what-to-expect">Ce qu’on peut attendre d’un outil</h2>
			<p>
				Un outil qui ne peut pas décider a trois options : se taire, deviner ou le dire. Seule la
				dernière est sûre. Posez ces questions à n’importe quel outil, y compris celui-ci :
			</p>
			<dl>
				<dt>Dit-il quand il ne peut pas décider ?</dt>
				<dd>
					Dans un rapport, une réussite silencieuse ressemble en tout point à une vraie. Dans surea11y,
					une règle qui ne peut pas décider renvoie <code>cantTell</code> : « une personne doit en
					décider ».
				</dd>
				<dt>Dit-il comment vérifier ?</dt>
				<dd>
					Une question n’est utile qu’avec les étapes pour y répondre. Dans surea11y, chaque résultat
					comporte des étapes{" "}
					<a href="/results-reports/output-schema/#how-to-check">Comment vérifier</a>.
				</dd>
				<dt>Dit-il quoi examiner en premier ?</dt>
				<dd>
					Certains indices penchent d’un côté. Dans surea11y, un résultat penche vers la réussite ou
					l’échec (voir <a href="/results-reports/output-schema/#leans">Tendances</a>), pour que les
					échecs probables passent en premier.
				</dd>
				<dt>Refuse-t-il de valider ce qu’il n’a vérifié qu’en partie ?</dt>
				<dd>
					Dans surea11y, un critère dont toutes les règles réussissent, sans couvrir tout ce qu’il
					demande, donne <code>cantTell</code>, pas <code>pass</code>. Voir{" "}
					<a href="/conformance/wcag-mapping/">Correspondance de conformité WCAG</a>.
				</dd>
			</dl>
			<h3 id="a-real-finding">À quoi ressemble une bonne réponse</h3>
			<p>En voici une, pour une image dont le texte alternatif est un nom de fichier.</p>
			<FindingExample
				locale="fr"
				labels={{
					summary: "Ce qu’il dit",
					lean: "Sa tendance",
					steps: "Comment vérifier",
					pass: "Réussit quand",
					fail: "Échoue quand",
				}}
				summary={
					<>
						L’équivalent textuel de cet <code>{"<img>"}</code>, « IMG_2041.jpg », ressemble à un nom de fichier.
					</>
				}
				lean="Échec probable : un nom de fichier, une adresse web ou un mot générique ne dit pas ce que montre l’image."
				caption={
					<>
						Un vrai résultat tiré de l’<a href="/sample-report.html">exemple de rapport</a> de surea11y.
					</>
				}
			/>
			<Callout tone="unknown" title="Une analyse sans échec n’est pas une déclaration de conformité">
				<p>
					Zéro échec signifie que les vérifications exécutées n’ont rien trouvé. Les questions ouvertes,
					et ce qu’aucune règle ne vérifie, restent à faire.
				</p>
			</Callout>

			<h2 id="with-a-person">Ce qui reste à une personne</h2>
			<p>
				Certaines vérifications demanderont toujours une personne, un clavier, un lecteur d’écran et du
				jugement :
			</p>
			<ul>
				<li>si les textes, libellés et messages disent ce qu’ils doivent ;</li>
				<li>l’usage au clavier : ordre de tabulation, pièges, focus dans les boîtes de dialogue et les menus ;</li>
				<li>ce qu’annonce un lecteur d’écran quand la page change ;</li>
				<li>zoom à 400 %, espacement du texte modifié, couleurs forcées ;</li>
				<li>si la page est compréhensible.</li>
			</ul>
			<p>
				Des étapes écrites rendent ce travail reproductible. surea11y les fournit pour chaque critère,
				en cinq langues : voir <a href="/conformance/procedures/">Procédures de test</a>.
			</p>
			<Statement>L’automatisation réduit le travail manuel. Elle ne le supprime pas.</Statement>

			<h2 id="process">Une démarche qui utilise les deux</h2>
			<ol>
				<li>
					Analysez chaque modification en CI, dans les états qui comptent (<a href="/getting-started/">Premiers pas</a>).
				</li>
				<li>
					Ne faites échouer le build que sur les nouveaux problèmes (<a href="/conformance/baseline/">Baseline / allowlist</a>).
				</li>
				<li>
					Examinez les questions, les échecs probables d’abord (<a href="/results-reports/html-report/">Rapport HTML</a>).
				</li>
				<li>Testez à la main ce qu’aucune règle ne couvre.</li>
				<li>Faites un audit avant un lancement, après une refonte ou pour une déclaration de conformité.</li>
			</ol>

			<h2 id="next">Pour aller plus loin</h2>
			<NextSteps
				items={[
					{
						key: "try",
						title: "Essayez-le sur vos pages",
						children: (
							<p>
								surea11y est gratuit et open source. Il s’exécute dans vos tests, en CI ou en ligne de
								commande, et dit ce qu’il ne peut pas décider. Voir <a href="/getting-started/">Premiers pas</a>.
							</p>
						),
					},
					{
						key: "person",
						title: "Une personne pour ce qu’aucun outil ne tranche",
						children: (
							<p>
								J’ai créé surea11y et je le maintiens, et je travaille dans l’accessibilité numérique :
								audits, tests manuels et formation. Écrivez-moi sur{" "}
								<a href="https://www.linkedin.com/in/jorgerumoroso/">LinkedIn</a>.
							</p>
						),
					},
				]}
			/>
		</>
	);
}
