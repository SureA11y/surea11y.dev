import React from "react";
import { CodeBlock } from "./design-system/core/CodeBlock.jsx";
import { DataTable } from "./design-system/data/DataTable.jsx";

const core = "https://github.com/SureA11y/core/blob/main";
const pack = "https://github.com/SureA11y/pack-en301549#readme";
const ariaPack = "https://github.com/SureA11y/pack-wai-aria";
const aria = "https://www.w3.org/TR/wai-aria-1.2/";

const ariaRequirementRows = [
	{ id: "name-required", req: <code>name-required</code>, title: <a href={`${aria}#namecalculation`}>アクセシブルな名前を必要とするロールが名前を持つ</a> },
	{ id: "roles", req: <code>roles</code>, title: <a href={`${aria}#roles`}>ロールが具象で、現行のものである</a> },
	{ id: "required-states", req: <code>required-states</code>, title: <a href={`${aria}#requiredState`}>必須の状態とプロパティがある</a> },
	{ id: "supported-attributes", req: <code>supported-attributes</code>, title: <a href={`${aria}#supportedState`}>状態とプロパティがロールでサポートされている</a> },
	{ id: "prohibited-attributes", req: <code>prohibited-attributes</code>, title: <a href={`${aria}#prohibitedattributes`}>禁止された状態とプロパティがない</a> },
	{ id: "attribute-values", req: <code>attribute-values</code>, title: <a href={`${aria}#propcharacteristic_value`}>状態とプロパティが妥当な値を持つ</a> },
	{ id: "owned-elements", req: <code>owned-elements</code>, title: <a href={`${aria}#mustContain`}>コンテナーが、そのロールが必要とする要素を、それぞれ1つの所有者のもとで所有する</a> },
	{ id: "context-roles", req: <code>context-roles</code>, title: <a href={`${aria}#scope`}>要素が、そのロールが必要とするコンテキストの中にある</a> },
];

const procedureFormRows = [
	{ id: "restates", form: <code>{"{ wcag: '1.1.1' }"}</code>, means: "WCAGの達成基準を再掲し、その達成基準のファセット、ルール、テスト手順を、コアが持つすべての言語でそのまま使います。" },
	{ id: "replace", form: <code>{"{ wcag: '1.4.3', replace: { <facet>: { … } } }"}</code>, means: "達成基準を再掲しますが、その一部を独自の方法でテストします。名前を挙げたファセットは、コアの手順の代わりにその規格の手順を示します。" },
	{ id: "own", form: <code>{"{ facets: [ … ] }"}</code>, means: "規格独自の要件です。人が確認するテストの目的を、それぞれの手順とともに持ちます。" },
	{ id: "note", form: <code>{"{ note: '…' }"}</code>, means: "評価するものがありません。たとえば、ある版で空になった条項です。注記とともに列挙されるので、それを探す人は理由を知ることができます。" },
];

// The example pack each binding ships as examples/acme-policy-pack.js.
const examplePack = [
	"'use strict';",
	"",
	"// A small pack: one house rule, a checklist profile and two checklist items.",
	"// A real pack is a package of its own; `npx surea11y-pack new <folder>` writes one.",
	"",
	"const { definePack, wcagTags } = require('@surea11y/core/pack');",
	"",
	"module.exports = definePack({",
	"  name: '@acme/a11y-policy',",
	"  title: 'Acme web policy',",
	"  version: '1.0.0',",
	"  namespace: 'acme',",
	"  core: '^1.11.1',",
	"  rules: [",
	"    {",
	"      id: 'acme-no-autoplay',",
	"      meta: {",
	"        title: 'Videos do not play sound on their own',",
	"        description: 'A video that starts with sound talks over a screen reader.',",
	"        tags: ['acme'],",
	"        defaultSeverity: 'serious'",
	"      },",
	"      runInPage(ctx) {",
	"        // defaultMuted reflects the muted attribute where muted isn't set from it yet (jsdom).",
	"        const loud = [...ctx.document.querySelectorAll('video[autoplay]')].filter((v) => !(v.muted || v.defaultMuted));",
	"        return loud.length",
	"          ? {",
	"              outcome: 'fail',",
	"              occurrences: loud.map((v) =>",
	"                ctx.helpers.reportOccurrence(v, { summary: 'This video plays with sound as the page opens.', hint: 'Remove autoplay, or add muted.' })",
	"              )",
	"            }",
	"          : { outcome: 'pass', occurrences: [] };",
	"      }",
	"    }",
	"  ],",
	"  profiles: {",
	"    'acme-web-2026': { tags: wcagTags('2.2', ['A', 'AA']), rules: ['region', 'acme-no-autoplay'] }",
	"  },",
	"  rollups: [",
	"    { id: 'acme-images', title: 'Images have a text alternative', checksIds: ['img-alt-present'] },",
	"    { id: 'acme-media', title: 'Media stays quiet until asked', checksIds: ['acme-no-autoplay'] }",
	"  ]",
	"});",
];

const kindRows = [
	{
		id: "checklist",
		have: "組織のアクセシビリティ方針：「WCAG 2.2 AAに、これらのルールを加え、あのルールを除き、これらの項目をレポートに載せる」",
		kind: <strong>チェックリスト</strong>,
		holds: "コアのルールと独自のルールを選ぶプロファイルと、チェックリストの項目となる集約。",
	},
	{
		id: "standard",
		have: "独自の要件を持つ規格（RGAAのような国の規格や、業界の規格）：番号の付いた要件があり、それぞれをいくつかのルールが検査する",
		kind: <strong>規格</strong>,
		holds: "要件の表、各要件を検査するルール、要件ごとの結果、プロファイル。",
	},
	{
		id: "rules",
		have: "プロファイルなしで、すべてのスキャンに追加したいいくつかのルール",
		kind: "ルールのみ",
		holds: "ルールと、コアのルールのバリアントや上書き。チェックリストから始めて、そのプロファイルと集約を削除してください。",
	},
];

const fileRows = [
	{ id: "index", file: <code>index.js</code>, what: <><code>@surea11y/core/pack</code>の<code>definePack()</code>で書いたパックです。</> },
	{ id: "auto", file: <code>rules/automatic/&lt;ns&gt;-link-text-specific.js</code>, what: "コアのヘルパーを使って判定するルールです。" },
	{ id: "variant", file: <code>rules/automatic/&lt;ns&gt;-contrast-enhanced.js</code>, what: <>7:1で判定する、コアの<code>contrast-minimum</code>のバリアントです。</> },
	{ id: "manual", file: <code>rules/manual/&lt;ns&gt;-new-window-review.js</code>, what: <>人によるレビューが必要な手動ルールです。理由コードと、人がそれに答えるための手順を持ちます（<code>meta.reasonCodes</code>、<code>meta.review</code>）。</> },
	{ id: "i18n", file: <code>i18n/en.json</code>, what: "メッセージです。" },
	{ id: "tests", file: <><code>tests/rules/*.test.js</code>、<code>tests/profiles.test.js</code></>, what: "ルールごとのテストと、各プロファイルが実行するもののテストです。" },
	{ id: "examples", file: <code>docs/RULE_EXAMPLES.md</code>, what: "各ルールの判定結果の例です。" },
	{ id: "eslint", file: <code>eslint.config.js</code>, what: "ルールに対するコアのlintルールです。" },
	{ id: "standard", file: <><code>requirements.js</code>、<code>rule-map.js</code></>, what: "規格の場合のみ：要件と、それぞれを検査するルールです。" },
	{ id: "procedures", file: <><code>procedures.js</code>、<code>tests/procedures.test.js</code></>, what: "規格の場合のみ：人が各要件を手作業でどう評価するかと、すべての要件がその各ファセットについて手順を持つことを確かめるテストです。" },
	{ id: "package", file: <code>package.json</code>, what: <><code>private</code>で、<code>@surea11y/core</code>を、それを書き出したバージョン（<code>^1.20.0</code>）でpeer依存関係に、eslint、jsdom、Playwrightを開発用の依存関係に持ちます。</> },
	{ id: "derived", file: <><code>standard-data.js</code>、<code>tests/standard.test.js</code></>, what: <>派生パックだけのファイルで、<code>index.js</code>、<code>README.md</code>、<code>package.json</code>、<code>eslint.config.js</code>、<code>.gitignore</code>のほかにはこれだけです。基のデータから派生した規格（変更するまでは基そのもの）と、そのテストです（<a href="#a-pack-built-on-another-pack">別のパックを基にしたパック</a>）。</> },
	{ id: "readme", file: <><code>README.md</code>、<code>.gitignore</code></>, what: "これらのファイルについてのパック自身のガイドと、gitが対象外にするものです。" },
];

const profileFieldRows = [
	{ id: "tags", field: <code>tags</code>, what: <>これらのタグのいずれかを持つルールです。<code>@surea11y/core/pack</code>の<code>wcagTags(version, levels)</code>はコアのWCAGのタグを返します（<code>wcagTags('2.1')</code>は2.0と2.1の、AとAAです）。</> },
	{ id: "rules", field: <code>rules</code>, what: <>コアまたはパックのルールをIDで指定します。WCAGのタグでは選択されないベストプラクティスのルールや、<code>tags: []</code>と組み合わせて、パック自身のルールのほかにプロファイルが実行するコアのルールを指定します。</> },
	{ id: "exclude", field: <code>exclude</code>, what: <><code>{"{ rules: [...] }"}</code>はルールをスキャンから除外します。<code>{"{ criteria: ['2.5.8'] }"}</code>はそれらの達成基準を免除します。その集約は除かれ、すべての達成基準が免除されたルールも除かれます。プロファイルが残す達成基準も検査するルールは引き続き実行されます。これはスキャンがチェックする範囲を狭めるもので、WCAGの要件は変わりません。</> },
	{ id: "severity", field: <code>severity</code>, what: <><code>{"{ ruleId: level }"}</code>：そのプロファイルでの別の重大度です。結果にはそれが表示され、ルール自身の重大度は<code>ruleSeverity</code>として保持されます。ベースラインと検出結果のIDは変わりません。</> },
	{ id: "wcagVersion", field: <code>wcagVersion</code>, what: <><code>'2.0'</code>、<code>'2.1'</code>、<code>'2.2'</code>のいずれかで、プロファイルのスキャンを判定するWCAGのバージョン（<code>engine.wcagVersion</code>）です。指定しない場合は<code>tags</code>のWCAGのタグがバージョンを示し、WCAGのタグがないプロファイルは2.2で判定されます。スキャン自身の<code>engineOptions.wcagVersion</code>が引き続き優先されます。コア1.12.0以降です。</> },
	{ id: "keepsParsing", field: <code>keepsParsing</code>, what: <>EN 301 549 V3.2.1のように、規格が4.1.1「構文解析」を文言どおりに求める場合は<code>true</code>です。そのとき、2.0や2.1を対象にしても、その不合格は不合格のままです。これがないプロファイルでは、WCAG 2.0と2.1に対する2023年の正誤表がHTMLとXMLについて4.1.1を満たされているものとするため、<code>duplicate-id</code>は代わりに確認を求めます（4.1.1を削除した2.2では、プロファイルの指定にかかわらず確認を求めます）。数えるのはプロファイル自身のフィールドだけで、コアのプロファイルの代わりになるパックのプロファイルはそれを引き継ぎません。<code>engineOptions.mappings</code>は判定結果を変えないため、4.1.1を維持する規格で判定するスキャンは、その規格のプロファイルを実行します。core 1.14.0以降です。</> },
	{ id: "version", field: <><code>version</code>、<code>mappedRules</code></>, what: <>規格のプロファイルの場合のみ：対象とする規格のバージョンと、そのバージョンで規格が対応付けるすべてのルールを実行するための<code>mappedRules: true</code>です。</> },
];

export function PacksContent() {
	return (
		<>
			<p>
				<strong>パック</strong>は、ルール、コアのルールのバリアント、規格やチェックリストを、そのプロファイルやメッセージとともに<code>@surea11y/core</code>に提供します。パックはそれ自身のパッケージで、コアをフォークもビルドもしません。RGAAのような国の規格もパックにでき、組織のアクセシビリティ方針もパックにできます。
			</p>
			<p>
				スキャンは<code>engineOptions.packs</code>でパックを受け取り、コア自身のルールや規格と同じように実行します。Nodeでもブラウザーでも、CLI、バインディング、test-matchersのどこからでも動作します。結果、集約、レポートの項目はコアのものと同じ形式です。パックには<code>@surea11y/core</code> 1.11.1以降が必要です。
			</p>
			<p>
				SureA11yファミリーの規格パックで、すぐにインストールできるものが2つあります。<a href="#en-301-549-pack">EN 301 549</a>と<a href="#wai-aria-pack">WAI-ARIA 1.2</a>です。
			</p>

			<h2 id="which-kind-of-pack">パックの種類</h2>
			<DataTable
				label="パックの種類"
				rowKey="id"
				columns={[
					{ key: "have", label: "手元にあるもの", wrap: true },
					{ key: "kind", label: "種類", width: "16%" },
					{ key: "holds", label: "含むもの", wrap: true },
				]}
				rows={kindRows}
			/>
			<p>
				パックのルールとプロファイルは、コアのどのルールでも使えます。チェックリストや規格の大部分は、選んでまとめたコアのルールに、コアにない少数のルールを加えたものです。このページの例では、すべてのバインディングが<code>examples/</code>フォルダーに同梱している小さなパック<code>acme-policy-pack.js</code>を使います。独自ルール1つ、チェックリストのプロファイル（WCAG 2.2のAとAA、<code>region</code>、独自ルール）、チェックリストの項目2つを持ちます。<a href="#start-from-the-example">そのソース</a>は後述します。
			</p>

			<h2 id="en-301-549-pack">EN 301 549のパック</h2>
			<p>
				<a href={pack}><code>@surea11y/pack-en301549</code></a>は、SureA11yファミリーの、すぐにインストールできる規格パックです。EN 301 549の第9章（Web）を、V3.2.1とV4.1.1で扱います。
			</p>
			<dl>
				<dt>バージョンごとのプロファイル</dt>
				<dd>
					<code>en301549-v4.1.1</code>と<code>en301549-v3.2.1</code>は、それぞれ条項ごとに結果を1つ報告します。
				</dd>
				<dt>あらゆるスキャンに条項を示す</dt>
				<dd>
					<code>mappings: ['en301549']</code>は、WCAGのスキャンを含むあらゆるスキャンの結果に条項を示します。
				</dd>
				<dt>テスト手順</dt>
				<dd>
					人が各条項を手作業でどう確認するかを示します。コアのルールが条項を評価する場合、それが再掲するWCAGの達成基準の<a href="/conformance/procedures/">テスト手順</a>を、その条項として読み替えたもの（「which fails EN 301 549 9.1.4.3」）です。
				</dd>
				<dt>規格の順序と言語</dt>
				<dd>
					条項は規格自身の順に、第9章の原則とガイドラインのもとに並びます。規格はフランス語、ドイツ語、スペイン語、日本語に翻訳されています。テスト手順の一覧やワークシート、スキャンの条項のタイトルは、最初から最後までそれらの言語で読めます。
				</dd>
				<dt>規格のデータ</dt>
				<dd>
					規格をデータ（<code>standard-data.js</code>、コアの<code>surea11y-standard/1</code>形式）から作り、そのデータをエクスポートします。EN 301 549を基に、その条項を手順に分けたり独自の要件を加えたりする規格は、パックの表をコピーする代わりに、<code>deriveStandard</code>でそこから始められます。<a href="#standards-as-data">データとしての規格、ほかの規格を基にした規格</a>を参照してください。
				</dd>
			</dl>
			<p>
				パックが扱うのは第9章だけです。規格のほかの要件については、ルールも結果も手順もありません。第4章の機能的パフォーマンスの記述、第12章、Webページではないものの章がこれに当たります。
			</p>
			<p>
				各条項は、それが再掲するWCAGの達成基準をコアが判定するのと同じように判定されます。そのため、合格する条項はありません。ルールがすべて合格した条項は、残りを人が確認するよう、その達成基準と同じく<code>cantTell</code>になります。<a href="/conformance/wcag-mapping/">WCAG適合性との対応</a>を参照してください。<code>en301549-v3.2.1</code>プロファイルは4.1.1「構文解析」を維持するため、そこでは重複したidは9.4.1.1を不合格にします。
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"// npm install @surea11y/core @surea11y/pack-en301549",
					"const en301549 = require('@surea11y/pack-en301549');",
					"",
					"runDomRulesInPage(url, null, { packs: [en301549], profile: 'en301549-v4.1.1' });",
					"runDomRulesInPage(url, null, { packs: [en301549], profile: 'wcag22-aa', mappings: ['en301549:V4.1.1'] });",
				]}
			/>
			<p>
				独自の規格を作るときの実例でもあります。ルールは持ちません。第9章はWCAGを再掲したものなので、各達成基準に対するコアのルールがその条項を確認します。
			</p>
			<ul>
				<li>
					プロファイルはそれらのルールを選びます（<code>tags</code>、<code>mappedRules: true</code>）。
				</li>
				<li>
					プロファイルは規格の各バージョンを判定するWCAGのバージョンを示し（<code>wcagVersion</code>）、V3.2.1では4.1.1「構文解析」を維持します（<code>keepsParsing</code>）。
				</li>
				<li>
					条項はWCAGの達成基準を1対1で再掲しています（<code>applicability: 'wcag'</code>）。
				</li>
				<li>
					ルールの対応表はインストールされたコアのカタログから導くため、コアが追加したルールもパックを変えずに対象になります。1.4.0と1.5.0が条項を得たのも、この仕組みによるものです。
				</li>
			</ul>
			<p>
				WCAGにない要件を持つ規格も同じ形で、独自のルールを加えます。パックのソースは短いので、<a href="#writing-a-pack">パックを書く</a>と合わせて読む価値があります。
			</p>
			<p>
				コアは1.13.0までEN 301 549を内蔵していましたが、1.13.0でこのパックに置き換える形で非推奨にしました。<a href="/conformance/wcag-mapping/#en-301-549">WCAG適合性との対応</a>を参照してください。ほかのプロファイルと同じく、パックのプロファイルが決めるのは何を実行するかです。適合を表明するには、引き続き人がすべての条項を確認する必要があります。
			</p>

			<h3 id="en-301-549-releases">どのリリースをどのコアで使うか</h3>
			<dl>
				<dt>最新の1.5.0：core 1.18以降</dt>
				<dd>
					<code>^1.18.0</code>を宣言します。その規格は<a href="#standards-as-data">規格のデータ</a>から作られており、規格のデータはコアでは1.18.0から安定版なので、それ以降のマイナーも受け入れ、実験的なAPIは使いません。
				</dd>
				<dd>
					両方のバージョンの9.1.4.10「リフロー」を<code>reflow-horizontal-scroll</code>で評価します。これは手動ルールで、リフローを測定し、見つけたものについて人に問いかけ、不合格にすることはありません。
				</dd>
				<dd>
					core 1.18のほかの手動ルールは、ほかのルールがすでに確認している条項に、不合格ではなく問いを加えます。<code>form-group-name-present</code>は9.1.3.1に、<code>symbol-graphic-contrast</code>は9.1.4.11に、<code>resize-text-content-loss</code>は9.1.4.4に加わります。
				</dd>
				<dt>1.4系：core 1.17</dt>
				<dd>
					さらに2つの条項をコアのルールで評価します。両方のバージョンの9.1.4.11「非テキストのコントラスト」を<code>css-focus-indicator-suppressed</code>で、V4.1.1の9.2.4.11「フォーカスの非隠蔽（最低限）」を<code>focus-not-obscured-minimum</code>で評価します。
				</dd>
				<dt>1.3系：core 1.16</dt>
				<dd>規格のデータから作られた最初のリリースで、結果はそれ以前と同じです。</dd>
				<dt>1.2系：core 1.13から1.15</dt>
				<dd>テスト手順、条項の順序、翻訳を持ちます。これにはcore 1.15.0以降が必要です。</dd>
				<dt>1.1.0：core 1.14.0に合わせたリリース</dt>
				<dd>
					各条項を、そのWCAGの達成基準をコアが判定するのと同じように判定した最初のリリースです。9.1.4.5、9.3.3.1、9.4.1.3に最初のルールが加わりました（<code>image-of-text</code>、<code>invalid-field-error-message</code>、<code>live-region-announcements</code>）。core 1.13では、1.0系と同じように動作します。
				</dd>
			</dl>

			<h2 id="wai-aria-pack">WAI-ARIAのパック</h2>
			<p>
				<a href={ariaPack}><code>@surea11y/pack-wai-aria</code></a>は、WAI-ARIA 1.2を規格として扱います。ルールが確認できる作成者要件ごとに結果を1つ、コアのARIAのルールをWAI-ARIA自身の文言で判定して報告します。そのプロファイル<code>wai-aria-1.2</code>は、コアのARIAのルールとパック独自のルールを実行し、それ以外は実行しません。
			</p>
			<p>
				最新のリリース1.2.0には<code>@surea11y/core</code> 1.20.0以降（<code>^1.20.0</code>）が必要です。core 1.15から1.19には1.1を使ってください。
			</p>
			<p>
				1.2.0では、パックのすべてのルールがコアの重大度の尺度で検出結果を段階づけます。radio以外の要素を所有するradiogroupは<code>owned-elements</code>で不合格になります。パックがチェックするWAI-ARIA 1.2は、radiogroupが所有するロールをradioだけとしているからです。WAI-ARIA 1.3はradiogroupにほかの内容を認めているため、コアのWCAGのルールはそうした子について確認を求めます。
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"// npm install @surea11y/core @surea11y/pack-wai-aria",
					"const waiAria = require('@surea11y/pack-wai-aria');",
					"",
					"runDomRulesInPage(url, null, { packs: [waiAria], profile: 'wai-aria-1.2' });",
				]}
			/>
			<h3>なぜ独自の規格なのか</h3>
			<p>
				コアのARIAのルールはWCAGのルールです。WCAGのスキャンは、それらが見つけたWAI-ARIAの違反をすべて、WCAGの不合格か、人への問いとして報告します。
			</p>
			<p>
				この2つは食い違うことがあります。名前のない<code>role="grid"</code>はWAI-ARIAの「<span lang="en">Accessible Name Required</span>」に確実に違反します。WCAG 4.1.2の不合格になるかどうかはページが示すものによるので、WCAGは問いかけます。
			</p>
			<p>
				core 1.15.0以降、WCAGのスキャンが不合格にするのはWCAG自体が不合格とする場合だけです。<a href="/help/faq/#results-changed-1-15">「core 1.15にアップグレードしたら、結果が変わった」</a>を参照してください。このパックは同じ検出結果をWAI-ARIAに基づいて読み、そこではgridは不合格になります。
			</p>
			<DataTable
				label="パックにあるWAI-ARIA 1.2の要件"
				rowKey="id"
				columns={[
					{ key: "req", label: "要件", width: "30%" },
					{ key: "title", label: "タイトル", wrap: true },
				]}
				rows={ariaRequirementRows}
			/>
			<p>
				各要件が1つの結果<code>{"wai-aria-1.2-<requirement>"}</code>になります。
			</p>
			<dl>
				<dt><code>fail</code></dt>
				<dd>WAI-ARIAが、作成者がしなければならない（MUST）、またはしてはならない（MUST NOT）と定めることをルールが見つけた場合です。</dd>
				<dt><code>cantTell</code></dt>
				<dd>
					それ以外の場合です。WAI-ARIAが推奨しないだけのもの（SHOULD、「<span lang="en">not recommended</span>」）の検出結果や、検出結果がまったくない場合がこれに当たります。ルールが確認するのはマークアップが示すものであり、スクリプトが変えるものやブラウザーが計算するものなど、要件がカバーするすべてではありません。
				</dd>
			</dl>
			<p>ルールだけで要件が合格になることはありません。</p>
			<p>
				パックはコアのルールに加えて、独自のルールを11個持っています。これらは、もっともらしいWCAGへの影響がないためにコアのどのルールも確認しない要件を確認します。
			</p>
			<ul>
				<li>スクロールバーの<code>aria-controls</code></li>
				<li>フィードの記事</li>
				<li>キャプションのコンテキスト</li>
				<li>コンボボックスのポップアップ</li>
				<li>スピンボタンが所有する要素</li>
				<li>表のインデックス</li>
				<li><code>aria-setsize</code></li>
				<li><code>aria-keyshortcuts</code></li>
				<li>ツールバーの名前</li>
				<li>プレゼンテーション用の要素</li>
				<li>
					<code>wai-aria-role-name-present</code>：コアの<code>aria-role-name-present</code>のバリアントで、WAI-ARIAが名前を必要とするすべてのロール（コアのものに加えて、application、marquee、table、tabpanel、treegrid）をカバーします
				</li>
			</ul>
			<p>パック独自のテキストは英語です。</p>
			<h3>WCAGや別の規格と一緒に</h3>
			<p>
				1回のスキャンで、WAI-ARIAとWCAGで同時にページを判定することも（<a href="#with-other-profiles">ほかのプロファイルと並べて</a>を参照）、両方のパックを使ってEN 301 549とWAI-ARIAで判定することもできます。
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"const result = runDomRulesInPage(url, null, {",
					"  packs: [waiAria],",
					"  profile: ['wcag22-aa', 'wai-aria-1.2']",
					"});",
					"",
					"// <div role=\"group\" aria-checked=\"true\">: an attribute the role doesn't",
					"// support, a question for WCAG 4.1.2 and a failure of WAI-ARIA.",
					"const check = result.checksResults.find((c) => c.ruleId === 'aria-allowed-attr');",
					"check.verdicts;     // { 'wcag22-aa': 'cantTell', 'wai-aria-1.2': 'fail' }",
					"check.outcome;      // 'fail', the worst of them, which SARIF and JUnit gate on",
					"check.checkOutcome; // 'cantTell', the rule's own, which WCAG's criteria read",
					"",
					"result.profiles['wai-aria-1.2'].rulesResults; // this standard's results, by id",
				]}
			/>
			<p>
				両方のプロファイルが実行するルールは、それぞれから判定を受ける1つのチェックです。名前は例外です。<code>wai-aria-1.2</code>のもとではパックのバリアントが名前を確認します。そのため、名前のない<code>role="grid"</code>は2つのチェックになります。コアの<code>aria-role-name-present</code>（<code>{"{ 'wcag22-aa': 'cantTell' }"}</code>）とバリアント（<code>{"{ 'wai-aria-1.2': 'fail' }"}</code>）です。
			</p>
			<p>
				core 1.18では、<code>wai-aria-1.2</code>のプロファイルだけのスキャンでも同じになります。バリアントのチェックは、要件<code>name-required</code>と同じく不合格になります。core 1.17ではチェックは<code>cantTell</code>で、不合格になるのは要件だけでした。<a href="#sending-findings-to-requirements">検出結果を要件に振り分ける</a>を参照してください。
			</p>
			<h3>人が問いにどう答えるか</h3>
			<p>
				<code>wai-aria-1.2</code>のもとでは、この規格が問いにするコアの問いの手順はWAI-ARIAの言葉で書かれています。手順は検出結果が見つけたものを名指しします（「<span lang="en">When the page was scanned, the element it controls had role dialog</span>」）。WCAGのプロファイルも実行するスキャンでは、WCAGの達成基準を名指しするコアの手順のままです。
			</p>
			<p>
				<code>{"proceduresFor('name-required', { packs: [waiAria], standard: 'wai-aria' })"}</code>は各要件のチェックリストを返します。妥当なロール、状態、値を、勧告の表からすべて列挙します。
			</p>
			<p>
				パックの<code>docs/COVERAGE.md</code>は、ルールがマークアップから確認できるWAI-ARIA 1.2のすべての作成者要件を、ロール、状態、プロパティごとに1つのケースとして挙げ、それぞれをプロファイルがどう判定するかを示します。
			</p>
			<p>
				パックの1.1.0以降、そのルールのメッセージは検出結果の原因を示します。値が正しいものに近い場合は、その正しい値も示します。綴りを誤ったロールや属性、組の大部分が使うサイズなどです。
			</p>
			<p>
				WCAGが問いかけるところで確信を持つ規格の実例でもあります。<code>rule-map.js</code>は、コアの各ARIAのルールについて、各理由コードがWAI-ARIAのもとで何を意味するかを列挙し、MUSTには<code>outcome: 'fail'</code>を付けています（<a href="#sending-findings-to-requirements">検出結果を要件に振り分ける</a>を参照）。
			</p>

			<h2 id="using-a-pack">パックを使う</h2>

			<h3 id="from-node">Nodeから</h3>
			<CodeBlock
				lang="js"
				lines={[
					"const { runDomRulesInPage, getChecksCatalog } = require('@surea11y/core');",
					"const acmePolicy = require('./acme-policy-pack');",
					"",
					"const result = runDomRulesInPage(url, null, { packs: [acmePolicy], profile: 'acme-web-2026' }, null);",
					"result.engine.packs;   // ['@acme/a11y-policy@1.0.0']",
					"getChecksCatalog({ packs: [acmePolicy] }); // core's rules and the pack's",
				]}
			/>
			<p>
				パックは1回だけ準備され、同じパックのオブジェクトでの次のスキャンのために保持されます。すべてのページに同じパックを渡すクロールでは、準備は1回で済みます。
			</p>
			<p>
				<code>definePack</code>はパックのオブジェクトを凍結します。変更できないものとして扱い、スキャン間では同じオブジェクトを再利用してください。core 1.18.0以降、<code>definePack</code>を使わずにプレーンなオブジェクトとして渡したパックは凍結されません。スキャンはそのデータを凍結したコピーを使い、関数はそのまま保持します。パックと、パックからたどれるあなたのオブジェクトは元のままで、あとからパックを変更すると次のスキャンがそれを読みます。
			</p>
			<p>パックを渡すとスキャンに登録されますが、そのルールが選択されるわけではありません。</p>
			<ul>
				<li>
					パックの名前空間のタグを持つパックのルールはオプトインです。パックのプロファイルを使わない場合、IDかそのタグで選択されたときだけ実行されます。<a href="#names">名前</a>を参照してください。
				</li>
				<li>
					このタグを持たないパックのルールはコアのルールと同じように選択されるため、パックを渡したデフォルトのスキャンで実行されます。
				</li>
			</ul>
			<p>
				ベストプラクティスも実行するには、プロファイルと並べて<code>{"runOnly: { bestPractices: true }"}</code>を追加してください。
			</p>

			<h3 id="with-a-browser-binding">ブラウザーのバインディングで</h3>
			<p>
				Playwright、Puppeteer、Selenium、WebdriverIOは、<code>.withPacks()</code>でパックのオブジェクトを受け取り、スキャンの前にページに、また<code>.frames(true)</code>ではすべてのフレームに登録します。
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"const { A11yCoreBuilder, getScanGaps } = require('@surea11y/playwright');",
					"const acmePolicy = require('./acme-policy-pack');",
					"",
					"const results = await new A11yCoreBuilder({ page })",
					"  .withPacks(acmePolicy)",
					"  .options({ profile: 'acme-web-2026' })",
					"  .analyze();",
					"",
					"results.engine.packs;   // ['@acme/a11y-policy@1.0.0']",
					"",
					"// A checklist's items, each one result, beside core's WCAG rollups:",
					"results.rulesResults.filter((r) => r.meta && r.meta.standard === 'Acme web policy');",
				]}
			/>
			<p>
				複数のパックでスキャンするには、配列を渡すか、<code>.withPacks()</code>をもう一度呼び出してください。バインディングは<code>.withPacks()</code>を共通して持ちますが、各ビルダーはそれぞれのドライバーのオブジェクト（<code>{"{ page }"}</code>、<code>{"{ driver }"}</code>、<code>{"{ browser }"}</code>）を受け取り、それぞれのセットアップが必要です。<a href="/getting-started/playwright/">Playwright</a>、<a href="/getting-started/puppeteer/">Puppeteer</a>、<a href="/getting-started/selenium/">Selenium</a>、<a href="/getting-started/webdriverio/">WebdriverIO</a>を参照してください。
			</p>

			<h3 id="with-cypress">Cypressで</h3>
			<p>
				パックはNodeで準備されますが、Cypressのspecはブラウザーで実行されます。そのためCypressでは、<code>.withPacks()</code>は各パックのモジュール名（パッケージ名、またはプロジェクトのルートからのパス）を受け取り、バインディングのプラグインがNodeでパックを準備します。プラグインは1回だけ登録してください。
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"// cypress.config.js",
					"const { defineConfig } = require('cypress');",
					"const surea11y = require('@surea11y/cypress/plugin');",
					"",
					"module.exports = defineConfig({",
					"  e2e: {",
					"    setupNodeEvents(on, config) {",
					"      surea11y(on, config);",
					"    }",
					"  }",
					"});",
				]}
			/>
			<CodeBlock
				lang="js"
				lines={[
					"new A11yCoreBuilder()",
					"  .withPacks('./examples/acme-policy-pack.js') // or a package name, '@acme/a11y-policy'",
					"  .options({ profile: 'acme-web-2026' })",
					"  .analyze()",
					"  .then((results) => {",
					"    expect(results.engine.packs).to.deep.equal(['@acme/a11y-policy@1.0.0']);",
					"  });",
				]}
			/>
			<p>
				<code>.analyze()</code>は、パックを登録するスクリプトを<code>cy.task</code>を通じてプラグインに求め、それをページで、また<code>.frames(true)</code>では同一オリジンのすべてのフレームで実行します。
			</p>
			<p>
				プラグインは実行が終わるまでパックを保持するため、パックのファイルへの変更は、次の<code>cypress run</code>か、<code>cypress open</code>を再起動した後に反映されます。ほかのバインディングが受け取るようなパックのオブジェクトを渡すと、ブラウザーでは準備できないため、<code>.withPacks()</code>で例外が投げられます。
			</p>

			<h3 id="with-the-test-matchers">test-matchersで</h3>
			<p>
				<code>@surea11y/test-matchers</code>はNodeでスキャンするため、パックはオブジェクトそのものとして渡します。
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"const acmePolicy = require('./acme-policy-pack');",
					"const policy = { packs: [acmePolicy], profile: 'acme-web-2026' };",
					"",
					"test(\"a page that breaks the pack's house rule fails the assertion\", () => {",
					"  document.body.innerHTML = '<main><h1>Welcome</h1><video autoplay src=\"intro.mp4\"></video></main>';",
					"  expect(document).not.toHaveNoA11yViolations(policy);",
					"});",
				]}
			/>
			<p>
				すべてのテストが同じパックのオブジェクトを渡すよう、パックのオブジェクトは1か所（セットアップファイルやモジュール）にまとめてください。実行されなかったパックは、アサーションを失敗させます。<a href="/getting-started/test-matchers/#packs">test-matchers</a>を参照してください。
			</p>

			<h3 id="from-the-cli">CLIから</h3>
			<CodeBlock
				lines={[
					{ text: "surea11y scan ./dist/index.html --pack ./acme-policy-pack.js --profile acme-web-2026", command: true },
					{ text: "surea11y scan ./dist/index.html --pack @acme/a11y-policy --profile acme-web-2026", command: true },
				]}
			/>
			<p>
				<code>--pack</code>は、作業ディレクトリのプロジェクトから解決されるパッケージ名か、パスを受け取り、複数のパックには繰り返して指定します。パックは<code>@surea11y/core/pack</code>を読み込みます。これは、プロジェクトに<code>@surea11y/cli</code>をインストールすると、CLIと並んでインストールされます。<a href="/getting-started/cli/#packs">CLI</a>を参照してください。
			</p>

			<h3 id="in-a-page-of-your-own">独自のページで</h3>
			<p>
				ブラウザー拡張機能や独自の<code>page.evaluate</code>では、コアのブラウザー用バンドルの後に<code>@surea11y/core/pack</code>の<code>packScript([acmePolicy])</code>を注入してください。あるいは、<code>buildBrowserBundle({"{ packs: [acmePolicy] }"})</code>で作った1つのファイルを配布してください。パックは<code>name@version</code>として指定します。<a href="/getting-started/standalone/#packs-in-a-page">スタンドアロン</a>を参照してください。
			</p>
			<p>
				スクリプトをファイルとして読み込むページには、<code>buildBrowserBundle</code>で作る1つのファイルが最適です。パックのスクリプトは、それを書き出したコアでしか動作しません。
			</p>
			<p>
				別のコアのバンドルを持つページはパックをスキップし、<code>skippedPacks</code>が2つのバージョンを示します。そのため、そのファイルはコアかパックのリリースごとに作り直してください。
			</p>

			<h3 id="with-other-profiles">ほかのプロファイルと並べて</h3>
			<p>
				パックのプロファイルは、1回のスキャンでWCAGのプロファイルや別のパックのプロファイルと並べて実行できます。core 1.15.0以降、<code>profile</code>はリストを受け取り、各プロファイルは単独で使ったときと同じようにページを判定します。<a href="/configuration/engine-options/#several-profiles">エンジンオプション</a>を参照してください。
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"const result = runDomRulesInPage(url, null, {",
					"  packs: [acmePolicy, en301549],",
					"  profile: ['acme-web-2026', 'en301549-v4.1.1']",
					"});",
					"result.engine.profiles; // ['acme-web-2026', 'en301549-v4.1.1']",
					"result.profiles['acme-web-2026'].rulesResults; // the policy's items, by id",
				]}
			/>
			<p>
				WCAGが問いかけるところで規格が確信を持つ検出結果（そのルールの対応表で<code>outcome: 'fail'</code>）は、スキャンを不合格にします。その<code>verdicts</code>は、それぞれのプロファイルがその検出結果をどう判定するかを示します。
			</p>
			<ul>
				<li>
					スキャンの<code>policy</code>はすべての判定に適用されます。<code>fail</code>を認めない場合、規格が不合格にするチェックは<code>cantTell</code>になり、<code>policyOutcome: 'fail'</code>が付きます。
				</li>
				<li>
					規格がルールの検出結果を1つも数えないプロファイルは、そのプロファイルだけのスキャンと同じく、チェックにルール自身の判定結果を与え、<code>pass</code>にはしません。
				</li>
				<li>
					パックがスキップされたプロファイルは<code>engine.profilesNotRun</code>に列挙され、ほかのプロファイルは引き続き実行されます。
				</li>
			</ul>
			<p>
				リストは、バインディングでは<code>.options({"{ profile }"})</code>で、test-matchersではそのオプションで、CLIでは<code>--profile</code>の繰り返しで指定します。
			</p>

			<h2 id="what-a-scan-reports">スキャンが報告するもの</h2>
			<ul>
				<li>
					<code>engine.packs</code>は実行された各パックを<code>name@version</code>の形で示し、<code>engine.profile</code>は適用されたプロファイルを示します。core 1.18.0以降はレポートも各パックとそのバージョンを示します。HTMLレポートはエンジンの横に、SARIFは<code>tool.extensions</code>と<code>runs[0].properties.packs</code>に、JUnitは<code>packs</code>プロパティとして、EARLは評価ツールの<code>dct:hasPart</code>として示します。
				</li>
				<li>
					パックのルールはコアのルールと同じように<code>checksResults</code>に現れ、そのIDはパックの名前空間で始まります（<code>acme-no-autoplay</code>）。上書きは、置き換えるコアのルールの代わりに、それ自身の対応が示す集約に算入されます。
				</li>
				<li>
					WCAGの達成基準に対応するパックのルールは、その達成基準の集約に算入されます。ただし、パックのオプトインの名前空間のタグを持つルールは除きます。それらのルールはWCAGが求めていないことをチェックするため、パック自身の集約にだけ算入されます。それでもその<code>wcagSc</code>は、レポーターのために、検査するWCAGの達成基準を示します。ほかの規格がそれらを自身のものとすることはありません。すべてのルールをWCAGの達成基準で対応付けるEN 301 549も同じです。
				</li>
				<li>
					core 1.18.0以降、エンジンはパックのルールにも、コアのルールと同じく<code>excludeSelectors</code>を適用します。除外された要素上の出現箇所は取り除かれて<code>excludedOccurrences</code>に数えられ、出現箇所が残らなかった結果は<code>notApplicable</code>になります。
				</li>
				<li>
					チェックリストの項目や規格の要件は<code>rulesResults</code>の集約で、チェックリストや規格の名前を<code>meta.standard</code>として持ちます。<a href="/results-reports/html-report/">HTMLレポート</a>はそれらを独自のセクションに表示し、<a href="/results-reports/sarif-report/">SARIF</a>は各ルールに、それが属する項目のタグ（<code>acme-images</code>）を付け、<a href="/results-reports/junit-report/">JUnit</a>はそれらをプロパティとして列挙します。結果の<code>standards</code>がチェックリストを示すため、保存した結果はどこでレンダリングしても同じになります。
				</li>
				<li>
					プロファイルの<code>severity</code>は、それが変更する結果に表示され、ルール自身の重大度は<code>ruleSeverity</code>として保持されます。
				</li>
				<li>
					複数のプロファイルでのスキャンでは、<code>engine.profiles</code>が実行されたプロファイルを列挙し、<code>profiles[id]</code>がそれぞれの集約を持ち、各検出結果の<code>verdicts</code>がそれぞれのプロファイルがその検出結果をどう判定するかを示します（<a href="/results-reports/output-schema/#several-profiles">出力スキーマ</a>）。
				</li>
				<li>
					HTMLレポートの「人による確認が残っているもの」は、スキャンがそのプロファイルを実行し、規格が<a href="#procedures">テスト手順</a>を提供する場合、パックの規格に、その規格自身の番号で従います。
				</li>
			</ul>

			<h2 id="when-a-pack-doesnt-run">パックが実行されない場合</h2>
			<p>
				スキャンは、実行できないパックをスキップします。スキャンはそのパックなしで実行され、警告を出し、<code>skippedPacks</code>に<code>{"{ name, reason }"}</code>として列挙します。パックがスキップされるのは次の場合です。
			</p>
			<ul>
				<li>
					<code>core</code>の範囲がインストールされているコアを含まない。
				</li>
				<li>妥当でない。</li>
				<li>
					コアと両立しない。名前空間の外にあるルールID、コアが持つ辞書のキー、存在しないルールのバリアントなどです。
				</li>
				<li>
					ページ内で、<code>engineOptions.packs</code>で指定されたのに、どの<code>packScript</code>の呼び出しも登録していない。または、別のバージョンのコアで登録された。
				</li>
				<li>
					別のパックを基にしたパックで、それが使うパックが、作成時のバージョンでスキャンに含まれていない。それを使うパックもスキップされます。core 1.17.0以降です。<a href="#a-pack-built-on-another-pack">別のパックを基にしたパック</a>を参照してください。
				</li>
				<li>
					読み取り時に例外を投げる。<code>name</code>、<code>version</code>、<code>standard</code>などのゲッターやProxyのトラップです。core 1.18.0以降で、それより前のコアではスキャンが例外を投げていました。
				</li>
				<li>
					範囲がそれ以降のマイナーを含まず（<code>~1.17</code>、<code>~1.18</code>）、スキャンのコアがそれより新しく、パックが範囲を広げていない。<a href="#experimental">実験的なAPI</a>を参照してください。
				</li>
			</ul>
			<p>
				<code>strictOptions</code>のもとでは、スキップされるパックは代わりにエラーを投げます。<code>engineOptions.packs</code>のすべてのエラーと同じく、<code>code: 'INVALID_ENGINE_OPTIONS'</code>付きです。互いに衝突する2つのパック（両方が定義する辞書のキー、1つのキーを持つ2つの規格）は常にエラーを投げます。どちらかを選ぶ方法は、どれも渡された順序に左右されてしまうからです。
			</p>
			<p>
				そのため、パックを追加した目的のチェックがないままスキャンが終わることもあります。パックに依存するツールは、スキャンを完了したものとして扱う前に<code>skippedPacks</code>を確認してください。
			</p>
			<p>どのツールも、スキップされたパックを目に見える失敗に変えます。</p>
			<ul>
				<li>
					ブラウザーのバインディングは、<code>.withPacks()</code>を呼び出したときに各パックを確認し、コアが実行できないパックがあればスキャンの前に例外を投げます。それでもページが実行しなかったパックは、<code>getScanGaps(results)</code>の<code>'pack-skipped'</code>のスキャンギャップになり、<code>.analyze()</code>がそれについて警告するため、スキャンギャップを検証するテストは失敗します。
				</li>
				<li>test-matchersは、パックと理由を示してアサーションを失敗させます。</li>
				<li>
					CLIは、見つからない、または読み込めないパックや、エンジンがスキップするパックに対して、レポートもベースラインも書き出さずに終了コード<code>2</code>で終了します。
				</li>
			</ul>
			<p>
				パックは<code>@surea11y/core</code>およびそれを実行するパッケージと並べてインストールし、3つが同じコアを共有するようにしてください。
			</p>

			<h2 id="writing-a-pack">パックを書く</h2>

			<h3 id="start-from-the-example">例から始める</h3>
			<p>
				パックは、<code>@surea11y/core/pack</code>の<code>definePack</code>で作るオブジェクトです。これは、バインディングが同梱している例の<code>acme-policy-pack.js</code>です。
			</p>
			<CodeBlock lang="js" lines={examplePack} />
			<p>
				そのプロファイル<code>acme-web-2026</code>は、コアのWCAG 2.2のAとAAのルール、どのWCAGのタグでも選択されないベストプラクティスのルール<code>region</code>、そして独自ルールを実行します。2つの集約はチェックリストの項目で、それぞれがコアまたはパックのルールを1つの結果にまとめます。
			</p>

			<p>
				規格の場合は、<a href="#en-301-549-pack">EN 301 549のパック</a>が、公開済みの完全な例です。
			</p>

			<h3 id="create-one"><code>surea11y-pack new</code>で作る</h3>
			<p>独自のパックを作るには、生成したパッケージから始めてください。</p>
			<CodeBlock
				lines={[
					{ text: "npx -p @surea11y/core surea11y-pack new acme-a11y --name @acme/a11y-pack", command: true },
					"# or, for a standard:",
					{ text: "npx -p @surea11y/core surea11y-pack new city-standard --name @city/a11y-standard --kind standard --title \"City Standard\"", command: true },
					"# or, for a standard built on another pack's (installed first, here EN 301 549):",
					{ text: "npx -p @surea11y/core surea11y-pack new city-en301549 --name @city/a11y-en301549 --kind derived --from @surea11y/pack-en301549", command: true },
					"",
					{ text: "cd acme-a11y", command: true },
					{ text: "npm install", command: true },
					{ text: "npx playwright install chromium   # once, for npm run docs", command: true },
					{ text: "npm test && npm run lint && npm run docs", command: true },
				]}
			/>
			<p>
				パックは生成した時点で動作します。テストは合格し、ルールはlintを通り、例はルールと一致します。そこから少しずつ変更し、その都度<code>npm test</code>を実行してください。
			</p>
			<p>
				<code>surea11y-pack new</code>は、何かを書き出す前にスキャンと同じようにパックを確認します。パックを無効にする名前、名前空間、タイトルは、理由を示して拒否します。たとえば<code>WCAG</code>というタイトルは、その規格をコアの規格の1つとして示してしまいます。
			</p>
			<p>
				派生パック（<code>--kind derived</code>、core 1.17.0以降）は、変更するまでは独自のルールを持たない、基そのものです。<a href="#a-pack-built-on-another-pack">別のパックを基にしたパック</a>を参照してください。
			</p>
			<p>生成されたREADMEが各ファイルを順に説明しています。</p>
			<DataTable
				label="生成されたパックのファイル"
				rowKey="id"
				columns={[
					{ key: "file", label: "ファイル", width: "40%", wrap: true },
					{ key: "what", label: "含むもの", wrap: true },
				]}
				rows={fileRows}
			/>

			<h3 id="names">名前</h3>
			<dl>
				<dt>パッケージ名とバージョン</dt>
				<dd>
					npmのパッケージ名と完全なバージョン（<code>1.0.0</code>）です。スキャンはそれらを<code>engine.packs</code>で報告します。
				</dd>
				<dt>名前空間</dt>
				<dd>
					<code>namespace: 'acme'</code>は、パックのIDをコアやほかのパックのIDと区別します。すべてのルール、集約、プロファイルのIDは、名前空間と<code>-</code>で始まります。
				</dd>
				<dd>
					コアのルールIDの接頭辞になる名前は使えません。<code>img-alt-present</code>に対する<code>img</code>のように、<code>img</code>、<code>aria</code>、<code>link</code>がそれに当たります。<code>wcag</code>で始まる名前も使えず、1つのスキャンにある2つのパックが同じ名前空間を持つこともできません。
				</dd>
				<dd>
					名前空間は、パック自身のルールをオプトインにするタグでもあります。このタグを持つルールは、パックのいずれかのプロファイルのもとか、IDか、タグ（<code>optInRules: ['acme']</code>）で選択されたときだけ実行されます。そのため、デフォルトでは、WCAGを対象とするスキャンでは実行されません。
				</dd>
				<dd>
					<code>optInRules</code>でこのタグを有効にしても、スキャンのプロファイルやフィルターはなくなりません。WCAGのプロファイルのもとでは、有効にしたルールは、そのタグがプロファイルにも一致するときだけ実行されます。
				</dd>
				<dd>
					パックを使うすべてのスキャンで実行すべきルールには、このタグを付けないでください。そうすると、そのルールはコアのルールと同じように選択されます。タグが一致すれば、WCAGを対象とするスキャンでも実行され、不合格を報告することがあります。
				</dd>
				<dt><code>core</code></dt>
				<dd>
					パックが動作するコアのバージョンの範囲（<code>'^1.11.1'</code>）で、npmと同じように範囲として読まれます。範囲外のコアでのスキャンはパックをスキップし、理由を<code>skippedPacks</code>に示します。新しいパックは1.11.1から始めてください。1.11.0のパッケージには、Nodeでパックに必要なファイルが含まれていませんでした。
				</dd>
				<dd>
					<code>surea11y-pack new</code>は、パックを生成したバージョン（<code>^1.20.0</code>）を書き出します。1.14で追加されたもの（<code>meta.review</code>、<code>reasonCodes</code>や<code>findings</code>の行、<code>meta.contributions</code>、<code>applicability</code>、<code>partial</code>、<code>keepsParsing</code>）をパックが使う場合は、1.14から始まる範囲のままにしてください。<code>outcome: 'fail'</code>を使う場合は1.15から始まる範囲にしてください。
				</dd>
				<dd>
					1.15が読むそのほかのもの（規格のテスト手順、グループ、翻訳、独自の確認手順）は、古いコアでは無視されます。
				</dd>
				<dd>
					ルールが検出結果を段階づける（<code>meta.severities</code>）場合は1.20から始まる範囲にしてください。古いコアは、そのようなルールのすべての検出結果に<code>defaultSeverity</code>を与えます。
				</dd>
				<dd>
					コアが実験的とするAPIを使うパックは、それ以降のマイナーを含まない範囲（<code>'~1.20.0'</code>）を宣言します。<a href="#experimental">実験的なAPI</a>を参照してください。
				</dd>
				<dt><code>title</code></dt>
				<dd>結果やレポートでのチェックリストの呼び名です。</dd>
				<dt><code>description</code></dt>
				<dd>
					パックが何をチェックするかを述べる1文で、利用者にパックを選ばせるツールのためのものです（<code>describePacks</code>がそれを返します）。
				</dd>
			</dl>

			<h3 id="profiles">プロファイル</h3>
			<p>
				プロファイルは名前の付いた選択で、<code>engineOptions.profile</code>で実行します。ルールは、そのプロファイルの<code>tags</code>のいずれかを持つか、IDが<code>rules</code>にあり、<code>exclude</code>にない場合に、そのもとで実行されます。パックの名前空間のタグを持つパックのルールは、パックのすべてのプロファイルのもとで実行されます。
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"profiles: {",
					"  'acme-policy': {",
					"    tags: wcagTags('2.2', ['A', 'AA']),               // core's WCAG 2.2 A and AA rules",
					"    rules: ['region', 'heading-order'],               // and these, by id",
					"    exclude: { rules: ['contrast-minimum'] },         // but not this one",
					"    severity: { 'img-alt-present': 'critical' }       // and this one is critical here",
					"  },",
					"  'acme-quick': {",
					"    tags: [],",
					"    rules: ['img-alt-present', 'link-name-present', 'page-title-present']",
					"  }",
					"}",
				]}
			/>
			<DataTable
				label="プロファイルのフィールド"
				rowKey="id"
				columns={[
					{ key: "field", label: "フィールド", width: "22%" },
					{ key: "what", label: "働き", wrap: true },
				]}
				rows={profileFieldRows}
			/>
			<p>
				<strong>規格が求めるものだけを実行するプロファイル。</strong><code>{"tags: [<ns>]"}</code>と<code>mappedRules: true</code>を持つ規格のプロファイルは、パック自身のルールと、その対応表が要件に結び付けるコアのルールを実行します。それ以外は実行しません。規格が求めないことを検査するルールはなく、結果にWCAGの達成基準は含まれません。
			</p>
			<p>
				ただし、WCAGのタグがないため、その規格がどのWCAGのバージョンに基づくかを示すものがなく、実行は2.2で判定されます。2.1に基づく規格ではこれは誤りです。実行は、2.5.8のように規格にない2.2の達成基準を報告します。
			</p>
			<p>
				バージョンを指定してください。規格が今も4.1.1「構文解析」を求める場合は、<code>keepsParsing: true</code>も指定してください。生成された<code>index.js</code>は、バージョンを<code>requirements.js</code>から読みます。そこでは規格の各バージョンが、基づくWCAGのバージョンを示しています（<code>{"{ version: '1.0', wcagVersion: '2.2' }"}</code>）。
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"'city-1.0': {",
					"  version: '1.0',",
					"  tags: ['city'],                      // the pack's own rules",
					"  mappedRules: true,                   // and the core rules its map links to a requirement",
					"  wcagVersion: wcagVersionOf('1.0')    // judged by the WCAG version requirements.js gives for 1.0",
					"}",
				]}
			/>
			<p>
				コアのルールとそのID、タグは、<a href="/rules/">ルール</a>のカタログにあります。
			</p>

			<h3 id="checklist-items-and-requirements">チェックリストの項目と要件</h3>
			<p>
				<strong>チェックリストの項目</strong>は、その<code>rollups</code>です。<code>{"{ id, title, checksIds }"}</code>の形で、それぞれがルールを1つの結果にまとめます。項目は、ルールのいずれかが不合格なら不合格になり、すべてが合格すれば合格します。不合格のルールがなく、いずれかが<code>cantTell</code>を返した場合、項目も<code>cantTell</code>になり、人によるレビューが必要です。パックが持つのは、<code>profiles</code>と<code>rollups</code>（チェックリスト）か、<code>standard</code>のどちらか一方で、両方は持ちません。
			</p>
			<p>
				<strong>規格の要件</strong>は、ジェネレーターが書き出す2つの表から来ます。<code>requirements.js</code>（バージョンごとに、各要件の番号、文言、WCAGの達成基準）と<code>rule-map.js</code>（各ルールがどの要件を検査するか、そしてその理由）です。<code>@surea11y/core/pack</code>の<code>ruleMappedStandard()</code>は、それらを規格に変換します。要件ごとの集約、各ルールの結果が示す要件、そしてパックを準備するときの両方の表の確認です。
			</p>

			<h3 id="sending-findings-to-requirements">検出結果を要件に振り分ける</h3>
			<p>
				<code>rule-map.js</code>のルールの行は、<code>{"reasonCodes: { [code]: { requirements, outcome } }"}</code>で、ある理由コードの検出結果を別の要件に振り分けられます。
			</p>
			<dl>
				<dt><code>requirements</code></dt>
				<dd>
					その検出結果を数える要件です。デフォルトは行のもので、<code>[]</code>ならどこにも数えません。
				</dd>
				<dt><code>outcome: 'cantTell'</code></dt>
				<dd>そこで不合格の検出結果を問いにします。</dd>
				<dt><code>outcome: 'fail'</code></dt>
				<dd>そこで問いを不合格にします。core 1.15.0以降です。</dd>
			</dl>
			<p>
				要件の集約は、その要件に数える検出結果でルールを判定します。そのため規格は、WCAGが不合格にする原因について確認を求めたり、WCAGが問いかける原因について確信を持ったり、2つの原因を2つのテストに振り分けたりできます。
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"'list-children-valid': {",
					"  requirements: ['9.3.1'],",
					"  reasonCodes: { LIST_ITEM_ROLE_OVERRIDDEN: { requirements: ['9.3.1', '9.3.2'], outcome: 'cantTell' } }",
					"}",
				]}
			/>
			<p>
				<code>outcome: 'fail'</code>は、WCAGが問いかけるところで確信を持つ規格のためのものです。名前のない<code>role="grid"</code>は、4.1.2がページの示すものによるWCAGにとっては<code>cantTell</code>ですが、<a href="#wai-aria-pack">WAI-ARIAのパック</a>が示すとおり、WAI-ARIAの「<span lang="en">Accessible Name Required</span>」には確実に違反します。
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"'aria-role-name-present': {",
					"  requirements: ['name-required'],",
					"  reasonCodes: { name_missing: { outcome: 'fail' } }",
					"}",
				]}
			/>
			<p>
				これは規格の要件を不合格にします。core 1.18.0以降は、規格のプロファイルのスキャンで、複数のプロファイルのスキャンと同じく、検出結果とそのチェックも不合格になります。SARIF、JUnit、ベースラインはそれに従います。
			</p>
			<p>
				WCAGの集約はすべてそのままです。チェックはルール自身の判定結果を<code>checkOutcome</code>に保ち、EARLはそれに基づいてルールのWCAGの達成基準を表明します。
			</p>
			<p>
				規格が確実に述べるコードだけを列挙してください。列挙しなかったコードは、ルール自身の判定結果で判定されます。core 1.18.0以降、<code>checkPack</code>は、そのルールが決して返さないコードのエントリーを報告します。そのエントリーにはどの検出結果も一致しないからです。報告するだけで、パックは読み込まれます。
			</p>
			<ul>
				<li>コアのルールのコードは、コアのルールカタログが挙げるものです。</li>
				<li>
					パックのルールのコードは、その<code>meta.reasonCodes</code>のものです。コードを宣言しないパックのルールは確認されません。
				</li>
			</ul>
			<p>
				独自の集約を書く規格は、<code>meta.contributions</code>で同じように<code>'fail'</code>の作用を使います。
			</p>
			<p>
				行は、検出結果が記録している内容で振り分けることもできます。<code>{"findings: [{ when, requirements, outcome }]"}</code>の<code>when</code>は、検出結果の<code>data.details</code>のフィールドが等しくなければならない値を、ドット区切りのパスで示します。検出結果は、最初に一致したエントリーに従い、なければ理由コード、それもなければ行に従います。そのため、規格はあるルールの不合格を、理由コードが同じでも、テキストの大きさごとのテストに振り分けられます。
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"'contrast-minimum': {",
					"  requirements: ['3.1', '3.2'],",
					"  findings: [",
					"    { when: { 'typography.isLargeText': false }, requirements: ['3.1'] },",
					"    { when: { 'typography.isLargeText': true }, requirements: ['3.2'] }",
					"  ]",
					"}",
				]}
			/>
			<p>
				比べるのは、ルールが安定して保つフィールドだけにしてください。GitHub上のコアの<a href={`${core}/docs/API_STABILITY.md`}>APIの安定性ポリシー</a>がそれを挙げています。
			</p>
			<ul>
				<li>すべてのルールの<code>reasonCode</code></li>
				<li><code>contrast-minimum</code>のコントラスト比、しきい値、文字組み</li>
				<li><code>contrast-computable</code>の文字組み</li>
				<li>
					リストのルールの<code>element</code>と<code>parentElement</code>
				</li>
				<li>
					<code>aria-role-name-present</code>の<code>role</code>
				</li>
				<li>
					リンクのルールの<code>linkKind</code>
				</li>
				<li>
					<code>live-region-announcements</code>の<code>messageKind</code>
				</li>
				<li>
					<code>skip-link</code>の<code>lean</code>（傾きの向き）。傾きに従うため、マイナーリリースで変わることがあります。<a href="/results-reports/output-schema/#occurrence">出力スキーマ</a>を参照してください。
				</li>
			</ul>
			<p>
				<code>contrast-computable</code>の文字組み、<code>linkKind</code>、<code>messageKind</code>、<code>lean</code>には、core 1.16.0以降が必要です。これらは、検出結果を独自のテストに振り分ける規格のためのものです。画像のリンクをテキストのリンクと、ステータスメッセージをアラートと分けるなどです。
			</p>
			<p>
				<code>linkKind</code>と<code>messageKind</code>は、マイナーリリースで値が増えることがあります。振り分ける値を名前で指定すれば、ほかの値は理由コードか行に従います。変わったりなくなったりしたフィールドは何にも一致せず、検出結果は理由コードか行に従います。
			</p>
			<p>
				各ルールの理由コードは、GitHub上のコアの<a href={`${core}/docs/RULE_CATALOG.md`}>ルールカタログ</a>の「<span lang="en">What a finding reports</span>」に一覧があります。
			</p>
			<p>要件の判定方法を変えるフィールドがさらに2つあります。</p>
			<dl>
				<dt><code>applicability: 'wcag'</code></dt>
				<dd>
					EN 301 549の第9章のように、要件がWCAGの達成基準を1対1で再掲する規格のためのものです。<code>ruleMappedStandard</code>に渡します。すると要件の集約は、その達成基準のWCAGの集約がそうなる場合にだけ<code>notApplicable</code>や<code>pass</code>になり、1つのレポートの中で両者が一致します。
				</dd>
				<dt><code>partial: true</code></dt>
				<dd>
					要件の表で、達成基準を再掲してはいないものの、コアのルールでは完全には検査できない要件に付けます。その集約は、ルールがすべて合格した場合も、すべて何も見つけなかった場合も<code>cantTell</code>になります。ルールが検査したのはその一部だけだからです。
				</dd>
			</dl>
			<p>
				独自の集約を書く規格は、各集約の<code>meta</code>で両方を示し、<code>meta.contributions</code>で検出結果を振り分けます。形は<code>pack.d.ts</code>の<code>StandardRollup</code>が示し、GitHub上のコアの<a href={`${core}/docs/PACKS.md`}>パックのガイド</a>が順を追って説明しています。どれもcore 1.14.0が必要です。
			</p>
			<h3>要件の下のテスト</h3>
			<p>
				規格は、RGAAが各基準の下でテストを判定するように、要件の下でテストを判定できます。その場合、<code>ruleMappedStandard</code>にバージョンごとに3つ目の表<code>tests</code>を渡します。各テストの<code>title</code>と、それが属する<code>requirements</code>です。core 1.16.0以降で、1.18.0から安定版です。
			</p>
			<p>
				するとルールの対応表の行はテストを指定し、<code>asks</code>で、その検出結果が問いにしかならない場所を示せます。<code>asks</code>はテストがある場合だけ読まれます。テストのない規格では何もしないため、<code>definePack</code>はそれを拒否します。
			</p>
			<p>
				集約は引き続き要件ごとに1つで、そのテストのルールをまとめます。各検出結果は不合格にしたテストに数えられます。結果は各テストを、それが属する要件とともに示します。テストのエントリーは、<code>requirement</code>にテストのIDを、<code>criterion</code>にその要件を持ちます（<code>{"{ requirement: '4.2.1', criterion: '4.2' }"}</code>）。
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"requirements: { '1.0': { '4.2': { title: 'Images have a text alternative', wcagSc: ['1.1.1'], tests: ['4.2.1', '4.2.2'] } } },",
					"tests: { '1.0': {",
					"  '4.2.1': { title: 'Each image has an alt attribute', requirements: ['4.2'] },",
					"  '4.2.2': { title: 'Each alternative describes the image', requirements: ['4.2'] }",
					"} },",
					"ruleMap: { '1.0': {",
					"  'img-alt-present': { requirements: ['4.2.1'] },",
					"  'img-alt-quality': { requirements: [], asks: ['4.2.2'] }",
					"} }",
				]}
			/>

			<h3 id="standards-as-data">データとしての規格、ほかの規格を基にした規格</h3>
			<p>
				同じ表は、規格のバージョン、グループ、プロファイル、テキストとあわせて、<code>surea11y-standard/1</code>形式の1つのJSONオブジェクトにできます。<code>@surea11y/core/schemas/standard.schema.json</code>がその形式を記述しているので、どのツールもパックを実行せずに規格を読めます。core 1.16.0以降で、1.18.0から安定版です。
			</p>
			<dl>
				<dt><code>checkStandardData(data)</code></dt>
				<dd>ルールの対応表の行も含めて、データの誤りを列挙します。</dd>
				<dt><code>standardFromData(data, extras)</code></dt>
				<dd>
					データからパックの<code>standard</code>を作ります。<code>extras</code>はデータにないものを加え、データにあるものは置き換えられません。
				</dd>
				<dt><code>standardDataOf(standard)</code></dt>
				<dd>データを返します。</dd>
			</dl>
			<p>
				<a href="#en-301-549-pack">EN 301 549のパック</a>は1.3.0からこの方法で作られています。そのデータが、EN 301 549を基にした規格の出発点になります。
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"const { definePack, standardFromData } = require('@surea11y/core/pack');",
					"const data = require('./standard.json');   // { format: 'surea11y-standard/1', key: 'city', ... }",
					"",
					"module.exports = definePack({ name, version, namespace: 'city', core: '^1.18.0',",
					"  standard: standardFromData(data) });",
				]}
			/>
			<p>
				国の規格には、EN 301 549を基にしたり、その条項を手順に分けたりするものがあります。1つ以上のほかの規格を基にした規格は、保つものと変えるものだけを宣言します。<code>deriveStandard(bases, own)</code>が、基の規格のデータからそれを補います。
			</p>
			<ul>
				<li>
					そのバージョン、要件、テストはそれぞれ何を<code>basedOn</code>にしているかを示します。基にしたもののフィールド、テスト、ルールの対応表の行を受け継ぎます。
				</li>
				<li>独自の行は、受け継いだ行を置き換えたり削除したりします。</li>
				<li>
					基の規格が答えられない<code>basedOn</code>は例外を投げます。そのため、基の規格が変わったときには、派生したパックの結果ではなくテストが失敗します。
				</li>
				<li>
					結果の各エントリーはその要件やテストの<code>basedOn</code>を持つので、手順の結果はその元になった条項を示します。
				</li>
			</ul>
			<p>
				形式と派生のすべての規則は、GitHub上のコアの<a href={`${core}/docs/PACKS.md`}>パックのガイド</a>にあります。
			</p>

			<h3 id="a-pack-built-on-another-pack">別のパックを基にしたパック</h3>
			<p>
				基の規格のパックが独自のルールを持つ場合、それから派生した規格を持つパックは、そのルールをコピーせずに使います。基にするパックを<code>uses</code>で示し、その規格は、コアのルールと同じように、それらのルールをIDで対応付けます。core 1.17.0以降で、1.19.0から安定版なので、パックは<code>^</code>の範囲を宣言できます。
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"const base = require('@acme/pack-base');",
					"",
					"module.exports = definePack({",
					"  name: '@acme/pack-derived', version: '1.0.0', namespace: 'derived', core: '^1.19.0',",
					"  uses: [base],   // the pack itself, as installed (a dependency in package.json)",
					"  standard        // its rule map may name the base's rules, and its profiles run them",
					"});",
				]}
			/>
			<dl>
				<dt>ルールは元の場所にとどまる</dt>
				<dd>
					パックは、コアのルールと同じように別のパックのルールを使います。各ルールが自身のどの要件を確認するかを示し、プロファイルがそれを実行します。ルールを変えることはできません。判定が異なる場合は、その検出結果を独自に対応付けるか、独自のルールを書きます。
				</dd>
				<dt>スキャンは、使うパックと一緒の場合にだけ実行する</dt>
				<dd>
					使うパックは、作成時のバージョンで同じスキャンに含めます（<code>packs: [base, derived]</code>。ページ内では1回の<code>packScript</code>の呼び出し）。そうでない場合、スキャンはそのパックをスキップし、理由を<code>skippedPacks</code>に示し、それを使うパックもスキップします。<code>packScript</code>は例外を投げます。
				</dd>
				<dt>連鎖もできる</dt>
				<dd>
					パックは、ほかのパックを使うパックを使えます。<code>checkPack</code>は、循環、連鎖の中にある1つのパックの2つのバージョン、妥当なパックでないエントリーを拒否します。<code>describePacks</code>は各パックが何を使っているかを列挙します。
				</dd>
				<dt><code>uses</code>がない場合</dt>
				<dd>
					規格が対応付けるのはコアのルールと自身のルールだけです。関係のない2つの規格が必要とするルールは、コアに置くべきものです。
				</dd>
			</dl>
			<p>
				<code>surea11y-pack new &lt;folder&gt; --kind derived --from &lt;base&gt;</code>は、基そのものであるパックを書き出します。実行する場所に基のパックがインストールされていて、その規格がデータ形式である必要があります。書き出すのは次のものです。
			</p>
			<ul>
				<li>
					<code>standard-data.js</code>：基の最新バージョンのすべての要件を、テストとルールの対応表とともに派生させます。各種類の例を添えた空の変更の表を持ちます。
				</li>
				<li>
					<code>index.js</code>：基を使います。
				</li>
				<li>
					コアの<code>^</code>の範囲（<code>^1.20.0</code>）。基は、インストールされたバージョンで依存関係になります。
				</li>
				<li>
					テスト：データが妥当であること、変更しないすべての行が基のものであること、そのプロファイルが基と一緒なら実行され、基がなければスキップされることを確認します。
				</li>
			</ul>
			<p>
				違いはそれぞれページでテストしてください。派生した規格がリンクを外す、不合格を問いにする、理由コードや検出結果を別の場所に振り分ける場合は、基の規格の行では誤った結果になるページと、派生した規格が出す結果を用意します。
			</p>
			<p>
				基のパックの検出結果のフィールドによる振り分けでは、これが最も必要です。そのフィールドは基のパック独自のもので、コアが安定して保つものではありません。それが変わると振り分けは何にも一致せず、検出結果は何の知らせもなく元の行に戻ります。ページのテストなら、代わりに失敗します。
			</p>

			<h3 id="rules">ルール</h3>
			<p>
				ルールはコアのルールモジュールと同じ形です。<code>{"{ id, meta, runInPage }"}</code>に、一部の場合にだけ適用されるときは<code>applicability</code>を加え、同じ<code>ctx</code>を受け取ります。
			</p>
			<p>
				<code>runInPage(ctx)</code>はページ内で実行されます。そのため<code>ctx</code>だけを使い、その外の変数やモジュールは決して使いません。また、読み取りしか行いません。パックのルールはコアのルールの後に実行され、渡されるヘルパーとオプションは読み取り専用です。
			</p>
			<p>
				読み取り専用は決まりであって、サンドボックスではありません。ルールのコードがそれ以上のことをするのを止めるものはありません。信頼できるパックだけを読み込んでください。GitHub上のコアの<a href={`${core}/SECURITY.md`}>セキュリティポリシー</a>を参照してください。
			</p>
			<p>コードがほとんど、またはまったく要らない近道が3つあります。</p>
			<dl>
				<dt>バリアント</dt>
				<dd>
					コアのルールを別の設定で実行します（<code>{"{ id, from: 'contrast-minimum', config: { normalTextRatio: 7 }, meta }"}</code>）。しきい値は0より大きい有限の数を、選択肢は列挙された値のいずれかを取ります。<code>definePack</code>はそれ以外を拒否します。
				</dd>
				<dd>
					別の<code>defaultSeverity</code>（その1つの重大度を保ちます）や独自の<code>severities</code>を与えない限り、コアのルールと同じように検出結果を段階づけます。
				</dd>
				<dt>上書き</dt>
				<dd>
					コアのルールを置き換えます。<code>overrides</code>に列挙し、結果の<code>overriddenBuiltinIds</code>にも示されます。
				</dd>
				<dd>
					コアのルールの段階づけを保つのは、そのルールのレベルが1つだけの場合です。それ以外では、独自の<code>meta.severities</code>を宣言しない限り、検出結果は上書きが返す重大度か、その<code>defaultSeverity</code>になります。
				</dd>
				<dt>そのままのコアのルール</dt>
				<dd>プロファイルや集約にIDを書くだけで済みます。</dd>
			</dl>
			<p>
				ルールの書き方は、GitHub上のコアの<a href={`${core}/docs/RULE_AUTHORING.md`}>ルール作成ガイド</a>にあります。
			</p>
			<p>
				GitHub上のコアの<a href={`${core}/docs/RULE_SETTINGS.md`}>ルール設定の一覧</a>は、コアのルールがバリアントに提供するすべての設定を、デフォルト値、取りうる値、変わる内容とともに示します。<code>getChecksCatalog()</code>は同じものを各ルールの<code>variantSettings</code>として返します。別の規格における要件の版や、WCAGが評価者に委ねる選択は、こうしてコアのコードの上で実行されます。たとえばcore 1.14以降では次のとおりです。
			</p>
			<ul>
				<li>
					<code>contrast-minimum</code>は、ロゴのように見えるテキスト（<code>logoText</code>）、より高いコントラストに切り替えるスイッチがあるページ（<code>contrastSwitch</code>）、セミボールドのテキスト（<code>semiBold</code>）についての選択肢を提供します。
				</li>
				<li>
					<code>valid-lang</code>は、RGAAのようにISO 639のあらゆる言語コードを認める規格のために<code>codes: 'iso639'</code>を提供します。
				</li>
			</ul>

			<h3 id="severity-levels">ルールが重大度を段階づける方法</h3>
			<p>
				ルールは検出結果を段階づけることができ、そのとき各検出結果は自身の<code>severity</code>と、その理由を示す<code>severityBasis</code>を持ちます。レベルは、コアのルールと同じように<code>meta.severities</code>で宣言し、それぞれに<code>when</code>と<code>why</code>とそのメッセージキーを付けます。結果は、検出結果の中で最も高いレベルになります。
			</p>
			<p>
				レベルは、それが対象とする<code>reasonCodes</code>を列挙します。各コードは1つのレベルにだけ属し、ルール自身のコードの1つでなければなりません。<code>definePack</code>はそれ以外を拒否します。<code>meta.severities</code>のないルールは、返す重大度か<code>defaultSeverity</code>の1つの重大度を保ちます。
			</p>
			<p>
				core 1.19向けに書いたパックは、これまでどおりの重大度を報告します。フィールドは、GitHub上のコアの<a href={`${core}/docs/RULE_AUTHORING.md#metaseverities`}>ルール作成ガイド</a>が説明しています。スキャンが報告する内容は、<a href="/results-reports/output-schema/#severity-per-finding">検出結果ごとの重大度</a>を参照してください。
			</p>

			<h3 id="review-steps">人が<code>cantTell</code>を確認する方法</h3>
			<p>
				検出結果を未判定のまま残すことがあるルールは、コアのルールと同じように、人がそれにどう答えるかを理由コードごとに示せます（出力スキーマの<a href="/results-reports/output-schema/#how-to-check">「確認方法」</a>を参照）。検出結果が示す要素から始まるいくつかの手順と、合格の場合と不合格の場合にそれぞれ何が見えるかです。
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"meta.review = {",
					"  GENERIC_LINK_NAME: {",
					"    steps: ['Find the link the report names.', 'Read the text around it.'],",
					"    passWhen: 'The text around the link says where it goes.',",
					"    failWhen: 'Nothing near the link says where it goes, which fails WCAG 2.4.4.'",
					"  }",
					"};",
				]}
			/>
			<p>
				<code>definePack</code>は形を確認します。理由コードごとに1〜6の手順と、空でない<code>passWhen</code>と<code>failWhen</code>が必要です。core 1.14.0以降です。
			</p>
			<p>
				ルールは<code>meta.reasonCodes</code>で理由コードを宣言できます（<code>['GENERIC_LINK_NAME']</code>）。するとルールは、そこで宣言したか<code>runInPage</code>で使うコードにだけ手順を示せるため、書き間違えたコードは拒否されます。この確認のために宣言する価値があります。
			</p>
			<p>
				手順は英語で書きます。core 1.15.0以降は、パックの辞書で翻訳することもできます。<a href="#messages">メッセージと言語</a>を参照してください。
			</p>
			<p>
				手順はページには入りません。<code>engineOptions.packs</code>を指定した<code>runDomRulesInPage</code>が結果に手順を追加します。ページから得た結果には<code>{"addHowToCheck(result, { packs })"}</code>が追加します。
			</p>
			<p>
				バリアントはコアのルールの翻訳済みの手順を持つため、自分の手順は要りません。上書きは、カスタムルールと同じく手順を持ちません。
			</p>
			<p>
				core 1.15.0以降、手順は検出結果が見つけたものを名指しできます。<code>{"{{role|none}}"}</code>は、検出結果の<code>i18n.params</code>または<code>data.details</code>にある<code>role</code>として読まれます。検出結果がないテスト手順のページでは、<code>none</code>として読まれます。<code>definePack</code>は、テキストのないプレースホルダーを拒否します。
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"meta.review = {",
					"  PRESENTATIONAL_ATTRIBUTE_UNSUPPORTED: {",
					"    steps: ['Find the element the report names, and read its {{attributes|aria-* attributes}}.'],",
					"    passWhen: 'The element is only for layout, and {{attributes|the attribute}} can be removed.',",
					"    failWhen: 'The element stands for a control, which role {{role|none}} hides.'",
					"  }",
					"};",
				]}
			/>
			<p>
				ルールは、達成基準のどのファセットをテストするかを<code>meta.coverage.facetsBySc</code>（<code>{"{ '2.4.4': ['link-text-descriptive-evidence'] }"}</code>）で示します。するとその手順は、コアのものと同じように、その達成基準の<a href="/conformance/procedures/">テスト手順</a>に加わります。
			</p>
			<p>
				コアのルールを理由コードで判定する規格は、<code>standard.review</code>で、コアのルールのコードに独自の手順を与えることもできます。その規格のプロファイルだけが問いにする検出結果は、WCAGを名指しするコアの手順の代わりにそれを読みます。
			</p>
			<p>
				core 1.16.0以降、<code>{"howToCheckFor(ruleId, code, locale, { packs, profile })"}</code>は検出結果がなくても同じようにそれを読みます。<code>reviewByVersion</code>は規格のバージョンごとに独自の手順を与えるので、要件を名指しする手順がそのバージョンの番号付けに従えます。
			</p>

			<h3 id="procedures">人がどう評価するか：テスト手順</h3>
			<p>
				コアは、そのルールが評価するすべてのWCAGの達成基準を人が手作業でどう評価するかを、ファセットごとに示しています（<a href="/conformance/procedures/">テスト手順</a>を参照）。core 1.15.0以降、規格パックは自身の要件について同じものを<code>standard.procedures</code>で提供します。手順はバージョンと要件ごとに、それぞれの<code>title</code>とともに、次の4つの形のいずれかで示します。
			</p>
			<DataTable
				label="要件のテスト手順の形"
				rowKey="id"
				columns={[
					{ key: "form", label: "形", width: "38%", wrap: true },
					{ key: "means", label: "意味", wrap: true },
				]}
				rows={procedureFormRows}
			/>
			<CodeBlock
				lang="js"
				lines={[
					"standard: {",
					"  // ...",
					"  procedures: {",
					"    '1.0': {",
					"      '4.2': { title: 'Images have a text alternative', wcag: '1.1.1' },",
					"      '7.1': {",
					"        title: 'Every form has a text version',",
					"        facets: [{",
					"          id: 'text-version',",
					"          label: 'Each form can be had as a text document',",
					"          automation: 'manual',              // full, partial or manual (the default)",
					"          tools: ['keyboard'],               // keyboard, pointer, screen-reader, zoom, contrast-theme, devtools",
					"          steps: ['Find each form on the page.', 'Look next to it for a link to a text version.'],",
					"          passWhen: 'Every form has a text version.',",
					"          failWhen: 'A form has no text version, which fails {{requirement}}.'",
					"        }]",
					"      }",
					"    }",
					"  }",
					"}",
				]}
			/>
			<p>
				手順は、ページ全体について、アクセシビリティの訓練を受けていない人に向けて書いてください。ブラウザー、その開発者ツール、キーボード、必要な場合はスクリーンリーダーを使う1〜8個の短い手順を示します。そのうえで、合格の場合と不合格の場合にそれぞれ何が見えるかを書きます。
			</p>
			<p>
				<code>{"{{requirement}}"}</code>には、規格の名前と、それとして読まれる要件（「City Standard 7.1」）が入ります。
			</p>
			<p>
				<code>surea11y-pack new --kind standard</code>は、各形の例を含む<code>procedures.js</code>を書き出します。すべてのバージョンのすべての要件がその各ファセットについて手順を持つことを確かめるテストも書き出します。WCAGを1対1で再掲する規格は、<code>ruleMappedStandard</code>から、すべての要件について最初の形を得ます。
			</p>
			<p>
				core 1.16.0以降、ファセットは、規格の対応付けがそれが評価するものに振り分けるコアのルールも、その<code>rules</code>と<code>mappedRules</code>に列挙します。そのため、コアのルールだけがチェックするテストが、チェックされていないように見えることはありません。
			</p>
			<p>
				規格の対応表は、ルールをテスト手順の要件より細かいもの（達成基準のテストなど）に結び付けることがあります。その場合は、各ファセットで、その対応付けが使うIDを<code>mappedRequirements</code>に指定します。
			</p>
			<p>規格は次のものも提供できます。</p>
			<dl>
				<dt><code>groups</code></dt>
				<dd>バージョンごとのテーマや章です。</dd>
				<dt><code>relatesTo</code></dt>
				<dd>独自の要件に付け、再掲はせずに関連するWCAGの達成基準を示します。</dd>
				<dt><code>notes</code></dt>
				<dd>あるバージョンのテスト手順を使う前に読み手が知っておくべきことです。</dd>
				<dt><code>lang</code>、<code>translations</code></dt>
				<dd>
					規格自身のテキストは1つの言語<code>lang</code>（デフォルトは英語）で書きます。<code>translations</code>はそれをほかの言語で、翻訳元のテキストをキーにして提供するので、翻訳が元のテキストより長く残ることはありません。
				</dd>
			</dl>
			<p>
				言語を宣言した規格は、コアのテスト手順も含めて最初から最後までそのいずれかの言語で読まれるので、ページに2つの言語が混ざることはありません。<code>packTranslationCoverage(pack)</code>は、各翻訳がどこまでそろっているかを示します。
			</p>
			<p>
				すべてのフィールドと<code>definePack</code>が確認する内容は、GitHub上のコアの<a href={`${core}/docs/PACKS.md#how-a-person-assesses-it-procedures`}>パックのガイド</a>にあります。
			</p>

			<h3 id="messages">メッセージと言語</h3>
			<p>
				ルールが表示する各テキストはキーを持ち、ロケールごとに<code>i18n/&lt;locale&gt;.json</code>に置かれ、パックの<code>dictionaries</code>に列挙されます。<code>engineOptions.locale: 'fr'</code>でのスキャンはフランス語のテキストを表示し、パックに辞書がないロケールでは英語が表示されます。パックのキーは名前空間で始まるパック独自のもので、パックがコアの同梱するロケールのコアのメッセージを変更することはできません。
			</p>
			<p>
				core 1.15.0以降、ルールの手順も同じように、コアの手順が使うキーで翻訳します。ルールの接頭辞（<code>_title</code>を除いた<code>titleKey</code>）、<code>_review_</code>、理由コード、そして<code>{"step<n>"}</code>、<code>pass</code>、<code>fail</code>のいずれかです。
			</p>
			<CodeBlock
				lang="json"
				lines={[
					"{",
					"  \"acmeLinkTextSpecific_review_GENERIC_LINK_NAME_step1\": \"Trouvez le lien que le rapport désigne.\",",
					"  \"acmeLinkTextSpecific_review_GENERIC_LINK_NAME_pass\": \"Le texte autour du lien dit où il mène.\",",
					"  \"acmeLinkTextSpecific_review_GENERIC_LINK_NAME_fail\": \"Rien près du lien ne dit où il mène, ce qui enfreint le critère 2.4.4 des WCAG.\"",
					"}",
				]}
			/>
			<p>
				検出結果の<code>howToCheck</code>とテスト手順は、それらをそのロケールで示し、ロケールにないテキストは英語で示します。
			</p>
			<p>
				core 1.16.0以降、<code>checkPack</code>は、エントリーの一部だけ（手順の一部だけ）を翻訳する辞書を報告します。そうした辞書では、人が2つの言語で手順を読むことになるからです。
			</p>
			<p>
				コアが同梱しないロケール（<code>pt</code>）では、パックの辞書がコアのキーも提供できます。それによって、そこでコアのルールとそのテスト手順が翻訳されます。
			</p>
			<p>
				コアのコードに対する規格独自の手順（<code>standard.review</code>）は、規格の<code>key</code>、<code>_standardReview_</code>、コアのルールのID、理由コード、そして<code>{"step<n>"}</code>、<code>pass</code>、<code>fail</code>のいずれかからなるキーで翻訳します（<code>acme_standardReview_aria-valid-attr-value_ARIA_HASPOPUP_ROLE_MISMATCH_step1</code>）。
			</p>
			<p>
				検出結果がそれを読むのは、辞書がエントリー全体を翻訳している場合だけで、そうでなければ英語を読みます。core 1.18.0から安定版です。
			</p>
			<p>
				これらのキーは規格のバージョンを示しません。キーが翻訳するのは<code>standard.review</code>です。独自の手順でエントリーを置き換えるバージョン（<code>reviewByVersion</code>）は、そこでは英語で読まれ、ほかのバージョンの言葉で読まれることはありません。例外は、IDで翻訳されたテキスト（<code>standard.texts</code>の<code>{"review.<rule>.<CODE>.*"}</code>）です。<code>checkPack</code>は、エントリーをバージョンが置き換えるキーを報告します。
			</p>
			<h3>IDによる翻訳</h3>
			<p>
				<code>standard.texts</code>は、規格をバージョンごとに、各テキストの文言ではなく、それが何であるかで翻訳します（<code>requirements.4.2.title</code>、<code>groups.4.title</code>、<code>review.&lt;rule&gt;.&lt;CODE&gt;.steps</code>）。そのため、同じ文言の2つのテキストを別々に翻訳でき、バージョンはIDを独自の文言で表せます。core 1.16.0以降で、1.18.0から安定版です。
			</p>
			<p>
				キーが<code>texts</code>にあるテキストはそこから、ないテキストは<code>translations</code>から読まれます。そのため、規格は一方から他方へテキストごとに移行できます。
			</p>
			<p>
				キーはIDをドットでつなぎます。そのため<code>definePack</code>は、2つのIDが同じキーになる規格が<code>texts</code>を持つ場合、それを拒否します。<code>facets</code>や<code>replace</code>の部分を含むIDがそれに当たります。
			</p>

			<h3 id="laws">プロファイルが対象とする法律</h3>
			<p>
				プロファイルは、それが対象とする法律を、その規格の<code>standard.laws</code>の1つとして指定できます（<code>law</code>）。すると結果とレポートは、スキャンがどの法律のために実行されたかを示します。core 1.16.0以降で、1.18.0から安定版です。
			</p>
			<p>
				コアがテストするのは規格の要件です。法律は特定するだけで、その内容は記述しません。法律が持つのは、どちらも必須の<code>name</code>と<code>jurisdiction</code>、そして公式のテキストへのリンクである<code>sources</code>（httpsのみ）です。それ以外はありません。core 1.17.0は<code>appliesTo</code>、<code>exemptions</code>、<code>since</code>、<code>enforcement</code>を削除し、それらを拒否します。<code>standard.lawTexts</code>は、法律の名前をIDで翻訳します。
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"laws: {",
					"  'city-public': {",
					"    name: 'City Accessibility Act, section 4',",
					"    jurisdiction: 'DE-BY',                 // 'FR', 'DE-BY', 'EU'…",
						"    sources: [{ title: 'Official journal', url: 'https://example.org/act' }]",
					"  }",
					"},",
					"profiles: { 'city-1.0': { version: '1.0', tags: ['city'], mappedRules: true, law: 'city-public' } }",
				]}
			/>
			<p>
				<strong>coreは、法律が誰に適用されるかを決めることはありません。</strong>法律を示すだけです。
			</p>
			<ul>
				<li>
					結果はプロファイルの法律を<code>engine.law</code>で示します。複数のプロファイルのスキャンでは、すべてのプロファイルが同じ法律に対応する場合だけ示します。<a href="/results-reports/output-schema/">出力スキーマ</a>を参照してください。
				</li>
				<li>
					<a href="/results-reports/html-report/">HTMLレポート</a>は、それをプロファイルの横に表示します。
				</li>
				<li>
					<code>{"listProcedures({ profile })"}</code>は、その法律が求める要件だけを列挙します。
				</li>
				<li>
					<code>describePacks</code>は、各規格の法律を、それを使うプロファイルとともに列挙します。
				</li>
				<li>
					<code>@surea11y/core/pack</code>の<code>lawOf(standard, id, locale)</code>は、法律を、その名前を指定した言語にして返します。
				</li>
			</ul>
			<p>ほかの規格から派生した規格は独自の法律を指定し、それを受け継ぎません。</p>
			<p>
				規格が複数の法律に対応し、ある要件をそのうち一部だけが求めることがあります。その場合、要件はそれらの法律を、<code>standard.procedures</code>のエントリーの<code>laws</code>に列挙します。これはcore 1.20.0以降で安定版です。<code>laws</code>のない要件は、すべての法律が求めます。
			</p>
			<p>
				core 1.18.0以降、法律が要件の<code>laws</code>に含まれないプロファイルや、どの法律にも対応しないプロファイルのもとでは、その要件は列挙も判定もされません。スキャンはその集約を除外し、<code>engine.profileExcludes.requirements</code>に示します。
			</p>

			<h3 id="experimental">実験的なAPI</h3>
			<p>
				コアは一部のAPIを実験的としています。それらはマイナーリリースで変わることがありますが、パッチリリースで変わることはなく、2つのマイナーリリースのうちに安定版になるか削除されます。core 1.20で実験的なものはありません。
			</p>
			<p>
				core 1.20.0は、1.18.0からスキャンが従っている要件の<code>laws</code>を安定版にしました。それを使うパックは<code>^</code>の範囲を宣言できます。
			</p>
			<p>
				core 1.19.0は、1.17.0から実験的だったパックの<code>uses</code>と<code>surea11y-pack new --kind derived</code>を安定版にしました。
			</p>
			<p>core 1.18.0は、1.16.0から実験的だったAPIを安定版にしました。</p>
			<ul>
				<li>データとしての規格</li>
				<li>要件の下のテスト</li>
				<li>
					ほかの規格を基にした規格（<code>deriveStandard</code>と<code>basedOn</code>）
				</li>
				<li>
					IDによる翻訳と<code>reviewByVersion</code>
				</li>
				<li>法律</li>
				<li>
					<code>_standardReview_</code>の辞書のキー
				</li>
				<li>
					<code>skip-link</code>の<code>data.details.lean</code>
				</li>
			</ul>
			<p>実験的とは何を意味するかは法律が示しました。1.17.0では、法律のフィールドが4つ削除されました。</p>
			<p>
				実験的なAPIを使うパックは、次のマイナーで変わる可能性があるため、それ以降のマイナーを含まない<code>core</code>の範囲（<code>'~1.20.0'</code>）を宣言します。<code>checkPack</code>はそれより広い範囲を報告し、次のメジャーも含む範囲（<code>{"'~1.20.0 || ^2.0.0'"}</code>）も報告します。<code>describePacks</code>は各パックが何を使っているかを列挙します。
			</p>
			<p>
				1.18.0が安定版にしたAPIのために<code>~1.16</code>や<code>~1.17</code>を宣言したパックは、core 1.18.0でスキップされ、理由は<code>skippedPacks</code>に示されます。範囲を<code>'^1.18.0'</code>に広げれば、再び実行されます。<a href="#en-301-549-pack">EN 301 549のパック</a>の1.5.0は、そのように範囲を広げました。
			</p>
			<p>
				core 1.17や1.18で書いた派生パックは<code>~1.17.0</code>や<code>~1.18.0</code>を宣言しているため、core 1.19.0でスキップされます。範囲を<code>'^1.19.0'</code>に広げれば、再び実行されます。
			</p>
			<p>
				このページのそれ以外のものはすべて、1.xを通じて安定しています。一覧は、GitHub上のコアの<a href={`${core}/docs/API_STABILITY.md#experimental-may-change-in-a-minor`}>APIの安定性ポリシー</a>にあります。
			</p>

			<h3 id="test-lint-document">テスト、lint、ドキュメント</h3>
			<dl>
				<dt>テスト</dt>
				<dd>
					コア自身のルールのテストが使う<code>@surea11y/core/testing</code>を使います。<code>runa11yCoreOnHtml(html, {"{ engineOptions }"})</code>はHTMLをjsdomでスキャンし、<code>assertRule(result, ruleId, outcome)</code>はルールを確認します。開発用の依存関係としてjsdomが必要です。
				</dd>
				<dd>
					パックがある場合、スキャンはパックのオブジェクトからと、ページが持つ形の両方でパックを実行します。そのため、関数の外の変数を読むルールはテストで失敗します。
				</dd>
				<dt>確認</dt>
				<dd>
					<code>definePack</code>は問題をそれぞれ示して例外を投げるため、パック自身のテストが失敗します。<code>checkPack(pack)</code>は例外を投げずに同じ一覧を返し、インストールされたコアのバージョンも確認します。
				</dd>
				<dd>
					どちらも、スキャンと同じように、規格が持つ表の確認（<code>validate</code>）をコアとパックのルールに対して実行します。<code>wcagVersion</code>のないバージョンや、表にない要件に振り分けた検出結果は、すべてのスキャンでパックがスキップされる代わりに、そこで拒否されます。core 1.14.0以降です。
				</dd>
				<dd>
					core 1.18.0以降は、どちらもスキャンと同じように、パックが使うパックとともにパックを準備します。そして、スキャンがパックをスキップする原因になる次のものを拒否します。
				</dd>
			</dl>
			<ul>
				<li>
					ルールを指定しない、または設定を宣言しないルールを指定する<code>from</code>を持つバリアント。
				</li>
				<li>
					ルールを指定しないプロファイルの<code>rules</code>、<code>severity</code>、<code>exclude.rules</code>、またはレベルではない<code>severity</code>。
				</li>
				<li>
					ルールを指定しない集約の<code>checksIds</code>。
				</li>
				<li>
					理由コードがほかのレベルにも含まれる、またはルールの<code>meta.reasonCodes</code>にない重大度のレベル。
				</li>
				<li>コアの規格の名前を付けた規格。</li>
			</ul>
			<p>
				<code>checkPack</code>は、どのプロファイルにもないプロファイルのフィールド（<code>rules</code>のつもりの<code>rule</code>）も報告します。どのルールも集約も持たず、何も選択しないプロファイルの<code>tags</code>のタグも報告します。パックは読み込まれます。
			</p>
			<dl>
				<dt>lint</dt>
				<dd>
					<code>npm run lint</code>（<code>@surea11y/core/eslint-plugin</code>）は、パックのルールに、コアのルールと同じlintルールを適用します。
				</dd>
				<dt>ドキュメント</dt>
				<dd>
					<code>npm run docs</code>（<code>surea11y-pack docs</code>）は、パックの<code>docs/RULE_CATALOG.md</code>を書き出します。その<code>docs/RULE_EXAMPLES.md</code>のすべての例をChromiumで実行します。<code>CHROMIUM_EXECUTABLE_PATH</code>で別のChromiumビルドを指定できます。<code>--check</code>は、どちらかが古くなっていれば失敗するので、パックのCIで使えます。
				</dd>
			</dl>

			<h3 id="publish">公開する</h3>
			<p>
				生成されたパッケージは<code>private</code>です。ライセンスを選び、<code>package.json</code>で<code>license</code>を設定して<code>private</code>を削除し、<code>npm publish</code>してください。<code>@surea11y/core</code>は<span lang="en">peer dependency</span>のままにし、範囲は<code>core</code>に合わせます。
			</p>
			<p>
				パックが土台にするものはセマンティックバージョニングの対象です。コア1.11向けに書いたパックは、それ以降の1.xのバージョンでも動作し続けます。パックの利用者にとって、ルールのIDとその理由コードはベースラインが保持するものです。名前の変更や削除は、パックのメジャーバージョンでだけ行ってください。
			</p>
			<p>
				空のフォルダーから公開済みのパックまでの完全なガイドは、GitHub上のコアの<a href={`${core}/docs/PACKS.md`}><code>PACKS.md</code></a>にあり、すべてのフィールドは<a href={`${core}/docs/ENGINE_OPTIONS.md#packs--rules-and-standards-from-outside-core`}><code>ENGINE_OPTIONS.md</code></a>のパックのリファレンスにあります。
			</p>
		</>
	);
}
