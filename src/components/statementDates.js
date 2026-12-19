// The manual test date is set by hand. The release date is the build's: the deploy
// publishes the same build the checks scanned, right after they pass.
export const manualTest = "2026-12-19";
export const released = new Date().toISOString().slice(0, 10);

export const formatDate = (iso, locale) =>
	new Intl.DateTimeFormat(locale, { dateStyle: "long", timeZone: "UTC" }).format(
		new Date(`${iso}T00:00:00Z`),
	);
