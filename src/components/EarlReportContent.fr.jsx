import React from "react";
import { CodeBlock } from "./design-system/core/CodeBlock.jsx";
import { DataTable } from "./design-system/data/DataTable.jsx";
import engine from "../data/engine.generated.json";

const core = "https://github.com/SureA11y/core/blob/main";

const earlOutcomeRows = [
	{ id: "pass", engine: <code>pass</code>, earl: <code>earl:passed</code> },
	{ id: "fail", engine: <code>fail</code>, earl: <code>earl:failed</code> },
	{ id: "cantTell", engine: <code>cantTell</code>, earl: <code>earl:cantTell</code> },
	{ id: "notApplicable", engine: <code>notApplicable</code>, earl: <code>earl:inapplicable</code> },
];

export function EarlReportContent() {
	return (
		<>
			<p>
				<code>@surea11y/core/earl</code> produit les résultats d’analyse au format{" "}
				<a href="https://www.w3.org/TR/EARL10-Schema/">EARL 1.0</a> en JSON-LD : le vocabulaire
				publié par le W3C pour affirmer « cet outil a testé tel élément et obtenu tel résultat »,
				et le format que le groupe communautaire <a href="https://act-rules.github.io/"><span lang="en">ACT Rules</span></a>{" "}
				accepte comme rapport d’implémentation.
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"const { renderEarlReport } = require('@surea11y/core/earl');",
					"",
					"const report = renderEarlReport(result, {",
					`  assertor: { name: 'surea11y', version: '${engine.version}' },`,
					"  mode: 'earl:automatic'",
					"});",
					"",
					"fs.writeFileSync('earl.jsonld', JSON.stringify(report, null, 2));",
				]}
			/>

			<h2>À quoi il sert</h2>
			<p>Deux publics, qui veulent le même document pour des raisons différentes.</p>
			<p>
				Un <strong>rapport d’implémentation</strong> indique au groupe communautaire <span lang="en">ACT Rules</span>{" "}
				comment ce moteur se comporte sur ses cas de test. C’est ce qui permet à un moteur d’être
				listé aux côtés des autres implémentations. Être listé ne vaut pas approbation, et le W3C
				ne vérifie pas les données. La formulation exacte est{" "}
				<em>« listé comme implémentation ACT »</em>, jamais <em>« certifié W3C »</em>.
			</p>
			<p>
				Ce moteur publie deux rapports d’implémentation, tous deux régénérés par{" "}
				<code>scripts/act-report.js</code> à partir de la dernière version :
			</p>
			<ul>
				<li>
					<a href="https://surea11y.github.io/act-report/act-report.jsonld">L’un à partir d’une analyse dans jsdom</a>,
					comme la CLI et test-matchers exécutent le moteur. Son assertor s’appelle « SureA11y ».
				</li>
				<li>
					<a href="https://surea11y.github.io/act-report/act-report-browser.jsonld">L’autre à partir
					d’une analyse dans Chromium</a> (<code>--runner=chromium</code>), comme l’exécutent les
					bindings pour navigateur. Son assertor s’appelle « SureA11y in a browser », et la
					description du rapport donne la version de Chromium.
				</li>
			</ul>
			<p>
				Un workflow de <a href="https://github.com/SureA11y/act-report">SureA11y/act-report</a>{" "}
				republie les deux chaque lundi. Il est aussi lancé à la main après chaque version.
			</p>
			<p>
				Un <strong>utilisateur</strong> y gagne un format d’échange. EARL est ce que lisent les
				outils d’accessibilité lorsqu’ils doivent combiner des résultats de plusieurs sources : par
				exemple une analyse automatisée et un audit manuel, ou plusieurs moteurs. Chaque assertion
				indique qui l’a émise et comment. C’est utile, que quelque chose soit un jour soumis
				quelque part ou non.
			</p>

			<h2>En quoi il diffère des autres rapports</h2>
			<p>
				Le <a href="/results-reports/sarif-report/">rapport SARIF</a> et le <a href="/results-reports/html-report/">rapport HTML</a>{" "}
				ne contiennent <strong>que les violations</strong>. Ils rapportent les occurrences{" "}
				<code>fail</code> et <code>cantTell</code> et écartent tout le reste. EARL fait
				l’inverse : <strong>chaque règle exécutée devient une assertion, <code>pass</code> et{" "}
				<code>inapplicable</code> compris</strong>.
			</p>
			<p>
				C’est qu’un rapport d’implémentation affirme ce que le moteur a décidé <em>partout</em>.
				Une règle restée muette parce qu’elle n’a rien trouvé d’applicable est une information, pas
				du bruit. C’est ce qui permet au lecteur de distinguer « ce moteur a vérifié et n’a rien
				trouvé à vérifier » de « ce moteur n’implémente pas du tout cette règle ».
			</p>
			<p>
				<strong>Chaque assertion porte sur une règle et un sujet.</strong> Le <code>passed</code>{" "}
				d’une règle n’est pas un verdict sur le critère WCAG auquel elle est associée. La plupart
				des critères ont des parties qu’aucune règle ne couvre. Voir{" "}
				<a href="/conformance/wcag-mapping/">Correspondance de conformité WCAG</a>.
			</p>

			<h2>Structure</h2>
			<p>Le graphe est regroupé par sujet plutôt que d’être une liste plate d’assertions :</p>
			<CodeBlock
				lang="json"
				lines={[
					"{",
					'  "@context": "https://www.w3.org/WAI/content-assets/wcag-act-rules/earl-context.json",',
					'  "@graph": [',
					"    {",
					'      "@type": "TestSubject",',
					'      "source": "https://example.test/",',
					'      "assertions": [',
					"        {",
					'          "@type": "Assertion",',
					'          "test": { "title": "img-alt-present", "isPartOf": ["WCAG2:non-text-content"] },',
					'          "result": { "outcome": "earl:failed" },',
					'          "assertedBy": {',
					'            "@type": "Assertor",',
					'            "name": "surea11y",',
					`            "release": { "@type": "Version", "revision": "${engine.version}" }`,
					"          },",
					'          "mode": "earl:automatic"',
					"        }",
					"      ]",
					"    }",
					"  ]",
					"}",
				]}
			/>
			<dl>
				<dt><code>source</code></dt>
				<dd>
					L’URL analysée, ou <code>about:blank</code> lorsqu’un résultat n’en contient pas. Lorsque
					plusieurs résultats n’en contiennent pas, chacun devient un sujet à part entière au lieu
					de tous fusionner en un seul : <code>about:blank#result-&lt;n&gt;</code>, selon sa
					position dans la liste (à partir de 1).
				</dd>
				<dt><code>test.title</code></dt>
				<dd>
					L’id de règle du moteur lui-même. Au sens d’ACT, une règle est la <em>procédure</em>{" "}
					exécutée par l’implémentation, et c’est exactement ce que désigne un id de règle.
				</dd>
				<dt><code>test.isPartOf</code></dt>
				<dd>
					Les critères de succès auxquels cette règle correspond, sous la forme{" "}
					<code>WCAG2:&lt;criterion-id&gt;</code>. Chacun vient d’une entrée de{" "}
					<code>normativeMappings</code> dont le <code>standard</code> est <code>WCAG</code> ou
					absent (comme dans SARIF) et qui n’a pas de <code>type</code>.
				</dd>
				<dd>
					Entièrement omis pour une règle qui ne revendique aucun critère. Une liste vide se lirait
					comme « ne correspond à rien que nous ayons trouvé » plutôt que « ne correspond
					volontairement à aucun ». <code>aria-allowed-role</code>, <code>empty-heading</code> et{" "}
					<code>landmark-role-name-present</code> sont les règles automatiques du moteur dans ce cas.
				</dd>
				<dd>
					Une telle règle peut tout de même renvoyer <code>fail</code> : <code>empty-heading</code>{" "}
					fait échouer un titre sans nom. Son assertion est alors <code>earl:failed</code> sans{" "}
					<code>isPartOf</code>, l’échec d’une règle qui ne revendique aucun critère WCAG.
				</dd>
				<dd>
					<strong>Il suit le niveau et la version WCAG de l’analyse.</strong> Un critère que
					l’analyse a écarté de <code>rulesResults</code> à cause d’eux n’est pas listé. Par
					exemple 1.4.6 (AAA) sous <code>engineOptions.wcagLevel: 'AA'</code>, ou 4.1.1 quand{" "}
					<code>{"includeRuleIds: ['duplicate-id']"}</code> s’est exécuté sous WCAG 2.2, qui l’a
					supprimé.
				</dd>
				<dd>
					Une règle dont chaque critère est écarté n’a pas d’<code>isPartOf</code>. L’assertion
					elle-même reste, puisqu’elle porte sur la règle.
				</dd>
				<dd>
					Un critère que l’analyse signale est listé, comme une agrégation nommée par son id
					au-dessus du niveau, ou 4.1.1 dans une analyse 2.2 qui l’a sélectionné. Il en va de même
					de chaque critère d’un résultat qui n’enregistre ni <code>engine.wcagLevel</code> ni{" "}
					<code>engine.wcagVersion</code>.
				</dd>
				<dt><code>assertedBy</code></dt>
				<dd>
					Toujours présent, sauf si vous passez <code>assertor: null</code>. Il vaut par défaut{" "}
					<code>surea11y</code> et la version du moteur que portent les résultats.
				</dd>
				<dt><code>mode</code></dt>
				<dd>N’apparaît que si vous le fournissez.</dd>
			</dl>
			<p>
				Les id de critères sont dérivés du titre du critère lui-même (<code>Non-text Content</code> →{" "}
				<code>non-text-content</code>). Aucun niveau de conformité n’est nécessaire.
			</p>
			<p>
				<code>normativeMappings</code> contient aussi deux sortes d’entrées qui ne sont pas des
				critères de succès, et les unes comme les autres peuvent partager un numéro de{" "}
				<code>requirement</code> avec un critère :
			</p>
			<ul>
				<li>des références aux documents <span lang="en">Understanding</span>, qui ont un <code>type</code> ;</li>
				<li>
					des entrées d’autres normes (clauses d’EN 301 549, exigences ou points de la liste de
					contrôle d’un pack), qui nomment leur propre <code>standard</code>.
				</li>
			</ul>
			<p>
				Seules les entrées dont le <code>standard</code> est <code>WCAG</code> ou absent et qui
				n’ont pas de <code>type</code> sont lues comme des critères de succès.{" "}
				<code>isPartOf</code> ne liste que des critères WCAG ; les entrées des autres normes en
				sont écartées.
			</p>
			<p>
				Un résultat compact (<code>engineOptions.output.detail: 'findings'</code>, voir{" "}
				<a href="/results-reports/output-schema/#top-level-result">Schéma de sortie</a>) est lu
				comme le résultat complet qu’il représente ; il est donc rapporté de la même façon.
			</p>

			<h2>Résultats</h2>
			<DataTable
				label="Résultats du moteur dans EARL"
				rowKey="id"
				columns={[
					{ key: "engine", label: "Moteur", width: "30%" },
					{ key: "earl", label: "EARL", wrap: true },
				]}
				rows={earlOutcomeRows}
			/>
			<p>
				<code>earl:untested</code> sert pour une règle que l’analyse a sélectionnée et n’a pas
				démarrée, parce que son budget de temps s’est épuisé avant (<code>notRun</code> ; voir{" "}
				<a href="/configuration/engine-options/#a-time-budget-timebudgetms">Un budget de
				temps</a>, core 1.18.0 et ultérieur). L’exception est une règle qu’un autre résultat pour
				la même page a exécutée.
			</p>
			<p>
				Toute autre règle qui ne s’est pas exécutée ne produit aucun résultat sur lequel se
				prononcer. Elle ne donne lieu à aucune assertion plutôt qu’à une assertion « non testé ».
			</p>
			<p>
				<strong><code>cantTell</code> ne pénalise pas l’implémentation au regard d’ACT.</strong> Les règles
				de cohérence d’ACT permettent à une implémentation automatisée de répondre « impossible à
				déterminer » sur certains exemples (mais pas tous) tout en restant considérée comme
				cohérente.
			</p>
			<p>
				Ce qu’une implémentation partiellement cohérente ne peut <em>pas</em> faire, c’est
				produire un faux positif : échouer sur un exemple censé réussir selon la règle, ou censé
				être inapplicable. C’est ce seuil qu’il faut surveiller. Il dépend des règles, pas de ce
				rapport.
			</p>
			<p>
				Lors de la dernière exécution complète, le moteur a produit <strong>zéro faux
				positif</strong> sur les 957 exemples que le W3C publie pour ses 60 règles
				correspondantes. Voir{" "}
				<a href={`${core}/docs/ACT_RULE_MAPPING.md`}><code>ACT_RULE_MAPPING.md</code></a>.
				Relancez <code>scripts/act-testcase-check.js</code> pour obtenir le chiffre à jour plutôt
				que de vous fier indéfiniment à celui-ci.
			</p>

			<h2>Plusieurs résultats, un seul rapport</h2>
			<p>
				<code>renderEarlReport</code> accepte un tableau aussi bien qu’un résultat unique, car un
				rapport couvrant de nombreuses pages est le cas normal :
			</p>
			<CodeBlock lang="js" lines={["renderEarlReport([homeResult, checkoutResult, searchResult], { assertor });"]} />
			<p>
				Un résultat multi-frames de <a href="/results-reports/output-schema/#cross-frame-result"><code>runa11yCoreAcrossFrames</code></a> est accepté tel
				quel, seul ou dans le tableau. Chaque frame qui a répondu est un résultat de plus et
				devient un sujet sous sa propre URL.
			</p>
			<p>
				Un frame sous le premier niveau peut avoir une URL qui ne le distingue pas : elle vaut{" "}
				<code>about:srcdoc</code> ou <code>about:blank</code>, ou un autre frame du résultat a la
				même. Ce frame est nommé par son URL et son chemin, les sélecteurs par lesquels SARIF et
				JUnit le nomment, chacun encodé et joints par <code>/</code> :{" "}
				<code>about:srcdoc#frame=%23pay</code>, <code>about:srcdoc#frame=%23widget/%23inner</code>.
			</p>
			<p>
				Là où même le chemin est partagé, comme pour les frames d’un binding, qui ne portent pas
				de sélecteur, sa place parmi les frames du résultat est ajoutée, à partir de 1 :{" "}
				<code>about:srcdoc#frame=iframe&amp;n=3</code>.
			</p>
			<p>
				Tout le reste qui n’est pas un résultat d’analyse, comme <code>null</code> ou une chaîne,
				lève une <code>TypeError</code>.
			</p>
			<p>
				Les résultats qui partagent une URL sont fusionnés en un seul sujet. Un appelant qui
				analyse la même page avec des <code>engineOptions</code> différents décrit toujours une
				seule ressource, et le contexte n’a aucun moyen d’exprimer deux sujets ayant la même
				source.
			</p>
			<p>
				<strong>Lorsque deux résultats portent sur la même règle pour la même URL, le pire
				résultat est conservé</strong>, si bien qu’aucun ordre des entrées ne peut masquer un
				échec. Du pire au meilleur :
			</p>
			<ol>
				<li><code>earl:failed</code></li>
				<li><code>earl:cantTell</code></li>
				<li><code>earl:passed</code></li>
				<li><code>earl:inapplicable</code></li>
			</ol>
			<p>
				Cela vaut aussi pour la même page analysée à deux largeurs de viewport. EARL n’a aucun
				terme pour les conditions dans lesquelles une page a été rendue. Un rapport construit à
				partir de plusieurs largeurs garde donc, pour chaque règle, un échec survenu à n’importe
				quelle largeur. Produisez un rapport par largeur si les largeurs elles-mêmes comptent.
			</p>
			<p>
				La sortie est déterministe : les sujets sont triés par source, les assertions par id de
				règle, et les mêmes entrées produisent une sortie identique à l’octet près, quel que soit
				leur ordre. C’est ce qui rend significatif un diff entre deux versions du moteur.
			</p>
			<p>
				La seule exception concerne les résultats sans URL, qui se distinguent par leur position
				dans la liste (<code>about:blank#result-2</code>). Donnez à chaque résultat son URL quand
				l’ordre ne doit pas compter.
			</p>

			<h2 id="several-profiles">Une analyse de plusieurs profils</h2>
			<p>
				Dans un résultat de <a href="/configuration/engine-options/#several-profiles">plusieurs
				profils</a> (core 1.15.0 et ultérieur), l’<code>outcome</code> d’une vérification est le
				pire que lui donnent ses profils. Ce peut être l’échec, au sens d’une norme, d’un constat
				que les WCAG ne font que questionner.
			</p>
			<p>
				Chaque assertion prend à la place le résultat propre de la règle, <code>checkOutcome</code>.
				Un attribut qu’un rôle ne prend pas en charge, que WAI-ARIA fait échouer et sur lequel le
				critère WCAG 4.1.2 s’interroge, est affirmé <code>earl:cantTell</code> pour{" "}
				<code>WCAG2:name-role-value</code>. L’échec au sens d’une norme n’est donc jamais affirmé
				comme un échec WCAG.
			</p>

			<h2>Options</h2>
			<DataTable
				label="Options du rapport EARL"
				rowKey="id"
				columns={[
					{ key: "option", label: "Option", width: "22%" },
					{ key: "meaning", label: "Signification", wrap: true },
				]}
				rows={[
					{ id: "assertor", option: <code>assertor</code>, meaning: <><code>{"{ name, version }"}</code>. Le nom vaut <code>surea11y</code> par défaut, et la version, donnée comme <code>release</code> de l’assertor, vaut par défaut l’<code>engine.version</code> que portent les résultats lorsqu’ils portent tous la même ; des résultats issus de versions différentes n’ont pas de <code>release</code>, sauf si vous en indiquez une. Passez <code>null</code> pour omettre entièrement <code>assertedBy</code>.</> },
					{ id: "mode", option: <code>mode</code>, meaning: <>Un mode de test EARL, par exemple <code>'earl:automatic'</code>. Omis s’il n’est pas fourni.</> },
				]}
			/>
			<p>
				Quand tous les résultats ont exécuté les mêmes packs (<code>engine.packs</code>),
				l’assertor nomme chacun comme une de ses parties, quel que soit l’<code>assertor</code>{" "}
				fourni (core 1.18.0 et ultérieur) :{" "}
				<code>{'"dct:hasPart": [{ "@type": "Software", "name": "@surea11y/pack-en301549", "release": { "@type": "Version", "revision": "1.5.0" } }]'}</code>.
			</p>
			<p>
				Des options <code>null</code> valent absence d’options. Une clé que le rapport ne lit pas et
				qui ressemble à une faute de frappe d’une clé qu’il lit (<code>asserter</code>) est ignorée
				avec un <code>console.warn</code> qui nomme l’option voulue, comme une analyse le signale
				pour <code>engineOptions</code>.
			</p>

			<h2>Voir aussi</h2>
			<ul>
				<li><a href="/results-reports/output-schema/">Schéma de sortie</a> : le résultat que ce rapport lit</li>
				<li>
					<a href={`${core}/docs/ACT_RULE_MAPPING.md`}><code>ACT_RULE_MAPPING.md</code></a> : les
					règles ACT auxquelles correspondent les règles du moteur
				</li>
				<li>
					<a href={`${core}/docs/API_STABILITY.md`}><code>API_STABILITY.md</code></a> : ce qui est
					couvert par semver
				</li>
			</ul>
		</>
	);
}
