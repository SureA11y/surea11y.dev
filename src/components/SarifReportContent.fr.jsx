import React from "react";
import { CodeBlock } from "./design-system/core/CodeBlock.jsx";
import { DataTable } from "./design-system/data/DataTable.jsx";

const core = "https://github.com/SureA11y/core/blob/main";

const sarifLevelRows = [
	{ id: "fail", outcome: <code>fail</code>, level: <code>error</code>, meaning: "Violation déterministe : le cas qui bloque la CI." },
	{ id: "cantTell", outcome: <code>cantTell</code>, level: <code>warning</code>, meaning: "Nécessite une revue humaine. Signalé, mais ne devrait pas à lui seul bloquer un build." },
	{ id: "leanFail", outcome: <><code>cantTell</code> penchant vers <code>fail</code>, avec <code>leanFailAs: 'error'</code></>, level: <code>error</code>, meaning: <>Non tranché, mais les indices de la page pointent vers un échec (<a href="/results-reports/output-schema/#leans"><code>lean</code></a>). Un contrôle qui bloque sur les erreurs le compte.</> },
];

const sarifFieldRows = [
	{ id: "ruleId", field: <code>results[].ruleId</code>, source: <code>checksResults[i].ruleId</code> },
	{ id: "message", field: <code>results[].message.text</code>, source: <><code>occurrence.summary</code> + <code>occurrence.hint</code>. Une occurrence sans résumé (celle d’une règle personnalisée, par exemple) utilise le titre de la règle, ou son id : GitHub rejette un résultat dont le texte est vide. Les étapes d’un constat non tranché suivent après une ligne vide : <code>How to check:</code>, les étapes numérotées, puis <code>Passes when:</code> et <code>Fails when:</code>. Une alerte dit ainsi comment y répondre.</> },
	{ id: "howToCheck", field: <code>results[].properties.howToCheck</code>, source: <>Les étapes d’un constat non tranché, <code>{"{ steps, passWhen, failWhen }"}</code>, telles que les donne <a href="/results-reports/output-schema/#how-to-check"><code>occurrence.howToCheck</code></a>. Dans Node, un résultat qui arrive sans elles, comme celui d’un binding, les reçoit. L’option <code>packs</code> (les packs que l’analyse a exécutés) ajoute celles propres à une règle de pack. Comme la tendance, elles ne font pas partie de l’identité du constat.</> },
	{ id: "uri", field: <code>results[].locations[].physicalLocation.artifactLocation.uri</code>, source: <>La cible analysée. Voir <a href="#sarif-locations">Emplacements</a> ci-dessous.</> },
	{ id: "fqn", field: <code>results[].locations[].logicalLocations[].fullyQualifiedName</code>, source: <>L’emplacement de l’élément, avec <code>kind: "element"</code>, lorsque <code>occurrence.selector</code> est une chaîne non vide. Hors d’un arbre shadow, c’est le sélecteur. Dans un arbre shadow, ce sont les sélecteurs des shadow hosts, puis celui de l’élément, joints par <code>{" >>> "}</code> : <code>{"html > body > main > x-card >>> button"}</code>. La ligne <code>selector:</code> de JUnit et le rapport HTML affichent le même texte.</> },
	{
		id: "fingerprint",
		field: <code>results[].partialFingerprints["surea11y/violation/v2"]</code>,
		source: (
			<>
				Le condensé SHA-256, en 64 chiffres hexadécimaux, de la clé d’identité{" "}
				<code>ruleId + reasonCode + html</code> qu’utilise{" "}
				<a href="/conformance/baseline/">Baseline / allowlist</a> (<code>computeBaselineKey</code>).
				Un constat sans balisage, comme avec <code>output.includeHtml: false</code>, utilise{" "}
				<code>selector</code> à la place de <code>html</code>. L’empreinte repose sur le contenu,
				pas sur la position : le même constat reçoit le même condensé dans chaque rapport. Voir{" "}
				<a href="#fingerprint-changes">Quand une empreinte change</a>.
			</>
		),
	},
	{
		id: "lineHash",
		field: <code>results[].partialFingerprints.primaryLocationLineHash</code>,
		source: (
			<>
				Les 16 premiers chiffres hexadécimaux du condensé et un compteur,{" "}
				<code>&lt;16 hex digits&gt;:&lt;n&gt;</code> (inchangé par rapport à avant{" "}
				<code>v2</code>). <code>n</code> compte un constat répété sur la page (le même composant
				défectueux deux fois). <span lang="en">GitHub Code Scanning</span> fait correspondre les
				alertes d’un envoi à l’autre sur ce seul champ. Un constat issu du DOM n’a pas de ligne que
				l’action d’envoi de GitHub pourrait hacher. Sans ce champ, les alertes étaient mises en
				correspondance par position, et corriger un constat pouvait fermer l’alerte d’un autre.
			</>
		),
	},
	{ id: "props", field: <><code>results[].properties.severity</code> / <code>.severityBasis</code> / <code>.confidence</code> / <code>.reasonCode</code> / <code>.html</code></>, source: <>La <code>severity</code> propre du constat si sa règle attribue une gravité à chacun de ses constats, sinon celle de sa règle, avec son <code>severityBasis</code> (<code>key</code> et <code>why</code>) s’il en a un. Puis la <code>confidence</code> de la règle, plus le <code>reasonCode</code> et l’extrait <code>html</code> sur lesquels repose l’empreinte ci-dessus. À titre informatif, hors du schéma propre à SARIF.</> },
	{ id: "tags", field: <code>tool.driver.rules[].properties.tags</code>, source: <><code>accessibility</code>, <code>automatic</code> ou <code>manual</code>, un tag <code>wcag-&lt;SC&gt;</code> par critère, un tag <code>en301549-&lt;clause&gt;</code> par clause, puis les <code>meta.tags</code> de la règle elle-même. Voir <a href="#rule-tags">Tags des règles</a>.</> },
	{ id: "helpUri", field: <code>tool.driver.rules[].helpUri</code>, source: <><code>meta.helpUrl</code>, le lien d’aide de la règle, quand c’est une URL <code>http(s)</code> absolue. Sinon, le document Understanding du premier critère WCAG auquel la règle est associée. Absent pour une règle qui n’a ni l’un ni l’autre. Ce n’est le cas d’aucune règle intégrée : une règle associée à aucun critère renvoie à sa section du catalogue des règles.</> },
	{ id: "toolVersion", field: <code>tool.driver.version</code>, source: <>L’option <code>toolVersion</code>, si elle est fournie (un outil qui enveloppe le moteur passe la sienne). Sinon <code>engine.version</code>, la version du moteur qui a produit le résultat. <code>"0.0.0"</code> seulement pour un résultat qui n’en a pas (issu d’une version antérieure à 1.10.0) ou dont l’<code>engine.version</code> n’est pas une chaîne.</> },
	{ id: "category", field: <code>runs[0].automationDetails.id</code>, source: <>L’option <code>category</code>, avec un <code>/</code> final ajouté s’il n’y en a pas : GitHub lit tout ce qui précède la dernière barre oblique comme la catégorie. Absent lorsqu’aucune catégorie n’est fournie. Voir <a href="#scanning-at-several-viewport-widths">Analyser à plusieurs largeurs de viewport</a>.</> },
	{ id: "extensions", field: <code>tool.extensions</code>, source: <>Présent uniquement quand l’analyse s’est exécutée avec des packs (<code>engine.packs</code>). Chaque pack est un composant de l’outil, <code>{"{ name, version }"}</code> (<code>{'{ "name": "@surea11y/pack-en301549", "version": "1.5.0" }'}</code>), triés par nom, depuis chaque frame d’un résultat multi-frames. Un tableau de bord sait ainsi quel pack et quelle version ont jugé les règles ajoutées par un pack. Core 1.18.0 et ultérieur.</> },
	{ id: "runProps", field: <code>runs[0].properties</code>, source: <>La cible de conformité de l’exécution, les règles optionnelles, les packs et les conditions de rendu, issus de l’<code>engine</code> du résultat. Voir <a href="#run-properties">Propriétés de l’exécution</a>.</> },
];

const sarifOptionRows = [
	{ id: "toolVersion", option: <code>toolVersion</code>, def: <code>engine.version</code>, effect: <><code>tool.driver.version</code>, pour un outil qui enveloppe le moteur.</> },
	{ id: "informationUri", option: <code>informationUri</code>, def: <code>'https://github.com/SureA11y/core'</code>, effect: <><code>tool.driver.informationUri</code>, la page d’accueil de l’outil.</> },
	{ id: "baselineEntries", option: <code>baselineEntries</code>, def: "aucune", effect: <>Le fichier de baseline tel qu’enregistré (son <code>JSON.parse</code>) ou sa liste <code>entries</code> ; voir <a href="/conformance/baseline/#file-format">Format du fichier</a>. Les occurrences <code>fail</code> qui y sont enregistrées sont omises, comme avec <code>--baseline</code> (voir ci-dessous). Une entrée écrite par la version mineure précédente, sous un code de raison qui a changé depuis, correspond toujours au constat sous son nouveau code. Voir <a href="/conformance/baseline/#upgrading">Mettre à jour</a>.</> },
	{ id: "allowProfilesNotRun", option: <code>allowProfilesNotRun</code>, def: <code>false</code>, effect: <>Une analyse de <a href="/configuration/engine-options/#several-profiles">plusieurs profils</a> qui en a exécuté moins qu’elle n’en demandait (<code>engine.profilesNotRun</code>) a vérifié moins que ce qui lui était demandé. Chaque profil non exécuté est une notification <code>error</code>, et l’invocation n’est pas <code>executionSuccessful</code>. <code>true</code> en fait des avertissements. Lue comme <code>leanFailWcagOnly</code>. Core 1.15.0 et ultérieur.</> },
	{ id: "category", option: <code>category</code>, def: "aucune", effect: <><code>runs[0].automationDetails.id</code>. Voir <a href="#scanning-at-several-viewport-widths">Analyser à plusieurs largeurs de viewport</a>.</> },
	{ id: "leanFailAs", option: <code>leanFailAs</code>, def: <code>'warning'</code>, effect: <><code>'error'</code> signale au niveau <code>error</code> un constat <code>cantTell</code> dont la tendance pointe vers l’échec, si bien qu’un build bloqué sur les erreurs échoue aussi sur les échecs probables. La valeur est lue quelle que soit la casse ; toute autre valeur lève une <code>TypeError</code>. Les règles de bonne pratique comptent aussi. Une telle règle, associée à aucun critère WCAG, n’échoue jamais, et les faits qu’elle constate penchent vers l’échec sans condition : un niveau de titre sauté (<code>heading-order</code>) devient donc une <code>error</code>. Le constat d’une règle dont chaque critère est hors de la cible de l’analyse reste une <code>note</code>. Un constat qui penche vers l’échec et a une entrée marquée <code>lean: 'fail'</code> dans <code>baselineEntries</code> reste un <code>warning</code>.</> },
	{ id: "leanFailWcagOnly", option: <code>leanFailWcagOnly</code>, def: <code>false</code>, effect: <>Avec <code>leanFailAs: 'error'</code>, <code>true</code> ne relève que les constats des règles associées à un critère WCAG de la cible de l’analyse. Les tendances des règles de bonne pratique restent au niveau <code>warning</code>. Donnée comme l’écrit une ligne de commande ou une variable d’environnement (<code>'true'</code>, <code>'false'</code>, <code>'1'</code>, <code>'0'</code>, <code>1</code>, <code>0</code>), elle est lue comme telle, avec un avertissement. Toute autre chaîne ou tout autre nombre est ignoré avec un avertissement. Une valeur illisible (un <code>BigInt</code>, un objet) lève une <code>TypeError</code>, tout comme ce qui n’est ni <code>true</code> ni <code>false</code> avec <code>strictOptions</code>. <code>leaningFailures(result, {"{ wcagOnly }"})</code>, de <code>@surea11y/core</code>, liste les constats que ces deux options relèvent, avant la baseline.</> },
	{ id: "strictOptions", option: <code>strictOptions</code>, def: <code>false</code>, effect: <><code>true</code> (ou <code>'true'</code>, <code>'1'</code>, <code>1</code>) fait qu’un interrupteur donné autrement que <code>true</code> ou <code>false</code> lève une <code>TypeError</code>, comme le fait <a href="/configuration/engine-options/#catching-mistakes-in-the-options-strictoptions"><code>engineOptions.strictOptions</code></a> pour une analyse. Core 1.18.0 et ultérieur.</> },
	{ id: "packs", option: <code>packs</code>, def: "aucune", effect: <>Les packs que l’analyse a exécutés (<code>engineOptions.packs</code>). Dans Node, les constats non tranchés d’une règle de pack portent les étapes de son propre <code>meta.review</code> (<code>properties.howToCheck</code>).</> },
];

export function SarifReportContent() {
	return (
		<>
			<p>
				<code>--sarif &lt;path&gt;</code> écrit un journal{" "}
				<a href="https://docs.oasis-open.org/sarif/sarif/v2.1.0/sarif-v2.1.0.html">SARIF 2.1.0</a>.
				C’est le format standard que lisent <span lang="en">GitHub Code Scanning</span> et les autres
				tableaux de bord SARIF. Écrivez-le à la place du résultat brut du moteur produit par{" "}
				<code>--json</code>, ou en plus de celui-ci.
			</p>
			<CodeBlock lines={[{ text: "surea11y scan ./dist/index.html --sarif results.sarif", command: true }]} />
			<p>
				Pour un workflow <span lang="en">GitHub Actions</span> prêt à copier qui lance une analyse
				et envoie <code>results.sarif</code> vers l’onglet « <span lang="en">Security</span> »,
				voir <a href="/configuration/ci-integration/">Intégration CI</a>.
			</p>

			<h2>Pourquoi un format distinct de <code>--json</code></h2>
			<p>
				Le résultat brut de <code>--json</code> est le contrat propre à ce moteur, versionné et
				stable selon <a href={`${core}/docs/API_STABILITY.md`}><code>API_STABILITY.md</code></a>{" "}
				(sur GitHub, en anglais). Voir <a href="/results-reports/output-schema/">Schéma de sortie</a>.
				SARIF est un contrat différent, défini en dehors de ce projet et conçu pour les tableaux de
				bord d’analyse de code.
			</p>
			<p>
				Une entrée de <code>checksResults[]</code> et un <code>result</code> SARIF ne se
				correspondent pas un à un. Donc{" "}
				<strong>il s’agit d’une véritable conversion, pas d’une simple re-sérialisation</strong>.
			</p>

			<h2>Ce qui devient un résultat SARIF</h2>
			<p>
				<strong>Seules les occurrences <code>fail</code> et <code>cantTell</code> produisent des résultats SARIF</strong>,
				la même approche « violations uniquement » que le{" "}
				<a href="/results-reports/html-report/">rapport HTML</a>.{" "}
				<strong>Un journal sans résultat indique donc que rien n’a échoué ni ne demande de revue
				parmi les vérifications exécutées.</strong> Il ne dit pas ce qui a été vérifié, et ce n’est
				pas une déclaration de conformité. Conservez le résultat JSON pour cela.
			</p>

			<h3>Notifications</h3>
			<p>
				Un consommateur traite chaque résultat comme une alerte. Ce qui n’a rien jugé ne devient
				donc jamais un résultat, mais n’est pas abandonné pour autant. C’est une notification dans{" "}
				<code>runs[0].invocations[0].toolExecutionNotifications</code>.{" "}
				<strong>Cela évite qu’un pipeline uniquement SARIF interprète le silence comme un
				certificat de bonne santé.</strong>
			</p>
			<p>
				Une vérification <code>notApplicable</code> n’est pas toujours vide. Une règle de pack ou
				personnalisée peut joindre une occurrence expliquant pourquoi elle n’avait rien à juger. Les
				règles de core n’en joignent aucune (depuis la 1.16.0). « Ceci n’a pas été évalué » n’est
				pas une alerte : cela devient une notification de niveau <code>note</code>, qui indique la
				règle dont elle provient dans <code>associatedRule.id</code> :
			</p>
			<CodeBlock
				lang="json"
				lines={[
					'"invocations": [',
					"  {",
					'    "executionSuccessful": true,',
					'    "toolExecutionNotifications": [',
					"      {",
					'        "level": "note",',
					'        "message": { "text": "No form on this page could be checked: each is inside a closed shadow root." },',
					'        "associatedRule": { "id": "acme-form-review" }',
					"      }",
					"    ]",
					"  }",
					"]",
				]}
			/>
			<p>
				Les règles de contraste de core n’ont pas besoin de notice pour cela : un texte dont le
				contraste n’a pas pu être calculé est un résultat de <code>contrast-computable</code>.
			</p>
			<p>
				Le bloc n’est émis que s’il y a quelque chose à signaler. Une exécution sans rien à
				rapporter n’a aucune clé <code>invocations</code>, et une règle qui a réussi n’écrit aucune
				notification.
			</p>
			<p>
				Une règle qui ne s’est pas terminée n’a rien jugé non plus : elle a levé une exception, elle
				est donc <code>cantTell</code> sans occurrence et avec une <code>error</code>. Ce n’est pas
				un résultat. C’est une notification de niveau <code>error</code> dans la même liste,{" "}
				<code>"The rule &lt;id&gt; did not complete: &lt;error&gt;"</code>, qui nomme la règle dans{" "}
				<code>associatedRule.id</code>. Le trou dans la couverture ne se lit donc pas comme une
				réussite.
			</p>
			<p id="capped-occurrences">
				Une règle dont{" "}
				<a href="/configuration/engine-options/#a-cap-on-occurrences-outputmaxoccurrencesperrule"><code>engineOptions.output.maxOccurrencesPerRule</code></a>{" "}
				a laissé une partie des occurrences hors du résultat reçoit une notification de niveau{" "}
				<code>note</code> :{" "}
				<code>"+&lt;n&gt; more occurrences of the rule &lt;id&gt; not listed: output.maxOccurrencesPerRule kept &lt;k&gt;"</code>.
				Core 1.18.0 et ultérieur.
			</p>
			<p>
				Un échec laissé de côté ne peut pas être comparé à <code>baselineEntries</code>. Quand la
				baseline connaissait chaque échec conservé, la règle reçoit donc un résultat{" "}
				<code>error</code> pour ceux laissés de côté : code de raison{" "}
				<code>OCCURRENCES_OMITTED</code>, situé sur la page. Une analyse plafonnée ne se lit jamais
				comme sans constat.
			</p>
			<p id="rules-not-run">
				Une règle que le budget de temps de l’analyse a laissée sans la démarrer
				(<code>notRun</code>, voir{" "}
				<a href="/configuration/engine-options/#a-time-budget-timebudgetms">Un budget de
				temps</a>) n’a rien vérifié non plus. C’est une notification de niveau <code>error</code>,{" "}
				<code>"The rule &lt;id&gt; was not run: the scan reached its time budget of &lt;n&gt; ms first, so it checked nothing"</code>,
				qui nomme la règle dans <code>associatedRule.id</code>. L’invocation n’est pas{" "}
				<code>executionSuccessful</code>. Core 1.18.0 et ultérieur.
			</p>
			<p>
				Dans une analyse de plusieurs profils, un profil que le budget a laissé sans le démarrer
				(<code>engine.profilesNotRun</code>, raison <code>timeBudget</code>) est aussi de niveau{" "}
				<code>error</code>, quoi que dise <code>allowProfilesNotRun</code>.
			</p>

			<h3>Niveaux</h3>
			<DataTable
				label="Résultats du moteur en niveaux SARIF"
				rowKey="id"
				columns={[
					{ key: "outcome", label: "Résultat du moteur", width: "22%" },
					{ key: "level", label: "Niveau SARIF", width: "18%" },
					{ key: "meaning", label: "Signification", wrap: true },
				]}
				rows={sarifLevelRows}
			/>
			<p>
				Un constat non tranché qui a une tendance la porte dans <code>properties.lean</code>, quel
				que soit le niveau auquel il est signalé :{" "}
				<code>{'{ "toward": "fail", "why": "The heading skips a level after the one before it." }'}</code>.
				Lorsque la tendance en a, elle porte aussi :
			</p>
			<dl>
				<dt><code>caution</code></dt>
				<dd>Ce qui pourrait rendre la tendance fausse (<code>"A layout table can also hold numbers."</code>).</dd>
				<dt><code>measured</code></dt>
				<dd>
					La fréquence à laquelle la tendance a eu raison
					(<code>{'{ "agreed": 47, "cases": 50, "corpus": "…", "coreVersion": "…" }'}</code>), une
					fois qu’elle a été comptée sur cinq cas. Ce n’est encore le cas d’aucune.
				</dd>
			</dl>
			<p>
				Une alerte montre ainsi ce que le <a href="/results-reports/html-report/">rapport HTML</a>{" "}
				montre à côté de la tendance. Ses clés <code>signals</code> et <code>i18n</code> restent dans
				le résultat de l’analyse.
			</p>
			<p id="outside-the-target">
				Une règle dont chaque critère WCAG est hors de la cible de l’analyse s’exécute quand même.
				C’est le cas d’une règle AAA sous <code>engineOptions.wcagLevel: 'AA'</code>, ou de{" "}
				<code>duplicate-id</code> sous WCAG 2.2 : les critères que l’analyse a écartés de{" "}
				<code>rulesResults</code>, comme pour les tags <code>wcag-&lt;SC&gt;</code>. Ses constats{" "}
				<code>fail</code> et <code>cantTell</code> restent des résultats, au niveau{" "}
				<code>note</code>. Ils sont visibles sans faire échouer un build limité à la cible. Chacun
				en donne la raison dans <code>properties.outsideTarget</code> :{" "}
				<code>{'{ "criteria": ["1.4.6"], "target": "WCAG 2.2 AA" }'}</code>.
			</p>
			<p>
				Chaque règle exécutée est listée une fois dans <code>runs[0].tool.driver.rules</code>,
				qu’elle ait produit un résultat ou non. Son <code>defaultConfiguration.level</code> vient du{" "}
				<code>type</code> de la règle : <code>automatic</code> (peut renvoyer fail) →{" "}
				<code>error</code>, <code>manual</code> (jamais <code>fail</code>) → <code>warning</code>.
			</p>
			<p>
				Dans un résultat enregistré, un id de règle qui n’est pas une chaîne est écrit sous forme de
				texte. Une vérification sans id de règle ne nomme aucune règle et elle est omise, comme JUnit
				et EARL l’omettent.
			</p>

			<h2 id="field-mapping">Correspondance des champs</h2>
			<DataTable
				label="Correspondance des champs SARIF"
				rowKey="id"
				columns={[
					{ key: "field", label: "Champ SARIF", width: "36%", wrap: true },
					{ key: "source", label: "Source", wrap: true },
				]}
				rows={sarifFieldRows}
			/>
			<p>
				Un résultat compact (<code>engineOptions.output.detail: 'findings'</code>, voir{" "}
				<a href="/results-reports/output-schema/#top-level-result">Schéma de sortie</a>) est lu
				comme le résultat complet qu’il représente ; il est donc rapporté de la même façon. Un
				résultat dont la liste <code>standards</code> est absente ou endommagée reçoit quand même
				un tag pour chaque norme que nomment ses règles.
			</p>

			<h3 id="rule-tags">Tags des règles</h3>
			<p>
				<code>tool.driver.rules[].properties.tags</code> contient, dans cet ordre :
			</p>
			<ul>
				<li><code>accessibility</code> ;</li>
				<li><code>automatic</code> ou <code>manual</code> ;</li>
				<li>un tag <code>wcag-&lt;SC&gt;</code> par critère de succès WCAG présent dans <code>meta.normativeMappings</code> que le niveau et la version WCAG de l’analyse conservent ;</li>
				<li>un tag <code>en301549-&lt;clause&gt;</code> par clause d’EN 301 549 que porte le résultat, p. ex. <code>en301549-9.1.1.1</code> (seulement quand l’analyse les a demandées, voir <a href="/configuration/engine-options/#other-standards-mappings">Autres normes</a>) ;</li>
				<li>les <code>meta.tags</code> de la règle elle-même, y compris ceux d’une règle personnalisée, sans les tags internes du moteur ni les tags de critère que les tags <code>wcag-&lt;SC&gt;</code> donnent déjà.</li>
			</ul>
			<p>
				Un critère que l’analyse a écarté de <code>rulesResults</code> à cause de son niveau ou de
				sa version ne reçoit pas de tag. C’est le cas d’un critère AAA sous{" "}
				<code>engineOptions.wcagLevel: 'AA'</code>, ou de 4.1.1 quand{" "}
				<code>{"includeRuleIds: ['duplicate-id']"}</code> s’est exécuté sous WCAG 2.2.
			</p>
			<p>
				Un critère que l’analyse signale garde son tag, comme une agrégation nommée par son id
				au-dessus du niveau. De même pour chaque critère d’un résultat qui n’enregistre ni{" "}
				<code>engine.wcagLevel</code> ni <code>engine.wcagVersion</code>. Les entrées de documents
				Understanding n’ont pas de tag.
			</p>
			<p>
				La règle reste, et ses résultats aussi, en notes quand chaque critère auquel elle est
				associée est écarté. Voir{" "}
				<a href="#outside-the-target">les règles hors de la cible</a>.
			</p>
			<p>
				Les numéros de clause d’EN 301 549 sont les mêmes dans toutes les versions qui les
				contiennent : le tag ne porte donc pas de version. La norme ou la liste de contrôle d’un pack
				reçoit des tags de la même façon, sous sa propre clé. L’id d’un point de la liste de
				contrôle, <code>acme-images</code>, est son propre tag.
			</p>

			<h3 id="run-properties">Propriétés de l’exécution</h3>
			<p>
				<code>runs[0].properties</code> copie ces champs depuis l’<code>engine</code> du résultat.
				Ils enregistrent la cible de conformité utilisée par l’exécution : un tableau de bord
				distingue ainsi une exécution WCAG 2.1 d’une exécution 2.2, et une exécution AA d’une
				exécution à tous les niveaux. Omis pour les résultats de versions antérieures à ces champs.
			</p>
			<dl>
				<dt><code>wcagVersion</code>, <code>wcagLevel</code></dt>
				<dd>La version et le niveau WCAG. <code>wcagLevel</code> est présent quand l’analyse avait un niveau : <code>engineOptions.wcagLevel</code>, ou celui que donne sa sélection.</dd>
				<dt><code>profile</code></dt>
				<dd>Le profil ; le premier, pour une analyse de plusieurs profils.</dd>
				<dt><code>profiles</code></dt>
				<dd>Une analyse de plusieurs profils uniquement : chaque profil qu’elle a exécuté (<code>engine.profiles</code>).</dd>
				<dt><code>optInRules</code></dt>
				<dd>Les tags de règles optionnelles que l’analyse a ajoutés au-delà de sa cible, s’il y en a.</dd>
				<dt><code>packs</code></dt>
				<dd>Quand l’analyse s’est exécutée avec des packs : <code>engine.packs</code>, chacun sous la forme <code>name@version</code>.</dd>
				<dt><code>environment</code></dt>
				<dd>
					Une copie de <code>engine.environment</code>, les conditions dans lesquelles la page a
					été rendue : <code>layout</code>, <code>viewport</code>, <code>devicePixelRatio</code>,{" "}
					<code>colorScheme</code>, <code>forcedColors</code>, <code>fonts</code> et tout autre
					champ qu’il contient, y compris ceux des hooks. Voir{" "}
					<a href="/results-reports/output-schema/#top-level-result">Schéma de sortie</a>.
				</dd>
			</dl>

			<h3 id="fingerprint-changes">Quand une empreinte change</h3>
			<p>
				<strong>Un constat dont le code de raison change reçoit un autre condensé.</strong> Son
				alerte <span lang="en">Code Scanning</span> se ferme une fois, et le constat revient comme
				nouveau. Voir <a href="/conformance/baseline/">Baseline / allowlist</a>. Versions qui ont
				changé les empreintes :
			</p>
			<ul>
				<li>
					Si vous venez de core 1.8 ou d’une version antérieure, d’avant{" "}
					<code>primaryLocationLineHash</code> : le premier envoi ferme les alertes existantes et
					les rouvre comme nouvelles, une seule fois. Une alerte ignorée dans GitHub doit l’être à
					nouveau.
				</li>
				<li>
					Avant la 1.11, <code>surea11y/violation/v1</code> contenait la clé elle-même. Un outil
					qui lisait <code>v1</code> voit chaque constat comme nouveau, une seule fois.
				</li>
				<li>
					En 1.14, les constats des dix-sept règles qui ont commencé à donner un code, et ceux des
					codes scindés selon leur cause, ont reçu un autre condensé.
				</li>
				<li>
					En 1.18, un constat sans balisage est identifié par son sélecteur. Auparavant, tous ces
					constats d’une même règle et d’un même code de raison partageaient un condensé.
				</li>
				<li>
					En 1.18 aussi, le condensé change une fois pour un constat dont le balisage contient un
					nom de classe avec une espace insécable, ou une balise ouvrante coupée par la limite de
					l’extrait.
				</li>
			</ul>

			<h2 id="sarif-locations">Emplacements</h2>
			<p>
				Une analyse fondée sur le DOM n’a pas de ligne ni de colonne à rapporter. Donc{" "}
				<code>physicalLocation.artifactLocation.uri</code> est la cible analysée elle-même, et non
				une position dans un fichier source :
			</p>
			<dl>
				<dt>Analyse de fichiers locaux</dt>
				<dd>
					Un fichier situé dans le répertoire de travail courant devient un chemin relatif à
					celui-ci, avec des barres obliques et chaque segment encodé en pourcentage
					(<code>build%20out/index.html</code>). S’il correspond à un vrai fichier de votre dépôt,{" "}
					<span lang="en">GitHub Code Scanning</span> peut afficher le résultat sous forme
					d’annotation en ligne.
				</dd>
				<dd>
					Un fichier situé hors du répertoire de travail devient une URL <code>file:</code>{" "}
					absolue. Ce n’est pas un chemin relatif qui sort du dépôt avec <code>../</code>, qu’un
					consommateur ne pourrait pas résoudre.
				</dd>
				<dt>Analyse d’URL</dt>
				<dd>
					L’URL analysée elle-même. <span lang="en">GitHub Code Scanning</span> liste quand même le
					résultat, mais ne peut pas associer une annotation en ligne à une URL qui n’est pas un
					fichier du dépôt. Cela tient à la façon dont SARIF et{" "}
					<span lang="en">Code Scanning</span> rattachent les résultats au code source ; ce n’est
					pas une limite de surea11y.
				</dd>
				<dd>
					Pour avoir des annotations en ligne, analysez le fichier HTML rendu (un artefact de
					build, par exemple) plutôt qu’une URL en direct.
				</dd>
				<dd>
					L’URL est écrite telle qu’un analyseur d’URL la sérialise : ce qu’une URI ne peut pas
					contenir est encodé en pourcentage (<code>https://example.test/a%20b</code>).
				</dd>
				<dt>Autres cibles</dt>
				<dd>
					Un résultat dont l’<code>url</code> n’est pas une URL, comme le chemin sous lequel une
					page a été analysée (<code>runDomRulesInPage('dist/my page.html', …)</code>), devient un
					chemin relatif. Il prend des barres obliques et chaque segment est encodé en pourcentage
					(<code>dist/my%20page.html</code>). Un chemin Windows devient une URL <code>file:</code>{" "}
					absolue.
				</dd>
				<dd>
					Un résultat sans <code>url</code>, ou dont l’<code>url</code> n’est pas une chaîne, est
					situé à <code>about:blank</code>.
				</dd>
			</dl>
			<p>
				L’emplacement de l’élément est aussi transmis comme{" "}
				<code>logicalLocations[].fullyQualifiedName</code> : son sélecteur, précédé des sélecteurs
				de ses shadow hosts et de <code>{" >>> "}</code> lorsqu’il est dans un arbre shadow. Un
				consommateur qui lit les emplacements logiques sait ainsi quel élément est concerné, même
				sans emplacement physique exploitable.
			</p>

			<h2 id="cross-frame-results">Résultats multi-frames</h2>
			<p>
				Un résultat de <code>runa11yCoreAcrossFrames</code>, ou d’une analyse{" "}
				<code>.frames(true)</code> d’un binding, forme une seule exécution : les constats de chaque
				frame en sont des résultats. Voir{" "}
				<a href="/results-reports/output-schema/#cross-frame-result">Schéma de sortie</a>.
			</p>
			<p>
				Un constat situé dans un frame est localisé dans le document de ce frame
				(<code>artifactLocation.uri</code> est l’URL du frame). Il porte le chemin du frame dans{" "}
				<code>properties.frame</code> :
			</p>
			<CodeBlock
				lang="json"
				lines={[
					'"properties": {',
					'  "severity": "serious",',
					'  "confidence": "high",',
					'  "reasonCode": "DEFAULT",',
					'  "html": "<img src=\\"card.png\\">",',
					'  "frame": ["#checkout"]',
					"}",
				]}
			/>
			<p>
				Le chemin fait aussi partie de l’identité du constat (<code>partialFingerprints</code>). Le
				même défaut dans la page et dans un frame, ou dans deux frames, donne donc deux alertes.
			</p>
			<p>
				Un frame qui n’a pas répondu (pas de responder, ou délai dépassé) est une notification de
				niveau <code>warning</code>, puisque rien n’y a été vérifié :{" "}
				<code>"The frame #ads (https://ads.example/) was not scanned: &lt;error&gt;"</code>.
			</p>

			<h2 id="scanning-at-several-viewport-widths">Analyser à plusieurs largeurs de viewport</h2>
			<p>
				Une règle qui dépend de la mise en page peut échouer à une largeur de viewport et réussir à
				une autre (voir <a href="/help/known-limitations/">Limites connues</a>). Une page analysée à
				deux largeurs correspond donc à deux analyses, pas à une seule. Donnez à chacune sa propre
				catégorie :
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"const { renderSarifReport } = require('@surea11y/core/sarif');",
					"",
					"for (const width of [390, 1280]) {",
					"  // ...scan the page at this width into `result`...",
					"  fs.writeFileSync(`a11y-${width}.sarif`, renderSarifReport(result, { category: `a11y-${width}` }));",
					"}",
				]}
			/>
			<p>
				Puis envoyez chaque fichier séparément. <span lang="en">GitHub Code Scanning</span> traite
				chaque catégorie comme une analyse à part entière.
			</p>
			<p>
				Au sein d’une même catégorie, un envoi ultérieur remplace le précédent, et une alerte qui
				n’y figure plus est fermée. Deux largeurs envoyées sous la même catégorie ouvriraient et
				fermeraient à chaque exécution une alerte propre à une largeur. GitHub rejette aussi un
				fichier SARIF unique contenant deux exécutions du même outil et de la même catégorie.
			</p>
			<p>
				<code>github/codeql-action/upload-sarif</code> a une entrée <code>category</code> qui joue
				le même rôle lorsque le fichier n’en porte pas.
			</p>
			<p>
				L’identité du constat n’inclut pas le viewport, et n’en a pas besoin. Le même élément avec
				le même défaut est le même constat à n’importe quelle largeur ; c’est la catégorie qui
				sépare les analyses. <code>runs[0].properties.environment</code> enregistre le viewport
				utilisé par chaque exécution.
			</p>

			<h2 id="options">Options</h2>
			<p>
				<code>renderSarifReport(result, options)</code>, de <code>@surea11y/core/sarif</code>,
				renvoie le journal sous forme de texte JSON. Elle accepte :
			</p>
			<DataTable
				label="Options de renderSarifReport"
				rowKey="id"
				columns={[
					{ key: "option", label: "Option", width: "22%" },
					{ key: "def", label: "Par défaut", width: "30%", wrap: true },
					{ key: "effect", label: "Effet", wrap: true },
				]}
				rows={sarifOptionRows}
			/>
			<p>
				Des options <code>null</code> valent absence d’options. Une clé que le rapport ne lit pas
				peut ressembler à une faute de frappe d’une clé qu’il lit (<code>categroy</code>, ou{" "}
				<code>baseline</code> pour <code>baselineEntries</code>). Elle est ignorée avec un{" "}
				<code>console.warn</code> qui nomme l’option voulue, comme une analyse le signale pour{" "}
				<code>engineOptions</code>.
			</p>

			<h2>Combiner avec <code>--baseline</code></h2>
			<p>
				Un consommateur SARIF générique n’a pas de notion propre de « connu, ne pas bloquer
				dessus ». La seule façon fidèle d’appliquer une baseline dans une sortie SARIF est d’
				<strong>omettre entièrement les occurrences <code>fail</code> déjà connues, plutôt que de
				les rétrograder en <code>warning</code></strong> :
			</p>
			<CodeBlock lines={[{ text: "surea11y scan ./dist/index.html --baseline baseline.json --sarif results.sarif", command: true }]} />
			<p>
				Les occurrences <code>cantTell</code> ne sont jamais omises par une baseline.{" "}
				<code>--write-baseline</code> n’enregistre que les occurrences <code>fail</code>.
			</p>
			<p>
				Une baseline écrite avec <code>{"buildBaselineEntries(result, { leanFail: true })"}</code>{" "}
				enregistre aussi les constats qui penchent vers l’échec, sous forme d’entrées marquées{" "}
				<code>lean: 'fail'</code>. Voir{" "}
				<a href="/conformance/baseline/#findings-that-lean-fail">Baseline / allowlist</a>. Avec{" "}
				<code>leanFailAs: 'error'</code>, un tel constat reste un <code>warning</code> au lieu
				d’être relevé en <code>error</code>. Une équipe peut ainsi accepter les échecs probables
				qu’elle a déjà et continuer à bloquer sur les nouveaux.
			</p>

			<h2>Combiner avec <code>--html</code>/<code>--json</code></h2>
			<p>
				<code>--sarif</code>, <code>--html</code> et <code>--json</code> sont des options de sortie
				indépendantes. Combinez-les librement dans une même exécution : chacune écrit ou affiche son
				propre rapport à partir de la même analyse unique.
			</p>
		</>
	);
}
