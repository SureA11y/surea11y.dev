import React from "react";
import { DataTable } from "./design-system/data/DataTable.jsx";

const core = "https://github.com/SureA11y/core/blob/main";

const remedyRows = [
	{
		id: "interaction",
		situation: "クリック、ホバー、データの読み込みの後にしか現れないコンテンツがある",
		remedy: "自分でページをその状態にしてからスキャンします。重要な状態ごとにスキャンしてください。",
	},
	{
		id: "layout",
		situation: "チェックにレイアウトが必要（ターゲットサイズ、テキスト間隔、テキストの下に描画されているものに対するコントラスト）",
		remedy: (
			<>
				本物のブラウザーでスキャンします。jsdomにはレイアウトがないため（結果の<code>engine.environment.layout</code>は<code>false</code>）、これらのルールはそこでは計測できる範囲が狭まるか、<code>notApplicable</code>を報告します。詳しくは以下の各節のとおりです。
			</>
		),
	},
	{
		id: "keyboard",
		situation: "キーボードトラップのような、キーボード操作に関する要件がある",
		remedy: "キーボードでテストします。どのスキャンもこれをカバーしません。",
	},
	{
		id: "canttell",
		situation: (
			<>
				結果が<code>cantTell</code>である
			</>
		),
		remedy: (
			<>
				出現箇所の<code>howToCheck</code>の手順に従って、人が判断します。<code>uncertainty</code>は何が足りなかったかを、<code>lean</code>はページの手がかりがどちらを示しているかを表します（<a href="/results-reports/output-schema/#how-to-check">出力スキーマ</a>を参照）。
			</>
		),
	},
	{
		id: "responsive",
		situation: "ページがレスポンシブである",
		remedy: "必要な幅ごとにスキャンします。",
	},
	{
		id: "differ",
		situation: "同じページの2回の実行結果が異なる",
		remedy: (
			<>
				<code>engine.version</code>と<code>engine.environment</code>（ビューポート、まだ読み込み中のフォントや画像）を比べ、スキャンの間にページを再読み込みします。
			</>
		),
	},
	{
		id: "no-failures",
		situation: "スキャンで不合格が報告されない",
		remedy: (
			<>
				それは適合性の主張ではありません。<a href="/conformance/wcag-mapping/">WCAG適合性との対応</a>を参照してください。
			</>
		),
	},
];

export function KnownLimitationsContent() {
	return (
		<>
			<p>
				エンジンが評価しないもの、スキャンを実行する場所（jsdom、ブラウザー、ページ自身のスクリプト）に左右されるもの、人によるレビューが必要なものをまとめています。問題のない結果を信頼する前にお読みください。
			</p>
			<p>
				設計上の判断である項目には、それぞれ理由を添えています。どの項目も、スキャンで確定できないことと、対処法があればその対処法を示します。
			</p>

			<h2>対処法</h2>
			<DataTable
				label="制限ごとの対処法"
				rowKey="id"
				columns={[
					{ key: "situation", label: "こういうとき", width: "40%" },
					{ key: "remedy", label: "こうします" },
				]}
				rows={remedyRows}
			/>
			<p>理由は以下の各節で説明します。</p>

			<h2 id="outside-what-one-scan-can-see">1回のスキャンで見えないもの</h2>
			<p>
				スキャンは、ページを1つの時点、1つの状態、1つのビューポートで読みます。読むのはDOM、その計算済みスタイル、そして本物のブラウザーではレイアウトです。人がするようにページを使うことはありません。キーボードで移動したり、メニューを開いたり、データを待ったり、サイズを変えたりはしません。
			</p>
			<p>
				ブラウザーでは、いくつかのルールが確認の間だけ要素にフォーカスを当てたりスタイルシートを追加したりして、元に戻します。<a href="#rules-that-change-the-page">ブラウザーでページを変えるチェック</a>を参照してください。
			</p>
			<p>
				ここに挙げる項目には時間をかけた操作が必要なので、ルールを追加しても解決できません。操作のテストか人が必要です。
			</p>
			<dl>
				<dt>キーボードトラップの検出（WCAG 2.1.2）</dt>
				<dd>
					ページ内でフォーカスを動かし、どこに移るかを観察する必要があり、DOMを1度読むだけではできません。静的なマークアップで代わりになるものはありません。
				</dd>
				<dd>
					実現できそうな手法は検討済みですが、実装はしていません。GitHub上の<a href={`${core}/docs/ACT_RULE_MAPPING.md#keyboard-trap-detection-scoping-notes`}><code>ACT_RULE_MAPPING.md</code></a>のキーボードトラップの節を参照してください。スキャンはユーザー操作や、それによって生じる状態をたどりません。ページを一時的に変更するチェックのどれも、トラップの検出のようにページ内でフォーカスを動かしていくことはありません。
				</dd>

				<dt>ページの拡大（WCAG 1.4.4、1.4.10）</dt>
				<dd>
					エンジンはページを拡大せず、ビューポートのサイズも変えません。<code>reflow-horizontal-scroll</code>と<code>resize-text-content-loss</code>は、幅320と640 CSSピクセルでレイアウトされたページを、その幅でスキャンしたときにだけ測ります。<a href="#reflow">リフロー</a>と<a href="#resize-text">テキストのサイズ変更</a>を参照してください。そこでコンテンツや機能が失われるかどうかは、引き続き人が判断します。
				</dd>

				<dt>動的な状態／操作後の状態</dt>
				<dd>
					クリック、ホバー、非同期のデータ読み込みの後にしか存在しないものは、ページの<em>現在の</em>DOMをスキャンしても見えません。モーダルの中身、ドロップダウンの選択肢、フォームのバリデーションエラーのメッセージなどです。
				</dd>
				<dd>
					フレームワークがそれを最初からレンダリングしていれば、画面外や<code>hidden</code>でもスキャンできます。操作後にしか存在しない場合は、スキャン前に自分でその操作を行ってください。ボタンをクリックし、<em>その後で</em>スキャンします。
				</dd>
				<dd>
					開いた状態をスキャンして確認できるのはその中身です。キーボードやスクリーンリーダーの利用者がそれを開き、使い、閉じられるかどうかは確認できません。
				</dd>
			</dl>

			<h2>環境による制限：実行方法によって変わるもの</h2>
			<p>
				スキャンで測れるものは、実行する場所によって変わります。Node上のjsdom、本物のブラウザー、CLIのいずれかです。この節ではそのすべてに関わることを扱い、続く各節でjsdom、ブラウザー、コントラスト、ページ自身のスクリプト、シャドウDOMを扱います。
			</p>

			<h3>jsdomにはレイアウトエンジンがありません</h3>
			<p>
				Node上で動き、本物のブラウザーを使わないjsdomには、CSSのレイアウトがありません。実際のジオメトリが必要なルールは、素のjsdomでは推測せずに<code>notApplicable</code>を報告します。特に<code>target-size-minimum</code>（WCAG 2.5.8）は、実際の<code>getBoundingClientRect()</code>を必要とします。
			</p>
			<p>
				これらのルールで実際の結果を得るには、PuppeteerやPlaywrightを使って本物のブラウザーで実行してください。方法は、GitHub上の<a href={`${core}/docs/INTEGRATION.md`}><code>INTEGRATION.md</code></a>のパターン2にあります。
			</p>

			<h3>静的なマークアップと、ハイドレーション後のライブなページ</h3>
			<p>
				ルールのロジックは、渡されたDOMを評価します。jsdomでパースした静的なHTML（パターン1）でも、読み込みとハイドレーションが済んだブラウザーのタブ（パターン2。<a href={`${core}/docs/INTEGRATION.md`}><code>INTEGRATION.md</code></a>を参照）でもかまいません。
			</p>
			<p>
				ただしCLIの<code>npx @surea11y/cli scan &lt;url&gt;</code>は、JavaScriptを実行せずに静的なHTMLだけを取得します。<a href="https://github.com/SureA11y/cli/blob/main/docs/CLI.md">CLIのドキュメント</a>を参照してください。
			</p>
			<p>
				フレームワークのウィジェットには、クライアントのJavaScriptが同期する前の状態で、サーバーレンダリングしたマークアップを出すものがあります。たとえば<code>&lt;input type="checkbox" aria-checked="true"&gt;</code>を出しておき、ハイドレーション時にクライアントのコードがネイティブの<code>checked</code>プロパティをそれに合わせます。ごく一般的で、まったく正当なパターンです。
			</p>
			<p>
				CLIのスキャンには、ハイドレーション前のマークアップしか見えません。読み込まれたブラウザーのタブ内のスキャンには、ハイドレーション後の状態が見えます。まさにこの種の要素について、ルールの正しさとは無関係な理由で両者の結果が食い違うことがあります。
			</p>
			<p>
				<code>aria-checked-state-mismatch</code>を確定的な<code>fail</code>ではなく<code>manual</code>／<code>cantTell</code>までに抑えているのはそのためです。こうしたチェックでライブDOMの正確さが必要なら、静的に取得するCLIではなく、パターン2で読み込み済みのページに対してライブラリを実行してください。
			</p>

			<h3>テキストが折り返すかどうかにはレイアウトが必要です</h3>
			<p>
				そのため、折り返さないテキストに対するテキスト間隔の検出結果は、レビュー対象として報告されます。WCAG 1.4.12とその元になっているACTルールは、ソフトな折り返し位置を含むテキストにだけ適用されますが、静的なスキャンではそれを確定できません。
			</p>
			<p>
				<code>avoid-inline-spacing</code>はデフォルトでテキストが折り返すものとして扱うので、基準値を下回る値を強制するふつうのケースは引き続き不合格になります。レイアウトなしでも<em>見て取れる</em>理由で折り返しがありえない場合は、代わりに<code>cantTell</code>を報告します。
			</p>
			<ul>
				<li>テキストの折り返しが禁止されている</li>
				<li>横スクロールする祖先の中にある固定幅の要素</li>
			</ul>
			<p>それ以外の理由で折り返さないテキストは、引き続き不合格として報告されます。</p>

			<h3>レイアウトは、1つのビューポートで、その時点のフォントを使って計測されます</h3>
			<p>
				ブラウザーが描画する内容を計測するルールの結果は、ページをスキャンしたビューポートでのみ成り立ちます。
			</p>
			<ul>
				<li>
					<a href="/rules/text-spacing-content-loss/"><code>text-spacing-content-loss</code></a>
				</li>
				<li>
					<a href="/rules/target-size-minimum/"><code>target-size-minimum</code></a>
				</li>
				<li>
					<a href="/rules/reflow-horizontal-scroll/"><code>reflow-horizontal-scroll</code></a>
				</li>
				<li>
					<a href="/rules/resize-text-content-loss/"><code>resize-text-content-loss</code></a>
				</li>
				<li>
					<a href="/rules/skip-link/"><code>skip-link</code></a>
				</li>
			</ul>
			<p>
				レスポンシブなページは、ある幅ではテキストを切ったりターゲットを小さくしたりしても、別の幅ではそうしないことがあります。Webフォントの読み込み前に計測したテキストは、幅が異なります。
			</p>
			<p>
				結果はその両方を<code>engine.environment</code>に記録します（<a href="/results-reports/output-schema/">出力スキーマ</a>を参照）。これらのルールの検出結果は、ビューポートを繰り返し記録したうえで、何を計測したかを示します。テキストが端からどれだけはみ出したか、ターゲットの大きさと隣のターゲットとの近さです。そのため、実行によって異なる検出結果を、その条件までたどることができます。
			</p>
			<p>
				必要な幅ごとにスキャンし、スキャンの前にページが落ち着くのを待ってください。<code>waitForPageReady()</code>はloadイベント、Webフォント、画像を待ちます。スキャンの前に呼び出す方法は、GitHub上の<a href={`${core}/docs/INTEGRATION.md#waiting-for-the-page-before-a-scan`}><code>INTEGRATION.md</code></a>にあります。結果には、フォントや画像がまだ読み込み中だったかどうかが<code>engine.environment</code>に記録されます。
			</p>

			<h3>別のオリジンのスタイルシートは、ページからは読み取れません</h3>
			<p>
				ページのスクリプトは、CDNやフォントサービスなど別のオリジンが配信するスタイルシートのルールを列挙できません。そのため<code>css-orientation-lock</code>はそれについて確認を求め（<code>STYLESHEETS_NOT_READABLE</code>）、<code>css-hidden-focus</code>と<code>css-focus-indicator-suppressed</code>はその中のフォーカスのルールを見られません。
			</p>
			<p>
				そのテキストを<code>engineOptions.styleSheetTexts</code>で渡してください。<code>preloadStyleSheets()</code>はサーバーが共有しているもの（CORS）を取得します。ブラウザーを操作するツールなら、それ以外のものもページの外から取得できます。GitHub上の<a href={`${core}/docs/INTEGRATION.md#style-sheets-from-another-origin`}><code>INTEGRATION.md</code></a>を参照してください。
			</p>

			<h3>非表示のコンテンツはデフォルトで対象外です</h3>
			<p>
				次のものは<strong>デフォルトでルールの評価対象から除外されます</strong>。
			</p>
			<ul>
				<li>
					<code>&lt;dialog&gt;</code>など、デフォルトのUAスタイルシートで非表示になる要素（<code>open</code>属性がなく、仕様上<code>display: none</code>）
				</li>
				<li>
					<code>display:none</code>、<code>visibility:hidden</code>、<code>[hidden]</code>、閉じた<code>&lt;details&gt;</code>で非表示になっているその他のサブツリー
				</li>
				<li>
					<code>[inert]</code>のサブツリー。描画はされるので、コントラストやテキスト間隔など見た目に関するルールは引き続き判定します。
				</li>
			</ul>
			<p>
				これは見落としではなく意図的なデフォルトです（<code>engineOptions.includeHiddenElements: false</code>）。非表示のコンテンツは表示されるまで支援技術からもキーボードからも到達できないので、その中のマークアップの欠陥をデフォルトで指摘すると、多くの場合ノイズになります。
			</p>
			<p>
				それでも非表示／折りたたまれたサブツリーを評価したい場合は、<code>engineOptions.includeHiddenElements: true</code>を設定してください。たとえば、ダイアログが開かれる前に壊れたARIAのID参照を見つけたい場合です。このオプションと、対象になる非表示の仕組みの詳細は<a href="/configuration/engine-options/">エンジンオプション</a>を参照してください。
			</p>

			<h3>
				非表示のコンテンツを指す<code>aria-details</code>は報告されません
			</h3>
			<p>
				<a href="/rules/aria-valid-attr-value/"><code>aria-valid-attr-value</code></a>は、IDが要素を指していることは確認しますが、その要素が表示されていることは確認しません。
			</p>
			<p>
				Chromiumは、要素が非表示の間はその関係をアクセシビリティツリーから外し、表示されると戻します。そのため、必要に応じて開く詳細は開いたときに読み上げられ、WCAGもそれ以上は求めていません。支援技術が受け取るとおりに関係を確認するには、詳細を表示した状態でページをスキャンしてください。
			</p>

			<h3>モーダルダイアログが開いている間のスキャンは、ページではなくダイアログを見ます</h3>
			<p>
				<code>showModal()</code>で開いた<code>&lt;dialog&gt;</code>は、文書の残りの部分を不活性にします。ブラウザーは支援技術にダイアログだけを渡します。
			</p>
			<p>
				<code>open</code>属性や<code>show()</code>で開いたダイアログは、<code>aria-modal="true"</code>があってもモーダルではありません。背後のページには引き続き到達でき、エンジンもそれを判定します。
			</p>
			<p>
				エンジンはモーダルダイアログに従います。その背後にあるコンテンツは、ほかの非表示のコンテンツと同じようにすべてのルールの対象外になり、フォーカスを受け取りません。モーダルダイアログが複数ある場合は、最前面のものだけが判定されます。
			</p>
			<p>
				ページ自体の構造に関するルールは、スキャンからその構造が見えないため<code>notApplicable</code>を報告します。
			</p>
			<ul>
				<li>
					<a href="/rules/page-has-heading-one/"><code>page-has-heading-one</code></a>
				</li>
				<li>
					<a href="/rules/landmark-one-main/"><code>landmark-one-main</code></a>
				</li>
				<li>
					<a href="/rules/bypass-blocks-present/"><code>bypass-blocks-present</code></a>
				</li>
				<li>
					<a href="/rules/region/"><code>region</code></a>
				</li>
			</ul>
			<p>背後にあるものを判断するには、ダイアログを閉じた状態でもう一度ページをスキャンしてください。</p>
			<p>
				独自のモーダル、つまり<code>role="dialog"</code>または<code>role="alertdialog"</code>と<code>aria-modal="true"</code>を持つ表示中の要素も、これらの構造に関するルールを<code>notApplicable</code>にします。<code>aria-modal</code>は何も不活性にしないので、ほかのすべてのルールは背後のページを引き続き判定します。
			</p>
			<p>
				<code>aria-modal="true"</code>のない独自のモーダルは、ページが残りの部分に付けた<code>inert</code>や<code>aria-hidden</code>を通じてしか扱われません。これらはページを隠しますが、ダイアログが開いていることを構造に関するルールに伝えません。
			</p>
			<p>
				開いたシャドウルート内のモーダルダイアログは、文書内のものと同じように扱います。閉じたシャドウルート内のものは見つけられません。
			</p>
			<p>
				jsdomにはトップレイヤーがなく、モーダルダイアログを開けないので、jsdomではその背後にあるものはありません。同じマークアップはブラウザーと同じ判定になります（core 1.16.0以降）。
			</p>
			<p>
				jsdomで<code>showModal()</code>の代わりにダイアログに<code>open</code>と<code>aria-modal="true"</code>を設定するテストは、<a href="/configuration/engine-options/"><code>engineOptions.assumeModal: true</code></a>を設定します。そうしたダイアログはモーダルとして扱われます。
			</p>

			<h3 id="framed-documents">フレーム内に表示された文書は、それ自体で1つのページとしては判定されません</h3>
			<p>
				フレームの中では、ページに関するルールは<code>notApplicable</code>になります。
			</p>
			<ul>
				<li>
					<code>page-title-present</code>、<code>page-title-patterns</code>
				</li>
				<li>
					<code>html-lang-attr-present</code>
				</li>
				<li>
					<code>meta-viewport-zoom-enabled</code>、<code>meta-viewport-large</code>
				</li>
				<li>
					<code>page-has-heading-one</code>、<code>landmark-one-main</code>、<code>bypass-blocks-present</code>、<code>region</code>
				</li>
			</ul>
			<p>
				人々が使うタイトル、言語、ランドマークを持つのは、フレームを囲むページです。ブラウザーは、フレーム内の文書のビューポートの<code>&lt;meta&gt;</code>を無視します。
			</p>
			<p>
				テスト対象のページを自身のフレームの中に表示するテストランナーは<code>engineOptions.topLevelDocument: true</code>を設定し、そのページがページとして判定されるようにします。<a href="/getting-started/cypress/">@surea11y/cypress</a>はそうしています。
			</p>
			<p>
				<code>runa11yCoreAcrossFrames</code>は、<code>aria-hidden="true"</code>の下にあるフレームをaria-hiddenのコンテンツとして、<code>[inert]</code>の下にあるフレームを不活性なコンテンツとして読み取り、そこではコンテンツの見え方だけを判定します。開いているモーダルダイアログの背後にあるフレームは除外します。
			</p>
			<p>
				フレームを1つずつスキャンするバインディングは、<code>embeddedAriaHidden</code>と<code>embeddedInert</code>を自分で設定します。<a href="/configuration/engine-options/">エンジンオプション</a>を参照してください。core 1.15.0以降が必要です。
			</p>

			<h2>jsdomの場合</h2>
			<p>
				jsdomはレイアウトを計算せず、独自の欠落やバグもあります。それらが判定を変えてしまう場所では、エンジンが回避するか、推測せずに確認を求めます。これらに左右されるページは、本物のブラウザーでスキャンしてください。
			</p>

			<h3>jsdomにはポップオーバーがありません</h3>
			<p>
				jsdomは閉じた<code>[popover]</code>を隠すHTMLの規則は備えていますが、<code>showPopover()</code>はなく、<code>:popover-open</code>の読み方も一定しません。
			</p>
			<p>
				DOMに<code>showPopover</code>がない場合、エンジンは開いた<code>&lt;dialog&gt;</code>以外のすべての<code>[popover]</code>を閉じていて非表示のものとして扱うため、その中身はチェックされません。ページ自身のCSSで表示し続けているポップオーバーも、jsdomではチェックされません。
			</p>
			<p>
				ブラウザーでは、エンジンは表示されているものを読みます。ポップオーバーの中身をチェックするには、ポップオーバーを開いた状態でブラウザーでページをスキャンしてください。
			</p>

			<h3>
				CSSの<code>content</code>によるテキストは名前になりません
			</h3>
			<p>
				jsdomは<code>::before</code>と<code>::after</code>のスタイルを計算しません。生成されたテキストしか持たないボタンやリンク（<code>content: "Save"</code>、<code>content: attr(data-label)</code>）は、ブラウザーでは名前を持ちますが、jsdomでは名前がありません。
			</p>
			<p>
				そこでは<code>button-name-present</code>、<code>link-name-present</code>などの名前のルールで不合格になります。そうしたページはブラウザーでスキャンしてください。
			</p>

			<h3 id="jsdom-font-size">jsdom 29以前では、フォントサイズは書かれたとおりに保持されます</h3>
			<p>
				ブラウザーとjsdom 31は計算済みのフォントサイズをpxで報告しますが、jsdom 29はキーワードや<code>calc()</code>を書かれたとおりに保持します。
			</p>
			<p>
				エンジンは、キーワードをデフォルトが16pxのときのブラウザーのサイズで読み（<code>xx-large</code>は32px）、長さと数値の<code>calc()</code>も読みます。そのため、大きな文字はブラウザーと同じように区別されます。
			</p>
			<p>
				親のサイズに依存する<code>larger</code>と<code>smaller</code>は、jsdom 29では解決されません。そうしたテキストは通常のテキストの比率で判定され、メッセージにはサイズが0pxと示されます。ブラウザーとjsdom 31はどちらも解決します。
			</p>

			<h3>シャドウルート自身のスタイルシートは無視されます</h3>
			<p>
				jsdom 29.1.1で確認しています。シャドウルート内の<code>&lt;style&gt;</code>もその<code>adoptedStyleSheets</code>も、中の要素の計算済みスタイルに反映されません。そのためjsdomでは、そこで指定した色、サイズ、<code>display: none</code>や<code>visibility: hidden</code>が見えません。
			</p>
			<p>
				ルールはコンポーネントの中身を、スタイルがないものとして判定します。コントラストはデフォルトの色で計測され、CSSで隠したコンテンツは表示されているものとして判定されます。唯一の例外はリンクの色で、コントラストのヘルパーがシャドウルートのスタイルシートから自分で求めます。
			</p>
			<p>スタイルを付けたWebコンポーネントで作ったページは、ブラウザーでスキャンしてください。</p>

			<h3>
				計算される<code>text-shadow</code>は、それより前に何を読んだかによって変わります
			</h3>
			<p>
				jsdom 29.1.1で確認済みです。要素についてjsdomが返す値は、読むたびに変わることがあります。どのアクセサーを使っても、新たに取得した<code>CSSStyleDeclaration</code>からでも同じです。
			</p>
			<p>
				ほとんどの要素では、1回目の読み取りは宣言された値で、それ以降は「影なし」という誤った値になります。
			</p>
			<p>
				影を持つ要素の中にある<code>button</code>、<code>input</code>、<code>select</code>、<code>textarea</code>ではその逆です。1回目は影なし、それ以降は継承した影になります。ブラウザーはその影を描画しません。ブラウザー自身のスタイルシートが、フォームのコントロールに<code>text-shadow: none</code>を与えるからです。
			</p>
			<p>
				エンジンは各要素の<code>text-shadow</code>をスキャンごとに1回読んで保持します（<code>src/core/contrast-helpers.js</code>の<code>__textShadowInfoEl</code>を参照）。jsdomでは、フォームのコントロールの値をページ自身のルールから取ります。style属性か、それに一致するルールです（<code>inherit</code>は親の値を取ります）。どちらもなければ影なしとします。
			</p>
			<p>
				そのため、スキャンはChromiumと同じ影を読み、同じDOMを2回目にスキャンしても1回目と同じになります。スタイルシートやセレクターを読み取れない場合、フォームのコントロールの計算済みの値は、ほかの要素と同じように読みます。
			</p>
			<p>
				このバグが表に出るのは、同じjsdomでパースした要素に対して、<code>getComputedStyle(el).textShadow</code>を自分で2回以上読んだ場合だけです。本物のブラウザーにはこのバグはありません。
			</p>

			<h3>同じDOMを2回目にスキャンすると、ショートハンドを上書きするスタイルが失われることがあります</h3>
			<p>
				jsdomは要素の計算済みスタイルを、一度読むと次にDOMが変わるまで保持します。そのキャッシュから返すコピーでは、詳細度の低いルールのショートハンドを上書きするロングハンドが失われます。
			</p>
			<p>
				<code>{"*{background:#888}"}</code>と<code>style="background-image:url(hero.png)"</code>がある場合、1回目の読み取りでは画像が得られ、それ以降はすべて<code>none</code>になります。
			</p>
			<p>
				スキャンは最初に読んだスタイルを使い続けるので影響を受けません。ただし、変更のない同じDOMを2回目にスキャンすると、画像を見落とし、1回目で確認を求めたテキストを合格にすることがあります（<code>contrast-computable</code>）。
			</p>
			<p>
				新しくパースしたものをスキャンするか、スキャンの間にDOMを変更してjsdomのキャッシュを消してください。<code>@surea11y/core/testing</code>は自身の2回目のスキャンでそうしています。本物のブラウザーにはこのバグはありません。
			</p>

			<h3 id="jsdom-synchronous-loop">
				jsdomは、1回の同期的な実行で作ったページを、イベントループが回るまですべて保持します
			</h3>
			<p>
				jsdom 29.1.1で確認済みです。新しい<code>JSDOM</code>は、<code>DOMContentLoaded</code>と<code>load</code>の処理をPromiseのジョブとしてキューに入れます。それらは実行されるまで文書とそのウィンドウを保持し、作成したコードが制御を譲ったときにはじめて実行されます。<code>window.close()</code>では解放されません。
			</p>
			<p>
				そのため、間に<code>await</code>のない単純な<code>for</code>ループで続けて行うスキャンは、すべてのページを保持したままになります。75 KBのページで<code>runa11yCoreOnHtml</code>を使うと、スキャンごとに約80 MB増え、やがてNodeのメモリが尽きます。coreはそのどれも保持していません。
			</p>
			<p>
				スキャンの間で<code>{"await new Promise((r) => setImmediate(r))"}</code>のように制御を譲れば、メモリは一定に保たれます。同じページを20回スキャンして約210 MBのままでした。テストランナーはテストの間で制御を譲るので、これが問題になるのは1つのテストやスクリプトの中のループです。
			</p>

			<h3>スキャン時間は、要素数ではなくDOMの深さの2乗に比例して増えます</h3>
			<p>
				jsdomは<code>getComputedStyle</code>を呼ぶたびに、要素の祖先をたどって継承されたCSSを解決します。要素ごとに1回呼ぶと、O(要素数×深さ)のコストがかかります。
			</p>
			<p>
				エンジンのコードを一切介さずにjsdom 29.1.1で計測したところ、1本の祖先チェーンに並んだ4000個の要素では<code>getComputedStyle</code>だけで8.3秒かかりました。同じ4000個を兄弟要素として並べた場合は0.25秒でした。
			</p>
			<p>
				エンジンは各要素の祖先をルートまで、スキャンごとに1回読みます。ただし、コントラストのルールは各テキストをその上にあるすべての背景に対して計測します。それでも時間の大半はjsdomのものです。
			</p>
			<p>
				jsdomは継承された値を上の要素へ再帰して解決するため、1000階層ほどの深さでスタックを使い果たします。エンジンは、100階層より深い要素のプロパティを、その上の要素を先に解決してから読むので、どのスキャンも同じ値を読みます。
			</p>
			<p>
				影響を受けるのは<code>runDomRulesInPage</code>と、<code>@surea11y/test-matchers</code>を含む、それを土台にしたすべてのものです。本物のブラウザーは継承スタイルをネイティブに計算するので、このような特性はありません。コンポーネントフレームワークでは100〜300階層のネストはよくありますが、その程度なら十分に高速です。目立ってくるのはおよそ1000階層を超えてからです。
			</p>

			<h3>スキャン時間は、スタイルシートの大きさにも比例して増えます</h3>
			<p>
				jsdomは、すべてのCSSルールを要素と照合してスタイルを計算します。エンジンはスキャン中にDOMを変更しないので、各要素の計算は1回だけですが、その1回にO(ルール数)のコストがかかります。
			</p>
			<p>
				保存したニュースサイトのページ（要素7,916個、CSSルール2,683個、jsdom 29.1.1）では、243秒のスキャンのうち約224秒が、5,735個の要素の最初の計算にかかりました。これはjsdomのコストです。本物のブラウザーは同じページを1秒もかからずに計算します。
			</p>
			<p>
				jsdomはカスタムプロパティも置換しないため、<code>var()</code>で指定した色はそこでは読み取れません。そのテキストや背景は計測されず、確認が求められます（<code>contrast-computable</code>）。大規模な本番のページには本物のブラウザーを使ってください。
			</p>

			<h3 id="jsdom-contrast-asks">
				背景の位置を決めるのにレイアウトが必要な場所のコントラストは計測せず、そのテキストについて確認を求めます
			</h3>
			<p>
				jsdomにはジオメトリがなく、エンジンはそれを推測しません。GitHub上の<a href={`${core}/docs/RULE_AUTHORING.md#87-contrast-edge-cases`}><code>RULE_AUTHORING.md</code></a>のコントラストの方針を参照してください。
			</p>
			<p>
				<code>contrast-computable</code>は、次のものについて確認を求めます（<code>BACKGROUND_OVERLAP</code>。<code>blockerNoLayout</code>と、計測するレイアウトがなかったことを示すメッセージを伴います）。
			</p>
			<ul>
				<li>
					<code>&lt;svg&gt;</code>の中で、塗りや線を持ち、描画される（属性でもCSSでも、<code>display</code>や<code>visibility</code>で隠されていない）図形の後に描かれるSVGのテキスト。テキストを覆っているように見える<code>&lt;rect&gt;</code>でも同じです。ブラウザーでは、テキスト全体を覆う塗りつぶしの<code>&lt;rect&gt;</code>、<code>&lt;circle&gt;</code>、<code>&lt;ellipse&gt;</code>は、レイアウトから計測します。
				</li>
				<li>
					テキスト自身の要素か、テキストに背景を与える要素（独自の不透明な背景を持つ最も近い祖先）が、スタイルシートによって内容、<code>absolute</code>または<code>fixed</code>の位置指定、背景を与えられ、隠されていない（<code>display: none</code>、<code>visibility: hidden</code>）<code>::before</code>や<code>::after</code>を持つテキスト。
				</li>
			</ul>
			<p>
				2つ目の場合、疑似要素の大きさとオフセットは読まないので、それらの要素の隅にある小さなバッジでも、テキストは問いになります。その間にあるほかの祖先の疑似要素は見ません。独自の背景を持たないオーバーレイのホストの中に入れ子になったテキストは、その後ろの背景に対して計測され、それは誤っていることがあります。
			</p>
			<p>ブラウザーでは、疑似要素のボックスを計測します。</p>

			<h3 id="jsdom-link-underline">jsdom 29以前では、下線付きのリンクのほとんどがlink-line-contrastの対象から外れます</h3>
			<p>
				jsdom 29は、既定または<code>text-decoration</code>の一括指定で下線が付いたリンクに<code>text-decoration-line: none</code>を返し、スタイルシートで<code>none</code>に設定したリンクに下線を返します。そうしたリンクに線があるかどうかを<a href="/rules/link-line-contrast/"><code>link-line-contrast</code></a>は判断できないため、報告しません。ブラウザーとjsdom 31は、どちらも正しく算出します。
			</p>

			<h3 id="jsdom-currency-sign">jsdom 29以前では、フレックスやグリッドの項目、フロート、位置指定されたボックスの中の通貨記号は、隣のテキストと一緒に読まれます</h3>
			<p>
				ブラウザーは、フレックスやグリッドの項目、フロート、絶対配置のボックスの<code>display</code>をブロックとして計算します。そのため、そこにある記号は隣の数字と同じ行にはなく、<a href="/rules/symbol-graphic-contrast/"><code>symbol-graphic-contrast</code></a>がグラフィックとして判定します。
			</p>
			<p>
				jsdom 29はそのような<code>display</code>を計算せず、エンジンも<code>flex</code>、<code>grid</code>、<code>float</code>、<code>position</code>からボックスを推測しません。テキストの並びを区切るのは、ブロック要素、<code>&lt;br&gt;</code>、リンクのテキスト（最も近い文字が数字の場合を除く）だけです。
			</p>
			<p>
				そのため<code>{'<div style="display:flex"><span>$</span><span>45.00</span></div>'}</code>はそこではテキストとなり、<code>contrast-minimum</code>がテキストの比率で判定します。jsdom 31は、ブラウザーと同じようにこれらのボックスをブロックとして計算します。レイアウトに基づく答えを得るには、ブラウザーかjsdom 31でスキャンしてください。
			</p>

			<h3 id="jsdom-layered-css">jsdom 29以前では、要素を隠すものについて、レイヤーや条件付きのCSSをjsdomのメディアのもとで適用します</h3>
			<p>
				jsdom 29の<code>getComputedStyle</code>は、<code>@layer</code>、<code>@supports</code>、<code>@container</code>の中のルールを読みません。そのため、Tailwind v4のページの<code>hidden</code>や<code>sr-only</code>は、そこでは何も隠していませんでした。
			</p>
			<p>
				エンジンは、要素が表示されているかどうかを判断するために読むプロパティについて、それらのルールを自分で適用します（core 1.16.0以降）。<code>@media</code>はjsdomと同じように扱い、適用されるのは<code>all</code>と<code>screen</code>だけです。
			</p>
			<p>
				そのため、<code>(width &gt;= 48rem)</code>の下のルールは、レイヤーの外と同じくレイヤーの中でも効きません。Tailwindの<code>hidden md:block</code>は、デスクトップのブラウザーなら表示されるところでも、jsdomでは隠れたままです。
			</p>
			<p>
				<code>@supports</code>はどのプロパティのテストでも、解析できる<code>selector()</code>でも成り立つものとします。<code>@container</code>は適用しません。<code>revert</code>、<code>revert-layer</code>、<code>var()</code>の値はjsdomの値のままにします。ほかのプロパティは、色も含めて引き続きjsdomの値です。
			</p>
			<p>
				jsdom 31は<code>@layer</code>、<code>@supports</code>、<code>@media</code>を自分で適用し、幅のクエリーはそのウィンドウ（デフォルトで幅1024px）に対して判定します。エンジンはそれらをjsdomに任せます。
			</p>
			<p>ビューポートによって表示を変えるページは、ブラウザーでスキャンしてください。</p>

			<h3>リンクの色は、ページ自身のルールから求めます</h3>
			<p>
				jsdomは自身の<code>{":link { color: #0000EE }"}</code>をページのルールと詳細度だけで比べます。そのため、ブラウザーならページのルールが適用されるところで、ページの<code>{"a { color: #fff }"}</code>がそれに負けてしまいます。
			</p>
			<p>
				jsdomでは、エンジンはリンクとその中のテキストの色を、ブラウザーのカスケードと同じようにページのルールから求めます。ページのどのルールも色を付けていないリンクは、ブラウザーのリンク色のままです。リンクは未訪問として扱います。
			</p>
			<p>
				それができない場合は、jsdomの青で計測せずに、そのテキストについて確認を求めます（<code>contrast-computable</code>、<code>FOREGROUND_UNPARSABLE</code>）。読み取れないスタイルシート、<code>var()</code>、<code>@supports</code>、<code>@layer</code>、<code>@container</code>の中のルールやネストしたルールの場合です。
			</p>
			<p>ブラウザーでは、計算済みの色をそのまま読みます。</p>

			<h3>
				テキストは計算済みの<code>font-size</code>で判定されます
			</h3>
			<p>
				ブラウザーでは、コントラストのルールと<code>p-as-heading</code>は、テキストを描画されるサイズで判定します。CSSの<code>zoom</code>、一様なtransformの拡大縮小、SVGのtransform、<code>font-size-adjust</code>も含み、最後のものはフォント自身のメトリクスから求めます。（<code>font-size: 24px; font-size-adjust: 0.3</code>はArialを約14pxで描画し、これは大きな文字ではありません。）
			</p>
			<p>
				jsdomはレイアウトを行わずフォントも読まないため、そこでは<code>font-size</code>をそのまま使います。そのようにテキストを拡大縮小するページは、ブラウザーでスキャンしてください。
			</p>

			<h3>テキストは、求められる場合はページの配色の色で計測されます</h3>
			<p>
				jsdomはライトの配色の色を計算し、<code>prefers-color-scheme</code>のルールを適用しません。
			</p>
			<p>
				ダークで描画されるページ（ルートや<code>&lt;meta name="color-scheme"&gt;</code>で<code>color-scheme: dark</code>）では、配色が色を付けるテキストはダークの配色の色（Chromiumのもの）になります。<code>light-dark()</code>、<code>CanvasText</code>、<code>LinkText</code>、<code>Canvas</code>で指定したテキストの色は、ダーク用に求めます。
			</p>
			<p>
				その配色での色を求められないテキストは、ライトの色で計測せずに確認を求めます。<code>contrast-computable</code>の<code>COLOR_SCHEME_NOT_RENDERED</code>と、<code>link-in-text-block</code>の<code>COLOR_NOT_COMPUTABLE</code>です。ブラウザーでは、色はブラウザーが描画するものです。
			</p>

			<h2 id="rules-that-change-the-page">ブラウザーでページを変えるチェック</h2>
			<p>
				実際のブラウザーでは、一部のルールが、ブラウザーが描画する内容を計測するために、確認の間だけページを変更します。ページ自身のスクリプトがそれに反応することがあります。
			</p>

			<h3>ルールが変えるもの</h3>
			<ul>
				<li>
					<code>css-hidden-focus</code>はキーボードと同じように要素にフォーカスを当て、計測する要素のトランジションを無効にします。
				</li>
				<li>
					<code>aria-hidden-focus</code>は、ページがすぐにフォーカスを移すかどうか（フォーカストラップの番兵）を確かめるため、<code>aria-hidden</code>のサブツリー内の要素にフォーカスを当てます。
				</li>
				<li>
					<code>text-spacing-content-loss</code>はWCAG 1.4.12の間隔を指定したスタイルシートを追加します。
				</li>
				<li>
					<code>focus-not-obscured-minimum</code>と<code>-enhanced</code>は、要素が固定配置やstickyのボックスの下に来るようにページをスクロールし、そこでヒットテストを行います。
				</li>
				<li>
					コントラストのルールは、プレースホルダーやドロップダウンの<code>&lt;select&gt;</code>についてブラウザー自身の色を読み取るため、空のフレームをスキャンごとに1つ追加します。
				</li>
				<li>また、色、フォント、キャンバスを計測するための非表示の要素を追加し、すぐに取り除きます。</li>
			</ul>
			<p>
				<code>scrollTo</code>が何もしないページなど、スクロールが起きないようにしているページでは、何もヒットテストできません。そうした固定配置やstickyのボックスは、それぞれ傾きなしで、<code>notScrolled: true</code>を付けて確認を求めます。
			</p>
			<p>
				そのスクロールでブラウザーが発生させる<code>scroll</code>と<code>scrollend</code>は、ページのリスナーには届きません。届くのは、スキャンの前にページがウィンドウに付けたキャプチャーのリスナーだけです。そのため、最初のスクロールで読み込むウィジェットは読み込まれないままです。
			</p>
			<p>
				コントラストのルールのフレームは、<code>&lt;html&gt;</code>の末尾にある非表示の<code>&lt;surea11y-probe&gt;</code>要素の閉じたシャドウルートに置かれるので、どのルールにも見つかりません。その<code>load</code>イベントはシャドウルートを越えないので、キャプチャーのものも含めてページのどのリスナーにも届きません。
			</p>
			<p>
				ページの<code>MutationObserver</code>には、それらの追加が見えます。フレームの入れ物は1回の追加と削除、<code>text-spacing-content-loss</code>の<code>&lt;style&gt;</code>は追加と削除です。そのレコードはスキャンが終わった後に渡され、文書のあらゆる変更に反応するスクリプト（再描画や、ノードの数え上げ）はそのときに実行されます。
			</p>
			<p>
				スキャンは、ルールの実行中、実行中の各アニメーションを固定した時点に移します。有限のものは終わりに、無限のものは始まりにです。そのため、フェードインは落ち着いた状態で計測されます。<code>includeShadowDom</code>がオフでない限り、開いたシャドウルート内の要素のアニメーションも同じです。閉じたシャドウルート内のアニメーションには届きません。
			</p>

			<h3>元に戻すもの</h3>
			<p>これらはすべて、ルールやスキャンが終わる前に元に戻します。</p>
			<ul>
				<li>フォーカス</li>
				<li>ページの選択範囲とキャレット（文書内と、フォーカスされたテキストフィールド内）</li>
				<li>スクロール位置</li>
				<li>style属性</li>
				<li>アニメーション</li>
				<li>追加したスタイルシートとフレーム</li>
			</ul>
			<p>
				フォーカスは、開いたシャドウルートと同一オリジンのフレームの中までたどって元に戻します。元に戻せない唯一の場所は、閉じたシャドウルートの中のフォーカスです。エンジンにはホストしか見えず、フォーカスを移すと、ルートの中のどこにあったかがわからなくなります。
			</p>
			<p>
				そのため、そのとき<code>aria-hidden-focus</code>は確かめを行いません。フォーカスはそのままで、隠されたフォーカス可能な要素は確かめなしで判定されます。見つけるべき番兵がない場合と同じように報告され、番兵として確認に回されることはありません。
			</p>
			<p>
				エンジンがシャドウルートを読めない、フォーカスされたカスタム要素は、それ自体が<code>tabindex</code>を持ってフォーカスされている場合でも、両者を区別できないため、そうしたホストとして扱います。シャドウルートを持つことができ、それ自体ではフォーカスを受け取れない、フォーカスされた<code>&lt;div&gt;</code>、<code>&lt;span&gt;</code>などの要素も同じです。
			</p>

			<h3>それに反応してページのスクリプトが行うこと</h3>
			<p>
				これは元に戻せません。要素にフォーカスを当てると、その<code>focus</code>と<code>focusin</code>のハンドラーが実行されます。カルーセルがフォーカスされたスライドに移動して<code>aria-hidden</code>も一緒に移したり、ボタンが有効になったりすることがあります。
			</p>
			<p>
				そのスキャンの検出結果は、見つけた時点のページのものです。<code>aria-hidden-focus</code>は、どのサブツリーが非表示か、そして報告するマークアップを、何かにフォーカスを当てる前に読み取ります。
			</p>
			<p>
				ただし、ページはスクリプトが変えたままの状態で残るため、同じページを2回目にスキャンすると別のものが見つかることがあります。引き続き使うページをスキャンする場合や、1つのページを2回スキャンする場合は、その間に再読み込みしてください。
			</p>
			<p>
				間隔は再び取り除かれるため、スキャンの後に撮ったスクリーンショットでは、<code>text-spacing-content-loss</code>が切れていると判定したテキストが収まって見えます。そうした検出結果は、それが得られた状態を示します（<code>data.details.evidenceState: 'text-spacing'</code>）。<code>@surea11y/core</code>の<code>evidenceState()</code>は、バインディングの<code>.screenshots()</code>と同じように、撮影のためにページをその状態に戻します。
			</p>

			<h2>実際のブラウザーで</h2>
			<p>
				ブラウザーはページをレイアウトするので、次のルールはブラウザーが描画するものを計測します。それぞれ決まった方法で計測し、限界があります。
			</p>

			<h3 id="reflow">リフロー（1.4.10）は、それが定める幅でだけチェックされます</h3>
			<p>
				<a href="/rules/reflow-horizontal-scroll/"><code>reflow-horizontal-scroll</code></a>は、幅320 CSSピクセル以下でレイアウトされたページに適用されます。それより広いビューポートでは<code>notApplicable</code>です。
			</p>
			<p>
				リフローをチェックするには、その幅でページをスキャンしてください。スマートフォンのビューポートか、ホストが<code>topLevelDocument</code>でページとして指定した文書を表示する、幅320ピクセルのフレームです。
			</p>
			<p>
				横方向のスクロールを計測し、ページが左右を切り取っている場所では、端で切れているものについて確認を求めます。メニューが折りたたまれたり、コントロールが移動したりしたときにコンテンツや機能が失われるかどうかは、引き続き人が判断します。GitHub上の<a href={`${core}/docs/LAYOUT_MEASUREMENT.md#reflow`}><code>LAYOUT_MEASUREMENT.md</code></a>を参照してください。
			</p>
			<p>1.4.10が高さ256ピクセルで判定する縦書きのテキストは、チェックしません。</p>

			<h3 id="resize-text">
				テキストのサイズ変更（1.4.4）で切れるテキストは、幅640 CSSピクセル以下でだけチェックされます
			</h3>
			<p>
				<a href="/rules/resize-text-content-loss/"><code>resize-text-content-loss</code></a>は、1280ピクセルのウィンドウを200%に拡大したときのように、幅640 CSSピクセル以下のビューポートでレイアウトされたページに適用されます。それより広いビューポートでは<code>notApplicable</code>です。
			</p>
			<p>
				その幅でページをスキャンしてください。ホストが<code>topLevelDocument</code>でページとして指定した文書を表示する幅640ピクセルのフレームか、その大きさのウィンドウです。
			</p>
			<p>
				エンジン自身はページを拡大したりビューポートのサイズを変えたりしません。ページのスクリプトにはどちらもできず、ルートにCSSの<code>zoom</code>を指定しても、ブラウザーの拡大とは違ってメディアクエリが一致しないからです。
			</p>
			<p>
				overflowを隠すボックスが切り取ったり短くしたり（省略記号、行数の制限）するテキストについて確認を求め、不合格にはしません。全文がほかの方法で提供されているかどうかは人が判断します。
			</p>
			<p>
				計測しないもの：ビューポート自体のoverflowだけで切れるテキスト、拡大しても大きくならないテキスト、200%で動かなくなるコントロール。GitHub上の<a href={`${core}/docs/LAYOUT_MEASUREMENT.md#resize-text`}><code>LAYOUT_MEASUREMENT.md</code></a>を参照してください。
			</p>

			<h3>ターゲットサイズは、ヒットテストではなくレイアウトから求めます</h3>
			<p>
				<a href="/rules/target-size-minimum/"><code>target-size-minimum</code></a>は、ポインターが当たる領域をレイアウトから求めます。そのため、次のようになります。
			</p>
			<ul>
				<li>スクロールしないと見えない位置や、スクロールするボックス内にあるターゲットは、そこまでスクロールしたものとして全体を計測します。</li>
				<li>ターゲットの上に描画されるもの（オーバーレイ、固定配置やstickyのボックス）は、ターゲットから何も差し引きません。</li>
				<li>
					3Dのtransform、ほとんどの<code>clip-path</code>の形状、祖先による角の丸い切り取りは、バウンディングボックスとして計測します。
				</li>
				<li>
					区切り文字だけを挟んで互いに詰まっているリンク（「<span lang="en">Edit | Delete</span>」）は、例外にせず確認を求めます。
				</li>
			</ul>
			<p>
				jsdomでは、このルールは<code>notApplicable</code>になります。詳細は、GitHub上の<a href={`${core}/docs/LAYOUT_MEASUREMENT.md#target-size`}><code>LAYOUT_MEASUREMENT.md</code></a>にあります。
			</p>

			<h3>フォーカスされた要素をコンテンツが覆うかどうかは、固定配置やstickyのボックスについて求めます</h3>
			<p>
				<a href="/rules/focus-not-obscured-minimum/"><code>focus-not-obscured-minimum</code></a>（2.4.11）と<a href="/rules/focus-not-obscured-enhanced/"><code>focus-not-obscured-enhanced</code></a>（2.4.12）にはブラウザーが必要です。jsdomでは<code>notApplicable</code>（<code>data.reason: 'noLayout'</code>）になります。
			</p>
			<p>
				ブラウザーでは、スキャンが使うウィンドウとページの<code>scroll-padding</code>を前提に、<code>position: fixed</code>または<code>sticky</code>のボックスがタブ順序にあるどの要素を隠しうるかを求めます。そのうちいくつかをヒットテストして確かめます。対象になるのは、何かを描画するボックスです。
			</p>
			<ul>
				<li>背景や画像</li>
				<li>
					ボックスを埋める内側の<code>box-shadow</code>
				</li>
				<li>
					その上に位置指定された背景付きの<code>::before</code>や<code>::after</code>
				</li>
			</ul>
			<p>
				包含ブロックとなる祖先の中にある固定配置のボックスは、その祖先と一緒にスクロールするので、対象になりません。祖先が包含ブロックになるのは、transform、filter、<code>perspective</code>、containment、コンテナーの種類、<code>will-change</code>によってです。
			</p>
			<p>対象外：</p>
			<ul>
				<li>それ自体がスクロールするボックスの中や、固定配置やstickyのボックスの中にある要素</li>
				<li>横方向のスクロール</li>
				<li>要素の上に重なるほかのコンテンツ（絶対配置のボックス、固定配置でない非モーダルのポップアップ）</li>
				<li>
					ブラウザーのヒットテストが素通りする<code>pointer-events: none</code>のボックス
				</li>
				<li>後から現れるもの（時間をおいて出るチャットの吹き出し）や、ほかのウィンドウサイズで現れるもの</li>
			</ul>
			<p>
				誰がボックスを開いたかもわかりません。達成基準は、ユーザーが開き、フォーカスを移動せずに閉じられるコンテンツを許容しています。そのため、コントロールが展開済みとマークしているボックス（<code>aria-expanded="true"</code>と<code>aria-controls</code>）は傾きなしで、それ以外のボックスはその旨の注意を添えて、確認を求めます。
			</p>

			<h3>
				壊れた画像や<code>src</code>のない画像が多い非常に大きなページでは、<code>text-spacing-content-loss</code>が遅くなります
			</h3>
			<p>
				このルールはWCAG 1.4.12の間隔をスタイルシートとして追加し、テキストを再び計測します。その後のスタイルの再計算はChromiumのものです。画像の代わりに代替テキストを表示する画像（<code>src</code>がないか、読み込みに失敗したもの）では、その時間がそうした画像の数の2乗で増えます。
			</p>
			<p>
				計測では、4,000個で約1.3秒、8,000個で5.4秒でした。数百個程度のページは影響を受けません。
			</p>
			<p>
				そうしたスキャンではこのルールを外す（<code>{"runOnly.excludeRuleIds: ['text-spacing-content-loss']"}</code>または<code>engineOptions.rules.exclude</code>）か、画像を含む領域を外して（<code>excludeSelectors</code>）ください。
			</p>

			<h2>コントラスト</h2>
			<p>
				コントラストのルールがブラウザーとjsdomでどう計測し、どこで代わりに確認を求めるかを説明します。計測の仕組みの詳細は、GitHub上の<a href={`${core}/docs/LAYOUT_MEASUREMENT.md#contrast`}><code>LAYOUT_MEASUREMENT.md</code></a>にあります。
			</p>

			<h3>ブラウザーでは、テキストの下に描画されているものに対してコントラストを計測します</h3>
			<p>
				計測は、その時点のページに対して行います。画像、一部の色でしか十分なコントラストが得られないグラデーション、テキストの一部だけを覆う描画の上にあるテキストは、計測せずに確認を求めます（<a href="/rules/contrast-computable/"><code>contrast-computable</code></a>、理由コード<code>BACKGROUND_OVERLAP</code>）。
			</p>
			<p>
				<code>overflow: hidden</code>のボックスが完全に表示範囲外に置いているテキスト（トラックの外にあるカルーセルのスライドなど）は、表示されるまで対象外です。それを確認するには、その状態でページをスキャンしてください。
			</p>
			<p>
				テキストの上にある固定配置やstickyのボックスは無視されます。jsdomでは、テキストは祖先に対してだけ計測されます。
			</p>
			<p>
				強制カラー（Windowsのハイコントラストや、エミュレートした<code>forced-colors: active</code>）のもとでスキャンした場合、計測の間はページ自身の色に保たれます。判定結果は、強制カラーをオフにしたときと同じになります。
			</p>
			<p>
				例外は、ページ自身のCSSが強制カラーに反応する場合です。<code>forced-colors</code>のメディアクエリや、<code>GrayText</code>のようなシステムカラーです。スキャンはそれを<code>engine.environment.forcedColorsCss</code>で報告します。
			</p>
			<p>
				ページ自身の色に保てないこともあります。スタイルシートを採用できないブラウザーで、Content Security Policyがエンジンの<code>&lt;style&gt;</code>をブロックしている場合です。そのときは計測される色の一部がブラウザーの色になり、コントラストの各出現箇所がそのことを示します（<code>details.forcedColors</code>）。
			</p>

			<h3>背景のないページのテキストは、キャンバスがわかる場合、キャンバス上で計測されます</h3>
			<p>
				不透明な背景を描画しないページの背後には、ブラウザーがキャンバスを描画します。その色はページが描画される配色の<code>Canvas</code>の色で、配色はページ自身の<code>color-scheme</code>で決まります。
			</p>
			<p>
				何も宣言しないページでは、ユーザーの好みにかかわらず白、ダークで描画されるページではダークのキャンバスです。コントラストのルールは、どちらのモードでもそこでテキストを計測します。
			</p>
			<p>
				計測せず、<code>contrast-computable</code>が確認を求めるもの（<code>BACKGROUND_NOT_OPAQUE_AT_ROOT</code>）：
			</p>
			<ul>
				<li>周りのページが透けて見えることがあるキャンバスを持つ、フレーム内のテキスト</li>
				<li>キャンバスがユーザーのパレットになる、強制カラーのもとでのテキスト</li>
			</ul>

			<h3>ライトとダークの両方に対応するページでは、もう一方の配色は色が変わりえない場合にだけ計測されます</h3>
			<p>
				スキャンが見るのはブラウザーが優先する配色です（jsdomではライト）。キャンバス上のテキストはもう一方の配色でも計測しますが、次の場合は除きます。
			</p>
			<ul>
				<li>
					ページが指定した<code>prefers-color-scheme</code>のルール、<code>light-dark()</code>の値、システムカラーが、テキストの色やその背後の背景に及ぶ場合
				</li>
				<li>スタイルシートを読み取れない場合</li>
				<li>
					アウトライン、影、<code>::first-line</code>、疑似要素で描かれたテキスト
				</li>
				<li>ほかの描画の上で計測されるテキスト</li>
			</ul>
			<p>
				<code>data.details.colorSchemesChecked</code>は計測した配色を列挙します。もう一方の配色を確認するには、ブラウザーをその配色にしてもう一度スキャンしてください。
			</p>

			<h3>生成されたテキストは、ブラウザーでだけ、しかも読み取れる場合にだけ計測されます</h3>
			<p>
				<code>::before</code>や<code>::after</code>の<code>content</code>が書き出すテキストと、リスト項目の<code>::marker</code>は、その疑似要素の色とフォントで計測されます。マーカーは<code>&lt;li&gt;</code>でだけ探します。
			</p>
			<p>
				代わりに確認を求めるもの（<code>contrast-computable</code>）：ページ独自の<code>@counter-style</code>のカウンターなど読み取れない内容と、独自の背景を持たずにフローの外に配置された<code>::before</code>や<code>::after</code>です。
			</p>
			<p>疑似要素のスタイルを計算しないjsdomでは、生成されたテキストは対象外です。</p>

			<h3>フォームフィールドのテキストとプレースホルダーは、フィールドが描画するとおりに計測されますが、計測しないものもあります</h3>
			<ul>
				<li>日付や時刻のフィールドが空のときにブラウザーが描画するテキストと、ファイル入力のボタンとファイル名は計測しません。</li>
				<li>
					ドロップダウンの<code>&lt;select&gt;</code>は、閉じたコントロールが描画するとおりに、表示中の選択肢をselect自身の色で計測します。
				</li>
				<li>
					独自の色を持つほかの選択肢は、開いたときにプラットフォームが描画するリストにしか表示されません。<code>cantTell</code>になります（<code>SELECT_OPTION_COLOR</code>）。
				</li>
				<li>
					比率を下回るプレースホルダーは、ページが色を選んだ場合は不合格です（<code>PLACEHOLDER_BELOW_THRESHOLD</code>）。色がすべてブラウザー自身のものである場合は比率を満たし（達成方法G148）、それがわからない場合は<code>cantTell</code>になります。
				</li>
				<li>jsdomでは、プレースホルダーはまったく計測しません。</li>
			</ul>
			<p>
				詳細は、GitHub上の<a href={`${core}/docs/LAYOUT_MEASUREMENT.md#form-fields`}><code>LAYOUT_MEASUREMENT.md</code></a>にあります。
			</p>

			<h3>コントラストはsRGBで計算されます</h3>
			<p>
				<code>oklch()</code>、<code>oklab()</code>、<code>lab()</code>、<code>lch()</code>、<code>color()</code>で指定された色は、標準的なディスプレイでの見え方と同じようにsRGBに変換されます。<code>color-mix()</code>や相対色の計算値も含みます。
			</p>
			<p>
				彩度の高い<code>display-p3</code>の赤のようにsRGBの範囲外にある色は、その範囲の端に切り詰められます。これはChromiumがsRGBの画面に描画するのと同じです。広色域の画面では、その色がコントラスト比の前提よりも鮮やかに表示されることがあります。
			</p>
			<p>
				エンジンが変換できない背景色（知らない色空間の<code>color()</code>）は、透明として扱いません。<code>contrast-computable</code>が理由コード<code>BACKGROUND_UNPARSABLE</code>でそのテキストについて確認を求め、ほかのコントラストのルールはそのテキストを対象から外します。
			</p>

			<h2>ページ自身のスクリプト</h2>
			<p>
				エンジンはページの中で、ページのスクリプトと並んで動きます。それらのスクリプトが変えるものや、マークアップに痕跡を残さずに追加するものが、スキャンで読めるものを制限します。
			</p>

			<h3>エンジンはページ自身のJavaScriptの組み込みオブジェクトの上で動作します</h3>
			<p>
				ページのスクリプトが、エンジンが依存する組み込みオブジェクトを壊している場合、それぞれを示す<code>PAGE_BUILTINS_BROKEN</code>というコードのエラーでスキャンを止めます。もっともらしく見えて誤っている結果を返すよりよいからです。組み込みオブジェクトには次のものが含まれます。
			</p>
			<ul>
				<li>
					<code>Array.prototype.filter</code>、<code>Array.prototype.shift</code>、<code>Array.isArray</code>、<code>Map</code>、<code>WeakMap.prototype.has</code>
				</li>
				<li>
					<code>JSON.stringify</code>、<code>String.prototype.split</code>、<code>String.prototype.indexOf</code>、<code>RegExp.prototype.test</code>
				</li>
				<li>
					<code>Math.round</code>、3つ以上の値を渡した<code>Math.max</code>、<code>parseFloat</code>、<code>parseInt</code>
				</li>
				<li>
					<code>URL</code>、<code>NodeFilter</code>など
				</li>
			</ul>
			<p>次の場合も同じようにスキャンを止めます。</p>
			<ul>
				<li>
					スクリプトが<code>Object.prototype</code>に置いた、エラーを投げるか値を返すゲッター（<code>Object.prototype.type</code>）
				</li>
				<li>
					チェック自体がエラーを投げるほどひどく壊された組み込みオブジェクト。そのとき<code>broken</code>リストは空です。
				</li>
			</ul>
			<p>
				バンドルを注入する前に壊されたもの（<code>Object.keys</code>）は、バンドルの読み込みを止めます。
			</p>
			<p>スキャンを止めない変更もあります。</p>
			<ul>
				<li>
					<code>Object.prototype</code>に<code>then</code>を追加するページは、ほかのページと同じようにスキャンされます。
				</li>
				<li>
					PrototypeやMooToolsのように<code>Array.from</code>を置き換えるページも、スキャンされます（core 1.16.0以降）。coreのコード自体はそれを使わないからです。それを使うパックのルールやカスタムルールは、選択がそのルールを外さない限り、<code>Array.from</code>を示す<code>PAGE_BUILTINS_BROKEN</code>でその時点でスキャンを止めます。
				</li>
			</ul>
			<p>
				ページが置き換えたDOMのメソッド（<code>getComputedStyle</code>、<code>querySelectorAll</code>、<code>getBoundingClientRect</code>）は確認しません。ルールはそれらが返すものを読みます。
			</p>

			<h3>スクリプトで追加したイベントリスナーは列挙できません</h3>
			<p>
				<code>addEventListener</code>で追加したリスナーや、プロパティとして設定したリスナー（<code>el.onclick = fn</code>）はマークアップに何も残さず、どのスクリプトも読み戻せません。そのため、キーボードのルール（<a href="/rules/click-handler-keyboard-operable/"><code>click-handler-keyboard-operable</code></a>、<a href="/rules/mouse-only-event-handlers/"><code>mouse-only-event-handlers</code></a>）はインラインのハンドラー属性だけを判定します。つまり次のようになります。
			</p>
			<ul>
				<li>
					スクリプトでクリックリスナーを付けたフォーカス可能な<code>role="button"</code>は報告されません。フォーカスを受け取れないものについては、それでも<a href="/rules/widget-keyboard-focusable/"><code>widget-keyboard-focusable</code></a>が確認を求めます。
				</li>
				<li>
					スクリプトで追加したキーリスナーは、インラインの<code>onclick</code>を正当化できません。
				</li>
				<li>
					<code>password-paste-enabled</code>は、インラインの<code>onpaste</code>が取り消したテキストを、スクリプトで追加した貼り付けリスナーが戻すかどうかを判断できません。
				</li>
			</ul>
			<p>
				ページのスクリプトが動く前に、オプトインのリスナーフック（<code>listenerHookScript()</code>）をインストールしてください。ルールはフックが記録したリスナーも判定するようになります。キーリスナーが1つも見られなかった場合は、EnterキーとSpaceキーで操作できないコントロールを不合格にします。
			</p>
			<p>
				フレームワークがルート要素に付けるクリックリスナーは、何も指定していない要素のためのものです。フックがあっても、それらの要素はマークアップで判定されます。
			</p>
			<p>
				フックをインストールする場所は、GitHub上の<a href={`${core}/docs/INTEGRATION.md#seeing-listeners-added-from-script-the-listener-hook`}><code>INTEGRATION.md</code></a>にあります。
			</p>

			<h3>ライブリージョンがどう埋められたかは、後からは見えません</h3>
			<p>
				ステータスメッセージは、支援技術が届く状態でライブリージョンが変化したときに読み上げられます（4.1.3）。スキャンが見るのはある時点のページです。
			</p>
			<p>
				何も追加しなければ、<a href="/rules/live-region-announcements/"><code>live-region-announcements</code></a>が判定するのはそこにあるものだけです。見つけるのは次のライブリージョンです。
			</p>
			<ul>
				<li>
					<code>aria-hidden</code>や<code>inert</code>で支援技術から隠されたもの
				</li>
				<li>
					開いているモーダルな<code>&lt;dialog&gt;</code>の背後にあるもの
				</li>
				<li>
					<code>aria-busy</code>のまま残されたもの
				</li>
			</ul>
			<p>
				オプトインのライブリージョンフック（<code>liveRegionHookScript()</code>）をインストールすると、ルールは、ページが最初からテキストを入れて追加したリージョンや、表示と同時に埋めたリージョンについても確認を求めます。<code>getAnnouncements()</code>は、ページが読み上げ用に提供したものを列挙します。
			</p>
			<p>
				どちらも、スクリーンリーダーが実際に何を読み上げたかは示しません。それはスクリーンリーダーによって異なります。フックはシャドウルートの中は見ません。詳細は、GitHub上の<a href={`${core}/docs/INTEGRATION.md#seeing-what-live-regions-are-given-the-live-region-hook`}><code>INTEGRATION.md</code></a>にあります。
			</p>

			<h2>シャドウDOMとカスタム要素</h2>
			<p>
				コンポーネントがページのスクリプトから隠しているものは、エンジンにも読めません。それが判定を左右する場合は、確認を求めます。
			</p>

			<h3>閉じたシャドウルート内のコンテンツは読み取れません</h3>
			<p>
				<code>{"attachShadow({ mode: 'closed' })"}</code>や宣言的な<code>shadowrootmode="closed"</code>の内側には、どのスクリプトも届きません。そのため、ブラウザーがそこから求める名前を、エンジンは見られません。
			</p>
			<p>
				<code>button-name-present</code>と<code>link-name-present</code>、そしてメニュー項目、オプション、タブ、ツリー項目、summary、ツールチップの名前のルールは、描画はされるが読み取れるコンテンツを示さないカスタム要素から名前が来ている可能性がある要素について、確認を求めます。不合格にはしません。
			</p>
			<p>
				組み込み要素（<code>&lt;span&gt;</code>）上の閉じたルートは、CSSで描いたアイコンのような空のものと見分けがつきません。その上にあるボタンは引き続き不合格になります。
			</p>
			<p>
				閉じたルートの内側は何もチェックされません。その要素、テキスト、フォームのフィールドを見つけるルールはありません。
			</p>
			<p>
				ページがその中にスロットで入れたものはチェックされますが、その周りにある閉じたルート自身の構造は見えません。閉じたルートの中にある<code>&lt;legend&gt;</code>付きの<code>&lt;fieldset&gt;</code>にスロットで入れたラジオボタンは、<a href="/rules/form-group-name-present/"><code>form-group-name-present</code></a>が引き続き確認を求めます（<code>RADIO_GROUP_NO_NAME</code>）。Chromiumのアクセシビリティツリーでは、そのグループに名前が付いていても同じです。
			</p>
			<p>
				そうしたコンポーネントが何を公開しているかは、スクリーンリーダーなどを使って人が確認してください。または、スキャンのためにルートを開きます。<a href="#opening-closed-shadow-roots">スキャンのために閉じたシャドウルートを開く</a>を参照してください。
			</p>

			<h3 id="opening-closed-shadow-roots">スキャンのために閉じたシャドウルートを開く</h3>
			<p>
				coreには閉じたルートのためのフックはありませんが、ブラウザーを操作するホストは、スキャンのためにそれらを開けます。ページ自身のスクリプトより前に、<code>Element.prototype.attachShadow</code>をラップしてすべてのルートを開いた状態で作る（<code>{"{ ...init, mode: 'open' }"}</code>）スクリプトを実行します。
			</p>
			<p>
				Playwrightの<code>addInitScript</code>やCDPの<code>Page.addScriptToEvaluateOnNewDocument</code>で実行できます。エンジンはそれらのルートを開いたルートとして読みます。Chromiumで確認済みです。フックがあれば、上のラジオボタンは<code>form-group-name-present</code>に合格します。
			</p>
			<p>制限は2つあります。</p>
			<ul>
				<li>
					宣言的な<code>shadowrootmode="closed"</code>のルートは、<code>attachShadow</code>ではなくHTMLパーサーが作るので、閉じたままです。
				</li>
				<li>
					フックはページを変えます。ページ自身のスクリプトもルートに届くようになる（<code>host.shadowRoot</code>が<code>null</code>でなくなる）ので、人が使うページではなく、スキャンのために使ってください。
				</li>
			</ul>

			<h3>
				カスタム要素が<code>ElementInternals</code>を通じて設定した名前や状態は読み取れません
			</h3>
			<p>
				<code>{"this.attachInternals().ariaLabel = 'Save'"}</code>はどのブラウザーでも要素に名前を付けますが、どのスクリプトもそれを読み戻せません。
			</p>
			<p>
				コンポーネントがinternalsをプロパティ（<code>_internals</code>、<code>internals</code>、<code>internals_</code>、<code>__internals</code>）に保持している場合、エンジンはそこから読み取ります。その内容に従って、要素を合格または不合格にします。
			</p>
			<p>
				名前（または必須の状態）のないほかの定義済みカスタム要素については、名前のルールと<a href="/rules/aria-required-attr/"><code>aria-required-attr</code></a>が、不合格にする代わりに確認を求めます（<code>name_internals</code>、<code>state_internals</code>）。
			</p>
			<p>
				それらはブラウザーのアクセシビリティツリーで確認するか、ページのスクリプトが動く前に、オプトインのinternalsフックをインストールしてください。
			</p>
			<ul>
				<li>
					各バインディング（<a href="/getting-started/">はじめに</a>を参照）とtest-matchersでは<code>installInternalsHook()</code>
				</li>
				<li>
					自分で用意したページには、coreの<code>internalsHookScript()</code>
				</li>
			</ul>
			<p>
				インストールする場所は、GitHub上の<a href={`${core}/docs/INTEGRATION.md#reading-private-elementinternals-the-internals-hook`}><code>INTEGRATION.md</code></a>にあります。フックはスキャンのためにすべての要素のinternalsを記録するので、internalsを一度も付けていない要素も判別できます。
			</p>
			<p>
				internalsだけで設定したロール（<code>internals.role</code>）は、internalsを読める場所（プロパティかフック）であれば、要素のデフォルトのロールとして読み取ります。フックなしでプライベートフィールドに保持されている場合は見えません。その要素について確認も求めません。ほぼすべてのコンポーネントがそうしたロールを持ちうるからです。
			</p>
			<p>組み込み要素と、定義されていないカスタム要素は、通常どおりに判定します。</p>

			<h3>DOMのメンバーを上書きするカスタム要素は、それが答えるとおりに読まれます</h3>
			<p>
				エンジンは要素のプロパティとメソッドを、ページ自身のスクリプトと同じように読みます。それらの代わりになる名前付きのコントロールを越えて読むのは、フォームと文書の上だけです。
			</p>
			<p>
				そのため、独自の<code>tagName</code>、<code>parentNode</code>、<code>getAttribute</code>、<code>textContent</code>などのメンバーをクラスやインスタンスに定義したカスタム要素クラスは、そのメンバーを通じて読まれます。
			</p>
			<p>
				それがDOMとは別のものを返す場合、ルールは返されたものを判定します。エラーを投げる場合、それを読むルールは判定ではなくそのエラーを報告します（結果の<code>error</code>、判定結果<code>cantTell</code>）。ほかのルールは続行します。
			</p>

			<h3>256階層より深く入れ子になったコンテンツからは、名前を求めません</h3>
			<p>
				たどる処理はそこで止まります。Chromeは100階層下のコンテンツから名前を与えません。
			</p>
			<p>
				名前がそれより深い場所にしかない要素については、<a href="/rules/button-name-present/"><code>button-name-present</code></a>、<a href="/rules/link-name-present/"><code>link-name-present</code></a>、メニュー項目、オプション、summary、タブ、ツールチップ、ツリー項目の名前のルール、そして<a href="/rules/empty-heading/"><code>empty-heading</code></a>が確認を求めます（<code>name_contentTooDeep</code>）。コンテンツから名前を求めるほかのルールは、そうしたコンテンツを空として読みます。
			</p>

			<h2>対象外：安全に自動化できない判断</h2>
			<p>
				これらには、このエンジンの基準を満たすほど安全なヒューリスティックがありません。<code>fail</code>は決定論的な違反のためだけに取っておく、例外はありません。それでも作れば、ほとんど何も検出しない（狭すぎて役に立たない）か、実際に誤検出を生む（広すぎて信頼できない）かのどちらかになります。
			</p>
			<dl>
				<dt>「この見出し／ラベルのテキストは意味をなしているか」</dt>
				<dd>
					実際の見出しやラベルは実にさまざまで、短くても正当なことがよくあります（「FAQ」「名前」「概要」はどれも問題ありません）。見出しがその下のセクションを説明しているか、ラベルが隣のフィールドを説明しているかを、マークアップから判断することはできません。
				</dd>
				<dd>
					判断<em>できる</em>のは、何も説明しえない文字列があるということです。<code>heading-quality</code>と<code>form-control-label-quality</code>は、消し忘れたプレースホルダー、番号付きのテンプレート枠、ファイル名、URLを、厳選した完全一致リストに照らして指摘します。<code>link-name-quality</code>と同じく、見逃しを許容してでも誤検出を避けるというトレードオフです。
				</dd>
				<dd>
					どちらも<code>cantTell</code>までに抑えた<code>manual</code>ルールです。レビューの候補を挙げるだけで、テキストが間違っていると断定することはありません。
				</dd>

				<dt>「このエラーメッセージは問題を説明しているか」</dt>
				<dd>
					何がバリデーションエラーを発生させるか、その内容が何かは、ほぼ常にJavaScriptやバリデーションライブラリが決めます。そもそも静的なスキャンからは見えないので、ヒューリスティックの設計だけの問題ではありません。
				</dd>

				<dt>時間依存メディアの細かいサブチェック</dt>
				<dd>
					WCAG 1.2.xには、このエンジンに対応するルールのないACTルールが13あります。GitHub上の<a href={`${core}/docs/ACT_RULE_MAPPING.md#gaps-no-corresponding-rule`}><code>ACT_RULE_MAPPING.md</code></a>のギャップの節を参照してください。
				</dd>
				<dd>
					音声・映像のコンテンツそのものは、静的なマークアップからは本質的に検証できません。最も広く安全な2つのケース（<code>media-alternative-transcript-evidence</code>、<code>video-caption</code>）はカバーしています。より狭いケースは意図的にカバーしていません。
				</dd>

				<dt>文字画像の内容分析（WCAG 1.4.5／1.4.9）</dt>
				<dd>
					画像がテキストを含むかどうかはそのピクセルの中にあり、それにはOCRに相当する画像理解が必要です。
				</dd>
				<dd>
					<a href="/rules/image-of-text/"><code>image-of-text</code></a>が確認を求めるのは、マークアップに手がかりがある場合だけです。<code>&lt;input type="image"&gt;</code>と、マークアップに<code>&lt;text&gt;</code>を含むSVGのデータURLを表示する<code>&lt;img&gt;</code>がそれに当たります。
				</dd>
				<dd>
					文章を撮った写真、テキストを焼き込んだバナー、テキストのCSS背景画像には手がかりがなく、確認も求めません。例外を認めない1.4.9にはルールがありません。
				</dd>

				<dt>動きによる起動の操作（WCAG 2.5.4）</dt>
				<dd>ニッチで、実際に問題になる頻度も低いものです。優先していないだけで、構造的に不可能なわけではありません。</dd>

				<dt>
					<code>img-alt-decorative</code>の2つのACTエッジケース
				</dt>
				<dd>
					ACT自身の適用範囲は、どちらも除外しています。現在のネットワークリクエストの状態が「完全に利用可能」でない（読み込み中、または壊れている）<code>&lt;img&gt;</code>と、完全に透明な（実際には何も描画されていない）<code>&lt;canvas&gt;</code>です。
				</dd>
				<dd>
					どちらも静的なDOMスキャンでは判断できません。画像のデコードも、canvasのピクセルの読み戻しもしないからです。そのため、除外せずに対象に残しています。人間のレビュアーなら一目で却下できるまれな誤検出のほうが、本当に除外対象でない／装飾でない要素を黙って報告し損ねるより安全です。
				</dd>
			</dl>

			<h2>実際に意味すること</h2>
			<p>
				ここに挙げたことの多くは、surea11yに固有のものではありません。DOMの1つの状態を判定するツールはどれも、<a href="#outside-what-one-scan-can-see">1回のスキャンで見えないもの</a>の制限を共有しています。ほとんどの自動ツールは、判断を要するものも人に任せています。ツールによって、実行のしかた、チェックする内容、判断できないものの報告のしかたは異なります。
			</p>
			<p>
				それでもここで明記する理由は、<strong>このエンジン（あるいはどんな自動ツール）の<code>pass</code>も、上に挙げた達成基準についてWCAG自体が求めている手動レビューの代わりには決してならない</strong>からです。
			</p>
			<p>
				ルールの<code>pass</code>が何を主張し、何を主張しないかは、<a href="/conformance/wcag-mapping/">WCAG適合性との対応</a>を参照してください。ルールがすべて<code>pass</code>でもWCAGの達成基準が<code>cantTell</code>のままなのはなぜかも、そこで説明しています。
			</p>
		</>
	);
}
