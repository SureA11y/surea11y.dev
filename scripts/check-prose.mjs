#!/usr/bin/env node
/**
 * Keeps prose readable: counts the paragraphs, list items and definitions
 * in the content components that are longer than a reader can take in one
 * go, and fails when a file has more of them than its recorded baseline.
 *
 * Why: the site's pages grew release by release, a sentence or paragraph
 * appended each time, until the homepage had a 335-word paragraph. Any
 * single addition looked harmless; this makes the sum visible in CI.
 *
 * - English: a block over 80 words. French, German and Spanish run about
 *   12% longer than the English they translate: 90 words.
 * - Japanese (written without spaces): 240 characters, about 80 English
 *   words' worth.
 * Code inside a block counts; JSX expressions ({" "}, {core}) don't.
 * A block may run up to 10% over its limit before it counts as long, so a
 * paragraph a few words over doesn't have to be cut.
 *
 * The baseline (scripts/prose-baseline.json) lists the files that still have
 * long blocks and how many, so pages not yet rewritten don't fail the build.
 * It only goes down: `--update` lowers counts and drops files that reach 0,
 * and never raises one. A file not in the baseline may have none. To raise a
 * count, edit the JSON by hand, so the reason shows up in review.
 *
 * Usage: node scripts/check-prose.mjs [--update] [--verbose]
 */
import fs from "node:fs";
import path from "node:path";

const LIMIT_WORDS = { en: 80, es: 90, fr: 90, de: 90 };
const LIMIT_CHARS = 240;
const MARGIN = 1.1;
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const BASELINE = path.join(ROOT, "scripts/prose-baseline.json");
const args = process.argv.slice(2);
const update = args.includes("--update");
const verbose = args.includes("--verbose");

function contentFiles() {
	const out = [];
	for (const dir of ["src/components", "src/data"]) {
		for (const name of fs.readdirSync(path.join(ROOT, dir))) {
			if (/Content(\.[a-z]{2})?\.jsx$/.test(name) || /^bindingUsage(\.[a-z]{2})?\.jsx$/.test(name) || name === "UsageBindingSection.jsx") {
				out.push(`${dir}/${name}`);
			}
		}
	}
	return out.sort();
}

function blockText(inner) {
	return inner
		.replace(/\{\/\*[\s\S]*?\*\/\}/g, " ")
		.replace(/\{[^{}]*\}/g, " ")
		.replace(/<[^>]+>/g, " ")
		.replace(/&[a-z]+;/g, " ")
		.replace(/\s+/g, " ")
		.trim();
}

function measure(text, locale) {
	if (locale === "ja") {
		const length = text.replace(/\s/g, "").length;
		return { length, unit: "characters", long: length > LIMIT_CHARS * MARGIN };
	}
	const length = text.split(" ").filter(Boolean).length;
	return { length, unit: "words", long: length > (LIMIT_WORDS[locale] ?? LIMIT_WORDS.en) * MARGIN };
}

function longBlocks(file) {
	const source = fs.readFileSync(path.join(ROOT, file), "utf8");
	const locale = file.match(/\.([a-z]{2})\.jsx$/)?.[1] ?? "en";
	const found = [];
	for (const match of source.matchAll(/<(p|li|dd)(?:\s[^>]*)?>([\s\S]*?)<\/\1>/g)) {
		const text = blockText(match[2]);
		const m = measure(text, locale);
		if (m.long) {
			const line = source.slice(0, match.index).split("\n").length;
			found.push({ line, ...m, start: text.slice(0, 70) });
		}
	}
	return found;
}

const baseline = fs.existsSync(BASELINE) ? JSON.parse(fs.readFileSync(BASELINE, "utf8")) : {};
const next = {};
const failures = [];
let total = 0;

for (const file of contentFiles()) {
	const blocks = longBlocks(file);
	total += blocks.length;
	const allowed = baseline[file] ?? 0;
	if (blocks.length > allowed) failures.push({ file, blocks, allowed });
	const kept = Math.min(blocks.length, allowed);
	if (kept > 0) next[file] = kept;
	if (verbose && blocks.length) {
		console.log(`${file}: ${blocks.length} long (baseline ${allowed})`);
		for (const b of blocks) console.log(`  line ${b.line}: ${b.length} ${b.unit} — ${b.start}…`);
	}
}

if (update) {
	fs.writeFileSync(BASELINE, JSON.stringify(next, null, "\t") + "\n");
	console.log(`Baseline updated: ${Object.keys(next).length} file(s) still have long blocks.`);
}

if (failures.length) {
	console.error(`Prose check: long blocks (80 words in English, 90 in French, German and Spanish, ${LIMIT_CHARS} characters in Japanese, each with a 10% margin) above the baseline.\n`);
	for (const { file, blocks, allowed } of failures) {
		console.error(`${file}: ${blocks.length} long, baseline allows ${allowed}`);
		for (const b of blocks) console.error(`  line ${b.line}: ${b.length} ${b.unit} — ${b.start}…`);
	}
	console.error(
		"\nSplit the paragraph: one idea each, enumerations as a list or <dl>, release news in the FAQ." +
			"\nSee \"Writing and markup guide\" in CLAUDE.md.",
	);
	process.exit(1);
}

console.log(`Prose check: ${total} long block(s), none above the baseline (${Object.keys(baseline).length} file(s) listed).`);
