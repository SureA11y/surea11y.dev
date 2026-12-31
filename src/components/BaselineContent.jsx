import React from "react";
import { CodeBlock } from "./design-system/core/CodeBlock.jsx";
import { DataTable } from "./design-system/data/DataTable.jsx";

const core = "https://github.com/SureA11y/core/blob/main";

const codes = (list) =>
	list.map((c, i) => (
		<React.Fragment key={c}>
			{i > 0 && ", "}
			<code>{c}</code>
		</React.Fragment>
	));

const baselineMoves = [
	{ id: "text-missing", rules: ["img-alt-present", "embed-text-alternative-present", "object-text-alternative-present", "svg-image-text-alternative-present", "svg-text-alternative-present", "video-poster-text-alternative-present"], from: ["DEFAULT"], to: ["TEXT_ALTERNATIVE_MISSING"] },
	{ id: "area-alt", rules: ["area-alt-present"], from: ["DEFAULT"], to: ["TEXT_ALTERNATIVE_MISSING", "TEXT_ALTERNATIVE_EMPTY"] },
	{ id: "canvas", rules: ["canvas-text-alternative-present"], from: ["DEFAULT"], to: ["TEXT_ALTERNATIVE_MISSING", "ROLE_IMG_NAME_MISSING"] },
	{ id: "text-review", rules: ["area-alt-quality", "canvas-text-alternative-quality", "embed-text-alternative-quality", "input-image-alt-quality", "object-text-alternative-quality"], from: ["DEFAULT"], to: ["TEXT_ALTERNATIVE_REVIEW"] },
	{ id: "img-quality", rules: ["img-alt-quality", "svg-text-alternative-quality"], from: ["DEFAULT"], to: ["TEXT_ALTERNATIVE_REVIEW", "IMAGE_ONLY_CONTROL_CONTENT"] },
	{ id: "img-decorative", rules: ["img-alt-decorative"], from: ["EXCLUDED_ELEMENT_REVIEW"], to: ["IMAGE_ONLY_CONTROL_CONTENT"] },
	{ id: "input-image", rules: ["input-image-alt-decorative"], from: ["DEFAULT"], to: ["NAME_FROM_ELSEWHERE_REVIEW"] },
	{ id: "manual-review", rules: ["manual-review"], from: ["DEFAULT"], to: ["KEYBOARD_REVIEW"] },
	{ id: "list-children", rules: ["list-children-valid"], from: ["LIST_INVALID_CHILD"], to: ["LIST_ITEM_ROLE_OVERRIDDEN"] },
	{ id: "listitem-parent", rules: ["listitem-parent-valid"], from: ["LISTITEM_INVALID_PARENT"], to: ["LIST_ROLE_OVERRIDDEN"] },
	{ id: "prohibited-children", rules: ["aria-prohibited-children"], from: ["ARIA_PROHIBITED_CHILD_ROLELESS"], to: ["ARIA_PROHIBITED_CHILD"] },
	{ id: "duplicate-id", rules: ["duplicate-id"], from: ["DUPLICATE_ID"], to: ["DUPLICATE_ID_IN_SHADOW_TREE"] },
	{ id: "valid-lang", rules: ["valid-lang"], from: ["ELEMENT_LANG_INVALID"], to: ["DEFAULT_LANG_INVALID"] },
	{ id: "p-as-heading", rules: ["p-as-heading"], from: ["BOLD_LARGE_PARAGRAPH", "BOLD_LARGE_DIV"], to: ["HEADING_LIKE_NUMBER", "HEADING_LIKE_LINK"] },
].map((row) => ({ ...row, rules: codes(row.rules), from: codes(row.from), to: codes(row.to) }));

const baselineMoves122 = [
	{
		id: "same-color-link",
		rules: <code>link-in-text-block</code>,
		from: <code>COLOR_ONLY_DIFFERENTIATION</code>,
		to: <><code>LINK_SAME_COLOR_AS_TEXT</code> (a link in the very color of the text around it, now <code>cantTell</code>)</>,
	},
];

const baselineMoves121 = [
	{
		id: "measured-background",
		rules: <code>contrast-enhanced</code>,
		from: <code>CONTRAST_UNREACHABLE_ANY_BACKGROUND</code>,
		to: <><code>BELOW_THRESHOLD</code> (text whose background can now be measured, such as a simple gradient)</>,
	},
];

const baselineMoves120 = [
	{
		id: "radiogroup",
		rules: <code>aria-prohibited-children</code>,
		from: <><code>ARIA_PROHIBITED_CHILD</code>, <code>ARIA_PROHIBITED_CHILD_ROLELESS</code></>,
		to: <><code>ARIA_PROHIBITED_CHILD_RADIOGROUP</code> (a child of a <code>role="radiogroup"</code> that is not a radio, now <code>cantTell</code>)</>,
	},
];

const baselineMoves118 = [
	{
		id: "marquee",
		rules: <code>deprecated-elements-not-used</code>,
		from: <code>MARQUEE_PAUSE_MECHANISM_UNKNOWN</code>,
		to: <><code>MARQUEE_STOPS_ONLY_ON_HOVER</code> (a marquee that stops only while the pointer is over it)</>,
	},
	{
		id: "placeholder-title",
		rules: <code>page-title-patterns</code>,
		from: <code>titleReview</code>,
		to: <><code>placeholderTitle</code> (a placeholder left in the title, such as <code>undefined</code> or <code>{"{{title}}"}</code>)</>,
	},
];

export function BaselineContent() {
	return (
		<>
			<p>
				A strict CI gate ("fail the build on any <code>fail</code> outcome") blocks adoption. A team
				scanning an existing, imperfect site for the first time can't ship anything until every
				pre-existing violation is fixed.
			</p>
			<p>
				A baseline lets the team say "these N are already known: don't gate on them, but fail the
				moment a genuinely new one appears."
			</p>
			<CodeBlock
				lines={[
					"# Once: record every current fail occurrence, does not fail the build.",
					{ text: "surea11y scan ./dist/index.html --write-baseline baseline.json", command: true },
					"",
					"# Commit baseline.json to git.",
					"",
					"# From then on, in CI: only a NEW (not-yet-baselined) fail occurrence gates the build.",
					{ text: "surea11y scan ./dist/index.html --baseline baseline.json", command: true },
				]}
			/>
			<p>
				Commit the baseline file to git. Accepting more accessibility debt then becomes an explicit,
				reviewable decision: a new violation shows up as a new row in the file's diff in a PR, not
				as a silent change in a count.
			</p>

			<h2>When this is useful</h2>
			<dl>
				<dt>Adopting scanning on an existing site</dt>
				<dd>
					A first scan on a mature site can turn up hundreds of pre-existing violations. Baselining
					them once unblocks gating straight away, instead of requiring "fix everything first".
				</dd>
				<dt>Incremental remediation with a visible burn-down</dt>
				<dd>
					Fix violations in batches, then regenerate the baseline with{" "}
					<code>--write-baseline</code> from time to time. Each regeneration's git diff{" "}
					<em>shrinks</em> as entries disappear. The file becomes a progress tracker, and a PR that
					fixes a batch shows exactly what got cleaned up.
				</dd>
				<dt>Third-party or vendor content you don't control</dt>
				<dd>
					A page embeds a widget (chat bubble, ad unit, payment iframe) with known violations you
					can't fix. Baselining just those occurrences is more precise than excluding the whole
					subtree with <code>excludeSelectors</code> (see{" "}
					<a href="/configuration/engine-options/#rule-scoped-excludeselectors">Rule-scoped <code>excludeSelectors</code></a>
					). New issues anywhere near it, including in your own code, still gate normally.
				</dd>
				<dt>Regression safety net during a large refactor</dt>
				<dd>
					Mid-migration, some rules may fail for a while in ways already tracked and being fixed
					across many PRs. Baselining that known set still catches <em>unrelated</em> new
					regressions from other PRs, instead of turning the gate off or blocking every PR on it.
				</dd>
				<dt>Staged rollout of a new or stricter rule</dt>
				<dd>
					Turn on a rule, or a whole WCAG level, that the codebase isn't clean against yet. Baseline
					the existing gaps and gate straight away: no <em>new</em> violations of that rule get in
					while the backlog is cleaned up separately. You don't have to wait until the codebase
					complies.
				</dd>
			</dl>

			<h2>How matching works</h2>
			<p>
				Nothing in an occurrence's shape is a perfect identity independent of page position (see{" "}
				<a href="/results-reports/output-schema/">Output schema</a>). <code>selector</code> and{" "}
				<code>structuralPath</code> both come from the element's position in the DOM. Either can
				shift when <em>unrelated</em> markup changes elsewhere on the page, though the flagged
				element itself never changed.
			</p>
			<p>Instead, a baseline entry's identity is:</p>
			<CodeBlock lines={["ruleId + reasonCode + html"]} />
			<dl>
				<dt><code>reasonCode</code></dt>
				<dd>
					The rule-specific code from <code>occurrence.data.details.reasonCode</code>. It defaults
					to <code>"DEFAULT"</code> when a rule doesn't set one, or sets anything but a non-empty
					string.
				</dd>
				<dt><code>html</code></dt>
				<dd>The occurrence's outer-HTML snippet.</dd>
			</dl>
			<p>
				This is based on content, not position. It survives the flagged element moving around the
				page (a reorder, an unrelated sibling added or removed) as long as the element's own markup
				doesn't change.
			</p>
			<p>
				For a finding about the page itself, reported on <code>&lt;html&gt;</code> or{" "}
				<code>&lt;body&gt;</code>, the snippet is the start tag alone. So editing the page's content
				doesn't make the finding new. Examples:{" "}
				<a href="/rules/html-lang-attr-present/"><code>html-lang-attr-present</code></a>,{" "}
				<a href="/rules/bypass-blocks-present/"><code>bypass-blocks-present</code></a>,{" "}
				<a href="/rules/landmark-one-main/"><code>landmark-one-main</code></a>.
			</p>

			<h3 id="how-the-snippet-is-compared">How the snippet is compared</h3>
			<ul>
				<li>
					Each tag's attributes are compared in name order and its class names sorted. A build that
					writes <code>class="b a" src</code> where the last one wrote <code>src class="a b"</code>{" "}
					matches. The comparison is made at match time, so older baseline files match the same
					way.
				</li>
				<li>
					Class names are split at spaces, tabs and line breaks only, as HTML splits them.{" "}
					<code>class="a&nbsp;b"</code>, with a no-break space, is one class and doesn't match{" "}
					<code>class="a b"</code>.
				</li>
				<li>A start tag that the snippet's length limit cuts off is put in order as far as it goes.</li>
				<li>
					<code>selector</code> is still recorded in the baseline file, but only as context for a
					person reading a diff. It's never used to match a finding that has <code>html</code>.
				</li>
			</ul>

			<h3 id="when-a-finding-has-no-markup">When a finding has no markup</h3>
			<p id="findings-without-markup">
				A finding with no <code>html</code> is named by its <code>selector</code> instead:{" "}
				<code>ruleId + reasonCode + selector</code>. For an element in a shadow root, the shadow
				hosts' selectors come before it. This happens in a scan with{" "}
				<code>output.includeHtml: false</code>, or for an occurrence a rule reports without markup.
				It needs core 1.18.0 or later; earlier, every failure of a rule and code shared one key, and
				a new violation counted as a known one.
			</p>
			<p>
				Such a key is based on position, so it <strong>moves when the selector does</strong>. An
				unrelated sibling added before the element, or a wrapper around it, makes the finding new
				and its old entry stale. An element fixed while another fails in its place reads as known.
				Keep <code>includeHtml</code> on when you baseline, if you can.
			</p>
			<p>
				An entry with neither <code>html</code> nor <code>selector</code> still matches such a
				finding, after every finding has been looked up under its own key.
			</p>

			<h3 id="dynamic-markup">Dynamic markup</h3>
			<p>
				<strong>Known limitation</strong>: an element whose <em>own</em> markup includes dynamic
				content (a timestamp, a live counter, a randomly generated id) never matches itself across
				two scans. Its <code>html</code> snippet differs every time. For those rules and elements,
				the baseline won't help; see "Alternative" below.
			</p>

			<h3 id="counts-frames-and-compact-results">Counts, frames and compact results</h3>
			<p>
				<strong>Matching counts occurrences, not just presence.</strong> Say a page has 3 elements
				with byte-identical <code>ruleId</code>+<code>reasonCode</code>+<code>html</code> (the same
				broken component repeated 3 times), and the baseline recorded only 1. A fresh scan reports 1
				known and 2 new, not all 3 as known.
			</p>
			<p>
				A finding inside a frame of a cross-frame result (<code>runa11yCoreAcrossFrames</code>) is
				told apart by its frame too. Its entry records the frame's <strong>path</strong>: the
				selectors of the frame elements leading to it (<code>"frame": ["#checkout"]</code>). It
				matches only a finding in the frame at that path.
			</p>
			<p>
				The same broken component in the page and in a frame is two findings. Entries without{" "}
				<code>frame</code> are the page's own, so a baseline written from a single-document scan
				keeps matching the page.
			</p>
			<p>
				A compact result (<code>engineOptions.output.detail: 'findings'</code>, see{" "}
				<a href="/results-reports/output-schema/#top-level-result">Output schema</a>) is read as
				the full result it stands for, so it is reported the same.
			</p>

			<h3 id="stale-entries">Stale entries</h3>
			<p>
				Baseline entries that match nothing in a fresh scan are reported as <strong>stale</strong>.
				The violation may have been fixed, the element's markup may have changed, or the scan
				didn't reach it (another viewport, scope or set of rules).
			</p>
			<p>
				This is informational only and never gates the build. Look at them, then regenerate the
				baseline with <code>--write-baseline</code> from time to time to clean them up.
			</p>

			<h2 id="findings-that-lean-fail">Findings that lean fail</h2>
			<p>
				A baseline records failures. An undecided finding isn't one, but some lean fail: the page's
				evidence points to a failure without proving it. See{" "}
				<a href="/results-reports/output-schema/#leans">Leans</a>.
			</p>
			<p>
				A build may gate on them, with <code>leanFailAs</code> in the{" "}
				<a href="/results-reports/junit-report/#options">JUnit</a> and{" "}
				<a href="/results-reports/sarif-report/#options">SARIF</a> reporters. It then needs a way to
				accept those a page already has, as it accepts its failures. Ask for them when building the
				baseline:
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"const { buildBaselineEntries } = require('@surea11y/core/baseline');",
					"",
					"const entries = buildBaselineEntries(result, { leanFail: true });",
				]}
			/>
			<p>
				Each finding that leans fail and gates under <code>leanFailAs</code> (
				<code>leaningFailures(result)</code> from <code>@surea11y/core</code>) gets an entry marked{" "}
				<code>"lean": "fail"</code>, after the failures:
			</p>
			<CodeBlock
				lang="json"
				lines={[
					'{ "ruleId": "heading-order", "reasonCode": "HEADING_ORDER_SKIPPED_LEVEL", "selector": "html > body > main > h3", "html": "<h3>Details</h3>", "lean": "fail" }',
				]}
			/>
			<p>
				Such an entry matches only a finding that leans fail, with the same identity. A plain entry
				matches only a failure.
			</p>
			<p>What the entries do:</p>
			<ul>
				<li>
					Under <code>leanFailAs</code>, JUnit doesn't gate on a finding they match. Its{" "}
					<code>&lt;skipped&gt;</code> message counts it among the known likely failures.
				</li>
				<li>Under <code>leanFailAs</code>, SARIF leaves a matched finding a <code>warning</code>.</li>
				<li>Without <code>leanFailAs</code>, the entries change nothing.</li>
				<li>
					<code>matchBaseline</code> leaves them out of its counts, stale ones included, unless
					given <code>{"{ leanFail: true }"}</code>. Then it compares them in <code>leanFail</code>{" "}
					(<code>{"{ total, knownCount, newCount, newOccurrences, staleCount }"}</code>).
				</li>
				<li><code>--write-baseline</code> writes failures only.</li>
			</ul>
			<p>
				Leans arrive in minor releases, so an upgrade can bring likely failures a baseline doesn't
				hold. Rebuild it with <code>leanFail: true</code> after an upgrade, and review the diff. How
				leans are chosen and measured is in{" "}
				<a href={`${core}/docs/LEANS.md`}>
					<code>LEANS.md</code>
				</a>
				, on GitHub.
			</p>

			<h2 id="upgrading">Upgrading</h2>
			<p>
				A finding's identity includes its reason code, and a minor release may give a finding a new
				one. A rule that gave none (<code>DEFAULT</code>) gives one, or one code is split in two by
				cause. See{" "}
				<a href={`${core}/docs/API_STABILITY.md#finding-identity`}>finding identity</a> in{" "}
				<code>API_STABILITY.md</code>, on GitHub.
			</p>
			<p>
				The finding is the same, and a baseline written before the upgrade still matches it. Each
				move is listed in <code>src/baseline-moves.json</code> (rule, old code, new codes). An entry
				under the old code matches the finding under a new one when the rest of its identity (the
				rule, the markup and the frame) is the same.
			</p>
			<p>
				<code>matchBaseline</code>, and the <code>baselineEntries</code> option of the SARIF and
				JUnit reporters, all read it. An entry is looked up under the finding's own code first. So
				it never goes to a moved finding when another finding has that exact identity.
			</p>

			<h3 id="moves-by-release">Moves by release</h3>
			<p>
				The table covers one minor release: a move is listed from the release it shipped in until
				the next minor release, which drops it. 1.15, 1.16, 1.17 and 1.19 moved no finding. 1.22 moves this one, from 1.21:
			</p>
			<DataTable
				label="Reason codes moved in 1.22"
				rowKey="id"
				columns={[
					{ key: "rules", label: "Rule", wrap: true, width: "30%" },
					{ key: "from", label: "Old code", wrap: true },
					{ key: "to", label: "New code", wrap: true },
				]}
				rows={baselineMoves122}
			/>
			<p>
				It is a split: the old code stays for a link in another color under 3:1. The finding is no longer a failure, so its entry in a baseline of failures goes stale. An entry marked <code>lean: 'fail'</code> keeps matching it.
			</p>
			<p>1.21 moved this one, from 1.20, and 1.22 dropped it:</p>
			<DataTable
				label="Reason codes moved in 1.21"
				rowKey="id"
				columns={[
					{ key: "rules", label: "Rule", wrap: true, width: "30%" },
					{ key: "from", label: "Old code", wrap: true },
					{ key: "to", label: "New code", wrap: true },
				]}
				rows={baselineMoves121}
			/>
			<p>
				It is a split: the old code stays where the background still can't be measured. A baseline written by 1.20 keeps matching it under 1.21.x, not under 1.22.
			</p>
			<p>1.20 moved these, from 1.19, and 1.21 dropped them:</p>
			<DataTable
				label="Reason codes moved in 1.20"
				rowKey="id"
				columns={[
					{ key: "rules", label: "Rule", wrap: true, width: "30%" },
					{ key: "from", label: "Old code", wrap: true },
					{ key: "to", label: "New code", wrap: true },
				]}
				rows={baselineMoves120}
			/>
			<p>
				Both are splits: the old codes stay for the children of every other container. A baseline
				written by 1.19 keeps matching these under 1.20.x, not under 1.21.
			</p>
			<p>1.18 moved these, from 1.17, and 1.19 dropped them:</p>
			<DataTable
				label="Reason codes moved in 1.18"
				rowKey="id"
				columns={[
					{ key: "rules", label: "Rule", wrap: true, width: "30%" },
					{ key: "from", label: "Old code", wrap: true },
					{ key: "to", label: "New code", wrap: true },
				]}
				rows={baselineMoves118}
			/>
			<p>
				Both are splits: the old code stays for the rule's other findings. So a baseline written by
				1.17 keeps matching these under 1.18.x, not under 1.19. Bring it up to date under 1.18.x,
				as below, before moving to 1.19.
			</p>
			<p>1.14 moved these, from 1.13, and 1.15 dropped them:</p>
			<DataTable
				label="Reason codes moved in 1.14"
				rowKey="id"
				columns={[
					{ key: "rules", label: "Rule", wrap: true, width: "45%" },
					{ key: "from", label: "Old code", wrap: true },
					{ key: "to", label: "New code", wrap: true },
				]}
				rows={baselineMoves}
			/>
			<p>
				So a baseline written by 1.13 keeps matching these under 1.14.x, not under 1.15. There, an
				entry under an old code is stale and its finding is new. Bring such a baseline up to date
				under 1.14.x, as below, before moving to 1.15: <code>migrateBaselineEntries</code> in 1.15
				doesn't know these moves. A baseline written by 1.14 keeps matching under 1.15, 1.16 and
				1.17.
			</p>

			<h3 id="bringing-a-baseline-up-to-date">Bringing a baseline up to date</h3>
			<p>
				Regenerating the baseline with <code>--write-baseline</code> (or{" "}
				<code>buildBaselineEntries</code>) after an upgrade writes every finding under its current
				code. You no longer need the table. But it also accepts any finding the upgrade newly
				reports, so look at its diff.
			</p>
			<p>
				To bring the codes up to date without accepting anything new, rewrite the file with{" "}
				<code>migrateBaselineEntries</code> from <code>@surea11y/core/baseline</code>:
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"const { migrateBaselineEntries } = require('@surea11y/core/baseline');",
					"",
					"const file = JSON.parse(fs.readFileSync('baseline.json', 'utf8'));",
					"// With the scan's result, an entry for a split code takes the code its finding has now.",
					"file.entries = migrateBaselineEntries(file, result);",
					"fs.writeFileSync('baseline.json', JSON.stringify(file, null, 2) + '\\n');",
				]}
			/>
			<p>
				It returns a copy of the entries with each moved one under its new code, and every other
				entry as it was. Without a result, it rewrites only the moves it can tell without the
				finding: a code the rule no longer gives that moved to a single new one (
				<code>img-alt-present</code>'s <code>DEFAULT</code>), not a split.
			</p>

			<h3 id="when-an-outcome-changes">When an outcome changes</h3>
			<p>
				A finding whose outcome changed with the upgrade is another matter. A rule that fails what
				it asked about, or asks about what it failed, gives a finding the baseline didn't hold, or
				stops giving one it held. The <a href={`${core}/CHANGELOG.md`}>changelog</a> says why.
			</p>
			<p>
				The same goes for a finding that stops leaning fail. In 1.18,{" "}
				<a href="/rules/aria-prohibited-attr/"><code>aria-prohibited-attr</code></a> judges{" "}
				<code>&lt;p&gt;</code>, <code>&lt;strong&gt;</code>, <code>&lt;time&gt;</code> and other
				such elements by their role. So <code>&lt;p aria-label&gt;</code> gives{" "}
				<code>ARIA_ATTR_PROHIBITED</code>, with no lean, where it gave{" "}
				<code>ARIA_ATTR_PROHIBITED_ROLELESS_NEEDS_REVIEW</code>, leaning fail. An entry written for
				it with <code>leanFail: true</code> is stale under 1.18.
			</p>

			<h2 id="several-profiles">A scan of several profiles</h2>
			<p>
				A result of <a href="/configuration/engine-options/#several-profiles">several profiles</a>{" "}
				(<code>engineOptions.profile</code> as a list, core 1.15.0 and later) lists each finding
				once. What each profile makes of it is in <code>verdicts</code>.
			</p>
			<p>
				A baseline entry is the finding, by rule, reason code and markup. So one entry covers it
				under every profile, and a baseline written from a scan of one profile still matches the
				same findings in a scan of several.
			</p>

			<h2 id="scanning-at-several-viewport-widths">Scanning at several viewport widths</h2>
			<p>
				A baseline entry doesn't record the viewport, and matching doesn't use it: the same element
				with the same defect matches at any width. That suits a page whose findings don't depend on
				its layout.
			</p>
			<p>
				A layout-dependent rule can fail at one width and not at another. Examples are{" "}
				<a href="/rules/text-spacing-content-loss/">
					<code>text-spacing-content-loss</code>
				</a>{" "}
				and{" "}
				<a href="/rules/target-size-minimum/">
					<code>target-size-minimum</code>
				</a>
				. For a page scanned at several widths, keep <strong>one baseline per width</strong>:{" "}
				<code>a11y-baseline-390.json</code>, <code>a11y-baseline-1280.json</code>.
			</p>
			<p>
				A single baseline written from every width still gates correctly, since a finding is new
				only when no entry matches it. But each run then reports the other widths' findings as
				stale, so the stale count stops telling you what was fixed.
			</p>

			<h2 id="file-format">File format</h2>
			<CodeBlock
				lang="json"
				lines={[
					"{",
					'  "version": 1,',
					'  "generatedAt": "2026-07-30T12:00:00.000Z",',
					'  "entries": [',
					'    { "ruleId": "img-alt-present", "reasonCode": "TEXT_ALTERNATIVE_MISSING", "selector": "html > body > img", "html": "<img src=\\"logo.png\\">" }',
					"  ]",
					"}",
				]}
			/>
			<p>
				<code>--baseline &lt;path&gt;</code> rejects a file that isn't{" "}
				<code>{"{ version: 1, entries: [...] }"}</code> with a clear exit-2 error. It doesn't guess
				at an older or different format. Since <code>@surea11y/cli</code> 1.6.0 it also rejects a
				file with an entry that isn't one, before the scan, naming the file and the entry.
			</p>
			<p>
				<code>matchBaseline</code>, and the <code>baselineEntries</code> option of the SARIF and
				JUnit reporters, take the file as saved (<code>JSON.parse</code> of it) or its{" "}
				<code>entries</code> list. <code>null</code> or no baseline has no entries, so every failure
				is new.
			</p>
			<p>
				Anything else throws a <code>TypeError</code> with <code>code: 'INVALID_BASELINE'</code>{" "}
				(core 1.16.0 and later; earlier versions read it as an empty baseline, which made every
				failure new without a word). The message names what is wrong:
			</p>
			<ul>
				<li>a string, or an object with no <code>entries</code> list;</li>
				<li>an entry that isn't an object or has no <code>ruleId</code>;</li>
				<li>
					a <code>reasonCode</code>, <code>selector</code> or <code>html</code> that is neither a
					string nor <code>null</code>;
				</li>
				<li>a <code>frame</code> that isn't a list of strings.</li>
			</ul>
			<p>
				<code>migrateBaselineEntries</code> checks it the same way.
			</p>

			<h2 id="incomplete-scan">An incomplete scan</h2>
			<p>
				A scan that didn't check everything it selected can't say it found nothing new. Its time
				budget (<code>engineOptions.timeBudgetMs</code>, see{" "}
				<a href="/configuration/engine-options/#a-time-budget-timebudgetms">Engine options</a>) may
				run out before every rule ran. <code>matchBaseline</code> then adds{" "}
				<code>{"incomplete: { notRun }"}</code>, the ids of the rules that didn't run, to what it
				returns.
			</p>
			<p>
				A gate that reads <code>newCount</code> has to fail on <code>incomplete</code> too, as the
				SARIF and JUnit reporters do (an error per rule not run). Don't write a baseline from such a
				scan: it records none of the failures of the rules that didn't run.
			</p>

			<h3 id="capped-results">Capped results</h3>
			<p>
				A result capped by <code>engineOptions.output.maxOccurrencesPerRule</code> (see{" "}
				<a href="/results-reports/output-schema/#occurrence-cap">Output schema</a>) lists only some
				of each rule's occurrences. It can't build a complete baseline: the failures it left out get
				no entry, and every later scan finds them new.
			</p>
			<p>
				<code>buildBaselineEntries</code> warns when given such a result, or one its time budget cut
				short. Write the baseline from a scan without the cap.
			</p>
			<p>
				Matched against a baseline, a failure the cap left out can't be compared with its entries,
				so it counts as new. <code>matchBaseline</code> adds it to <code>totalFail</code> and{" "}
				<code>newCount</code>, and says how many in <code>incomplete.occurrencesOmitted</code>.
			</p>
			<p>
				With <code>leanFail: true</code>, a finding that leans fail and the cap left out counts as
				new the same way. <code>leanFail</code> adds it to its <code>total</code> and{" "}
				<code>newCount</code>, and <code>incomplete.occurrencesOmittedLeaningFail</code> says how
				many. The entries it would have matched may then count as stale.
			</p>

			<h2>Combining with <code>--json</code></h2>
			<p>
				When <code>--baseline</code> or <code>--write-baseline</code> is used together with{" "}
				<code>--json</code>, the printed object gains a <code>baseline</code> key beside the normal
				engine result. This is CLI output only: it isn't part of the engine's own result contract
				described in the output schema.
			</p>
			<ul>
				<li>
					<code>--write-baseline</code>:{" "}
					<code>{'{ mode: "write", path, entries: <number written> }'}</code>
				</li>
				<li>
					<code>--baseline</code>:{" "}
					<code>
						{'{ mode: "check", totalFail, knownCount, newCount, staleCount, newOccurrences: [...] }'}
					</code>
				</li>
			</ul>

			<h2>Alternative: diff two scans yourself</h2>
			<p>
				Your pages may not fit this model, with heavy dynamic content inside the flagged elements
				themselves. The fallback that always works is to diff two full <code>--json</code> outputs
				yourself. See{" "}
				<a href={`${core}/docs/INTEGRATION.md#ci-gating-a-build-on-the-result`}>
					<code>INTEGRATION.md</code>
				</a>
				, on GitHub. That gives you full control over the identity and matching logic, at the cost
				of writing it yourself.
			</p>
		</>
	);
}
