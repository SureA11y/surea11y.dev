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
	untranslated: l.canonical ? "—（基準・フォールバック用のセット）" : String(l.stillEnglish),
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
		how: <>インストールしたパッケージから読み込みます。ロケールを小文字にして探し（<code>fr-ca</code>、次に<code>fr</code>）、最後は英語です。</>,
	},
	{
		id: "browser",
		who: "ブラウザーで動くコード（Cypressのspec）",
		how: <><code>@surea11y/core/how-to-check</code>の<code>{"applyHowToCheck(result, { en, fr })"}</code>を使い、辞書は<code>@surea11y/core/review/&lt;locale&gt;</code>としてインポートします。</>,
	},
	{
		id: "bundle",
		who: <><code>a11ycore.openReport(result)</code>（ブラウザーバンドル）</>,
		how: <>バンドルの隣から取得するか、<code>{"{ reviewDictionaries }"}</code>として渡します。</>,
	},
];

const localeReasonRows = [
	{ id: "ok", reason: <code>ok</code>, meaning: "指定したとおりの辞書が使われ、その辞書にすべてのキーがそろっています。" },
	{
		id: "primary-subtag",
		reason: <code>primary-subtag</code>,
		meaning: (
			<>
				指定したコードのサブタグに対応する辞書がなかったため、その基本言語が使われました。
				<code>de-DE</code>
				を指定して
				<code>de</code>
				になった場合がこれです。通常の想定どおりの動作で、対処は不要です。大文字・小文字の違いだけならこれには当たらず、
				<code>DE</code>
				は
				<code>ok</code>
				を返します。
			</>
		),
	},
	{
		id: "dictionary-not-loaded",
		reason: <code>dictionary-not-loaded</code>,
		meaning: "プロジェクトとしてはその言語を提供していますが、このエンジンには含まれておらず、別途渡されてもいません。実際には、ロケール用の別ファイルを読み込まずにスタンドアロンのブラウザー用バンドルを使った場合です。",
	},
	{
		id: "unknown-locale",
		reason: <code>unknown-locale</code>,
		meaning: (
			<>
				プロジェクトにその言語の翻訳がまったくないため、英語が使われました。現時点では
				<code>ko</code>
				も
				<code>pt-BR</code>
				もこれに該当します。
			</>
		),
	},
	{
		id: "partial-dictionary",
		reason: <code>partial-dictionary</code>,
		meaning: "辞書は使われましたが一部のキーが（基本言語にもなく）欠けているため、その文字列だけ英語にフォールバックしました。",
	},
];

const dictionaryLocationRows = [
	{ id: "require", how: <code>require('@surea11y/core')</code>, what: "すべてのロケールが組み込み済みです。設定は不要です。" },
	{ id: "binding", how: "バインディング（Playwright、Cypressなど）", what: "すべてのロケールが組み込み済みです。設定は不要です。" },
	{
		id: "browser",
		how: <code>surea11y.browser.js</code>,
		what: (
			<>
				英語のみです。それ以外の言語は、このファイルの後に
				<code>surea11y.i18n.&lt;locale&gt;.js</code>
				を読み込んでください。
			</>
		),
	},
];

export function LocalesContent() {
	return (
		<>
			<p>
				ルールのtitleとdescription、検出箇所のsummaryとhintは、どれもキーによる辞書引きで決まります。言語ごとにハードコードしているものはありません。
			</p>
			<p>
				このページで扱うのは、エンジンが結果やレポートに出力するメッセージの言語です。このドキュメントサイトの日本語訳とは別のものです。エンジンには日本語（<code>ja</code>）の辞書も同梱されており、WCAGの用語はWAICによるWCAG 2.2の日本語訳に従っています。
			</p>

			<h2>現在のロケール対応状況</h2>
			<DataTable
				label="ロケールの対応状況"
				rowKey="id"
				columns={[
					{ key: "locale", label: "ロケール", width: "18%" },
					{ key: "file", label: "ファイル", width: "24%" },
					{ key: "keys", label: "キー数", width: "12%" },
					{ key: "untranslated", label: "未翻訳", wrap: true },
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
				「未翻訳」は、英語のテキストと1文字残らず一致する値の数です。その言語でも同じ語であるのが正しいものは数えません。
			</p>
			<ul>
				<li>フランス語の「<span lang="fr">Orientation</span>」「<span lang="fr">Interruptions</span>」「<span lang="fr">Occurrences</span>」</li>
				<li>ドイツ語の「<span lang="de">Frame</span>」「<span lang="de">Frames</span>」「<span lang="de">Element</span>」「<span lang="de">Scan</span>」</li>
				<li>スペイン語の「<span lang="es">Selector</span>」</li>
			</ul>
			<p>
				こうした語は、照合した英語のテキストとともに一覧に登録され、翻訳済みとして数えられます。英語が変わるとその登録は当てはまらなくなります。その文字列は、誰かが改めて確認するまで未翻訳として数えられます。
			</p>
			<p>この数には、次の2つは表れません。</p>
			<ul>
				<li>訳文の中に残った英単語。これはテキストを読んで見つけるもので、上のロケールには1つも残っていません。</li>
				<li>訳が正確か、その言語で通常使われるアクセシビリティの用語を使っているか。それには、その言語を読める人が必要です。</li>
			</ul>

			<h3 id="reading-coverage-from-the-package">パッケージからカバー率を読み取る</h3>
			<p>
				同じ数値は、インストールしたパッケージに含まれる辞書から実行時に取得できます。ツールやドキュメントサイトは、リポジトリをチェックアウトしなくても表示できます。
			</p>
			<CodeBlock lang="js" lines={coverageSampleLines} />
			<p>ロケールごとの値は次のとおりです。</p>
			<dl>
				<dt><code>total</code></dt>
				<dd>比較の基準となる英語のキーの数です。</dd>
				<dt><code>translated</code></dt>
				<dd>英語と異なる値、または同じであるのが正しいと登録された値の数です。</dd>
				<dt><code>missing</code></dt>
				<dd>欠けているキーの数です。欠けたキーは英語で表示されます。</dd>
				<dt><code>orphaned</code></dt>
				<dd>英語にはないのにそのロケールにあるキーです。</dd>
			</dl>
			<p>
				<code>total - translated</code>が上の「未翻訳」の列で、欠けているキーも含みます。プロファイルが意図してロケールから外したキーは数えません。
			</p>
			<p>
				リポジトリ自体のカバー率レポートとこの関数は1つの実装を共有しているため、結果は常に一致します。レポートはcoreの辞書と各プロファイルの辞書を別々に数えます。この関数は、スキャンで使われる統合済みの辞書を数えます。
			</p>
			<p>
				<code>getLocaleCoverage()</code>はサポート対象のエクスポートです。GitHub上の<a href={`${core}/docs/API_STABILITY.md#extension-points`}><code>API_STABILITY.md</code>の拡張ポイント</a>（英語）を参照してください。
			</p>
			<p>
				ロケールファイルはただのJSONで、キーから翻訳済み文字列へのフラットなマップを<code>en.json</code>と同じキー順で並べたものです。それ以外は何も入っていないので、言語を追加するのに必要なのはテキストの編集だけで、コードに触れることはありません。
			</p>
			<p>
				どのロケールも<code>en.json</code>と同じキーをすべて持っています。この状態を保つのが<code>npm run i18n:sync</code>です。<code>en.json</code>を変更したら実行してください。英語以外のロケールファイルをすべて書き換えて一致させます。
			</p>
			<ul>
				<li>新しいキーを追加します。</li>
				<li><code>en.json</code>からなくなったキーを削除します。</li>
				<li>既存の翻訳はそのまま残します。</li>
			</ul>
			<p>
				追加されたキーには英語のテキストが仮に入り、誰かが置き換えるまでは未翻訳として扱われます。
			</p>

			<h2>ロケールの指定</h2>
			<CodeBlock lang="js" lines={["runDomRulesInPage(url, null, { locale: 'fr' }, null);"]} />
			<p>
				省略した場合のデフォルトは<code>'en'</code>です。どんな文字列でも受け付けます。<strong>認識できないロケールがエラーになることはありません</strong>。
			</p>

			<h2>ロケールの決まり方</h2>
			<p>
				処理は2段階で、この順に行われます。この2つを混同するのがよくある混乱のもとなので、分けて説明します。
			</p>
			<h3>ステップ1：辞書を選ぶ（スキャンごとに1回）</h3>
			<ol>
				<li>指定したコードに一致する辞書を使います。<code>de</code>なら<code>de.json</code>が見つかります。大文字・小文字は区別しません。<code>pt-br</code>、<code>pt-BR</code>、<code>PT-BR</code>のいずれでも<code>pt-BR.json</code>が見つかります。</li>
				<li>見つからなければ、最初の<code>-</code>以降を取り除いて探します。<code>de-DE</code>でも<code>de-AT</code>でも<code>de.json</code>が見つかります。</li>
				<li>それでもなければ英語を使います。</li>
			</ol>
			<p>
				つまり<code>de-DE.json</code>が必要になるのは、オーストリアとドイツでドイツ語の表現を実際に変えたい場合だけです。<code>de.json</code>を用意すれば、ドイツ語のバリエーションはすべてカバーされます。
			</p>
			<h3>ステップ2：文字列ごとに解決する（文字列単位）</h3>
			<p>そのうえで、文字列は指定したコードの辞書から始めて、1つずつ個別に引かれます。</p>
			<ol>
				<li>指定したコードの辞書からそのキーの値を取ります。自分の<code>engineOptions.messages</code>のものが先で、次にエンジンのものです。</li>
				<li>コードにサブタグがあり、そのキーがなければ、基本言語から取ります。ここでも自分のものが先で、次にエンジンのものです。<code>locale: 'de-AT'</code>と<code>{"messages: { 'de-AT': { … one key … } }"}</code>なら、そのキーは自分のもので、ほかの文字列はすべて組み込みのドイツ語です。</li>
				<li>それでもそのキーがなければ、英語の値を取ります。自分の<code>engineOptions.messages.en</code>が先で、次にエンジンのものです。そのため、英語だけで渡したキーはどのロケールでも英語で表示されます。ロケールが英語にフォールバックしたときにも、英語の上書きが適用されます。</li>
				<li>英語にもない場合は、ルール自体が持っているテキストをそのまま使います。組み込みのキーでは起こらないはずですが、独自に作ったキーでは起こりえます。</li>
			</ol>
			<p>
				<strong>結果が空欄や<code>undefined</code>になったり、エラーが投げられたりすることはありません。</strong>翻訳が途中でも、訳がある部分は指定した言語で、次に基本言語で、それ以外はすべて英語で表示されます。
			</p>

			<h2>実際にどのロケールになったかを確認する</h2>
			<p>
				エラーにせず英語にフォールバックするこの仕組みには、1つ欠点があります。<strong>ビルドに含まれていない言語を指定すると、自然な英語が返ってきて、文字列を見てもそのことはわかりません</strong>。そのため、どの結果にも解決の結果が先頭に1度だけ記録されます。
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
				<dd>指定した値で、前後の空白を除去したものです。何も渡さなかった場合や文字列以外を渡した場合は<code>en</code>です。</dd>
				<dt><code>resolved</code></dt>
				<dd>実際に使われた辞書です。</dd>
				<dt><code>reason</code></dt>
				<dd>次の表のいずれかの値です。</dd>
			</dl>
			<DataTable
				label="locale.reasonの値"
				rowKey="id"
				columns={[
					{ key: "reason", label: "reason", width: "26%" },
					{ key: "meaning", label: "意味", wrap: true },
				]}
				rows={localeReasonRows}
			/>
			<p>
				この一覧は今後増えるものとして扱ってください。後のリリースで値が追加されることがあります。必要な値だけを照合し、それ以外はデフォルトの分岐に流すようにしてください。
			</p>
			<p>
				特定の言語が必要なら、CIで確認すべき条件は<code>requested !== resolved</code>です。ただし、これは問題のない<code>primary-subtag</code>の場合にも真になります。基本言語での一致で十分なら、代わりに<code>reason === 'unknown-locale' || reason === 'dictionary-not-loaded'</code>で判定してください。
			</p>
			<p>
				結果の中でのこのフィールドの位置は<a href="/results-reports/output-schema/">出力スキーマ</a>を、何が保証されているかはGitHub上の<a href={`${core}/docs/API_STABILITY.md`}><code>API_STABILITY.md</code></a>（英語）を参照してください。
			</p>

			<h2>辞書の置き場所</h2>
			<p>使える言語は、エンジンの読み込み方によって決まります。</p>
			<DataTable
				label="辞書の出どころ"
				rowKey="id"
				columns={[
					{ key: "how", label: "読み込み方", width: "36%" },
					{ key: "what", label: "使える言語", wrap: true },
				]}
				rows={dictionaryLocationRows}
			/>
			<p>
				バンドルを分けているのは、それを使うすべてのページにネットワーク経由で配信されるうえ、すべての言語を必要とするページはないからです。英語だけを内蔵し、残りを任意にしているので、ほかの言語はダウンロードに含まれません。言語を追加してもバンドルは大きくなりません。
			</p>
			<p>
				各別ファイル<code>surea11y.i18n.&lt;locale&gt;.js</code>の大きさは、置き換える英語のテキストとほぼ同じです（現在310〜390 KB）。ページが読み込むのは使うものだけです。それ以外は何も変わりません。Nodeパッケージとバインディングには影響しません。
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
				ファイルを読み込んでいない言語を指定すると英語になり、<code>engine.locale.reason</code>は<code>dictionary-not-loaded</code>になります。これは、プロジェクトにその言語の翻訳がまったくないことを示す<code>unknown-locale</code>とは別のものです。
			</p>
			<p>
				Nodeでは、同じ別ファイルがモジュールになり、バンドルは必要ありません。<code>require('@surea11y/core/i18n/de')</code>は<code>{"{ locale, messages }"}</code>を返します。<code>locale</code>は<code>'de'</code>、<code>messages</code>はキーからテキストへのフラットなマップです。
			</p>
			<p>
				パックのメッセージはパック自身の辞書にあり、パックがロケールごとに列挙します。パックに辞書がないロケールでは、そのメッセージは英語で表示されます。<a href="/configuration/packs/">パック</a>を参照してください。
			</p>

			<h3 id="review-dictionaries">確認手順の辞書</h3>
			<p>
				判定できなかった検出結果に人がどう答えるかを示す手順（<code>howToCheck</code>）は、同じ5つのロケールについて、専用の辞書にあります。出力スキーマの<a href="/results-reports/output-schema/#how-to-check">確認方法</a>を参照してください。
			</p>
			<p>
				手順がバンドルやページに入らないよう、エンジンの辞書とは分けてあります。手順はスキャンの後にNodeで、またはそれをインポートするコードで追加されます。core 1.14.0以降が必要です。
			</p>
			<DataTable
				label="確認手順の辞書を読むもの"
				rowKey="id"
				columns={[
					{ key: "who", label: "読むもの", width: "40%", wrap: true },
					{ key: "how", label: "方法", wrap: true },
				]}
				rows={reviewDictionaryRows}
			/>
			<p>
				ロケールにない手順は、メッセージと同じく英語で表示されます。パックのルール独自の手順は、そのパックの辞書が翻訳しない限り英語です（core 1.15.0以降）。パックのページの<a href="/configuration/packs/#review-steps">人が<code>cantTell</code>を確認する方法</a>を参照してください。
			</p>
			<p>
				<code>getLocaleCoverage()</code>はこれらの辞書を数えません。手順はキーを持たないので、別のロケールで表示するには、もう一度追加します。
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"const { addHowToCheck } = require('@surea11y/core');",
					"",
					"const inFrench = addHowToCheck(result, { locale: 'fr' });",
				]}
			/>

			<h3 id="procedure-dictionaries">テスト手順の辞書</h3>
			<p>
				確認手順は、コアのテスト手順、つまり人が各達成基準を手作業で評価する方法をもとに書かれています。確認手順の辞書はそこから作られ、core 1.15.0以降で使えます。<a href="/conformance/procedures/">テスト手順</a>を参照してください。
			</p>
			<p>
				テスト手順の辞書（<code>{"@surea11y/core/procedures/<locale>"}</code>）には、次のものが入っています。
			</p>
			<ul>
				<li>一般的な手順</li>
				<li>ツールの名前</li>
				<li>それらから作るページの文言</li>
				<li>WCAGの原則、ガイドライン、達成基準と各ファセットの名前。各言語で公開されているWCAGの翻訳によります。</li>
			</ul>
			<p>
				5つのロケールはどれもすべてのテキストを持つので、テスト手順のページは最初から最後まで1つの言語になります。<code>procedureLanguages()</code>は、各ロケールについてそのことを示します。より少ない言語でしか読めないことがあるパックの規格についても示します。
			</p>

			<h3>辞書を自分で渡す</h3>
			<p>
				<code>engineOptions.messages</code>は<code>{"{ [locale]: { key: value } }"}</code>を受け取ります。組み込みの辞書や別ファイルから読み込んだ辞書よりも優先されます。一部の文字列だけを上書きしたい場合や、社内で独自に管理している言語を使う場合に使います。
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
			<p>渡さなかったキーは通常どおりフォールバックするので、一部だけの上書きでも問題ありません。</p>
			<p>
				地域のコードでも同じです。<code>locale: 'de-AT'</code>で<code>{"messages: { 'de-AT': { … } }"}</code>を渡すと、それらの文字列が上書きされます。残りはドイツ語（自分の<code>messages.de</code>が先で、次に組み込みか別ファイルのドイツ語）から取られ、その後で英語から取られます。ドイツ語がすべてのキーを持っていれば、<code>engine.locale</code>は<code>ok</code>を報告します。
			</p>
			<p>
				ここでもロケールのキーの大文字小文字は問いません。<code>{"messages: { DE: … }"}</code>は<code>locale: 'de'</code>のスキャンが表示するドイツ語を上書きし、その下には組み込みのドイツ語が残ります。
			</p>

			<h2 id="language-specific-matching">言語ごとの照合</h2>
			<p>5つのルールは既知の語句でテキストを判断するため、メッセージに加えて語のリストを持っています。</p>
			<ul>
				<li><code>link-name-quality</code>（「<span lang="en">click here</span>」「こちら」）</li>
				<li><code>heading-quality</code>（「<span lang="en">Untitled</span>」「見出し」）</li>
				<li><code>form-control-label-quality</code>（「<span lang="en">Label</span>」「入力欄」）</li>
				<li><code>page-title-patterns</code>（「<span lang="en">Home</span>」「トップページ」）</li>
				<li><code>media-alternative-transcript-evidence</code>（「<span lang="en">transcript</span>」「文字起こし」）</li>
			</ul>
			<p>
				各リストは<code>en</code>、<code>de</code>、<code>es</code>、<code>fr</code>、<code>ja</code>に対応しています。<code>skip-link</code>ルールも、同じ5つの言語でスキップリンクの表現を認識します。
			</p>
			<p>
				英語は常に確認します。それに加えて、要素自身の言語のリストを確認します。その言語は、最も近い<code>lang</code>属性（ページタイトルの場合は<code>&lt;html&gt;</code>要素のもの）から得ます。
			</p>
			<p>
				すべてのリストをどこでも確認すると、ある言語では一般的な語でも別の言語では実際の名前になる語を検出してしまいます。例えば英語のページの「<span lang="fr">Suite</span>」や「<span lang="fr">Plus</span>」です。すべてのリストを確認するのは、次の場合だけです。
			</p>
			<ul>
				<li>リンクの上の木構造のどこにも<code>lang</code>が宣言されていない場合の<code>link-name-quality</code>。リンクがどの言語でもありうるためです。</li>
				<li>文字起こしを表す語は常に。どの言語でも紛れがなく、ページが別の言語の文字起こしにリンクすることもあるためです。</li>
				<li>エディター、スターターテンプレート、CMSが名前のないページに付ける既定のタイトル（「<span lang="en">Untitled</span>」「<span lang="es">Sin título</span>」「<span lang="de">Ohne Titel</span>」「<span lang="fr">Sans titre</span>」「無題」「<span lang="en">Document</span>」「<span lang="en">Just another WordPress site</span>」）。<code>page-title-patterns</code>は、ページの言語にかかわらず、それらを一般的なタイトルとして読みます。</li>
			</ul>
			<p>
				テキストは最初にNFKC正規化するので、「見出し２」のような全角の形も一致します。
			</p>
			<p>
				<code>page-title-patterns</code>は、タイトルが短すぎるかを判断するとき、中国語、日本語、韓国語の文字を1文字につき2文字として数えます。「お問い合わせ」は6文字で完結したタイトルだからです。
			</p>

			<h2>キーが使われる場所</h2>
			<p>複数のキー名前空間があり、どれも同じ方法で解決されます。</p>
			<dl>
				<dt>ルール単位</dt>
				<dd><code>meta.i18n.titleKey</code>／<code>meta.i18n.descriptionKey</code>。<code>checksResults[]</code>の各エントリーで、ルールの<code>title</code>／<code>description</code>を解決します。</dd>
				<dt>HTMLレポート</dt>
				<dd><code>report_*</code>キーは、<code>@surea11y/core/report</code>が生成するページのラベルです。見出し、表の列、判定結果と重大度の名前、見出し文、ページ送りが該当します。レポートはスキャンで解決されたロケールでこれらを読むため、辞書を翻訳すればレポートも翻訳されます。</dd>
				<dt>複合ルール単位</dt>
				<dd><code>rulesResults[]</code>の各集約の<code>title</code>／<code>description</code>を解決します。達成基準の名前には、各言語で公開されている名称を使います。</dd>
				<dt>検出箇所単位</dt>
				<dd><code>i18n.summaryKey</code>／<code>i18n.hintKey</code>。<code>{"{{placeholder}}"}</code>の埋め込みには<code>i18n.params</code>を使い、検出箇所の<code>summary</code>／<code>hint</code>を解決します。傾きの<code>i18n.whyKey</code>／<code>i18n.cautionKey</code>も同じ方法で、その<code>why</code>と<code>caution</code>を解決します。<a href="/results-reports/output-schema/">出力スキーマ</a>と、下の<a href="#decimals-in-messages">メッセージ中の小数</a>を参照してください。</dd>
				<dt>確認手順</dt>
				<dd><a href="#review-dictionaries">確認手順の辞書</a>の<code>{"<prefix>_review_<CODE>_step<n>"}</code>、<code>_pass</code>、<code>_fail</code>。判定できなかった検出箇所の<code>howToCheck</code>です。</dd>
				<dt>テスト手順</dt>
				<dd><a href="#procedure-dictionaries">テスト手順の辞書</a>の<code>{"wcag_<criterion>_<facet>_step<n>"}</code>、<code>_pass</code>、<code>_fail</code>、<code>{"tool_<id>"}</code>、<code>render_*</code>です。</dd>
			</dl>
			<p>
				ルール、複合ルール、検出箇所のキーは、解決済みのテキストと一緒に結果に含まれます。そのため、保存した結果を、再スキャンせずに別のロケールで表示し直せます。
			</p>

			<h3 id="decimals-in-messages">メッセージ中の小数</h3>
			<p>
				計測値にちなむ名前のパラメーターがあります。名前の末尾が<code>ratio</code>、<code>threshold</code>、<code>Px</code>のもので、<code>ratio</code>、<code>bestRatio</code>、<code>fontSizePx</code>などです。値が小数のとき、メッセージは地域ではなく、その言語の小数点で書きます。
			</p>
			<ul>
				<li>フランス語、ドイツ語、スペイン語では「2,85:1」</li>
				<li>英語と日本語では「2.85:1」</li>
			</ul>
			<p>
				そのため<code>en-ZA</code>は「2.85:1」、<code>fr-CA</code>と<code>de-AT</code>は「2,85:1」と書きます。辞書の文字列に書かれた小数（「4,5:1」）も同じ規則に従います。
			</p>
			<p>
				<code>data.details</code>と<code>metrics</code>は数値のままです。<code>i18n.params</code>は各値を書式化せず、小数点をピリオドにして保ちます（<code>ratio: "2.85"</code>、文字列）。core 1.18.0以降が必要です。
			</p>

			<h2 id="help-with-translations">翻訳への協力</h2>
			<p>
				上の表にまだない言語は、エンジンのメッセージでもこのサイトでも歓迎します。1つの言語をまるごと翻訳しなくても協力できます。翻訳にコードは不要です。エンジンのメッセージは文字列のファイルで、このサイトの各ページは言語ごとに1つのファイルです。
			</p>
			<dl>
				<dt>誤った文章やわかりにくい文章を報告する</dt>
				<dd>読める言語で見つけたら、エンジンのメッセージは<a href="https://github.com/SureA11y/core/issues/new?template=translation.md">エンジンの翻訳Issue</a>で、このサイトのページは<a href="https://github.com/SureA11y/surea11y.dev/issues/new?template=translation.md">サイトの翻訳Issue</a>で報告してください。</dd>
				<dt>言語をレビューする</dt>
				<dd>その言語を母語とし、アクセシビリティの仕事をしている場合は、<a href={`${core}/docs/I18N.md#translation-reviewers`}>翻訳レビュアー</a>に加わってください。エンジンやこのサイトの翻訳にレビューが必要なときに依頼が届きます。</dd>
				<dt>言語をリクエストする</dt>
				<dd>自分で翻訳できなくても、必要な言語は<a href="https://github.com/SureA11y/core/issues/new?template=translation.md">エンジンの翻訳Issue</a>でリクエストしてください。</dd>
				<dt>翻訳する</dt>
				<dd>エンジンのメッセージの手順は<a href={`${core}/docs/I18N.md#adding-your-language`}><span lang="en">Adding your language</span></a>（英語）に、このサイトのページの手順は<a href="https://github.com/SureA11y/surea11y.dev#adding-a-language">サイトのREADME</a>にあります。</dd>
			</dl>
			<p>
				新しい言語は、エンジンでもこのサイトでも、その言語を母語としアクセシビリティの仕事をしている人がレビューしてから取り込みます。レビューでは文法だけでなく、各テキストが英語と同じことを、その言語でページをテストしたり修正したりする人が使う言葉で述べているかを確認します。
			</p>
			<p>
				機械翻訳の下訳から始めてもかまいませんが、その後で人がすべての文字列を英語と照らし合わせて読む必要があります。いくつかの文字列の修正には、このレビューは不要です。
			</p>
			<p>
				翻訳する人と同じくらい、レビューする人も歓迎します。GitHub上の<a href={`${core}/docs/I18N.md#review-by-a-native-speaker`}><span lang="en">Review by a native speaker</span></a>（英語）を参照してください。
			</p>
		</>
	);
}
