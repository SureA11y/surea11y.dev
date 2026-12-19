// The deploy publishes the same build the checks scanned, right after they pass.
export const released = new Date().toISOString().slice(0, 10);

export const formatDate = (iso, locale) =>
	new Intl.DateTimeFormat(locale, { dateStyle: "long", timeZone: "UTC" }).format(
		new Date(`${iso}T00:00:00Z`),
	);
