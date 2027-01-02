import React from "react";
import { CodeBlock } from "./design-system/core/CodeBlock.jsx";

const core = "https://github.com/SureA11y/core/blob/main";

export function FaqContent() {
	return (
		<>
			<article>
				<h2 id="results-changed-1-22">「core 1.22にアップグレードしたら、結果が変わった」</h2>
				<p>気づく可能性があるのは次の点です。変化の大きいものから順に挙げます。</p>
				<dl>
					<dt>周囲のテキストと同じ色のリンクは、質問になりました</dt>
					<dd>
						<a href="/rules/link-in-text-block/"><code>link-in-text-block</code></a>は、色も含めて区別するものが何もないリンクを不合格にしなくなりました。不合格に傾いた質問として確認を求めます。別の色で3:1を下回るリンクは、引き続き不合格です。
					</dd>
					<dt>表についての新しい質問</dt>
					<dd>
						<a href="/rules/td-has-header/"><code>td-has-header</code></a>は、唯一の見出しセルが空のデータについて確認を求めます。以前は合格でした。結合セルがあり見出しセルがない表についても確認を求めます。以前は対象外でした。
					</dd>
					<dt>画像の上にある下線付きのリンクは、不合格になりません</dt>
					<dd>
						<a href="/rules/link-in-text-block/"><code>link-in-text-block</code></a>では、暗いバナーの上の白い下線を、見えないものとみなすことがありました。ボーダーとoutlineにも同じ問題がありました。
					</dd>
					<dt>テキストエリアについての質問</dt>
					<dd>
						<a href="/rules/aria-allowed-role/"><code>aria-allowed-role</code></a>は、<code>textbox</code>以外のロールを持つ<code>&lt;textarea&gt;</code>について確認を求めます。ベストプラクティスのため、指定したときだけ実行されます。
					</dd>
					<dt>不合格の可能性が高いものでビルドを止めている場合</dt>
					<dd>
						<code>leanFail</code>を使うと、上のリンクは新規として数えられます。表についての質問の一部も、新規になることがあります。
					</dd>
					<dt>1.22.1は、複数の背景レイヤーの上のテキストを測定します</dt>
					<dd>
						最新のブラウザー（Chromium 159以降とSafariのエンジン）では、複数の背景レイヤーの上にあるテキストが質問になっていました。<a href="/rules/contrast-minimum/"><code>contrast-minimum</code></a>が再び測定するため、合格または不合格になることがあります。背景で下線を描いたリンクがよくある例です。
					</dd>
				</dl>
				<p>
					完全な一覧はcoreの<a href="https://github.com/SureA11y/core/blob/main/CHANGELOG.md">変更履歴</a>にあります。保存したベースラインについては、<a href="#baseline-after-upgrade">ベースラインの項目</a>を参照してください。
				</p>
			</article>

			<article>
				<h2 id="results-changed-1-21">「core 1.21にアップグレードしたら、結果が変わった」</h2>
				<p>気づく可能性があるのは次の点です。変化の大きいものから順に挙げます。</p>
				<dl>
					<dt>ベストプラクティスは既定では実行されなくなりました</dt>
					<dd>
						ルールを選択しないスキャンでは、ベストプラクティスのルールが除かれます。引き続き実行するには、<code>wcag</code>やプロファイルと並べて<code>runOnly: {"{ bestPractices: true }"}</code>を追加してください。以前のようにすべてのルールを実行するには、<code>runOnly: {"{ tags: ['a11ycore'] }"}</code>を使います。
					</dd>
					<dt>ベストプラクティスの18のルールが、確認を求める代わりに不合格になります</dt>
					<dd>
						見出しレベルが飛んでいる（<a href="/rules/heading-order/"><code>heading-order</code></a>）、<code>main</code>ランドマークがない、バナーが2つあるなど、ページ自体が問題を示しているためです。どれもWCAGの達成基準に対応付けられていないため、WCAGの結果は変わりません。
					</dd>
					<dt>RGAAとRAWeb：RGAAのパックを更新してください</dt>
					<dd>
						core 1.21の前に、<code>@surea11y/pack-rgaa</code>を1.4.1以降に更新してください。それより前のバージョンでは、見出しレベルが飛ぶたびに基準9.1が不合格になります。規格は、その判断を人に委ねています。
					</dd>
					<dt>コントラストの結果が増えます</dt>
					<dd>
						単純なグラデーションの上のテキストを測定します。グラデーションのすべての色で結果が一致すれば合格または不合格になり、そうでなければ確認を求めます。コントラストのルールが挙げる要素は、50個までから500個までになりました。すべてのルールで50個に戻すには、<code>output.maxOccurrencesPerRule: 50</code>を設定してください。
					</dd>
					<dt>薄い下線についての新しい質問</dt>
					<dd>
						<a href="/rules/link-line-contrast/"><code>link-line-contrast</code></a>は、3:1を下回る下線やボーダーだけでテキストと区別されているリンクについて確認を求めます。不合格になることはありません。
					</dd>
					<dt>一部の不合格が質問になりました</dt>
					<dd>
						<a href="/rules/aria-prohibited-attr/"><code>aria-prohibited-attr</code></a>、<a href="/rules/label-in-name/"><code>label-in-name</code></a>、<a href="/rules/link-in-text-block/"><code>link-in-text-block</code></a>は、ページから問題があると証明できない場合に確認を求めます。
					</dd>
					<dt>1.21.1では、より多くのテキストを測定します</dt>
					<dd>
						これまで確認を求めていた3種類のテキストを測定します。アイコンの横にあるテキストと、下を何も通らない固定サイドバー内のテキストは、合格または不合格になります。影があっても7:1以上を保つテキストは合格になります。
					</dd>
					<dt>1.21.1では、3つのルールが変わります</dt>
					<dd>
						<a href="/rules/table-th-has-data-cells/"><code>table-th-has-data-cells</code></a>は、見出しのすべてのセルが別の見出しを示している場合、確認を求める代わりに不合格にします。<a href="/rules/aria-allowed-attr/"><code>aria-allowed-attr</code></a>は、単純なリスト項目も検査します。<a href="/rules/css-hidden-focus/"><code>css-hidden-focus</code></a>は、フォーカス時のルールで変化しても画面外に残る要素について確認を求めます。
					</dd>
				</dl>
				<p>
					完全な一覧はcoreの<a href="https://github.com/SureA11y/core/blob/main/CHANGELOG.md">変更履歴</a>にあります。保存したベースラインについては、<a href="#baseline-after-upgrade">ベースラインの項目</a>を参照してください。
				</p>
			</article>

			<article>
				<h2 id="results-changed-1-20">「core 1.20にアップグレードしたら、結果が変わった」</h2>
				<p>
					1.20.0では、すべての検出結果を人への影響で段階づけ、59のルールのデフォルトの重大度が変わります。判定結果は、ARIAのルール1つを除いて変わりません。1.20.1では、jsdom 31での結果がブラウザーと一致します。気づく可能性があるのは次の点です。
				</p>
				<dl>
					<dt>検出結果ごとの重大度</dt>
					<dd>
						不合格または未判定の検出結果は、それぞれ自身の<code>severity</code>と、その理由を示す<code>severityBasis</code>を持ちます。結果の重大度はその検出結果の中で最も高いものなので、ページによってはルールのデフォルトより低くなることがあります。各ルールのページにそのレベルが載っています。<a href="/results-reports/output-schema/#severity-per-finding">検出結果ごとの重大度</a>を参照してください。
					</dd>
					<dt>59のルールの新しいデフォルトの重大度</dt>
					<dd>
						それぞれ、その達成基準が与える最も高いレベルになります。CIのゲートを確認してください。1,737のテストページでは、<code>critical</code>でのゲートで不合格になるページが75増えます。主に名前のないリンク、ボタン、メニュー項目によるものです。
					</dd>
					<dd>
						<code>serious</code>でのゲートでは不合格が243減ります。主な理由は、<code>moderate</code>になったページタイトルの欠落です。<code>moderate</code>でのゲートでは18減ります。移動の一部は次のとおりです。
					</dd>
					<dd>
						<ul>
							<li>
								<code>button-name-present</code>、<code>link-name-present</code>、<code>menuitem-name-present</code>：<code>serious</code>から<code>critical</code>へ
							</li>
							<li>
								<code>img-alt-quality</code>、<code>link-name-quality</code>：<code>minor</code>から<code>serious</code>へ
							</li>
							<li>
								<code>page-title-present</code>、<code>iframe-name-present</code>：<code>serious</code>から<code>moderate</code>へ
							</li>
							<li>
								<code>heading-order</code>：<code>minor</code>から<code>moderate</code>へ
							</li>
						</ul>
					</dd>
					<dt>コントラストはWCAGの比で段階づける</dt>
					<dd>
						3:1以上でしきい値に届かないテキストは<code>moderate</code>、3:1未満は<code>serious</code>です。AAの比を満たす<code>contrast-enhanced</code>のテキストは<code>minor</code>です。<code>contrast-minimum</code>と<code>contrast-enhanced</code>が列挙する検出結果は最大50件で、その重大度は見つかったすべての中で最も悪いものになります。
					</dd>
					<dt><code>text-spacing-content-loss</code>は何が切れたかを示す</dt>
					<dd>
						<code>TEXT_CLIPPED</code>の検出結果は<code>data.details.hiddenText</code>を持ちます。最後の単語の末尾だけが隠れるものは<code>moderate</code>です。単語全体以上、数字や記号、テキスト全体が隠れるものは<code>serious</code>です。
					</dd>
					<dd>
						そのため、テキスト間隔の不合格が単語の末尾の切れだけのページでは、<code>serious</code>でのゲートは失敗しなくなります。そのページでもルール自体は不合格のままです。<a href="/rules/text-spacing-content-loss/"><code>text-spacing-content-loss</code></a>を参照してください。
					</dd>
					<dt>radiogroupのほかの内容は問いになる</dt>
					<dd>
						選択できるカードのように、<code>role="radiogroup"</code>のラジオボタンの横にある画像、見出し、リンクは、<a href="/rules/aria-prohibited-children/"><code>aria-prohibited-children</code></a>で不合格になっていました。WAI-ARIA 1.3はradiogroupにほかの内容を認めているため、<code>ARIA_PROHIBITED_CHILD_RADIOGROUP</code>のもとで<code>cantTell</code>になります。
					</dd>
					<dd>
						その手順では、各ラジオボタンが引き続きラベルとグループ内の位置とともに読み上げられるかを確認します。ラジオボタンのないradiogroupは、引き続き<code>aria-required-children</code>で不合格になります。1.19で書いたベースラインは、移動した検出結果と引き続き一致します。
					</dd>
					<dt>検出結果ごとに読むゲート</dt>
					<dd>
						CLI 1.8.0では、<code>--baseline</code>での新しい不合格と、<code>--fail-on-lean</code>での不合格の可能性が高いものは、それぞれ自身の重大度で数えられます。サマリーには、段階づけられた各検出結果の重大度と理由が表示されます。CLIの<a href="/getting-started/cli/#failing-only-on-serious-problems">重大な問題でだけ失敗させる</a>を参照してください。
					</dd>
					<dd>
						2.1.0のバインディングとtest-matchersは、失敗メッセージの各検出結果にそれ自身の重大度で印を付けます。テストが失敗するかどうかは、引き続きルールの重大度で決まります。
					</dd>
					<dt>パック</dt>
					<dd>
						要件の<code>laws</code>が安定版になったため、それを使うパックは<code>^</code>の範囲を宣言できます。core 1.20以降では、パックのルールが検出結果を段階づけることができます。WAI-ARIAパック1.2.0にはcore 1.20が必要です。パックの<a href="/configuration/packs/#severity-levels">ルールが重大度を段階づける方法</a>を参照してください。
					</dd>
					<dt>1.20.1では、jsdom 31での結果がブラウザーと一致します</dt>
					<dd>
						jsdom 31は、<code>var()</code>、<code>em</code>、<code>calc()</code>、フォントサイズのキーワード、フレックスの項目をブラウザーと同じように計算し、<code>@layer</code>、<code>@supports</code>、<code>@media</code>を自分で適用します。エンジンはそれらをjsdomに任せるので、Tailwindの<code>hidden md:block</code>が隠れていると判断されることはなくなりました。jsdom 29では何も変わりません。<a href="/help/known-limitations/">既知の制限事項</a>を参照してください。
					</dd>
					<dd>
						jsdom 31でのスキャンにかかる時間も大幅に短くなりました。大きなテストページで56秒が6.7秒になりました。jsdomのセットアップファイルでは、jsdom 31が<code>load</code>をjsdom 29より遅く発生させても、<code>{"liveRegionHookScript({ early: true })"}</code>は最初からドキュメントを監視します。
					</dd>
					<dt>1.20.1のそのほかの修正</dt>
					<dd>
						<ul>
							<li>スタイルを計算しないウィンドウ（閉じたウィンドウなど）でも、<code>contrast.rootCanvasFallback</code>を受け付けます。</li>
							<li>ページのスタイルシートを取得した後でルールの時間が足りなくなった場合、<code>engine.incomplete.timeBudgetMs</code>はスキャン全体の時間の上限を示します。</li>
							<li>HTMLレポートの「確認方法」の切り替えは閉じた状態で高さ24pxになり、手順のページは320pxで横にスクロールしなくなりました。</li>
						</ul>
					</dd>
				</dl>
				<p>
					重大度が変わったすべてのルールを含む変更の一覧は、coreの<a href={`${core}/CHANGELOG.md`}><code>CHANGELOG.md</code></a>にあります。
				</p>
			</article>

			<article>
				<h2 id="runonly-threw">
					「<code>runOnly</code>がエラーを投げた：<span lang="en">no rule or tag named …</span>、または<span lang="en">either rule ids or tags</span>」
				</h2>
				<p>
					<code>runOnly</code>に配列そのものや文字列を渡す場合は、ルールIDだけかタグだけを指定し、どの値も存在している必要があります。1.10.0以降、それはどちらかとして読まれます（<a href="/configuration/engine-options/">エンジンオプション</a>を参照してください）。次の2つの場合はエラーを投げます。
				</p>
				<dl>
					<dt>どのルールもタグも指していない値</dt>
					<dd>
						たいていはタイプミスです（<code>runOnly: ['img-alt-presnt']</code>）。IDを<code>getChecksCatalog()</code>と照らし合わせてください。大文字小文字は原因になりません。ルールIDとタグは大文字小文字を問わず照合されるので、<code>IMG-ALT-PRESENT</code>は<code>img-alt-present</code>を選択します。
					</dd>
					<dt>1つの配列にルールIDとタグが混在している場合</dt>
					<dd>
						たとえば<code>runOnly: ['img-alt-present', 'wcag2a']</code>です。組み合わせるにはオブジェクト形式を使います。
					</dd>
				</dl>
				<CodeBlock
					lang="js"
					lines={[
						"runOnly: {",
						"  includeRuleIds: ['img-alt-present'],",
						"  tags: ['wcag2a'],",
						"  includeMode: 'or',",
						"}",
					]}
				/>
				<p>1.10.0より前は、配列そのものを渡すと無視され、すべてのルールが実行されていました。</p>
				<p>
					オブジェクト形式も、リスト内のどの値もルールやタグを指していない場合は、<code>code: 'INVALID_RUN_ONLY'</code>付きでエラーを投げます。対象は<code>{"{ includeRuleIds }"}</code>、<code>{"{ tags }"}</code>、<code>{"{ type: 'tag', values }"}</code>、<code>engineOptions.rules.include</code>、<code>.tags.include</code>です。メッセージは<code>runOnly.tags: no tag named "wcag2.2aa".</code>のようになります。
				</p>
				<p>
					以前はルールが1つも実行されず、問題のない合格のように見えていました。既知の値と並んだ未知の値が1つだけの場合や、除外リスト内の未知の値は、<code>console.warn</code>を出力するだけです。
				</p>
			</article>

			<article>
				<h2 id="tags-and-rules-run-nothing">
					「タグとルールIDを選んだら、スキャンがルールを1つも実行しなかったのに問題のない結果に見える」
				</h2>
				<p>
					指定したタグとルールIDに、共通するルールがありません。デフォルトの<code>includeMode: 'and'</code>のもとでは、両方を含む選択は、両方に一致するルールだけを実行します。
				</p>
				<p>
					<code>region</code>は<code>wcag2a</code>タグを持たないベストプラクティスなので、<code>.withTags('wcag2a').withRules('region')</code>は何も実行しません。ルールを1つも実行しないスキャンには不合格がありません。エンジンはページのコンソールに警告を出しますが、テストの実行ではそれは表示されません。<code>INVALID_RUN_ONLY</code>を投げるのは<code>strictOptions</code>のもとでだけです。
				</p>
				<p>どちらかに一致するルールを実行するには、そう指定します。</p>
				<ul>
					<li>
						バインディングでは<code>.includeMode('or')</code>
					</li>
					<li>
						<code>runOnly</code>では<code>includeMode: 'or'</code>（上の項目のとおり）
					</li>
					<li>
						<a href="/getting-started/cli/">CLI</a>では<code>--include-mode or</code>。バージョン1.3.0以降のCLIは、2つに共通するルールがない場合、そのヒントを示して終了コード<code>2</code>で終了します。
					</li>
				</ul>
				<p>
					何も選ばない選択を実行前に見つけるには、ビルダーの<code>plannedChecks()</code>を確認してください。スキャンが実行するルールを、ページなしで求めます（Cypressではchainableを返します）。
				</p>
				<CodeBlock
					lang="js"
					lines={[
						"const builder = new A11yCoreBuilder({ page })",
						"  .withTags('wcag2a')",
						"  .withRules('region')",
						"  .includeMode('or'); // the wcag2a rules, plus region",
						"",
						"if (builder.plannedChecks().length === 0) {",
						"  throw new Error('This selection runs no rule.');",
						"}",
					]}
				/>
				<p>
					選択の各部分がどう組み合わさるかは、<a href="/configuration/engine-options/#via-runonly-4th-argument">エンジンオプション</a>を参照してください。
				</p>
			</article>

			<article>
				<h2 id="untested-wcag-tag">
					「<code>runOnly.tags: no rules for WCAG 2.2 Level A ("wcag22a")</code>」
				</h2>
				<p>
					そのタグにはルールがないので、その達成基準には手動確認が必要です。リストの残りは引き続き実行されます。
				</p>
				<p>
					WCAGのバージョンとレベルを表す9つのタグ（<code>wcag2a</code>から<code>wcag22aaa</code>まで）は常に既知です。そのうち3つには、達成基準に自動チェックがないためルールがありません。<code>wcag21aaa</code>、<code>wcag22a</code>、<code>wcag22aaa</code>です。ほかのタグと並べてこれらを指定すると、<code>console.info</code>でこの行が出力されます。
				</p>
				<p>この行を出力しないようにするには：</p>
				<ul>
					<li>
						<code>engineOptions.logUntestedWcag: false</code>を渡します。
					</li>
					<li>
						または、タグを指定しない目標による選択を使います。<code>{"runOnly: { wcag: { version: '2.2', level: 'AA' } }"}</code>です。<a href="/configuration/engine-options/#selecting-by-wcag-target-runonlywcag">WCAGの目標で選ぶ</a>を参照してください。
					</li>
				</ul>
				<p>
					このようなタグだけのリストでは何も実行されないため、同じ説明とともに<code>INVALID_RUN_ONLY</code>を投げます。
				</p>
			</article>

			<article>
				<h2 id="invalid-wcag-target">
					「<code>runOnly.wcag.version must be …</code>」または「<code>runOnly.bestPractices must be true or false …</code>」
				</h2>
				<p>
					WCAGの目標のフィールドに、受け付けない値が指定されています。意図しない選択で実行するのではなく、フィールドと値を示して<code>INVALID_RUN_ONLY</code>を投げます。受け付ける値は次のとおりです。
				</p>
				<dl>
					<dt>
						<code>runOnly.wcag.version</code>
					</dt>
					<dd>
						文字列の<code>'2.0'</code>、<code>'2.1'</code>、<code>'2.2'</code>のいずれか。数値の<code>2.2</code>は拒否されます。
					</dd>
					<dt>
						<code>runOnly.wcag.level</code>
					</dt>
					<dd>
						<code>'A'</code>、<code>'AA'</code>、<code>'AAA'</code>のいずれか。
					</dd>
					<dt>
						<code>runOnly.bestPractices</code>
					</dt>
					<dd>
						<code>true</code>か<code>false</code>。
					</dd>
				</dl>
			</article>

			<article>
				<h2 id="invalid-engine-options">
					「<code>engineOptions: unknown option "lcoale" (did you mean "locale"?)</code>」、またはスキャンが<code>INVALID_ENGINE_OPTIONS</code>を投げた
				</h2>
				<p>
					オプションのキーの綴りが誤っています。綴りを直してください。スキャンはそのキーがないものとして実行されます。
				</p>
				<p>
					既知のキーと1文字か2文字だけ違うキーは、大文字小文字を問わず、警告されたうえで無視されます。それ以外の未知のキーには何も出力されません。カスタムルールは<code>ctx.engineOptions</code>から独自の設定を読めるためです。
				</p>
				<p>
					<code>engineOptions.strictOptions: true</code>を指定すると、スキャンは代わりに<code>code: 'INVALID_ENGINE_OPTIONS'</code>付きでエラーを投げます。エンジンが読まないキー（入れ子のものを含む）や、型が誤っているか集合の外にある値が対象です。それぞれを最も近い既知のキーとともに示し、エラーの<code>problems</code>がそれらを列挙します。<a href="/configuration/engine-options/#catching-mistakes-in-the-options-strictoptions">オプションの誤りを見つける</a>を参照してください。
				</p>
			</article>

			<article>
				<h2 id="custom-rule-rollup">
					「カスタムルールは不合格なのに、WCAGの集約は不合格にならない」
				</h2>
				<p>
					そのルールがどの達成基準にも対応付けられていません。カスタムルールがWCAGの集約（<code>rulesResults</code>）に算入されるのは、対応付けた各達成基準の分だけです。
				</p>
				<p>
					<code>meta.wcagSc: ['1.1.1']</code>か、<code>meta.normativeMappings</code>のWCAGのエントリーを指定してください。どちらもなければ、どの集約にも入りません。実行されなかったカスタムルール（<code>skippedCustomRules</code>に列挙されます）も算入されません。
				</p>
				<p>
					組み込みルールの上書きは、それ自身の対応付けが示す場所にだけ算入されます。対応付けを宣言しない上書きは、組み込みルールが算入されていた集約から外れます。警告がそれらを示します。<code>customRules: "…" overrides a built-in rule but maps to none of the criteria of …</code>そこに残すには、組み込みルールの達成基準を指定してください。
				</p>
			</article>

			<article>
				<h2 id="contextselector-matched-nothing">
					「範囲を絞ったスキャンですべてが<code>notApplicable</code>になる」、または「<code>contextSelector</code>がエラーを投げた：<span lang="en">… is not a valid CSS selector</span>」
				</h2>
				<p>
					<code>contextSelector</code>がどの要素にも一致しなかったか、有効ではありません。1.10.0以降、どの要素にも一致しないものは何もスキャンせず、ブラウザーが解析できないものはエラーを投げます（<a href="/configuration/engine-options/">エンジンオプション</a>を参照してください）。
				</p>
				<dl>
					<dt>
						すべてが<code>notApplicable</code>になる
					</dt>
					<dd>
						<code>result.contextMatch</code>を確認してください。<code>elementCount: 0</code>はセレクターが何にも一致せず、何もスキャンされなかったことを意味します。これは問題のない結果ではありません。<code>unmatchedSelectors</code>にそのセレクターが示されます。
					</dd>
					<dd>
						タイプミスがないか確認してください。読み込み後にスクリプトが描画するコンテンツなら、スキャンの時点でその要素がもうページ上にあるかも確認してください。
					</dd>
					<dt>
						<code>code: 'INVALID_CONTEXT_SELECTOR'</code>付きでスキャンがエラーを投げた
					</dt>
					<dd>
						メッセージと、エラーの<code>selector</code>に示されたセレクターが、有効なCSSではありません。たとえば<code>'#main['</code>や<code>&gt;&gt;&gt;</code>結合子です。
					</dd>
					<dd>
						あるいは、範囲が要素や<code>{"{ include, exclude }"}</code>オブジェクトのように、そもそもセレクターではありません。メッセージは渡されたものを示します。その要素に一致するセレクターを渡し、除外は<code>engineOptions.excludeSelectors</code>で指定してください。
					</dd>
				</dl>
				<p>
					以前は、これらの場合はどれも代わりにページ全体をスキャンしていました。何にも一致しないセレクターや解析できないセレクターは1.10.0まで、セレクターではない範囲は1.10.0でもそうでした。
				</p>
			</article>

			<article>
				<h2 id="page-builtins-broken">「スキャンが<code>PAGE_BUILTINS_BROKEN</code>を投げた」</h2>
				<p>
					ページ自身のスクリプトが、エンジンが依存するJavaScriptの組み込みオブジェクトを変更しています。そのページのスキャンは、もっともらしく見えて誤っている結果を返しかねないので、エンジンは止まります。
				</p>
				<p>
					組み込みオブジェクトには<code>Array.prototype.filter</code>、<code>Map</code>、<code>JSON.stringify</code>などや、<code>Object.prototype</code>のゲッターが含まれます。エラーのメッセージとその<code>broken</code>リストが、それぞれを示します。組み込みオブジェクトの壊れ方がひどく、チェック自体がエラーを投げた場合、リストは空です。
				</p>
				<p>
					ページのスクリプトがそれらを変更する前にスキャンしてください。バンドルをもっと早く注入するか、それを行うスクリプトを含まないビルドをスキャンします。<a href="/help/known-limitations/">既知の制限事項</a>を参照してください。
				</p>
				<h3>Object.prototypeに置かれた単純な値</h3>
				<p>
					スクリプトが<code>Object.prototype</code>に置いた単純な値（<code>Object.prototype.type = 'x'</code>。読み取り専用かどうかは問いません）は、core 1.18以降、スキャンを止めません。エンジンは自分のオブジェクトに設定するキーを、代入ではなく定義します。オプション、ルールの結果、判定結果が依存するレコードは自身のキーとして読むので、そうした値はそれらを変えません。
				</p>
				<p>
					内部のレコードがすべてそのように読まれているわけではまだないため、そうした名前の値が結果を変えることはまだありえます。結果を変えたことがわかっている名前は、jsdomとChromiumでテストされています。
				</p>
				<p>
					ページ自身のDOMオブジェクトが継承するプロパティ（<code>disabled</code>、<code>getAttribute</code>）の値はそれらのオブジェクトを変え、エンジンはページが残したとおりにそれらを読みます。スキャンも<code>Object.prototype</code>を変えないので、スキャン中に実行されるページ自身のコードからは、ページが残したとおりに見えます。
				</p>
				<p>そこに置かれた、エラーを投げるか値を返すゲッターは、上のとおり引き続きスキャンを止めます。</p>
				<h3>
					<code>broken</code>が<code>Array.from</code>だけの場合
				</h3>
				<p>
					ページがそれを置き換えていて（PrototypeとMooToolsがそうします）、スキャン中のパックのルールかカスタムルールがそれを使っています。coreのルールは1.16以降、それを使いません。
				</p>
				<p>
					そのルールをスプレッド構文（<code>[...x]</code>、<code>[...x].map(f)</code>）で書くか、選択から外してください。<a href="/configuration/packs/#wai-aria-pack">WAI-ARIAのパック</a>は1.0.2より前のリリースで<code>Array.from</code>を使っていました。更新してください。
				</p>
			</article>

			<article>
				<h2 id="scan-never-returns">「スキャンがいつまでも返らない」</h2>
				<p>
					ページ内の何かがスキャンを止めています。戻らないゲッターやスクリプト、あるいはパックやカスタムルールのループです。いったん始まったスキャンを、ページ内から止める手段はありません。
				</p>
				<p>
					スキャンを開始する側で制限時間を設け、それを過ぎたらそのタブを諦めてください。PlaywrightとPuppeteerでの方法は<a href="/getting-started/standalone/#a-time-limit-on-a-scan">スタンドアロン</a>にあります。jsdomでは、スキャンをワーカースレッドか子プロセスで実行してください。
				</p>
			</article>

			<article>
				<h2 id="scan-time">「アップデート後にスキャンが遅くなった」</h2>
				<p>
					リリースによってルールのコストが増えることがあります。たいていは、ページのより多くの部分を確認するようになったためです。リリースでルールのコストが変わったときは、coreの<a href={`${core}/CHANGELOG.md`}><code>CHANGELOG.md</code></a>に記載されます。
				</p>
				<p>
					スキャンにかかる時間の大半は、ブラウザーでのスタイルとレイアウトの処理です。エンジンだけでなく、ページ、マシン、ブラウザーにも左右されます。
				</p>
				<p>
					GitHub上の<a href={`${core}/docs/PERFORMANCE.md`}><code>PERFORMANCE.md</code></a>には、リリースごとのスキャン時間が、同じページでの以前のリリースに対する比率として、計測方法とともに記録されています。
				</p>
				<p>
					遅くなっても検出が増えたルールは、見つけるものの分だけ時間がかかっているのかもしれません。結果が同じなのに遅くなったルールは退行なので、<a href="https://github.com/SureA11y/core/issues">報告</a>してください。
				</p>
				<p>
					複数のプロファイルでの同時のスキャン（<code>profile: ['wcag22-aa', 'wai-aria-1.2']</code>）は、プロファイルごとに1回ページをスキャンします。その回数分のスキャンとほぼ同じ時間がかかります。
				</p>
			</article>

			<article>
				<h2 id="profile-not-run">
					「プロファイルが実行されなかった」、または<code>engine.profilesNotRun</code>が空でない
				</h2>
				<p>
					複数のプロファイルでのスキャンで、1つのプロファイルが実行できませんでした。それは理由とともに<code>engine.profilesNotRun</code>に列挙され、ほかのプロファイルは引き続き実行されます。理由は次のいずれかです。
				</p>
				<dl>
					<dt>
						<code>unknown-profile</code>
					</dt>
					<dd>
						そのようなプロファイルはありません。パックのプロファイルには、そのパックを<code>packs</code>に渡す必要があります。
					</dd>
					<dt>
						<code>pack-skipped</code>
					</dt>
					<dd>
						そのパックが実行されませんでした。<a href="#pack-did-not-run">「パックが実行されなかった」</a>を参照してください。
					</dd>
					<dt>
						<code>overridden-by-selection</code>
					</dt>
					<dd>
						<code>runOnly</code>の含める指定、または<code>engineOptions</code>のルールIDやタグが、すべてのプロファイルについて代わりにルールを選びました。
					</dd>
				</dl>
				<p>そうしたスキャンは求められたより少なく判定したことになるので、次のようになります。</p>
				<ul>
					<li>
						SARIFとJUnitは、<code>allowProfilesNotRun: true</code>を指定しない限りエラーを報告します。
					</li>
					<li>
						CLIは、<code>--allow-profiles-not-run</code>を付けない限り終了コード<code>2</code>で終了します。
					</li>
					<li>
						バインディングは<code>'profile-not-run'</code>のスキャンギャップを報告します。
					</li>
					<li>test-matchersはアサーションを失敗させます。</li>
				</ul>
				<p>
					<a href="/configuration/engine-options/#several-profiles">エンジンオプション</a>を参照してください。
				</p>
			</article>

			<article>
				<h2 id="pack-did-not-run">「パックが実行されなかった」、または<code>skippedPacks</code>が空でない</h2>
				<p>
					パックがインストールされているcoreと合わないため、スキャンはそのパックなしで実行されました。警告を出し、理由とともにパックを<code>result.skippedPacks</code>に列挙します。<code>strictOptions</code>のもとではエラーを投げます。
				</p>
				<p>パックがスキップされるのは、次の場合です。</p>
				<ul>
					<li>
						<code>core</code>の範囲が、インストールされているcoreを含まない
					</li>
					<li>パックが妥当でない</li>
					<li>coreと両立しない（名前空間の外にあるルールID、coreが持つ辞書のキー）</li>
					<li>
						ページ内で、<code>engineOptions.packs</code>で指定されたのに、どの<code>packScript</code>の呼び出しも登録していないか、別のバージョンのcoreで登録された
					</li>
				</ul>
				<p>
					バインディングはこれを<code>'pack-skipped'</code>のスキャンギャップとして報告し、test-matchersはアサーションを失敗させ、CLIは終了コード<code>2</code>で終了します。
				</p>
				<p>
					パックは<code>@surea11y/core</code>およびそれを実行するパッケージと並べてインストールし、3つが同じcoreを共有するようにしてください。<a href="/configuration/packs/#when-a-pack-doesnt-run">パック</a>を参照してください。
				</p>
			</article>

			<article>
				<h2>「カスタムルールが、はっきりした理由もなく常に<code>cantTell</code>を返す」</h2>
				<p>
					<code>runInPage</code>が、自身の本体の外にある変数を使っている可能性が高いです。結果の<code>error</code>フィールドを確認してください。<code>"&lt;something&gt; is not defined"</code>と書かれています。
				</p>
				<p>
					その変数は、モジュールスコープの<code>const</code>、インポートしたヘルパーなど、<code>ctx.*</code>を経由せずに参照しているものです。<code>runInPage</code>はソースコードの文字列にシリアライズされ、後でページ内で評価し直されます。そのため<strong>ビルドではこれを検出できず、ルールを実行して初めてわかります</strong>。失敗はクラッシュではなく、情報に乏しいとはいえふつうの結果に見えます。
				</p>
				<p>
					修正方法は、値を<code>runInPage</code>の中に移すか、<code>ctx.rule</code>／<code>ctx.helpers</code>経由で渡すことです。詳しい説明は、GitHub上の<a href={`${core}/docs/RULE_AUTHORING.md`}><code>RULE_AUTHORING.md</code></a>の§1.1を参照してください。
				</p>
			</article>

			<article>
				<h2>
					「ジオメトリに依存するルール（
					<code>target-size-minimum</code>
					など）が常に
					<code>notApplicable</code>
					を返す」
				</h2>
				<p>
					CSSレイアウトのないjsdomでスキャンしています。<strong>実際のレイアウトが必要なルールは、jsdomでは推測せずに<code>notApplicable</code>を報告します。</strong>そこでは<code>getBoundingClientRect()</code>が常にゼロのジオメトリを返します。
				</p>
				<p>
					これらのルールで実際の検出結果を得るには、PuppeteerかPlaywrightを使って実際のブラウザーでスキャンしてください。方法は、GitHub上の<a href={`${core}/docs/INTEGRATION.md`}><code>INTEGRATION.md</code></a>の<span lang="en">Pattern 2</span>にあります。<a href="/help/known-limitations/">既知の制限事項</a>も参照してください。
				</p>
			</article>

			<article>
				<h2 id="framed-page-rules">
					「フレームの中で、タイトル、言語、ランドマークのルールが<code>notApplicable</code>になる」
				</h2>
				<p>
					core 1.15以降、フレーム内に表示された文書は、それ自体で1つのページではありません。人々が使うタイトル、言語、ランドマークを持つのはフレームを囲むページです。また、ブラウザーはフレーム内の文書のビューポートの<code>&lt;meta&gt;</code>を無視します。
				</p>
				<p>
					フレームの中では、次のルールが<code>notApplicable</code>になります。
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
						<code>region</code>、<code>bypass-blocks-present</code>、<code>landmark-one-main</code>、<code>page-has-heading-one</code>
					</li>
				</ul>
				<p>
					テスト対象のページを自身のフレームの中に表示するテストランナーは、<code>engineOptions.topLevelDocument: true</code>を設定します。<a href="/getting-started/cypress/">@surea11y/cypress</a> 1.6.0は自動で設定します。<a href="/configuration/engine-options/">エンジンオプション</a>を参照してください。
				</p>
			</article>

			<article>
				<h2 id="web-component-canttell">
					「Webコンポーネントが<code>cantTell</code>（<code>name_internals</code>）になる」
				</h2>
				<p>
					そのコンポーネントは<code>ElementInternals</code>をプライベートフィールドに保持しており、ページのスクリプトからは読めません。スキャンで判定できるようにするには、internalsフックをインストールしてください。
				</p>
				<p>
					カスタム要素は、<code>ElementInternals</code>を通じて自分に名前を付けたり、状態を設定したり、ロールを与えたりできます。プライベートフィールド（<code>#internals</code>）に保持したものはブラウザーによって公開されますが、読み戻せません。1.12以降、エンジンはプロパティ（<code>_internals</code>、<code>internals</code>など）に保持されたinternalsを読み取ります。
				</p>
				<p>
					読み取れる名前や必須の状態がないほかの定義済みカスタム要素については、不合格にする代わりに確認を求めます（<code>name_internals</code>、<code>state_internals</code>）。
				</p>
				<p>
					ページのスクリプトが動く前にフックをインストールしてください。<code>installInternalsHook()</code>に渡すものは次のとおりです。
				</p>
				<ul>
					<li>
						<a href="/getting-started/playwright/">Playwright</a>ではページかコンテキスト
					</li>
					<li>
						<a href="/getting-started/puppeteer/">Puppeteer</a>ではページ
					</li>
					<li>
						<a href="/getting-started/selenium/">Selenium</a>ではドライバー
					</li>
					<li>
						<a href="/getting-started/webdriverio/">WebdriverIO</a>ではブラウザー
					</li>
					<li>
						<a href="/getting-started/cypress/">Cypress</a>ではサポートファイルか<code>onBeforeLoad</code>
					</li>
					<li>
						<a href="/getting-started/test-matchers/">test-matchers</a>ではセットアップファイル
					</li>
				</ul>
				<p>
					自分で用意したページには、coreの<code>internalsHookScript()</code>を使います。フックが動いたかどうかは、結果の<code>engine.environment.internalsHook</code>（<code>'early'</code>または<code>'late'</code>）でわかります。
				</p>
				<p>
					フックがあると、ページ上のどのスクリプトもすべてのコンポーネントのinternalsを読めるため、テストと監査のための実行に限って使うものです。<a href="/help/known-limitations/">既知の制限事項</a>を参照してください。
				</p>
			</article>

			<article>
				<h2>
					「
					<code>fail</code>
					／
					<code>cantTell</code>
					の検出箇所しか表示されない。合格した要素の一覧はどこにあるのか」
				</h2>
				<p>
					<strong>設計上、ありません。エンジンが列挙するのはルールが指摘した要素だけで、<em>合格</em>とした要素は列挙しません。</strong>
				</p>
				<p>
					ルール全体の<code>outcome: 'pass'</code>は「適用対象が存在し、どれも指摘されなかった」ことを意味し、<code>occurrences</code>は<code>[]</code>です。どの要素がチェックされて問題なしとされたかは公開されていません。<a href="/results-reports/output-schema/">出力スキーマ</a>を参照してください。
				</p>
				<p>
					例外はコントラストのルールです。その<code>pass</code>には、<code>selector</code>が空の出現箇所が1つ付きます。これは要素ではなく、スキャンについて説明するもの（対象となり計算できたテキストがどれだけあったか）です。
				</p>
			</article>

			<article>
				<h2>
					「反応するはずのルールが、問題があるとわかっているページで
					<code>notApplicable</code>
					を返した、または何も見つけなかった」
				</h2>
				<p>よくある原因は2つあります。可能性の高い順に挙げます。</p>
				<ol>
					<li>
						<strong>要素がアクセシビリティツリーから除外されている</strong>：<code>aria-hidden="true"</code>、<code>display: none</code>、<code>visibility: hidden</code>、<code>hidden</code>、または<code>inert</code>の祖先要素によるものです。ほとんどのルールは、支援技術からすでに見えないコンテンツをスキップします。チェックしても意味がなく、どのユーザーも出会わないコンテンツに対して誤解を招く<code>fail</code>を出しかねないからです。
					</li>
					<li>
						<strong>
							<code>excludeSelectors</code>
						</strong>
						：直接、または共有設定を通じて設定している場合、それが要素に一致していないか確認してください。
					</li>
				</ol>
				<p>
					1つ目の除外が意味をなさない場合に、それを行わないルールもあります。<code>no-autoplay-audio</code>がその1つで、非表示のオーディオでも音は鳴ります。<code>src/checks/</code>にある各ルールの先頭のコメント（<code>@applicability</code>）にそれが書かれています。
				</p>
				<p>
					<code>excludeSelectors</code>は、<code>engineOptions.rules[ruleId].excludeSelectors</code>で1つのルールにだけ設定することもできます（<a href="/configuration/engine-options/#rule-scoped-excludeselectors">エンジンオプション</a>を参照）。1つのルールが1つの要素に対してだけ<code>notApplicable</code>／<code>pass</code>を返し続ける場合は、グローバルの除外リストだけでなく、そのルール自身の除外リストも確認してください。
				</p>
			</article>

			<article>
				<h2 id="why-criterion-canttell">「チェックはすべて<code>pass</code>なのに、なぜWCAGの各達成基準が<code>cantTell</code>なのか」</h2>
				<p>
					ルールがチェックするのは、各達成基準が求めることの一部だけだからです。<code>rulesResults</code>のWCAGの集約が<code>pass</code>になるのは、その達成基準のすべてをルールがチェックする場合だけで、そうした達成基準はまだ1つも挙げられていません（<code>src/coverage/complete-applicability.js</code>の<code>COMPLETE_CHECK</code>）。これは1.14からです。
				</p>
				<p>
					達成基準のルールがすべて<code>pass</code>のとき、その集約は<code>reasonCode</code>が<code>composite.rollup.cantTell.partialCheck</code>の<code>cantTell</code>になります。ルールがチェックする部分は満たされていて、残りは人が確認します。たとえば<a href="/rules/html-lang-attr-present/"><code>html-lang-attr-present</code></a>は、<code>{'<html lang="fr">'}</code>が言語を示していることを確かめますが、ページがフランス語で書かれていることは確かめません。
				</p>
				<p>
					同じように、ルールが何も見つけなかった達成基準が<code>notApplicable</code>になるのは、その達成基準が適用されるすべてのケースをルールが見つけられる場合だけです。それ以外は<code>composite.rollup.cantTell.partialCoverage</code>の<code>cantTell</code>です。
				</p>
				<p>
					不合格のルールがあれば、その達成基準は引き続き不合格になります。これらは「チェックは問題なし、確認が必要」「チェックする対象が見つからない」として表示し、<code>pass</code>として表示しないでください。<a href="/conformance/wcag-mapping/#when-a-criterion-passes">WCAG適合性との対応</a>を参照してください。
				</p>
			</article>

			<article>
				<h2>「スキャン結果に不合格がないなら、そのページはWCAGに適合しているのか」</h2>
				<p>
					いいえ。<strong>ルールの<code>pass</code>が意味するのは、実行されたチェックが、スキャンしたページの範囲で問題なしだったということです。</strong><a href="/conformance/wcag-mapping/">WCAG適合性との対応</a>を参照してください。
				</p>
				<p>
					ページの一部に絞ったスキャン、一部のルールに限ったスキャン、jsdomで実行したスキャンは、チェックできる範囲が狭くなります。
				</p>
				<p>
					WCAGのかなりの部分は、正確な代替テキストや理解しやすいエラーメッセージのように、人の判断を必要とします。キーボードトラップやズーム時のリフローのように、エンジンではまったく行えない動的なテストを必要とするものもあります。<a href="/help/known-limitations/">既知の制限事項</a>はそれらを、意図的に網羅を目指さずに挙げています。
				</p>
				<p>
					残りは人が確認するものです。その方法は、coreの<a href="/conformance/procedures/">テスト手順</a>が達成基準ごとに示しています。
				</p>
			</article>

			<article>
				<h2>「<code>cantTell</code>は失敗として扱うべきか」</h2>
				<p>
					<strong>「人が確認する必要がある」として扱ってください。設計上、合格でも不合格でもありません。</strong>どれを選ぶにしても、これらの検出結果は不合格とは分けて扱ってください。よくある選択は3つです。
				</p>
				<dl>
					<dt>記録するだけで、ゲートにしない</dt>
					<dd>
						エンジンが判定できないと明言したものでビルドを失敗させると、みんながゲートを無視するようになりがちです。
					</dd>
					<dt>すべてをゲートにする</dt>
					<dd>マージ前にすべてをレビューしたいチーム向けです。</dd>
					<dt>fail寄りのものだけをゲートにする</dt>
					<dd>
						ページの手がかりが不合格を示している場合です。<a href="/results-reports/junit-report/#options">JUnit</a>と<a href="/results-reports/sarif-report/#options">SARIF</a>のレポートの<code>leanFailAs</code>、または<code>leaningFailures(result)</code>を使います。<a href="/results-reports/output-schema/#leans">傾き</a>を参照してください。
					</dd>
				</dl>
				<p>
					coreのルールの<code>cantTell</code>の検出結果は、それぞれ<code>howToCheck</code>で答え方を示します。
				</p>
				<p>
					カスタムポリシーの契約などでこの動作を変えるには、<a href={`${core}/docs/POLICY.md`}><code>POLICY.md</code></a>を参照してください。CIゲートの具体例は<a href={`${core}/docs/INTEGRATION.md#ci-gating-a-build-on-the-result`}><code>INTEGRATION.md</code></a>にあります。どちらもGitHub上にあります。
				</p>
			</article>

			<article>
				<h2>「ロケールが部分的にしか翻訳されていない場合はどうなるのか」</h2>
				<p>
					<strong>欠けている文字列は1つずつ英語にフォールバックし、空欄や壊れた結果にはなりません。</strong>部分的なロケールでも失敗することはなく、品質が段階的に下がるだけです。仕組みと現在の対応範囲は<a href="/configuration/locales/">ロケール</a>を参照してください。
				</p>
				<p>
					キーの一致は、core自身のビルドで強制しています。英語に追加された、または名前が変わったキーはすべて、ほかのすべてのロケールファイルに反映され、誰かが翻訳するまで英語のテキストを保持します。ロケールの文言が遅れることはあっても、キーが遅れることはありません。
				</p>
			</article>

			<article>
				<h2>
					「
					<code>runDomRulesInPage</code>
					と
					<code>runa11yCoreInPage</code>
					、どちらを使えばよいのか」
				</h2>
				<dl>
					<dt>
						<code>runDomRulesInPage</code>
					</dt>
					<dd>同じNodeプロセス内で直接呼び出す場合（jsdom）。</dd>
					<dt>
						<code>runa11yCoreInPage</code>
					</dt>
					<dd>
						<em>関数そのもの</em>を別のJavaScriptのレルムに渡す場合。ほぼ常にPuppeteerやPlaywrightの<code>page.evaluate</code>で、これは関数をソースコードの文字列にシリアライズし、ブラウザーのタブ内で再実行します。タブからはNodeのモジュールスコープにアクセスできません。
					</dd>
				</dl>
				<p>
					両方のパターンの完全な例は、GitHub上の<a href={`${core}/docs/INTEGRATION.md`}><code>INTEGRATION.md</code></a>にあります。
				</p>
			</article>

			<article>
				<h2 id="baseline-after-upgrade">「アップグレード後、ベースラインが既知の検出結果を新規として、そのエントリーをstaleとして報告する」</h2>
				<p>
					リリースで一部の理由コードが変わり、検出結果の識別子には理由コードが含まれます。コードを移すリリースは、1つのマイナー系列の間は古いコードとも一致させ、その後その移動を削除します。先に進む前に、ベースラインを書き換えるか再生成してください。
				</p>
				<dl>
					<dt>1.13から</dt>
					<dd>
						1.14では、理由コードを付けていなかった17のルールにコードが付き、いくつかのコードが原因ごとに分割されました。1.13で書いたベースラインは、<code>src/baseline-moves.json</code>によって、1.14.xでは引き続きそれらの検出結果と一致します。それらの移動を削除した1.15では、古いコードのエントリーは古くなり、その検出結果は新規になります。
					</dd>
					<dd>
						1.14.xのもとで<code>@surea11y/core/baseline</code>の<code>migrateBaselineEntries</code>でファイルのコードを書き換えてからアップグレードしてください。または、1.15のもとで再生成して差分を確認してください。
					</dd>
					<dt>1.14から1.17まで</dt>
					<dd>
						1.15、1.16、1.17は理由コードを移動していません。1.14で書いたベースラインは1.17まで引き続き一致します。
					</dd>
					<dt>1.17から</dt>
					<dd>
						1.18は2つのコードを原因ごとに分割します。<code>deprecated-elements-not-used</code>の<code>MARQUEE_STOPS_ONLY_ON_HOVER</code>と、<code>page-title-patterns</code>の<code>placeholderTitle</code>です。1.17で書いたベースラインは、1.18.xではそれらの検出結果と引き続き一致します。1.19はその移動を削除するので、その先に進む前に1.18のもとで書き換えるか再生成してください。
					</dd>
					<dt>1.18から</dt>
					<dd>1.19は理由コードを移動していません。1.18で書いたベースラインは1.19でも引き続き一致します。</dd>
					<dt>1.19から</dt>
					<dd>
						1.20は<code>aria-prohibited-children</code>の2つのコードを分割します。radiogroupの子のうちradioでないものは<code>ARIA_PROHIBITED_CHILD_RADIOGROUP</code>になります。1.19で書いたベースラインは、1.20.xではそれらの検出結果と引き続き一致します。1.21はその移動を削除するので、その先に進む前に1.20のもとで書き換えるか再生成してください。
					</dd>
					<dt>1.20から</dt>
					<dd>
						1.21は<code>contrast-enhanced</code>のコードを1つ移動します。<a href="/conformance/baseline/#moves-by-release">リリースごとの移動</a>を参照してください。1.20で書いたベースラインは、1.21.xでは引き続きそれと一致します。コントラストの検出結果が50件を超えていたページでは、残りが新規として報告されます。
					</dd>
					<dt>1.21から</dt>
					<dd>
						1.22は<code>link-in-text-block</code>のコードを1つ分割します。周囲のテキストと同じ色のリンクが対象です。<a href="/conformance/baseline/#moves-by-release">リリースごとの移動</a>を参照してください。このリンクは不合格ではなくなったので、そのエントリーは古くなり、削除できます。
					</dd>
				</dl>
				<p>
					アップグレードで判定結果が変わった検出結果は、それでも新規になったり消えたりします。その理由は変更履歴に書かれています。<a href="/conformance/baseline/#upgrading">ベースライン／許可リスト</a>を参照してください。
				</p>
			</article>

			<article>
				<h2 id="stylesheets-not-readable">「<code>css-orientation-lock</code>が<code>STYLESHEETS_NOT_READABLE</code>で確認を求める」</h2>
				<p>
					ページが、CDNやフォントサービスなど別のオリジンのスタイルシートを使っています。ページのスクリプトはそれを読めないため、CSSを読むルールはその内容がわかりません。
				</p>
				<p>
					そのテキストを<code>engineOptions.styleSheetTexts</code>でスキャンに渡してください。
				</p>
				<ul>
					<li>
						<code>preloadStyleSheets()</code>、またはブラウザーバンドルの<code>runa11yCoreInPageAsync</code>は、サーバーが共有しているものを取得します。
					</li>
					<li>ブラウザーを操作するツールなら、それ以外のものもページの外から取得できます。</li>
				</ul>
				<p>
					GitHub上の統合ガイド<a href={`${core}/docs/INTEGRATION.md#style-sheets-from-another-origin`}><code>INTEGRATION.md</code></a>の「<span lang="en">Style sheets from another origin</span>」を参照してください。
				</p>
			</article>

			<article>
				<h2 id="results-changed-1-19">「core 1.19にアップグレードしたら、結果が変わった」</h2>
				<p>
					1.19.0で変わる判定結果はありません。バインディングを通じてスキャンが速くなり、不合格だけでゲートする方法が加わります。1.19.1と1.19.2では、いくつかのルールのページの読み方が修正されます。気づく可能性があるのは次の点です。
				</p>
				<dl>
					<dt><code>undefined</code>のキーがなくなった</dt>
					<dd>
						結果には、値のないキーがいくつか含まれていました。3つのルールでのチェックの<code>summaryKey</code>と<code>i18nKey</code>、一部の検出結果の<code>data.details.backgroundFillType</code>や<code>data.details.attr</code>です。これらのキーは省かれるようになり、どのドライバーも同じ結果を返します。
					</dd>
					<dd>
						NodeでのJSON出力は変わりません。SeleniumとWebdriverIOはこれらの値を<code>null</code>として返していたため、それらに対する<code>=== null</code>のテストは一致しなくなります。スキャン結果のスナップショットを取るテストでは、これらのキーがなくなります。
					</dd>
					<dt>バインディング1.8.0でスキャンが速くなる</dt>
					<dd>
						バインディングは、coreのエンジンをドキュメントごとに一度だけページに送り、1.19ではドライバー向けの小さいビルドを送ります。同じドキュメントの以降のスキャンは引数だけを送ります。エンジンは、列挙できないグローバル<code>__surea11yEngine</code>としてページに残ります。CLIの<code>--browser</code>によるスキャンも、1.7.1から速くなります。
					</dd>
					<dd>
						1.8.1のバインディングは、ページが読めないスタイルシートの確認をスキャンそのものの呼び出しの中で行うため、スキャンとフレームごとに往復が1回減ります。CLIは1.7.2から起動が速くなります。core 1.19.1は、範囲を絞ったスキャンでターゲットサイズとテキストの間隔について測定する量が減り、結果は同じです。
					</dd>
					<dt>不合格だけで止めるゲート</dt>
					<dd>
						バインディングの<code>.failGate()</code>とtest-matchersの<code>{"{ failGate: true }"}</code>（1.8.0）は、決して不合格にならないルールを除外し、不合格は同じままです。スタンドアロンの<a href="/getting-started/standalone/#only-the-fails">不合格だけを見る</a>を参照してください。
					</dd>
					<dt>バインディング2.0.0からcoreは<span lang="en">peer dependency</span></dt>
					<dd>
						2.0.0のバインディングとtest-matchersは、<code>@surea11y/core</code>を<span lang="en">peer dependency</span>（<code>^1.18.0</code>）として扱い、プロジェクトがインストールしたcoreでスキャンします。このサイトのインストール行のようにcoreを記載した<code>package.json</code>は、変更不要です。npmとpnpmは足りない<span lang="en">peer dependency</span>をインストールしますが、Yarnは警告するだけなので、coreを自分で記載してください。
					</dd>
					<dt>1.17で書いたベースライン</dt>
					<dd>
						1.19は、1.18の2つの理由コードの移動を削除します。<a href="#baseline-after-upgrade">「アップグレード後、ベースラインが既知の検出結果を新規として、そのエントリーをstaleとして報告する」</a>を参照してください。
					</dd>
					<dt>パックの上に作るパック</dt>
					<dd>
						パックの<code>uses</code>が安定版になったため、派生パックは<code>^</code>の範囲を宣言できます。<code>~1.17.0</code>や<code>~1.18.0</code>を宣言したパックは、範囲を広げるまでスキップされます。パックの<a href="/configuration/packs/#experimental">実験的なAPI</a>を参照してください。
					</dd>

					<dt>1.19.1はline-clampのテキストを全体として判定する</dt>
					<dd>
						<a href="/rules/text-spacing-content-loss/"><code>text-spacing-content-loss</code></a>は、ハイライトされたコードのようにテキストが多くのノードに分かれていても、クランプされたボックスに異なる判定結果を出さなくなります。すでにテキストを途中で切っていたクランプは、抜粋として合格になります。ただし、間隔を適用すると自身の高さの上限で表示される行が減る場合は、確認を求めます。すべてのテキストを表示していたクランプは、間隔の適用で一部が切れると不合格になります。
					</dd>
					<dd>
						このルールが測定するテキストは最大3,000個です。それより多いページは、合格にせず確認を求めます（<code>TEXT_LIMIT_REACHED</code>）。範囲を絞ったスキャンは、その範囲のテキストを先に測定します。
					</dd>

					<dt>1.19.1はアイコンのグリフと隠れたプレースホルダーを除外する</dt>
					<dd>
						<code>lightbulb</code>のように、アイコンフォントが1つのグリフとして描画する単語は、コントラストのルールで測定されなくなり、<a href="/rules/label-in-name/"><code>label-in-name</code></a>もラベルの単語とみなさなくなります。デザインシステム独自のアイコンフォントも同じです。フォントが読み込まれなかった場合は単語が表示されるため、測定します。
					</dd>
					<dd>
						<code>::placeholder</code>のスタイルで隠れたプレースホルダーは、1:1として報告されなくなります。フィールド自身のテキストが透明でも、表示されているプレースホルダーは測定します。
					</dd>

					<dt>1.19.1はブラウザーと同じように<code>aria-owns</code>をたどる</dt>
					<dd>
						別の要素の<code>aria-owns</code>が指す要素は、その中身ごと、その所有者の子になります。<a href="/rules/aria-prohibited-children/"><code>aria-prohibited-children</code></a>は、オーバーレイがリストボックスの外へ移した検索フィールドを報告しなくなります。<a href="/rules/aria-required-parent/"><code>aria-required-parent</code></a>と<a href="/rules/aria-required-children/"><code>aria-required-children</code></a>は、リストの外へ移された項目を見つけます。
					</dd>

					<dt>1.19.2はスクロールで表示範囲の外にあるテキストを測定する</dt>
					<dd>
						コントラストのルールは、スクロールコンテナーが表示範囲の外に持つテキストを、どのスクロール位置でも測定します。アプリシェル（<code>&lt;html&gt;</code>や<code>&lt;body&gt;</code>の<code>overflow: hidden</code>、またはスクロールする<code>&lt;main&gt;</code>を囲む<code>100vh</code>のシェル）の場合も同じです。このようなテキストは、これまで何も報告されずに除外されていたため、スキャンで新しいコントラストの不合格が出ることがあります。
					</dd>
					<dd>
						<a href="/rules/text-spacing-content-loss/"><code>text-spacing-content-loss</code></a>は、テキスト間隔によって重なるテキストを、表示されている部分だけでなく、スクロールコンテナーのどこにあっても見つけます。スクロールで戻せるコンテナーがなく、ボックスが切り取るテキストは、引き続き除外します。
					</dd>

					<dt>1.19.2は無効なコントロールのラベルをより多く除外する</dt>
					<dd>
						コントラストのルールは、<code>aria-labelledby</code>で無効なコントロールだけを名付けるテキストと、コントロールがすべて無効なグループ（無効なフィールドを含む<code>&lt;fieldset&gt;</code>など）のラベルを除外します。有効なコントロールと共有するラベルは測定します。ダイアログ、フォーム、リージョンのタイトルも同様です。<a href="/rules/contrast-minimum/"><code>contrast-minimum</code></a>を参照してください。
					</dd>
				</dl>
				<p>
					変更の一覧は、coreの<a href={`${core}/CHANGELOG.md`}><code>CHANGELOG.md</code></a>にあります。
				</p>
			</article>

			<article>
				<h2 id="results-changed-1-15">「core 1.15にアップグレードしたら、結果が変わった」</h2>
				<p>
					1.15では、WCAGの達成基準を不合格にするのはWCAG自体が不合格とする場合だけになり、フレームはブラウザーが表示するとおりに読まれます。パイプラインに表れやすい変更は次のとおりです。
				</p>
				<dl>
					<dt>ARIAとHTMLの構造の不合格が減ります</dt>
					<dd>
						8つのARIAのルールとHTMLの構造のルールは、WAI-ARIAやHTMLのコンテンツモデルだけが破られている場合に、達成基準を不合格にしなくなりました。そうした検出結果は、不確実性<code>spec-only</code>と確認の手順を伴う<code>cantTell</code>になります。対象は次のとおりです。
					</dd>
					<dd>
						<a href="/rules/aria-role-name-present/"><code>aria-role-name-present</code></a>（grid、tree、radiogroup、meter、progressbar）
					</dd>
					<dd>
						<a href="/rules/dialog-name-present/"><code>dialog-name-present</code></a>、<a href="/rules/tooltip-name-present/"><code>tooltip-name-present</code></a>、<a href="/rules/aria-allowed-attr/"><code>aria-allowed-attr</code></a>、<a href="/rules/aria-prohibited-attr/"><code>aria-prohibited-attr</code></a>
					</dd>
					<dd>
						<a href="/rules/aria-valid-attr-value/"><code>aria-valid-attr-value</code></a>（コントロールの状態、値、フォーカスを除く）
					</dd>
					<dd>
						<a href="/rules/aria-roles-valid/"><code>aria-roles-valid</code></a>（フォーカス可能な要素の場合を除く）
					</dd>
					<dd>
						<a href="/rules/aria-owns-valid/"><code>aria-owns-valid</code></a>（祖先。現在は1.3.1にだけ対応します）
					</dd>
					<dd>
						<a href="/rules/list-children-valid/"><code>list-children-valid</code></a>と<a href="/rules/listitem-parent-valid/"><code>listitem-parent-valid</code></a>（壊れた項目をページが描画する場合を除く）
					</dd>
					<dd>
						<a href="/rules/definition-list-children-valid/"><code>definition-list-children-valid</code></a>、<a href="/rules/dlitem-parent-valid/"><code>dlitem-parent-valid</code></a>
					</dd>
					<dd>
						<a href="/rules/nested-interactive-controls-absent/"><code>nested-interactive-controls-absent</code></a>（子要素がプレゼンテーションになるコントロールの中を除く）
					</dd>
					<dd>
						すべての検出結果は理由コードを保つので、ベースラインは引き続き一致します。ただし、これらだけが不合格にしていたゲートや集約は、合格になるか<code>cantTell</code>になります。同じ検出結果を、それが不合格になるWAI-ARIAで判定するには、<a href="/configuration/packs/#wai-aria-pack">WAI-ARIAのパック</a>を追加してください。
					</dd>

					<dt>フレーム内の文書は、それ自体で1つのページではありません</dt>
					<dd>
						フレームの中では、<code>page-title-present</code>、<code>html-lang-attr-present</code>、ビューポート、ブロックスキップ、ランドマークのルールは<code>notApplicable</code>になります。<a href="#framed-page-rules">「フレームの中で、タイトル、言語、ランドマークのルールがnotApplicableになる」</a>を参照してください。
					</dd>
					<dd>
						<code>aria-hidden</code>や<code>inert</code>の下にあるフレームはそのとおりに読まれます。開いているモーダルダイアログの背後にあるフレームは除外されます。
					</dd>

					<dt>ロールがWAI-ARIAにより忠実になります</dt>
					<dd>
						<ul>
							<li>
								<code>role="text"</code>は妥当なロールを示しません。
							</li>
							<li>
								プレゼンテーションのロールとグローバルなARIA属性を持つ画像はそのロールを保ち、<code>alt</code>がなければ<a href="/rules/img-alt-present/"><code>img-alt-present</code></a>で不合格になります。
							</li>
							<li>WAI-ARIA 1.2が非推奨にした4つのグローバル属性は、プレゼンテーションの要素にロールを戻さなくなりました。</li>
						</ul>
					</dd>

					<dt>見出しレベルの飛びはベストプラクティスの問題です</dt>
					<dd>
						1.3.1の不合格ではありません。これは見直された<a href="/conformance/procedures/">テスト手順</a>によるもので、6つの新しい問いの「確認方法」の手順もそこにあります。
					</dd>

					<dt>1.13のベースラインは、先に更新が必要です</dt>
					<dd>
						1.15は理由コードを移動しておらず、1.13から1.14への移動を削除しました。<a href="#baseline-after-upgrade">「アップグレード後、ベースラインが既知の検出結果を新規として報告する」</a>を参照してください。
					</dd>
				</dl>
				<p>新しく追加され、使わない限り何も変えないもの：</p>
				<ul>
					<li>
						複数のプロファイルでの同時のスキャン（<a href="/configuration/engine-options/#several-profiles">エンジンオプション</a>を参照）
					</li>
					<li>
						<code>wcag22-a</code>と<code>wcag22-aaa</code>のプロファイル
					</li>
					<li>手作業で評価するためのテスト手順</li>
					<li>HTMLレポートの「人による確認が残っているもの」</li>
				</ul>
				<p>
					変更の全一覧は、coreの<a href={`${core}/CHANGELOG.md`}><code>CHANGELOG.md</code></a>にあります。
				</p>
			</article>
		</>
	);
}
