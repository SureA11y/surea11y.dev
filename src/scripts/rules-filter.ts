/* The rules catalog's filter. Without JavaScript the filter stays hidden and
   the full table shows; with it, the controls narrow the table's rows as you
   type or choose, the count is announced politely, and the choice is kept in
   the URL (?q=…&type=…&level=…&severity=…) so a filtered view can be shared. */

interface RowData {
	row: HTMLTableRowElement;
	text: string;
	type: string;
	level: string;
	severity: string;
}

// Case, width (full-width digits) and hyphens don't matter: "image alt",
// "Image-Alt" and "ｉｍａｇｅ" all find image-alt.
const normalize = (s: string) =>
	s.normalize("NFKC").toLowerCase().replace(/[-_]+/g, " ").replace(/\s+/g, " ").trim();

function setup() {
	const form = document.querySelector<HTMLElement>("[data-rules-filter]");
	const table = document.querySelector<HTMLElement>(".rules-table");
	const empty = document.querySelector<HTMLElement>("[data-rules-empty]");
	const count = document.querySelector<HTMLElement>("[data-rules-count]");
	if (!form || !table || !empty || !count) return;

	const query = form.querySelector<HTMLInputElement>('input[name="q"]')!;
	const selects = [...form.querySelectorAll<HTMLSelectElement>("select")];
	const template = form.dataset.count ?? "{shown} / {total}";

	const rows: RowData[] = [];
	for (const link of table.querySelectorAll<HTMLAnchorElement>("a[data-rule-filter]")) {
		const row = link.closest("tr");
		if (!row) continue;
		const data = JSON.parse(link.dataset.ruleFilter ?? "{}");
		rows.push({ row, text: normalize(data.q ?? ""), type: data.type, level: data.level, severity: data.severity });
	}
	const total = rows.length;

	// The URL's filter, if any, before the first count.
	const params = new URLSearchParams(location.search);
	query.value = params.get("q") ?? "";
	for (const select of selects) {
		const value = params.get(select.name) ?? "";
		if ([...select.options].some((o) => o.value === value)) select.value = value;
	}

	let announceTimer: number | undefined;

	function apply(announce: boolean) {
		const terms = normalize(query.value).split(" ").filter(Boolean);
		const chosen = Object.fromEntries(selects.map((s) => [s.name, s.value]));
		let shown = 0;
		for (const r of rows) {
			const match =
				terms.every((term) => r.text.includes(term)) &&
				(!chosen.type || r.type === chosen.type) &&
				(!chosen.level || r.level === chosen.level) &&
				(!chosen.severity || r.severity === chosen.severity);
			r.row.hidden = !match;
			if (match) shown++;
		}
		table!.hidden = shown === 0;
		empty!.hidden = shown !== 0;

		const text = template.replace("{shown}", String(shown)).replace("{total}", String(total));
		// While typing, wait for a pause so a screen reader hears one count,
		// not one per keystroke.
		window.clearTimeout(announceTimer);
		if (announce) {
			announceTimer = window.setTimeout(() => (count!.textContent = text), 500);
		} else {
			count!.textContent = text;
		}

		const next = new URLSearchParams(location.search);
		for (const [name, value] of [["q", query.value.trim()], ...Object.entries(chosen)]) {
			if (value) next.set(name, value);
			else next.delete(name);
		}
		const search = next.toString();
		history.replaceState(history.state, "", search ? `?${search}` : location.pathname);
	}

	query.addEventListener("input", () => apply(true));
	for (const select of selects) select.addEventListener("change", () => apply(false));
	for (const reset of document.querySelectorAll<HTMLButtonElement>("[data-rules-reset]")) {
		reset.addEventListener("click", () => {
			query.value = "";
			for (const select of selects) select.value = "";
			apply(false);
			query.focus();
		});
	}
	// Escape clears the field, as in a native search box.
	query.addEventListener("keydown", (event) => {
		if (event.key === "Escape" && query.value) {
			query.value = "";
			apply(false);
		}
	});

	form.hidden = false;
	apply(false);
}

setup();
