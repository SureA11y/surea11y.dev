import React from "react";
import { DataTable } from "./design-system/data/DataTable.jsx";

const formatRows = [
	{ format: <code>JSON</code>, use: "Intégration, stockage et traitements propres", audience: "Développeurs et plateformes" },
	{ format: "HTML", use: "Revue humaine d’une analyse précise", audience: "QA et audit" },
	{ format: "SARIF", use: "Intégration avec les outils d’analyse de code", audience: "Équipes de développement et de sécurité" },
	{ format: "JUnit", use: "Vues de tests des tableaux de bord de CI", audience: "Équipes de développement et QA" },
	{ format: "EARL", use: "Interopérabilité et rapport d’implémentation ACT", audience: "Normes, recherche et conformité" },
];

export function ResultsReportsContent() {
	return (
		<>
			<p>
				Chaque analyse renvoie un unique objet JSON. Les quatre formats de rapport sont générés à
				partir de ce même objet, chacun pensé pour un lecteur différent. Choisissez celui qui
				convient à la personne qui va le lire.
			</p>
			<DataTable
				label="Formats de sortie"
				rowKey="format"
				columns={[
					{ key: "format", label: "Format" },
					{ key: "use", label: "Usage principal", wrap: true },
					{ key: "audience", label: "Public" },
				]}
				rows={formatRows}
			/>

			<h2>Schéma de sortie</h2>
			<p>
				Le contrat que renvoie chaque runner, et la source de tous les autres formats. À lire une
				fois si vous construisez quoi que ce soit sur un résultat brut. Il contient :
			</p>
			<ul>
				<li>une entrée par règle, y compris chaque <code>pass</code> et <code>notApplicable</code>, jamais une simple liste de violations ;</li>
				<li>le détail jusqu’à l’élément, et un code de motif pour tout ce qu’une règle n’a pas pu trancher ;</li>
				<li>pour chaque constat non tranché d’une règle de core, comment une personne y répond, et parfois de quel côté penchent les indices (une <em>tendance</em>) ;</li>
				<li>le résultat par critère WCAG ;</li>
				<li>les règles qu’une analyse n’a pas exécutées quand son budget de temps l’a interrompue, pour qu’elle ne passe jamais pour une analyse sans constat.</li>
			</ul>
			<p>
				Voir <a href="/results-reports/output-schema/">Schéma de sortie</a> pour la structure
				complète.
			</p>

			<h2>Rapport HTML</h2>
			<p>
				Le rapport à remettre à qui examine sans vouloir lire la sortie brute. Un seul fichier qui
				s’ouvre dans n’importe quel navigateur, sans serveur ni build :
			</p>
			<ul>
				<li>un résumé en langage clair, puis les échecs ;</li>
				<li>les questions, classées en échecs probables, réussites probables et celles que seule une personne peut juger, chacune avec ses étapes de vérification ;</li>
				<li>le résultat par critère WCAG, groupé par niveau, et ce qui reste à vérifier par une personne ;</li>
				<li>en dessous, un tableau complet où chercher.</li>
			</ul>
			<p>
				Voir <a href="/results-reports/html-report/">Rapport HTML</a>.
			</p>

			<h2>Rapport SARIF</h2>
			<p>
				Envoyez une analyse vers GitHub Code Scanning, ou tout tableau de bord qui lit le SARIF,
				sans écrire de convertisseur. Chaque constat a une empreinte stable fondée sur son contenu :
				un tableau de bord le suit d’un commit à l’autre, et une{" "}
				<a href="/conformance/baseline/">baseline</a> le filtre toujours. Un journal sans résultat
				signifie que rien n’a échoué ni ne demande d’examen parmi les vérifications exécutées ; ce
				n’est pas une déclaration de conformité. Voir{" "}
				<a href="/results-reports/sarif-report/">Rapport SARIF</a>.
			</p>

			<h2>Rapport JUnit</h2>
			<p>
				Placez les résultats d’accessibilité dans la vue de tests que votre CI a déjà, à côté de
				vos tests unitaires : GitLab, Azure DevOps, Jenkins, CircleCI. Chaque critère WCAG est une
				suite et chaque règle un test, si bien qu’un défaut répété sur une page est un seul test en
				échec.
			</p>
			<p>
				Un <code>cantTell</code> est un test ignoré, sauf si vous choisissez d’échouer sur
				ceux qui penchent vers <code>fail</code>. Une suite au vert signifie que les règles
				exécutées n’ont rien trouvé, pas que le critère est satisfait. Voir{" "}
				<a href="/results-reports/junit-report/">Rapport JUnit</a>.
			</p>

			<h2>Rapport EARL</h2>
			<p>
				Un rapport EARL du W3C en JSON-LD qui <strong>énonce le résultat de chaque règle, pas
				seulement les échecs</strong>. C’est le format que le groupe communautaire ACT Rules accepte
				pour les rapports d’implémentation : chacun peut donc examiner comment le moteur implémente
				chaque règle. Ce n’est ni une certification ni une preuve de conformité WCAG. Voir{" "}
				<a href="/results-reports/earl-report/">Rapport EARL</a>.
			</p>
		</>
	);
}
