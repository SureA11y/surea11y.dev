import React from "react";
import engine from "../data/engine.generated.json";

export function RulesIntroContent() {
	return (
		<>
			<p>
				The {engine.composites} composite WCAG Success Criterion rollups aren't listed here. They
				aren't individually configurable rules: they belong under{" "}
				<a href="/conformance/wcag-mapping/">Conformance</a>.
			</p>
			<p>
				The Questions column counts the questions a rule can leave to a person (
				<code>cantTell</code>). Each comes with steps to answer it on the rule's page.
			</p>
			<p>
				The Severity column gives a rule's highest level. A rule grades each finding, so on a page
				its result can be lower. Its page lists every level, with why.
			</p>
			<p>
				For automatic vs. manual rules, how rule IDs are structured, and WCAG facets, see{" "}
				<a href="/rules/organization/">How rules are organized</a>.
			</p>
		</>
	);
}
