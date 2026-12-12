import React from "react";
import { Tag } from "./design-system/core/Tag.jsx";
import { CodeBlock } from "./design-system/core/CodeBlock.jsx";
import { ResultBadge, ResultGlyph } from "./design-system/results/ResultBadge.jsx";
import { RESULT_STATES } from "./design-system/results/resultStates.js";
import { Callout } from "./design-system/feedback/Callout.jsx";
import { RuleText } from "./RuleText.jsx";
import { t, tOr } from "../i18n/t";
import { Trans } from "../i18n/Trans.jsx";
import { wordSeparator } from "../i18n/locales";

/* The inline labels ("Applies to.", "適用範囲：") read as run-in labels in
   prose; as section headings they drop the closing punctuation. */
function asHeading(label) {
	return label.replace(/\s*[.:：。]\s*$/u, "");
}

/** Rule prose: paragraphs separated by blank lines, a block of "- " lines is a list. */
function RichText({ text }) {
	return text
		.split("\n\n")
		.map((block) => block.trim())
		.filter(Boolean)
		.map((block, i) => {
			const lines = block
				.split("\n")
				.map((line) => line.trim())
				.filter(Boolean);
			if (lines.length > 0 && lines.every((line) => line.startsWith("- "))) {
				return (
					<ul key={i}>
						{lines.map((line, j) => (
							<li key={j}>
								<RuleText text={line.slice(2)} />
							</li>
						))}
					</ul>
				);
			}
			return (
				<p key={i}>
					<RuleText text={block} />
				</p>
			);
		});
}

function Section({ title, id, children }) {
	return (
		<section className="rule-section">
			<h2 id={id}>{title}</h2>
			{children}
		</section>
	);
}

/* The rule at a glance. Engine vocabulary (type, confidence, severity, WCAG
   principle) stays English in every language, marked so screen readers read
   it as English. */
function RuleFacts({ rule, questions, levels, locale }) {
	const fail = <code>fail</code>;
	return (
		<dl className="rule-facts">
			<div className="fact fact-id">
				<dt>{t("rulesTable.ruleId", locale)}</dt>
				<dd>
					<code className="rule-id" translate="no" data-rule-id>
						{rule.ruleId}
					</code>
					<button
						type="button"
						className="copy-id"
						hidden
						data-copy-id={rule.ruleId}
						data-copied-label={t("code.copied", locale)}
					>
						{t("rulePage.copyId", locale)}
					</button>
				</dd>
			</div>
			<div className="fact">
				<dt>{t("rulesTable.type", locale)}</dt>
				<dd>
					<span className="fact-value" lang="en">
						{rule.type}
					</span>
					<span className="fact-hint">
						<Trans k={`rulePage.typeHint.${rule.type}`} locale={locale} values={{ fail }} />
					</span>
				</dd>
			</div>
			<div className="fact">
				<dt>{t("rulesTable.wcagSc", locale)}</dt>
				<dd>
					{rule.wcagSc.length ? (
						<span className="fact-value">{rule.wcagSc.join(", ")}</span>
					) : (
						<span className="fact-value fact-none">{t("rulePage.noCriterion", locale)}</span>
					)}
				</dd>
			</div>
			<div className="fact">
				<dt>{t("rulesTable.level", locale)}</dt>
				<dd>
					{rule.level ? (
						<Tag tone="accent2">{rule.level}</Tag>
					) : (
						<span className="fact-value fact-none">{t("rulePage.noCriterion", locale)}</span>
					)}
				</dd>
			</div>
			{rule.category ? (
				<div className="fact">
					<dt>{t("rulePage.principle", locale)}</dt>
					<dd>
						<span className="fact-value" lang="en">
							{rule.category}
						</span>
					</dd>
				</div>
			) : null}
			<div className="fact">
				<dt>{t("rulesTable.confidence", locale)}</dt>
				<dd>
					<span className="fact-value" lang="en">
						{rule.confidence}
					</span>
				</dd>
			</div>
			<div className="fact">
				<dt>{t("rulesTable.severity", locale)}</dt>
				<dd>
					<span className="fact-value" lang="en">
						{rule.severity}
					</span>
					{levels ? (
						<a className="fact-hint" href="#severity">
							{levels > 1
								? t("rulePage.severityHint.many", locale, { n: levels })
								: t("rulePage.severityHint.one", locale)}
						</a>
					) : null}
				</dd>
			</div>
			{questions ? (
				<div className="fact">
					<dt>{t("rulesTable.questions", locale)}</dt>
					<dd>
						<span className="fact-value">{questions}</span>
						<a className="fact-hint" href="#how-to-check">
							{t("rulePage.howToCheck", locale)}
						</a>
					</dd>
				</div>
			) : null}
			{rule.deprecated ? (
				<div className="fact">
					<dt>{t("rulePage.deprecatedTitle", locale)}</dt>
					<dd>
						<Tag tone="accent">{t("common.deprecated", locale)}</Tag>
					</dd>
				</div>
			) : null}
		</dl>
	);
}

function Examples({ rule, locale }) {
	return (
		<Section title={t("rulePage.examples", locale)}>
			<ol className="examples">
				{rule.examples.map((example, i) => (
					<li className={`example example-${example.state}`} key={i}>
						<h3 className="example-heading" id={`example-${i + 1}`}>
							<span className="visually-hidden">
								{t("rulePage.exampleHeading", locale, { n: i + 1 })}
								{wordSeparator(locale)}
							</span>
							<ResultBadge lang="en" state={example.state} />
							{example.context ? (
								<span className="example-context">
									<span className="visually-hidden">{wordSeparator(locale) ? ", " : "、"}</span>
									{t(`rulePage.exampleContext.${example.context}`, locale)}
								</span>
							) : null}
						</h3>
						<CodeBlock
							lang="html"
							lines={example.html.split("\n")}
							// Numbered, and with the badge's own outcome word, so that the
							// examples' regions don't share a name.
							aria-label={t("rulePage.exampleCodeLabel", locale, {
								n: i + 1,
								outcome: RESULT_STATES[example.state].word,
								ruleId: rule.ruleId,
							})}
						/>
						<p className="example-explanation">
							<RuleText text={example.explanation} />
						</p>
					</li>
				))}
			</ol>
		</Section>
	);
}

// Core translates every rule's "How to check" steps itself; a locale it
// doesn't ship falls back to English, marked as such.
function ReviewQuestions({ review, locale }) {
	return (
		<Section title={t("rulePage.howToCheck", locale)} id="how-to-check">
			<p>
				<Trans
					k="rulePage.howToCheckIntro"
					locale={locale}
					values={{
						cantTell: <code>cantTell</code>,
						howToCheck: <code>howToCheck</code>,
						schema: (
							<a href="/results-reports/output-schema/#how-to-check">
								{tOr("nav:/results-reports/output-schema/", locale, "Output schema")}
							</a>
						),
					}}
				/>
			</p>
			{review.map(({ code, text }) => {
				const textLang = text[locale] ? locale : "en";
				const { steps, passWhen, failWhen } = text[textLang];
				return (
					<div className="review-question" key={code}>
						<h3 id={`how-to-check-${code.toLowerCase().replace(/_/g, "-")}`}>
							<code translate="no">{code}</code>
						</h3>
						<div lang={textLang === locale ? undefined : textLang}>
							<ol className="review-steps">
								{steps.map((step, i) => (
									<li key={i}>{step}</li>
								))}
							</ol>
							{/* Colour, glyph and word: the word is the label itself. */}
							<dl className="review-verdicts">
								<div className="verdict verdict-pass">
									<dt>
										<ResultGlyph state="pass" />
										{asHeading(t("rulePage.passWhen", textLang))}
									</dt>
									<dd>{passWhen}</dd>
								</div>
								<div className="verdict verdict-fail">
									<dt>
										<ResultGlyph state="fail" />
										{asHeading(t("rulePage.failWhen", textLang))}
									</dt>
									<dd>{failWhen}</dd>
								</div>
							</dl>
						</div>
					</div>
				);
			})}
		</Section>
	);
}

// Core translates each rule's severity levels; a locale it doesn't ship falls
// back to English, marked as such.
function SeverityLevels({ levels, locale }) {
	const codeSeparator = wordSeparator(locale) ? ", " : "、";
	return (
		<Section title={t("rulePage.severityLevels", locale)} id="severity">
			<p>
				<Trans
					k={levels.length > 1 ? "rulePage.severityIntro.many" : "rulePage.severityIntro.one"}
					locale={locale}
					values={{
						severity: <code>severity</code>,
						basis: <code>severityBasis</code>,
						schema: (
							<a href="/results-reports/output-schema/#severity-and-confidence-values">
								{tOr("nav:/results-reports/output-schema/", locale, "Output schema")}
							</a>
						),
					}}
				/>
			</p>
			<dl className="severity-levels">
				{levels.map(({ severity, key, reasonCodes, text }) => {
					const textLang = text[locale] ? locale : "en";
					return (
						<div className="severity-level" key={key}>
							<dt>
								<code lang="en">{severity}</code>
							</dt>
							<dd lang={textLang === locale ? undefined : textLang}>
								<p className="severity-when">{text[textLang].when}</p>
								<p className="severity-why">
									<strong>{t("rulePage.severityWhy", textLang)}</strong>
									{wordSeparator(textLang)}
									{text[textLang].why}
								</p>
								{reasonCodes.length ? (
									<p className="severity-codes">
										{t("rulePage.severityCodes", textLang)}
										{wordSeparator(textLang)}
										{reasonCodes.map((code, i) => (
											<React.Fragment key={code}>
												{i ? codeSeparator : null}
												<code translate="no">{code}</code>
											</React.Fragment>
										))}
									</p>
								) : null}
							</dd>
						</div>
					);
				})}
			</dl>
		</Section>
	);
}

function Deprecation({ rule, locale }) {
	return (
		<Callout tone="note" title={t("rulePage.deprecatedTitle", locale)}>
			<p>
				{rule.deprecation?.replacedBy ? (
					<Trans
						k={rule.deprecation?.sinceVersion ? "rulePage.replacedBySince" : "rulePage.replacedBy"}
						locale={locale}
						values={{
							rule: (
								<a href={`/rules/${rule.deprecation.replacedBy}/`}>
									<code>{rule.deprecation.replacedBy}</code>
								</a>
							),
							version: rule.deprecation?.sinceVersion,
						}}
					/>
				) : (
					t("rulePage.deprecatedFallback", locale)
				)}
				{rule.deprecation?.reason ? `${wordSeparator(locale)}${rule.deprecation.reason}` : ""}
			</p>
			<p>
				<Trans
					k="rulePage.deprecatedBody"
					locale={locale}
					values={{
						policy: (
							<a href="https://github.com/SureA11y/core/blob/main/docs/API_STABILITY.md">
								{t("rulePage.deprecatedPolicyLink", locale)}
							</a>
						),
						runOnly: <code>runOnly</code>,
					}}
				/>
			</p>
		</Callout>
	);
}

/**
 * `related`: the related rules' ids and (localized) titles, in
 * `rule.relatedRuleIds` order.
 */
export function RulePage({ rule, review, severities, related = [], locale = "en" }) {
	const schemaLink = (anchor) => (
		<a href={`/results-reports/output-schema/#${anchor}`}>
			{tOr("nav:/results-reports/output-schema/", locale, "Output schema")}
		</a>
	);
	return (
		<article className="rule">
			<h1>
				<RuleText text={rule.title} />
			</h1>
			{rule.description ? (
				<p className="rule-description">
					<RuleText text={rule.description} />
				</p>
			) : null}

			<RuleFacts rule={rule} questions={review?.length ?? 0} levels={severities?.length ?? 0} locale={locale} />

			{rule.deprecated ? <Deprecation rule={rule} locale={locale} /> : null}

			{rule.applicability ? (
				<Section title={asHeading(t("rulePage.appliesTo", locale))}>
					<RichText text={rule.applicability} />
				</Section>
			) : null}

			{rule.expectation || rule.margin ? (
				<Section title={asHeading(t("rulePage.expectation", locale))}>
					{rule.expectation ? <RichText text={rule.expectation} /> : null}
					{rule.margin ? (
						<div className="rule-note rule-margin">
							<p className="rule-note-label">{asHeading(t("rulePage.margin", locale))}</p>
							<p>
								<Trans
									k={rule.margin.limit === "max" ? "rulePage.marginBody.max" : "rulePage.marginBody.min"}
									locale={locale}
									values={{
										measure: <code>{rule.margin.measure}</code>,
										unit: t(
											rule.margin.unit === "px" ? "rulePage.marginUnit.px" : "rulePage.marginUnit.ratio",
											locale
										),
										margin: <code>margin</code>,
										schema: schemaLink("margin"),
									}}
								/>
							</p>
						</div>
					) : null}
				</Section>
			) : null}

			{rule.reports ? (
				<Section title={asHeading(t("rulePage.reports", locale))}>
					<div className="rule-reports" lang={rule.reportsLang}>
						<RichText text={rule.reports} />
					</div>
					<p className="rule-note">
						<Trans
							k="rulePage.reportsNote"
							locale={locale}
							values={{
								details: <code>data.details</code>,
								reasonCode: <code>reasonCode</code>,
								schema: schemaLink("occurrence"),
							}}
						/>
					</p>
				</Section>
			) : null}

			{severities?.length ? <SeverityLevels levels={severities} locale={locale} /> : null}

			<Examples rule={rule} locale={locale} />

			{review?.length ? <ReviewQuestions review={review} locale={locale} /> : null}

			{related.length ? (
				<Section title={t("rulePage.relatedRules", locale)}>
					<ul className="related-rules">
						{related.map(({ ruleId, title }) => (
							<li key={ruleId}>
								<a href={`/rules/${ruleId}/`}>
									<span className="related-id" translate="no">
										{ruleId}
									</span>
									<span className="related-title">
										<RuleText text={title} />
									</span>
								</a>
							</li>
						))}
					</ul>
				</Section>
			) : null}

			<p className="view-source">
				<a href={`https://github.com/SureA11y/core/blob/main/${rule.sourcePath}`}>{t("rulePage.viewSource", locale)}</a>
			</p>
		</article>
	);
}
