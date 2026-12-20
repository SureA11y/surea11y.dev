import React from "react";
import { CodeBlock } from "./design-system/core/CodeBlock.jsx";
import { DataTable } from "./design-system/data/DataTable.jsx";

// Official asset location (Q-5). These URLs are permanent.
const badge = "https://surea11y.dev/badge";
// What this page shows and offers to download is served by the site itself.
const ownBadge = "/badge";

const variants = ["light", "dark", "mono-light", "mono-dark"];

const sizeRows = [
	{ id: "20", size: "20", use: "À côté d’autres badges dans un README", dims: "128 × 20" },
	{ id: "26", size: "26", use: "La taille par défaut", dims: "166 × 26" },
	{ id: "32", size: "32", use: "Déclarations d’accessibilité et documentation", dims: "204 × 32" },
];

function Downloads(_, row) {
	return variants.map((variant, i) => (
		<React.Fragment key={variant}>
			{i > 0 && " · "}
			<a href={`${ownBadge}/surea11y-tested-${variant}-${row.size}.svg`} download>
				{`${variant}-${row.size}.svg`}
			</a>
		</React.Fragment>
	));
}

export function TestedContent() {
	return (
		<>
			<p>
				{/* Decorative here: the <h1> above already says "surea11y · tested". */}
				<img
					src={`${ownBadge}/surea11y-tested-light-32.svg`}
					alt=""
					width="204"
					height="32"
				/>
			</p>
			<p>
				<strong>
					<code>surea11y · tested</code> signifie que SureA11y fait régulièrement partie de la
					façon dont un projet est testé pour l’accessibilité.
				</strong>{" "}
				En clair : <em>testé avec SureA11y</em>.
			</p>
			<p>
				C’est tout ce que cela signifie. Le badge décrit la façon dont les personnes derrière un
				site, une application ou un projet testent leur travail. Il ne dit rien du résultat de ces
				tests.
			</p>

			<h2>Ce que cela ne signifie pas</h2>
			<p>Le badge ne signifie pas :</p>
			<ul>
				<li>que le site, l’application ou le projet est accessible ;</li>
				<li>qu’il est conforme aux WCAG ou à une autre norme ;</li>
				<li>qu’il a réussi un audit d’accessibilité, ou toutes les vérifications automatiques ;</li>
				<li>que SureA11y l’a audité, certifié, approuvé ou recommandé ;</li>
				<li>qu’il ne présente aucun obstacle d’accessibilité.</li>
			</ul>
			<p>
				« <span lang="en">Tested</span> » décrit la façon dont un projet est testé, pas un
				résultat. Cela ne signifie pas que toutes les vérifications ont réussi, ni que chaque
				critère des WCAG a été évalué.
			</p>

			<h2>Qui l’affiche</h2>
			<p>
				Les personnes qui gèrent le projet ou le site. Elles l’affichent elles-mêmes, comme leur
				propre déclaration sur leur façon de travailler. SureA11y ne délivre pas le badge, ne tient
				pas de liste de ses utilisateurs et ne vérifie pas chaque usage. Le badge ne s’applique
				qu’à ce que SureA11y teste réellement.
			</p>
			<p>
				Toute personne qui l’utilise est invitée à suivre{" "}
				<a href="#rules">les règles ci-dessous</a>. Ces règles publiques, et l’explication de cette
				page, à laquelle mène chaque badge, directement ou par la déclaration d’accessibilité de son
				site, sont ce qui garde son sens clair.
			</p>

			<h2>Si vous avez vu ce badge</h2>
			<p>
				Les personnes derrière ce site ou ce projet indiquent qu’elles le vérifient avec SureA11y,
				un outil automatique de test d’accessibilité, dans le cadre de leurs tests.
			</p>
			<p>
				Les vérifications automatiques trouvent certains obstacles, pas tous. Le badge vous dit
				donc comment elles travaillent, pas que le site est accessible.
			</p>
			<p>
				Si vous rencontrez un obstacle, signalez-le-leur : leur déclaration d’accessibilité ou leur
				page de contact est l’endroit où le faire.
			</p>

			<h3>Ce que les tests automatiques peuvent dire, et ce qu’ils ne peuvent pas dire</h3>
			<p>
				SureA11y vérifie les pages au regard de règles d’accessibilité. Certaines questions peuvent
				être tranchées à partir de la page elle-même, avec la même réponse à chaque fois. D’autres
				dépendent du sens, du contexte ou de la façon dont quelque chose fonctionne en usage réel,
				et seule une personne peut en juger.
			</p>
			<p>
				SureA11y les garde séparées. Chaque vérification aboutit à l’un de quatre résultats :
			</p>
			<ul>
				<li>
					<strong lang="en">pass</strong> : la vérification n’a trouvé aucune violation dans ce qu’elle
					peut déterminer ;
				</li>
				<li>
					<strong lang="en">fail</strong> : la vérification a trouvé une violation qu’elle peut
					déterminer avec certitude ;
				</li>
				<li>
					<strong lang="en">can't tell</strong> : la vérification a trouvé quelque chose qu’une
					personne doit juger, et indique quoi regarder ;
				</li>
				<li>
					<strong lang="en">not applicable</strong> : la vérification n’avait rien à examiner.
				</li>
			</ul>
			<p>
				Quand SureA11y ne peut pas être sûr, il répond « <span lang="en">can't tell</span> » plutôt
				que de deviner. Cette honnêteté signifie aussi que les résultats automatiques ne donnent
				jamais une image complète. Les tests faits par des personnes, au clavier, au lecteur
				d’écran, avec le zoom et des tâches réelles, sont une activité distincte, que ce badge ne
				représente pas.
			</p>
			<p>
				Aucun outil, pas même SureA11y, ne peut établir à lui seul qu’un site est accessible ou
				conforme aux WCAG.
			</p>

			<h2>Si vous souhaitez utiliser ce badge</h2>
			<p>
				<strong>Montrez honnêtement comment vous testez.</strong> Le badge indique que des
				vérifications automatiques d’accessibilité font partie de votre façon de développer, et
				renvoie vers une explication claire de ce qu’elles peuvent et ne peuvent pas trouver :
				vous n’avez pas à la rédiger vous-même.
			</p>
			<p>
				Il donne aussi à votre déclaration d’accessibilité, ou à votre section « Comment nous
				testons », un point de référence concret. Et il rend les tests d’accessibilité visibles
				comme une partie ordinaire du travail d’ingénierie, comme les badges de build et de tests
				à côté de lui.
			</p>

			<h3>Pouvez-vous l’utiliser ?</h3>
			<p>
				Vous pouvez afficher <code>surea11y · tested</code> sur quelque chose uniquement tant que <strong>ces quatre</strong> conditions sont toutes remplies :
			</p>
			<ol>
				<li>
					<strong>SureA11y vérifie ce qui porte le badge.</strong> Il s’exécute sur ces pages, écrans ou composants eux-mêmes, pas seulement sur quelque chose qui s’y rapporte. Il peut s’exécuter via{" "}
					<a href="/getting-started/">
						<code>@surea11y/core</code>
					</a>
					, la <a href="/getting-started/cli/">CLI</a>, une intégration officielle ou tout outil qui exécute le moteur SureA11y.
				</li>
				<li>
					<strong>Il s’exécute à chaque modification, ou à intervalles réguliers.</strong> Cela peut être en CI, dans votre suite de tests ou comme vérification avant chaque version. L’essayer une fois ne compte pas.
				</li>
				<li>
					<strong>Quelqu’un donne suite aux résultats.</strong> Une personne les examine, ou vos outils agissent dessus, par exemple en faisant échouer un build de CI. Des résultats que personne ne regarde ne comptent pas. Le badge ne dit pas quels étaient les résultats ni ce qui en a été fait. Cela vous regarde, vous et vos utilisateurs.
				</li>
				<li>
					<strong>Vous publiez comment vous gérez l’accessibilité.</strong> Près du badge, dans votre README ou dans votre déclaration d’accessibilité, publiez un court texte qui indique :
					<ul>
						<li>ce que SureA11y vérifie, à quelle fréquence et avec quelles règles et, s’il ne couvre qu’une partie de ce qui porte le badge, laquelle ;</li>
						<li>que les vérifications automatiques ne trouvent que certains obstacles et ne sont qu’une partie de votre gestion de l’accessibilité ;</li>
						<li>ce que vous faites d’autre, comme d’autres tests ou des revues, et qui en est responsable, ou que vous ne faites rien d’autre pour l’instant ;</li>
						<li>comment on peut vous signaler un obstacle.</li>
					</ul>
					Un lien vers votre workflow de CI peut en faire partie, mais ne le remplace pas.
				</li>
			</ol>
			<p>
				Par exemple, si vous testez votre site mais pas votre application, le badge va uniquement sur le site. Un badge dans un pied de page partagé par plusieurs sites suggère qu’ils sont tous testés. Si ce n’est pas le cas, placez le badge là où se trouve la partie testée, ou indiquez à côté ce qui est testé.
			</p>
			<p>Ceci, à lui seul, ne suffit pas :</p>
			<ul>
				<li>avoir un paquet SureA11y installé ;</li>
				<li>l’avoir exécuté une fois ;</li>
				<li>qu’un fournisseur ou une dépendance utilise SureA11y sur son propre produit.</li>
			</ul>
			<p>
				Dès que l’une des quatre conditions n’est plus remplie, retirez le badge.
			</p>
			<p>
				Les vérifications automatiques trouvent certains obstacles, pas tous. Le badge n’exige pas d’autres types de tests, seulement que vous disiez honnêtement ce que vous faites. Nous vous les recommandons, et l’exemple de déclaration ci-dessous montre comment les décrire.
			</p>
			<p>
				Vous n’avez pas besoin de réussir toutes les vérifications, d’atteindre un score, de vous
				inscrire ni de nous demander l’autorisation. Vous pouvez afficher le badge officiel{" "}
				<code>surea11y · tested</code>, sans le modifier, conformément à ces règles. L’autorisation ne couvre
				aucun autre usage. Si un badge cesse de respecter les règles, l’autorisation pour ce badge
				prend fin, et nous pouvons vous demander de le retirer.
			</p>

			<h3>L’ajouter</h3>
			<p>
				<strong>README GitHub.</strong> Cette version suit le thème clair ou sombre de la personne
				qui le lit :
			</p>
			<CodeBlock
				lang="html"
				lines={[
					'<a href="https://surea11y.dev/tested">',
					"  <picture>",
					`    <source media="(prefers-color-scheme: dark)" srcset="${badge}/surea11y-tested-dark-20.svg">`,
					`    <img src="${badge}/surea11y-tested-light-20.svg" alt="SureA11y tested" width="128" height="20">`,
					"  </picture>",
					"</a>",
				]}
			/>
			<p>
				<strong>Autres README (Markdown) :</strong>
			</p>
			<CodeBlock
				lines={[
					`[![SureA11y tested](${badge}/surea11y-tested-light-20.svg)](https://surea11y.dev/tested)`,
				]}
			/>
			<p>
				<strong>Site web.</strong> Téléchargez le fichier adapté au fond sur lequel il sera placé,
				et servez-le depuis votre propre site. Ainsi, les navigateurs de vos visiteurs ne
				contactent pas surea11y.dev.
			</p>
			<CodeBlock
				lang="html"
				lines={[
					'<a href="https://surea11y.dev/tested">',
					'  <img src="/path/to/surea11y-tested-light-26.svg" alt="SureA11y tested" lang="en" width="166" height="26">',
					"</a>",
				]}
			/>
			<h4>Fichiers</h4>
			<DataTable
				caption="Fichiers du badge"
				columns={[
					{ key: "size", label: "Taille" },
					{ key: "use", label: "Usage", wrap: true },
					{ key: "dims", label: "Largeur × hauteur" },
					{ key: "download", label: "Téléchargement", wrap: true, render: Downloads },
				]}
				rows={sizeRows}
			/>
			<p>
				<code>light</code> et <code>dark</code> sont en couleur. <code>mono-light</code> et{" "}
				<code>mono-dark</code> sont monochromes, pour les contextes en niveaux de gris. Utilisez{" "}
				<code>light</code> ou <code>mono-light</code> sur fond clair, et <code>dark</code> ou{" "}
				<code>mono-dark</code> sur fond sombre.
			</p>

			<h3>Le garder accessible</h3>
			<p>
				Utilisez les extraits tels quels. Le texte alternatif de l’image,{" "}
				<code>SureA11y tested</code>, devient le nom du lien, et rien d’autre n’est nécessaire.
				N’ajoutez ni <code>aria-label</code> ni <code>title</code>.
			</p>
			<p>
				Le texte alternatif reprend les mots visibles du badge, dans le même ordre. Les personnes
				qui commandent leur ordinateur à la voix disent ce qu’elles voient (« cliquer sur{" "}
				<span lang="en">SureA11y tested</span> »), et cela doit correspondre. C’est pourquoi ce
				n’est pas « <span lang="en">Tested with SureA11y</span> », même si c’est ce que signifie le
				badge. Cette page apporte le sens complet.
			</p>
			<p>
				Gardez le texte alternatif en anglais dans
				toutes les langues, pour qu’il corresponde toujours au badge. Sur une page dans une autre
				langue, ajoutez <code>lang="en"</code> à l’image pour que les lecteurs d’écran le
				prononcent correctement.
			</p>

			<h3 id="rules">Règles</h3>
			<ul>
				<li>
					Utilisez les fichiers officiels du badge tels quels. Ne les redessinez pas, ne changez pas
					leurs couleurs, ne les étirez pas et ne les placez pas dans un écusson ou un sceau.
				</li>
				<li>
					La coche verte est la marque SureA11y, pas un résultat. N’ajoutez jamais de score, de
					pourcentage, de nombre de problèmes, de réussite/échec ou de couleur au badge ou à côté.
				</li>
				<li>
					Ne présentez pas le badge comme une certification, un sceau, une approbation ou une
					recommandation de SureA11y.
				</li>
				<li>
					Ne le combinez pas avec le nom ou le logo d’une norme pour en faire une seule marque, par
					exemple le badge à côté de « WCAG 2.2 AA », et ne le présentez pas comme une preuve de
					conformité.
				</li>
				<li>
					Ne dites pas que votre produit est accessible, conforme, certifié ou validé en raison du
					badge.
				</li>
				<li>
					Faites pointer le badge vers cette page, ou vers la partie de votre déclaration
					d’accessibilité qui explique comment vous utilisez SureA11y. Dans ce cas, pointez vers
					cette partie, pas vers le haut de la page, et vérifiez qu’elle pointe vers cette page. Là
					où vous ne pouvez pas mettre de lien, comme sur papier, ajoutez l’adresse{" "}
					<code>surea11y.dev/tested</code> en texte s’il y a la place.
				</li>
			</ul>

			<h3>Dans une déclaration d’accessibilité</h3>
			<p>
				Le badge trouve sa place dans la section d’une déclaration d’accessibilité qui explique
				comment le site est testé. Décrivez ce que vous faites réellement, pas le résultat. Votre
				déclaration peut toujours mentionner les WCAG et votre état de conformité dans sa propre
				section.
			</p>
			<p>
				Exemple à adapter. Complétez ou supprimez chaque crochet pour que ce soit vrai dans votre
				cas :
			</p>
			<blockquote>
				<p>
					<strong>Comment nous testons</strong>
				</p>
				<p>
					Nous vérifions [ce site / <em>ce que vous testez</em>] avec SureA11y, un outil
					automatique de test d’accessibilité, [à chaque <span lang="en">pull request</span> /
					avant chaque version / <em>à quelle fréquence</em>], [avec ses règles WCAG 2.2 AA / <em>quelles règles</em>].
				</p>
				<p>
					Les vérifications automatiques
					trouvent certains obstacles, pas tous ; elles ne sont donc qu’une partie de notre gestion de l’accessibilité.
					[Nous{" "}
					<em>décrivez ce que vous faites d’autre et qui en est responsable, p. ex. faisons vérifier chaque nouvelle fonctionnalité au clavier et au lecteur d’écran par notre équipe design</em>
					. / Nous ne testons pas encore autrement.]
				</p>
				<p>
					Si vous rencontrez un obstacle, [dites-le-nous : <em>comment le signaler</em>].
				</p>
			</blockquote>
			<p>
				Faites pointer « SureA11y » dans votre déclaration vers{" "}
				<code>https://surea11y.dev/tested</code>, pour que vos lecteurs voient ce que cela couvre.
			</p>
			<p>
				Évitez les phrases comme celles-ci, qui font du badge une affirmation qu’il ne peut pas
				soutenir :
			</p>
			<ul>
				<li>« Notre site est testé avec SureA11y et conforme aux WCAG 2.2 AA. »</li>
				<li>« Accessibilité vérifiée par SureA11y. »</li>
				<li>« A réussi les tests d’accessibilité SureA11y. »</li>
			</ul>

			<h3>Étapes suivantes</h3>
			<ul>
				<li>
					<a href="/configuration/ci-integration/">Exécuter SureA11y en CI</a>
				</li>
				<li>
					<a href="/results-reports/">Résultats et rapports</a>
				</li>
				<li>
					<a href="/help/known-limitations/">Limites connues</a>
				</li>
			</ul>
		</>
	);
}
