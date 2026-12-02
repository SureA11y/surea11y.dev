import React from "react";

export function HelpContent() {
	return (
		<>
			<p>
				Deux types de questions arrivent ici. « Pourquoi le moteur a-t-il fait ça ? » trouve sa
				réponse dans la FAQ. « Que ne fera-t-il jamais ? » reçoit une réponse tout aussi directe
				dans Limites connues, avant que vous ne le découvriez à vos dépens.
			</p>

			<h2>FAQ</h2>
			<p>
				Les questions les plus fréquentes, avec des réponses claires. Quinze minutes ici vous
				épargnent l’essentiel du débogage que l’on finit par faire de toute façon. Parmi elles :
			</p>
			<ul>
				<li>pourquoi une sélection de tags et d’identifiants de règle peut n’exécuter aucune règle et paraître pourtant sans erreur ;</li>
				<li>pourquoi chaque critère WCAG est <code>cantTell</code> même quand toutes les vérifications réussissent ;</li>
				<li>pourquoi un composant web revient en <code>cantTell</code> ;</li>
				<li>pourquoi certaines règles sont <code>notApplicable</code> sous jsdom ou dans une frame ;</li>
				<li>ce qui change dans vos résultats après une mise à jour.</li>
			</ul>
			<p>
				Voir la <a href="/help/faq/">FAQ</a>.
			</p>

			<h2>Limites connues</h2>
			<p>
				Les limites connues du moteur, nommées d’emblée. Les connaître, c’est ce qui vous permet de
				faire confiance au reste des résultats. Chacune vient avec ce qu’il faut faire :
			</p>
			<ul>
				<li>ce qu’une analyse d’un seul état de la page ne peut pas voir ;</li>
				<li>ce qui dépend de l’endroit où vous l’exécutez : jsdom, un navigateur, les scripts de la page elle-même ;</li>
				<li>ce qu’il refuse de deviner, parce qu’une mauvaise supposition serait pire qu’un <code>cantTell</code> honnête.</li>
			</ul>
			<p>
				Voir <a href="/help/known-limitations/">Limites connues</a>.
			</p>
		</>
	);
}
