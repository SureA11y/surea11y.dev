import React from "react";
import { CodeBlock } from "./design-system/core/CodeBlock.jsx";

const core = "https://github.com/SureA11y/core/blob/main";
const cliDocs = "https://github.com/SureA11y/cli/blob/main/docs/CLI.md";

export function CliUsageContent() {
	return (
		<>
			<p>
				コードの代わりにコマンドで実行します。テストフレームワークもNodeスクリプトも不要なので、パイプラインの1ステップや、ビルド成果物の簡単なチェックに向いています。
			</p>

			<h2>最初のスキャン</h2>
			<CodeBlock
				lines={[
					{ text: "npm install -g @surea11y/cli", command: true },
					{ text: "surea11y scan ./index.html", command: true },
					{ text: "surea11y scan https://example.com/ --wcag 2.2", command: true },
				]}
			/>
			<p>
				Node.js
				<code>^20.19.0 || ^22.13.0 || &gt;=24.0.0</code>
				が必要です。概要には、スキャンを実行した
				<code>@surea11y/core</code>
				のリリースが示されます。
			</p>
			<CodeBlock
				lines={[
					"$ surea11y scan ./index.html",
					"",
					"surea11y scan: file:///path/to/index.html",
					"  engine: @surea11y/core 1.21.0",
					"  pass: 10   fail: 4   cantTell: 4   notApplicable: 107",
					"",
					"  occurrences by tier: fail: 4   cantTell: 4",
					"  needs review: likely fail: 1   likely pass: 0   needs a person: 3",
					"",
					"FAIL (4 rule(s)):",
					"",
					"  button-name-present  (critical, 1 fail occurrence(s))",
					"    - html > body > main > button",
					"      This button has no accessible name.",
					"      severity: critical — The button has no name, so a screen reader user can't",
					"      tell what it does before pressing it, and speech input users can't call it",
					"      by name.",
					"      hint: Give the button visible text, or name it with aria-label, so screen",
					"      reader users know what it does.",
					"",
					"  contrast-enhanced  (serious, 1 fail occurrence(s))",
					"    - html > body > main > p",
					"      Element has insufficient color contrast (AAA) of 2.85:1 (foreground:",
					"      #999999, background: #ffffff, font size: 16px, font weight: normal).",
					"      Expected contrast ratio of 7:1 (normal text).",
					"      severity: serious — Many people with low vision can't read it without",
					"      zooming in or changing its colors: it is below 3:1, the lowest contrast",
					"      required of any text.",
					"      hint: Change the text color, the background color, or both, so the",
					"      contrast ratio reaches at least 7:1.",
					"",
					"  contrast-minimum  (serious, 1 fail occurrence(s))",
					"    - html > body > main > p",
					"      Element has insufficient color contrast of 2.85:1 (foreground: #999999,",
					"      background: #ffffff, font size: 16px, font weight: normal). Expected",
					"      contrast ratio of 4.5:1 (normal text).",
					"      severity: serious — Many people with low vision can't read it without",
					"      zooming in or changing its colors: it is below 3:1, the lowest contrast",
					"      required of any text.",
					"      hint: Change the text color, the background color, or both, so the",
					"      contrast ratio reaches at least 4.5:1.",
					"",
					"  img-alt-present  (serious, 1 fail occurrence(s))",
					"    - html > body > main > img",
					"      This <img> has no alt attribute.",
					"      severity: serious — A screen reader user gets no text for what the image",
					"      shows, so its content is lost to them unless nearby text says the same.",
					"      hint: Add an alt attribute that says what the image shows, or alt=\"\" if",
					"      the image is purely decorative.",
					"",
					"LIKELY FAIL — confirm (1 occurrence(s)):",
					"  - heading-quality (moderate): html > body > main > h2",
					"    This heading's accessible name (\"Heading\") is a placeholder rather than a",
					"    description of the content it introduces.",
					"    severity: moderate — Screen reader users moving by headings can't tell what",
					"    the section holds from its heading, and must read into it to find out.",
					"    why: The heading is text a template leaves in place, which describes no",
					"    content.",
					"    caution: A design-system or documentation page can show such a heading as a",
					"    sample.",
					"",
					"cantTell — needs human review (4 rule(s)): heading-quality, link-name-quality,",
					"manual-review, page-title-patterns",
					"",
					"criteria (WCAG 2.2):",
					"  fail       1.1.1 Non-text content: text alternatives; 1.4.3 Contrast: minimum;",
					"             1.4.6 Contrast: enhanced; 4.1.2 Name, role, value: accessible name",
					"  cantTell   1.2.1 Audio-only and video-only (prerecorded): transcript; 1.2.2",
					"             Captions (Prerecorded); 1.3.1 Info and Relationships; 1.3.4",
					"             Orientation; 1.3.5 Identify Input Purpose; 1.4.1 Use of Color;",
					"             1.4.2 Audio Control; 1.4.4 Resize Text; 1.4.5 Images of Text;",
					"             1.4.10 Reflow; 1.4.11 Non-text Contrast; 1.4.12 Text Spacing; 2.1.1",
					"             Keyboard; 2.1.3 Keyboard (No Exception); 2.2.1 Timing Adjustable;",
					"             2.2.2 Pause, Stop, Hide; 2.2.4 Interruptions; 2.4.1 Bypass Blocks;",
					"             2.4.2 Page titled; 2.4.3 Focus order; 2.4.4 Link Purpose (In",
					"             Context); 2.4.6 Headings and Labels; 2.4.7 Focus visible; 2.4.9",
					"             Link Purpose (Link Only); 2.4.11 Focus Not Obscured (Minimum);",
					"             2.4.12 Focus Not Obscured (Enhanced); 2.4.13 Focus Appearance;",
					"             2.5.5 Target Size (Enhanced); 2.5.8 Target size: minimum; 3.1.1",
					"             Language of page; 3.1.2 Language of Parts; 3.2.5 Change on Request;",
					"             3.3.1 Error Identification; 3.3.2 Labels or Instructions; 3.3.8",
					"             Accessible Authentication (Minimum); 4.1.2 Name, role, value: ARIA",
					"             validity; 4.1.3 Status Messages",
					"  notApplicable: 2",
					"  A criterion that passes here means the checks that ran found nothing in it,",
					"  not that the page conforms.",
				]}
			/>
			<h3>確認する人への問い</h3>
			<p>
				<code>needs review</code>
				の行は、確認する人がその問いをどう扱うかで問いを分類します。
			</p>
			<dl>
				<dt><em lang="en">likely fail</em></dt>
				<dd>ページの証拠が失敗を示しています。この例の見出しレベルの飛びがそうです。これらは、そちらに傾いている理由とともに一覧になります。</dd>
				<dt><em lang="en">likely pass</em></dt>
				<dd>ページの証拠が合格を示しています。</dd>
				<dt><em lang="en">needs a person</em></dt>
				<dd>どちらにも傾いていません。</dd>
			</dl>
			<p>
				<code>--json</code>
				とレポートの各問いには、答えるための手順（
				<code>howToCheck</code>
				）が含まれます。
			</p>
			<h3>WCAGの達成基準ごとの結果</h3>
			<p>
				<code>criteria</code>
				のブロックは、同じスキャンをWCAGの達成基準ごとに読み直したものです。「1.4.3で不合格か」という、よくある問い方に合わせています。
				<code>fail</code>
				、
				<code>cantTell</code>
				の順に並び、
				<code>notApplicable</code>
				は件数だけを示します。
			</p>
			<ul>
				<li>
					<code>pass</code>
					として示される達成基準はありません。達成基準が合格になるのは、そのルールが基準の求めることをすべてチェックする場合だけで、完全にチェックできるとされた基準はまだありません。ルールがすべて合格した基準は
					<code>cantTell</code>
					になり、残りを人が確認します。
				</li>
				<li>
					このブロックが終了コードを変えることはありません。
					<code>--compact</code>
					では件数だけを示します。
				</li>
				<li>失敗したルールがない場合、サマリーの最後に、それはページが適合しているという意味ではないことと、人がまだ確認することが示されます。</li>
			</ul>

			<h2 id="several-pages">複数のページ、またはサイトマップ</h2>
			<p>
				複数のページを指定するか、ファイルに一覧にする（1行に1つのパスかURL、
				<code>#</code>
				でコメント）か、サイトマップをスキャンの対象にします。
			</p>
			<CodeBlock
				lines={[
					{ text: "surea11y scan ./dist/index.html ./dist/pricing.html", command: true },
					{ text: "surea11y scan --urls pages.txt", command: true },
					{ text: "surea11y scan --sitemap https://example.com/sitemap.xml   # up to 50 pages; --max-pages to change it", command: true },
				]}
			/>
			<p>サマリーにはページごとのセクションがあり、最後の行で失敗のあったページを数えます。どれか1ページでも失敗すれば、実行全体が失敗します。出力はすべてのページを対象にします。</p>
			<ul>
				<li><code>--json</code>は配列を出力します。</li>
				<li><code>--sarif</code>と<code>--junit</code>は、すべてのページをまとめた1つのファイルを書き出します。</li>
				<li>
					<code>--html</code>
					はページごとにレポートを書き出します（
					<code>report.html</code>
					、
					<code>report-2.html</code>
					…）。
				</li>
				<li>ベースラインは、既知の失敗がそれぞれどのページにあったかを記録します。</li>
			</ul>
			<p>
				サイトマップはURLでもローカルファイルでもよく、gzip圧縮されていてもかまいません。サイトマップインデックスは1階層下までたどります。スキャンできないページがあると、何かを書き出す前にそのページを示して、終了コード
				<code>2</code>
				で実行を止めます。
			</p>

			<h2 id="in-a-real-browser">実際のブラウザーで</h2>
			<p>
				既定では、CLIは静的なHTMLを読みます。JavaScriptで内容をレンダリングするページには、プロジェクトにPlaywrightをインストールして
				<code>--browser</code>
				を付けます。各ページがヘッドレスのChromiumで開かれ、スクリプトが実行され、スキャンはレンダリングされた内容を、レイアウトを測るルールのための実際のレイアウトとともに見ます。
			</p>
			<p>
				エンジンは同じ
				<code>@surea11y/core</code>
				で、レポート、ベースライン、パック、カスタムルールを含むすべてのオプションが使えます。
			</p>
			<CodeBlock
				lines={[
					{ text: "npm install --save-dev playwright", command: true },
					{ text: "npx playwright install chromium", command: true },
					{ text: "surea11y scan https://app.example.com/ https://app.example.com/settings --browser", command: true },
				]}
			/>
			<p>
				読み込み後にデータを取得するアプリでは、スキャンにそのデータを待たせることができます。また、スマートフォンの幅やダークモードで、あるいは複数の値のすべての組み合わせでスキャンできます。
			</p>
			<CodeBlock
				lines={[
					{ text: "surea11y scan https://app.example.com/orders --browser --wait-for \"#orders-table\"", command: true },
					{ text: "surea11y scan https://example.com/ --browser --width 320 --color-scheme dark", command: true },
					{ text: "surea11y scan https://example.com/ --browser --width 1280,320 --color-scheme light,dark", command: true },
				]}
			/>
			<dl>
				<dt><code>--wait-for</code></dt>
				<dd>
					要素を最大30秒待ちます（
					<code>--wait-timeout</code>
					で変更できます）。要素が表示されなければ、終了コード
					<code>2</code>
					で実行を止めます。
				</dd>
				<dt>複数の幅やカラースキーム</dt>
				<dd>
					ページを1回だけ読み込み、ページごとに1つの結果にスキャンをまとめます。各ルールの判定結果は最も悪いものになり、各検出結果は見つかった組み合わせとともに1回だけ示されます（
					<code>seen in:</code>
					）。
				</dd>
			</dl>
			<h3>フック</h3>
			<p>
				各ページの読み込み前に、CLIはcoreのinternalsフックとリスナーフックをインストールします。そのため、スキャンはWebコンポーネントが
				<code>ElementInternals</code>
				で設定した名前と、スクリプトから追加されたクリックハンドラーも判定します。EnterキーやSpaceキーが届かない
				<code>role="button"</code>
				は失敗します。
			</p>
			<dl>
				<dt><code>--live-regions</code></dt>
				<dd>ライブリージョンフックを追加します。テキストが入った状態で追加された、スクリーンリーダーが読み上げないことの多いステータスメッセージについて確認を求めるようになります。</dd>
				<dt><code>--no-hooks</code></dt>
				<dd>internalsフックとリスナーフックを使いません。</dd>
			</dl>
			<p>
				サマリーには、各スキャンのビューポート、カラースキーム、フックが示されます。CLIはクリック、入力、ログインをしません。その後に初めて表示される内容には、いずれかのバインディングでブラウザーを操作してください。ページ内のフレームはまだスキャンしません。
			</p>

			<h2 id="choosing-what-runs">実行するものを選ぶ</h2>
			<dl>
				<dt><code>--wcag</code></dt>
				<dd>WCAGの適合性の目標に対応するルールを、各達成基準がそのバージョンで持つレベルに従って選択します。</dd>
				<dt><code>--wcag-level</code></dt>
				<dd>
					その目標のレベルを設定します（指定しなければ
					<code>AA</code>
					）。
				</dd>
				<dt><code>--best-practices</code></dt>
				<dd>
					<code>region</code>
					や
					<code>heading-order</code>
					など、WCAGの達成基準を検査しないルールを追加します。単独で使うと、それらのルールだけを実行します。
				</dd>
				<dt><code>--profile</code></dt>
				<dd>
					<code>en301549-v4.1.1</code>
					やパック独自のものなど、適合性プロファイルを実行します。
				</dd>
			</dl>
			<CodeBlock
				lines={[
					{ text: "surea11y scan ./dist/index.html --wcag 2.2                    # WCAG 2.2, Level A and AA", command: true },
					{ text: "surea11y scan ./dist/index.html --wcag 2.1 --wcag-level A     # WCAG 2.1, Level A", command: true },
					{ text: "surea11y scan ./dist/index.html --wcag 2.2 --best-practices   # and the best practices", command: true },
				]}
			/>
			<ul>
				<li>
					WCAG 2.2で削除された4.1.1「構文解析」は、
					<code>2.1</code>
					の目標には含まれ、
					<code>2.2</code>
					の目標には含まれません。
				</li>
				<li>
					<code>--rules</code>
					と
					<code>--tags</code>
					は目標のルールに追加され、
					<code>--exclude-rules</code>
					はその後に適用されます。
				</li>
				<li>
					<code>--profile</code>
					と併用すると、
					<code>--best-practices</code>
					はそのルールを追加し、プロファイルも引き続き適用されます。
				</li>
				<li>
					<code>--wcag</code>
					、
					<code>--rules</code>
					、
					<code>--tags</code>
					はプロファイルの代わりにルールを選ぶため、
					<code>--profile</code>
					をこれらのいずれかと併用すると終了コード
					<code>2</code>
					で終了します。
				</li>
			</ul>
			<p>
				これらは
				<code>runOnly.wcag</code>
				、
				<code>runOnly.bestPractices</code>
				、
				<code>engineOptions.profile</code>
				に対応します。エンジンオプションの
				<a href="/configuration/engine-options/#selecting-which-rules-run">実行するルールの選択</a>
				を参照してください。
			</p>

			<h2 id="naming-checks">チェックを自分で指定する</h2>
			<p>
				両方を指定すると、
				<code>--rules</code>
				と
				<code>--tags</code>
				は両方に一致するルールを実行します。「この領域に加えて、これらのチェックも」としたい場合は
				<code>--include-mode or</code>
				を指定します。どちらかに一致するルールを実行します。
			</p>
			<p>
				これを付けないと、下のスキャンはルールを1つも実行しません。
				<code>contrast-computable</code>
				には
				<code>forms</code>
				のタグがないためです。その場合、何もチェックせずに合格するのではなく、終了コード
				<code>2</code>
				で終了します。
			</p>
			<CodeBlock
				lines={[
					{ text: "surea11y scan ./dist/form.html --tags forms --rules contrast-computable --include-mode or", command: true },
				]}
			/>
			<p>
				チェックを指定したスキャンは、それらのチェックが属するWCAGの達成基準を、すべてのレベルで報告します。
				<code>contrast-computable</code>
				は1.4.3（AA）と1.4.6（AAA）をチェックします。そのため、AAを満たすサイトでも、目指していないAAAの達成基準が不合格として表示されることがあります。
			</p>
			<p>
				<code>--wcag</code>
				を付けない場合、
				<code>--wcag-level</code>
				は、実行するルールを変えずに、報告する達成基準のレベルを設定します。
			</p>
			<CodeBlock
				lines={[
					"$ surea11y scan ./index.html --rules contrast-computable --wcag-level AA",
					"",
					"surea11y scan: file:///path/to/index.html",
					"  engine: @surea11y/core 1.21.0",
					"  WCAG level reported: AA",
					"  pass: 1   fail: 0   cantTell: 0   notApplicable: 0",
					"",
					"  occurrences by tier: fail: 0   cantTell: 0",
					"",
					"criteria (WCAG 2.2 AA):",
					"  cantTell   1.4.3 Contrast: minimum (partly checked: 1 of 2 checks not selected)",
					"  A criterion that passes here means the checks that ran found nothing in it,",
					"  not that the page conforms.",
					"",
					"No rule failed, which is not a claim that the page conforms: the automated rules",
					"found nothing definite. A person still checks the cantTell findings, keyboard",
					"use, how a screen reader reads the page, and the content itself.",
				]}
			/>
			<p>
				1.4.3は
				<em>一部だけチェック済み</em>
				です。もう1つのチェックである
				<code>contrast-minimum</code>
				が選ばれていないため、その判定結果は実行されたチェックだけに基づきます。失敗したルールがないため、サマリーの最後に、それはページが適合しているという意味ではないことが示されます。
			</p>
			<ul>
				<li>
					ルールIDとレベルは大文字小文字を区別しません（
					<code>--rules IMG-ALT-PRESENT</code>
					、
					<code>--wcag-level aa</code>
					）。
				</li>
				<li>
					<code>--include-mode</code>
					は
					<code>engineOptions.includeMode</code>
					に、
					<code>--wcag</code>
					なしの
					<code>--wcag-level</code>
					は
					<code>engineOptions.wcagLevel</code>
					に対応します。
				</li>
			</ul>

			<h2 id="packs">パック</h2>
			<p>
				<code>--pack</code>
				は
				<a href="/configuration/packs/">パック</a>
				を読み込みます。ルール、規格、チェックリストと、それらのプロファイルです。作業ディレクトリのプロジェクトから解決されるパッケージ名か、パスを指定します。
				<code>--profile</code>
				はそのプロファイルの1つを実行します。複数のパックでスキャンするには
				<code>--pack</code>
				を繰り返します。
			</p>
			<CodeBlock
				lines={[
					{ text: "surea11y scan ./dist/index.html --pack @acme/a11y-policy --profile acme-web-2026", command: true },
					{ text: "surea11y scan ./dist/index.html --pack ./acme-policy-pack.js --profile acme-web-2026", command: true },
				]}
			/>
			<p>
				概要には、実行されたプロファイルとパックが示され、
				<code>--json</code>
				ではそれらが
				<code>engine.profile</code>
				と
				<code>engine.packs</code>
				に入ります。見つからない、読み込めない、またはエンジンがスキップしたパックは、レポートを書き出さずに終了コード
				<code>2</code>
				で終了します。そのため、パックのチェックが実行されないままスキャンが合格することはありません。
			</p>

			<h2 id="several-profiles">複数のプロファイル</h2>
			<p>
				<code>--profile</code>は複数回指定でき、各ページを複数のプロファイルで同時に判定できます。WCAGのプロファイルや別のパックのプロファイルと並べて、パックのプロファイルを使えます。<code>@surea11y/cli</code> 1.5.0とcore 1.15.0以降が必要です。
			</p>
			<CodeBlock
				lines={[
					{ text: "surea11y scan ./dist/index.html --pack @surea11y/pack-wai-aria --profile wcag22-aa --profile wai-aria-1.2", command: true },
				]}
			/>
			<p>
				各プロファイルは単独で使ったときと同じようにページを判定し、結果はすべてのルールを持つ1つのプロファイルのように読めます。ルールの判定結果はそのプロファイルが与える最も悪いものなので、どれかのプロファイルで不合格になれば終了コードは<code>1</code>になります。
			</p>
			<ul>
				<li><code>--json</code>では、各検出結果の<code>verdicts</code>が、それぞれのプロファイルがその検出結果をどう判定するかを示します。出力スキーマの<a href="/results-reports/output-schema/#several-profiles">複数のプロファイル</a>を参照してください。</li>
				<li>概要はそれらを列挙します（<code>profiles: wcag22-aa, wai-aria-1.2</code>）。</li>
				<li><code>--html</code>はそれぞれの名前を挙げ、検出結果に対する各プロファイルの判定を示します。</li>
				<li><code>--sarif</code>と<code>--junit</code>は最も悪い判定結果でゲートします。</li>
			</ul>
			<p>
				実行されなかったプロファイルは理由とともに列挙され、終了コード<code>2</code>で終了します。<code>--allow-profiles-not-run</code>を付けると警告になりますが、エンジンがパックをスキップしたプロファイルは例外です。スキップされたパック自体が終了コード<code>2</code>になるからです。
			</p>

			<h2 id="failing-only-on-serious-problems">重大な問題でだけ失敗させる</h2>
			<p>
				<code>--fail-on-severity</code>
				（
				<code>critical</code>
				、
				<code>serious</code>
				、
				<code>moderate</code>
				、
				<code>minor</code>
				）を付けると、その重大度以上で失敗したルールがある場合にだけ実行が失敗します。
				<code>--baseline</code>
				と組み合わせると、新しいものだけが対象です。
			</p>
			<p>
				失敗はすべて引き続き報告され、サマリーではそのレベル未満のものに印が付きます。これで、まず重大な問題でブロックし、未対応の問題が減るにつれてゲートを厳しくしていけます。
			</p>
			<CodeBlock lines={[{ text: "surea11y scan --urls pages.txt --fail-on-severity serious", command: true }]} />
			<p>
				core 1.20とCLI 1.8.0以降では、不合格または未判定の検出結果がそれぞれ重大度を持ち、ルールの結果の重大度はその中で最も高いものになります。サマリーでは、検出結果の要約の下にその重大度と理由（<code>severity: moderate — …</code>）が表示されます。
			</p>
			<p>
				<code>--baseline</code>での新しい不合格と、<code>--fail-on-lean</code>での不合格の可能性が高いものは、それぞれ自身の重大度で数えられます。そのため、結果が<code>serious</code>のルールでも、<code>moderate</code>の検出結果では<code>--fail-on-severity serious</code>の実行は失敗しません。<a href="/results-reports/output-schema/#severity-per-finding">検出結果ごとの重大度</a>を参照してください。
			</p>

			<h2 id="questions-that-likely-fail">不適合の可能性が高い問い</h2>
			<dl>
				<dt><code>--fail-on-lean</code></dt>
				<dd>
					不適合の可能性が高い問い（coreの
					<code>leaningFailures()</code>
					）でも実行を失敗させます。
					<code>--fail-on-severity</code>
					を指定した場合は、そのレベル以上のものだけが対象です。
				</dd>
				<dt><code>--lean-fail-wcag-only</code></dt>
				<dd>WCAGの達成基準に対応付けられたルールのものだけを数え、ベストプラクティスを除きます。</dd>
			</dl>
			<p>
				<code>--fail-on-lean</code>
				を付けると、次のようになります。
			</p>
			<ul>
				<li>
					<code>--junit</code>
					はそのようなルールを失敗したテストとして、
					<code>--sarif</code>
					はそのような検出結果を
					<code>error</code>
					として報告します。
				</li>
				<li>
					<code>--write-baseline</code>
					は現在の不適合の可能性が高いものも記録するので、
					<code>--baseline</code>
					は新しいものだけでブロックします。
				</li>
			</ul>
			<p>
				傾きは証拠であって証明ではないため、オプトインになっています。検出結果が傾くかどうか、どちらに傾くかは、coreのマイナーリリースで変わることがあります。
			</p>
			<CodeBlock
				lines={[
					{ text: "surea11y scan ./dist/index.html --fail-on-lean --lean-fail-wcag-only", command: true },
					{ text: "surea11y scan ./dist/index.html --fail-on-lean --write-baseline baseline.json   # once, commit it", command: true },
					{ text: "surea11y scan ./dist/index.html --fail-on-lean --baseline baseline.json         # in CI, from then on", command: true },
				]}
			/>

			<h2 id="manual-checks">手動のチェック</h2>
			<p>
				スキャンが判定するのは、ルールが判定できるものです。<code>--manual-checks &lt;path&gt;</code>は、その横に残りを書き出します。どのルールも完全には判定しないチェックを、人が手作業で行うためのワークシートです。各チェックの手順、何が合格で何が不合格か、記録する結果とメモの欄があります。これはcoreの<a href="/conformance/procedures/">テスト手順</a>です。
			</p>
			<p>
				<code>--html</code>は、最後に「人による確認が残っているもの」が付くレポートを書き出します。両方を使えば、チームは1回の実行で評価の両方の半分を手にできます。
			</p>
			<CodeBlock
				lines={[
					{ text: "surea11y scan https://example.com/ --wcag 2.2 --html report.html --manual-checks manual-checks.html", command: true },
				]}
			/>
			<ul>
				<li>
					<strong>どの規格についてか：</strong>
					スキャンした規格です。パックが手順を提供する場合、パックのプロファイルはその規格とバージョンを、その規格自身の番号で示します。それ以外はWCAGで、<code>--wcag</code>と<code>--wcag-level</code>、または<code>--profile</code>の目標のバージョンとレベル、デフォルトではWCAG 2.2のAとAAです。<code>--profile</code>を複数指定した場合は、規格とバージョンごとに1つのワークシートになります。
				</li>
				<li>
					<strong>どの言語でか：</strong>
					<code>--locale</code>の言語です。<code>.md</code>で終わるパスを指定すると、代わりにMarkdownで、チェックごとに1つのタスク項目を書き出します。
				</li>
				<li>
					<strong>複数のページ：</strong>
					ページごとに1つのワークシートを、<code>--html</code>と同じように番号を付け、それぞれにそのページのタイトルを付けて書き出します。ページごとの結果が混ざりません。
				</li>
			</ul>
			<p>
				終了コードは変わりません。ワークシートをディスクから開き、各結果とメモを記録して、チェックから集約した各達成基準の結果を含むJSON、またはCSVとしてダウンロードします。
			</p>

			<h2 id="procedures">スキャンなしの手順</h2>
			<p>
				<code>surea11y procedures</code>は、スキャンなしで、規格の各要件を人が手作業でどう評価するかを書き出します。読むためのリファレンス、または順に進めるためのワークシート（<code>--checklist</code>）で、HTML、Markdown、JSONの形式で出力できます。
			</p>
			<CodeBlock
				lines={[
					"# How to assess every WCAG 2.2 A and AA criterion, as a page",
					{ text: "surea11y procedures --wcag 2.2 --wcag-level AA -o wcag-22-aa.html", command: true },
					"",
					"# A worksheet for a manual audit, titled for it",
					{ text: 'surea11y procedures --wcag-level AA --checklist --title "Audit: example.com" -o audit.html', command: true },
					"",
					"# Only what no rule decides in full, as Markdown for a repository",
					{ text: "surea11y procedures --wcag-level AA --automation manual,partial -o left-to-a-person.md", command: true },
					"",
					"# What needs a screen reader, for a session with a person who uses one",
					{ text: "surea11y procedures --wcag-level AA --tools screen-reader -o screen-reader-session.html", command: true },
					"",
					"# One criterion, in French, with the steps a scan's questions give",
					{ text: "surea11y procedures 1.4.12 --locale fr --variants -o 1.4.12.html", command: true },
					"",
					"# A pack's standard, under its own numbers",
					{ text: "surea11y procedures --pack @surea11y/pack-en301549 --profile en301549-v4.1.1 --checklist -o en-301-549.html", command: true },
				]}
			/>
			<dl>
				<dt><code>--standard</code>と<code>--standard-version</code></dt>
				<dd>パックの規格をキーとバージョンで指定します。</dd>
				<dt><code>--rules</code></dt>
				<dd>一部のルールが検査するものだけを残します。</dd>
				<dt><code>--no-record</code></dt>
				<dd>記録欄のないワークシートを出力します。</dd>
				<dt><code>--json</code></dt>
				<dd>ページの代わりにデータを出力します。</dd>
			</dl>
			<p>
				スキャンのオプションはここでは使い方の誤りになります。それらは<code>scan</code>のオプションだからです。すべてのフラグについては、GitHub上の<a href={`${cliDocs}#procedures-how-to-assess-by-hand`}>CLIリファレンス</a>を参照してください。
			</p>

			<h2 id="time-budget">時間予算</h2>
			<p>
				大きなページや、時間制限のあるCIのステップでは、<code>--time-budget &lt;ms&gt;</code>で各ページのスキャン時間を区切れます（<code>@surea11y/cli</code> 1.7.0以降）。ページのスキャンがその時間を使い切ると、新しいルールは開始しません。開始済みのルールは最後まで実行され、残りは除外されます。
			</p>
			<ul>
				<li>予算に数えるのはスキャンそのもので、ページの読み込みは含みません。<code>--browser</code>では、ページ自身が読めないスタイルシートの取得も含み、それが予算の半分まで使うことがあります。</li>
				<li>各ページ、そして<code>--width</code>や<code>--color-scheme</code>の各スキャンには、それぞれ予算全体が与えられます。</li>
			</ul>
			<CodeBlock lines={[{ text: "surea11y scan https://example.com/ --browser --time-budget 20000", command: true }]} />
			<p>
				開始しなかったルールは何もチェックしていないので、打ち切られたスキャンが検出結果のないスキャンになることはありません。終了コード<code>2</code>で終了し、レポートは書き出さず、実行されなかったものを示します。
			</p>
			<p>
				<code>--allow-incomplete</code>を付けると警告になり、実行されたものだけで処理を続けます。終了コードは実行されたルールの検出結果で決まり、レポートはスキャンが不完全だったことを示します。ルールが1つも実行されなかったスキャンは、それでも<code>2</code>で終了します。エンジンオプションの<a href="/configuration/engine-options/#a-time-budget-timebudgetms">時間の予算</a>を参照してください。
			</p>

			<h2 id="compact-results">コンパクトな結果</h2>
			<p>
				<code>--compact</code>
				は、
				<code>pass</code>
				と
				<code>notApplicable</code>
				の各結果を、ルール、判定結果、種類だけにします（
				<code>engineOptions.output.detail: 'findings'</code>
				）。CIのアーティファクトとして結果を保存するための、より小さな
				<code>--json</code>
				になります。概要、終了コード、ベースライン、HTML・SARIF・JUnitのレポートは、付けない場合と同じです。
			</p>
			<CodeBlock lines={[{ text: "surea11y scan ./dist/index.html --compact --json > result.json", command: true }]} />

			<h2>終了コードと制限事項</h2>
			<p>
				<code>--fail-on-lean</code>
				を付けない限り、
				<code>cantTell</code>
				は終了コードに影響しません。
			</p>
			<dl>
				<dt><code>0</code></dt>
				<dd>失敗となる判定結果はありません。</dd>
				<dt><code>1</code></dt>
				<dd>
					いずれかのページに
					<code>fail</code>
					が1件以上あります。
					<code>--baseline</code>
					を付けてスキャンした場合は、
					<em>新しい</em>
					<code>fail</code>
					が1件以上あります。CIゲートで使うケースです。
					<code>--fail-on-severity</code>
					はそのレベル以上のものだけを数えます。何が「既知」で何が「新規」とみなされるかは
					<a href="/conformance/baseline/">ベースライン／許可リスト</a>
					を参照してください。
				</dd>
				<dt><code>2</code></dt>
				<dd>使い方の誤りまたはスキャンのエラー、あるいは何もチェックしないか、求められたより少なくしかチェックしないスキャンです。該当するケースは次のとおりです。</dd>
			</dl>
			<p>
				次の場合、スキャンは終了コード
				<code>2</code>
				で終了します。
			</p>
			<ul>
				<li>
					<code>--rules</code>
					／
					<code>--tags</code>
					のリストが、既知のルールやタグを1つも示さない。
				</li>
				<li>
					<code>--context</code>
					のセレクターが何にも一致しない。
				</li>
				<li>カスタムルールやパックが実行されなかった。</li>
				<li>
					<code>--profile</code>
					が適用されなかった（複数指定した場合は、
					<code>--allow-profiles-not-run</code>
					を付けない限り、1つでも実行されなかった）。
				</li>
				<li>
					<code>--time-budget</code>
					によってスキャンが打ち切られた（
					<code>--allow-incomplete</code>
					を付けない限り）。
				</li>
			</ul>
			<p>
				エントリーとして成り立たないエントリー（<code>null</code>、<code>ruleId</code>がないもの、<code>selector</code>が文字列でないもの）を含む<code>--baseline</code>や<code>--migrate-baseline</code>のファイルは、スキャンの前に、ファイルとエントリーを示して終了コード<code>2</code>で終了します（<code>@surea11y/cli</code> 1.6.0以降）。
			</p>
			<p>
				1つ前のマイナーリリースで書き出したベースラインは、その後に理由コードが移動した検出結果にも引き続き一致します。
				<code>--migrate-baseline baseline.json</code>
				で新しいコードに書き直せます。
				<a href="/conformance/baseline/#upgrading">アップグレード</a>
				を参照してください。
			</p>
			<h3>制限事項</h3>
			<p>
				<code>--browser</code>
				を付けない場合、CLIが読むのは
				<strong>静的なHTMLだけ</strong>
				です。ローカルファイルか、HTTP(S) GETで取得した生のレスポンスボディを読み、ページのJavaScriptは一切実行しません。
			</p>
			<p>
				どちらのモードもクリック、入力、ログインはしません。その後に初めて表示される内容には、いずれかのバインディングを使うか、自分で操作するブラウザーに対してエンジンを直接呼び出してください。GitHubにある連携ガイド
				<a href={`${core}/docs/INTEGRATION.md`}><code>INTEGRATION.md</code></a>
				の<span lang="en">Pattern 2</span>を参照してください。
			</p>
			<h3>その他</h3>
			<p>
				フラグの完全なリファレンス、カスタムルールの契約、パック、CIのレシピは、GitHubの
				<a href={cliDocs}><code>docs/CLI.md</code></a>
				にあります。CIパイプラインのテンプレートについては
				<a href="/configuration/ci-integration/">CI連携</a>
				を参照してください。
			</p>
		</>
	);
}
