import React from "react";
import engine from "../data/engine.generated.json";

export function RulesIntroContent() {
	return (
		<>
			<p>
				Les {engine.composites} règles composites d’agrégation par critère de succès WCAG ne
				figurent pas ici. Ce ne sont pas des règles configurables individuellement : elles relèvent
				de la section <a href="/conformance/wcag-mapping/">Conformité</a>.
			</p>
			<p>
				La colonne Questions compte les questions qu’une règle peut laisser à une personne (
				<code>cantTell</code>). Chacune est accompagnée, sur la page de la règle, des étapes pour y
				répondre.
			</p>
			<p>
				Pour la distinction entre automatique et manuel, la structure des identifiants de règle et
				les facettes WCAG, consultez{" "}
				<a href="/rules/organization/">Organisation des règles</a>.
			</p>
		</>
	);
}
