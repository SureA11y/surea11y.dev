export interface ConformanceSection {
	href: string;
	label: string;
}

export const conformanceSections: ConformanceSection[] = [
	{ href: "/conformance/wcag-mapping/", label: "WCAG conformance mapping" },
	{ href: "/conformance/procedures/", label: "Test procedures" },
	{ href: "/conformance/baseline/", label: "Baseline / allowlist" },
	{ href: "/conformance/automation-limits/", label: "What automation can't catch" },
	{ href: "/conformance/engine-testing/", label: "How the engine is tested" },
];
