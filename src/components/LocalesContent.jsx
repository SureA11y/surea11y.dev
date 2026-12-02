import React from "react";
import { CodeBlock } from "./design-system/core/CodeBlock.jsx";
import { DataTable } from "./design-system/data/DataTable.jsx";
import localeData from "../data/locales.generated.json";

const core = "https://github.com/SureA11y/core/blob/main";

const localeCoverageRows = localeData.locales.map((l) => ({
	id: l.id,
	locale: <code>{l.id}</code>,
	name: l.name,
	file: <code>{l.file}</code>,
	keys: String(l.keys),
	untranslated: l.canonical ? "— (the canonical/fallback set)" : String(l.stillEnglish),
}));

// Sample output for getLocaleCoverage(), built from the same generated data
// as the table above so the numbers can't drift apart.
const coverageSampleLines = [
	"const { getLocaleCoverage } = require('@surea11y/core');",
	"",
	"getLocaleCoverage();",
	"// {",
	"//   sourceLocale: 'en',",
	`//   totalKeys: ${localeData.totalKeys},`,
	"//   locales: [",
	...localeData.locales
		.filter((l) => !l.canonical)
		.slice(0, 2)
		.map(
			(l) =>
				`//     { locale: '${l.id}', total: ${l.keys}, translated: ${l.keys - l.stillEnglish}, missing: ${l.missing}, orphaned: [], percent: ${Math.round(((l.keys - l.stillEnglish) / l.keys) * 1000) / 10} },`,
		),
	"//     ...",
	"//   ]",
	"// }",
];

const reviewDictionaryRows = [
	{
		id: "node",
		who: <><code>runDomRulesInPage</code>, <code>addHowToCheck</code>, <code>howToCheckFor</code>, <code>renderHtmlReport</code></>,
		how: <>From the installed package, looked up by the locale in lower case (<code>fr-ca</code>, then <code>fr</code>), English last.</>,
	},
	{
		id: "browser",
		who: "Code that runs in a browser (a Cypress spec)",
		how: <><code>{"applyHowToCheck(result, { en, fr })"}</code> from <code>@surea11y/core/how-to-check</code>, with the dictionaries it imports as <code>@surea11y/core/review/&lt;locale&gt;</code>.</>,
	},
	{
		id: "bundle",
		who: <><code>a11ycore.openReport(result)</code> in the browser bundle</>,
		how: <>Fetched from beside the bundle, or given as <code>{"{ reviewDictionaries }"}</code>.</>,
	},
];

const localeReasonRows = [
	{ id: "ok", reason: <code>ok</code>, meaning: "You got exactly what you asked for, and that dictionary carries every key." },
	{
		id: "primary-subtag",
		reason: <code>primary-subtag</code>,
		meaning: (
			<>
				Your code carried a subtag with no dictionary of its own, so its base language was used
				— you asked for <code>de-DE</code> and got <code>de</code>. Normal and expected; nothing
				to fix. A difference in case alone is not this: <code>DE</code> reports <code>ok</code>.
			</>
		),
	},
	{
		id: "dictionary-not-loaded",
		reason: <code>dictionary-not-loaded</code>,
		meaning: "The project ships that language, but this copy of the engine doesn't carry it and none was supplied. In practice: the standalone browser bundle without its locale side file.",
	},
	{
		id: "unknown-locale",
		reason: <code>unknown-locale</code>,
		meaning: (
			<>
				The project has no such translation at all, so English was used. <code>ko</code> and{" "}
				<code>pt-BR</code> both land here today.
			</>
		),
	},
	{
		id: "partial-dictionary",
		reason: <code>partial-dictionary</code>,
			meaning: "The dictionary was used but is missing some keys (that its base language doesn't give either), so those individual strings fell back to English.",
	},
];

const dictionaryLocationRows = [
	{ id: "require", how: <code>require('@surea11y/core')</code>, what: "Every locale, built in. Nothing to configure." },
	{ id: "binding", how: "A binding (Playwright, Cypress, …)", what: "Every locale, built in. Nothing to configure." },
	{
		id: "browser",
		how: <code>surea11y.browser.js</code>,
		what: (
			<>
				English. Load <code>surea11y.i18n.&lt;locale&gt;.js</code> after it for anything else.
			</>
		),
	},
];

export function LocalesContent() {
	return (
		<>
			<p>
				Every rule's title and description, and every occurrence's summary and hint, comes from a
				key-based dictionary lookup. Nothing is hard-coded per language.
			</p>

			<h2>Current locale coverage</h2>
			<DataTable
				label="Locale coverage"
				rowKey="id"
				columns={[
					{ key: "locale", label: "Locale", width: "18%" },
					{ key: "file", label: "File", width: "24%" },
					{ key: "keys", label: "Keys", width: "12%" },
					{ key: "untranslated", label: "Untranslated", wrap: true },
				]}
				rows={localeCoverageRows.map((r) => ({
					...r,
					locale: (
						<>
							{r.locale} ({r.name})
						</>
					),
				}))}
			/>
			<p>
				"Untranslated" counts values that match the English text character for character. Words
				that are rightly the same in a language don't count:
			</p>
			<ul>
				<li>French <em>Orientation</em>, <em>Interruptions</em> and <em>Occurrences</em>;</li>
				<li>German <em>Frame</em>, <em>Frames</em>, <em>Element</em> and <em>Scan</em>;</li>
				<li>Spanish <em>Selector</em>.</li>
			</ul>
			<p>
				Each of those is listed with the English text it was checked against, and counted as
				translated. If the English changes, the entry no longer applies. The string then counts as
				untranslated until someone checks it again.
			</p>
			<p>The count can't see two things:</p>
			<ul>
				<li>
					an English word left inside an otherwise translated sentence. That is found by reading
					the text, and none remain in the locales above;
				</li>
				<li>
					whether a translation is accurate, or uses a language's usual accessibility terms. That
					takes a reader of the language.
				</li>
			</ul>

			<h3 id="reading-coverage-from-the-package">Reading coverage from the package</h3>
			<p>
				The same numbers are available at run time, from the dictionaries the installed package
				ships. A tool or a docs site can show them without a checkout of the repository:
			</p>
			<CodeBlock lang="js" lines={coverageSampleLines} />
			<p>For each locale:</p>
			<dl>
				<dt><code>total</code></dt>
				<dd>The number of English keys it is measured against.</dd>
				<dt><code>translated</code></dt>
				<dd>How many of its values differ from English or are listed as rightly the same.</dd>
				<dt><code>missing</code></dt>
				<dd>How many keys it lacks. They show in English.</dd>
				<dt><code>orphaned</code></dt>
				<dd>The keys it has that English does not.</dd>
			</dl>
			<p>
				<code>total - translated</code> is the "Untranslated" column above, missing keys included.
				Keys a profile leaves out of a locale by choice are not counted.
			</p>
			<p>
				The repository's own coverage report and this function share one implementation, so they
				always agree. The report counts core's dictionaries and each profile's separately. This
				function counts the merged dictionary a scan uses.
			</p>
			<p>
				<code>getLocaleCoverage()</code> is a supported export. See{" "}
				<a href={`${core}/docs/API_STABILITY.md#extension-points`}>
					<code>API_STABILITY.md</code>, extension points
				</a>{" "}
				(on GitHub).
			</p>
			<p>
				Locale files are plain JSON: a flat map of key to translated string, in the same key
				order as <code>en.json</code>. Nothing else lives in them, so contributing a language
				means editing text and never touching code.
			</p>
			<p>
				Every locale carries every key <code>en.json</code> has. <code>npm run i18n:sync</code>{" "}
				keeps it that way. Run it after any change to <code>en.json</code>, and it rewrites every
				non-English locale file to match:
			</p>
			<ul>
				<li>it adds keys that are new;</li>
				<li>it drops keys <code>en.json</code> no longer has;</li>
				<li>it leaves existing translations alone.</li>
			</ul>
			<p>
				A key it adds is seeded with the English text, which counts as untranslated until someone
				replaces it.
			</p>

			<h2>Selecting a locale</h2>
			<CodeBlock lang="js" lines={["runDomRulesInPage(url, null, { locale: 'fr' }, null);"]} />
			<p>
				The default is <code>'en'</code> if omitted. Any string is accepted:{" "}
				<strong>an unrecognized locale is never an error</strong>.
			</p>

			<h2>How a locale is chosen</h2>
			<p>
				Two things happen, in this order. Getting them mixed up is the usual source of confusion,
				so they are described separately.
			</p>
			<h3>Step 1 — pick a dictionary (once per scan)</h3>
			<ol>
				<li>
					Use the dictionary matching your code. <code>de</code> finds <code>de.json</code>.
					Case doesn't matter: <code>pt-br</code>, <code>pt-BR</code> and <code>PT-BR</code> all
					find <code>pt-BR.json</code>.
				</li>
				<li>
					Otherwise, drop everything after the first <code>-</code> and try that.{" "}
					<code>de-DE</code> finds <code>de.json</code>; so does <code>de-AT</code>.
				</li>
				<li>Otherwise, use English.</li>
			</ol>
			<p>
				So you only need a <code>de-DE.json</code> if German in Austria and Germany should
				actually read differently. Ship <code>de.json</code> and every German variant is covered.
			</p>
			<h3>Step 2 — resolve each string (per string)</h3>
			<p>Every string is then looked up on its own, starting from the dictionary for your code:</p>
			<ol>
				<li>
					Take the key's value from the dictionary for your code: your own{" "}
					<code>engineOptions.messages</code> for it first, then the engine's.
				</li>
				<li>
					If your code carries a subtag and that key is missing, take it from the base language,
					again yours first, then the engine's. With <code>locale: 'de-AT'</code> and{" "}
					<code>{"messages: { 'de-AT': { … one key … } }"}</code>, that key is yours and every other
					string is the built-in German.
				</li>
				<li>
					If that key is still missing, take the English one: your own{" "}
					<code>engineOptions.messages.en</code> first, then the engine's. So a key you give only in
					English shows in English under every locale. An English override also applies when the
					locale fell back to English.
				</li>
				<li>
					If English is missing it too, use the literal text the rule itself carries. That
					shouldn't happen for a built-in key, but can for a hand-rolled one.
				</li>
			</ol>
			<p>
				<strong>The result is never a blank, an <code>undefined</code>, or a thrown error.</strong>{" "}
				A half-finished translation renders in your language where it exists, then in its base
				language, and in English everywhere else.
			</p>

			<h2>Knowing which locale you actually got</h2>
			<p>
				Graceful fallback has one drawback:{" "}
				<strong>ask for a language the build doesn't carry and you get fluent English back, with
				nothing in the strings to say so</strong>. So every result reports the resolution once, at
				the top:
			</p>
			<CodeBlock
				lang="json"
				lines={[
					'"engine": {',
					'  "tag": "a11ycore",',
					'  "schemaVersion": "1.0.0",',
					'  "locale": { "requested": "ko", "resolved": "en", "reason": "unknown-locale" }',
					"}",
				]}
			/>
			<dl>
				<dt><code>requested</code></dt>
				<dd>
					What you asked for, after trimming. It is <code>en</code> if you passed nothing or a
					non-string.
				</dd>
				<dt><code>resolved</code></dt>
				<dd>The dictionary that was used.</dd>
				<dt><code>reason</code></dt>
				<dd>One of the values below.</dd>
			</dl>
			<DataTable
				label="locale.reason values"
				rowKey="id"
				columns={[
					{ key: "reason", label: "reason", width: "26%" },
					{ key: "meaning", label: "Meaning", wrap: true },
				]}
				rows={localeReasonRows}
			/>
			<p>
				Treat the list as open: a later release can add a value. Match on the ones you care about
				and let the rest fall through a default.
			</p>
			<p>
				If you need a particular language, <code>requested !== resolved</code> is the condition to
				check in CI. It is also true for the harmless <code>primary-subtag</code> case. If a
				base-language match is good enough for you, gate on{" "}
				<code>reason === 'unknown-locale' || reason === 'dictionary-not-loaded'</code> instead.
			</p>
			<p>
				See <a href="/results-reports/output-schema/">Output schema</a> for the field's place in
				the result, and <a href={`${core}/docs/API_STABILITY.md`}><code>API_STABILITY.md</code></a>{" "}
				(on GitHub) for what is guaranteed about it.
			</p>

			<h2>Where the dictionaries live</h2>
			<p>Which languages are available depends on how you load the engine.</p>
			<DataTable
				label="Where the dictionaries come from"
				rowKey="id"
				columns={[
					{ key: "how", label: "How you load it", width: "36%" },
					{ key: "what", label: "What you get", wrap: true },
				]}
				rows={dictionaryLocationRows}
			/>
			<p>
				The bundle is split because it travels over the network to every page that uses it, and
				no page needs every language. Keeping English inline and the rest optional keeps the other
				languages off the download. It also stops the bundle growing as languages are added.
			</p>
			<p>
				Each side file, <code>surea11y.i18n.&lt;locale&gt;.js</code>, is about as large as the
				English text it replaces (310 to 390 KB today). A page loads only the ones it uses. Nothing
				else changes: the Node package and the bindings are unaffected.
			</p>
			<CodeBlock
				lang="html"
				lines={[
					'<script src="surea11y.browser.js"></script>',
					'<script src="surea11y.i18n.ja.js"></script>',
					"<script>",
					"  const result = a11ycore.runa11yCoreInPage(location.href, null, { locale: 'ja' }, null);",
					"</script>",
				]}
			/>
			<p>
				Ask for a language whose file you didn't load and you get English, with{" "}
				<code>engine.locale.reason</code> set to <code>dictionary-not-loaded</code>. That differs
				from <code>unknown-locale</code>, which means the project has no such translation at all.
			</p>
			<p>
				In Node, the same side file is a module, and needs no bundle.{" "}
				<code>require('@surea11y/core/i18n/de')</code> returns <code>{"{ locale, messages }"}</code>:{" "}
				<code>locale</code> is <code>'de'</code>, and <code>messages</code> the flat key-to-text map.
			</p>
			<p>
				A pack's messages are in its own dictionaries, which the pack lists per locale. A locale
				the pack has no dictionary for shows its messages in English. See{" "}
				<a href="/configuration/packs/">Packs</a>.
			</p>

			<h3 id="review-dictionaries">The review dictionaries</h3>
			<p>
				The steps that tell a person how to answer an undecided finding (<code>howToCheck</code>)
				live in dictionaries of their own, in the same five locales. See{" "}
				<a href="/results-reports/output-schema/#how-to-check">How to check</a> in the output
				schema.
			</p>
			<p>
				They are kept out of the engine's dictionaries so the steps never enter the bundle or a
				page. They are added after the scan, in Node, or by code that imports them. They need core
				1.14.0 or later.
			</p>
			<DataTable
				label="Who reads the review dictionaries"
				rowKey="id"
				columns={[
					{ key: "who", label: "Who reads them", width: "40%", wrap: true },
					{ key: "how", label: "How", wrap: true },
				]}
				rows={reviewDictionaryRows}
			/>
			<p>
				A step a locale lacks shows in English, as a message does. A pack rule's own steps are
				English unless its pack's dictionaries translate them (core 1.15.0 and later). See{" "}
				<a href="/configuration/packs/#review-steps">How a person checks a <code>cantTell</code></a>{" "}
				on the Packs page.
			</p>
			<p>
				<code>getLocaleCoverage()</code> doesn't count these dictionaries. The steps carry no keys,
				so to show them in another locale, add them again:
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"const { addHowToCheck } = require('@surea11y/core');",
					"",
					"const inFrench = addHowToCheck(result, { locale: 'fr' });",
				]}
			/>

			<h3 id="procedure-dictionaries">The procedure dictionaries</h3>
			<p>
				The review steps are written from core's test procedures: how a person assesses each
				criterion by hand. The review dictionaries are made from them, in core 1.15.0 and later.
				See <a href="/conformance/procedures/">Test procedures</a>.
			</p>
			<p>
				The procedure dictionaries, <code>{"@surea11y/core/procedures/<locale>"}</code>, hold:
			</p>
			<ul>
				<li>the general procedures;</li>
				<li>the tools' names;</li>
				<li>the words of a page made from them;</li>
				<li>
					the names of WCAG's principles, guidelines and criteria, and of each facet, in each
					language's published translation of WCAG.
				</li>
			</ul>
			<p>
				All five locales have every text, so a page of procedures is in one language throughout.{" "}
				<code>procedureLanguages()</code> says so for each locale, and for a pack's standard, which
				may be read in fewer.
			</p>

			<h3>Supplying a dictionary yourself</h3>
			<p>
				<code>engineOptions.messages</code> accepts <code>{"{ [locale]: { key: value } }"}</code>.
				It takes precedence over anything built in or loaded from a side file. Use it to override a
				handful of strings, or for a language you maintain privately:
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"runDomRulesInPage(url, null, {",
					"  locale: 'de',",
					"  messages: { de: { img_altPresent_title: 'Eigener Text' } }",
					"}, null);",
				]}
			/>
			<p>Keys you don't supply fall back normally, so a partial override is fine.</p>
			<p>
				That holds for a regional code too. With <code>locale: 'de-AT'</code>,{" "}
				<code>{"messages: { 'de-AT': { … } }"}</code> overrides those strings. The rest come from
				German (your <code>messages.de</code> first, then the built-in or side-file German), then
				English. <code>engine.locale</code> reports <code>ok</code> when German covers every key.
			</p>
			<p>
				The locale key's case doesn't matter here either. <code>{"messages: { DE: … }"}</code>{" "}
				overrides the German a scan with <code>locale: 'de'</code> shows, and the built-in German
				stays under it.
			</p>

			<h2 id="language-specific-matching">Language-specific matching</h2>
			<p>Five rules judge text by known phrases, so they carry word lists as well as messages:</p>
			<ul>
				<li><code>link-name-quality</code> ("click here", 「こちら」);</li>
				<li><code>heading-quality</code> ("Untitled", 「見出し」);</li>
				<li><code>form-control-label-quality</code> ("Label", 「入力欄」);</li>
				<li><code>page-title-patterns</code> ("Home", 「トップページ」);</li>
				<li><code>media-alternative-transcript-evidence</code> ("transcript", 「文字起こし」).</li>
			</ul>
			<p>
				Each list covers <code>en</code>, <code>de</code>, <code>es</code>, <code>fr</code> and{" "}
				<code>ja</code>. The <code>skip-link</code> rule recognises skip-link wording in the same
				five languages.
			</p>
			<p>
				English is always checked. The list for the element's own language is added on top. That
				language comes from the nearest <code>lang</code> attribute (the{" "}
				<code>&lt;html&gt;</code> element's for a page title).
			</p>
			<p>
				Checking every list everywhere would flag words that are generic in one language and a
				real name in another, such as "Suite" or "Plus" on an English page. Every list is checked
				only in these cases:
			</p>
			<ul>
				<li>
					<code>link-name-quality</code>, where no <code>lang</code> is declared anywhere up the
					link's tree, since the link may be in any of the languages;
				</li>
				<li>
					transcript words, always: they are distinctive in every language, and a page can link a
					transcript in another language;
				</li>
				<li>
					the default titles an editor, a starter template or a CMS gives a page nobody named
					("Untitled", "Sin título", "Ohne Titel", "Sans titre", 「無題」, "Document", "Just another
					WordPress site"). <code>page-title-patterns</code> reads them as generic whatever the
					page's language.
				</li>
			</ul>
			<p>
				Text is NFKC-normalized first, so full-width forms such as 「見出し２」 match.
			</p>
			<p>
				<code>page-title-patterns</code> also counts each Chinese, Japanese or Korean character as
				two when deciding whether a title is too short, since 「お問い合わせ」 is a complete title in
				six characters.
			</p>

			<h2>Where keys are used</h2>
			<p>Several key namespaces, all resolved the same way:</p>
			<dl>
				<dt>Rule-level</dt>
				<dd>
					<code>meta.i18n.titleKey</code> / <code>meta.i18n.descriptionKey</code> resolve a rule's{" "}
					<code>title</code>/<code>description</code> on every <code>checksResults[]</code> entry.
				</dd>
				<dt>HTML report</dt>
				<dd>
					The <code>report_*</code> keys label the page <code>@surea11y/core/report</code> renders:
					headings, table columns, outcome and severity names, the headline, the pager. The report
					reads them in the locale the scan resolved to, so a dictionary translates the report too.
				</dd>
				<dt>Composite-level</dt>
				<dd>
					Each <code>rulesResults[]</code> rollup's <code>title</code>/<code>description</code>,
					using each language's published name for the Success Criterion.
				</dd>
				<dt>Occurrence-level</dt>
				<dd>
					<code>i18n.summaryKey</code> / <code>i18n.hintKey</code>, with <code>i18n.params</code>{" "}
					for <code>{"{{placeholder}}"}</code> interpolation, resolve an occurrence's{" "}
					<code>summary</code>/<code>hint</code>. A lean's <code>i18n.whyKey</code> /{" "}
					<code>i18n.cautionKey</code> resolve its <code>why</code> and <code>caution</code> the
					same way. See <a href="/results-reports/output-schema/">Output schema</a>, and{" "}
					<a href="#decimals-in-messages">Decimals in messages</a> below.
				</dd>
				<dt>Review</dt>
				<dd>
					<code>{"<prefix>_review_<CODE>_step<n>"}</code>, <code>_pass</code> and{" "}
					<code>_fail</code>, in <a href="#review-dictionaries">The review dictionaries</a>: an
					undecided occurrence's <code>howToCheck</code>.
				</dd>
				<dt>Procedures</dt>
				<dd>
					<code>{"wcag_<criterion>_<facet>_step<n>"}</code>, <code>_pass</code> and{" "}
					<code>_fail</code>, <code>{"tool_<id>"}</code> and <code>render_*</code>, in{" "}
					<a href="#procedure-dictionaries">The procedure dictionaries</a>.
				</dd>
			</dl>
			<p>
				The rule, composite and occurrence keys are included in the result alongside the
				already-resolved text. So you can re-render a saved result in a different locale without
				re-scanning.
			</p>

			<h3 id="decimals-in-messages">Decimals in messages</h3>
			<p>
				Some params are named for a measurement: the name ends in <code>ratio</code>,{" "}
				<code>threshold</code> or <code>Px</code>, such as <code>ratio</code>,{" "}
				<code>bestRatio</code>, <code>fontSizePx</code>. When the value is a decimal, the message
				writes it with the decimal separator of its language, not of its region:
			</p>
			<ul>
				<li>"2,85:1" in French, German and Spanish;</li>
				<li>"2.85:1" in English and Japanese.</li>
			</ul>
			<p>
				So <code>en-ZA</code> writes "2.85:1", and <code>fr-CA</code> and <code>de-AT</code>{" "}
				"2,85:1". A decimal written in a dictionary string ("4,5:1") follows the same rule.
			</p>
			<p>
				<code>data.details</code> and <code>metrics</code> keep numbers. <code>i18n.params</code>{" "}
				keeps each value unformatted, with a point (<code>ratio: "2.85"</code>, a string). This
				needs core 1.18.0 or later.
			</p>

			<h2 id="help-with-translations">Help with translations</h2>
			<p>
				Every language not yet in the table above is welcome, for the engine's messages and for
				this site alike, and so is help short of translating a whole language. Translating needs
				no code: the engine's messages are files of strings, and each page of this site has one
				file per language.
			</p>
			<dl>
				<dt>Report a wrong or unclear text</dt>
				<dd>
					In a language you read. For an engine message, open a{" "}
					<a href="https://github.com/SureA11y/core/issues/new?template=translation.md">translation issue on the engine</a>.
					For a page of this site, open{" "}
					<a href="https://github.com/SureA11y/surea11y.dev/issues/new?template=translation.md">one on the site</a>.
				</dd>
				<dt>Review a language</dt>
				<dd>
					If you speak it natively and work in accessibility, join the{" "}
					<a href={`${core}/docs/I18N.md#translation-reviewers`}>translation reviewers</a>. They
					are asked when a translation of the engine or of this site needs them.
				</dd>
				<dt>Ask for a language</dt>
				<dd>
					Ask for one you need, even if you can't translate it yourself, with a{" "}
					<a href="https://github.com/SureA11y/core/issues/new?template=translation.md">translation issue on the engine</a>.
				</dd>
				<dt>Translate</dt>
				<dd>
					<a href={`${core}/docs/I18N.md#adding-your-language`}>Adding your language</a> has the
					steps for the engine's messages, and{" "}
					<a href="https://github.com/SureA11y/surea11y.dev#adding-a-language">the site's README</a>{" "}
					for this site's pages.
				</dd>
			</dl>
			<p>
				A new language, in the engine or on this site, is merged once someone who speaks it
				natively and works in accessibility has reviewed it. The review checks more than grammar:
				that each text says what the English says, in the words people who test or fix pages in
				that language use.
			</p>
			<p>
				A draft from machine translation is a fine place to start, as long as a person then reads
				every string against the English. A fix to a few strings needs no such review.
			</p>
			<p>
				A reviewer is as welcome as a translator. See{" "}
				<a href={`${core}/docs/I18N.md#review-by-a-native-speaker`}>Review by a native speaker</a>{" "}
				(on GitHub).
			</p>
		</>
	);
}
