import React from "react";

export function ConformanceContent() {
	return (
		<>
			<p>
				<strong>Une analyse sans échec ne constitue pas, à elle seule, une déclaration de conformité WCAG.</strong>{" "}
				Cette section explique comment les résultats des règles s’additionnent en un résultat par
				critère, ce que ce résultat couvre et ne couvre pas, et comment conditionner la CI aux
				nouveaux problèmes sans bloquer chaque build jusqu’à ce que les anciens soient corrigés.
			</p>

			<h2>Correspondance de conformité WCAG</h2>
			<p>
				Voyez comment s’articulent les règles, les facettes de couverture et les règles qui rendent
				compte de chaque critère WCAG. Elle répond à la question qui compte : que peut vous dire un
				résultat automatisé, et où s’arrête-t-il ? Elle traite :
			</p>
			<ul>
				<li>pourquoi un critère dont toutes les vérifications ont réussi reste <code>cantTell</code>, vérifié en partie, plutôt qu’un vague « ça a l’air correct » ;</li>
				<li>comment cibler un niveau (A, AA ou AAA) dans n’importe quelle version de WCAG, par tags ou par profil ;</li>
				<li>les critères dont rend compte une analyse de quelques vérifications nommées ;</li>
				<li>la clause d’EN 301 549 qui reprend chaque critère.</li>
			</ul>
			<p>
				Voir <a href="/conformance/wcag-mapping/">Correspondance de conformité WCAG</a>.
			</p>

			<h2>Procédures de test</h2>
			<p>
				Une analyse n’est que la moitié d’une évaluation ; l’autre moitié, c’est une personne qui
				vérifie ce que les règles ne peuvent pas trancher. Core vous fournit aussi cette moitié. Pour
				chaque critère qu’évaluent ses règles, il y a les étapes à suivre, les outils nécessaires,
				et à quoi ressemblent une réussite et un échec, en cinq langues. Utilisez-les comme données,
				comme page de référence ou comme liste de travail, avec ou sans analyse. Voir{" "}
				<a href="/conformance/procedures/">Procédures de test</a>.
			</p>

			<h2>Baseline / allowlist</h2>
			<p>
				Ne laissez pas la première analyse d’un site existant bloquer tous les builds. Enregistrez
				une fois ce qui est déjà connu, et ne faites échouer la CI que sur les nouveaux problèmes.
				C’est la différence entre « on ne peut rien livrer tant que ce n’est pas parfait » et « on
				détecte les régressions dès aujourd’hui », et c’est ce qui pousse une équipe à activer le
				contrôle.
			</p>
			<ul>
				<li>Elle peut aussi accepter les constats qui penchent vers <code>fail</code>.</li>
				<li>Une seule baseline couvre une analyse de plusieurs profils.</li>
				<li>Une baseline écrite avant une mise à jour continue de correspondre pendant une version mineure.</li>
				<li>Une analyse interrompue, ou un résultat plafonné, ne passe jamais en silence.</li>
			</ul>
			<p>
				Voir <a href="/conformance/baseline/">Baseline / allowlist</a>.
			</p>

			<h2>Ce que l’automatisation ne détecte pas</h2>
			<p>
				Réussir toutes les vérifications automatisées n’est pas la même chose qu’être accessible. Une
				analyse confirme qu’un texte alternatif existe, pas que c’est le bon, et elle n’appuie jamais
				sur une touche. Savoir où s’arrête l’analyse vous dit quelle part du travail reste à faire.
				Cette page traite :
			</p>
			<ul>
				<li>des critères WCAG qu’aucune règle n’examine, regroupés selon la raison ;</li>
				<li>des cas courants qu’une analyse accepte, et de ce que fait le moteur pour chacun ;</li>
				<li>de la façon dont le moteur énonce un écart au lieu de deviner ;</li>
				<li>d’une démarche qui combine analyses, vérifications manuelles et audit.</li>
			</ul>
			<p>
				Voir <a href="/conformance/automation-limits/">Ce que l’automatisation ne détecte pas</a>.
			</p>

			<h2>Comment le moteur est testé</h2>
			<p>
				Un outil qui juge vos pages devrait montrer comment il est jugé lui-même. Cette page donne les résultats sur les cas de test du W3C, l’évolution du temps d’analyse entre les versions, ce que ni l’un ni l’autre ne prouve, et les commandes pour les reproduire.
			</p>
			<p>
				Voir <a href="/conformance/engine-testing/">Comment le moteur est testé</a>.
			</p>
		</>
	);
}
