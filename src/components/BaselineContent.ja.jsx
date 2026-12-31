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
		to: <><code>LINK_SAME_COLOR_AS_TEXT</code>（周囲のテキストとまったく同じ色のリンク。現在は<code>cantTell</code>）</>,
	},
];

const baselineMoves121 = [
	{
		id: "measured-background",
		rules: <code>contrast-enhanced</code>,
		from: <code>CONTRAST_UNREACHABLE_ANY_BACKGROUND</code>,
		to: <><code>BELOW_THRESHOLD</code>（単純なグラデーションなど、背景を測定できるようになったテキスト）</>,
	},
];

const baselineMoves120 = [
	{
		id: "radiogroup",
		rules: <code>aria-prohibited-children</code>,
		from: <><code>ARIA_PROHIBITED_CHILD</code>、<code>ARIA_PROHIBITED_CHILD_ROLELESS</code></>,
		to: <><code>ARIA_PROHIBITED_CHILD_RADIOGROUP</code>（<code>role="radiogroup"</code>の子のうちradioでないもの。<code>cantTell</code>になります）</>,
	},
];

const baselineMoves118 = [
	{
		id: "marquee",
		rules: <code>deprecated-elements-not-used</code>,
		from: <code>MARQUEE_PAUSE_MECHANISM_UNKNOWN</code>,
		to: <><code>MARQUEE_STOPS_ONLY_ON_HOVER</code>（ポインターが上にある間だけ止まるmarquee）</>,
	},
	{
		id: "placeholder-title",
		rules: <code>page-title-patterns</code>,
		from: <code>titleReview</code>,
		to: <><code>placeholderTitle</code>（<code>undefined</code>や<code>{"{{title}}"}</code>など、タイトルに残ったプレースホルダー）</>,
	},
];

export function BaselineContent() {
	return (
		<>
			<p>
				厳格なCIゲート（「<code>fail</code>の判定結果が1つでもあればビルドを失敗させる」）は、導入の障害になります。完璧ではない既存サイトを初めてスキャンするチームは、既存の違反をすべて直すまで何もリリースできないからです。
			</p>
			<p>
				ベースラインを使えば、チームは「このN件は既知なのでゲートの対象にしない。ただし本当に新しい違反が出たらその時点で失敗させる」と指定できます。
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
				ベースラインファイルはgitにコミットしてください。アクセシビリティの負債を追加で受け入れることが、明示的でレビュー可能な判断になります。新しい違反は件数の静かな変化ではなく、PRでのファイル差分の新しい行として現れます。
			</p>

			<h2>役に立つ場面</h2>
			<dl>
				<dt>既存サイトにスキャンを導入するとき</dt>
				<dd>
					成熟したサイトを初めてスキャンすると、既存の違反が数百件見つかることがあります。それらを一度ベースラインに記録すれば、「まずすべて直す」ことを求めずに、すぐにゲートを有効にできます。
				</dd>
				<dt>減っていく様子が見える段階的な修正</dt>
				<dd>
					違反をまとめて修正し、ときどき<code>--write-baseline</code>でベースラインを再生成します。再生成のたびにエントリーが消え、gitの差分は<em>小さく</em>なっていきます。ファイルが進捗の記録になり、一群の問題を直したPRでは、何が片付いたのかが正確にわかります。
				</dd>
				<dt>自分では管理できないサードパーティーやベンダーのコンテンツ</dt>
				<dd>
					ページに埋め込まれたウィジェット（チャットバブル、広告枠、決済用のiframe）に、自分では直せない既知の違反がある場合です。その検出箇所だけをベースラインに記録するほうが、<code>excludeSelectors</code>でサブツリー全体を除外するより正確です（<a href="/configuration/engine-options/#rule-scoped-excludeselectors">ルール単位の<code>excludeSelectors</code></a>を参照）。周辺のほかの場所や自分のコードに入り込んだ新しい問題は、通常どおりゲートの対象になります。
				</dd>
				<dt>大規模なリファクタリング中のリグレッション防止</dt>
				<dd>
					移行の途中では、一部のルールがしばらく失敗することがあります。その失敗はすでに把握され、多数のPRにわたって修正が進んでいるものです。その既知の集合をベースラインに記録しておけば、ほかのPRが持ち込んだ<em>無関係な</em>新しいリグレッションを検出できます。ゲートを切ったり、全PRをそれで止めたりする必要はありません。
				</dd>
				<dt>新しいルールや、より厳しいルールの段階的な導入</dt>
				<dd>
					コードベースがまだ満たしていないルール、またはWCAGのレベル全体を有効にします。既存の不足をベースラインに記録してすぐにゲートを有効にすれば、残りの課題を別途片付けている間も、そのルールへの<em>新たな</em>違反は入りません。コードベースが準拠するまで待つ必要はありません。
				</dd>
			</dl>

			<h2>照合の仕組み</h2>
			<p>
				検出箇所の構造には、ページ上の位置に左右されない完全な識別子になるものはありません（<a href="/results-reports/output-schema/">出力スキーマ</a>を参照）。<code>selector</code>と<code>structuralPath</code>はどちらもDOM内での要素の位置から導かれます。指摘された要素自体は変わっていなくても、ページのほかの場所で<em>無関係な</em>マークアップが変わるとずれることがあります。
			</p>
			<p>そこで、ベースラインのエントリーの識別子は次のようにしています。</p>
			<CodeBlock lines={["ruleId + reasonCode + html"]} />
			<dl>
				<dt><code>reasonCode</code></dt>
				<dd>
					<code>occurrence.data.details.reasonCode</code>にあるルール固有のコードです。ルールが設定しない場合、または空でない文字列以外を設定した場合は<code>"DEFAULT"</code>になります。
				</dd>
				<dt><code>html</code></dt>
				<dd>検出箇所のouterHTMLのスニペットです。</dd>
			</dl>
			<p>
				位置ではなく内容に基づく識別子です。要素自体のマークアップが変わらない限り、要素がページ内で移動しても（並べ替え、無関係な兄弟要素の追加や削除）一致し続けます。
			</p>
			<p>
				<code>&lt;html&gt;</code>や<code>&lt;body&gt;</code>で報告される、ページそのものについての検出結果では、スニペットは開始タグだけです。そのため、ページの内容を編集しても新しい検出結果にはなりません。例：<a href="/rules/html-lang-attr-present/"><code>html-lang-attr-present</code></a>、<a href="/rules/bypass-blocks-present/"><code>bypass-blocks-present</code></a>、<a href="/rules/landmark-one-main/"><code>landmark-one-main</code></a>。
			</p>

			<h3 id="how-the-snippet-is-compared">スニペットの比較方法</h3>
			<ul>
				<li>
					各タグの属性を名前順に、クラス名を並べ替えたうえで比較します。前回のビルドが<code>src class="a b"</code>と書いたところを今回のビルドが<code>class="b a" src</code>と書いても一致します。比較は照合の時点で行われるので、古いベースラインファイルも同じように一致します。
				</li>
				<li>
					クラス名は、HTMLと同じく、スペース、タブ、改行だけで区切られます。ノーブレークスペースを含む<code>class="a&nbsp;b"</code>は1つのクラスで、<code>class="a b"</code>とは一致しません。
				</li>
				<li>スニペットの長さの上限で切れた開始タグも、残っている範囲で並べ替えられます。</li>
				<li>
					<code>selector</code>もベースラインファイルに記録されますが、差分を読む人のための手がかりにすぎません。<code>html</code>を持つ検出結果の照合には使いません。
				</li>
			</ul>

			<h3 id="when-a-finding-has-no-markup">マークアップのない検出結果</h3>
			<p id="findings-without-markup">
				<code>html</code>のない検出結果は、その<code>selector</code>で識別されます（<code>ruleId + reasonCode + selector</code>）。シャドウルート内の要素では、その前にシャドウホストのセレクターが付きます。<code>output.includeHtml: false</code>でのスキャンや、ルールがマークアップなしで報告する検出箇所が該当します。core 1.18.0以降が必要です。それより前は、1つのルールとコードのすべての不合格が1つのキーを共有し、新しい違反が既知として数えられていました。
			</p>
			<p>
				このキーは位置に基づくので、<strong>セレクターが変わると変わります</strong>。要素の前に無関係な兄弟要素が追加されたり、要素がラッパーで囲まれたりすると、検出結果は新しいものになり、古いエントリーは古くなったものになります。修正した要素の代わりに別の要素が同じ位置で不合格になると、既知として読まれます。できれば、ベースラインを作るときは<code>includeHtml</code>をオンにしておいてください。
			</p>
			<p>
				<code>html</code>も<code>selector</code>もないエントリーは、すべての検出結果をそれ自身のキーで探した後で、そうした検出結果と引き続き一致します。
			</p>

			<h3 id="dynamic-markup">動的なマークアップ</h3>
			<p>
				<strong>既知の制限事項</strong>：<em>要素自体の</em>マークアップに動的な内容（タイムスタンプ、ライブカウンター、ランダムに生成されるID）が含まれる場合、2回のスキャンの間で一致することはありません。<code>html</code>のスニペットが毎回異なるからです。そのルールや要素についてはベースラインは役に立ちません。後述の「代替手段」を参照してください。
			</p>

			<h3 id="counts-frames-and-compact-results">件数、フレーム、コンパクトな結果</h3>
			<p>
				<strong>照合では、有無だけでなく検出箇所の数も数えます。</strong>ページに、<code>ruleId</code>+<code>reasonCode</code>+<code>html</code>がバイト単位で同一になる要素が3つあり（同じ壊れたコンポーネントが3回繰り返されている場合など）、ベースラインにはそのうち1つしか記録されていないとします。新しいスキャンは3つすべてを既知とはせず、既知1件、新規2件と報告します。
			</p>
			<p>
				フレーム横断の結果（<code>runa11yCoreAcrossFrames</code>）でフレーム内にある検出結果は、フレームでも区別されます。そのエントリーにはフレームの<strong>パス</strong>、つまりそのフレームに至るフレーム要素のセレクター（<code>"frame": ["#checkout"]</code>）が記録されます。そのパスのフレームにある検出結果とだけ一致します。
			</p>
			<p>
				ページとフレームにある同じ壊れたコンポーネントは、2つの検出結果です。<code>frame</code>のないエントリーはページ自身のものなので、単一ドキュメントのスキャンから書き出したベースラインは引き続きページと一致します。
			</p>
			<p>
				コンパクトな結果（<code>engineOptions.output.detail: 'findings'</code>。<a href="/results-reports/output-schema/#top-level-result">出力スキーマ</a>を参照）は、それが表す完全な結果として読まれるので、同じように報告されます。
			</p>

			<h3 id="stale-entries">古くなったエントリー</h3>
			<p>
				新しいスキャンのどれとも一致しないベースラインのエントリーは<strong>stale（古い）</strong>として報告されます。その違反が修正されたのかもしれませんし、要素のマークアップが変わったのかもしれません。あるいは、スキャンがそこに届かなかった（別のビューポート、範囲、ルールのセット）のかもしれません。
			</p>
			<p>
				これは情報提供のためだけのもので、ビルドを止めることはありません。staleのエントリーを確認したうえで、ときどき<code>--write-baseline</code>でベースラインを再生成して整理してください。
			</p>

			<h2 id="findings-that-lean-fail">不適合の可能性が高い検出結果</h2>
			<p>
				ベースラインが記録するのは不合格です。判定のつかない検出結果は不合格ではありませんが、いくつかは不合格の方向に傾きます。ページの手がかりが、証明はできないものの不合格を示しているということです。<a href="/results-reports/output-schema/#leans">傾き</a>を参照してください。
			</p>
			<p>
				ビルドはそれらで止めることもできます（<a href="/results-reports/junit-report/#options">JUnit</a>と<a href="/results-reports/sarif-report/#options">SARIF</a>のレポートの<code>leanFailAs</code>）。その場合、不合格と同じように、ページにすでにあるものを受け入れる方法が必要です。ベースラインを作るときに指定してください。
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
				不合格の方向に傾き、<code>leanFailAs</code>のもとでビルドを止める検出結果（<code>@surea11y/core</code>の<code>leaningFailures(result)</code>）には、それぞれ不合格の後に<code>"lean": "fail"</code>の付いたエントリーが作られます。
			</p>
			<CodeBlock
				lang="json"
				lines={[
					'{ "ruleId": "heading-order", "reasonCode": "HEADING_ORDER_SKIPPED_LEVEL", "selector": "html > body > main > h3", "html": "<h3>Details</h3>", "lean": "fail" }',
				]}
			/>
			<p>
				このエントリーは、同じ識別子を持つ、不合格の方向に傾く検出結果とだけ一致します。通常のエントリーは不合格とだけ一致します。
			</p>
			<p>これらのエントリーの働きは次のとおりです。</p>
			<ul>
				<li>
					<code>leanFailAs</code>のもとでは、JUnitは一致した検出結果でビルドを止めません。その<code>&lt;skipped&gt;</code>のメッセージは、既知の不合格の可能性が高いものとして数えます。
				</li>
				<li><code>leanFailAs</code>のもとでは、SARIFは一致した検出結果を<code>warning</code>のままにします。</li>
				<li><code>leanFailAs</code>がなければ、これらのエントリーは何も変えません。</li>
				<li>
					<code>matchBaseline</code>は、staleのものも含めてこれらを集計から外します。ただし<code>{"{ leanFail: true }"}</code>を渡した場合は、<code>leanFail</code>（<code>{"{ total, knownCount, newCount, newOccurrences, staleCount }"}</code>）で照合します。
				</li>
				<li><code>--write-baseline</code>が書き込むのは不合格だけです。</li>
			</ul>
			<p>
				傾きはマイナーリリースで追加されるので、アップグレードによって、ベースラインにない不合格の可能性が高いものが現れることがあります。アップグレードの後は<code>leanFail: true</code>でベースラインを作り直し、差分を確認してください。傾きをどう選び、どう計測しているかは、GitHub上の<a href={`${core}/docs/LEANS.md`}><code>LEANS.md</code></a>に書かれています。
			</p>

			<h2 id="upgrading">アップグレード</h2>
			<p>
				検出結果の識別子には理由コードが含まれ、マイナーリリースで検出結果に新しい理由コードが付くことがあります。理由コードを付けていなかったルール（<code>DEFAULT</code>）が付ける場合や、1つのコードが原因ごとに2つに分かれる場合です。GitHub上の<code>API_STABILITY.md</code>の<a href={`${core}/docs/API_STABILITY.md#finding-identity`}>検出結果の識別子</a>を参照してください。
			</p>
			<p>
				検出結果は同じで、アップグレード前に書いたベースラインも引き続き一致します。移動はそれぞれ<code>src/baseline-moves.json</code>（ルール、古いコード、新しいコード）に記録されます。古いコードのエントリーは、識別子の残りの部分（ルール、マークアップ、フレーム）が同じなら、新しいコードの検出結果と一致します。
			</p>
			<p>
				<code>matchBaseline</code>も、SARIFとJUnitのレポートの<code>baselineEntries</code>オプションも、これを読み取ります。エントリーはまず検出結果自身のコードで探されます。そのため、まったく同じ識別子を持つ別の検出結果があるときに、移動した検出結果に割り当てられることはありません。
			</p>

			<h3 id="moves-by-release">リリースごとの移動</h3>
			<p>
				この表が対象にするのは1つのマイナーリリースです。移動は、それが入ったリリースから次のマイナーリリースまで記録され、次のマイナーリリースで削除されます。1.15、1.16、1.17、1.19で移動した検出結果はありません。1.22では1.21から次のコードが移動します。
			</p>
			<DataTable
				label="1.22で移動した理由コード"
				rowKey="id"
				columns={[
					{ key: "rules", label: "ルール", wrap: true, width: "30%" },
					{ key: "from", label: "古いコード", wrap: true },
					{ key: "to", label: "新しいコード", wrap: true },
				]}
				rows={baselineMoves122}
			/>
			<p>
				これは分割で、別の色で3:1を下回るリンクには古いコードが残ります。この検出結果は不合格ではなくなったので、不合格のベースラインにあるエントリーは古くなります。<code>lean: 'fail'</code>の付いたエントリーは、引き続き一致します。
			</p>
			<p>1.21では1.20から次のコードが移動し、1.22でそれが削除されました。</p>
			<DataTable
				label="1.21で移動した理由コード"
				rowKey="id"
				columns={[
					{ key: "rules", label: "ルール", wrap: true, width: "30%" },
					{ key: "from", label: "古いコード", wrap: true },
					{ key: "to", label: "新しいコード", wrap: true },
				]}
				rows={baselineMoves121}
			/>
			<p>
				これは分割で、背景を引き続き測定できない場合は古いコードが残ります。1.20で書いたベースラインは、これについて1.21.xでは引き続き一致しますが、1.22では一致しません。
			</p>
			<p>1.20では1.19から次のコードが移動し、1.21でそれらが削除されました。</p>
			<DataTable
				label="1.20で移動した理由コード"
				rowKey="id"
				columns={[
					{ key: "rules", label: "ルール", wrap: true, width: "30%" },
					{ key: "from", label: "古いコード", wrap: true },
					{ key: "to", label: "新しいコード", wrap: true },
				]}
				rows={baselineMoves120}
			/>
			<p>
				どちらも分割で、古いコードはほかのすべてのコンテナーの子に残ります。1.19で書いたベースラインは、これらについて1.20.xでは引き続き一致しますが、1.21では一致しません。
			</p>
			<p>1.18では1.17から次のコードが移動し、1.19でそれらが削除されました。</p>
			<DataTable
				label="1.18で移動した理由コード"
				rowKey="id"
				columns={[
					{ key: "rules", label: "ルール", wrap: true, width: "30%" },
					{ key: "from", label: "古いコード", wrap: true },
					{ key: "to", label: "新しいコード", wrap: true },
				]}
				rows={baselineMoves118}
			/>
			<p>
				どちらも分割で、古いコードはルールのほかの検出結果に残ります。そのため、1.17で書いたベースラインは、これらについて1.18.xでは引き続き一致しますが、1.19では一致しません。1.19に移る前に、1.18.xのもとで下記の方法で最新にしてください。
			</p>
			<p>1.14では1.13から次のコードが移動し、1.15でそれらが削除されました。</p>
			<DataTable
				label="1.14で移動した理由コード"
				rowKey="id"
				columns={[
					{ key: "rules", label: "ルール", wrap: true, width: "45%" },
					{ key: "from", label: "古いコード", wrap: true },
					{ key: "to", label: "新しいコード", wrap: true },
				]}
				rows={baselineMoves}
			/>
			<p>
				そのため、1.13で書いたベースラインは、これらについて1.14.xでは引き続き一致しますが、1.15では一致しません。1.15では、古いコードのエントリーは古くなったものになり、その検出結果は新しいものになります。そうしたベースラインは、1.15に移る前に1.14.xのもとで下記の方法で最新にしてください。1.15の<code>migrateBaselineEntries</code>は、これらの移動を知りません。1.14で書いたベースラインは、1.15、1.16、1.17でも引き続き一致します。
			</p>

			<h3 id="bringing-a-baseline-up-to-date">ベースラインを最新にする</h3>
			<p>
				アップグレードの後に<code>--write-baseline</code>（または<code>buildBaselineEntries</code>）でベースラインを再生成すると、すべての検出結果が現在のコードで書き込まれ、表は不要になります。ただし、アップグレードで新たに報告されるようになった検出結果もすべて受け入れてしまうので、差分を確認してください。
			</p>
			<p>
				新しいものを受け入れずにコードだけを更新するには、<code>@surea11y/core/baseline</code>の<code>migrateBaselineEntries</code>でファイルを書き換えます。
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
				この関数は、移動したエントリーを新しいコードにし、それ以外のエントリーはそのままにしたコピーを返します。結果を渡さない場合は、検出結果がなくてもわかる移動だけを書き換えます。ルールがもう出さず、1つの新しいコードに移ったもの（<code>img-alt-present</code>の<code>DEFAULT</code>）がそれに当たり、分割は対象外です。
			</p>

			<h3 id="when-an-outcome-changes">判定結果が変わったとき</h3>
			<p>
				アップグレードで判定結果が変わった検出結果は別の話です。確認を求めていたものを不合格にするルールや、不合格にしていたものについて確認を求めるルールは、ベースラインになかった検出結果を出したり、あった検出結果を出さなくなったりします。その理由は<a href={`${core}/CHANGELOG.md`}>変更履歴</a>に書かれています。
			</p>
			<p>
				不合格に傾かなくなった検出結果も同じです。1.18では、<a href="/rules/aria-prohibited-attr/"><code>aria-prohibited-attr</code></a>が<code>&lt;p&gt;</code>、<code>&lt;strong&gt;</code>、<code>&lt;time&gt;</code>などの要素をそのロールで判断します。そのため<code>&lt;p aria-label&gt;</code>は、不合格に傾く<code>ARIA_ATTR_PROHIBITED_ROLELESS_NEEDS_REVIEW</code>ではなく、傾きのない<code>ARIA_ATTR_PROHIBITED</code>になります。これについて<code>leanFail: true</code>で書いたエントリーは、1.18では古くなったものになります。
			</p>

			<h2 id="several-profiles">複数のプロファイルでのスキャン</h2>
			<p>
				<a href="/configuration/engine-options/#several-profiles">複数のプロファイル</a>での結果（<code>engineOptions.profile</code>をリストで指定。core 1.15.0以降）は、各検出結果を1回だけ挙げます。それぞれのプロファイルがその検出結果をどう判定するかは<code>verdicts</code>に示されます。
			</p>
			<p>
				ベースラインのエントリーは、ルール、理由コード、マークアップで特定される検出結果です。そのため1つのエントリーがすべてのプロファイルでその検出結果をカバーし、1つのプロファイルでのスキャンから書いたベースラインも、複数のプロファイルでのスキャンの同じ検出結果に引き続き一致します。
			</p>

			<h2 id="scanning-at-several-viewport-widths">複数のビューポート幅でのスキャン</h2>
			<p>
				ベースラインのエントリーはビューポートを記録せず、照合にも使いません。同じ要素の同じ欠陥は、どの幅でも一致します。これは、検出結果がレイアウトに左右されないページに適しています。
			</p>
			<p>
				<a href="/rules/text-spacing-content-loss/"><code>text-spacing-content-loss</code></a>や<a href="/rules/target-size-minimum/"><code>target-size-minimum</code></a>のようにレイアウトに依存するルールは、ある幅では<code>fail</code>になり、別の幅ではならないことがあります。複数の幅でスキャンするページでは、<strong>幅ごとに1つのベースライン</strong>を用意してください（<code>a11y-baseline-390.json</code>、<code>a11y-baseline-1280.json</code>）。
			</p>
			<p>
				すべての幅から書き出した1つのベースラインでも、ゲートは正しく機能します。検出結果が新規になるのは、どのエントリーにも一致しない場合だけだからです。ただしその場合、各実行がほかの幅の検出結果をstale（古い）として報告するため、staleの件数から何が修正されたかを読み取れなくなります。
			</p>

			<h2 id="file-format">ファイル形式</h2>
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
				<code>--baseline &lt;path&gt;</code>は、<code>{"{ version: 1, entries: [...] }"}</code>の形でないファイルを、終了コード2の明確なエラーで拒否します。古い形式や別の形式だと推測することはしません。<code>@surea11y/cli</code> 1.6.0以降は、エントリーとして成り立たないエントリーを含むファイルも、スキャンの前に、ファイルとエントリーを示して拒否します。
			</p>
			<p>
				<code>matchBaseline</code>と、SARIFおよびJUnitのレポーターの<code>baselineEntries</code>オプションは、保存したままのファイル（それを<code>JSON.parse</code>したもの）か、その<code>entries</code>リストを受け取ります。<code>null</code>やベースラインなしはエントリーを持たないので、すべての不合格が新しいものになります。
			</p>
			<p>
				それ以外の値は<code>code: 'INVALID_BASELINE'</code>の<code>TypeError</code>を投げます（core 1.16.0以降。それより前のバージョンは空のベースラインとして読み、何の知らせもなくすべての不合格を新しいものにしていました）。メッセージは何が誤っているかを示します。
			</p>
			<ul>
				<li>文字列、または<code>entries</code>リストを持たないオブジェクト</li>
				<li>オブジェクトでないエントリー、または<code>ruleId</code>のないエントリー</li>
				<li>文字列でも<code>null</code>でもない<code>reasonCode</code>・<code>selector</code>・<code>html</code></li>
				<li>文字列のリストでない<code>frame</code></li>
			</ul>
			<p>
				<code>migrateBaselineEntries</code>も同じように確認します。
			</p>

			<h2 id="incomplete-scan">完了しなかったスキャン</h2>
			<p>
				選択したものをすべてチェックしなかったスキャンは、新しいものが見つからなかったとは言えません。時間の予算（<code>engineOptions.timeBudgetMs</code>。<a href="/configuration/engine-options/#a-time-budget-timebudgetms">エンジンオプション</a>を参照）は、すべてのルールの実行前に尽きることがあります。その場合、<code>matchBaseline</code>は戻り値に<code>{"incomplete: { notRun }"}</code>、つまり実行されなかったルールのIDを加えます。
			</p>
			<p>
				<code>newCount</code>を読むゲートは、SARIFとJUnitのレポーターと同じく（実行されなかったルールごとにエラー）、<code>incomplete</code>でも失敗させる必要があります。そのようなスキャンからベースラインを書かないでください。実行されなかったルールの不合格が1つも記録されません。
			</p>

			<h3 id="capped-results">上限がかかった結果</h3>
			<p>
				<code>engineOptions.output.maxOccurrencesPerRule</code>で上限がかかった結果（<a href="/results-reports/output-schema/#occurrence-cap">出力スキーマ</a>を参照）は、各ルールの検出箇所の一部しか列挙しません。完全なベースラインは作れません。省かれた不合格にはエントリーができず、以後のスキャンのたびに新しいものとして見つかります。
			</p>
			<p>
				<code>buildBaselineEntries</code>は、そうした結果や、時間の予算で打ち切られた結果を渡されると警告します。ベースラインは上限なしのスキャンから書いてください。
			</p>
			<p>
				ベースラインと照合するとき、上限で省かれた不合格はエントリーと比べられないので、新しいものとして数えられます。<code>matchBaseline</code>はそれを<code>totalFail</code>と<code>newCount</code>に加え、その数を<code>incomplete.occurrencesOmitted</code>に示します。
			</p>
			<p>
				<code>leanFail: true</code>では、不合格に傾き、上限で省かれた検出結果も同じように新しいものとして数えられます。<code>leanFail</code>はそれを自身の<code>total</code>と<code>newCount</code>に加え、<code>incomplete.occurrencesOmittedLeaningFail</code>がその数を示します。そのとき、それらが一致したはずのエントリーが古くなったものとして数えられることがあります。
			</p>

			<h2><code>--json</code>との併用</h2>
			<p>
				<code>--baseline</code>または<code>--write-baseline</code>を<code>--json</code>と一緒に使うと、出力されるオブジェクトには通常のエンジンの結果と並んで<code>baseline</code>キーが追加されます。これはCLIの出力だけのもので、出力スキーマで説明しているエンジン自体の結果の契約には含まれません。
			</p>
			<ul>
				<li>
					<code>--write-baseline</code>
					：
					<code>{'{ mode: "write", path, entries: <number written> }'}</code>
				</li>
				<li>
					<code>--baseline</code>
					：
					<code>
						{'{ mode: "check", totalFail, knownCount, newCount, staleCount, newOccurrences: [...] }'}
					</code>
				</li>
			</ul>

			<h2>代替手段：2回のスキャンの差分を自分で取る</h2>
			<p>
				お使いのページがこのモデルに合わないこともあります。指摘される要素自体に動的な内容が多い場合です。そのときは、2回分の<code>--json</code>の完全な出力の差分を自分で取る方法がいつでも使えます。GitHub上の<a href={`${core}/docs/INTEGRATION.md#ci-gating-a-build-on-the-result`}><code>INTEGRATION.md</code></a>を参照してください。識別や照合のロジックを完全に制御できる代わりに、それを自分で書く必要があります。
			</p>
		</>
	);
}
