import React from "react";
import { CodeBlock } from "./design-system/core/CodeBlock.jsx";
import { DataTable } from "./design-system/data/DataTable.jsx";

const core = "https://github.com/SureA11y/core/blob/main";

const codes = (list) =>
	list.map((c, i) => (
		<React.Fragment key={c}>
			{i > 0 && ", "}
			<code>{c}</code>
		</React.Fragment>
	));

const baselineMoves = [
	{ id: "text-missing", rules: ["img-alt-present", "embed-text-alternative-present", "object-text-alternative-present", "svg-image-text-alternative-present", "svg-text-alternative-present", "video-poster-text-alternative-present"], from: ["DEFAULT"], to: ["TEXT_ALTERNATIVE_MISSING"] },
	{ id: "area-alt", rules: ["area-alt-present"], from: ["DEFAULT"], to: ["TEXT_ALTERNATIVE_MISSING", "TEXT_ALTERNATIVE_EMPTY"] },
	{ id: "canvas", rules: ["canvas-text-alternative-present"], from: ["DEFAULT"], to: ["TEXT_ALTERNATIVE_MISSING", "ROLE_IMG_NAME_MISSING"] },
	{ id: "text-review", rules: ["area-alt-quality", "canvas-text-alternative-quality", "embed-text-alternative-quality", "input-image-alt-quality", "object-text-alternative-quality"], from: ["DEFAULT"], to: ["TEXT_ALTERNATIVE_REVIEW"] },
	{ id: "img-quality", rules: ["img-alt-quality", "svg-text-alternative-quality"], from: ["DEFAULT"], to: ["TEXT_ALTERNATIVE_REVIEW", "IMAGE_ONLY_CONTROL_CONTENT"] },
	{ id: "img-decorative", rules: ["img-alt-decorative"], from: ["EXCLUDED_ELEMENT_REVIEW"], to: ["IMAGE_ONLY_CONTROL_CONTENT"] },
	{ id: "input-image", rules: ["input-image-alt-decorative"], from: ["DEFAULT"], to: ["NAME_FROM_ELSEWHERE_REVIEW"] },
	{ id: "manual-review", rules: ["manual-review"], from: ["DEFAULT"], to: ["KEYBOARD_REVIEW"] },
	{ id: "list-children", rules: ["list-children-valid"], from: ["LIST_INVALID_CHILD"], to: ["LIST_ITEM_ROLE_OVERRIDDEN"] },
	{ id: "listitem-parent", rules: ["listitem-parent-valid"], from: ["LISTITEM_INVALID_PARENT"], to: ["LIST_ROLE_OVERRIDDEN"] },
	{ id: "prohibited-children", rules: ["aria-prohibited-children"], from: ["ARIA_PROHIBITED_CHILD_ROLELESS"], to: ["ARIA_PROHIBITED_CHILD"] },
	{ id: "duplicate-id", rules: ["duplicate-id"], from: ["DUPLICATE_ID"], to: ["DUPLICATE_ID_IN_SHADOW_TREE"] },
	{ id: "valid-lang", rules: ["valid-lang"], from: ["ELEMENT_LANG_INVALID"], to: ["DEFAULT_LANG_INVALID"] },
	{ id: "p-as-heading", rules: ["p-as-heading"], from: ["BOLD_LARGE_PARAGRAPH", "BOLD_LARGE_DIV"], to: ["HEADING_LIKE_NUMBER", "HEADING_LIKE_LINK"] },
].map((row) => ({ ...row, rules: codes(row.rules), from: codes(row.from), to: codes(row.to) }));

const baselineMoves122 = [
	{
		id: "same-color-link",
		rules: <code>link-in-text-block</code>,
		from: <code>COLOR_ONLY_DIFFERENTIATION</code>,
		to: <><code>LINK_SAME_COLOR_AS_TEXT</code> (un lien exactement de la couleur du texte qui l’entoure, désormais <code>cantTell</code>)</>,
	},
];

const baselineMoves121 = [
	{
		id: "measured-background",
		rules: <code>contrast-enhanced</code>,
		from: <code>CONTRAST_UNREACHABLE_ANY_BACKGROUND</code>,
		to: <><code>BELOW_THRESHOLD</code> (un texte dont l’arrière-plan peut maintenant être mesuré, comme un dégradé simple)</>,
	},
];

const baselineMoves120 = [
	{
		id: "radiogroup",
		rules: <code>aria-prohibited-children</code>,
		from: <><code>ARIA_PROHIBITED_CHILD</code>, <code>ARIA_PROHIBITED_CHILD_ROLELESS</code></>,
		to: <><code>ARIA_PROHIBITED_CHILD_RADIOGROUP</code> (un enfant d’un <code>role="radiogroup"</code> qui n’est pas un bouton radio, désormais <code>cantTell</code>)</>,
	},
];

const baselineMoves118 = [
	{
		id: "marquee",
		rules: <code>deprecated-elements-not-used</code>,
		from: <code>MARQUEE_PAUSE_MECHANISM_UNKNOWN</code>,
		to: <><code>MARQUEE_STOPS_ONLY_ON_HOVER</code> (un marquee qui ne s’arrête que tant que le pointeur est dessus)</>,
	},
	{
		id: "placeholder-title",
		rules: <code>page-title-patterns</code>,
		from: <code>titleReview</code>,
		to: <><code>placeholderTitle</code> (un texte de substitution laissé dans le titre, comme <code>undefined</code> ou <code>{"{{title}}"}</code>)</>,
	},
];

export function BaselineContent() {
	return (
		<>
			<p>
				Un contrôle de CI strict (« faire échouer le build au moindre résultat <code>fail</code> »)
				bloque l’adoption. Une équipe qui analyse pour la première fois un site existant et
				imparfait ne peut plus rien livrer tant que chaque violation préexistante n’est pas
				corrigée.
			</p>
			<p>
				Une baseline permet à l’équipe de dire « ces N violations sont déjà connues : ne bloquez pas
				le build pour elles, mais faites-le échouer dès qu’une violation réellement nouvelle
				apparaît ».
			</p>
			<CodeBlock
				lines={[
					"# Once: record every current fail occurrence, does not fail the build.",
					{ text: "surea11y scan ./dist/index.html --write-baseline baseline.json", command: true },
					"",
					"# Commit baseline.json to git.",
					"",
					"# From then on, in CI: only a NEW (not-yet-baselined) fail occurrence gates the build.",
					{ text: "surea11y scan ./dist/index.html --baseline baseline.json", command: true },
				]}
			/>
			<p>
				Versionnez le fichier de baseline dans git. Accepter davantage de dette d’accessibilité
				devient alors une décision explicite et relisible : une nouvelle violation apparaît comme
				une nouvelle ligne dans le diff du fichier au sein d’une PR, et non comme un changement
				silencieux dans un compteur.
			</p>

			<h2>Quand c’est utile</h2>
			<dl>
				<dt>Adopter l’analyse sur un site existant</dt>
				<dd>
					Une première analyse d’un site mature peut faire remonter des centaines de violations
					préexistantes. Les enregistrer une fois dans une baseline débloque le contrôle tout de
					suite, au lieu d’exiger de « tout corriger d’abord ».
				</dd>
				<dt>Corriger progressivement avec un burn-down visible</dt>
				<dd>
					Corrigez les violations par lots, puis régénérez la baseline de temps en temps avec{" "}
					<code>--write-baseline</code>. Le diff git de chaque régénération <em>rétrécit</em> à
					mesure que des entrées disparaissent. Le fichier devient un suivi de progression, et une
					PR qui corrige un lot montre exactement ce qui a été nettoyé.
				</dd>
				<dt>Contenu tiers ou fournisseur que vous ne maîtrisez pas</dt>
				<dd>
					Une page intègre un widget (bulle de chat, bloc publicitaire, iframe de paiement) avec des
					violations connues que vous ne pouvez pas corriger. Placer seulement ces occurrences dans
					la baseline est plus précis que d’exclure tout le sous-arbre via{" "}
					<code>excludeSelectors</code> (voir{" "}
					<a href="/configuration/engine-options/#rule-scoped-excludeselectors"><code>excludeSelectors</code> par règle</a>
					). Les nouveaux problèmes n’importe où à proximité, y compris dans votre propre code,
					bloquent toujours normalement.
				</dd>
				<dt>Filet de sécurité contre les régressions pendant une grosse refonte</dt>
				<dd>
					En pleine migration, certaines règles peuvent échouer un temps, d’une manière déjà suivie
					et en cours de correction sur de nombreuses PR. Placer cet ensemble connu dans la baseline
					détecte quand même les nouvelles régressions <em>sans rapport</em> venant d’autres PR, au
					lieu de désactiver le contrôle ou d’y bloquer chaque PR.
				</dd>
				<dt>Déploiement progressif d’une règle nouvelle ou plus stricte</dt>
				<dd>
					Activez une règle, ou tout un niveau WCAG, que le code ne respecte pas encore. Placez les
					écarts existants dans la baseline et bloquez tout de suite : aucune <em>nouvelle</em>{" "}
					violation de cette règle n’entre pendant que l’arriéré est traité à part. Inutile
					d’attendre que le code soit conforme.
				</dd>
			</dl>

			<h2>Fonctionnement de la correspondance</h2>
			<p>
				Rien dans la structure d’une occurrence ne constitue une identité parfaite et indépendante
				de la position dans la page (voir <a href="/results-reports/output-schema/">Schéma de sortie</a>
				). <code>selector</code> et <code>structuralPath</code> dérivent tous deux de la position de
				l’élément dans le DOM. L’un comme l’autre peut changer quand un balisage{" "}
				<em>sans rapport</em> est modifié ailleurs dans la page, alors que l’élément signalé n’a pas
				changé.
			</p>
			<p>L’identité d’une entrée de baseline est donc :</p>
			<CodeBlock lines={["ruleId + reasonCode + html"]} />
			<dl>
				<dt><code>reasonCode</code></dt>
				<dd>
					Le code propre à la règle, issu de <code>occurrence.data.details.reasonCode</code>. Il vaut{" "}
					<code>"DEFAULT"</code> par défaut si la règle n’en définit pas, ou définit autre chose
					qu’une chaîne non vide.
				</dd>
				<dt><code>html</code></dt>
				<dd>L’extrait de HTML externe de l’occurrence.</dd>
			</dl>
			<p>
				Cette identité repose sur le contenu, pas sur la position. Elle résiste au déplacement de
				l’élément signalé dans la page (un réordonnancement, un élément frère sans rapport ajouté ou
				supprimé) tant que son propre balisage ne change pas.
			</p>
			<p>
				Pour un constat qui porte sur la page elle-même, signalé sur <code>&lt;html&gt;</code> ou{" "}
				<code>&lt;body&gt;</code>, l’extrait se limite à la balise ouvrante. Modifier le contenu de
				la page n’en fait donc pas un nouveau constat. Exemples :{" "}
				<a href="/rules/html-lang-attr-present/"><code>html-lang-attr-present</code></a>,{" "}
				<a href="/rules/bypass-blocks-present/"><code>bypass-blocks-present</code></a>,{" "}
				<a href="/rules/landmark-one-main/"><code>landmark-one-main</code></a>.
			</p>

			<h3 id="how-the-snippet-is-compared">Comment l’extrait est comparé</h3>
			<ul>
				<li>
					Les attributs de chaque balise sont comparés triés par nom, et ses noms de classes triés.
					Un build qui écrit <code>class="b a" src</code> là où le précédent écrivait{" "}
					<code>src class="a b"</code> correspond. La comparaison est faite au moment de la
					correspondance, donc les fichiers de baseline plus anciens correspondent de la même façon.
				</li>
				<li>
					Les noms de classes ne sont séparés qu’aux espaces, tabulations et sauts de ligne, comme
					HTML les sépare. <code>class="a&nbsp;b"</code>, avec une espace insécable, est une seule
					classe et ne correspond pas à <code>class="a b"</code>.
				</li>
				<li>
					Une balise ouvrante que la limite de longueur de l’extrait coupe est mise en ordre aussi
					loin qu’elle va.
				</li>
				<li>
					<code>selector</code> est toujours enregistré dans le fichier de baseline, mais
					uniquement comme contexte pour la personne qui lit un diff. Il ne sert jamais à la
					correspondance d’un constat qui a un <code>html</code>.
				</li>
			</ul>

			<h3 id="when-a-finding-has-no-markup">Quand un constat n’a pas de balisage</h3>
			<p id="findings-without-markup">
				Un constat sans <code>html</code> est identifié par son <code>selector</code> :{" "}
				<code>ruleId + reasonCode + selector</code>. Pour un élément dans une shadow root, les
				sélecteurs des hôtes shadow le précèdent. C’est le cas dans une analyse avec{" "}
				<code>output.includeHtml: false</code>, ou pour une occurrence qu’une règle signale sans
				balisage. Il faut core 1.18.0 ou ultérieur ; avant, tous les échecs d’une règle et d’un
				code partageaient une clé, et une nouvelle violation comptait comme connue.
			</p>
			<p>
				Une telle clé dépend de la position, donc elle <strong>change quand le sélecteur
				change</strong>. Un élément frère sans rapport ajouté avant l’élément, ou un conteneur
				autour de lui, rend le constat nouveau et son ancienne entrée périmée. Un élément corrigé
				pendant qu’un autre échoue à sa place passe pour connu. Gardez <code>includeHtml</code>{" "}
				activé quand vous créez une baseline, si vous le pouvez.
			</p>
			<p>
				Une entrée qui n’a ni <code>html</code> ni <code>selector</code> correspond toujours à un tel
				constat, une fois que chaque constat a été cherché sous sa propre clé.
			</p>

			<h3 id="dynamic-markup">Balisage dynamique</h3>
			<p>
				<strong>Limite connue</strong> : un élément dont le balisage <em>propre</em> contient du
				contenu dynamique (un horodatage, un compteur en direct, un id généré aléatoirement) ne
				correspond jamais à lui-même d’une analyse à l’autre. Son extrait <code>html</code> diffère
				à chaque fois. Pour ces règles et éléments, la baseline n’aide pas ; voir « Alternative »
				ci-dessous.
			</p>

			<h3 id="counts-frames-and-compact-results">Comptes, frames et résultats compacts</h3>
			<p>
				<strong>La correspondance compte les occurrences, pas seulement leur présence.</strong>{" "}
				Supposons qu’une page contienne 3 éléments aux{" "}
				<code>ruleId</code>+<code>reasonCode</code>+<code>html</code> identiques à l’octet près (le
				même composant défectueux répété 3 fois) et que la baseline n’en ait enregistré qu’un. Une
				nouvelle analyse en signale 1 connu et 2 nouveaux, et non les 3 comme connus.
			</p>
			<p>
				Un constat situé dans un frame d’un résultat multi-frames (
				<code>runa11yCoreAcrossFrames</code>) se distingue aussi par son frame. Son entrée enregistre
				le <strong>chemin</strong> du frame : les sélecteurs des éléments frame qui y mènent (
				<code>"frame": ["#checkout"]</code>). Elle ne correspond qu’à un constat situé dans le frame
				à ce chemin.
			</p>
			<p>
				Le même composant défectueux dans la page et dans un frame donne deux constats. Les entrées
				sans <code>frame</code> appartiennent à la page elle-même, si bien qu’une baseline écrite à
				partir d’une analyse d’un seul document continue de correspondre à la page.
			</p>
			<p>
				Un résultat compact (<code>engineOptions.output.detail: 'findings'</code>, voir{" "}
				<a href="/results-reports/output-schema/#top-level-result">Schéma de sortie</a>) est lu
				comme le résultat complet qu’il représente ; il est donc signalé de la même façon.
			</p>

			<h3 id="stale-entries">Entrées obsolètes</h3>
			<p>
				Les entrées de baseline qui ne correspondent à rien dans une nouvelle analyse sont signalées
				comme <strong>obsolètes</strong>. La violation a peut-être été corrigée, le balisage de
				l’élément a changé, ou l’analyse ne l’a pas atteint (un autre viewport, un autre périmètre
				ou un autre ensemble de règles).
			</p>
			<p>
				C’est purement informatif et cela ne bloque jamais le build. Examinez-les, puis régénérez la
				baseline de temps en temps avec <code>--write-baseline</code> pour les nettoyer.
			</p>

			<h2 id="findings-that-lean-fail">Constats qui penchent vers l’échec</h2>
			<p>
				Une baseline enregistre des échecs. Un constat non tranché n’en est pas un, mais certains
				penchent vers l’échec : les indices de la page pointent vers un échec sans le prouver. Voir{" "}
				<a href="/results-reports/output-schema/#leans">Tendances</a>.
			</p>
			<p>
				Un build peut bloquer sur eux, avec <code>leanFailAs</code> dans les rapports{" "}
				<a href="/results-reports/junit-report/#options">JUnit</a> et{" "}
				<a href="/results-reports/sarif-report/#options">SARIF</a>. Il doit alors pouvoir accepter
				ceux qu’une page a déjà, comme il accepte ses échecs. Demandez-les en construisant la
				baseline :
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"const { buildBaselineEntries } = require('@surea11y/core/baseline');",
					"",
					"const entries = buildBaselineEntries(result, { leanFail: true });",
				]}
			/>
			<p>
				Chaque constat qui penche vers l’échec et bloque avec <code>leanFailAs</code> (
				<code>leaningFailures(result)</code> de <code>@surea11y/core</code>) reçoit une entrée
				marquée <code>"lean": "fail"</code>, après les échecs :
			</p>
			<CodeBlock
				lang="json"
				lines={[
					'{ "ruleId": "heading-order", "reasonCode": "HEADING_ORDER_SKIPPED_LEVEL", "selector": "html > body > main > h3", "html": "<h3>Details</h3>", "lean": "fail" }',
				]}
			/>
			<p>
				Une telle entrée ne correspond qu’à un constat qui penche vers l’échec, de même identité.
				Une entrée ordinaire ne correspond qu’à un échec.
			</p>
			<p>Ce que font ces entrées :</p>
			<ul>
				<li>
					Avec <code>leanFailAs</code>, JUnit ne bloque pas sur un constat auquel elles
					correspondent. Son message <code>&lt;skipped&gt;</code> le compte parmi les échecs
					probables connus.
				</li>
				<li>Avec <code>leanFailAs</code>, SARIF laisse un tel constat en <code>warning</code>.</li>
				<li>Sans <code>leanFailAs</code>, ces entrées ne changent rien.</li>
				<li>
					<code>matchBaseline</code> les laisse hors de ses comptes, obsolètes comprises, sauf avec{" "}
					<code>{"{ leanFail: true }"}</code>. Il les compare alors dans <code>leanFail</code> (
					<code>{"{ total, knownCount, newCount, newOccurrences, staleCount }"}</code>).
				</li>
				<li><code>--write-baseline</code> n’écrit que les échecs.</li>
			</ul>
			<p>
				Les tendances arrivent dans des versions mineures : une mise à jour peut donc apporter des
				échecs probables que la baseline ne contient pas. Reconstruisez-la avec{" "}
				<code>leanFail: true</code> après une mise à jour, et examinez le diff. La façon dont les
				tendances sont choisies et mesurées est décrite dans{" "}
				<a href={`${core}/docs/LEANS.md`}>
					<code>LEANS.md</code>
				</a>{" "}
				(sur GitHub).
			</p>

			<h2 id="upgrading">Mettre à jour</h2>
			<p>
				L’identité d’un constat comprend son code de raison, et une version mineure peut lui en
				donner un nouveau. Une règle qui n’en donnait pas (<code>DEFAULT</code>) en donne un, ou un
				code est scindé en deux selon la cause. Voir{" "}
				<a href={`${core}/docs/API_STABILITY.md#finding-identity`}>l’identité d’un constat</a> dans{" "}
				<code>API_STABILITY.md</code> (sur GitHub).
			</p>
			<p>
				Le constat est le même, et une baseline écrite avant la mise à jour y correspond toujours.
				Chaque déplacement figure dans <code>src/baseline-moves.json</code> (règle, ancien code,
				nouveaux codes). Une entrée sous l’ancien code correspond au constat sous un nouveau quand
				le reste de son identité (la règle, le balisage et le frame) est le même.
			</p>
			<p>
				<code>matchBaseline</code> et l’option <code>baselineEntries</code> des rapports SARIF et
				JUnit le lisent tous. Une entrée est d’abord cherchée sous le code propre du constat. Elle
				ne va donc jamais à un constat déplacé quand un autre constat a exactement cette identité.
			</p>

			<h3 id="moves-by-release">Déplacements par version</h3>
			<p>
				Le tableau couvre une version mineure : un déplacement y figure depuis la version qui l’a
				apporté jusqu’à la version mineure suivante, qui le retire. La 1.15, la 1.16, la 1.17 et
				la 1.19 n’ont déplacé aucun constat. La 1.22 déplace celui-ci, depuis la 1.21 :
			</p>
			<DataTable
				label="Codes de raison déplacés en 1.22"
				rowKey="id"
				columns={[
					{ key: "rules", label: "Règle", wrap: true, width: "30%" },
					{ key: "from", label: "Ancien code", wrap: true },
					{ key: "to", label: "Nouveau code", wrap: true },
				]}
				rows={baselineMoves122}
			/>
			<p>
				C’est une scission : l’ancien code reste pour un lien d’une autre couleur sous 3:1. Le constat n’est plus un échec : son entrée dans une baseline d’échecs devient donc obsolète. Une entrée marquée <code>lean: 'fail'</code> continue de lui correspondre.
			</p>
			<p>La 1.21 a déplacé celui-ci, depuis la 1.20, et la 1.22 l’a retiré :</p>
			<DataTable
				label="Codes de raison déplacés en 1.21"
				rowKey="id"
				columns={[
					{ key: "rules", label: "Règle", wrap: true, width: "30%" },
					{ key: "from", label: "Ancien code", wrap: true },
					{ key: "to", label: "Nouveau code", wrap: true },
				]}
				rows={baselineMoves121}
			/>
			<p>
				C’est une scission : l’ancien code reste là où l’arrière-plan ne peut toujours pas être mesuré. Une baseline écrite par la 1.20 continue de lui correspondre avec la 1.21.x, mais pas avec la 1.22.
			</p>
			<p>La 1.20 a déplacé ceux-ci, depuis la 1.19, et la 1.21 les a retirés :</p>
			<DataTable
				label="Codes de raison déplacés en 1.20"
				rowKey="id"
				columns={[
					{ key: "rules", label: "Règle", wrap: true, width: "30%" },
					{ key: "from", label: "Ancien code", wrap: true },
					{ key: "to", label: "Nouveau code", wrap: true },
				]}
				rows={baselineMoves120}
			/>
			<p>
				Ce sont deux scissions : les anciens codes restent pour les enfants de tout autre
				conteneur. Une baseline écrite par la 1.19 continue de correspondre à ceux-ci avec la
				1.20.x, mais pas avec la 1.21.
			</p>
			<p>La 1.18 a déplacé ceux-ci, depuis la 1.17, et la 1.19 les a retirés :
			</p>
			<DataTable
				label="Codes de raison déplacés en 1.18"
				rowKey="id"
				columns={[
					{ key: "rules", label: "Règle", wrap: true, width: "30%" },
					{ key: "from", label: "Ancien code", wrap: true },
					{ key: "to", label: "Nouveau code", wrap: true },
				]}
				rows={baselineMoves118}
			/>
			<p>
				Ce sont deux scissions : l’ancien code reste pour les autres constats de la règle. Une
				baseline écrite par la 1.17 continue donc de correspondre à ceux-ci avec la 1.18.x, mais
				pas avec la 1.19. Mettez-la à jour avec la 1.18.x, comme ci-dessous, avant de passer à la
				1.19.
			</p>
			<p>La 1.14 a déplacé ceux-ci, depuis la 1.13, et la 1.15 les a retirés :</p>
			<DataTable
				label="Codes de raison déplacés en 1.14"
				rowKey="id"
				columns={[
					{ key: "rules", label: "Règle", wrap: true, width: "45%" },
					{ key: "from", label: "Ancien code", wrap: true },
					{ key: "to", label: "Nouveau code", wrap: true },
				]}
				rows={baselineMoves}
			/>
			<p>
				Une baseline écrite par la 1.13 continue donc de correspondre à ceux-ci avec la 1.14.x,
				mais pas avec la 1.15. Là, une entrée sous un ancien code est périmée et son constat est
				nouveau. Mettez une telle baseline à jour avec la 1.14.x, comme ci-dessous, avant de passer
				à la 1.15 : <code>migrateBaselineEntries</code> ne connaît pas ces déplacements en 1.15.
				Une baseline écrite par la 1.14 continue de correspondre avec la 1.15, la 1.16 et la 1.17.
			</p>

			<h3 id="bringing-a-baseline-up-to-date">Mettre une baseline à jour</h3>
			<p>
				Régénérer la baseline avec <code>--write-baseline</code> (ou{" "}
				<code>buildBaselineEntries</code>) après une mise à jour écrit chaque constat sous son code
				actuel. Le tableau devient inutile. Mais cela accepte aussi tout constat que la mise à jour
				signale pour la première fois : examinez donc son diff.
			</p>
			<p>
				Pour mettre les codes à jour sans rien accepter de nouveau, réécrivez le fichier avec{" "}
				<code>migrateBaselineEntries</code> de <code>@surea11y/core/baseline</code> :
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"const { migrateBaselineEntries } = require('@surea11y/core/baseline');",
					"",
					"const file = JSON.parse(fs.readFileSync('baseline.json', 'utf8'));",
					"// With the scan's result, an entry for a split code takes the code its finding has now.",
					"file.entries = migrateBaselineEntries(file, result);",
					"fs.writeFileSync('baseline.json', JSON.stringify(file, null, 2) + '\\n');",
				]}
			/>
			<p>
				Elle renvoie une copie des entrées où chaque entrée déplacée porte son nouveau code, et
				toutes les autres telles quelles. Sans résultat, elle ne réécrit que les déplacements
				qu’elle peut établir sans le constat : un code que la règle ne donne plus et qui est passé
				à un seul nouveau (le <code>DEFAULT</code> de <code>img-alt-present</code>), pas une
				scission.
			</p>

			<h3 id="when-an-outcome-changes">Quand un résultat change</h3>
			<p>
				Un constat dont le résultat a changé avec la mise à jour est une autre affaire. Une règle
				qui fait échouer ce qu’elle demandait, ou demande ce qu’elle faisait échouer, donne un
				constat que la baseline ne contenait pas, ou cesse d’en donner un qu’elle contenait. Le{" "}
				<a href={`${core}/CHANGELOG.md`}>journal des modifications</a> explique pourquoi.
			</p>
			<p>
				Il en va de même pour un constat qui cesse de pencher vers l’échec. En 1.18,{" "}
				<a href="/rules/aria-prohibited-attr/"><code>aria-prohibited-attr</code></a> juge{" "}
				<code>&lt;p&gt;</code>, <code>&lt;strong&gt;</code>, <code>&lt;time&gt;</code> et d’autres
				éléments de ce type d’après leur rôle. <code>&lt;p aria-label&gt;</code> donne donc{" "}
				<code>ARIA_ATTR_PROHIBITED</code>, sans tendance, là où il donnait{" "}
				<code>ARIA_ATTR_PROHIBITED_ROLELESS_NEEDS_REVIEW</code>, qui penchait vers l’échec. Une
				entrée écrite pour lui avec <code>leanFail: true</code> est périmée en 1.18.
			</p>

			<h2 id="several-profiles">Une analyse de plusieurs profils</h2>
			<p>
				Un résultat de <a href="/configuration/engine-options/#several-profiles">plusieurs profils</a>{" "}
				(<code>engineOptions.profile</code> sous forme de liste, core 1.15.0 et ultérieur) liste
				chaque constat une seule fois. Ce que chaque profil en conclut figure dans{" "}
				<code>verdicts</code>.
			</p>
			<p>
				Une entrée de baseline est le constat, par règle, code de raison et balisage. Une seule
				entrée le couvre donc sous chaque profil, et une baseline écrite à partir d’une analyse d’un
				seul profil correspond toujours aux mêmes constats dans une analyse de plusieurs.
			</p>

			<h2 id="scanning-at-several-viewport-widths">Analyser à plusieurs largeurs de viewport</h2>
			<p>
				Une entrée de baseline n’enregistre pas le viewport, et la correspondance ne s’en sert pas :
				le même élément avec le même défaut correspond quelle que soit la largeur. Cela convient à
				une page dont les constats ne dépendent pas de sa mise en page.
			</p>
			<p>
				Une règle qui dépend de la mise en page peut échouer à une largeur et pas à une autre. C’est
				le cas de{" "}
				<a href="/rules/text-spacing-content-loss/">
					<code>text-spacing-content-loss</code>
				</a>{" "}
				et de{" "}
				<a href="/rules/target-size-minimum/">
					<code>target-size-minimum</code>
				</a>
				. Pour une page analysée à plusieurs largeurs, gardez <strong>une baseline par
				largeur</strong> : <code>a11y-baseline-390.json</code>, <code>a11y-baseline-1280.json</code>.
			</p>
			<p>
				Une baseline unique écrite à partir de toutes les largeurs bloque toujours correctement,
				puisqu’un constat n’est nouveau que si aucune entrée ne lui correspond. Mais chaque
				exécution signale alors les constats des autres largeurs comme obsolètes, si bien que le
				nombre d’entrées obsolètes ne vous dit plus ce qui a été corrigé.
			</p>

			<h2 id="file-format">Format du fichier</h2>
			<CodeBlock
				lang="json"
				lines={[
					"{",
					'  "version": 1,',
					'  "generatedAt": "2026-07-30T12:00:00.000Z",',
					'  "entries": [',
					'    { "ruleId": "img-alt-present", "reasonCode": "TEXT_ALTERNATIVE_MISSING", "selector": "html > body > img", "html": "<img src=\\"logo.png\\">" }',
					"  ]",
					"}",
				]}
			/>
			<p>
				<code>--baseline &lt;path&gt;</code> rejette tout fichier qui n’est pas de la forme{" "}
				<code>{"{ version: 1, entries: [...] }"}</code> avec une erreur claire (code de sortie 2).
				Il n’essaie pas de deviner un format plus ancien ou différent. Depuis{" "}
				<code>@surea11y/cli</code> 1.6.0, il rejette aussi un fichier dont une entrée n’en est pas
				une, avant l’analyse, en nommant le fichier et l’entrée.
			</p>
			<p>
				<code>matchBaseline</code>, ainsi que l’option <code>baselineEntries</code> des reporters
				SARIF et JUnit, acceptent le fichier tel qu’il est enregistré (son <code>JSON.parse</code>)
				ou sa liste <code>entries</code>. <code>null</code> ou l’absence de baseline n’a aucune
				entrée, donc chaque échec est nouveau.
			</p>
			<p>
				Toute autre valeur lève une <code>TypeError</code> avec{" "}
				<code>code: 'INVALID_BASELINE'</code> (core 1.16.0 et ultérieur ; les versions
				antérieures la lisaient comme une baseline vide, ce qui rendait chaque échec nouveau sans
				un mot). Le message dit ce qui ne va pas :
			</p>
			<ul>
				<li>une chaîne, ou un objet sans liste <code>entries</code> ;</li>
				<li>une entrée qui n’est pas un objet ou n’a pas de <code>ruleId</code> ;</li>
				<li>
					un <code>reasonCode</code>, un <code>selector</code> ou un <code>html</code> qui n’est ni
					une chaîne ni <code>null</code> ;
				</li>
				<li>un <code>frame</code> qui n’est pas une liste de chaînes.</li>
			</ul>
			<p>
				<code>migrateBaselineEntries</code> le vérifie de la même façon.
			</p>

			<h2 id="incomplete-scan">Une analyse incomplète</h2>
			<p>
				Une analyse qui n’a pas vérifié tout ce qu’elle a sélectionné ne peut pas dire qu’elle n’a
				rien trouvé de nouveau. Son budget de temps (<code>engineOptions.timeBudgetMs</code>, voir{" "}
				<a href="/configuration/engine-options/#a-time-budget-timebudgetms">Options du moteur</a>)
				peut s’épuiser avant que toutes les règles se soient exécutées. <code>matchBaseline</code>{" "}
				ajoute alors <code>{"incomplete: { notRun }"}</code>, les identifiants des règles non
				exécutées, à ce qu’il renvoie.
			</p>
			<p>
				Un blocage qui lit <code>newCount</code> doit aussi échouer sur <code>incomplete</code>,
				comme le font les reporters SARIF et JUnit (une erreur par règle non exécutée). N’écrivez
				pas de baseline à partir d’une telle analyse : elle n’enregistre aucun des échecs des
				règles qui ne se sont pas exécutées.
			</p>

			<h3 id="capped-results">Résultats plafonnés</h3>
			<p>
				Un résultat plafonné par <code>engineOptions.output.maxOccurrencesPerRule</code> (voir{" "}
				<a href="/results-reports/output-schema/#occurrence-cap">Schéma de sortie</a>) ne liste
				qu’une partie des occurrences de chaque règle. Il ne peut pas construire une baseline
				complète : les échecs qu’il a laissés de côté n’ont pas d’entrée, et chaque analyse
				suivante les trouve nouveaux.
			</p>
			<p>
				<code>buildBaselineEntries</code> avertit quand il reçoit un tel résultat, ou un résultat que
				son budget de temps a interrompu. Écrivez la baseline à partir d’une analyse sans plafond.
			</p>
			<p>
				Comparé à une baseline, un échec que le plafond a laissé de côté ne peut pas être rapproché
				de ses entrées ; il compte donc comme nouveau. <code>matchBaseline</code> l’ajoute à{" "}
				<code>totalFail</code> et à <code>newCount</code>, et indique combien dans{" "}
				<code>incomplete.occurrencesOmitted</code>.
			</p>
			<p>
				Avec <code>leanFail: true</code>, un constat qui penche vers l’échec et que le plafond a
				laissé de côté compte comme nouveau de la même façon. <code>leanFail</code> l’ajoute à son{" "}
				<code>total</code> et à son <code>newCount</code>, et{" "}
				<code>incomplete.occurrencesOmittedLeaningFail</code> indique combien. Les entrées auxquelles
				il aurait correspondu peuvent alors compter comme périmées.
			</p>

			<h2>Combinaison avec <code>--json</code></h2>
			<p>
				Quand <code>--baseline</code> ou <code>--write-baseline</code> est utilisé avec{" "}
				<code>--json</code>, l’objet affiché comporte une clé <code>baseline</code> en plus du
				résultat normal du moteur. Cela ne concerne que la sortie de la CLI : cela ne fait pas
				partie du contrat de résultat du moteur décrit dans le schéma de sortie.
			</p>
			<ul>
				<li>
					<code>--write-baseline</code> :{" "}
					<code>{'{ mode: "write", path, entries: <number written> }'}</code>
				</li>
				<li>
					<code>--baseline</code> :{" "}
					<code>
						{'{ mode: "check", totalFail, knownCount, newCount, staleCount, newOccurrences: [...] }'}
					</code>
				</li>
			</ul>

			<h2>Alternative : comparer vous-même deux analyses</h2>
			<p>
				Vos pages ne correspondent peut-être pas à ce modèle, avec beaucoup de contenu dynamique à
				l’intérieur même des éléments signalés. La solution de repli qui marche toujours consiste à
				comparer vous-même deux sorties <code>--json</code> complètes. Voir{" "}
				<a href={`${core}/docs/INTEGRATION.md#ci-gating-a-build-on-the-result`}>
					<code>INTEGRATION.md</code>
				</a>{" "}
				(sur GitHub). Vous gardez ainsi un contrôle total sur la logique d’identité et de
				correspondance, au prix de l’écrire vous-même.
			</p>
		</>
	);
}
