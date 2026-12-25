import React from "react";
import { Band, OutcomeCards, PackageCards, ExampleFinding } from "./HomeParts.jsx";
import rules from "../data/rules.generated.json";

const core = "https://github.com/SureA11y/core/blob/main";

const packages = [
	{ id: "playwright", want: "Ajouter des vérifications d’accessibilité aux tests Playwright", install: <><code>@surea11y/playwright</code> + <code>@surea11y/core</code></> },
	{ id: "puppeteer", want: "Ajouter des vérifications d’accessibilité aux tests Puppeteer", install: <><code>@surea11y/puppeteer</code> + <code>@surea11y/core</code></> },
	{ id: "selenium", want: "Ajouter des vérifications d’accessibilité aux tests Selenium", install: <><code>@surea11y/selenium</code> + <code>@surea11y/core</code></> },
	{ id: "cypress", want: "Ajouter des vérifications d’accessibilité aux tests Cypress", install: <><code>@surea11y/cypress</code> + <code>@surea11y/core</code></> },
	{ id: "webdriverio", want: "Ajouter des vérifications d’accessibilité aux tests WebdriverIO", install: <><code>@surea11y/webdriverio</code> + <code>@surea11y/core</code></> },
	{ id: "test-matchers", want: "Vérifier l’accessibilité dans des tests unitaires ou de composants Jest/Vitest", install: <><code>@surea11y/test-matchers</code> + <code>@surea11y/core</code></> },
	{ id: "cli", want: "Analyser des pages depuis un terminal ou un pipeline de CI, en HTML statique ou dans Chromium", install: <code>@surea11y/cli</code> },
	{ id: "pack-en301549", want: "Vérifier EN 301 549, la norme européenne, avec n’importe lequel des précédents", install: <><a href="/configuration/packs/#en-301-549-pack"><code>@surea11y/pack-en301549</code></a> + <code>@surea11y/core</code></> },
	{ id: "pack-wai-aria", want: "Vérifier ARIA par rapport à WAI-ARIA 1.2 lui-même, à côté des WCAG ou seul", install: <><a href="/configuration/packs/#wai-aria-pack"><code>@surea11y/pack-wai-aria</code></a> + <code>@surea11y/core</code></> },
	{ id: "pack-own", want: "Vérifier mes propres règles, profils ou norme, publics ou internes", install: <>Un pack à moi : voir <a href="/configuration/packs/#writing-a-pack">Écrire un pack</a></> },
	{ id: "core", want: "Exécuter le moteur sur un DOM dont je dispose déjà", install: <code>@surea11y/core</code> },
	{ id: "core-build", want: "Créer mon propre outil sur le moteur : une CLI, une extension, un tableau de bord, un générateur de rapports", install: <code>@surea11y/core</code> },
];

/* The hero's figures: a big value and what it counts. */
export const heroStats = [
	{ value: rules.length, label: "règles d’accessibilité" },
	{ value: "60", label: "règles ACT du W3C vérifiées sur les cas de test du W3C", href: "#checked-against-the-act-corpus" },
	{ value: "957", label: "cas de test du W3C, sans faux positif", href: "#checked-against-the-act-corpus" },
];

/* Caption of the hero's terminal. */
export function HeroTerminalCaption() {
	return (
		<>
			Extrait d’une sortie réelle : la CLI analyse la page d’exemple de{" "}
			<a href="/getting-started/">Premiers pas</a>.
		</>
	);
}

export function OverviewLead() {
	return (
		<>
			<p>
				<a href="https://github.com/SureA11y/core">@surea11y/core</a> est un <strong>moteur de tests d’accessibilité</strong>.
				Vous l’exécutez dans votre suite de tests, en CI ou en ligne de commande.
			</p>
			<p>
				Il implémente le{" "}
				<a href="https://www.w3.org/TR/act-rules-format/"><span lang="en">ACT Rules Format</span></a>{" "}
				du W3C et il est vérifié sur les cas de test publiés par ACT lui-même. Quand un cas ne peut
				pas être tranché automatiquement, il le dit, et il vous explique comment le vérifier
				vous-même.
			</p>
			<p>
				<em><span lang="en">Sure</span></em> signifie être certain de ce que l’on sait, et honnête sur ce que l’on ne sait pas.
			</p>
		</>
	);
}

export function OverviewContent() {
	return (
		<>
			<Band tone="sunken">
			<h2>Quatre résultats</h2>
			<p className="home-intro">
				Chaque règle prend une décision déterministe, avec l’un de ces quatre résultats :
			</p>
			<OutcomeCards
					items={[
						{ state: "fail", code: "fail", children: <>Une violation démontrable à partir de la page. Réservé aux cas objectifs.</> },
						{ state: "pass", code: "pass", children: <>La condition de cette règle est remplie. <strong>Ce n’est pas une affirmation que la page est accessible.</strong></> },
						{ state: "unknown", code: "cantTell", children: <>Une personne doit trancher, et le résultat indique ce qui n’était pas clair.</> },
						{ state: "na", code: "notApplicable", children: <>La règle n’a rien à vérifier ici.</> },
					]}
				/>
			<p className="home-statement">
				<code>cantTell</code> est la raison d’être du projet. Un moteur qui écarte en silence ce
				qu’il ne peut pas trancher <strong>vous donne un rapport plus court et un faux sentiment de couverture</strong>. Ce sont les personnes
				qui rencontrent ensuite les obstacles qu’il a ignorés qui en paient le prix.
			</p>
			<p>
				Voir le <a href="/results-reports/output-schema/">Schéma de sortie</a> pour le résultat
				complet, et la{" "}
				<a href="/conformance/wcag-mapping/">Correspondance de conformité WCAG</a> pour la façon
				dont les résultats se combinent en un verdict par critère.
			</p>
			</Band>

			<Band>
			<h2>Ce qu’un cantTell vous apporte</h2>
			<p className="home-intro">Un <code>cantTell</code> est une question, livrée avec ce qu’il faut pour y répondre.</p>
			<div className="home-split">
			<div>
			<dl className="home-points">
				<div><dt>Des étapes pour vérifier</dt>
				<dd>
					Quelques étapes à partir de l’élément qu’il désigne, et ce que vous verrez s’il réussit
					ou s’il échoue, dans la langue de l’analyse. Voir{" "}
					<a href="/results-reports/output-schema/#how-to-check">Comment vérifier</a>.
				</dd></div>
				<div><dt>Une tendance</dt>
				<dd>
					Quand la page fournit des indices, le résultat penche vers <code>pass</code> ou{" "}
					<code>fail</code> et dit pourquoi. Une fois qu’une tendance a été comptée sur au moins
					cinq cas de test ACT, elle indique à quelle fréquence elle a eu raison ; avant cela, elle
					ne donne aucun chiffre. La décision revient toujours à une personne. Voir{" "}
					<a href="/results-reports/output-schema/#leans">Tendances</a>.
				</dd></div>
				<div><dt>Des procédures de test</dt>
				<dd>
					Pour chaque critère WCAG que les règles évaluent : les étapes qu’une personne suit dans
					un navigateur, les outils nécessaires et ce qu’il faut regarder. Utilisez-les à côté
					d’une analyse, ou seules pour un audit manuel. Voir{" "}
					<a href="/conformance/procedures/">Procédures de test</a>, ou ouvrez la{" "}
					<a href="/procedures/wcag-22-aa-checklist.html">liste de travail WCAG 2.2 AA</a>.
				</dd></div>
				<div><dt>Un rapport dans l’ordre de revue</dt>
				<dd>
					Le rapport HTML regroupe les questions en « Échec probable : à confirmer », « Réussite
					probable : à confirmer » et « À examiner par une personne », et se termine par ce qui
					reste à vérifier par une personne, critère par critère. Voir le{" "}
					<a href="/results-reports/html-report/">Rapport HTML</a>, ou ouvrez un{" "}
					<a href="/sample-report.html">exemple de rapport</a>.
				</dd></div>
			</dl>
			<p>
				En CI, les rapports JUnit et SARIF peuvent aussi faire échouer le build sur les résultats
				qui penchent vers <code>fail</code> (désactivé par défaut). Une{" "}
				<a href="/conformance/baseline/">baseline</a> accepte les résultats qu’une page a déjà, si
				bien que seuls les nouveaux font échouer le build.
			</p>
			</div>
			<ExampleFinding
				locale="fr"
				caption={<>Un résultat tiré de l’<a href="/sample-report.html">exemple de rapport</a> : une image dont le texte alternatif est un nom de fichier.</>}
				summary={<>L’équivalent textuel de cet <code>{"<img>"}</code>, « IMG_2041.jpg », ressemble à un nom de fichier.</>}
				leanLabel="Échec probable :"
				lean="Un nom de fichier, une adresse web ou un mot générique ne dit pas ce que montre l’image."
			/>
			</div>
			</Band>

			<Band tone="sunken">
			<h2>Un moteur, plusieurs paquets</h2>
			<p className="home-intro">
				surea11y est une famille de paquets autour d’un même moteur. Installez celui qui
				correspond à votre façon de tester, avec <code>@surea11y/core</code> :
			</p>
			<PackageCards items={packages} installLabel="Installer" />
			<p>
				<a href="/getting-started/">Premiers pas</a> détaille l’installation et l’utilisation de
				chaque paquet. Pour essayer le moteur sans suite de tests, chargez le{" "}
				<a href="/getting-started/standalone/#from-the-browser-console">bundle autonome</a> sur
				n’importe quelle page et analysez-la depuis la console du navigateur.
			</p>
			<p>
				Vous construisez votre propre outil sur le moteur ?{" "}
				<a href={`${core}/docs/BUILDING_ON_CORE.md`}><code>BUILDING_ON_CORE.md</code></a> (sur
				GitHub, en anglais) décrit le contrat stable et comment présenter les résultats sans leur
				faire dire plus qu’ils ne disent.
			</p>
			</Band>

			<Band>
			<h2>Ce qui le distingue encore</h2>
			<dl className="home-features">
				<div><dt>Nommez une norme, obtenez ses règles</dt>
				<dd>
					<code>{"{ wcag: { version: '2.2', level: 'AA' } }"}</code> ou{" "}
					<code>profile: 'wcag21-aa'</code> exécute les règles de cette version et de ce niveau.
					Une norme au-delà de WCAG, nationale ou la vôtre, s’ajoute sous forme de{" "}
					<a href="/configuration/packs/">pack</a>. Voir{" "}
					<a href="/configuration/engine-options/#selecting-which-rules-run">Choisir les règles à exécuter</a>.
				</dd></div>
				<div><dt>Plusieurs normes en une seule analyse</dt>
				<dd>
					<code>profile: ['wcag22-aa', 'wai-aria-1.2']</code> juge la page selon chacune, et chaque
					résultat indique ce qu’en fait chaque profil. Rien n’est compté deux fois. Voir{" "}
					<a href="/configuration/engine-options/#several-profiles">Plusieurs profils à la fois</a>.
				</dd></div>
				<div><dt>Aucun critère n’est satisfait sur des preuves partielles</dt>
				<dd>
					Un critère WCAG n’est satisfait que lorsque ses règles vérifient tout ce qu’il demande,
					et aucun ne l’est encore. Quand toutes les règles d’un critère réussissent, le critère
					revient donc <code>cantTell</code> : une personne vérifie le reste. Voir la{" "}
					<a href="/conformance/wcag-mapping/">Correspondance de conformité WCAG</a>.
				</dd></div>
				<div><dt>Les réussites de justesse sont signalées</dt>
				<dd>
					Le contraste, la taille des cibles et l’espacement du texte signalent une{" "}
					<code>margin</code> quand une réussite est passée près de la limite. Un texte à 4,52:1
					pour un minimum de 4,5:1 réussit, et la marge montre à quel point c’était juste. Voir{" "}
					<a href="/results-reports/output-schema/#margin"><code>margin</code></a>.
				</dd></div>
				<div><dt>Des échecs WCAG, pas des détails de spécification</dt>
				<dd>
					Quand seuls WAI-ARIA ou le modèle de contenu HTML sont enfreints, et que le nom, le rôle
					et la valeur dont les personnes dépendent fonctionnent toujours, les règles posent une
					question au lieu d’échouer. Pour échouer sur la spécification elle-même, ajoutez le{" "}
					<a href="/configuration/packs/#wai-aria-pack">pack WAI-ARIA</a>.
				</dd></div>
				<div><dt>Mesuré tel que le navigateur le dessine</dt>
				<dd>
					Dans un navigateur, le contraste est mesuré sur la page peinte, y compris le texte généré
					et le canevas du navigateur lui-même.
				</dd></div>
				<div><dt>Composants web et écouteurs ajoutés par script</dt>
				<dd>
					Les éléments personnalisés sont vérifiés d’après le nom, le rôle et les états qu’ils
					exposent. Deux hooks optionnels permettent à une analyse de lire les{" "}
					<code>ElementInternals</code> privés et les écouteurs d’événements ajoutés par script.
					Voir{" "}
					<a href="/getting-started/standalone/#internals-hook">Composants web aux internals privés</a>{" "}
					et{" "}
					<a href="/getting-started/standalone/#listener-and-live-region-hooks">Gestionnaires de clic et régions live</a>.
				</dd></div>
			</dl>
			</Band>

			<Band tone="feature">
			<h2 id="checked-against-the-act-corpus">Vérifié sur le corpus ACT</h2>
			<div className="home-columns">
			<p>
				Le moteur fournit {rules.length} règles. Celles qui ont un équivalent dans les{" "}
				<a href="https://www.w3.org/WAI/standards-guidelines/act/rules/"><span lang="en">W3C ACT Rules</span></a>{" "}
				sont exécutées sur les cas de test que le W3C publie pour elles : 957 exemples répartis sur
				60 règles ACT.
			</p>
			<p>
				Le moteur n’échoue sur aucun des exemples qu’ACT marque comme réussis ou non applicables,
				ni dans jsdom ni dans Chromium. Il ne signale donc aucun faux positif sur ce corpus. C’est
				un résultat sur ces exemples, pas une garantie pour toutes les pages.
			</p>
			<p>
				Parmi les exemples qu’ACT marque en échec, 22 ne sont pas signalés dans jsdom et 17 dans
				Chromium. La plupart relèvent du jugement, par exemple savoir si un titre décrit le contenu
				qui le suit.{" "}
				<a href={`${core}/docs/ACT_RULE_MAPPING.md`}><code>ACT_RULE_MAPPING.md</code></a> (sur
				GitHub, en anglais) explique chacun d’eux.
			</p>
			<p>
				Deux rapports <a href="/results-reports/earl-report/">EARL</a> enregistrent le résultat de
				chaque cas, réussites et résultats non applicables compris :{" "}
				<a href="https://surea11y.github.io/act-report/act-report.jsonld">dans jsdom</a> et{" "}
				<a href="https://surea11y.github.io/act-report/act-report-browser.jsonld">dans Chromium</a>.
			</p>
			<p>
				Voir <a href="/conformance/engine-testing/">Comment le moteur est testé</a>.
			</p>
			</div>
			</Band>

			<Band>
			<h2>Principes clés</h2>
			<dl className="home-principles">
				<div><dt>Déterministe</dt>
				<dd>Une même page, dans les mêmes conditions et avec les mêmes options, reçoit les mêmes décisions. Les animations sont figées pendant l’analyse.</dd></div>
				<div><dt>Prudent</dt>
				<dd><code>fail</code> est réservé aux violations objectives, pour que les fausses alertes restent rares.</dd></div>
				<div><dt>Traçable</dt>
				<dd>Les règles sont associées aux critères de succès WCAG auxquels elles s’appliquent.</dd></div>
				<div><dt>Sortie stable</dt>
				<dd>Les identifiants de règle et les champs du résultat ne changent pas avec la langue.</dd></div>
				<div><dt>Indépendant du framework</dt>
				<dd>S’exécute dans jsdom ou dans n’importe quel framework d’automatisation de navigateur.</dd></div>
				<div><dt>Extensible</dt>
				<dd>Ajoutez vos propres règles, profils et normes sous forme de packs.</dd></div>
				<div><dt>Localisé</dt>
				<dd>Messages en anglais, français, allemand, espagnol et japonais.</dd></div>
			</dl>
			</Band>

			<Band tone="sunken" className="home-philosophy">
			<h2>Philosophie</h2>
			<p className="home-motto">
				Automatiser ce qui peut être déterminé objectivement. Ne jamais prétendre automatiser ce qui ne peut pas l’être.
			</p>
			<p>
				Certaines exigences WCAG peuvent être vérifiées en toute confiance. D’autres demandent un
				jugement humain ou la connaissance du contexte. Un score unique efface cette différence ;
				surea11y la rapporte. C’est pour cela que <code>cantTell</code> existe.
			</p>
			</Band>

			<Band>
			<h2>Ce que surea11y ne détectera pas</h2>
			<p className="home-intro">Par exemple, surea11y ne pourra pas :</p>
			<ul className="home-limits">
				<li>confirmer qu’un texte alternatif a du <em>sens</em>, seulement qu’il est présent (il pose bien une question sur un texte alternatif qui ressemble à un nom de fichier) ;</li>
				<li>dire si un message d’erreur <em>explique</em> réellement le problème ;</li>
				<li>détecter un piège au clavier, qui demande une véritable interaction dans le temps ;</li>
				<li>zoomer sur la page : la redistribution et le texte coupé ne sont mesurés que sur une page analysée à la largeur étroite qu’ils indiquent.</li>
			</ul>
			<p>
				Certains de ces points ne sont pas vérifiés du tout, donc aucun <code>cantTell</code> ne
				les remplace : un résultat sans <code>cantTell</code> ne veut pas dire qu’ils ont été
				couverts. Voir <a href="/help/known-limitations/">Limites connues</a> pour la liste
				complète.
			</p>
			</Band>
		</>
	);
}

export function OverviewAbout() {
	return (
		<section className="stewardship" aria-labelledby="about-the-project">
			<h2 id="about-the-project" className="stewardship-label">À propos du projet</h2>
			<p className="stewardship-lead">
				surea11y est un projet <span className="stewardship-nowrap">open source</span> indépendant, développé de manière ouverte.
			</p>
			<p className="stewardship-body">
				<code>@surea11y/core</code> et tous les paquets d’intégration sont publiés sur{" "}
				<a href="https://www.npmjs.com/org/surea11y">npm</a>. Les tickets, les discussions et les
				modifications se font publiquement sur <a href="https://github.com/SureA11y">GitHub</a>, et
				les questions, les signalements d’obstacles et les contributions sont bienvenus. Voir{" "}
				<a href="https://github.com/SureA11y/core/blob/main/CONTRIBUTING.md">
					<code>CONTRIBUTING.md</code>
				</a>{" "}
				pour les règles de contribution.
			</p>
			<p className="stewardship-body" id="about-the-name">
				<strong>À propos du nom.</strong> surea11y se lit <span lang="en">« sure ally »</span>,
				« allié sûr » en anglais. « a11y » est l’abréviation courante de{" "}
				<span lang="en">accessibility</span> (accessibilité) : un a, les onze lettres du milieu,
				et un y. Écrit avec 11, il ressemble aussi à <span lang="en">« ally »</span>. Le nom dit
				donc deux choses à la fois : un allié fiable pour les équipes qui font le travail, et un
				rappel de s’assurer que l’accessibilité fait partie du produit dès le départ, pensée tôt
				et dès la conception plutôt qu’ajoutée à la fin.
			</p>
			<div className="stewardship-byline">
				<p className="stewardship-credit">
					<span className="stewardship-credit-label">Créé et actuellement maintenu par</span>{" "}
					<span className="stewardship-name">Jorge Rumoroso</span>
				</p>
				<p className="stewardship-role">
					Spécialiste de l’accessibilité numérique, avec une expérience professionnelle de l’audit
					d’accessibilité, des normes et de la gouvernance. J’ai créé surea11y comme l’outil que je voulais pour mes
					propres audits : un outil qui dit ce qu’il sait, et ce qu’il ne sait pas.
				</p>
				<p className="stewardship-link">
					<a href="https://www.linkedin.com/in/jorgerumoroso/">Profil LinkedIn</a>
				</p>
			</div>
		</section>
	);
}
