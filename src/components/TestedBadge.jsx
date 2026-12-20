import React from "react";

const dims = { 20: 128, 26: 166, 32: 204 };

// Both variants are rendered and CSS shows the one for the current theme,
// because the theme is a toggle on <html>, not only the system setting.
export function TestedBadge({ href, size = 32, lang }) {
	const img = (variant) => (
		<img
			className={`tested-badge tested-badge-${variant}`}
			src={`/badge/surea11y-tested-${variant}-${size}.svg`}
			alt="SureA11y tested"
			lang={lang}
			width={dims[size]}
			height={size}
		/>
	);
	return (
		<a href={href}>
			{img("light")}
			{img("dark")}
		</a>
	);
}
