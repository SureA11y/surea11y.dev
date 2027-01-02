import React from "react";
import engine from "../data/engine.generated.json";
import rules from "../data/rules.generated.json";
import { CodeBlock } from "./design-system/core/CodeBlock.jsx";
import { DataTable } from "./design-system/data/DataTable.jsx";

const core = "https://github.com/SureA11y/core/blob/main";
const report = "https://surea11y.github.io/act-report";

export function EngineTestingContent() {
	return (
		<>
			<p>
				surea11y est vérifié sur les cas de test du W3C, et sa vitesse est mesurée par rapport à ses versions précédentes. Cette page explique comment, avec quels résultats, et ce que cela ne prouve pas.
			</p>

			<h2 id="w3c-test-cases">Les cas de test du W3C</h2>
			<p>
				Le W3C publie les <a href="https://www.w3.org/WAI/standards-guidelines/act/rules/"><span lang="en">ACT Rules</span></a> : comment tester un problème d’accessibilité précis, avec des pages d’exemple et la bonne réponse pour chacune. surea11y a une règle équivalente pour 60 d’entre elles, et le W3C fournit 957 exemples.
			</p>
			<p>
				Chaque règle équivalente est exécutée sur tous ses exemples, deux fois : dans jsdom, comme l’utilisent la ligne de commande et les matchers de test, et dans Chromium, comme l’utilisent les paquets pour navigateur.
			</p>
			<DataTable
				minWidth="24rem"
				caption={"Résultats de core 1.22.1 sur les 957 exemples"}
				columns={[
					{ key: "what", label: "Ce qui n’a pas marché", rowHeader: true },
					{ key: "jsdom", label: "jsdom" },
					{ key: "chromium", label: "Chromium" },
				]}
				rows={[
					{ id: "false-positives", what: "Bons exemples mis en échec (faux positifs)", jsdom: "0", chromium: "0" },
					{ id: "not-flagged", what: "Mauvais exemples dont il ne dit rien", jsdom: "22", chromium: "17" },
				]}
			/>
			<p>
				La plupart des mauvais exemples dont il ne dit rien relèvent du jugement, par exemple savoir si un titre décrit le texte qui le suit. <a href={`${core}/docs/ACT_RULE_MAPPING.md`}><code>ACT_RULE_MAPPING.md</code></a> (sur GitHub, en anglais) les énumère tous avec la raison.
			</p>

			<h3 id="how-it-is-counted">Comment on compte</h3>
			<ul>
				<li><strong>Une règle à la fois.</strong> Chaque exemple est écrit pour une règle ACT : seule la règle équivalente est donc évaluée. Une autre règle peut échouer sur la même page pour un problème différent.</li>
				<li><strong>Une question n’est pas un échec.</strong> Quand une règle ne peut pas trancher, elle renvoie <code>cantTell</code>. ACT l’autorise. Sur un mauvais exemple, cela compte comme repéré, puisqu’une personne est invitée à regarder.</li>
				<li><strong>Deux exemples XML sont lus dans jsdom les deux fois.</strong> Chromium affiche une page à lui à leur place : il ne reste rien du W3C à analyser.</li>
				<li><strong>Un faux positif arrête une version.</strong> La vérification dans jsdom est exécutée avant la publication de chaque version, et un seul faux positif la bloque.</li>
			</ul>

			<h2 id="speed">Vitesse</h2>
			<p>
				Chaque version est mesurée dans Chromium par rapport à la précédente, sur les mêmes pages et à tour de rôle, pour qu’un ralentissement touche les deux. Core 1.22.0 a été mesuré sur dix grandes pages :
			</p>
			<ul>
				<li>Il a pris 2 à 5 % de temps en moins que 1.21.1.</li>
				<li>Il a pris 1,51 fois le temps de 1.8.0 sur la page qui utilise toutes les règles. Les règles vérifient plus de choses qu’à l’époque, et cela prend du temps.</li>
				<li>Core 1.22.1 prend le même temps que 1.22.0.</li>
			</ul>
			<p>
				Seules les versions de surea11y sont comparées. <a href={`${core}/docs/PERFORMANCE.md`}><code>PERFORMANCE.md</code></a> (sur GitHub, en anglais) donne la méthode et l’historique depuis 1.8.0.
			</p>

			<h2 id="what-this-does-not-show">Ce que cela ne montre pas</h2>
			<ul>
				<li><strong>Les vraies pages sont plus complexes.</strong> Les exemples du W3C sont petits, et les règles ont été développées avec eux. L’absence de faux positifs n’y est pas une promesse pour toutes les pages.</li>
				<li><strong>Toutes les règles ne sont pas couvertes.</strong> surea11y {engine.version} a {rules.length} règles, et beaucoup n’ont pas de règle ACT pour les vérifier. Celles-là reposent sur les tests propres à surea11y.</li>
				<li><strong>Vos temps seront différents.</strong> Ils dépendent de vos pages et de votre machine. Les pages mesurées sont grandes à dessein : les petites peuvent gagner moins.</li>
				<li><strong>Cela ne dit rien de la conformité.</strong> Voir <a href="/conformance/automation-limits/">Ce que l’automatisation ne détecte pas</a>.</li>
			</ul>

			<h2 id="check-it-yourself">Vérifiez par vous-même</h2>
			<p>
				Les deux vérifications sont dans le dépôt de core. Elles téléchargent les exemples du W3C : la première exécution prend donc un moment.
			</p>
			<CodeBlock
				lines={[
					"git clone https://github.com/SureA11y/core.git",
					"cd core",
					"npm ci",
					"node scripts/act-report.js",
					"",
					"npx playwright install chromium",
					"node scripts/act-report.js --runner=chromium",
				]}
			/>
			<p>
				Le résultat de chaque exemple est aussi publié, pour <a href={`${report}/act-report.jsonld`}>jsdom</a> et pour <a href={`${report}/act-report-browser.jsonld`}>Chromium</a>, sous forme de rapports <a href="/results-reports/earl-report/">EARL</a>. Ils sont refaits chaque semaine à partir de la dernière version sur npm.
			</p>
			<p>
				Vous avez trouvé une page où surea11y met en échec quelque chose de correct ? <a href="https://github.com/SureA11y/core/issues">Signalez-le sur GitHub</a>.
			</p>
		</>
	);
}
