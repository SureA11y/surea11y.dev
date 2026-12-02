import React from "react";
import { wordSeparator } from "../i18n/locales";
import { DataTable } from "./design-system/data/DataTable.jsx";
import { Tag } from "./design-system/core/Tag.jsx";
import { t } from "../i18n/t";
import { RuleText, plainRuleText } from "./RuleText.jsx";

// Break long ids only at their hyphens ("presentational-children-…"), never
// mid-word; <wbr> adds a break opportunity without changing the link text.
function breakableId(id) {
	return id.split("-").map((part, i, parts) => (
		<React.Fragment key={i}>
			{part}
			{i < parts.length - 1 ? (
				<>
					-<wbr />
				</>
			) : null}
		</React.Fragment>
	));
}

/* What the catalog filter (src/scripts/rules-filter.ts) matches a row on,
   carried by the row's link: the text to search (id, title, criteria) and
   the values of the select filters. */
function filterData(row) {
	return JSON.stringify({
		q: [row.ruleId, plainRuleText(row.title), ...row.wcagSc].join(" "),
		type: row.type,
		level: row.level || "none",
		severity: row.severity,
	});
}

export function RulesTable({ caption, rows, locale = "en" }) {
	const columns = [
		{
			key: "ruleId",
			label: t("rulesTable.ruleId", locale),
			mono: true,
			wrap: true,
			width: "11rem",
			render: (value, row) => (
				<a href={`/rules/${value}/`} translate="no" data-rule-filter={filterData(row)}>
					{breakableId(value)}
				</a>
			),
		},
		{
			key: "title",
			label: t("rulesTable.title", locale),
			wrap: true,
			render: (value, row) => (
				<>
					<RuleText text={value} />
					{row.deprecated ? (
						<>
							{wordSeparator(locale)}
							<Tag tone="accent">{t("common.deprecated", locale)}</Tag>
						</>
					) : null}
				</>
			),
		},
		// Engine vocabulary, English in every language.
		{
			key: "type",
			label: t("rulesTable.type", locale),
			width: "6.5rem",
			render: (value) => (
				<span className={`rule-type rule-type-${value}`} lang="en">
					{value}
				</span>
			),
		},
		// Criteria and their level in one column, so Title keeps its width.
		{
			key: "wcagSc",
			label: `${t("rulesTable.wcagSc", locale)} · ${t("rulesTable.level", locale)}`,
			width: "8rem",
			render: (value, row) =>
				Array.isArray(value) && value.length ? (
					<span className="rule-criteria">
						<span>{value.join(", ")}</span>
						{row.level ? <Tag tone="accent2">{row.level}</Tag> : null}
					</span>
				) : (
					"—"
				),
		},
		// How many cantTell questions the rule can ask, each with "How to check"
		// steps on its page; the column header names what the number counts.
		{
			key: "questions",
			label: t("rulesTable.questions", locale),
			width: "6rem",
			render: (value, row) => (value ? <a href={`/rules/${row.ruleId}/#how-to-check`}>{value}</a> : "—"),
		},
		// Severity over confidence, in the header's order: their values never
		// overlap (critical…minor, high…low), so each reads on its own.
		{
			key: "severity",
			label: `${t("rulesTable.severity", locale)} · ${t("rulesTable.confidence", locale)}`,
			width: "8rem",
			render: (value, row) => (
				<span className="rule-weight" lang="en">
					<span>{value}</span>
					<span className="rule-confidence">{row.confidence}</span>
				</span>
			),
		},
	];

	// Below 52rem DataTable scrolls sideways (a focusable region named by the
	// caption) rather than squeezing Title; the docs column is about 58rem
	// wide at a 1280px window.
	return (
		<DataTable
			caption={caption}
			columns={columns}
			rows={rows}
			rowKey="ruleId"
			minWidth="52rem"
			dense
			className="rules-table"
		/>
	);
}
