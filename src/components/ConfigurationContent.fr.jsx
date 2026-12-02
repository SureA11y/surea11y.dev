import React from "react";

export function ConfigurationContent() {
	return (
		<>
			<p>
				Chaque runner accepte le même objet <code>engineOptions</code> tout simple. Pas de fichier
				de configuration à maintenir, pas d’ensemble de flags propre à la CLI à garder synchronisé :
				la CLI et chaque binding construisent cet objet à partir de leurs propres flags ou
				méthodes. Ce que vous apprenez ici s’applique partout où vous lancez une analyse.
			</p>

			<h2>Options du moteur</h2>
			<p>
				Limitez une analyse à ce dont vous êtes responsable, ni plus ni moins. Les options du
				moteur vous permettent de :
			</p>
			<ul>
				<li>choisir les règles par version et niveau WCAG, par un profil comme <code>wcag21-aa</code>, par identifiant ou par tag ;</li>
				<li>juger une même analyse selon plusieurs profils à la fois, par exemple WCAG à côté de WAI-ARIA ou de votre propre politique ;</li>
				<li>n’exécuter que quelques vérifications tout en obtenant les critères WCAG auxquels elles appartiennent ;</li>
				<li>laisser de côté des widgets bruyants, pour toutes les règles ou pour une seule ;</li>
				<li>régler les vérifications de contraste pour une personne qui examine ou pour un contrôle de CI sans surveillance ;</li>
				<li>garder une page lourde dans la limite de temps d’une CI, et un défaut répété à chaque ligne d’un tableau dans un résultat lisible.</li>
			</ul>
			<p>
				Les profils EN 301 549 de core fonctionnent encore mais sont obsolètes : cette norme est
				désormais fournie sous forme <a href="/configuration/packs/#en-301-549-pack">de pack</a>. Le
				profil Section 508, qui n’est que WCAG 2.0 AA sous un autre nom, cède la place à{" "}
				<code>wcag20-aa</code>. Voir <a href="/configuration/engine-options/">Options du moteur</a>{" "}
				pour la référence complète.
			</p>

			<h2>Packs</h2>
			<p>
				Testez au-delà des WCAG sans forker le moteur. Un pack apporte une norme nationale, la
				politique d’accessibilité de votre organisation ou quelques règles maison, et le moteur
				l’exécute comme ses propres règles :
			</p>
			<ul>
				<li>ses profils choisissent ce qui s’exécute, et chacun de ses points de contrôle revient comme un résultat ;</li>
				<li>chaque rapport les affiche à côté des critères WCAG ;</li>
				<li>le même pack fonctionne depuis Node, chaque binding, les test matchers et la CLI ;</li>
				<li><code>npx surea11y-pack new</code> en écrit un qui passe ses propres tests tel quel.</li>
			</ul>
			<p>
				Deux sont prêts à installer : EN 301 549, et WAI-ARIA 1.2, qui fait échouer ce que WAI-ARIA
				exige là où les WCAG posent seulement une question. Voir{" "}
				<a href="/configuration/packs/">Packs</a> pour en utiliser un ou écrire le vôtre.
			</p>

			<h2>Intégration CI</h2>
			<p>
				Mettez en place un contrôle d’accessibilité dans votre pipeline sans l’écrire de zéro. Des
				modèles prêts à coller pour :
			</p>
			<ul>
				<li>conditionner un build au code de sortie de la CLI (GitHub Actions, Bitbucket Pipelines) ;</li>
				<li>accepter avec une baseline les problèmes qu’un site a déjà, pour que seuls les nouveaux échouent ;</li>
				<li>envoyer le SARIF vers GitHub Code Scanning, là où votre équipe regarde déjà ;</li>
				<li>afficher les résultats dans les vues de tests de GitLab et d’Azure DevOps au format JUnit.</li>
			</ul>
			<p>
				Voir <a href="/configuration/ci-integration/">Intégration CI</a> pour les modèles complets.
			</p>

			<h2>Langues</h2>
			<p>
				Donnez à votre équipe des constats dans la langue qu’elle lit le plus vite. Les titres des
				règles, les messages, les étapes « Comment vérifier » et les procédures de test existent en
				anglais, français, allemand, espagnol et japonais. Une chaîne manquante se rabat sur
				l’anglais, jamais sur du vide, et chaque résultat indique quelle <code>locale</code> il a
				utilisée. Voir <a href="/configuration/locales/">Langues</a> pour la couverture et la façon
				de fournir votre propre dictionnaire.
			</p>
		</>
	);
}
