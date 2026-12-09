import React from "react";
import { CodeBlock } from "./design-system/core/CodeBlock.jsx";

const core = "https://github.com/SureA11y/core/blob/main";

export function FaqContent() {
	return (
		<>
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
				<h2 id="results-changed-1-18">「core 1.18にアップグレードしたら、結果が変わった」</h2>
				<p>
					1.18では、確認を求めるルールが5つ追加され、ページの証拠では決められない一部の不合格が問いに変わり、ブラウザーが描画するものをより多く測るようになります。パイプラインに表れやすい変更は次のとおりです。
				</p>
				<dl>
					<dt>新しい問いが増えますが、新しい不合格は増えません</dt>
					<dd>
						新しい5つのルールはどれも<code>cantTell</code>を報告し、一部はfail寄りの傾きを伴います。
					</dd>
					<dd>
						<a href="/rules/form-group-name-present/"><code>form-group-name-present</code></a>（1.3.1）は、名前を共有しているのに名前付きのグループに入っていないラジオボタンとチェックボックスについて確認を求めます。WCAG 2.2 AAのスキャンで実行されます。
					</dd>
					<dd>
						<a href="/rules/symbol-graphic-contrast/"><code>symbol-graphic-contrast</code></a>（1.4.11）は、3:1未満の★などの記号について確認を求めます。WCAG 2.2 AAのスキャンで実行されます。
					</dd>
					<dd>
						<a href="/rules/reflow-horizontal-scroll/"><code>reflow-horizontal-scroll</code></a>（1.4.10）と<a href="/rules/resize-text-content-loss/"><code>resize-text-content-loss</code></a>（1.4.4）は、ブラウザーで幅320または640 CSSピクセル以下にレイアウトされたページだけに適用されます。通常の幅でのスキャンは変わりません。<a href="/help/known-limitations/">既知の制限事項</a>を参照してください。
					</dd>
					<dd>
						<a href="/rules/link-name-quality-link-only/"><code>link-name-quality-link-only</code></a>（2.4.9）は、AAAを対象とするスキャンでだけ実行されます。
					</dd>

					<dt>いくつかの不合格が、問いに変わります</dt>
					<dd>
						次の2つは、どちらもfail寄りです。
						<ul>
							<li>
								名前のないポスター付きの動画（<a href="/rules/video-poster-text-alternative-present/"><code>video-poster-text-alternative-present</code></a>）。メッセージのキーは<code>_fail</code>から<code>_cantTell</code>に変わります。
							</li>
							<li>
								<code>&lt;ul role="navigation"&gt;</code>のように、リストのロールをランドマークや構造のロールで置き換えたリストの中のリスト項目（<a href="/rules/listitem-parent-valid/"><code>listitem-parent-valid</code></a>）。<code>tablist</code>や<code>menu</code>などのウィジェットのロールの下では、引き続き不合格です。
							</li>
						</ul>
					</dd>

					<dt>ターゲットサイズは、より多くを測り、ネイティブのコントロールにはブラウザーの描画どおりに例外を適用します</dt>
					<dd>
						<a href="/rules/target-size-minimum/"><code>target-size-minimum</code></a>と<a href="/rules/target-size-enhanced/"><code>target-size-enhanced</code></a>は、ボタンとリンクだけでなく、すべてのインタラクティブなウィジェット（チェックボックス、コンボボックス、選択肢、スライダー、タブなど）を測ります。新しい不合格が出ることがあります。
					</dd>
					<dd>
						スタイルを付けていないネイティブのコントロールには、ユーザーエージェントの例外が適用されます。一般的なリセット（normalize.css、<code>{"* { padding: 0 }"}</code>、Bootstrap Reboot）で、チェックボックスやラジオボタンのリストが不合格になることはなくなりました。独自の高さを指定したテキスト入力や、12〜16ピクセルの範囲外にサイズを変えたチェックボックスは、引き続き不合格になりえます。
					</dd>
					<dd>固定配置やstickyのターゲットは、一緒に動くターゲットとの間隔だけで判定されます。</dd>

					<dt>コントラストは3つの点で変わります</dt>
					<dd>
						数字の隣の通貨記号（<code>&lt;span&gt;€&lt;/span&gt;45,00</code>）は、<code>contrast-minimum</code>がテキストとして4.5:1で判定します。
					</dd>
					<dd>
						<code>aria-disabled</code>がテキストを対象外にするのは、コントロール、ウィジェットのロール、フォーカス可能な要素の上か、その中だけです。単なる<code>&lt;span&gt;</code>や<code>&lt;div&gt;</code>の上では何も対象外にしません。
					</dd>
					<dd>
						jsdomでは、描画される図形の後にあるSVGのテキストと、背景を持つ位置指定された<code>::before</code>や<code>::after</code>の下にあるテキストについて、確認を求めます（<code>contrast-computable</code>、<code>BACKGROUND_OVERLAP</code>）。推測したジオメトリから測ることはなくなりました。Chromiumでは変わりません。
					</dd>

					<dt>小さな表もチェックされます</dt>
					<dd>
						<a href="/rules/td-has-header/"><code>td-has-header</code></a>は、4×4セル以上の表だけでなく、2×2セルからの表をチェックします。見出しセルのない小さな表については確認を求めます。見出しセルが一部ある表で、見出しのないデータセルは不合格になります。
					</dd>

					<dt>一部の検出結果が、別のルールやコードに移ります</dt>
					<dd>
						<code>button-name-present</code>は、<code>&lt;button role="tab"&gt;</code>など、名前のある別のロールを持つボタンをそのロールのルールに任せるので、報告は1回になります。
					</dd>
					<dd>
						<code>aria-prohibited-attr</code>は、<code>&lt;p&gt;</code>や<code>&lt;strong&gt;</code>などのロールを示します（<code>ARIA_ATTR_PROHIBITED</code>、傾きなし）。古いコードについて<code>leanFail: true</code>で書いたベースラインのエントリーは古くなります。
					</dd>
					<dd>
						2つのコードが原因ごとに分割されます。<code>deprecated-elements-not-used</code>の<code>MARQUEE_STOPS_ONLY_ON_HOVER</code>と、<code>page-title-patterns</code>の<code>placeholderTitle</code>です。1.17のベースラインは、移った検出結果とも引き続き一致します。<a href="#baseline-after-upgrade">「アップグレード後、ベースラインが既知の検出結果を新規として報告する」</a>を参照してください。
					</dd>

					<dt>除外した領域は文脈として読まれます</dt>
					<dd>
						<code>heading-order</code>、<code>page-has-heading-one</code>、<code>landmark-one-main</code>、<code>bypass-blocks-present</code>は、<code>excludeSelectors</code>で除外した領域の見出しとメインランドマークを読みます。サイトのヘッダーを除外しても、<code>&lt;h1&gt;</code>がない、見出しレベルが飛んでいるという結果が作り出されることはなくなりました。
					</dd>

					<dt>
						<code>pass</code>と示されたオカレンスは、合格として数えられます
					</dt>
					<dd>
						<code>occurrenceOutcome()</code>は、不合格のチェックの中でも、それに<code>'pass'</code>を返します。SARIF、JUnit、HTMLレポート、ベースラインは、それを不合格として数えなくなりました。それに対する網羅的な<code>switch</code>には、<code>'pass'</code>のケースが必要です。
					</dd>

					<dt>1.17向けに作られたパックは、スキップされることがあります</dt>
					<dd>
						<code>~1.17.0</code>のように、<code>core</code>の範囲に1.18が含まれないパックはスキップされ、<code>skippedPacks</code>がその理由を示します。<a href="#pack-did-not-run">「パックが実行されなかった」</a>を参照してください。<a href="/configuration/packs/#en-301-549-pack">EN 301 549パック</a>には1.5.0が必要です。
					</dd>
					<dd>
						1.16から実験的だったパックのAPIは安定版になったので、パックは範囲を<code>^1.18.0</code>に広げられます。
					</dd>

					<dt>フレームの応答を長く待ちます</dt>
					<dd>
						<code>runa11yCoreAcrossFrames</code>は、子フレームのpingへの応答を500 msではなく2秒待つので、忙しいフレームが到達できないものとしてスキップされることはなくなりました。応答しない埋め込みのあるページでは、フレームの階層ごとに最大1.5秒長くかかります。以前の待ち時間に戻すには<code>engineOptions.pingWaitTime</code>を設定してください。
					</dd>

					<dt>メッセージは、その言語の書き方で小数を書きます</dt>
					<dd>
						フランス語、ドイツ語、スペイン語では「2,85:1」、英語と日本語では「2.85:1」です。メッセージのテキストを比較するテストは更新が必要です。<code>data.details</code>と<code>i18n.params</code>は、数値をこれまでどおりに保ちます。<a href="/configuration/locales/">ロケール</a>を参照してください。
					</dd>

					<dt>オプションがより細かくチェックされます</dt>
					<dd>
						次のものは警告され、<code>strictOptions</code>のもとでは拒否されます。
						<ul>
							<li>
								空の<code>runOnly</code>リスト
							</li>
							<li>
								<code>runOnly</code>と並べた<code>rules</code>や<code>tags</code>のフィルター
							</li>
							<li>
								ISO 8601の日時でない<code>timestamp</code>
							</li>
						</ul>
						1.17が受け付けた値は引き続き使えます。<a href="#invalid-engine-options">「<span lang="en">engineOptions: unknown option</span>」</a>を参照してください。
					</dd>

					<dt>1.18.1では2つのルールが変わります</dt>
					<dd>
						<a href="/rules/p-as-heading/"><code>p-as-heading</code></a>は、本文が18px以上のページの太字の行についても確認を求めます。その行が後に続くテキストより大きくなく、太いだけの場合で、一部のテーマが<code>&lt;strong&gt;</code>をそのように設定するためです。1.18.0が確認を求めたのは18px未満の場合だけでした。
					</dd>
					<dd>
						<a href="/rules/link-in-text-block/"><code>link-in-text-block</code></a>は、リンクを隣のインライン要素ではなく、そのテキストブロック（ブロックとしてレイアウトされる最も近い祖先）と比べます。下線付きの<code>&lt;abbr&gt;</code>の隣にある下線付きのリンクは不合格にならなくなりました。
					</dd>
					<dd>
						太字のラベルや別の色のspanの隣にある装飾のないリンクは、それによって区別されなくなります。それが唯一の違いだった場合、以前は合格していたところで不合格になるか、3:1以上なら確認を求めます。
					</dd>

					<dt>1.18.2では、オーバーフローによる切り取りをブラウザーと同じように読みます</dt>
					<dd>
						オーバーフローを隠すボックスが切り取るのは、その中にレイアウトされるものだけです。
						<ul>
							<li>外側のボックスを基準にした絶対配置のボックス、固定配置のボックス、モーダルダイアログはそこから外れます。</li>
							<li>インラインボックスのオーバーフローは何も切り取りません。</li>
							<li>
								<code>&lt;svg&gt;</code>は自身が描くものを切り取ります。
							</li>
							<li>高さのないボックスも、はみ出したものを描きます。</li>
						</ul>
					</dd>
					<dd>
						これはターゲットサイズ、コントラスト、リフロー、テキストの間隔、テキストのサイズ変更、隠れたフォーカスのほか8つのルールに関わります。目に見える影響は次のとおりです。
					</dd>
					<dd>
						ターゲット自身のオーバーフローで隠れる内容は、そのサイズに数えなくなりました。アイコンボタンはアイコンとして測られ、以前は合格していた一部が<a href="/rules/target-size-minimum/"><code>target-size-minimum</code></a>で不合格になります。
					</dd>
					<dd>
						高さのないボックスからはみ出したテキストは、コントラストをチェックされます。
					</dd>
					<dd>
						縦にだけスクロールするボックス内の段落は、確認を求められる代わりに<a href="/rules/avoid-inline-spacing/"><code>avoid-inline-spacing</code></a>で不合格になります。
					</dd>

					<dt>1.18.3では、最上位レイヤーをブラウザーが描くとおりに判定します</dt>
					<dd>
						モーダルダイアログや開いたポップオーバーは、祖先とは別に描かれます。祖先の不透明度、フィルター、マスク、ブレンドモード、clip、clip-path、変形はもう適用されず、隠すのは<code>display: none</code>だけです。そのため、薄くされたり、フィルターをかけられたり、切り取られたりしたラッパー内のモーダルダイアログもチェックされ、その内容が不合格になることがあります。
					</dd>

					<dt>1.18.3では、ブラウザーと同じ位置で切り取ります</dt>
					<dd>
						<ul>
							<li>ボックスはボーダーボックスではなく、パディングボックスで切り取ります。</li>
							<li>
								<code>overflow-clip-margin</code>が内容を表示するのは、両方の軸が<code>overflow: clip</code>のとき、またはペイント封じ込めがあるときだけです。
							</li>
							<li>
								<code>overflow: clip</code>のボックスはスクロールしないので、切り取られたものはその位置で判定します。切り取られたターゲットは見えている部分で測られ、一部は<a href="/rules/target-size-minimum/"><code>target-size-minimum</code></a>で不合格になります。
							</li>
						</ul>
					</dd>

					<dt>1.18.3では、コントラストの2つのケースとリンクの手がかりを修正しました</dt>
					<dd>
						<ul>
							<li>半透明のラッパー内の白地に白のテキストは、1:1で不合格にせず、見えないものとして除外します。</li>
							<li>
								ボックスのボーダーにかかるテキストは2つの色の上にあります。<a href="/rules/contrast-computable/"><code>contrast-computable</code></a>はこれについて確認を求めます（<code>BACKGROUND_OVERLAP</code>）。
							</li>
							<li>
								<a href="/rules/link-in-text-block/"><code>link-in-text-block</code></a>は、モーダルダイアログの最初のフォーカスのようにスキャン時に保たれているフォーカスリングを、リンクの手がかりとみなさなくなりました。
							</li>
						</ul>
					</dd>
					<dt>1.18.4では、スキャンの速さが戻りました</dt>
					<dd>
						1.18.3では、結果は同じまま、スキャンが1.18.2より6〜50%遅くなっていました。1.18.4は時間を元に戻し、結果は何も変えません。<a href="#scan-time">「アップデート後にスキャンが遅くなった」</a>を参照してください。
					</dd>
				</dl>
				<p>新しく追加され、使わない限り何も変えないもの：</p>
				<ul>
					<li>
						スキャンの時間予算（<code>engineOptions.timeBudgetMs</code>）。実行しなかったものを<code>notRun</code>に挙げ、合格とは読まれません。
					</li>
					<li>
						ルールごとに保持するオカレンスの上限（<code>engineOptions.output.maxOccurrencesPerRule</code>）。判定結果は変えません。
					</li>
				</ul>
				<p>
					どちらも<a href="/configuration/engine-options/#a-time-budget-timebudgetms">エンジンオプション</a>にあります。バインディング、CLI（<a href="/getting-started/cli/#time-budget"><code>--time-budget</code></a>）、test-matchersは1.7.0から両方に対応しています。
				</p>
				<p>
					<code>Object.prototype</code>に値を置くページが、スキャンを変えることはなくなりました。<a href="#page-builtins-broken">「スキャンがPAGE_BUILTINS_BROKENを投げた」</a>を参照してください。
				</p>
				<p>
					Chromiumでの全体のスキャンは、新しいチェックの分だけ1.17.0より約9%遅くなります。ブラウザーバンドルは1,829 KBから2,088 KBに増えます。変更の全一覧は、coreの<a href={`${core}/CHANGELOG.md`}><code>CHANGELOG.md</code></a>にあります。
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
