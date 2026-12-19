import React from "react";
import { formatDate, manualTest, released } from "./statementDates.js";

const core = "https://github.com/SureA11y/core";

export function AccessibilityStatementContent() {
	return (
		<>
			<p>
				Cette déclaration porte sur <strong>surea11y.dev</strong>, le site que vous lisez. Elle ne
				porte pas sur les résultats que renvoie une analyse de votre propre site : voir{" "}
				<a href="/conformance/wcag-mapping/">Conformité</a> pour ceux-ci.
			</p>

			<h2>Objectif de conformité</h2>
			<p>
				Ce site vise la conformité au niveau AA des{" "}
				<a href="https://www.w3.org/TR/WCAG22/">WCAG 2.2</a>. Il suit les mêmes règles de marque
				que toutes les interfaces des produits SureA11y :
			</p>
			<ul>
				<li>
					La couleur n’est jamais le seul repère. Les indicateurs d’état et d’élément actif
					associent toujours la couleur à un second signal : un soulignement, un glyphe ou un mot.
				</li>
				<li>Chaque contrôle interactif a un contour de focus visible et une cible d’au moins 44 px.</li>
				<li>Chaque icône qui n’est pas purement décorative a une alternative textuelle.</li>
			</ul>

			<h2>Comment ce site est testé</h2>
			<p>
				Ce site est construit par l’équipe qui développe <code>@surea11y/core</code> : ce serait
				un drôle d’endroit pour se passer de notre propre moteur. L’équipe SureA11y est responsable de l’accessibilité de ce site.
			</p>
			<p>
				Chaque modification est analysée avec <code>@surea11y/core</code> lui-même, dans un vrai
				navigateur (Chromium, via <code>@surea11y/playwright</code>), selon les WCAG 2.2 AA, à 375
				et 1280 px de large. Rien n’est déployé tant que cette analyse signale un{" "}
				<code>fail</code>. Chaque vrai problème relevé est corrigé, pas justifié.
			</p>
			<p>
				Chaque modification passe par une <span lang="en">pull request</span>, et une <span lang="en">pull request</span> ne peut pas être fusionnée tant qu’une vérification échoue, cette analyse comprise.
			</p>
			<p>
				Cette analyse a ses propres limites, assumées. Elle voit un seul état de chaque page, à ces
				deux largeurs. Ce qu’elle ne peut pas trancher, elle le signale en <code>cantTell</code>{" "}
				pour qu’une personne le vérifie. Voir <a href="/help/known-limitations/">Limites connues</a>.
			</p>
			<p>
				<a href="/tested/">
					<img
						src="/badge/surea11y-tested-light-32.svg"
						alt="SureA11y tested"
						lang="en"
						width="204"
						height="32"
					/>
				</a>
			</p>
			<p>
				<strong>L’analyse automatisée n’est qu’un plancher, jamais un plafond</strong> : ce n’est
				donc pas la seule vérification que reçoit ce site. Tout ce projet repose sur cette position :
				les outils automatisés ne peuvent pas tout vous dire. Les modifications font aussi l’objet
				de tests d’accessibilité manuels :
			</p>
			<ul>
				<li>navigation au clavier seul ;</li>
				<li>un passage avec un lecteur d’écran ;</li>
				<li>
					une vérification des points qu’aucun outil automatisé ne peut juger : un titre décrit-il
					vraiment ce qui suit, l’ordre du focus correspond-il à l’ordre visuel, un contenu qui
					n’apparaît qu’après une interaction reste-t-il atteignable.
				</li>
			</ul>
			<p>
				Les derniers tests manuels datent du <time dateTime={manualTest}>{formatDate(manualTest, "fr")}</time>. Cette version du site a été publiée le <time dateTime={released}>{formatDate(released, "fr")}</time>.
			</p>

			<h2>Lacunes connues</h2>
			<ul>
				<li>
					La table des matières « Sur cette page » ne met pas en évidence votre position de
					défilement actuelle : il faudrait pour cela du JavaScript côté client, et ce site n’en
					utilise aucun, par choix. Les liens eux-mêmes fonctionnent normalement au clavier ou
					avec un lecteur d’écran ; seule la mise en évidence « vous êtes ici » pendant le
					défilement est absente.
				</li>
				<li>
					Les exemples de code sont volontairement affichés sur fond sombre alors que le reste du
					site est clair : c’est l’exception « un terminal reste un terminal » documentée dans le
					design system du site. Si cette combinaison de contraste vous est difficile à lire, le
					texte de chaque exemple de code reste entièrement sélectionnable et copiable en texte
					brut.
				</li>
			</ul>

			<h2>Signaler un problème</h2>
			<p>
				Si un élément de ce site est difficile à utiliser au clavier, avec un lecteur d’écran ou
				toute autre technologie d’assistance, merci d’
				<a href={`${core}/issues`}>ouvrir une issue sur GitHub</a>. Indiquez l’URL de la page, ce
				que vous essayiez de faire et ce qui s’est passé à la place : le même niveau de détail
				que celui que vous attendriez de quiconque signale un bug dans le moteur lui-même.
			</p>
		</>
	);
}
