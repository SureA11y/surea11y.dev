import React from "react";
import { CodeBlock } from "./design-system/core/CodeBlock.jsx";
import { DataTable } from "./design-system/data/DataTable.jsx";

// Official asset location (Q-5). These URLs are permanent.
const badge = "https://surea11y.dev/badge";
// What this page shows and offers to download is served by the site itself.
const ownBadge = "/badge";

const variants = ["light", "dark", "mono-light", "mono-dark"];

const sizeRows = [
	{ id: "20", size: "20", use: "Beside other README badges", dims: "128 × 20" },
	{ id: "26", size: "26", use: "The default", dims: "166 × 26" },
	{ id: "32", size: "32", use: "Accessibility statements and docs", dims: "204 × 32" },
];

function Downloads(_, row) {
	return variants.map((variant, i) => (
		<React.Fragment key={variant}>
			{i > 0 && " · "}
			<a href={`${ownBadge}/surea11y-tested-${variant}-${row.size}.svg`} download>
				{`${variant}-${row.size}.svg`}
			</a>
		</React.Fragment>
	));
}

export function TestedContent() {
	return (
		<>
			<p>
				{/* Decorative here: the <h1> above already says "surea11y · tested". */}
				<img
					src={`${ownBadge}/surea11y-tested-light-32.svg`}
					alt=""
					width="204"
					height="32"
				/>
			</p>
			<p>
				<strong>
					<code>surea11y · tested</code> means SureA11y is routinely part of how a project is
					tested for accessibility.
				</strong>{" "}
				In plain words: <em>tested with SureA11y</em>.
			</p>
			<p>
				That's all it means. It describes how the people behind a site, app or project test their
				work. It says nothing about how that testing turned out.
			</p>

			<h2>What it doesn't mean</h2>
			<p>The badge does not mean:</p>
			<ul>
				<li>that the site, app or project is accessible;</li>
				<li>that it conforms to WCAG or any other standard;</li>
				<li>that it passed an accessibility audit, or every automated check;</li>
				<li>that SureA11y audited, certified, approved or endorses it;</li>
				<li>that it has no accessibility barriers.</li>
			</ul>
			<p>
				"Tested" describes how a project is tested, not a result. It doesn't mean every check
				passed, or that every WCAG criterion was evaluated.
			</p>

			<h2>Who puts it there</h2>
			<p>
				The people who run the project or site. They display it themselves, as their own statement
				about how they work. SureA11y doesn't issue the badge, keep a list of who uses it, or check
				each use. The badge applies only to what SureA11y actually tests.
			</p>
			<p>
				Anyone using it is asked
				to follow <a href="#rules">the rules below</a>. Those
				public rules, and the explanation on this page, which every badge leads to directly or through
				its site's accessibility statement, are what keep the badge's meaning clear.
			</p>

			<h2>If you saw this badge</h2>
			<p>
				The people behind this site or project say they check it with SureA11y, an automated
				accessibility testing tool, as part of how they test it.
			</p>
			<p>
				Automated checks find some barriers, not all of them. So the badge tells you how they work,
				not that the site is accessible.
			</p>
			<p>
				If you meet a barrier, tell them: their accessibility statement or contact page is the place
				to report it.
			</p>

			<h3>What automated testing can and can't tell</h3>
			<p>
				SureA11y checks pages against accessibility rules. Some questions can be settled from the
				page itself, with the same answer every time. Others depend on meaning, context or how
				something works in real use, and only a person can judge them.
			</p>
			<p>SureA11y keeps these apart. Each check ends in one of four outcomes:</p>
			<ul>
				<li>
					<strong>pass</strong>: the check found no failure for what it can determine;
				</li>
				<li>
					<strong>fail</strong>: the check found a failure it can determine with certainty;
				</li>
				<li>
					<strong>can't tell</strong>: the check found something a person needs to judge, and says
					what to look at;
				</li>
				<li>
					<strong>not applicable</strong>: the check had nothing to examine.
				</li>
			</ul>
			<p>
				Where SureA11y can't be sure, it reports "can't tell" rather than guessing. That honesty
				also means automated results are never the full picture. Testing by people, with keyboards,
				screen readers, zoom and real tasks, is a separate activity, and this badge doesn't
				represent it.
			</p>
			<p>
				No tool, including SureA11y, can determine on its own that a site is accessible or conforms
				to WCAG.
			</p>

			<h2>If you want to use this badge</h2>
			<p>
				<strong>Show how you test, honestly.</strong> The badge tells people that automated
				accessibility checks are part of how you build, and links them to a plain explanation of
				what those checks can and cannot find, so you don't have to write one yourself.
			</p>
			<p>
				It also gives your accessibility statement or "How we test" section something concrete to
				point to. And it makes accessibility testing visible as part of ordinary engineering work,
				like the build and test badges next to it.
			</p>

			<h3>Can you use it?</h3>
			<p>
				You may display <code>surea11y · tested</code> on something only while <strong>all four</strong> of these are true:
			</p>
			<ol>
				<li>
					<strong>SureA11y checks what carries the badge.</strong> It runs on those pages, screens or components themselves, not only on something related to them. It can run through{" "}
					<a href="/getting-started/">
						<code>@surea11y/core</code>
					</a>
					, the <a href="/getting-started/cli/">CLI</a>, an official integration, or any tool that runs the SureA11y engine.
				</li>
				<li>
					<strong>It runs whenever that changes, or on a regular schedule.</strong> That can be in CI, in your test suite, or as a check before each release. Trying it once doesn't count.
				</li>
				<li>
					<strong>Someone acts on the results.</strong> A person reviews them, or your tooling acts on them, for example by failing a CI build. Results nobody looks at don't count. The badge doesn't say what the results were or what was done about them. That's between you and your users.
				</li>
				<li>
					<strong>You publish how you manage accessibility.</strong> Near the badge, in your README or in your accessibility statement, publish a short statement that says:
					<ul>
						<li>what SureA11y checks, how often, and with which rules, and, if it covers only part of what carries the badge, which part;</li>
						<li>that automated checks find only some barriers, and are one part of how you manage accessibility;</li>
						<li>what else you do, such as other testing or reviews, and who is responsible, or that you do nothing else yet;</li>
						<li>how people can report a barrier to you.</li>
					</ul>
					A link to your CI workflow can be part of it, but doesn't replace it.
				</li>
			</ol>
			<p>
				For example, if you test your website but not your app, the badge belongs on the website only. A badge in a footer shared by several sites suggests all of them are tested. If that isn't true, put the badge where the tested part is, or say next to it what is tested.
			</p>
			<p>These alone are not enough:</p>
			<ul>
				<li>having a SureA11y package installed;</li>
				<li>having run it once;</li>
				<li>a supplier or dependency of yours using SureA11y on their own product.</li>
			</ul>
			<p>
				When any of the four stops being true, remove the badge.
			</p>
			<p>
				Automated checks find some barriers, not all of them. The badge doesn't require other kinds of testing, only that you say honestly what you do. We encourage them, and the statement example below shows how to describe them.
			</p>
			<p>
				You don't need to pass every check, reach a score, register, or ask us first. You may
				display the official <code>surea11y · tested</code> badge, unmodified, in line with these
				rules. The permission covers no other use. If a badge stops meeting the rules, the
				permission for it ends, and we may ask you to remove it.
			</p>

			<h3>Add it</h3>
			<p>
				<strong>GitHub README.</strong> This version follows the reader's light or dark theme:
			</p>
			<CodeBlock
				lang="html"
				lines={[
					'<a href="https://surea11y.dev/tested">',
					"  <picture>",
					`    <source media="(prefers-color-scheme: dark)" srcset="${badge}/surea11y-tested-dark-20.svg">`,
					`    <img src="${badge}/surea11y-tested-light-20.svg" alt="SureA11y tested" width="128" height="20">`,
					"  </picture>",
					"</a>",
				]}
			/>
			<p>
				<strong>Other READMEs (Markdown):</strong>
			</p>
			<CodeBlock
				lines={[
					`[![SureA11y tested](${badge}/surea11y-tested-light-20.svg)](https://surea11y.dev/tested)`,
				]}
			/>
			<p>
				<strong>Website.</strong> Download the file that suits the background it sits on, and
				serve it from your own site. That way your visitors' browsers don't contact
				surea11y.dev.
			</p>
			<CodeBlock
				lang="html"
				lines={[
					'<a href="https://surea11y.dev/tested">',
					'  <img src="/path/to/surea11y-tested-light-26.svg" alt="SureA11y tested" width="166" height="26">',
					"</a>",
				]}
			/>
			<h4>Files</h4>
			<DataTable
				caption="Badge files"
				columns={[
					{ key: "size", label: "Size" },
					{ key: "use", label: "Use it for", wrap: true },
					{ key: "dims", label: "Width × height" },
					{ key: "download", label: "Download", wrap: true, render: Downloads },
				]}
				rows={sizeRows}
			/>
			<p>
				<code>light</code> and <code>dark</code> are full colour. <code>mono-light</code> and{" "}
				<code>mono-dark</code> are one colour, for greyscale contexts. Use <code>light</code> or{" "}
				<code>mono-light</code> on light backgrounds, and <code>dark</code> or{" "}
				<code>mono-dark</code> on dark ones.
			</p>

			<h3>Keep it accessible</h3>
			<p>
				Use the snippets as they are. The image's alt text, <code>SureA11y tested</code>, becomes
				the link's name, and nothing else is needed. Don't add <code>aria-label</code> or{" "}
				<code>title</code>.
			</p>
			<p>
				The alt text uses the badge's visible words, in the same order. People who control their
				computer by voice say what they see, "click SureA11y tested", and that has to match. That's
				why it isn't "Tested with SureA11y", even though that's what the badge means. This page
				carries the fuller meaning instead.
			</p>
			<p>
				Keep the alt text in English in every language, so it
				always matches the badge. On a page in another language, add <code>lang="en"</code> to the
				image so screen readers pronounce it correctly.
			</p>

			<h3 id="rules">Rules</h3>
			<ul>
				<li>
					Use the official badge files as they are. Don't redraw, recolour or stretch them, or put
					them in a shield or seal.
				</li>
				<li>
					The green check is the SureA11y mark, not a result. Never add scores, percentages, issue
					counts, pass/fail or colours to the badge or next to it.
				</li>
				<li>
					Don't present the badge as a certification, seal, approval or endorsement by SureA11y.
				</li>
				<li>
					Don't combine it with a standard's name or logo as one mark, such as the badge beside
					"WCAG 2.2 AA", and don't present it as evidence of conformance.
				</li>
				<li>Don't call your product accessible, compliant, certified or passed because of the badge.</li>
				<li>
					Link the badge to this page, or to the part of your accessibility statement that says how
					you use SureA11y. If you link to your statement, link to that part, not to the top of the
					page, and make sure that part links to this page. Where you can't link, as in print, add
					the address <code>surea11y.dev/tested</code> as text if there's room.
				</li>
			</ul>

			<h3>In an accessibility statement</h3>
			<p>
				The badge fits in an accessibility statement's section on how the site is tested. Describe
				what you actually do, not the outcome. Your statement can still name WCAG and your
				conformance status in its own section.
			</p>
			<p>Example, to adapt. Fill in or delete each bracket so it is true for you:</p>
			<blockquote>
				<p>
					<strong>How we test</strong>
				</p>
				<p>
					We check [this site / <em>what you test</em>] with SureA11y, an automated accessibility
					testing tool, [on every pull request / before every release / <em>how often</em>], [using its WCAG 2.2 AA rules / <em>which rules</em>].
				</p>
				<p>
					Automated checks find some barriers, not all of them, so they are only one part of how we manage accessibility. [We also{" "}
					<em>describe what else you do and who is responsible, e.g. our designers review each new feature with a keyboard and a screen reader</em>
					. / We don't test in other ways yet.]
				</p>
				<p>
					If you find a barrier, please [tell us <em>how to report it</em>].
				</p>
			</blockquote>
			<p>
				Link "SureA11y" in your statement to <code>https://surea11y.dev/tested</code>, so readers
				can see what it covers.
			</p>
			<p>Avoid sentences like these, which turn the badge into a claim it can't support:</p>
			<ul>
				<li>"Our site is SureA11y tested and WCAG 2.2 AA compliant."</li>
				<li>"Verified accessible by SureA11y."</li>
				<li>"Passed SureA11y accessibility testing."</li>
			</ul>

			<h3>Next steps</h3>
			<ul>
				<li>
					<a href="/configuration/ci-integration/">Run SureA11y in CI</a>
				</li>
				<li>
					<a href="/results-reports/">Results and reports</a>
				</li>
				<li>
					<a href="/help/known-limitations/">Known limitations</a>
				</li>
			</ul>
		</>
	);
}
