import React from "react";
import { CodeBlock } from "./design-system/core/CodeBlock.jsx";

export function HtmlReportContent() {
	return (
		<>
			<p>
				スキャン後にブラウザーで開ける、単体で完結したHTMLレポートです。サーバーも外部アセットもネットワークリクエストも要りません。生のJSONやターミナルの概要を読むのではなく、スキャン結果を閲覧したいQA担当者や手動テストの担当者向けに作っています。
			</p>
			<p>
				<a href="/sample-report.html">レポートの例</a>
				を開くと実物を見られます。リスナーとライブリージョンのフックを入れて小さな決済ページをスキャンしたもので、どのグループにも検出結果があり、スキャンが人に任せるものも示されます。
			</p>
			<CodeBlock lines={[{ text: "surea11y scan ./dist/index.html --html report.html", command: true }]} />
			<p>
				<code>report.html</code>
				はディスクから直接開いてください。
				<code>--html</code>
				はほかのどの出力モードとも併用できます。
				<code>--json</code>
				やデフォルトの概要表示を置き換えるものではなく、指定したパスに追加のファイルを書き出します。
			</p>

			<h2>表示される内容</h2>
			<ul>
				<li id="incomplete-scan">
					<strong>不完全なスキャン</strong>
					：選択したすべてのルールが実行される前にスキャンの時間の予算が尽きた場合だけ表示されます（
					<code>engine.incomplete</code>
					。core 1.18.0以降。
					<a href="/configuration/engine-options/#a-time-budget-timebudgetms">時間の予算</a>
					を参照）。
					<ul>
						<li>ほかのすべてより前に注記が表示され、予算と、実行されなかったルール（とプロファイル）を示します。レポートのどの部分もそれらを合格とはしていないことも伝えます。</li>
						<li>メタ情報バーはそれらの数を「未実行のルール」として示します。ブラウザーでのスキャンがスタイルシートの取得中に予算を使い切って読み込めなかったスタイルシートの数も示します。</li>
					</ul>
				</li>
				<li>
					<strong>上限付きのスキャン</strong>
					（
					<a href="/configuration/engine-options/#a-cap-on-occurrences-outputmaxoccurrencesperrule"><code>engineOptions.output.maxOccurrencesPerRule</code></a>
					。core 1.18.0以降）：メタ情報バーの合計は省かれた検出箇所も数え、一覧にない数をチップで示します。ルールの最初のカードもそれらを数え、「ほかにN件（一覧には表示されません）」と示します。
				</li>
				<li>
					<strong>ヒーロー</strong>
					：「<span lang="en">N of M applicable checks passed</span>」のような平易な言葉の見出し1つと、判定結果（
					<code>fail</code>
					/
					<code>cantTell</code>
					/
					<code>pass</code>
					/
					<code>notApplicable</code>
					）ごとの内訳を示す積み上げ棒グラフです。凡例はアイコン、ラベル、件数を示し、状態を色だけで示すことはありません。
					<p>失敗したルールがなく、適用されたルールがある場合、見出しの下の注記は、ページが適合しているという表明ではないことを伝え、人がまだ確認すべきことを挙げます。</p>
					<ul>
						<li>レビューが必要な検出結果</li>
						<li>キーボード操作</li>
						<li>スクリーンリーダーでの読み上げ</li>
						<li>コンテンツそのもの</li>
					</ul>
				</li>
				<li>
					<strong>確認が必要な項目</strong>
					：
					<code>fail</code>
					または
					<code>cantTell</code>
					の検出箇所があるルールごとに1枚のカードで、検出箇所ごとではありません。同じ検出箇所がたくさんあるルールは、注意すべき事柄として1つであり、多数ではないからです。各カードには次のものを表示します。
					<ul>
						<li>ルールの重大度とWCAG達成基準のチップ</li>
						<li>
							ルールが検出結果を段階づける場合は、代表となる検出結果自身の重大度とその理由（その<a href="/results-reports/output-schema/#severity-per-finding"><code>severityBasis</code></a>）
						</li>
						<li>
							複数のプロファイルでのスキャンでは、それぞれのプロファイルがその検出結果をどう判定するか（「<span lang="en">wcag22-aa</span>: 要確認」と並ぶ「<span lang="en">wai-aria-1.2</span>: 不合格」。その
							<code>verdicts</code>
							）
						</li>
						<li>代表的な検出箇所</li>
						<li>検出箇所の総数</li>
					</ul>
					<p>
						失敗したルールが先に来ます。その後に、レビューが必要な検出結果が3つのグループに分かれて続きます。
						<code>@surea11y/core</code>
						の
						<code>reviewGroupOf(check, occurrence)</code>
						と同じ分け方なので、レビューのキューを並べるツールも同じ順に並べられます。
					</p>
					<dl>
						<dt>「不適合の可能性が高い: 確認してください」</dt>
						<dd>根拠が不適合を指すもの。</dd>
						<dt>「適合の可能性が高い: 確認してください」</dt>
						<dd>根拠が適合を指すもの。</dd>
						<dt>「人による確認が必要」</dt>
						<dd>人にしか判断できないもの。</dd>
					</dl>
					<p>
						最初の2つのグループの各カードは、そちらに傾く理由（検出箇所の
						<a href="/results-reports/output-schema/#leans"><code>lean</code></a>
						）を示します。検出結果の傾きが異なるルールは、それぞれのグループにカードを持ちます。
					</p>
					<p>
						これらのカードにはそれぞれ「確認方法」のセクションがあり、デフォルトでは折りたたまれています。問いに答える手順と、何が合格で何が不合格かを示します（検出箇所の
						<a href="/results-reports/output-schema/#how-to-check"><code>howToCheck</code></a>
						）。
					</p>
					<p>
						画像とコントラストの定型的な確認は、ルールごとのカードの代わりに、タスクごとの最大6枚のカードにまとまります（core 1.22以降）。各カードには、説明を添えた画像や、背後にあるものを添えたテキストなど、確認する対象が最大100行並びます。カードの上の行には、質問の数と対象の要素の数が表示されます。詳しくは<a href="/results-reports/output-schema/#checks-as-tasks">タスクとしての確認</a>を参照してください。
					</p>
					<p>各グループの中では重大度の高い順（criticalからminor）に並びます。同じ重大度なら検出箇所の多い順です。表示するのは優先度の高い上位24件のルールまでで、それを超える分は注記で示します。</p>
					<p>完了しなかった（例外を投げた）ルールにもカードが表示され、ページがそのルールで検査されていないことをエラーとともに示します。</p>
					<p>
						<code>http(s)</code>
						のヘルプリンク（
						<code>meta.helpUrl</code>
						。カスタムルールのものも含む）を持つルールのカードには「<span lang="en">How to fix &lt;rule&gt;</span>」のリンクが付きます。ヘルプリンクのないルールは、検査するWCAG達成基準のUnderstanding文書にリンクします（「<span lang="en">Understanding 1.1.1 Non-text Content</span>」）。
					</p>
					<p>
						coreの手順の辞書が達成基準の名前を翻訳している場合、そのリンクはレポートの言語で名前を示します（「1.1.1非テキストコンテンツの解説」）。以前のバージョン独自の名前（WCAG 2.1の「<span lang="en">Parsing</span>」）や、ブラウザー用の
						<code>surea11y.report.js</code>
						での名前は英語のままで、ほかの言語のレポートでは
						<code>lang="en"</code>
						が付きます。
					</p>
				</li>
				<li>
					<strong>フレーム</strong>
					：フレーム横断の結果（
					<code>runa11yCoreAcrossFrames</code>
					、またはバインディングの
					<code>.frames(true)</code>
					）の場合だけ表示されます。上のカードはページ自身のもので、レポートのほかの部分もページ自体について述べています。
					<ul>
						<li>このセクションにはフレームごとに見出しが1つあり、そのパス（そのフレームに至るフレーム要素のセレクター）で名前が付けられます。</li>
						<li>見出しの下に、フレームのタイトルとURL、そのカードが続きます。</li>
						<li>応答しなかったフレームには「<span lang="en">Not scanned</span>」とその理由が表示されます。</li>
					</ul>
				</li>
				<li>
					<strong>限界に最も近いもの</strong>
					：スキャンにmarginがある場合（
					<a href="/results-reports/output-schema/#margin">チェック結果の<code>margin</code></a>
					）に表示されます。合格した中で最もしきい値に近い要素が、ルールの範囲内（コントラスト比の10%以内など）でしきい値に近づいたルールごとに1行です。表の上の注記がそのことを説明します。
					<ul>
						<li>各行は、合格した中で最も近い値、限界値、残りの余裕、要素を示します。</li>
						<li>ピクセルは整数に丸め、1未満は「1 px未満」と表示します。比は小数点以下2桁で表示します。</li>
					</ul>
					<p>わずかな余裕で合格したルールは、小さな変更で不合格に変わりうるルールです。</p>
				</li>
				<li>
					<strong>WCAG集約</strong>
					：適合レベル（A / AA / AAA）ごとにまとめたもので、エンジン自身の
					<code>rulesResults[]</code>
					の複合集約をそのまま使っています（
					<a href="/conformance/wcag-mapping/">WCAG適合性との対応</a>
					を参照）。達成基準ごとに1行で、次のものを示します。
					<ul>
						<li>
							その達成基準のルールが対応する、結果の
							<code>standards</code>
							にあるほかの各規格の要件。たとえば、その達成基準を再掲するEN 301 549の条項があり、スキャンがEN 301 549の条項を要求した場合はその条項
						</li>
						<li>その判定結果</li>
						<li>合格/不合格/要レビュー/該当なしの内訳</li>
						<li>寄与したアトミックルール（その達成基準に対応するカスタムルールを含む）</li>
					</ul>
					<p>
						内訳には、次の2つの場合に「一部のみ確認」の行が付きます（
						<a href="/results-reports/output-schema/#partly-checked">一部だけチェックされた達成基準</a>
						を参照）。
					</p>
					<ul>
						<li>達成基準のルールがその求めることの一部しかチェックせず、残りを人が確認する場合：「一部のみ確認: チェックはこの達成基準の一部しか扱わないため、残りは人が確認します」</li>
						<li>スキャンがその達成基準のルールの一部だけを選んだ場合</li>
					</ul>
					<p>
						独自に作ったグループ分けではなく、実際のエンジンのデータです。生のJSONの
						<code>rulesResults</code>
						から得られるものと同じ集約です。
					</p>
				</li>
				<li>
					<strong>規格独自の集約</strong>
					：独自の集約を持つ規格のルールをスキャンで実行した場合（その規格のプロファイル、または
					<code>engineOptions.optInRules</code>
					）だけ表示されます。規格ごとに1つの表があり、複数のプロファイルでのスキャンが2つの版でページを判定した場合は版ごとです（EN 301 549 V3.2.1とV4.1.1で、それぞれ版の名前が付きます）。集約ごとに1行で、次のものを示します。
					<ul>
						<li>規格の文言</li>
						<li>判定結果を決めたルールの要件</li>
						<li>内訳</li>
						<li>寄与したルール</li>
					</ul>
					<p>
						これには
						<a href="/configuration/packs/">パック</a>
						の規格と、パックのチェックリスト（その項目が集約です）も含まれます。
					</p>
					<p>
						こうした規格はそれぞれ結果の
						<code>standards</code>
						に列挙されているので、保存した結果はどこでレンダリングしても同じになります。その一覧がないか壊れている場合は、WCAG集約の上にレポートがそのことを示します。
					</p>
				</li>
				<li id="whats-left-for-a-person">
					<strong>人による確認が残っているもの</strong>
					（core 1.15.0以降）：ルールが評価する要件のうち、スキャンが判定できないものです。スキャンした規格の要件のうち、どのルールも完全には判定しないチェックを持つものをすべて示します。各要件の横にはスキャンでの判定結果（「スキャン：不合格」「スキャン：合格」、または「検査するルールなし」）が付きます。その下には、デフォルトでは折りたたんだ形でそのチェックが並び、それぞれ次のものを示します。
					<ul>
						<li>何を評価するか</li>
						<li>ルールがどこまで判定するか</li>
						<li>必要なツール</li>
						<li>手順</li>
						<li>
							何が合格で何が不合格か（コアの
							<a href="/conformance/procedures/">テスト手順</a>
							）
						</li>
					</ul>
					<p>上の文が、チェックと要件がそれぞれいくつあるかを示します。ルールがすべて合格した要件も、そのチェックが合格して初めて満たされることも伝えます。</p>
					<p>規格は、スキャンが対象としたバージョンと報告したレベルのWCAGです。スキャンがパックのプロファイルを実行し、<code>options.packs</code>で渡したそのパックが手順を提供する場合は、そのパックの規格になり、その規格自身の番号で示されます。複数のプロファイルでのスキャンでは、規格と版ごとに1つの部分があります。</p>
					<p>下の注記が、それらからワークシートを作り、それぞれの結果を記録する方法を示します。<code>renderProcedures</code>、またはCLIの<code>--manual-checks</code>です。このセクションはNodeで書き出され、ブラウザー版のレポート（<code>surea11y.report.js</code>）にはありません。</p>
				</li>
				<li>
					<strong>技術データの全体</strong>
					（デフォルトでは折りたたみ）：スコアカード（判定結果ごとのタイル）と、スキャン全体の個々の検出箇所をすべて載せた、検索・判定結果別のフィルター・ページ送りが可能な表です。レビューが必要で傾きのある検出結果は、要約の下にそれを示し（「不適合の可能性が高い: …」）、検索でも見つかります。表に検出箇所がない場合は、そのことを示す行が1つ入ります。スキャンが何も記録しなかったか、フィルターですべて隠れているかのどちらかです。
				</li>
			</ul>

			<h3>シャドウツリー内の要素</h3>
			<p>
				シャドウツリー内の要素は、シャドウホストのセレクター、続いて要素自身のセレクターを
				<code>{" >>> "}</code>
				でつないだもので示されます：
				<code>{"html > body > main > x-card >>> button"}</code>
				。カード、marginの表、検出箇所の表はすべてこの形で示し、
				<a href="/results-reports/sarif-report/#field-mapping">SARIF</a>
				と
				<a href="/results-reports/junit-report/#outcomes">JUnit</a>
				も同じです。
			</p>

			<h3>色とリフロー</h3>
			<p>
				レポートは読み手のカラースキームに従い、どちらのスキームでもレポート自身のテキストはWCAG 1.4.3を満たします。すべての状態の色はそのチップとタイルの上で4.5:1以上あり、レンダリングしたレポートに対してエンジン自身のコントラストのルールがライトモードとダークモードの両方で合格します。
			</p>
			<p>
				レポートは320 CSS px幅でリフローし（WCAG 1.4.10）、ページが横にスクロールすることはありません。ウィンドウより幅の広い表は専用のボックスの中でスクロールします。このボックスは表の見出しで名前が付いた領域で、キーボードフォーカスを受け取るため、矢印キーでスクロールできます。
			</p>

			<h3>メタ情報バー</h3>
			<p>ヘッダーの下のメタ情報バーには、次のものが表示されます。</p>
			<ul>
				<li>ルール数と検出箇所の数</li>
				<li>エンジンのタグとスキーマのバージョン</li>
				<li>
					スキャンがパックを実行した場合はそのパック（
					<code>engine.packs</code>
					）。
					<code>@surea11y/pack-en301549 1.5.0</code>
					のように、それぞれの名前とバージョンで示します
				</li>
				<li>スキャンが対象としたWCAGのバージョン</li>
				<li>
					使用した
					<code>engineOptions.profile</code>
					（ある場合）。複数のプロファイルでのスキャンでは、すべてのプロファイルを<code>+</code>でつないだものと、実行されなかったもの
				</li>
				<li>プロファイルの横に、パックのプロファイルが法律を示す場合はプロファイルの評価の根拠となる法律（core 1.16.0以降）</li>
				<li>
					<code>engineOptions.optInRules</code>
					が追加したオプトインルールのタグ（追加した場合）
				</li>
				<li>ページがレンダリングされた条件</li>
				<li>スキャンで解決されたロケール</li>
			</ul>
			<p>
				条件とは、ビューポート（デバイスピクセル比が1でない場合はその値も）、カラースキーム、そしてWebフォントがまだ読み込み中だった場合はそのことです。jsdomでのスキャンのようにレイアウトがない場合は、代わりにそのことが表示されます。レイアウトに依存する検出結果はビューポートの幅によって出たり消えたりするため、レポートがどの幅を表しているかをチップで示します。
			</p>

			<h3>言語</h3>
			<p>
				ロケールのフォールバックは文字列単位で行われ、テキスト自体からは見分けがつきません。そのため、
				<strong>エンジンが持っていない言語で要求したレポートは、ふつうの英語のレポートとして表示されます</strong>
				。要求したロケールと解決されたロケールが異なる場合は、チップに両方が表示されます。
				<a href="/configuration/locales/">ロケール</a>
				を参照してください。
			</p>
			<p>
				ページ全体が、スキャンで解決されたロケールで書かれます。見出し、表の列、判定結果と重大度の名前、見出し文、ページ送り、日付の形式です。
				<code>&lt;html lang&gt;</code>
				はそのロケールを示します。検出箇所のフィルターにある判定結果のコード（
				<code>fail</code>
				、
				<code>cantTell</code>
				など）はそのままです。JSONの結果で検索するときの値だからです。
			</p>
			<p>
				英語のラベルのままになるケースが1つあります。エンジンが同梱していない言語で、呼び出し側が用意した
				<code>engineOptions.messages</code>
				の辞書を使ってスキャンした場合です。その辞書は結果に含まれないため、レポートはそこからラベルを読めません。その場合、検出結果にはそれぞれの言語（例：
				<code>lang="nl"</code>
				）が付くので、スクリーンリーダーは正しい音声で読み上げます。
			</p>

			<h3>コンパクトな結果</h3>
			<p>
				コンパクトな結果（
				<code>engineOptions.output.detail: 'findings'</code>
				。
				<a href="/results-reports/output-schema/#top-level-result">出力スキーマ</a>
				を参照）は、それが表す完全な結果として読まれるので、同じように報告されます。
			</p>

			<h2>ライブラリーとしての使い方</h2>
			<CodeBlock
				lang="js"
				lines={[
					"const { renderHtmlReport } = require('@surea11y/core/report');",
					"const { runDomRulesInPage } = require('@surea11y/core');",
					"",
					"const result = runDomRulesInPage(url, null, {}, null);",
					"const html = renderHtmlReport(result, { title: 'My scan report' });",
					"",
					"require('fs').writeFileSync('report.html', html);",
				]}
			/>
			<p>
				<code>renderHtmlReport(result, options)</code>
				は文字列を返します。
				<strong>関数自体がファイルシステムに触れることはありません</strong>
				。書き込みはCLIの
				<code>--html</code>
				フラグが行います。
			</p>
			<p>
				ページの日付は結果の
				<code>timestamp</code>
				（
				<code>engineOptions.timestamp</code>
				で設定します）をUTCで表示したものなので、同じ結果からは常に同じページが生成されます。timestampのない結果では、レンダリングした時刻が日付になります。
			</p>
			<dl>
				<dt><code>options.title</code></dt>
				<dd>
					省略可能です。デフォルトはレポートの言語でのタイトルで、英語では
					<code>"surea11y scan report"</code>
					です。
				</dd>
				<dt><code>options.packs</code></dt>
				<dd>
					スキャンがパックを実行した場合のパックの一覧（
					<code>engineOptions.packs</code>
					）です。パックを渡すと、「人による確認が残っているもの」も、スキャンがプロファイルを実行したパックの規格に従います。
				</dd>
				<dd>
					Nodeでは、レポートは手順を持たない未判定の検出結果に「確認方法」の手順を追加します。コアのルールとバリアントのベースのルールの手順は常に追加します。パックのルール自身の手順（その
					<code>meta.review</code>
					。英語、またはそのパックの辞書による翻訳）は、パックを渡された場合にだけ追加します。
					<a href="/configuration/packs/#review-steps">人が<code>cantTell</code>を確認する方法</a>
					を参照してください。
				</dd>
				<dd>
					ブラウザー（
					<code>surea11y.report.js</code>
					）では、結果がすでに持っている手順を表示します。
				</dd>
				<dt><code>options.manualChecks</code></dt>
				<dd>
					<code>options.manualChecks: false</code>
					にすると、「人による確認が残っているもの」を省きます。
				</dd>
			</dl>

			<h3>オプションの読み方</h3>
			<p>core 1.18.0以降では、次のように読みます。</p>
			<ul>
				<li>
					コマンドラインや環境変数が書くような値（
					<code>'false'</code>
					、
					<code>'0'</code>
					、
					<code>0</code>
					、
					<code>'true'</code>
					、
					<code>'1'</code>
					、
					<code>1</code>
					）で
					<code>manualChecks</code>
					を指定すると、警告を出したうえでその値として読みます。
				</li>
				<li>
					数値の
					<code>title</code>
					は、警告を出したうえで文字列として書きます。
				</li>
				<li>
					読み取れない値（
					<code>BigInt</code>
					やオブジェクト）は
					<code>TypeError</code>
					を投げます。
				</li>
				<li>
					<code>options.strictOptions: true</code>
					のときは、
					<code>true</code>
					でも
					<code>false</code>
					でもない
					<code>manualChecks</code>
					や、文字列でない
					<code>title</code>
					も
					<code>TypeError</code>
					を投げます。
				</li>
				<li>
					<code>null</code>
					のオプションは、オプションなしと同じです。
				</li>
				<li>
					レポートが読まないキーで、読むキーの書き間違いのように見えるもの（
					<code>titel</code>
					）は無視され、意図したオプションを示す
					<code>console.warn</code>
					が出ます。スキャンが
					<code>engineOptions</code>
					について警告するのと同じです。
					<a href="/configuration/engine-options/#catching-mistakes-in-the-options-strictoptions">オプションの誤りを見つける</a>
					を参照してください。
				</li>
			</ul>

			<h2>対象範囲</h2>
			<p>
				<strong>これは1回のスキャンのレポートです。ある時点のスナップショットであり、多数のスキャンの結果を時系列で追跡するダッシュボードではありません。</strong>
			</p>
			<p>
				複数回の実行にわたる結果の追跡は別の、より大きな課題であり、このツールには含まれていません。各スキャンのJSONを保存して自分で差分を取るか、履歴機能をすでに備えたダッシュボードにSARIFを渡してください。
				<a href="/results-reports/sarif-report/">SARIFレポート</a>
				を参照してください。
			</p>
		</>
	);
}
