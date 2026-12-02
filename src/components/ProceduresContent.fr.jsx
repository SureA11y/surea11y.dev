import React from "react";
import { CodeBlock } from "./design-system/core/CodeBlock.jsx";
import { DataTable } from "./design-system/data/DataTable.jsx";

const core = "https://github.com/SureA11y/core/blob/main";

const toolRows = [
	{ id: "keyboard", tool: <code>keyboard</code>, what: "Un clavier" },
	{ id: "pointer", tool: <code>pointer</code>, what: "Une souris ou un autre dispositif de pointage" },
	{ id: "screen-reader", tool: <code>screen-reader</code>, what: "Un lecteur d’écran" },
	{ id: "zoom", tool: <code>zoom</code>, what: "Le zoom du navigateur" },
	{ id: "contrast-theme", tool: <code>contrast-theme</code>, what: "Un thème à contraste élevé (couleurs forcées)" },
	{ id: "devtools", tool: <code>devtools</code>, what: "Les outils de développement du navigateur" },
];

const functionRows = [
	{ id: "proceduresFor", fn: <code>proceduresFor(requirement, options)</code>, what: <>Une exigence : un critère WCAG (<code>'1.4.12'</code>), <code>'best-practice'</code>, ou une exigence d’un pack.</> },
	{ id: "listProcedures", fn: <code>listProcedures(options)</code>, what: "Toutes les exigences d’une norme, dans leur ordre, avec les groupes où elle les range (les principes et les règles des WCAG)." },
	{ id: "procedureChecklist", fn: <code>procedureChecklist(options)</code>, what: "Ce qu’une personne fait pour évaluer la norme, une seule fois chaque chose : un élément par procédure générale." },
	{ id: "renderProcedures", fn: <code>renderProcedures(input, options)</code>, what: "N’importe lequel des trois sous forme de page HTML autonome, ou de Markdown." },
	{ id: "relatedRequirements", fn: <code>relatedRequirements(requirement, options)</code>, what: "Entre les WCAG et la norme d’un pack : les exigences qui reprennent un critère ou s’y rattachent, et l’inverse." },
	{ id: "procedureLanguages", fn: <code>procedureLanguages(options)</code>, what: "Les langues dans lesquelles on peut lire les procédures d’une norme, complètes ou non, pour un sélecteur de langue." },
];

const listOptionRows = [
	{ id: "standard", option: <code>standard</code>, what: <><code>'wcag'</code> (par défaut), <code>'best-practice'</code>, ou la norme d’un pack, par sa clé ou son nom.</> },
	{ id: "version", option: <code>version</code>, what: <>Celle des WCAG (<code>'2.0'</code>, <code>'2.1'</code>, <code>'2.2'</code>, par défaut), ou celle de la norme du pack. Un nombre est lu comme la version qu’il écrit : <code>2.1</code> comme <code>'2.1'</code>, <code>2</code> comme <code>'2.0'</code> (core 1.18.0 et ultérieur).</> },
	{ id: "levels", option: <code>levels</code>, what: <>WCAG uniquement : <code>'A'</code>, <code>'AA'</code>, <code>'AAA'</code> ou une liste de niveaux ; tous les niveaux par défaut.</> },
	{ id: "locale", option: <code>locale</code>, what: <>Un tag (<code>'fr-CA'</code> lit <code>fr-ca</code>, puis <code>fr</code>) ou une liste, la plus souhaitée en premier ; l’anglais pour tout texte absent d’une langue.</> },
	{ id: "tools", option: <code>tools</code>, what: <>Uniquement les facettes dont la procédure demande l’un de ces outils (<code>'screen-reader'</code>).</> },
	{ id: "automation", option: <code>automation</code>, what: <>Uniquement les facettes que les règles tranchent entièrement, en partie ou pas du tout : <code>['manual', 'partial']</code> correspond à ce qu’une analyse laisse à une personne.</> },
	{ id: "rules", option: <code>rules</code>, what: <>Uniquement les facettes que revendique l’une de ces règles (<code>'img-alt-present'</code>).</> },
	{ id: "packs", option: <code>packs</code>, what: "Les packs dont lire la norme ou les règles." },
	{ id: "profile", option: <code>profile</code>, what: <>Le profil d’un pack qui nomme une loi : seules les exigences que cette loi demande, avec la loi nommée dans l’en-tête de la liste (core 1.16.0 et ultérieur ; voir <a href="/configuration/packs/#laws">Packs</a>). Stable depuis core 1.18.0 ; les lois d’exigence sur lesquelles il filtre (les <code>laws</code> propres d’une exigence) restent expérimentales jusqu’à la 1.20.0. Un nom qu’aucun profil ne porte donne <code>null</code>, là où la 1.17 listait tous les WCAG.</> },
];

const renderOptionRows = [
	{ id: "format", option: <code>format</code>, what: <><code>'html'</code> (par défaut) ou <code>'markdown'</code>.</> },
	{ id: "locale", option: <code>locale</code>, what: "La langue des mots propres à la page ; par défaut, celle dans laquelle les procédures ont été lues." },
	{ id: "title", option: <code>title</code>, what: <>Le titre et l’intitulé de la page ; par défaut, un titre qui nomme la norme (« WCAG 2.2 : liste de vérification manuelle »).</> },
	{ id: "variants", option: <code>variants</code>, what: <><code>true</code> ajoute, sous chaque facette d’une liste, les étapes qu’indique pour elle le constat non tranché d’une analyse, dans un bloc repliable fermé.</> },
	{ id: "record", option: <code>record</code>, what: <><code>false</code> retire d’une page de liste de contrôle ses résultats et son script.</> },
	{ id: "before", option: <code>before</code>, what: <><code>false</code> retire « Avant de commencer », les habitudes qui rendent un résultat fiable.</> },
	{ id: "fragment", option: <code>fragment</code>, what: <><code>true</code> donne le contenu seul, sans document, style ni script, à insérer dans une page à vous.</> },
	{ id: "packs", option: <code>packs</code>, what: "Les packs avec lesquels les procédures ont été lues." },
];

export function ProceduresContent() {
	return (
		<>
			<p>
				Une analyse tranche ce que les règles peuvent trancher. Le reste d’une évaluation revient à
				une personne : les questions qu’une analyse laisse ouvertes (<code>cantTell</code>), et les
				parties d’un critère qu’aucune règle ne teste.
			</p>
			<p>
				Core indique aussi comment faire cette partie, depuis <code>@surea11y/core</code> 1.15.0. Il
				fournit une <strong>procédure de test</strong> pour chaque facette de chaque critère WCAG
				qu’évaluent ses règles, et des bonnes pratiques. Chacune donne les étapes, les outils
				nécessaires, et ce qui réussit et ce qui échoue, en anglais, français, allemand, espagnol et
				japonais.
			</p>
			<p>
				C’est le même texte que celui d’où vient le{" "}
				<a href="/results-reports/output-schema/#how-to-check">Comment vérifier</a> d’un constat :
				les vérifications manuelles d’une équipe et ses analyses disent donc la même chose.
			</p>
			<p>Utilisez les procédures :</p>
			<ul>
				<li>sans aucune analyse, pour un audit manuel ;</li>
				<li>à côté d’une analyse, pour ce qu’elle laisse à une personne ;</li>
				<li>pour expliquer un critère dont les règles n’ont rien trouvé mais ne couvrent pas tout.</li>
			</ul>
			<p>
				Comme les étapes d’un constat, les procédures sont une aide, pas une partie de l’identité
				d’un constat : leur formulation peut s’améliorer dans n’importe quelle version.
			</p>

			<h2 id="see-them">Les voir</h2>
			<p>
				Ces deux pages sont la sortie de core lui-même pour WCAG 2.2 niveaux A et AA. Elles sont
				régénérées à chaque version que suit ce site, et s’ouvrent depuis le disque sans rien
				charger d’ailleurs.
			</p>
			<dl>
				<dt><a href="/procedures/wcag-22-aa.html">La référence</a></dt>
				<dd>
					Comment évaluer chaque critère, facette par facette, sous les principes et les règles des
					WCAG.
				</dd>
				<dt><a href="/procedures/wcag-22-aa-checklist.html">La liste de travail</a></dt>
				<dd>
					Chaque vérification une seule fois, avec un résultat (<em>Non vérifié</em>,{" "}
					<em>Conforme</em>, <em>Non conforme</em>, <em>Non applicable</em>) et des remarques à
					noter. Ils sont conservés dans votre navigateur et téléchargeables en JSON ou en CSV.
				</dd>
			</dl>
			<p>
				Les deux pages sont soumises aux propres règles de core, dans jsdom et dans Chromium, en
				mode clair et sombre, avec le profil WCAG 2.2 AA. Elles ont :
			</p>
			<ul>
				<li>un lien d’évitement ;</li>
				<li>un niveau de titre à la fois ;</li>
				<li>des régions nommées ;</li>
				<li>de vraies listes et de vrais fieldsets ;</li>
				<li>un focus visible ;</li>
				<li>rien qui ne repose sur la seule couleur ;</li>
				<li>un thème à couleurs forcées respecté ;</li>
				<li>une mise en page qui tient à la largeur d’un téléphone, et à l’impression.</li>
			</ul>

			<h2 id="what-a-procedure-is">Ce qu’est une procédure</h2>
			<p>
				Un critère a des <strong>facettes</strong> : les objectifs de test qu’une personne vérifie
				pour l’évaluer. La part d’une facette que tranchent les règles est son automatisation :
			</p>
			<dl>
				<dt><code>full</code></dt>
				<dd>Une règle la tranche.</dd>
				<dt><code>partial</code></dt>
				<dd>Les règles en tranchent une partie.</dd>
				<dt><code>manual</code></dt>
				<dd>Seule une personne peut la juger.</dd>
			</dl>
			<p>
				Une facette a une <strong>procédure générale</strong>. Elle donne les étapes qu’une personne
				suit sur une page entière, dans un navigateur avec ses outils de développement, un clavier
				et, quand c’est important, un lecteur d’écran. Puis elle dit ce que la personne constate si
				cela réussit et si cela échoue, en nommant le critère non respecté.
			</p>
			<p>
				Elle liste aussi les <strong>outils</strong> nécessaires en plus d’un navigateur :
			</p>
			<DataTable
				label="Outils dont une procédure peut avoir besoin"
				rowKey="id"
				columns={[
					{ key: "tool", label: "Outil", width: "30%" },
					{ key: "what", label: "Ce que c’est", wrap: true },
				]}
				rows={toolRows}
			/>
			<dl>
				<dt>Facette de technologie</dt>
				<dd>
					Un test qu’une règle fait sur un type d’élément (un <code>&lt;img&gt;</code> a un
					attribut <code>alt</code>). Elle n’a pas de procédure propre. <code>coveredBy</code> nomme
					la facette plus large dont la procédure l’évalue, pour qu’une liste de contrôle indique ce
					que fait une personne, une seule fois.
				</dd>
				<dt>Variante</dt>
				<dd>
					La question plus étroite qu’une règle pose sur un élément : les étapes que son constat non
					tranché affiche dans <code>howToCheck</code>. Un constat affiche toujours sa variante,
					jamais le texte général, et les deux ne se contredisent jamais. Chaque code de raison
					qu’une règle de core peut rapporter en <code>cantTell</code> se trouve sous exactement une
					facette.
				</dd>
				<dt><code>best-practice</code></dt>
				<dd>
					Ce qu’aucun critère n’exige est tenu à part, sous <code>best-practice</code>. Les
					procédures d’un critère ne présentent ainsi jamais un conseil comme un échec.
				</dd>
			</dl>

			<h2 id="which-criteria-have-procedures">Quels critères ont des procédures</h2>
			<p>
				Chaque critère qu’une règle de core évalue, entièrement, en partie ou en{" "}
				<code>cantTell</code>, a une procédure pour chaque facette. Cela inclut les facettes
				qu’aucune règle ne vérifie, puisqu’une personne en a besoin pour terminer ce que l’analyse a
				commencé. Un tel critère est <code>complete</code>.
			</p>
			<p>Pour les WCAG 2.2 aux niveaux A, AA et AAA, plus 4.1.1 (retiré en 2.2), cela fait :</p>
			<ul>
				<li>42 des 87 critères ;</li>
				<li>186 facettes ;</li>
				<li>63 procédures propres ;</li>
				<li>123 facettes de technologie couvertes par l’une d’elles.</li>
			</ul>
			<p>
				Les 45 autres critères, qu’aucune règle n’évalue (1.2.3 Audiodescription ou version de
				remplacement pour un média temporel, par exemple), sont listés avec leurs facettes et sans
				procédure. Comment les évaluer à la main sort du champ de core.
			</p>
			<p>Les bonnes pratiques ont une procédure pour chacune de leurs 14 facettes :</p>
			<ul>
				<li>landmarks ;</li>
				<li>zones de la page en landmarks ;</li>
				<li>contenu dans les landmarks ;</li>
				<li>titres ;</li>
				<li>balisage des tableaux ;</li>
				<li>rôles ARIA ;</li>
				<li>ordre du focus ;</li>
				<li>touches d’accès rapide ;</li>
				<li>liens d’évitement ;</li>
				<li>noms et libellés ;</li>
				<li>zoom ;</li>
				<li>noms répétés ;</li>
				<li>nouvelles fenêtres et téléchargements ;</li>
				<li>réduction des animations.</li>
			</ul>

			<h2 id="reading-them">Les lire</h2>
			<DataTable
				label="Fonctions des procédures"
				rowKey="id"
				columns={[
					{ key: "fn", label: "Fonction", width: "38%", wrap: true },
					{ key: "what", label: "Ce qu’elle donne", wrap: true },
				]}
				rows={functionRows}
			/>
			<p>
				Dans Node, elles viennent de <code>@surea11y/core</code>, qui lit les dictionnaires sur le
				disque.
			</p>
			<p>
				Du code qui s’exécute dans un navigateur importe les mêmes depuis{" "}
				<code>@surea11y/core/procedures</code>, avec un suffixe <code>From</code> :{" "}
				<code>proceduresFrom</code>, <code>listProceduresFrom</code>,{" "}
				<code>procedureChecklistFrom</code>, <code>renderProceduresFrom</code>,{" "}
				<code>procedureLanguagesFrom</code>. Il passe les dictionnaires qu’il importe depuis{" "}
				<code>{"@surea11y/core/procedures/<locale>"}</code>. Il n’a besoin d’aucun système de
				fichiers et n’atteint aucune des règles.
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"const { proceduresFor } = require('@surea11y/core');",
					"",
					"proceduresFor('1.4.12', { locale: 'fr' });",
					"// { standard: 'wcag', id: '1.4.12', title: 'Espacement du texte', level: 'AA', complete: true,",
					"//   rules: ['avoid-inline-spacing', 'text-spacing-content-loss'], facets: [ … ] }",
				]}
			/>
			<CodeBlock
				lang="js"
				lines={[
					"import { proceduresFrom } from '@surea11y/core/procedures';",
					"import en from '@surea11y/core/procedures/en';",
					"import fr from '@surea11y/core/procedures/fr';",
					"",
					"proceduresFrom({ en, fr }, '1.4.12', { locale: 'fr' });",
				]}
			/>
			<p>Chaque facette porte :</p>
			<dl>
				<dt><code>label</code></dt>
				<dd>Ce que vérifie la facette.</dd>
				<dt><code>automation</code></dt>
				<dd>La part qu’en tranchent les règles.</dd>
				<dt><code>rules</code></dt>
				<dd>Les règles qui la revendiquent.</dd>
				<dt><code>tools</code></dt>
				<dd>Les outils dont sa procédure a besoin.</dd>
				<dt><code>procedure</code></dt>
				<dd>
					<code>{"{ steps, passWhen, failWhen }"}</code>, ou <code>null</code> pour une facette de
					technologie, avec <code>coveredBy</code>.
				</dd>
				<dt><code>variants</code></dt>
				<dd>Chacune exactement le <code>howToCheck</code> du constat de cette règle pour ce code.</dd>
			</dl>
			<p>
				Un texte dans une autre langue que celle lue indique laquelle, pour qu’un outil puisse le
				marquer avec <code>lang</code>, comme le demande le critère WCAG 3.1.2. C’est le titre
				propre d’une version antérieure des WCAG, comme « <span lang="en">Parsing</span> » de la 2.1
				pour 4.1.1, ou un texte absent d’une langue. Le fichier{" "}
				<a href={`${core}/docs/PROCEDURES.md#the-shape`}><code>PROCEDURES.md</code></a> de core (sur
				GitHub) décrit la structure complète.
			</p>

			<h2 id="listing-them">Les lister</h2>
			<CodeBlock
				lang="js"
				lines={[
					"const { listProcedures } = require('@surea11y/core');",
					"",
					"listProcedures();                                         // WCAG 2.2, every level",
					"listProcedures({ version: '2.1', levels: ['A', 'AA'] });  // WCAG 2.1 A and AA",
					"listProcedures({ standard: 'best-practice' });",
					"listProcedures({ levels: ['A', 'AA'], automation: ['manual', 'partial'] }); // what a scan leaves",
				]}
			/>
			<DataTable
				label="Options de listProcedures et procedureChecklist"
				rowKey="id"
				columns={[
					{ key: "option", label: "Option", width: "22%" },
					{ key: "what", label: "Effet", wrap: true },
				]}
				rows={listOptionRows}
			/>
			<ul>
				<li>
					Les critères des WCAG sont ceux que contient la version, à ses niveaux. Les versions 2.0 et
					2.1 listent 4.1.1 comme critère de niveau A intitulé « Analyse syntaxique » ; la 2.2 non.
				</li>
				<li>
					Un outil, un niveau ou une valeur d’automatisation inconnus lèvent une erreur, puisqu’ils
					ne listeraient rien (core 1.18.0 et ultérieur). Les outils sont ceux du tableau
					ci-dessus ; les valeurs d’automatisation sont <code>full</code>, <code>partial</code> et{" "}
					<code>manual</code>.
				</li>
				<li>
					Avec plusieurs filtres, une facette doit correspondre à chacun. Le <code>complete</code>{" "}
					d’une exigence reste le sien.
				</li>
			</ul>

			<h2 id="a-checklist">Une liste de contrôle</h2>
			<p>
				<code>procedureChecklist</code> prend les mêmes options et donne ce qu’une personne fait
				pour évaluer la norme, une seule fois chaque chose. Il y a un élément par procédure
				générale, avec dans <code>covers</code> les facettes de technologie qu’il évalue aussi, et
				dans <code>rules</code> les règles qui l’appuient.
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"const { procedureChecklist } = require('@surea11y/core');",
					"",
					"procedureChecklist({ levels: ['A', 'AA'] }).items[0];",
					"// {",
					"//   key: '1.1.1/text-alternative-mechanism',",
					"//   label: 'Non-text content that conveys something has a text alternative',",
					"//   automation: 'partial',",
					"//   wcag: '1.1.1',",
					"//   requirements: ['1.1.1'],",
					"//   covers: ['img-alt-attr-present', 'role-img-text-alternative-present', …],",
					"//   rules: ['img-alt-present', …],",
					"//   tools: [{ id: 'devtools', label: \"The browser's developer tools\" }],",
					"//   procedure: { steps: ['…'], passWhen: '…', failWhen: '… which fails WCAG 1.1.1.' }",
					"// }",
				]}
			/>

			<h2 id="rendering-them">Pages et listes de travail</h2>
			<p>
				<code>renderProcedures</code> transforme ce que donnent <code>listProcedures</code>,{" "}
				<code>procedureChecklist</code> ou <code>proceduresFor</code> en un document qu’une personne
				lit ou parcourt pas à pas. C’est une page HTML autonome, ou du Markdown. La page s’ouvre
				depuis le disque sans serveur, réseau, police ni script venus d’ailleurs. Les mêmes données
				et options donnent toujours la même page.
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"const { listProcedures, procedureChecklist, renderProcedures } = require('@surea11y/core');",
					"const fs = require('node:fs');",
					"",
					"// A reference: how to assess every WCAG 2.2 A and AA criterion.",
					"fs.writeFileSync('wcag-22-aa.html', renderProcedures(listProcedures({ levels: ['A', 'AA'] })));",
					"",
					"// A worksheet: each check once, with a result and notes to record.",
					"fs.writeFileSync('wcag-22-aa-checklist.html', renderProcedures(procedureChecklist({ levels: ['A', 'AA'] })));",
					"",
					"// The same in Markdown, for a repository or a wiki.",
					"fs.writeFileSync('wcag-22-aa.md', renderProcedures(listProcedures({ levels: ['A', 'AA'] }), { format: 'markdown' }));",
				]}
			/>
			<DataTable
				label="Options de renderProcedures"
				rowKey="id"
				columns={[
					{ key: "option", label: "Option", width: "22%" },
					{ key: "what", label: "Effet", wrap: true },
				]}
				rows={renderOptionRows}
			/>

			<h3 id="a-lists-page">La page d’une liste</h3>
			<p>La page d’une liste est une référence pour la norme. Elle contient :</p>
			<ul>
				<li>son titre et sa portée ;</li>
				<li>
					ce que signifient ses résultats (les bonnes pratiques ne comptent pour aucune conformité,
					le niveau AAA est indicatif) ;
				</li>
				<li>« Avant de commencer » ;</li>
				<li>une table des matières ;</li>
				<li>
					chaque exigence avec ses facettes : ce que chacune vérifie, quelle part en tranchent les
					règles, les outils, les étapes, ce qui réussit et ce qui échoue, et les règles qui la
					testent.
				</li>
			</ul>

			<h3 id="a-checklists-page">La page d’une liste de contrôle</h3>
			<p>
				La page d’une liste de contrôle est une liste de travail. Sous chaque élément, une personne
				note un résultat et des remarques. La page :
			</p>
			<ul>
				<li>compte les résultats dans un message d’état qu’annonce un lecteur d’écran ;</li>
				<li>
					les conserve dans le navigateur (<code>localStorage</code>, avec pour clé la norme, la
					version et le titre) ;
				</li>
				<li>
					les télécharge en JSON, avec le résultat de chaque exigence agrégé à partir de ses
					éléments, ou en CSV, qu’un tableur ouvre avec ses accents.
				</li>
			</ul>
			<p>Le résultat d’une exigence s’agrège à partir de ses éléments :</p>
			<ul>
				<li>elle échoue quand l’un de ses éléments échoue ;</li>
				<li>elle est <code>open</code> quand l’un n’est pas encore vérifié ;</li>
				<li>elle est <code>notApplicable</code> quand aucun ne s’applique ;</li>
				<li>elle réussit sinon.</li>
			</ul>
			<CodeBlock
				lang="json"
				lines={[
					"{",
					'  "title": "WCAG 2.2: manual checklist",',
					'  "standard": "wcag",',
					'  "version": "2.2",',
					'  "items": [',
					"    {",
					'      "key": "1.1.1/text-alternative-mechanism",',
					'      "requirements": ["1.1.1"],',
					'      "outcome": "fail",',
					'      "notes": "The logo has no alt."',
					"    }",
					"  ],",
					'  "requirements": [{ "id": "1.1.1", "outcome": "fail" }]',
					"}",
				]}
			/>

			<h3 id="languages-and-fragments">Langues et fragments</h3>
			<p>
				Les mots propres à une page existent dans chaque langue que fournit core. Il en va de même
				des procédures, des libellés des facettes et des principes, règles et critères des WCAG,
				avec les noms que leur donne la traduction publiée des WCAG dans chaque langue.
			</p>
			<p>
				Ce qui est dans une autre langue que celle de la page est marqué comme tel, pour qu’un
				lecteur d’écran lise chaque partie dans sa langue.
			</p>
			<p>
				<code>fragment: true</code> donne le contenu seul, dans une{" "}
				<code>{'<div class="surea11y-procedures">'}</code> avec ses titres à partir de{" "}
				<code>h1</code>. C’est pour un site de documentation qui apporte ses propres styles.
			</p>

			<h2 id="from-the-cli">Depuis la CLI</h2>
			<p>
				<a href="/getting-started/cli/#manual-checks"><code>@surea11y/cli</code></a> 1.5.0 écrit les
				mêmes pages sans code : <code>surea11y procedures</code> sans analyse, et{" "}
				<code>--manual-checks</code> à côté d’une analyse, pour les vérifications qu’elle laisse à
				une personne.
			</p>
			<CodeBlock
				lines={[
					"# How to assess every WCAG 2.2 A and AA criterion, or a worksheet for a manual audit",
					{ text: "surea11y procedures --wcag-level AA -o wcag-22-aa.html", command: true },
					{ text: 'surea11y procedures --wcag-level AA --checklist --title "Audit: example.com" -o audit.html', command: true },
					"",
					"# The checks a scan leaves to a person, as a worksheet next to its report",
					{ text: "surea11y scan https://example.com/ --wcag 2.2 --html report.html --manual-checks manual-checks.html", command: true },
				]}
			/>

			<h2 id="in-the-html-report">Dans le rapport HTML</h2>
			<p>
				Le <a href="/results-reports/html-report/">rapport HTML</a> a une section « Ce qui reste à
				vérifier par une personne ». Elle liste chaque exigence de la norme analysée qui a une
				vérification qu’aucune règle ne tranche entièrement, avec à côté son résultat dans
				l’analyse. Repliées en dessous figurent ces vérifications avec leurs étapes.
			</p>
			<p>
				Une exigence dont toutes les règles réussissent n’est satisfaite que si ses vérifications
				réussissent aussi, et le rapport le dit.{" "}
				<code>{"renderHtmlReport(result, { manualChecks: false })"}</code> retire la section.
			</p>

			<h2 id="uses">Usages</h2>
			<h3 id="a-manual-audit">Un audit manuel, sans analyse</h3>
			<p>
				Une personne chargée de l’audit parcourt la liste de travail de la norme visée, note chaque
				résultat et chaque remarque, et télécharge le JSON pour le rapport :
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"const checklist = procedureChecklist({ version: '2.2', levels: ['A', 'AA'] });",
					"fs.writeFileSync('audit-worksheet.html', renderProcedures(checklist, { title: 'Accessibility audit: example.com' }));",
				]}
			/>
			<h3 id="a-test-runs-attachment">Une pièce jointe d’une exécution de tests</h3>
			<p>
				Un test Playwright qui analyse une page peut joindre les vérifications que ses règles ne
				tranchent pas, pour qu’elles figurent à côté de l’analyse dans le rapport de tests :
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"test('home page', async ({ page }, testInfo) => {",
					"  // ... scan the page ...",
					"  const left = procedureChecklist({ levels: ['A', 'AA'], automation: ['manual', 'partial'] });",
					"  await testInfo.attach('manual-checks.html', {",
					"    body: renderProcedures(left, { record: false }),",
					"    contentType: 'text/html'",
					"  });",
					"});",
				]}
			/>
			<h3 id="a-session-with-a-screen-reader-user">Une séance avec une personne qui utilise un lecteur d’écran</h3>
			<p>
				Uniquement ce qui demande un lecteur d’écran, pour une séance avec quelqu’un qui en utilise
				un tous les jours :
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"const sr = listProcedures({ levels: ['A', 'AA'], tools: 'screen-reader' });",
					"fs.writeFileSync('screen-reader-session.html', renderProcedures(sr, { title: 'Screen reader session' }));",
				]}
			/>
			<h3 id="documentation">Documentation</h3>
			<p>
				Un fichier Markdown par norme dans un site de documentation ou un dépôt, régénéré à chaque
				mise à jour de core. Une équipe lit ainsi les mêmes procédures que celles qu’utilisent ses
				outils.
			</p>
			<h3 id="one-criterion-where-it-is-needed">Un critère, là où il le faut</h3>
			<p>
				Un outil qui affiche un constat peut montrer comment évaluer tout son critère, avec{" "}
				<code>{"renderProcedures(proceduresFor('1.4.12', { locale: 'de' }), { fragment: true })"}</code>.
			</p>

			<h2 id="a-packs-standard">La norme d’un pack</h2>
			<p>
				La norme d’un <a href="/configuration/packs/#procedures">pack</a> peut indiquer comment une
				personne évalue ses propres exigences. Chaque fonction ci-dessus la lit quand on lui donne
				les packs : avec ses propres numéros et groupes, dans sa propre langue quand elle en déclare
				une.
			</p>
			<p>
				Une exigence qui reprend un critère WCAG prend les procédures de ce critère, lues comme
				celles de l’exigence (« ce qui ne respecte pas EN 301 549 9.1.4.3 »).
			</p>
			<p>
				Une facette liste aussi les règles de core que la correspondance de la norme envoie vers ce
				qu’elle évalue (<code>mappedRules</code>, et le <code>mappedRules</code> d’un point de la
				liste de contrôle ; core 1.16.0 et ultérieur). Ainsi, une exigence ou un test que seules
				les règles de core vérifient ne paraît pas non vérifié.
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"const en301549 = require('@surea11y/pack-en301549');",
					"",
					"proceduresFor('9.1.4.3', { packs: [en301549], standard: 'en301549', version: 'V4.1.1', locale: 'fr' });",
					"relatedRequirements('1.4.3', { packs: [en301549] });",
					"// [{ standard: 'EN 301 549', id: '9.1.4.3', version: 'V4.1.1', relation: 'restates', … }]",
					"",
					"const options = { packs: [en301549], standard: 'en301549', version: 'V4.1.1', locale: 'fr' };",
					"fs.writeFileSync('en-301-549.html', renderProcedures(procedureChecklist(options), { packs: [en301549] }));",
				]}
			/>
			<ul>
				<li>
					Le <a href="/configuration/packs/#en-301-549-pack">pack EN 301 549</a> (1.2.0 et
					ultérieur) fournit des procédures pour chaque clause du chapitre 9 dont une règle de core
					évalue le critère, en cinq langues.
				</li>
				<li>
					Le <a href="/configuration/packs/#wai-aria-pack">pack WAI-ARIA</a> fournit une liste de
					contrôle pour chacune de ses exigences, avec la liste complète des rôles, états et valeurs
					valides.
				</li>
				<li>
					Un pack qui ne fournit pas de procédures ne change rien : celles des WCAG sont les mêmes
					avec lui que sans lui.
				</li>
			</ul>
		</>
	);
}
