/**
 * Tests the site's interactive features in Chromium against the built site:
 * the theme switch, search, copy buttons, "On this page", the rules catalog
 * filter and the rule page's copy button, and that every page still works
 * with JavaScript off (the features are progressive enhancement).
 *
 * Each test drives the page the way a reader does (keyboard included) and
 * checks what they'd notice: focus, state announced to assistive technology,
 * the result on screen. A failure prints which step broke.
 *
 * Usage: npm run build && npm run check:interactions
 */
import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);
const { chromium } = require("playwright");

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const DIST = path.join(ROOT, "dist");
if (!fs.existsSync(path.join(DIST, "pagefind"))) {
	console.error("No dist/ with a search index — run `npm run build` first.");
	process.exit(2);
}

const TYPES = {
	".html": "text/html; charset=utf-8",
	".css": "text/css",
	".js": "text/javascript",
	".json": "application/json",
	".svg": "image/svg+xml",
	".wasm": "application/wasm",
	".png": "image/png",
};

function serve() {
	const server = http.createServer((req, res) => {
		let file = path.join(DIST, decodeURIComponent(new URL(req.url, "http://x").pathname));
		if (fs.existsSync(file) && fs.statSync(file).isDirectory()) file = path.join(file, "index.html");
		if (!file.startsWith(DIST) || !fs.existsSync(file)) {
			res.writeHead(404);
			return res.end();
		}
		res.writeHead(200, { "content-type": TYPES[path.extname(file)] ?? "application/octet-stream" });
		fs.createReadStream(file).pipe(res);
	});
	return new Promise((resolve) => server.listen(0, "127.0.0.1", () => resolve(server)));
}

class Failure extends Error {}
function expect(condition, message) {
	if (!condition) throw new Failure(message);
}

const server = await serve();
const origin = `http://127.0.0.1:${server.address().port}`;
const browser = await chromium.launch();
const tests = [];
const test = (name, fn) => tests.push({ name, fn });

async function page(options = {}) {
	const context = await browser.newContext({ viewport: { width: 1280, height: 900 }, ...options });
	return { context, page: await context.newPage() };
}

/* ---- Theme --------------------------------------------------------------- */
test("theme follows the system setting before any choice", async () => {
	for (const scheme of ["light", "dark"]) {
		const { context, page: p } = await page({ colorScheme: scheme });
		await p.goto(origin + "/");
		expect((await p.getAttribute("html", "data-surface")) === scheme, `system ${scheme}: page is not ${scheme}`);
		const pressed = await p.getAttribute("[data-theme-toggle]", "aria-pressed");
		expect(pressed === String(scheme === "dark"), `system ${scheme}: toggle aria-pressed is ${pressed}`);
		await context.close();
	}
});

test("theme toggle switches, announces its state, and is remembered", async () => {
	const { context, page: p } = await page({ colorScheme: "light" });
	await p.goto(origin + "/configuration/");
	const toggle = p.locator("[data-theme-toggle]");
	expect(await toggle.isVisible(), "toggle is not visible");
	await toggle.focus();
	await p.keyboard.press("Enter");
	expect((await p.getAttribute("html", "data-surface")) === "dark", "Enter on the toggle did not switch to dark");
	expect((await toggle.getAttribute("aria-pressed")) === "true", "aria-pressed did not become true");
	await p.goto(origin + "/rules/");
	expect((await p.getAttribute("html", "data-surface")) === "dark", "dark choice not remembered on the next page");
	await context.close();
});

/* ---- Search -------------------------------------------------------------- */
test("search opens with /, finds pages, and Escape returns focus", async () => {
	const { context, page: p } = await page();
	await p.goto(origin + "/configuration/engine-options/");
	const link = p.locator(".toc a").first();
	await link.focus();
	await p.keyboard.press("/");
	await p.waitForSelector(".pagefind-ui__search-input", { timeout: 8000 });
	expect(await p.locator(".search-dialog").evaluate((d) => d.open), "dialog did not open");
	expect(
		await p.evaluate(() => document.activeElement?.classList.contains("pagefind-ui__search-input")),
		"focus is not in the search field",
	);
	await p.keyboard.type("baseline");
	await p.waitForSelector(".pagefind-ui__result-link", { timeout: 8000 });
	const hrefs = await p.$$eval(".pagefind-ui__result-link", (as) => as.map((a) => a.getAttribute("href")));
	expect(hrefs.some((h) => h.startsWith("/conformance/baseline/")), `no Baseline result: ${hrefs.slice(0, 5)}`);
	const titles = await p.$$eval(".pagefind-ui__result-link", (as) => as.map((a) => a.textContent));
	expect(!titles.some((t) => t.includes("#")), `heading anchors leaked into results: ${titles.filter((t) => t.includes("#"))[0]}`);
	await p.keyboard.press("Escape");
	await p.waitForTimeout(100);
	expect(!(await p.locator(".search-dialog").evaluate((d) => d.open)), "Escape did not close the dialog");
	expect(await link.evaluate((a) => a === document.activeElement), "focus did not return to where it was");
	await context.close();
});

test("search opens with Ctrl+K and searches the page's language", async () => {
	const { context, page: p } = await page();
	await p.goto(origin + "/ja/help/faq/");
	await p.keyboard.press("Control+k");
	await p.waitForSelector(".pagefind-ui__search-input", { timeout: 8000 });
	await p.keyboard.type("ベースライン");
	await p.waitForSelector(".pagefind-ui__result-link", { timeout: 8000 });
	const hrefs = await p.$$eval(".pagefind-ui__result-link", (as) => as.map((a) => a.getAttribute("href")));
	expect(hrefs.length > 0 && hrefs.every((h) => h.startsWith("/ja/")), `Japanese search left /ja/: ${hrefs.slice(0, 3)}`);
	await context.close();
});

/* ---- Copy buttons -------------------------------------------------------- */
test("copy button copies a command without its prompt and says so", async () => {
	const { context, page: p } = await page();
	await context.grantPermissions(["clipboard-read", "clipboard-write"]);
	await p.goto(origin + "/getting-started/playwright/");
	const button = p.locator(".code-wrap .copy-button").first();
	await button.focus();
	expect(await button.isVisible(), "copy button not visible on keyboard focus");
	await p.keyboard.press("Enter");
	const copied = await p.evaluate(() => navigator.clipboard.readText());
	expect(copied.startsWith("npm install"), `clipboard holds ${JSON.stringify(copied.slice(0, 40))}`);
	expect(!copied.includes("$ "), "the $ prompt was copied");
	const status = await p.locator("[role=status]").last().textContent();
	expect(status === "Copied", `status region says ${JSON.stringify(status)}`);
	await context.close();
});

/* ---- On this page ---------------------------------------------------------- */
test("'On this page' marks the section being read", async () => {
	const { context, page: p } = await page();
	await p.goto(origin + "/help/faq/");
	const target = p.locator(".toc a").nth(3);
	const id = (await target.getAttribute("href")).slice(1);
	await p.locator(`[id="${id}"]`).scrollIntoViewIfNeeded();
	await p.evaluate((i) => document.getElementById(i).scrollIntoView({ block: "start" }), id);
	await p.waitForTimeout(300);
	expect((await target.getAttribute("aria-current")) === "location", `section ${id} not marked current`);
	expect((await p.locator(".toc a[aria-current]").count()) === 1, "more than one section marked current");
	await context.close();
});

/* ---- Rules catalog filter ------------------------------------------------- */
const visibleRows = (p) => p.locator(".rules-table tbody tr:not([hidden])").count();

test("rules filter narrows, announces the count, keeps the URL, and resets", async () => {
	const { context, page: p } = await page();
	await p.goto(origin + "/rules/");
	const total = await p.locator(".rules-table tbody tr").count();
	expect(total > 100, `catalog has only ${total} rows`);
	await p.fill("#rules-filter-q", "image alt");
	await p.waitForTimeout(700);
	const shown = await visibleRows(p);
	expect(shown > 0 && shown < total, `"image alt" shows ${shown} of ${total}`);
	const count = await p.locator("[data-rules-count]").textContent();
	expect(count.includes(String(shown)) && count.includes(String(total)), `count says ${JSON.stringify(count)}`);
	expect(new URL(p.url()).searchParams.get("q") === "image alt", `URL is ${p.url()}`);
	await p.selectOption("#rules-filter-type", "manual");
	await p.fill("#rules-filter-q", "zzzz-no-such-rule");
	await p.waitForTimeout(700);
	expect(await p.locator("[data-rules-empty]").isVisible(), "no-match message not shown");
	await p.locator("[data-rules-empty] [data-rules-reset]").click();
	expect((await visibleRows(p)) === total, "reset did not show every rule");
	expect(await p.evaluate(() => document.activeElement?.id === "rules-filter-q"), "focus not back in the filter field");
	await context.close();
});

test("a shared filter URL opens filtered", async () => {
	const { context, page: p } = await page();
	await p.goto(origin + "/ja/rules/?q=contrast&severity=serious");
	const shown = await visibleRows(p);
	expect(shown > 0 && shown < 20, `filtered URL shows ${shown} rows`);
	expect((await p.inputValue("#rules-filter-q")) === "contrast", "filter field not restored from the URL");
	await context.close();
});

test("rule page copy-ID button copies the rule id", async () => {
	const { context, page: p } = await page();
	await context.grantPermissions(["clipboard-read", "clipboard-write"]);
	await p.goto(origin + "/rules/resize-text-content-loss/");
	const button = p.locator("[data-copy-id]");
	expect(await button.isVisible(), "copy-ID button not visible");
	await button.click();
	expect((await p.evaluate(() => navigator.clipboard.readText())) === "resize-text-content-loss", "rule id not copied");
	await context.close();
});

/* ---- Without JavaScript ----------------------------------------------------- */
test("without JavaScript, the enhancements stay hidden and content is complete", async () => {
	const { context, page: p } = await page({ javaScriptEnabled: false });
	await p.goto(origin + "/rules/");
	expect(!(await p.locator("[data-search-open]").isVisible()), "search button visible without JavaScript");
	expect(!(await p.locator("[data-theme-toggle]").isVisible()), "theme toggle visible without JavaScript");
	expect(!(await p.locator("[data-rules-filter]").isVisible()), "rules filter visible without JavaScript");
	const rows = await p.locator(".rules-table tbody tr").count();
	expect((await visibleRows(p)) === rows && rows > 100, "not every rule visible without JavaScript");
	expect((await p.getAttribute("html", "data-surface")) === null, "a theme was applied without JavaScript");
	await p.goto(origin + "/getting-started/playwright/");
	expect((await p.locator(".page-nav a").count()) >= 1, "previous/next links missing");
	await context.close();
});

let failed = 0;
for (const { name, fn } of tests) {
	try {
		await fn();
		console.log(`✓ ${name}`);
	} catch (error) {
		failed++;
		console.log(`✕ ${name}\n    ${error instanceof Failure ? error.message : error.stack}`);
	}
}
await browser.close();
server.close();
console.log(`\n${tests.length - failed} of ${tests.length} passed`);
process.exit(failed ? 1 : 0);
