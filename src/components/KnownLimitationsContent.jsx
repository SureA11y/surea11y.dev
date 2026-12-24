import React from "react";
import { DataTable } from "./design-system/data/DataTable.jsx";

const core = "https://github.com/SureA11y/core/blob/main";

const remedyRows = [
	{
		id: "interaction",
		situation: "Content appears only after a click, a hover or a data load",
		remedy: "Bring the page to that state yourself, then scan it. Scan each state that matters.",
	},
	{
		id: "layout",
		situation: "A check needs layout: target size, text spacing, contrast against what is painted under text",
		remedy: (
			<>
				Scan in a real browser. jsdom has no layout (the result's{" "}
				<code>engine.environment.layout</code> is <code>false</code>), so these rules measure less
				there or report <code>notApplicable</code>, as the sections below say.
			</>
		),
	},
	{
		id: "keyboard",
		situation: "A requirement is about keyboard operation, such as a keyboard trap",
		remedy: "Test it with a keyboard. No scan covers it.",
	},
	{
		id: "canttell",
		situation: (
			<>
				A result is <code>cantTell</code>
			</>
		),
		remedy: (
			<>
				Follow the occurrence's <code>howToCheck</code> steps and decide it by hand.{" "}
				<code>uncertainty</code> says what was missing, and <code>lean</code> which way the page's
				evidence points (see <a href="/results-reports/output-schema/#how-to-check">Output schema</a>).
			</>
		),
	},
	{
		id: "responsive",
		situation: "The page is responsive",
		remedy: "Scan at each width you care about.",
	},
	{
		id: "differ",
		situation: "Two runs of the same page differ",
		remedy: (
			<>
				Compare <code>engine.version</code> and <code>engine.environment</code> (viewport, fonts
				and images still loading), and reload the page between scans.
			</>
		),
	},
	{
		id: "no-failures",
		situation: "A scan reports no failures",
		remedy: (
			<>
				That is not a conformance claim. See{" "}
				<a href="/conformance/wcag-mapping/">WCAG conformance mapping</a>.
			</>
		),
	},
];

export function KnownLimitationsContent() {
	return (
		<>
			<p>
				What the engine doesn't evaluate, what depends on where a scan runs (jsdom, a browser, or
				the page's own scripts), and what needs a person to review. Read this before you rely on a
				clean result.
			</p>
			<p>
				Some items are design decisions, each with its reasoning. Each says what a scan can't
				establish and, where there is one, what to do about it.
			</p>

			<h2>What to do about them</h2>
			<DataTable
				label="What to do about each limitation"
				rowKey="id"
				columns={[
					{ key: "situation", label: "If…", width: "40%" },
					{ key: "remedy", label: "Then…" },
				]}
				rows={remedyRows}
			/>
			<p>The sections below give the reasons.</p>

			<h2 id="outside-what-one-scan-can-see">Outside what one scan can see</h2>
			<p>
				A scan reads the page at one moment, in one state, at one viewport: the DOM, its computed
				styles and, in a real browser, its layout. It does not use the page as a person does. It
				doesn't move through it with a keyboard, open its menus, wait for its data or resize it.
			</p>
			<p>
				In a browser a few rules focus an element or add a style sheet for the time of their check,
				and put it back. See{" "}
				<a href="#rules-that-change-the-page">Checks that change the page, in a browser</a>.
			</p>
			<p>
				The items here need interaction over time, so another rule can't close them. They need an
				interaction test or a person.
			</p>
			<dl>
				<dt>Keyboard-trap detection (WCAG 2.1.2)</dt>
				<dd>
					It requires driving focus around the page and watching where it lands, which no single
					read of the DOM can do. Nothing in static markup stands in for it.
				</dd>
				<dd>
					A technique that would work has been scoped out, but it isn't built. See the keyboard-trap
					section of{" "}
					<a href={`${core}/docs/ACT_RULE_MAPPING.md#keyboard-trap-detection-scoping-notes`}>
						<code>ACT_RULE_MAPPING.md</code>
					</a>
					, on GitHub. A scan doesn't explore user interactions or the states they lead to. None of
					the checks that change the page briefly drives focus through it the way trap detection
					would.
				</dd>

				<dt>Zooming the page (WCAG 1.4.4, 1.4.10)</dt>
				<dd>
					The engine doesn't zoom the page or resize the viewport.{" "}
					<code>reflow-horizontal-scroll</code> and <code>resize-text-content-loss</code> measure a
					page laid out at 320 and 640 CSS pixels wide, and only when it is scanned at that width.
					See <a href="#reflow">Reflow</a> and <a href="#resize-text">Resize text</a>. Whether
					content or a function is lost there is still for a person.
				</dd>

				<dt>Dynamic, post-interaction state</dt>
				<dd>
					Anything that only exists after a click, a hover or an async data load is invisible to a
					scan of the page's <em>current</em> DOM: a modal's contents, a dropdown's options,
					form-validation error messages.
				</dd>
				<dd>
					If your framework renders it eagerly, even off-screen or <code>hidden</code>, it is
					scannable. If it only exists after interaction, drive that interaction yourself before
					scanning: click the button, <em>then</em> scan.
				</dd>
				<dd>
					Scanning the opened state checks what is in it. It doesn't check whether a keyboard or
					screen-reader user can open, use and close it.
				</dd>
			</dl>

			<h2>Environment-dependent — depends on how you run it</h2>
			<p>
				What a scan can measure depends on where it runs: jsdom in Node, a real browser, or the CLI.
				This section covers what applies across them. The sections after it cover jsdom, the
				browser, contrast, the page's own scripts, and shadow DOM.
			</p>

			<h3>jsdom has no layout engine</h3>
			<p>
				jsdom, in Node with no real browser, has no CSS layout. Rules that need real geometry
				report <code>notApplicable</code> under plain jsdom rather than guess. The most notable is{" "}
				<code>target-size-minimum</code> (WCAG 2.5.8), which needs a real{" "}
				<code>getBoundingClientRect()</code>.
			</p>
			<p>
				Run a real browser, with Puppeteer or Playwright, to get real findings from these rules.
				Pattern 2 of{" "}
				<a href={`${core}/docs/INTEGRATION.md`}>
					<code>INTEGRATION.md</code>
				</a>
				, on GitHub, shows how.
			</p>

			<h3>Static markup and the live, hydrated page</h3>
			<p>
				The rule logic evaluates whatever DOM it's handed. That can be static HTML parsed by jsdom
				(Pattern 1) or an already-loaded, already-hydrated browser tab (Pattern 2, see{" "}
				<a href={`${core}/docs/INTEGRATION.md`}>
					<code>INTEGRATION.md</code>
				</a>
				).
			</p>
			<p>
				But the CLI's <code>npx @surea11y/cli scan &lt;url&gt;</code> fetches static HTML only,
				with no JavaScript run. See <a href="https://github.com/SureA11y/cli/blob/main/docs/CLI.md">the CLI docs</a>.
			</p>
			<p>
				Some framework widgets ship server-rendered markup in one state before client JavaScript
				syncs it. For example, <code>&lt;input type="checkbox" aria-checked="true"&gt;</code> ships
				before client code sets the native <code>checked</code> property to match on hydration.
				That is a common and entirely legitimate pattern.
			</p>
			<p>
				A CLI scan sees only the markup before hydration. A scan inside a loaded browser tab sees
				the state after it. The two can disagree on exactly this kind of element, for reasons that
				have nothing to do with rule correctness.
			</p>
			<p>
				That's why <code>aria-checked-state-mismatch</code> is capped at <code>manual</code>/
				<code>cantTell</code> rather than a hard <code>fail</code>. For live-DOM accuracy on such
				checks, run the library against an already-loaded page via Pattern 2, not the static-fetch
				CLI.
			</p>

			<h3>Whether text wraps needs layout</h3>
			<p>
				So text-spacing findings on text that doesn't wrap are reported for review. WCAG 1.4.12 and
				the ACT rules behind it apply only to text containing a soft wrap break, which a static scan
				cannot establish.
			</p>
			<p>
				<code>avoid-inline-spacing</code> treats text as wrapping by default, so an ordinary forced
				value below the metric still fails. It reports <code>cantTell</code> instead where no wrap
				is possible for a reason that <em>is</em> visible without layout:
			</p>
			<ul>
				<li>text not allowed to wrap;</li>
				<li>a fixed-width element inside a horizontally scrolling ancestor.</li>
			</ul>
			<p>Text that never wraps for some other reason is still reported as a failure.</p>

			<h3>A layout is measured at one viewport, with the fonts of that moment</h3>
			<p>
				Rules that measure what the browser draws hold for the viewport the page was scanned at:
			</p>
			<ul>
				<li>
					<a href="/rules/text-spacing-content-loss/">
						<code>text-spacing-content-loss</code>
					</a>
				</li>
				<li>
					<a href="/rules/target-size-minimum/">
						<code>target-size-minimum</code>
					</a>
				</li>
				<li>
					<a href="/rules/reflow-horizontal-scroll/">
						<code>reflow-horizontal-scroll</code>
					</a>
				</li>
				<li>
					<a href="/rules/resize-text-content-loss/">
						<code>resize-text-content-loss</code>
					</a>
				</li>
				<li>
					<a href="/rules/skip-link/">
						<code>skip-link</code>
					</a>
				</li>
			</ul>
			<p>
				A responsive page can cut text off, or shrink a target, at one width and not at another.
				Text measured before its web font loads is a different width.
			</p>
			<p>
				The result records both in <code>engine.environment</code> (see{" "}
				<a href="/results-reports/output-schema/">Output schema</a>). The findings of those rules
				repeat their viewport and say what was measured: how far text went past the edge, how big a
				target is and how close its neighbour. So a finding that differs between runs can be traced
				to the conditions.
			</p>
			<p>
				Scan at each width you care about, and wait for the page to settle before scanning.{" "}
				<code>waitForPageReady()</code> waits for the load event, web fonts and images.{" "}
				<a href={`${core}/docs/INTEGRATION.md#waiting-for-the-page-before-a-scan`}>
					<code>INTEGRATION.md</code>
				</a>
				, on GitHub, shows how to call it before a scan. The result records in{" "}
				<code>engine.environment</code> whether fonts or images were still loading.
			</p>

			<h3>A style sheet from another origin can't be read from the page</h3>
			<p>
				A page's script can't list the rules of a sheet another origin serves, such as a CDN or a
				fonts service. So <code>css-orientation-lock</code> asks about it (
				<code>STYLESHEETS_NOT_READABLE</code>), and <code>css-hidden-focus</code> and{" "}
				<code>css-focus-indicator-suppressed</code> can't see a focus rule in it.
			</p>
			<p>
				Pass its text in <code>engineOptions.styleSheetTexts</code>.{" "}
				<code>preloadStyleSheets()</code> fetches those the server shares (CORS). A tool driving the
				browser can fetch the others from outside the page. See{" "}
				<a href={`${core}/docs/INTEGRATION.md#style-sheets-from-another-origin`}>
					<code>INTEGRATION.md</code>
				</a>
				, on GitHub.
			</p>

			<h3>Hidden content is left out by default</h3>
			<p>
				These are <strong>excluded from rule evaluation by default</strong>:
			</p>
			<ul>
				<li>
					<code>&lt;dialog&gt;</code> and other elements the default UA stylesheet hides (no{" "}
					<code>open</code> attribute, <code>display: none</code> by spec);
				</li>
				<li>
					any other subtree hidden by <code>display:none</code>, <code>visibility:hidden</code>,{" "}
					<code>[hidden]</code> or a closed <code>&lt;details&gt;</code>;
				</li>
				<li>
					an <code>[inert]</code> subtree. Rules about how content looks, such as contrast and text
					spacing, still judge it, since it is drawn.
				</li>
			</ul>
			<p>
				This is a deliberate default (<code>engineOptions.includeHiddenElements: false</code>), not
				an oversight. Hidden content isn't reachable by assistive technology or keyboard until it's
				shown, so flagging a markup defect inside it by default would often be noise.
			</p>
			<p>
				Set <code>engineOptions.includeHiddenElements: true</code> to evaluate hidden and collapsed
				subtrees anyway. For example, to catch a broken ARIA id reference before a dialog ever opens.
				See <a href="/configuration/engine-options/">Engine options</a> for the option and exactly
				which hiding mechanisms it covers.
			</p>

			<h3>
				An <code>aria-details</code> that names hidden content is not reported
			</h3>
			<p>
				<a href="/rules/aria-valid-attr-value/">
					<code>aria-valid-attr-value</code>
				</a>{" "}
				checks that the id names an element, not that the element is shown.
			</p>
			<p>
				Chromium leaves the relation out of its accessibility tree while the element is hidden, and
				puts it back once it is shown. So details that open on demand are announced when open, and
				WCAG asks nothing more. To check the relation as assistive technology gets it, scan the page
				with the details shown.
			</p>

			<h3>A scan taken while a modal dialog is open sees the dialog, not the page</h3>
			<p>
				A <code>&lt;dialog&gt;</code> opened with <code>showModal()</code> makes the rest of the
				document inert. Browsers give assistive technology only the dialog.
			</p>
			<p>
				A dialog opened with the <code>open</code> attribute or <code>show()</code> is not modal,
				even with <code>aria-modal="true"</code>. The page behind it stays reachable, and the engine
				judges it.
			</p>
			<p>
				The engine follows the modal dialog. Content behind it is left out of every rule, as other
				hidden content is, and takes no focus. Of several modal dialogs, only the topmost is judged.
			</p>
			<p>
				The rules about the page's own structure report <code>notApplicable</code>, since the scan
				cannot see that structure:
			</p>
			<ul>
				<li>
					<a href="/rules/page-has-heading-one/">
						<code>page-has-heading-one</code>
					</a>
				</li>
				<li>
					<a href="/rules/landmark-one-main/">
						<code>landmark-one-main</code>
					</a>
				</li>
				<li>
					<a href="/rules/bypass-blocks-present/">
						<code>bypass-blocks-present</code>
					</a>
				</li>
				<li>
					<a href="/rules/region/">
						<code>region</code>
					</a>
				</li>
			</ul>
			<p>Scan the page again with the dialog closed to judge what is behind it.</p>
			<p>
				A custom modal, a shown element with <code>role="dialog"</code> or{" "}
				<code>role="alertdialog"</code> and <code>aria-modal="true"</code>, also makes those
				structure rules <code>notApplicable</code>. <code>aria-modal</code> makes nothing inert, so
				every other rule still judges the page behind it.
			</p>
			<p>
				A custom modal without <code>aria-modal="true"</code> is handled only through the{" "}
				<code>inert</code> or <code>aria-hidden</code> the page puts on the rest of it. Those hide
				the page but don't tell the structure rules a dialog is open.
			</p>
			<p>
				A modal dialog inside an open shadow root counts as one in the document. One in a closed
				shadow root can't be found.
			</p>
			<p>
				jsdom has no top layer and can't open a modal dialog, so under jsdom nothing is behind one.
				The same markup gets the same verdicts as in a browser (core 1.16.0 or later).
			</p>
			<p>
				A jsdom test that stands in for <code>showModal()</code> by setting <code>open</code> and{" "}
				<code>aria-modal="true"</code> on the dialog sets{" "}
				<a href="/configuration/engine-options/">
					<code>engineOptions.assumeModal: true</code>
				</a>
				. Such a dialog is then taken as modal.
			</p>

			<h3 id="framed-documents">A document shown in a frame is not judged as a page of its own</h3>
			<p>
				In a frame, the rules about the page are <code>notApplicable</code>:
			</p>
			<ul>
				<li>
					<code>page-title-present</code>, <code>page-title-patterns</code>;
				</li>
				<li>
					<code>html-lang-attr-present</code>;
				</li>
				<li>
					<code>meta-viewport-zoom-enabled</code>, <code>meta-viewport-large</code>;
				</li>
				<li>
					<code>page-has-heading-one</code>, <code>landmark-one-main</code>,{" "}
					<code>bypass-blocks-present</code>, <code>region</code>.
				</li>
			</ul>
			<p>
				The page around the frame has the title, language and landmarks people use. A browser
				ignores a framed document's viewport <code>&lt;meta&gt;</code>.
			</p>
			<p>
				A test runner that shows the page under test in a frame of its own sets{" "}
				<code>engineOptions.topLevelDocument: true</code>, so that page is judged as the page.{" "}
				<a href="/getting-started/cypress/">@surea11y/cypress</a> does.
			</p>
			<p>
				<code>runa11yCoreAcrossFrames</code> reads a frame under <code>aria-hidden="true"</code> as
				aria-hidden content, and one under <code>[inert]</code> as inert content, where only how
				content looks is judged. It leaves out a frame behind an open modal dialog.
			</p>
			<p>
				A binding that scans frames one by one sets <code>embeddedAriaHidden</code> and{" "}
				<code>embeddedInert</code> itself. See{" "}
				<a href="/configuration/engine-options/">Engine options</a>. This needs core 1.15.0 or
				later.
			</p>

			<h2>Under jsdom</h2>
			<p>
				jsdom computes no layout and has gaps and bugs of its own. Where they would change a
				verdict, the engine works around them or asks instead of guessing. For a page that depends
				on any of these, scan in a real browser.
			</p>

			<h3>jsdom has no popovers</h3>
			<p>
				It ships HTML's rule hiding a closed <code>[popover]</code>, but no{" "}
				<code>showPopover()</code>, and reads <code>:popover-open</code> inconsistently.
			</p>
			<p>
				Where the DOM has no <code>showPopover</code>, the engine treats every{" "}
				<code>[popover]</code> other than an open <code>&lt;dialog&gt;</code> as closed and hidden,
				so its content is not checked. A popover the page's own CSS keeps visible is not checked
				under jsdom either.
			</p>
			<p>
				In a browser the engine reads what is displayed. To check a popover's content, scan the page
				in a browser with the popover open.
			</p>

			<h3>
				Text from CSS <code>content</code> names nothing
			</h3>
			<p>
				jsdom computes no style for <code>::before</code> and <code>::after</code>. A button or link
				whose only text is generated (<code>content: "Save"</code>,{" "}
				<code>content: attr(data-label)</code>) is named in a browser and unnamed under jsdom.
			</p>
			<p>
				There, <code>button-name-present</code>, <code>link-name-present</code> and the other name
				rules fail it. Scan such pages in a browser.
			</p>

			<h3 id="jsdom-font-size">jsdom 29 and earlier keep a font size as written</h3>
			<p>
				A browser reports a computed font size in px, and so does jsdom 31. jsdom 29 keeps a keyword
				or a <code>calc()</code> as written.
			</p>
			<p>
				The engine reads the keywords at a browser's sizes for a 16px default (
				<code>xx-large</code> is 32px), and <code>calc()</code> of lengths and numbers. So large text
				is told apart as in a browser.
			</p>
			<p>
				<code>larger</code> and <code>smaller</code>, which depend on the parent's size, are not
				resolved under jsdom 29. Such text is held to the normal-text ratio, and its message gives its
				size as 0px. A browser and jsdom 31 resolve both.
			</p>

			<h3>A shadow root's own style sheets are ignored</h3>
			<p>
				Confirmed in jsdom 29.1.1: neither a <code>&lt;style&gt;</code> inside a shadow root nor its{" "}
				<code>adoptedStyleSheets</code> reaches the computed style of the elements in it. So under
				jsdom, colors, sizes, and <code>display: none</code> or <code>visibility: hidden</code> set
				there are not seen.
			</p>
			<p>
				The rules then judge a component's content as if unstyled. Contrast is measured on default
				colors, and content its CSS hides is judged as shown. The one exception is a link's color,
				which the contrast helpers work out from the shadow root's sheets themselves.
			</p>
			<p>Scan pages built from styled web components in a browser.</p>

			<h3>
				The computed <code>text-shadow</code> depends on what was read before
			</h3>
			<p>
				Confirmed in jsdom 29.1.1: the value jsdom gives for an element can change from one read to
				the next. That holds through any accessor and from a freshly requested{" "}
				<code>CSSStyleDeclaration</code>.
			</p>
			<p>
				For most elements, the first read is the declared value and a later one a wrong "no
				shadow".
			</p>
			<p>
				For a <code>button</code>, <code>input</code>, <code>select</code> or{" "}
				<code>textarea</code> inside an element with a shadow, it is the other way round. The first
				read gives no shadow, and a later one the shadow it inherits. A browser never draws that
				shadow: its own style sheet gives form controls <code>text-shadow: none</code>.
			</p>
			<p>
				The engine reads each element's <code>text-shadow</code> once per scan and keeps it (see{" "}
				<code>__textShadowInfoEl</code> in <code>src/core/contrast-helpers.js</code>). Under jsdom
				it takes a form control's from the page's own rules: its style attribute, or a rule matching
				it (<code>inherit</code> takes its parent's). With neither, it takes none.
			</p>
			<p>
				So a scan reads the same shadows as Chromium, and a second scan of the same DOM the same as
				the first. Where a sheet or selector can't be read, the form control's computed value is
				read as for any element.
			</p>
			<p>
				The bug only surfaces if you read <code>getComputedStyle(el).textShadow</code> yourself,
				more than once, against the same jsdom-parsed element. A real browser has no such bug.
			</p>

			<h3>A second scan of the same DOM can lose a style that overrides a shorthand</h3>
			<p>
				jsdom keeps an element's computed style once read, until the DOM next changes. The copy it
				gives back from that cache loses a longhand that overrides a shorthand from a less specific
				rule.
			</p>
			<p>
				With <code>{"*{background:#888}"}</code> and{" "}
				<code>style="background-image:url(hero.png)"</code>, the first read gives the image and
				every later one <code>none</code>.
			</p>
			<p>
				A scan keeps the style it read first, so it is unaffected. But a second scan of the same
				unchanged DOM can miss the image, and pass text the first asked about (
				<code>contrast-computable</code>).
			</p>
			<p>
				Scan a fresh parse, or change the DOM between scans, which clears jsdom's cache.{" "}
				<code>@surea11y/core/testing</code> does this for its own second scan. A real browser has no
				such bug.
			</p>

			<h3 id="jsdom-synchronous-loop">
				jsdom keeps every page made in one synchronous run until the event loop turns
			</h3>
			<p>
				Confirmed in jsdom 29.1.1: a new <code>JSDOM</code> queues its{" "}
				<code>DOMContentLoaded</code> and <code>load</code> work as promise jobs. These hold the
				document and its window until they run, and they run only once the code that made it
				yields. <code>window.close()</code> doesn't release them.
			</p>
			<p>
				So scans one after another in a plain <code>for</code> loop, with no <code>await</code>{" "}
				between them, keep every page alive. With <code>runa11yCoreOnHtml</code> on 75 KB pages,
				that is about 80 MB a scan, until Node runs out of memory. Core holds none of it.
			</p>
			<p>
				Yield between scans, <code>{"await new Promise((r) => setImmediate(r))"}</code>, and memory
				stays flat: 20 scans of the same page stayed at about 210 MB. A test runner yields between
				tests, so this matters to a loop within one test or a script.
			</p>

			<h3>Scan time grows with the square of DOM depth, not with element count</h3>
			<p>
				jsdom resolves inherited CSS by walking an element's ancestor chain on every{" "}
				<code>getComputedStyle</code> call. One call per element costs O(elements x depth).
			</p>
			<p>
				Measured on jsdom 29.1.1 with no engine code involved: 4000 elements in one chain take 8.3s
				of <code>getComputedStyle</code> alone, against 0.25s for the same 4000 as siblings.
			</p>
			<p>
				The engine reads each element's ancestors to the root, once per scan, though the contrast
				rules measure each text against every background above it. Most of the time is still
				jsdom's.
			</p>
			<p>
				jsdom also resolves an inherited value by recursing up the elements above. That runs out of
				stack a thousand or so levels deep. The engine reads a property of an element more than 100
				levels deep with the elements above it resolved first, so every scan reads the same value.
			</p>
			<p>
				This affects <code>runDomRulesInPage</code> and anything built on it, including{" "}
				<code>@surea11y/test-matchers</code>. A real browser computes inherited style natively and
				doesn't have this shape. Component frameworks routinely nest 100-300 deep, which is
				comfortably fast. It becomes noticeable past roughly 1000.
			</p>

			<h3>Scan time also grows with the size of the stylesheet</h3>
			<p>
				jsdom computes a style by matching every CSS rule against the element. The engine doesn't
				change the DOM during a scan, so each element is computed once, but that once costs
				O(rules).
			</p>
			<p>
				On a saved news page (7,916 elements, 2,683 CSS rules, jsdom 29.1.1), the first computation
				of 5,735 elements takes about 224 s of a 243 s scan. That is jsdom's cost. A real browser
				computes the same page in a fraction of a second.
			</p>
			<p>
				jsdom also leaves custom properties unsubstituted, so a color set with <code>var()</code> is
				unreadable there. The text or background is asked about (<code>contrast-computable</code>)
				rather than measured. Run a real browser for large production pages.
			</p>

			<h3 id="jsdom-contrast-asks">
				Contrast is not measured where the background needs a layout to place; the text is asked
				about
			</h3>
			<p>
				jsdom has no geometry, and the engine doesn't guess one. See the contrast policy in{" "}
				<a href={`${core}/docs/RULE_AUTHORING.md#87-contrast-edge-cases`}>
					<code>RULE_AUTHORING.md</code>
				</a>
				, on GitHub.
			</p>
			<p>
				<code>contrast-computable</code> asks (<code>BACKGROUND_OVERLAP</code>, with{" "}
				<code>blockerNoLayout</code> and a message saying no layout was there to measure) about:
			</p>
			<ul>
				<li>
					SVG text painted after a shape in its <code>&lt;svg&gt;</code> that fills or strokes and is
					drawn (not hidden by <code>display</code> or <code>visibility</code>, as an attribute or in
					CSS), even a <code>&lt;rect&gt;</code> that looks as if it covers the text. In a browser, a
					solid <code>&lt;rect&gt;</code>, <code>&lt;circle&gt;</code> or{" "}
					<code>&lt;ellipse&gt;</code> covering all of the text is measured from the layout.
				</li>
				<li>
					Text whose own element, or the element that gives it its background (the nearest ancestor
					with an opaque background of its own), has a <code>::before</code> or{" "}
					<code>::after</code> that the style sheets give content, a position of{" "}
					<code>absolute</code> or <code>fixed</code> and a background, and do not hide (
					<code>display: none</code>, <code>visibility: hidden</code>).
				</li>
			</ul>
			<p>
				In the second case, the pseudo-element's size and offsets are not read, so a small corner
				badge on those elements makes the text a question too. A pseudo-element on another ancestor
				between them is not looked at. Text nested in an overlay host that has no background of its
				own is measured against the background behind it, which may be wrong.
			</p>
			<p>In a browser, the pseudo-element's box is measured.</p>

			<h3 id="jsdom-link-underline">Under jsdom 29 and earlier, most underlined links are left out of link-line-contrast</h3>
			<p>
				jsdom 29 gives <code>text-decoration-line: none</code> for a link underlined by default or by the <code>text-decoration</code> shorthand, and an underline for one a style sheet sets to <code>none</code>. <a href="/rules/link-line-contrast/"><code>link-line-contrast</code></a> can't tell whether such a link has a line, so it doesn't report it. A browser and jsdom 31 compute both.
			</p>

			<h3 id="jsdom-currency-sign">Under jsdom 29 and earlier, a currency sign in a flex or grid item, a float or a positioned box is read with the text beside it</h3>
			<p>
				A browser computes the <code>display</code> of a flex or grid item, a float and an absolutely
				positioned box as a block. So a sign there is not on the same line as the digits beside it,
				and{" "}
				<a href="/rules/symbol-graphic-contrast/">
					<code>symbol-graphic-contrast</code>
				</a>{" "}
				judges it as a graphic.
			</p>
			<p>
				jsdom 29 computes no such <code>display</code>, and the engine doesn't infer boxes from{" "}
				<code>flex</code>, <code>grid</code>, <code>float</code> or <code>position</code>. Only block
				elements, <code>&lt;br&gt;</code> and a link's text (unless its nearest character is a
				digit) end a run.
			</p>
			<p>
				So <code>{'<div style="display:flex"><span>$</span><span>45.00</span></div>'}</code> is text
				there, held to the text ratio by <code>contrast-minimum</code>. jsdom 31 computes these boxes
				as blocks, as a browser does. Scan in a browser, or under jsdom 31, for the layout's answer.
			</p>

			<h3 id="jsdom-layered-css">Under jsdom 29 and earlier, layered and conditional CSS is applied to what hides an element, with jsdom's media</h3>
			<p>
				jsdom 29's <code>getComputedStyle</code> reads no rule inside <code>@layer</code>,{" "}
				<code>@supports</code> or <code>@container</code>. So a Tailwind v4 page's{" "}
				<code>hidden</code> and <code>sr-only</code> hid nothing there.
			</p>
			<p>
				The engine applies those rules itself to the properties it reads to tell whether an element
				is shown (core 1.16.0 or later). It takes <code>@media</code> as jsdom does: only{" "}
				<code>all</code> and <code>screen</code> apply.
			</p>
			<p>
				So a rule under <code>(width &gt;= 48rem)</code> counts in a layer no more than outside one.
				Tailwind's <code>hidden md:block</code> stays hidden under jsdom, where a desktop browser
				shows it.
			</p>
			<p>
				<code>@supports</code> holds for any property test and for a <code>selector()</code> that
				parses. <code>@container</code> doesn't apply. A <code>revert</code>,{" "}
				<code>revert-layer</code> or <code>var()</code> value leaves jsdom's. Other properties,
				colors among them, are still jsdom's.
			</p>
			<p>
				jsdom 31 applies <code>@layer</code>, <code>@supports</code> and <code>@media</code> itself,
				measuring width queries against its window (1024px wide by default). The engine leaves them
				to it.
			</p>
			<p>Scan in a browser for a page that changes what it shows by viewport.</p>

			<h3>A link's color is worked out from the page's own rules</h3>
			<p>
				jsdom ranks its own <code>{":link { color: #0000EE }"}</code> with the page's rules by
				specificity alone. So a page's <code>{"a { color: #fff }"}</code> loses to it, where a browser
				applies the page's rule.
			</p>
			<p>
				Under jsdom, the engine works out the color of a link, and of the text inside it, from the
				page's rules as a browser's cascade does. A link no rule of the page colors keeps the
				browser's link color. A link is taken as not visited.
			</p>
			<p>
				Where that can't be done, the text is asked about (<code>contrast-computable</code>,{" "}
				<code>FOREGROUND_UNPARSABLE</code>) rather than measured in jsdom's blue. That is the case
				for a style sheet that can't be read, a <code>var()</code>, or a rule under{" "}
				<code>@supports</code>, <code>@layer</code>, <code>@container</code> or nested in another.
			</p>
			<p>In a browser, the computed color is read as it is.</p>

			<h3>
				Text is judged by its computed <code>font-size</code>
			</h3>
			<p>
				In a browser, the contrast rules and <code>p-as-heading</code> judge text by the size it is
				drawn at. That includes CSS <code>zoom</code>, a uniform transform scale, an SVG transform
				and <code>font-size-adjust</code>, the last from the font's own metrics. (
				<code>font-size: 24px; font-size-adjust: 0.3</code> draws Arial at about 14px, which is not
				large text.)
			</p>
			<p>
				jsdom lays nothing out and reads no font, so there <code>font-size</code> is taken as it is.
				Scan in a browser for a page that scales its text so.
			</p>

			<h3>Text is measured in the colors of the page's scheme where they can be worked out</h3>
			<p>
				jsdom computes the light scheme's colors and applies no <code>prefers-color-scheme</code>{" "}
				rule.
			</p>
			<p>
				On a page drawn in dark (<code>color-scheme: dark</code> on the root or in{" "}
				<code>&lt;meta name="color-scheme"&gt;</code>), text the scheme colors takes the dark
				scheme's colors (Chromium's). A text color given as <code>light-dark()</code>,{" "}
				<code>CanvasText</code>, <code>LinkText</code> or <code>Canvas</code> is worked out for
				dark.
			</p>
			<p>
				Text whose colors in that scheme can't be worked out is asked about rather than measured in
				the light colors: <code>contrast-computable</code> with{" "}
				<code>COLOR_SCHEME_NOT_RENDERED</code>, <code>link-in-text-block</code> with{" "}
				<code>COLOR_NOT_COMPUTABLE</code>. In a browser, the colors are the ones it draws.
			</p>

			<h2 id="rules-that-change-the-page">Checks that change the page, in a browser</h2>
			<p>
				In a real browser, some rules change the page for the time of their check, to measure what
				the browser draws. The page's own scripts can react.
			</p>

			<h3>What the rules change</h3>
			<ul>
				<li>
					<code>css-hidden-focus</code> focuses elements as the keyboard would, and switches
					transitions off on the element it measures.
				</li>
				<li>
					<code>aria-hidden-focus</code> focuses an element inside an <code>aria-hidden</code>{" "}
					subtree, to see whether the page moves focus away at once (a focus-trap sentinel).
				</li>
				<li>
					<code>text-spacing-content-loss</code> adds a style sheet with the WCAG 1.4.12 spacing.
				</li>
				<li>
					<code>focus-not-obscured-minimum</code> and <code>-enhanced</code> scroll the page so an
					element lies under a fixed or sticky box, to hit-test it there.
				</li>
				<li>
					The contrast rules add a blank frame, one for the scan, to read the browser's own colors
					for a placeholder or a drop-down <code>&lt;select&gt;</code>.
				</li>
				<li>
					They also add a hidden element to measure a color, a font or the canvas with, and take it
					out at once.
				</li>
			</ul>
			<p>
				On a page that keeps the scroll from happening, such as one whose <code>scrollTo</code> does
				nothing, nothing can be hit-tested. Each fixed or sticky box is then asked about without a
				lean, with <code>notScrolled: true</code>.
			</p>
			<p>
				The <code>scroll</code> and <code>scrollend</code> events the browser fires for that scroll
				are kept from the page's listeners. Only a capturing listener the page put on the window
				before the scan gets them. So a widget a page loads on its first scroll stays unloaded.
			</p>
			<p>
				The contrast rules' frame is kept in a closed shadow root of a hidden{" "}
				<code>&lt;surea11y-probe&gt;</code> element at the end of <code>&lt;html&gt;</code>, so no
				rule finds it. Its <code>load</code> event doesn't cross the shadow root, so it reaches none
				of the page's listeners, a capturing one included.
			</p>
			<p>
				A page's <code>MutationObserver</code> sees those additions: the frame's holder once, added
				and taken out, and <code>text-spacing-content-loss</code>'s <code>&lt;style&gt;</code>,
				added and removed. It is called with those records once the scan returns. A script that
				reacts to any change in the document, re-rendering or counting its nodes, runs then.
			</p>
			<p>
				The scan also moves each running animation to a fixed point while the rules run: a finite
				one to its end, an endless one to its start. So a fade-in is measured as it settles. That
				includes animations of elements in open shadow roots, unless <code>includeShadowDom</code>{" "}
				is off. An animation in a closed shadow root is not reached.
			</p>

			<h3>What is put back</h3>
			<p>All of this is put back before the rule or the scan returns:</p>
			<ul>
				<li>focus;</li>
				<li>the page's selection and the caret, in the document and in a focused text field;</li>
				<li>scroll position;</li>
				<li>style attributes;</li>
				<li>animations;</li>
				<li>the added style sheet and the frame.</li>
			</ul>
			<p>
				Focus is followed into open shadow roots and same-origin frames, and put back there. Focus
				inside a closed shadow root is the one place it couldn't be. The engine sees only the host,
				and moving focus away would lose where in the root it was.
			</p>
			<p>
				So <code>aria-hidden-focus</code> doesn't probe then. Focus stays where it is, and the hidden
				focusable elements are judged without the probe. They are reported as they would be with no
				sentinel to find, never passed on for review as one.
			</p>
			<p>
				A focused custom element whose shadow root the engine can't read is taken as such a host,
				even one with <code>tabindex</code> focused itself, since the two can't be told apart. So is
				a focused <code>&lt;div&gt;</code>, <code>&lt;span&gt;</code> or other element that can carry
				a shadow root and can't take focus on its own.
			</p>

			<h3>What the page's scripts do in response</h3>
			<p>
				That cannot be put back. Focusing an element fires its <code>focus</code> and{" "}
				<code>focusin</code> handlers. A carousel may move to the focused slide, moving{" "}
				<code>aria-hidden</code> with it, or enable a button.
			</p>
			<p>
				The findings of that scan are those of the page as it was found.{" "}
				<code>aria-hidden-focus</code> reads which subtrees are hidden, and the markup it reports,
				before it focuses anything.
			</p>
			<p>
				But the page is left as its scripts made it, so a second scan of the same page can find
				something else. If you scan a page you go on using, or scan one page twice, reload it in
				between.
			</p>
			<p>
				Since the spacing is taken off again, a screenshot taken after the scan shows text that{" "}
				<code>text-spacing-content-loss</code> found cut off as fitting. Such a finding names the
				state it was made in (<code>data.details.evidenceState: 'text-spacing'</code>).{" "}
				<code>evidenceState()</code> from <code>@surea11y/core</code> puts the page in it again for
				the picture, as the bindings' <code>.screenshots()</code> do.
			</p>

			<h2>In a real browser</h2>
			<p>
				A browser lays the page out, so these rules measure what it draws. Each measures in a
				defined way, with limits.
			</p>

			<h3 id="reflow">Reflow (1.4.10) is checked only at the width it names</h3>
			<p>
				<a href="/rules/reflow-horizontal-scroll/">
					<code>reflow-horizontal-scroll</code>
				</a>{" "}
				applies to a page laid out at 320 CSS pixels wide or less. It is <code>notApplicable</code>{" "}
				at any wider viewport.
			</p>
			<p>
				Scan the page at that width to check reflow: a phone's viewport, or a frame 320 pixels wide
				whose document the host names as the page with <code>topLevelDocument</code>.
			</p>
			<p>
				It measures sideways scrolling, and asks about what the edge cuts through where the page
				clips its sides. Whether content or a function is lost once a menu collapses, or a control
				moves, is still for a person. See{" "}
				<a href={`${core}/docs/LAYOUT_MEASUREMENT.md#reflow`}>
					<code>LAYOUT_MEASUREMENT.md</code>
				</a>
				, on GitHub.
			</p>
			<p>Vertical text, which 1.4.10 measures at 256 pixels high, is not checked.</p>

			<h3 id="resize-text">
				Resize text (1.4.4) is checked for cut-off text only at 640 CSS pixels wide or less
			</h3>
			<p>
				<a href="/rules/resize-text-content-loss/">
					<code>resize-text-content-loss</code>
				</a>{" "}
				applies to a page laid out at a viewport 640 CSS pixels wide or less, as a 1280 pixel window
				shows it at 200% zoom. It is <code>notApplicable</code> at any wider viewport.
			</p>
			<p>
				Scan the page at that width: a frame 640 pixels wide whose document the host names as the
				page with <code>topLevelDocument</code>, or a window that size.
			</p>
			<p>
				The engine doesn't zoom the page or resize the viewport itself. A page's script can do
				neither, and CSS <code>zoom</code> on the root would not match media queries as browser zoom
				does.
			</p>
			<p>
				It asks about text a box with hidden overflow cuts off or shortens (ellipsis, line clamp),
				and never fails. Whether the full text is offered another way is for a person.
			</p>
			<p>
				Not measured: text cut only by the viewport's own overflow, text that doesn't grow when
				zoomed, and controls that stop working at 200%. See{" "}
				<a href={`${core}/docs/LAYOUT_MEASUREMENT.md#resize-text`}>
					<code>LAYOUT_MEASUREMENT.md</code>
				</a>
				, on GitHub.
			</p>

			<h3>Target size is worked out from the layout, not by hit-testing</h3>
			<p>
				<a href="/rules/target-size-minimum/">
					<code>target-size-minimum</code>
				</a>{" "}
				works the hit region out from the layout. So:
			</p>
			<ul>
				<li>
					Targets below the fold or in a scrolling box are measured whole, as if scrolled into view.
				</li>
				<li>
					What is painted over a target (an overlay, a fixed or sticky box) takes nothing from it.
				</li>
				<li>
					3D transforms, most <code>clip-path</code> shapes and an ancestor's rounded clipping are
					measured as a bounding box.
				</li>
				<li>
					Links between separators alone ("Edit | Delete") that crowd each other are asked about
					rather than exempted.
				</li>
			</ul>
			<p>
				Under jsdom the rule is <code>notApplicable</code>. Details:{" "}
				<a href={`${core}/docs/LAYOUT_MEASUREMENT.md#target-size`}>
					<code>LAYOUT_MEASUREMENT.md</code>
				</a>
				, on GitHub.
			</p>

			<h3>Whether content covers a focused element is worked out for fixed and sticky boxes</h3>
			<p>
				<a href="/rules/focus-not-obscured-minimum/">
					<code>focus-not-obscured-minimum</code>
				</a>{" "}
				(2.4.11) and{" "}
				<a href="/rules/focus-not-obscured-enhanced/">
					<code>focus-not-obscured-enhanced</code>
				</a>{" "}
				(2.4.12) need a browser. Under jsdom they are <code>notApplicable</code> (
				<code>data.reason: 'noLayout'</code>).
			</p>
			<p>
				In a browser they ask which elements in the tab order a <code>position: fixed</code> or{" "}
				<code>sticky</code> box can hide, given the window the scan uses and the page's{" "}
				<code>scroll-padding</code>. They confirm it by hit-testing a few of them. Such a box counts
				if it draws something:
			</p>
			<ul>
				<li>a background or an image;</li>
				<li>
					an inset <code>box-shadow</code> filling it;
				</li>
				<li>
					a <code>::before</code> or <code>::after</code> with a background positioned over it.
				</li>
			</ul>
			<p>
				A fixed box inside an ancestor that is its containing block scrolls with that ancestor, and
				isn't one. That ancestor can be its containing block through a transform, a filter,{" "}
				<code>perspective</code>, containment, a container type or <code>will-change</code>.
			</p>
			<p>Left out:</p>
			<ul>
				<li>an element inside a box that scrolls on its own, or inside a fixed or sticky box;</li>
				<li>horizontal scrolling;</li>
				<li>
					other content laid over an element: an absolutely positioned box, a non-modal popup that
					isn't fixed;
				</li>
				<li>
					a box with <code>pointer-events: none</code>, which the browser's hit test passes
					through;
				</li>
				<li>what appears later (a chat bubble after a delay) or at another window size.</li>
			</ul>
			<p>
				Who opened a box can't be seen either. The criteria allow content the user opened and can
				close without moving focus. So a box a control marks as expanded (
				<code>aria-expanded="true"</code> with <code>aria-controls</code>) is asked about without a
				lean, and any other with a caution saying so.
			</p>

			<h3>
				<code>text-spacing-content-loss</code> is slow on a very large page with many broken or{" "}
				<code>src</code>-less images
			</h3>
			<p>
				The rule adds the WCAG 1.4.12 spacing as a style sheet and measures the text again. The
				style recalculation that follows is Chromium's. For an image that shows its alt text in
				place of a picture (one whose <code>src</code> is missing or fails to load), its time grows
				with the number of such images squared.
			</p>
			<p>
				Measured: about 1.3 s for 4,000 of them, 5.4 s for 8,000. A page with a few hundred is not
				affected.
			</p>
			<p>
				Leave the rule out of such a scan (
				<code>{"runOnly.excludeRuleIds: ['text-spacing-content-loss']"}</code>, or{" "}
				<code>engineOptions.rules.exclude</code>), or the area that holds the images (
				<code>excludeSelectors</code>).
			</p>

			<h2>Contrast</h2>
			<p>
				How the contrast rules measure, in a browser and under jsdom, and where they ask instead.{" "}
				<a href={`${core}/docs/LAYOUT_MEASUREMENT.md#contrast`}>
					<code>LAYOUT_MEASUREMENT.md</code>
				</a>
				, on GitHub, explains the measurement step by step.
			</p>

			<h3>In a browser, contrast is measured against what is painted under the text</h3>
			<p>
				It is measured as the page is at that moment. Text over an image, over a gradient only some of whose colors give it enough contrast, or over paint covering only part of it is asked about (
				<a href="/rules/contrast-computable/">
					<code>contrast-computable</code>
				</a>
				, reason code <code>BACKGROUND_OVERLAP</code>) rather than measured.
			</p>
			<p>
				Text that a box with <code>overflow: hidden</code> keeps wholly out of view, such as a
				carousel slide off its track, is left out until it is in view. Scan the page in that state to
				check it.
			</p>
			<p>
				Fixed and sticky boxes over text are ignored. Under jsdom, text is measured against its
				ancestors alone.
			</p>
			<p>
				Scanned under forced colors (Windows high contrast, or an emulated{" "}
				<code>forced-colors: active</code>), the page is kept in its own colors while it is
				measured. The outcomes are those with forced colors off.
			</p>
			<p>
				The exception is a page whose own CSS reacts to forced colors: a{" "}
				<code>forced-colors</code> media query, or a system color such as <code>GrayText</code>.
				The scan reports it in <code>engine.environment.forcedColorsCss</code>.
			</p>
			<p>
				Sometimes the page can't be kept in its own colors: a Content Security Policy blocks the
				engine's <code>&lt;style&gt;</code> in a browser that can't adopt a style sheet. Then the
				colors measured are partly the browser's, and each contrast occurrence says so (
				<code>details.forcedColors</code>).
			</p>

			<h3>Text on a page with no background is measured on the canvas, where it is known</h3>
			<p>
				The browser paints its canvas behind a page that paints no opaque background. It uses the{" "}
				<code>Canvas</code> color of the color scheme the page is drawn in, which the page's own{" "}
				<code>color-scheme</code> decides.
			</p>
			<p>
				That is white for a page that declares none, whatever the user prefers, and the dark canvas
				for one drawn in dark. The contrast rules measure text there in either mode.
			</p>
			<p>
				Not measured, and asked about by <code>contrast-computable</code> (
				<code>BACKGROUND_NOT_OPAQUE_AT_ROOT</code>):
			</p>
			<ul>
				<li>text in a frame, whose canvas can let the page around it show through;</li>
				<li>text under forced colors, where the canvas is the user's palette.</li>
			</ul>

			<h3>On a page that supports light and dark, the other scheme is measured only where colors can't change</h3>
			<p>
				A scan sees the scheme the browser prefers (jsdom: light). Text on the canvas is measured in
				the other scheme too, except:
			</p>
			<ul>
				<li>
					where a <code>prefers-color-scheme</code> rule, a <code>light-dark()</code> value or a
					system color the page sets reaches the text's color or a background behind it;
				</li>
				<li>where a style sheet can't be read;</li>
				<li>
					text drawn by an outline, a shadow, <code>::first-line</code> or a pseudo-element;
				</li>
				<li>text measured over other paint.</li>
			</ul>
			<p>
				<code>data.details.colorSchemesChecked</code> lists the schemes measured. Scan again with the
				browser in the other scheme to check it.
			</p>

			<h3>Generated text is measured only in a browser, and only where it can be read</h3>
			<p>
				The text a <code>::before</code> or <code>::after</code> <code>content</code> writes, and a
				list item's <code>::marker</code>, are measured in the pseudo-element's color and font.
				Markers are looked for only on <code>&lt;li&gt;</code>.
			</p>
			<p>
				Asked about instead (<code>contrast-computable</code>): content that can't be read, such as a
				counter in a page's own <code>@counter-style</code>; and a <code>::before</code> or{" "}
				<code>::after</code> positioned out of the flow with no background of its own.
			</p>
			<p>Under jsdom, which computes no pseudo-element styles, generated text is left out.</p>

			<h3>A form field's text and placeholder are measured as the field draws them, with gaps</h3>
			<ul>
				<li>
					The text a browser draws in an empty date or time field, and a file input's button and
					file name, are not measured.
				</li>
				<li>
					A drop-down <code>&lt;select&gt;</code> is measured as the closed control draws it: its
					shown option, in the select's own colors.
				</li>
				<li>
					Another option with colors of its own is shown only in the list the platform draws when it
					opens. It is <code>cantTell</code> (<code>SELECT_OPTION_COLOR</code>).
				</li>
				<li>
					A placeholder below its ratio fails (<code>PLACEHOLDER_BELOW_THRESHOLD</code>) when the page
					chose its colors. It meets the ratio when they are all the browser's own (technique G148),
					and is <code>cantTell</code> when that can't be told.
				</li>
				<li>Under jsdom, placeholders are not measured at all.</li>
			</ul>
			<p>
				Details:{" "}
				<a href={`${core}/docs/LAYOUT_MEASUREMENT.md#form-fields`}>
					<code>LAYOUT_MEASUREMENT.md</code>
				</a>
				, on GitHub.
			</p>

			<h3>Contrast is computed in sRGB</h3>
			<p>
				Colors given in <code>oklch()</code>, <code>oklab()</code>, <code>lab()</code>,{" "}
				<code>lch()</code> or <code>color()</code> are converted to sRGB, as a standard display shows
				them. That includes the computed form of <code>color-mix()</code> and relative colors.
			</p>
			<p>
				A color outside sRGB, such as a saturated <code>display-p3</code> red, is clipped to its
				edge, which is what Chromium draws on an sRGB screen. A wide-gamut screen can show that
				color more saturated than the ratio assumes.
			</p>
			<p>
				A background color the engine cannot convert, a <code>color()</code> in a space it does not
				know, is not treated as transparent. <code>contrast-computable</code> asks about the text
				with reason code <code>BACKGROUND_UNPARSABLE</code>, and the other contrast rules leave it
				out.
			</p>

			<h2>The page's own scripts</h2>
			<p>
				The engine runs inside the page, beside its scripts. What those scripts change, and what they
				add without leaving a trace in the markup, limits what a scan can read.
			</p>

			<h3>The engine runs on the page's own JavaScript built-ins</h3>
			<p>
				A page whose scripts break a built-in the engine relies on stops the scan, with an error
				coded <code>PAGE_BUILTINS_BROKEN</code> that names each. That is better than a result that
				reads well and is wrong. The built-ins include:
			</p>
			<ul>
				<li>
					<code>Array.prototype.filter</code>, <code>Array.prototype.shift</code>,{" "}
					<code>Array.isArray</code>, <code>Map</code>, <code>WeakMap.prototype.has</code>;
				</li>
				<li>
					<code>JSON.stringify</code>, <code>String.prototype.split</code>,{" "}
					<code>String.prototype.indexOf</code>, <code>RegExp.prototype.test</code>;
				</li>
				<li>
					<code>Math.round</code>, <code>Math.max</code> given more than two values,{" "}
					<code>parseFloat</code>, <code>parseInt</code>;
				</li>
				<li>
					<code>URL</code>, <code>NodeFilter</code> and others.
				</li>
			</ul>
			<p>The scan stops the same way on:</p>
			<ul>
				<li>
					a getter a script put on <code>Object.prototype</code> that throws or gives a value (
					<code>Object.prototype.type</code>);
				</li>
				<li>
					a built-in broken so badly that the check itself throws. Its <code>broken</code> list is
					then empty.
				</li>
			</ul>
			<p>
				One broken before the bundle is injected (<code>Object.keys</code>) stops the bundle loading.
			</p>
			<p>Some changes don't stop it:</p>
			<ul>
				<li>
					A page that adds <code>then</code> to <code>Object.prototype</code> is scanned as any
					other.
				</li>
				<li>
					A page that replaces <code>Array.from</code>, as Prototype and MooTools do, is scanned too
					(core 1.16.0 or later): core's own code doesn't use it. A pack's or custom rule that uses
					it stops the scan there, with <code>PAGE_BUILTINS_BROKEN</code> naming{" "}
					<code>Array.from</code>, unless the selection leaves the rule out.
				</li>
			</ul>
			<p>
				DOM methods a page replaces (<code>getComputedStyle</code>, <code>querySelectorAll</code>,{" "}
				<code>getBoundingClientRect</code>) are not checked: rules read what they return.
			</p>

			<h3>Event listeners added from script can't be listed</h3>
			<p>
				A listener added with <code>addEventListener</code>, or set as a property (
				<code>el.onclick = fn</code>), leaves nothing in the markup, and no script can read it back.
				So the keyboard rules (
				<a href="/rules/click-handler-keyboard-operable/">
					<code>click-handler-keyboard-operable</code>
				</a>
				,{" "}
				<a href="/rules/mouse-only-event-handlers/">
					<code>mouse-only-event-handlers</code>
				</a>
				) judge inline handler attributes only. What that means:
			</p>
			<ul>
				<li>
					A focusable <code>role="button"</code> given its click listener from script is not
					reported. One that can't take focus is asked about by{" "}
					<a href="/rules/widget-keyboard-focusable/">
						<code>widget-keyboard-focusable</code>
					</a>{" "}
					all the same.
				</li>
				<li>
					A key listener added from script can't excuse an inline <code>onclick</code>.
				</li>
				<li>
					<code>password-paste-enabled</code> can't tell whether a paste listener added from script
					puts back the text an inline <code>onpaste</code> cancels.
				</li>
			</ul>
			<p>
				Install the opt-in listener hook (<code>listenerHookScript()</code>) before the page's
				scripts run. The rules then judge the listeners it records too. Where it saw no key listener
				at all, they fail a control that Enter and Space can't operate.
			</p>
			<p>
				A click listener a framework adds to its root element serves elements nothing names. Even
				with the hook, those are judged by their markup.
			</p>
			<p>
				<a href={`${core}/docs/INTEGRATION.md#seeing-listeners-added-from-script-the-listener-hook`}>
					<code>INTEGRATION.md</code>
				</a>
				, on GitHub, shows where to install the hook.
			</p>

			<h3>How a live region was filled can't be seen afterwards</h3>
			<p>
				A status message is announced when a live region changes while assistive technology can
				reach it (4.1.3). A scan sees the page at one moment.
			</p>
			<p>
				Without help,{" "}
				<a href="/rules/live-region-announcements/">
					<code>live-region-announcements</code>
				</a>{" "}
				judges only what is there. It finds a live region:
			</p>
			<ul>
				<li>
					hidden from assistive technology by <code>aria-hidden</code> or <code>inert</code>;
				</li>
				<li>
					behind an open modal <code>&lt;dialog&gt;</code>;
				</li>
				<li>
					left <code>aria-busy</code>.
				</li>
			</ul>
			<p>
				Install the opt-in live-region hook (<code>liveRegionHookScript()</code>), and the rule also
				asks about a region the page added with its text already in it, or showed and filled at
				once. <code>getAnnouncements()</code> lists what the page made available to announce.
			</p>
			<p>
				Neither says what a screen reader spoke: that depends on the screen reader. The hook doesn't
				see inside shadow roots. Details:{" "}
				<a href={`${core}/docs/INTEGRATION.md#seeing-what-live-regions-are-given-the-live-region-hook`}>
					<code>INTEGRATION.md</code>
				</a>
				, on GitHub.
			</p>

			<h2>Shadow DOM and custom elements</h2>
			<p>
				What a component hides from page scripts, the engine can't read either. Where that would
				decide a verdict, it asks.
			</p>

			<h3>Content in a closed shadow root can't be read</h3>
			<p>
				No script reaches inside <code>{"attachShadow({ mode: 'closed' })"}</code> or a declarative{" "}
				<code>shadowrootmode="closed"</code>. So the engine can't see what a browser names from
				there.
			</p>
			<p>
				<code>button-name-present</code> and <code>link-name-present</code>, and the menu item,
				option, tab, tree item, summary and tooltip name rules, ask about an element whose name could
				come from a custom element that renders but shows no readable content. They don't fail it.
			</p>
			<p>
				A closed root on a built-in element (a <code>&lt;span&gt;</code>) looks like an empty one,
				such as an icon drawn by CSS. A button over one is still failed.
			</p>
			<p>
				Nothing inside a closed root is checked: no rule finds its elements, its text or its form
				fields.
			</p>
			<p>
				What the page slots into one is checked, but the closed root's own structure around it is not
				seen. Radio buttons slotted into a <code>&lt;fieldset&gt;</code> with a{" "}
				<code>&lt;legend&gt;</code> inside a closed root are still asked about by{" "}
				<a href="/rules/form-group-name-present/">
					<code>form-group-name-present</code>
				</a>{" "}
				(<code>RADIO_GROUP_NO_NAME</code>). Chromium's accessibility tree names their group all the
				same.
			</p>
			<p>
				Check what such a component exposes by hand, for example with a screen reader. Or open the
				roots for the scan: see{" "}
				<a href="#opening-closed-shadow-roots">Opening closed shadow roots for a scan</a>.
			</p>

			<h3 id="opening-closed-shadow-roots">Opening closed shadow roots for a scan</h3>
			<p>
				Core offers no hook for closed roots, but a host that drives the browser can open them for a
				scan. Run a script before the page's own scripts that wraps{" "}
				<code>Element.prototype.attachShadow</code> to create every root open (
				<code>{"{ ...init, mode: 'open' }"}</code>).
			</p>
			<p>
				Playwright's <code>addInitScript</code> or CDP's{" "}
				<code>Page.addScriptToEvaluateOnNewDocument</code> can run one. The engine then reads those
				roots as open ones. Checked in Chromium: with the hook, the radio buttons above pass{" "}
				<code>form-group-name-present</code>.
			</p>
			<p>Two limits:</p>
			<ul>
				<li>
					A declarative <code>shadowrootmode="closed"</code> root is made by the HTML parser, not by{" "}
					<code>attachShadow</code>, so it stays closed.
				</li>
				<li>
					The hook changes the page. Its own scripts can then reach the roots too (
					<code>host.shadowRoot</code> is no longer <code>null</code>), so use it for a scan, not for
					the page people use.
				</li>
			</ul>

			<h3>
				A name or state a custom element sets through <code>ElementInternals</code> can't be read
			</h3>
			<p>
				<code>{"this.attachInternals().ariaLabel = 'Save'"}</code> names the element in every
				browser, but no script can read it back.
			</p>
			<p>
				Where a component keeps its internals on a property (<code>_internals</code>,{" "}
				<code>internals</code>, <code>internals_</code>, <code>__internals</code>), the engine reads
				them through it. It passes or fails the element by what they say.
			</p>
			<p>
				For any other defined custom element with no name (or no required state), the name rules and{" "}
				<a href="/rules/aria-required-attr/">
					<code>aria-required-attr</code>
				</a>{" "}
				ask (<code>name_internals</code>, <code>state_internals</code>) instead of failing.
			</p>
			<p>
				Check those in the browser's accessibility tree, or install the opt-in internals hook before
				the page's scripts run:
			</p>
			<ul>
				<li>
					<code>installInternalsHook()</code> in each binding (see{" "}
					<a href="/getting-started/">Getting Started</a>) and in test-matchers;
				</li>
				<li>
					core's <code>internalsHookScript()</code> for a page of your own.
				</li>
			</ul>
			<p>
				<a href={`${core}/docs/INTEGRATION.md#reading-private-elementinternals-the-internals-hook`}>
					<code>INTEGRATION.md</code>
				</a>
				, on GitHub, shows where to install it. The hook records every element's internals for the
				scan, so it also tells an element that never attached any.
			</p>
			<p>
				A role set only through internals (<code>internals.role</code>) is read where the internals
				are, through a property or the hook, as the element's default role. Kept in a private field
				without the hook, it is not seen. The element is not asked about then, since nearly every
				component could have one.
			</p>
			<p>Built-in elements, and custom elements that aren't defined, are judged as usual.</p>

			<h3>A custom element that overrides DOM members is read as it answers</h3>
			<p>
				The engine reads an element's properties and methods as the page's own scripts would. Only on
				a form or the document does it read past the named controls that stand in for them.
			</p>
			<p>
				So a custom element class that defines its own <code>tagName</code>,{" "}
				<code>parentNode</code>, <code>getAttribute</code>, <code>textContent</code> or another
				member, on the class or the instance, is read through that member.
			</p>
			<p>
				Where one returns something other than the DOM would, rules judge what it returns. Where one
				throws, a rule that reads it reports the error (<code>error</code> on its result, outcome{" "}
				<code>cantTell</code>) rather than a verdict. The other rules go on.
			</p>

			<h3>A name is not worked out from content nested more than 256 levels deep</h3>
			<p>
				The walk stops there. Chrome gives no name from content 100 levels down.
			</p>
			<p>
				An element whose only name is deeper is asked about (<code>name_contentTooDeep</code>) by{" "}
				<a href="/rules/button-name-present/">
					<code>button-name-present</code>
				</a>
				,{" "}
				<a href="/rules/link-name-present/">
					<code>link-name-present</code>
				</a>
				, the menu item, option, summary, tab, tooltip and tree item name rules, and{" "}
				<a href="/rules/empty-heading/">
					<code>empty-heading</code>
				</a>
				. Other rules that name from content read such content as empty.
			</p>

			<h2>Not attempted: judgment calls that aren't automatable safely</h2>
			<p>
				These have no comparably safe heuristic at this engine's bar: <code>fail</code> must stay
				reserved for deterministic violations, full stop. Building them anyway would either catch
				almost nothing (too narrow to be useful) or risk real false positives (too broad to trust).
			</p>
			<dl>
				<dt>"Is this heading/label text meaningful?"</dt>
				<dd>
					Real headings and labels are enormously varied and legitimately short ("FAQ", "Name",
					"Overview" are all fine). Nothing decides from markup whether a heading describes the
					section under it or a label describes the field beside it.
				</dd>
				<dd>
					What <em>is</em> decidable is that some strings cannot describe anything.{" "}
					<code>heading-quality</code> and <code>form-control-label-quality</code> flag leftover
					placeholders, numbered template slots, filenames and URLs against curated exact-match
					lists. That is the same precision-over-recall trade-off <code>link-name-quality</code>{" "}
					makes.
				</dd>
				<dd>
					Both are <code>manual</code> rules capped at <code>cantTell</code>. They raise a candidate
					for review; they never assert the text is wrong.
				</dd>

				<dt>"Does this error message describe the problem?"</dt>
				<dd>
					What triggers a validation error, and its content, are almost always driven by JavaScript
					or a validation library. They are invisible to a static scan in the first place, so this is
					not just a heuristic-design problem.
				</dd>

				<dt>Fine-grained time-based-media sub-checks</dt>
				<dd>
					WCAG 1.2.x has 13 ACT rules with no rule here. See the gaps section of{" "}
					<a href={`${core}/docs/ACT_RULE_MAPPING.md#gaps-no-corresponding-rule`}>
						<code>ACT_RULE_MAPPING.md</code>
					</a>
					, on GitHub.
				</dd>
				<dd>
					Audio and video content itself is fundamentally unverifiable from static markup. The two
					broadest, safest cases are covered (<code>media-alternative-transcript-evidence</code>,{" "}
					<code>video-caption</code>). The narrower ones are not, by design.
				</dd>

				<dt>Images-of-text content analysis (WCAG 1.4.5/1.4.9)</dt>
				<dd>
					Whether an image holds text is in its pixels, which would need OCR-equivalent image
					understanding.
				</dd>
				<dd>
					<a href="/rules/image-of-text/">
						<code>image-of-text</code>
					</a>{" "}
					asks only where markup shows a sign: an <code>&lt;input type="image"&gt;</code>, and an{" "}
					<code>&lt;img&gt;</code> showing an SVG data URL whose markup holds{" "}
					<code>&lt;text&gt;</code>.
				</dd>
				<dd>
					A photo of a sentence, a banner with text baked in, or a CSS background image of text gives
					no sign, and is not asked about. 1.4.9, which allows no exceptions, has no rule.
				</dd>

				<dt>Motion-actuation controls (WCAG 2.5.4)</dt>
				<dd>Niche, with low real-world incidence. Not prioritized, but not structurally impossible.</dd>

				<dt>
					<code>img-alt-decorative</code>'s two ACT edge cases
				</dt>
				<dd>
					ACT's own applicability exempts both: an <code>&lt;img&gt;</code> whose current network
					request state isn't "completely available" (still loading, or broken), and a{" "}
					<code>&lt;canvas&gt;</code> that is fully transparent (nothing actually drawn on it).
				</dd>
				<dd>
					Neither is decidable from a static DOM scan: no image decoding, no canvas pixel readback.
					So both are left in scope rather than exempted. A rare false positive a human reviewer
					dismisses at a glance is safer than silently under-reporting a real excluded or
					undecorative element.
				</dd>
			</dl>

			<h2>What this means in practice</h2>
			<p>
				Most of the above is not unique to surea11y. Any tool that judges one state of the DOM shares
				the limits in <a href="#outside-what-one-scan-can-see">Outside what one scan can see</a>.
				Most automated tools leave the judgment calls to a person too. Tools differ in how they run,
				what they check, and how they report what they can't decide.
			</p>
			<p>
				The reason to state it explicitly here:{" "}
				<strong>
					a <code>pass</code> from this engine (or any automated tool) is never a substitute for the
					manual review WCAG itself requires for the criteria above.
				</strong>
			</p>
			<p>
				See <a href="/conformance/wcag-mapping/">WCAG conformance mapping</a> for exactly what a
				rule's <code>pass</code> does and doesn't claim. It also explains why a WCAG criterion whose
				rules all pass is still <code>cantTell</code>.
			</p>
		</>
	);
}
