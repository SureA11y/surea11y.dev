import React from "react";
import { ResultGlyph } from "./design-system/results/ResultBadge.jsx";
import { t } from "../i18n/t";
import review from "../data/rules.review.generated.json";

/* Layout pieces of the homepage, shared by every language's
   OverviewContent file so the markup lives in one place and each language
   file only carries its words. Styles: src/styles/home.css. */

/* One full-width band of the page. "sunken" alternates the background;
   "dark" forces the ink surface (both themes). */
export function Band({ tone = "plain", className = "", children, ...rest }) {
	return (
		<section
			className={`home-band home-band--${tone}${className ? ` ${className}` : ""}`}
			{...rest}
		>
			<div className="home-wrap">{children}</div>
		</section>
	);
}

/* The four outcomes as cards: colour, glyph and the outcome's own value. */
export function OutcomeCards({ items }) {
	return (
		<dl className="home-outcomes">
			{items.map(({ state, code, children }) => (
				<div className={`home-outcome home-outcome--${state}`} key={code}>
					<dt>
						<ResultGlyph state={state} size={28} />
						<code>{code}</code>
					</dt>
					<dd>{children}</dd>
				</div>
			))}
		</dl>
	);
}

/* Packages as cards: what you want to do, then what to install. */
export function PackageCards({ items, installLabel }) {
	return (
		<ul className="home-packages">
			{items.map(({ id, want, install }) => (
				<li className="home-package" key={id}>
					<p className="home-package-want">{want}</p>
					<p className="home-package-install">
						<span className="home-package-label">{installLabel}</span>
						<span className="home-package-names">{install}</span>
					</p>
				</li>
			))}
		</ul>
	);
}

/* A real cantTell from the sample report (img-alt-quality on an image whose
   alt is a file name), drawn the way the HTML report presents it. The
   summary and lean are core's own text in each language (copied from
   public/<locale>/sample-report.html); the steps come from core's review
   dictionaries via rules.review.generated.json. */
export function ExampleFinding({ locale, caption, summary, leanLabel, lean }) {
	const entry = review["img-alt-quality"].find((r) => r.code === "TEXT_ALTERNATIVE_REVIEW");
	const text = entry.text[locale] ?? entry.text.en;
	const stepsLang = entry.text[locale] ? undefined : "en";
	return (
		<figure className="home-finding">
			<div className="home-finding-card">
				<div className="home-finding-head">
					<span className="home-finding-outcome">
						<ResultGlyph state="unknown" size={18} />
						<code>cantTell</code>
					</span>
					<code className="home-finding-rule">img-alt-quality</code>
				</div>
				<p className="home-finding-summary">{summary}</p>
				<pre className="home-finding-code" lang="en"><code>{'<img src="…" width="120" height="80" alt="IMG_2041.jpg">'}</code></pre>
				<p className="home-finding-lean">
					<strong>{leanLabel}</strong>
					{locale === "ja" ? "" : " "}
					{lean}
				</p>
				<p className="home-finding-label">{t("rulePage.howToCheck", locale)}</p>
				<ol className="home-finding-steps" lang={stepsLang}>
					{text.steps.map((step, i) => <li key={i}>{step}</li>)}
				</ol>
				<dl className="home-finding-verdicts" lang={stepsLang}>
					<div>
						<dt><ResultGlyph state="pass" size={18} />{t("rulePage.passWhen", locale)}</dt>
						<dd>{text.passWhen}</dd>
					</div>
					<div>
						<dt><ResultGlyph state="fail" size={18} />{t("rulePage.failWhen", locale)}</dt>
						<dd>{text.failWhen}</dd>
					</div>
				</dl>
			</div>
			<figcaption>{caption}</figcaption>
		</figure>
	);
}
