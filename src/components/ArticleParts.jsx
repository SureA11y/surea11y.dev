import React from "react";
import engine from "../data/engine.generated.json";
import review from "../data/rules.review.generated.json";
import { ResultGlyph } from "./design-system/results/ResultBadge.jsx";
import { CodeBlock } from "./design-system/core/CodeBlock.jsx";
import { wordSeparator } from "../i18n/locales";

/* Layout pieces of the "What automation can't catch" article, shared by every
   language's file so each carries only its words. Styles: src/styles/article.css. */

export const rule = (id) => (
	<a href={`/rules/${id}/`}>
		<code>{id}</code>
	</a>
);

/* The article at a glance: what a scan can and can't do, side by side. */
export function AtAGlance({ id, title, columns }) {
	return (
		<section className="article-glance" aria-labelledby={id}>
			<h2 id={id}>{title}</h2>
			<div className="article-glance-columns">
				{columns.map(({ key, title: columnTitle, items }) => (
					<div className={`article-glance-column article-glance-column--${key}`} key={key}>
						<h3 id={`${id}-${key}`}>{columnTitle}</h3>
						<ul>
							{items.map((item, i) => (
								<li key={i}>{item}</li>
							))}
						</ul>
					</div>
				))}
			</div>
		</section>
	);
}

/* Numbered cards, each linking to the section that covers it. */
export function WayCards({ items }) {
	return (
		<ol className="article-ways">
			{items.map(({ href, title, text }) => (
				<li className="article-way" key={href}>
					<p className="article-way-title">
						<a href={href}>{title}</a>
					</p>
					<p>{text}</p>
				</li>
			))}
		</ol>
	);
}

/* A sentence set large to pause the reading. Its text appears nowhere else on the page. */
export function Statement({ children }) {
	return <p className="article-statement">{children}</p>;
}

/* Cases a scan passes: the page, why the scan passes it, and, on demand, what surea11y does. */
export function CaseList({ rows, whyLabel, engineLabel }) {
	return (
		<dl className="article-cases">
			{rows.map((row) => (
				<div className="article-case" key={row.id}>
					<dt>{row.case}</dt>
					<dd>
						<span className="article-label">{whyLabel}</span>
						{row.why}
					</dd>
					<dd>
						<details className="article-case-engine">
							<summary>{engineLabel}</summary>
							<p>{row.engine}</p>
						</details>
					</dd>
				</div>
			))}
		</dl>
	);
}

/* The WCAG criteria no rule touches, as one card per reason. A criterion a core
   update adds lands under the last group, so a changed list shows up. Unspaced
   languages quote the title, so a title starting with a digit stays apart from the number. */
export function UnseenCriteria({ locale, groups, other, level }) {
	const gap = wordSeparator(locale);
	const all = engine.procedures.criteriaWithoutRules;
	const known = new Set(groups.flatMap((g) => g.ids));
	return (
		<div className="article-unseen">
			{[...groups, { key: "other", ...other, ids: all.filter((c) => !known.has(c.id)).map((c) => c.id) }]
				.map((g) => ({ ...g, items: all.filter((c) => g.ids.includes(c.id)) }))
				.filter((g) => g.items.length)
				.map((g) => (
					<section className="article-unseen-group" key={g.key} aria-labelledby={`no-rule-${g.key}`}>
						<h3 id={`no-rule-${g.key}`}>{g.title}</h3>
						<p>{g.why}</p>
						<ul>
							{g.items.map((c) => (
								<li key={c.id}>
									{c.id}
									{gap ? (
										<>
											{gap}
											{c.title[locale] ?? c.title.en}
											{gap}
										</>
									) : (
										<>「{c.title[locale] ?? c.title.en}」</>
									)}
									<span className="article-level">{level(c.level)}</span>
								</li>
							))}
						</ul>
					</section>
				))}
		</div>
	);
}

/* Three facets of the worked example, one per automation level. */
export function FacetExample({ locale, notes }) {
	const { shown } = engine.procedures.example;
	return (
		<dl className="article-facet-example">
			{shown.map((facet) => (
				<div className={`article-facet article-facet--${facet.automation}`} key={facet.id}>
					<dt>{facet.label[locale] ?? facet.label.en}</dt>
					<dd>{notes[facet.id]}</dd>
				</div>
			))}
		</dl>
	);
}

/* Facet counts as a bar; the legend carries the numbers, so the bar is hidden from assistive technology. */
export function FacetBar({ labels, caption }) {
	const { facets } = engine.procedures;
	const order = ["full", "partial", "manual"];
	return (
		<figure className="article-facet-bar">
			<div className="article-bar" aria-hidden="true">
				{order.map((key) => (
					<span className={`article-bar-part article-facet--${key}`} style={{ flexGrow: facets[key] }} key={key} />
				))}
			</div>
			<dl className="article-bar-legend">
				{order.map((key) => (
					<div className={`article-facet--${key}`} key={key}>
						<dt>
							<span className="article-swatch" aria-hidden="true" />
							{facets[key]}
						</dt>
						<dd>{labels[key]}</dd>
					</div>
				))}
			</dl>
			<figcaption>{caption}</figcaption>
		</figure>
	);
}

/* A real cantTell from the sample report: img-alt-quality on an image whose alt
   is a file name. Summary and lean are core's text in each language; the steps
   come from core's review dictionaries. */
export function FindingExample({ locale, labels, summary, lean, caption }) {
	const entry = review["img-alt-quality"].find((r) => r.code === "TEXT_ALTERNATIVE_REVIEW");
	const text = entry.text[locale] ?? entry.text.en;
	const stepsLang = entry.text[locale] ? undefined : "en";
	return (
		<figure className="article-finding">
			<div className="article-finding-card">
				<p className="article-finding-head">
					<span className="article-finding-outcome">
						<ResultGlyph state="unknown" size={18} />
						<code>cantTell</code>
					</span>
					<code>img-alt-quality</code>
				</p>
				<CodeBlock lines={['<img src="…" width="120" height="80" alt="IMG_2041.jpg">']} />
				<dl>
					<dt>{labels.summary}</dt>
					<dd>{summary}</dd>
					<dt>{labels.lean}</dt>
					<dd>{lean}</dd>
				</dl>
				<details className="article-finding-steps">
					<summary>{labels.steps}</summary>
					<ol lang={stepsLang}>
						{text.steps.map((step, i) => (
							<li key={i}>{step}</li>
						))}
					</ol>
					<dl lang={stepsLang}>
						<dt>{labels.pass}</dt>
						<dd>{text.passWhen}</dd>
						<dt>{labels.fail}</dt>
						<dd>{text.failWhen}</dd>
					</dl>
				</details>
			</div>
			<figcaption>{caption}</figcaption>
		</figure>
	);
}

/* Where to go after the article: one card per next step. */
export function NextSteps({ items }) {
	return (
		<div className="article-next">
			{items.map(({ key, title, children }) => (
				<section className="article-next-card" key={key} aria-labelledby={`next-${key}`}>
					<h3 id={`next-${key}`}>{title}</h3>
					{children}
				</section>
			))}
		</div>
	);
}
