/* Progressive enhancements. The site works without any of this: each feature
   either reveals a control that was hidden, or adds one that wasn't there.
   Strings come from data attributes the server rendered in the page's language. */

const root = document.documentElement;

/* ---- Theme ----------------------------------------------------------------
   The <head> script already applied the saved or system theme before paint.
   The switch is a toggle button: pressed means dark. */
function setupTheme() {
	const toggle = document.querySelector<HTMLButtonElement>("[data-theme-toggle]");
	if (!toggle) return;
	const sync = () => toggle.setAttribute("aria-pressed", String(root.dataset.surface === "dark"));
	sync();
	toggle.hidden = false;
	toggle.addEventListener("click", () => {
		const dark = root.dataset.surface !== "dark";
		root.dataset.surface = dark ? "dark" : "light";
		try {
			localStorage.setItem("theme", dark ? "dark" : "light");
		} catch {
			/* private mode: the choice lasts for this page only */
		}
		sync();
	});
	// Follow the system while the reader hasn't chosen.
	window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", (event) => {
		let saved: string | null = null;
		try {
			saved = localStorage.getItem("theme");
		} catch {}
		if (saved) return;
		root.dataset.surface = event.matches ? "dark" : "light";
		sync();
	});
}

/* ---- Search (Pagefind) ----------------------------------------------------
   The index is built after the site (npm run build). Its UI loads on first
   open; Pagefind picks the index and interface language from <html lang>. */
declare global {
	interface Window {
		PagefindUI?: new (options: Record<string, unknown>) => unknown;
	}
}

function loadPagefind(): Promise<void> {
	if (window.PagefindUI) return Promise.resolve();
	return new Promise((resolve, reject) => {
		const css = document.createElement("link");
		css.rel = "stylesheet";
		css.href = "/pagefind/pagefind-ui.css";
		document.head.append(css);
		const script = document.createElement("script");
		script.src = "/pagefind/pagefind-ui.js";
		script.onload = () => resolve();
		script.onerror = () => reject(new Error("search index not available"));
		document.head.append(script);
	});
}

function setupSearch() {
	const open = document.querySelector<HTMLButtonElement>("[data-search-open]");
	const dialog = document.querySelector<HTMLDialogElement>(".search-dialog");
	const close = document.querySelector<HTMLButtonElement>("[data-search-close]");
	const mount = document.getElementById("site-search");
	if (!open || !dialog || !mount || typeof dialog.showModal !== "function") return;
	open.hidden = false;
	let ready = false;
	let returnTo: HTMLElement | null = null;

	const focusInput = () => mount.querySelector<HTMLInputElement>("input")?.focus();

	const show = async () => {
		if (dialog.open) return;
		const active = document.activeElement as HTMLElement | null;
		returnTo = active && active !== document.body ? active : open;
		dialog.showModal();
		if (!ready) {
			try {
				await loadPagefind();
				new window.PagefindUI!({
					element: "#site-search",
					showSubResults: true,
					showImages: false,
					resetStyles: false,
					autofocus: true,
				});
				ready = true;
			} catch {
				mount.textContent = mount.dataset.zero ?? "";
				return;
			}
		}
		requestAnimationFrame(focusInput);
	};

	open.addEventListener("click", show);
	close?.addEventListener("click", () => dialog.close());
	// A click on the backdrop (outside the dialog box) closes it.
	dialog.addEventListener("click", (event) => {
		if (event.target === dialog) dialog.close();
	});
	// Focus goes back to where the reader was: the element that had it when
	// the dialog opened (the shortcut works from anywhere), else the button.
	dialog.addEventListener("close", () => {
		const target = returnTo ?? open;
		requestAnimationFrame(() => target.focus());
	});

	document.addEventListener("keydown", (event) => {
		const target = event.target as HTMLElement | null;
		const typing = target && (target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName));
		const slash = event.key === "/" && !typing && !event.metaKey && !event.ctrlKey && !event.altKey;
		const cmdK = event.key.toLowerCase() === "k" && (event.metaKey || event.ctrlKey);
		if (slash || cmdK) {
			event.preventDefault();
			show();
		}
	});
}

/* ---- Copy buttons on code blocks ------------------------------------------ */
function setupCopy() {
	const label = root.dataset.copyLabel ?? "Copy";
	const done = root.dataset.copiedLabel ?? "Copied";
	if (!navigator.clipboard) return;

	// One polite live region announces "Copied" for every button.
	const status = document.createElement("div");
	status.className = "visually-hidden";
	status.setAttribute("role", "status");
	document.body.append(status);

	document.querySelectorAll<HTMLElement>(".code-block").forEach((block) => {
		const pre = block.querySelector("pre");
		if (!pre || block.parentElement?.classList.contains("code-wrap")) return;
		const wrap = document.createElement("div");
		wrap.className = "code-wrap";
		block.replaceWith(wrap);
		wrap.append(block);

		const button = document.createElement("button");
		button.type = "button";
		button.className = "copy-button";
		button.textContent = label;
		button.setAttribute("aria-label", `${label}: ${(block.getAttribute("aria-label") ?? "").replace(/^[^:]*:\s*/, "").slice(0, 60)}`);
		button.addEventListener("click", async () => {
			const clone = pre.cloneNode(true) as HTMLElement;
			clone.querySelectorAll(".code-prompt").forEach((node) => node.remove());
			const text = Array.from(clone.children)
				.map((line) => line.textContent ?? "")
				.join("\n");
			try {
				await navigator.clipboard.writeText(text.trimEnd());
				button.textContent = done;
				status.textContent = done;
				setTimeout(() => {
					button.textContent = label;
					status.textContent = "";
				}, 2000);
			} catch {
				/* clipboard refused: leave the button as it is */
			}
		});
		wrap.append(button);
	});
}

/* ---- "On this page": mark the section being read ------------------------- */
function setupTocSpy() {
	const links = Array.from(document.querySelectorAll<HTMLAnchorElement>(".toc a[href^='#']"));
	if (!links.length || !("IntersectionObserver" in window)) return;
	const byId = new Map(links.map((link) => [decodeURIComponent(link.hash.slice(1)), link]));
	const headings = Array.from(byId.keys())
		.map((id) => document.getElementById(id))
		.filter((el): el is HTMLElement => Boolean(el));
	const visible = new Set<string>();

	const mark = () => {
		// The first heading on screen, or else the last one scrolled past.
		let current = headings.find((h) => visible.has(h.id))?.id;
		if (!current) {
			const above = headings.filter((h) => h.getBoundingClientRect().top < 120);
			current = above[above.length - 1]?.id;
		}
		links.forEach((link) => link.removeAttribute("aria-current"));
		if (current) byId.get(current)?.setAttribute("aria-current", "location");
	};

	const observer = new IntersectionObserver(
		(entries) => {
			entries.forEach((entry) => (entry.isIntersecting ? visible.add(entry.target.id) : visible.delete(entry.target.id)));
			mark();
		},
		{ rootMargin: "-72px 0px -55% 0px" },
	);
	headings.forEach((h) => observer.observe(h));
}

setupTheme();
setupSearch();
setupCopy();
setupTocSpy();
