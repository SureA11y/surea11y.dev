#!/usr/bin/env node
/**
 * Checks that public/badge/ is an exact copy of the official badge files in
 * the branding repo (../branding/assets/badges), which is their source of
 * truth. Badge URLs are permanent, so a file missing here is an error, not a
 * cleanup.
 *
 * Usage: node scripts/check-badges.mjs [brandingBadgesDir]
 */
import fs from "node:fs";
import path from "node:path";

const SITE = path.resolve("public/badge");
const BRAND = path.resolve(process.argv[2] ?? "../branding/assets/badges");
const NAME = /^surea11y-tested-(light|dark|mono-light|mono-dark)-(20|26|32)\.svg$/;

if (!fs.existsSync(BRAND)) {
	console.log(`check:badges skipped: ${BRAND} not found (needs the branding repo alongside this one).`);
	process.exit(0);
}

const official = fs.readdirSync(BRAND).filter((f) => NAME.test(f)).sort();
const site = fs.existsSync(SITE) ? fs.readdirSync(SITE).filter((f) => f.endsWith(".svg")).sort() : [];
const problems = [];

for (const f of official) {
	if (!site.includes(f)) problems.push(`missing: public/badge/${f}`);
	else if (!fs.readFileSync(path.join(SITE, f)).equals(fs.readFileSync(path.join(BRAND, f)))) {
		problems.push(`differs from branding: public/badge/${f}`);
	}
}
for (const f of site) if (!official.includes(f)) problems.push(`not an official badge file: public/badge/${f}`);

if (problems.length) {
	console.error(`check:badges found ${problems.length} problem(s):\n  ${problems.join("\n  ")}`);
	console.error("Re-copy the files from the branding repo rather than editing them here.");
	process.exit(1);
}
console.log(`check:badges: ${official.length} badge files match branding.`);
