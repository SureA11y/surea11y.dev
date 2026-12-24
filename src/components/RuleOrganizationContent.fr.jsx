import React from "react";
import rules from "../data/rules.generated.json";
import { DataTable } from "./design-system/data/DataTable.jsx";
import { ResultBadge } from "./design-system/results/ResultBadge.jsx";

const familyRows = [
	{ id: "present", ruleId: <code>img-alt-present</code>, family: <code>img</code>, intent: <code>present</code>, type: "automatique" },
	{ id: "quality", ruleId: <code>img-alt-quality</code>, family: <code>img</code>, intent: <code>quality</code>, type: "manuelle" },
	{ id: "decorative", ruleId: <code>img-alt-decorative</code>, family: <code>img</code>, intent: <code>decorative</code>, type: "manuelle" },
];

export function RuleOrganizationContent() {
	return (
		<>
			<p>
				Cette page décrit la structure des {rules.length} règles du <a href="/rules/">catalogue</a>.
				Elle aide à interpréter un résultat ou à trouver la règle que vous cherchez. Elle reflète ce
				qui existe dans le jeu de règles, pas une conception abstraite.
			</p>

			<h2>Automatique ou manuelle</h2>
			<p>
				Le <code>type</code> de chaque règle prend l’une de deux valeurs. La différence tient à ce
				que la règle est <em>capable de trancher</em>, pas au résultat qu’elle renvoie dans un cas
				donné.
			</p>
			<dl>
				<dt>automatique</dt>
				<dd>
					Tranche de façon déterministe, sans heuristique ni supposition. Peut rapporter{" "}
					<code>fail</code>. Rapporte quand même <code>cantTell</code> dans les situations listées
					plus bas.
				</dd>
				<dt>manuelle</dt>
				<dd>
					Signale qu’une personne doit trancher : la règle ne peut pas trancher si ce qu’elle a
					trouvé pose problème. Rapporte <code>cantTell</code> ou <code>notApplicable</code>, et{" "}
					<code>pass</code> seulement lorsqu’elle trouve la réponse qui ne demande aucun jugement.
					Ne rapporte jamais <code>fail</code>.
				</dd>
			</dl>

			<h3 id="automatic-rules-that-report-canttell">Quand une règle automatique rapporte cantTell</h3>
			<ul>
				<li>
					Une violation réelle existe, mais n’établit pas à elle seule l’échec du critère WCAG
					associé. C’est une exigence d’auteur ARIA, ou le modèle de contenu HTML, dont le nom, le
					rôle et la valeur exposés restent valables. Les règles de structure ARIA et HTML le
					marquent avec l’incertitude <code>spec-only</code>.
				</li>
				<li>
					La règle établit qu’une bonne pratique n’est pas respectée, ne revendique aucun critère de
					succès, et ce qu’elle a trouvé ne gêne pas forcément qui que ce soit : le rôle ou
					l’élément parvient tel quel aux technologies d’assistance. Exemples :{" "}
					<code>aria-allowed-role</code>, <code>landmark-unique</code>, marquées comme
					bonne pratique.
				</li>
				<li>
					La règle peut seulement confirmer qu’un mécanisme est <em>présent</em>. La validité de ce
					qui est présent relève d’une règle sœur : <code>aria-required-children</code> est associée
					à <code>aria-prohibited-children</code>.
				</li>
				<li>
					La règle ne peut pas trancher sans supposer, et pose donc la question au lieu d’échouer.
					Les cas sont listés plus bas.
				</li>
				<li>
					La règle lève une exception. Elle est signalée comme <code>cantTell</code>, par sécurité.
				</li>
			</ul>
			<p>Les cas où une règle pose la question au lieu de supposer :</p>
			<ul>
				<li>
					un nom qui peut provenir d’une shadow root fermée, d’un <code>ElementInternals</code> que
					le moteur ne peut pas lire, ou d’un contenu imbriqué trop profondément pour être lu (les
					règles <code>*-name-present</code>) ;
				</li>
				<li>
					un texte qui peut être tronqué ou se chevaucher une fois espacé (
					<code>text-spacing-content-loss</code>) ;
				</li>
				<li>
					un bloc de media query d’orientation qui fait pivoter un autre élément que le contenu de
					la page (<code>css-orientation-lock</code>) ;
				</li>
				<li>
					un texte de placeholder sous son rapport dont on ne peut pas dire si les couleurs sont
					celles de la page ou du navigateur, ou un caractère isolé qui tient lieu de nom à son
					contrôle sous son rapport (<code>contrast-minimum</code>) ;
				</li>
				<li>
					une couleur ou une taille impossible à calculer (les règles de contraste,{" "}
					<code>target-size-minimum</code>).
				</li>
			</ul>

			<h3 id="when-a-manual-rule-reports-pass">Quand une règle manuelle rapporte pass</h3>
			<p>
				<a href="/rules/landmark-unique/"><code>landmark-unique</code></a> ne peut pas trancher si
				deux landmarks qui partagent un nom posent problème : l’APG l’admet quand leur contenu est
				identique. C’est donc <code>cantTell</code>. Mais « tous les noms diffèrent » est un
				fait, c’est donc <code>pass</code>.
			</p>
			<p>
				Une règle qui demande à une personne de juger chaque cible qu’elle trouve ne rapporte
				jamais <code>pass</code>. Savoir si l’alternative textuelle d’une image est exacte est l’une
				de ces questions.
			</p>
			<p>
				Une règle manuelle qui ne pose la question que là où une heuristique trouve un indice, et
				n’en trouve aucun, rapporte <code>notApplicable</code>, pas <code>pass</code>. Elle ne
				s’applique qu’à ce que son heuristique signale, et ne rien y trouver ne montre pas que tout
				va bien.
			</p>
			<p>
				<a href="/rules/image-redundant-alt/"><code>image-redundant-alt</code></a> cherche une
				alternative textuelle qui répète le texte voisin de l’image. N’en trouver aucune ne dit rien
				de la justesse de l’alternative. Ces règles fonctionnent de la même façon :
			</p>
			<ul>
				<li><a href="/rules/form-control-label-quality/"><code>form-control-label-quality</code></a></li>
				<li><a href="/rules/password-paste-enabled/"><code>password-paste-enabled</code></a></li>
				<li><a href="/rules/scrollable-region-focusable/"><code>scrollable-region-focusable</code></a></li>
				<li><a href="/rules/image-of-text/"><code>image-of-text</code></a></li>
			</ul>

			<h3 id="best-practice-rules">Règles de bonne pratique</h3>
			<p>
				Une règle marquée comme bonne pratique ne revendique aucun critère de succès, et ne s’exécute que si l’analyse la demande (core 1.21 et ultérieur). Elle rapporte <code>fail</code> pour un fait que la page elle-même établit : aucun landmark <code>main</code>, deux bannières, un niveau de titre sauté (<a href="/rules/heading-order/"><code>heading-order</code></a>).
			</p>
			<p>
				Son <code>fail</code> dit que l’attente propre à la règle n’est pas remplie, pas celle d’un critère : aucune agrégation WCAG n’en tient compte. Là où une personne doit juger, ou si le constat ne gêne peut-être personne, elle rapporte <code>cantTell</code> à la place, comme ci-dessus.
			</p>

			<h3 id="two-kinds-of-canttell">Deux sortes de cantTell</h3>
			<p>
				<strong>Une règle manuelle qui rapporte <code>cantTell</code> ne correspond pas au même
				événement qu’une règle automatique qui rapporte <code>cantTell</code>, même si la valeur
				est identique.</strong> La règle automatique a tranché et vous dit ce qu’elle a trouvé. La
				règle manuelle vous dit que la question ne peut pas du tout être tranchée à partir du
				balisage.
			</p>
			<p>
				Dans les deux cas, le <code>cantTell</code> d’une règle de core dit comment y répondre (
				<code>howToCheck</code>). Certains disent aussi vers où pointent les indices de la page (
				<code>lean</code>). Voir <a href="/results-reports/output-schema/#leans">Tendances</a>. Pour
				la référence complète sur les résultats, la gravité et la confiance, voir{" "}
				<a href="/results-reports/output-schema/">Schéma de sortie</a>.
			</p>

			<h2>Structure des identifiants de règle</h2>
			<p>
				Un identifiant de règle suit généralement la forme{" "}
				<code>&lt;family&gt;-&lt;intent&gt;</code> : les éléments ou le mécanisme ciblés par la
				règle, puis la question qu’elle pose à leur sujet. La famille des alternatives aux images
				(WCAG 1.1.1) en est l’exemple le plus clair :
			</p>
			<DataTable
				label="Exemples d’identifiants de règle"
				rowKey="id"
				columns={[
					{ key: "ruleId", label: "Identifiant de règle", mono: true },
					{ key: "family", label: "Famille", mono: true },
					{ key: "intent", label: "Intention", mono: true },
					{ key: "type", label: "Type" },
				]}
				rows={familyRows}
			/>
			<dl>
				<dt><code>present</code></dt>
				<dd>Vérifie qu’un mécanisme requis existe. Généralement automatique.</dd>
				<dt><code>quality</code></dt>
				<dd>Vérifie la pertinence, l’exactitude ou le sens. Toujours manuelle.</dd>
				<dt><code>decorative</code></dt>
				<dd>Vérifie le traitement correct d’un contenu purement décoratif. Toujours manuelle.</dd>
			</dl>
			<p>
				L’intention détermine si une règle <em>peut</em> être automatique. « Quelque chose
				est-il présent ? » peut souvent se trancher à partir du seul balisage ; « est-ce
				pertinent ? » ne le peut presque jamais.
			</p>
			<p>
				C’est aussi la logique des liens <strong>Règles associées</strong> sur chaque page de règle.
				Les règles qui partagent une famille (tout ce qui précède le dernier segment <code>-</code>{" "}
				de l’identifiant) y sont regroupées.
			</p>
			<p>
				Le jeu de règles couvre des dizaines de familles au-delà de <code>img</code> :{" "}
				<code>aria-*</code>, <code>contrast-*</code>, <code>dialog-*</code>, <code>iframe-*</code>,{" "}
				<code>label-*</code>, <code>link-*</code>, <code>list-*</code>, <code>landmark-*</code> et
				d’autres. Le <a href="/rules/">catalogue</a> en est la liste actuelle, générée
				automatiquement.
			</p>
			<p>
				Les règles ne mélangent jamais les familles : chacune interroge un seul type d’élément,
				avec les helpers adaptés. C’est pourquoi le jeu compte {rules.length} règles ciblées plutôt
				qu’une douzaine de règles larges.
			</p>
			<p>
				Deux vérifications qui diffèrent par ce qu’elles tranchent, ce qu’elles ciblent ou la
				facette WCAG qu’elles couvrent restent des règles distinctes. Un résultat n’a ainsi jamais à
				être démêlé après coup pour savoir ce qui a été trouvé.
			</p>

			<h2>Facettes WCAG</h2>
			<p>
				Un critère de succès WCAG est généralement plus large que ce qu’une seule règle peut
				trancher de façon déterministe. En interne, chaque critère est découpé en « facettes »
				nommées.
			</p>
			<p>
				Pour le 1.1.1 Contenu non textuel, il s’agit par exemple de savoir si un attribut{" "}
				<code>alt</code> est présent, si son texte a du sens, et si les images décoratives sont
				correctement marquées par un attribut <code>alt</code> vide. Une règle correspond à une ou
				plusieurs facettes. Plusieurs règles couvrent souvent différentes facettes du même critère,
				comme la famille img-alt ci-dessus pour le 1.1.1.
			</p>
			<p>
				C’est important pour lire un résultat composite (agrégation par critère de succès WCAG). Un
				composite ne réussit que si ses règles vérifient tout ce que demande le critère, et aucun ne
				le fait encore. Là où chaque vérification automatisée d’un critère revient sans erreur, le
				composite est donc <ResultBadge lang="en" state="unknown" size="sm" />, vérifié en
				partie : <strong>les facettes que couvrent ses règles sont respectées, et une personne
				vérifie le reste</strong>.
			</p>
			<p>
				Voir <a href="/conformance/wcag-mapping/">Correspondance de conformité WCAG</a> pour les
				trois couches (règles atomiques, facettes, composites) et la façon dont le résultat d’un
				composite est calculé. Chaque facette d’un critère qu’évalue une règle a une procédure : la
				façon dont une personne la vérifie à la main. Voir{" "}
				<a href="/conformance/procedures/">Procédures de test</a>.
			</p>
		</>
	);
}
