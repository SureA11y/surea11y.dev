import React from "react";
import { DataTable } from "./design-system/data/DataTable.jsx";
import { ResultBadge } from "./design-system/results/ResultBadge.jsx";
import rules from "../data/rules.generated.json";

const core = "https://github.com/SureA11y/core/blob/main";

const packageRows = [
	{ id: "playwright", want: "Playwrightのテストにアクセシビリティチェックを追加する", install: <><code>@surea11y/playwright</code> + <code>@surea11y/core</code></> },
	{ id: "puppeteer", want: "Puppeteerのテストにアクセシビリティチェックを追加する", install: <><code>@surea11y/puppeteer</code> + <code>@surea11y/core</code></> },
	{ id: "selenium", want: "Seleniumのテストにアクセシビリティチェックを追加する", install: <><code>@surea11y/selenium</code> + <code>@surea11y/core</code></> },
	{ id: "cypress", want: "Cypressのテストにアクセシビリティチェックを追加する", install: <><code>@surea11y/cypress</code> + <code>@surea11y/core</code></> },
	{ id: "webdriverio", want: "WebdriverIOのテストにアクセシビリティチェックを追加する", install: <><code>@surea11y/webdriverio</code> + <code>@surea11y/core</code></> },
	{ id: "test-matchers", want: "Jest／Vitestのコンポーネントテストやユニットテストでアクセシビリティをアサーションする", install: <><code>@surea11y/test-matchers</code> + <code>@surea11y/core</code></> },
	{ id: "cli", want: "ターミナルやCIパイプラインから、静的なHTMLとして、またはChromiumでページをスキャンする", install: <code>@surea11y/cli</code> },
	{ id: "pack-en301549", want: "上記のいずれかで、欧州の規格EN 301 549に照らして確認する", install: <><a href="/configuration/packs/#en-301-549-pack"><code>@surea11y/pack-en301549</code></a> + <code>@surea11y/core</code></> },
	{ id: "pack-wai-aria", want: "WCAGと並べて、または単独で、ARIAをWAI-ARIA 1.2そのものに照らして確認する", install: <><a href="/configuration/packs/#wai-aria-pack"><code>@surea11y/pack-wai-aria</code></a> + <code>@surea11y/core</code></> },
	{ id: "pack-own", want: "独自のルール、プロファイル、規格（公開・社内を問わず）に照らして確認する", install: <>独自のパック：<a href="/configuration/packs/#writing-a-pack">パックを書く</a>を参照</> },
	{ id: "core", want: "手元にあるDOMに対してエンジンを実行する", install: <code>@surea11y/core</code> },
	{ id: "core-build", want: "エンジンの上に独自のツール（CLI、拡張機能、ダッシュボード、レポート生成ツールなど）を作る", install: <code>@surea11y/core</code> },
];

export function OverviewLead() {
	return (
		<>
			<p>
				<a href="https://github.com/SureA11y/core">@surea11y/core</a>
				は
				<strong>アクセシビリティテストエンジン</strong>
				です。テストスイートやCI、コマンドラインから実行します。
			</p>
			<p>
				W3Cの
				<a href="https://www.w3.org/TR/act-rules-format/"><span lang="en">ACT Rules Format</span></a>
				を実装し、ACT自身が公開しているテストケースで検証しています。自動では決着がつかないケースはそう伝え、自分で確認する方法を示します。
			</p>
			<p>
				<em><span lang="en">Sure</span></em>
				が意味するのは、わかっていることについての確かさと、わからないことについての誠実さです。
			</p>
		</>
	);
}

export function OverviewContent() {
	return (
		<>
			<h2>4つの判定結果</h2>
			<p>どのルールも1つの決定論的な判定を行い、次の4つのいずれかを返します。</p>
			<dl className="outcome-list">
				<dt><ResultBadge lang="en" aria-hidden="true" state="fail" /> <code>fail</code></dt>
				<dd>ページから証明できる違反です。客観的なケースだけに使います。</dd>
				<dt><ResultBadge lang="en" aria-hidden="true" state="pass" /> <code>pass</code></dt>
				<dd>
					このルールの条件を満たしています。
					<strong>ページがアクセシブルだという意味ではありません。</strong>
				</dd>
				<dt><ResultBadge lang="en" aria-hidden="true" state="unknown" /> <code>cantTell</code></dt>
				<dd>人が判断する必要があり、結果には何が不明確だったかが示されます。</dd>
				<dt><ResultBadge lang="en" aria-hidden="true" state="na" /> <code>notApplicable</code></dt>
				<dd>このルールがここで確認するものはありません。</dd>
			</dl>
			<p>
				<code>cantTell</code>
				こそがこのプロジェクトの要です。判断できないものを黙って捨てるエンジンは、
				<strong>短いレポートと、網羅できているという誤った感覚を生みます</strong>
				。
			</p>
			<p>
				結果の全体は
				<a href="/results-reports/output-schema/">出力スキーマ</a>
				を、結果が達成基準ごとの判定にどうまとまるかは
				<a href="/conformance/wcag-mapping/">WCAG適合性との対応</a>
				を参照してください。
			</p>

			<h2>cantTellが示すもの</h2>
			<p>
				<code>cantTell</code>
				は問いであり、答えるために必要なものと一緒に届きます。
			</p>
			<dl>
				<dt>確認の手順</dt>
				<dd>
					示された要素から始まるいくつかの手順と、適合する場合・しない場合に見えるものを、スキャンの言語で示します。
					<a href="/results-reports/output-schema/#how-to-check">確認方法</a>
					を参照してください。
				</dd>
				<dt>傾き</dt>
				<dd>
					ページに手がかりがあれば、検出結果は
					<code>pass</code>
					か
					<code>fail</code>
					のどちらかに傾き、その理由を示します。少なくとも5件のACTテストケースで数えられた傾きは、どのくらいの割合で正しかったかを示します。それまでは数値を示しません。判断するのは引き続き人です。
					<a href="/results-reports/output-schema/#leans">傾き</a>
					を参照してください。
				</dd>
				<dt>テスト手順</dt>
				<dd>
					ルールが評価するWCAGの達成基準ごとに、人がブラウザーでたどる手順、必要なツール、確認すべき点を用意しています。スキャンと並べて使うことも、手動の監査に単独で使うこともできます。
					<a href="/conformance/procedures/">テスト手順</a>
					を参照するか、
					<a href="/procedures/wcag-22-aa-checklist.html">WCAG 2.2 AAのワークシート</a>
					を開いてください。
				</dd>
				<dt>確認する順に並んだレポート</dt>
				<dd>
					HTMLレポートは問いを「不適合の可能性が高い: 確認してください」「適合の可能性が高い: 確認してください」「人による確認が必要」に分け、最後に人による確認が残っているものを達成基準ごとに示します。
					<a href="/results-reports/html-report/">HTMLレポート</a>
					を参照するか、
					<a href="/sample-report.html">サンプルレポート</a>
					を開いてください。
				</dd>
			</dl>
			<p>
				CIでは、JUnitとSARIFのレポートで、
				<code>fail</code>
				に傾く検出結果があればビルドを失敗させることもできます（初期設定では無効）。
				<a href="/conformance/baseline/">ベースライン</a>
				はページにすでにある検出結果を受け入れるので、ビルドを壊すのは新しいものだけです。
			</p>

			<h2>1つのエンジン、複数のパッケージ</h2>
			<p>
				surea11yは、1つのエンジンを中心としたパッケージのファミリーです。普段のテスト方法に合うものを、
				<code>@surea11y/core</code>
				と一緒にインストールしてください。
			</p>
			<DataTable
				label="インストールするパッケージ"
				rowKey="id"
				columns={[
					{ key: "want", label: "やりたいこと", wrap: true },
					{ key: "install", label: "インストールするもの", width: "26%" },
				]}
				rows={packageRows}
			/>
			<p>
				各パッケージのインストールと使い方は
				<a href="/getting-started/">はじめに</a>
				にあります。テストスイートなしで試すには、任意のページに
				<a href="/getting-started/standalone/#from-the-browser-console">スタンドアロンのバンドル</a>
				を読み込み、ブラウザーのコンソールからスキャンします。
			</p>
			<p>
				エンジンの上に独自のツールを作る場合は、GitHub上の
				<a href={`${core}/docs/BUILDING_ON_CORE.md`}><code>BUILDING_ON_CORE.md</code></a>
				（英語）に、安定した契約と、結果が示す以上のことを主張せずに結果を見せる方法がまとめてあります。
			</p>

			<h2>そのほかの特長</h2>
			<dl>
				<dt>標準を指定すれば、そのルールが選ばれる</dt>
				<dd>
					<code>{"{ wcag: { version: '2.2', level: 'AA' } }"}</code>
					または
					<code>profile: 'wcag21-aa'</code>
					で、そのバージョンとレベルのルールを実行します。WCAG以外の標準は、国の標準でも独自のものでも、
					<a href="/configuration/packs/">パック</a>
					として追加します。
					<a href="/configuration/engine-options/#selecting-which-rules-run">実行するルールの選択</a>
					を参照してください。
				</dd>
				<dt>1回のスキャンで複数の標準</dt>
				<dd>
					<code>profile: ['wcag22-aa', 'wai-aria-1.2']</code>
					はページをそれぞれの標準で判定し、各検出結果にはプロファイルごとの扱いが示されます。二重に数えられることはありません。
					<a href="/configuration/engine-options/#several-profiles">複数のプロファイルを同時に</a>
					を参照してください。
				</dd>
				<dt>部分的な根拠では達成基準を適合としない</dt>
				<dd>
					WCAGの達成基準が適合になるのは、そのルールが基準の求めることをすべて確認する場合だけで、そうした基準はまだありません。そのため、ある達成基準のルールがすべて
					<code>pass</code>
					でも、その基準は
					<code>cantTell</code>
					になり、残りは人が確認します。
					<a href="/conformance/wcag-mapping/">WCAG適合性との対応</a>
					を参照してください。
				</dd>
				<dt>ぎりぎりの合格を知らせる</dt>
				<dd>
					コントラスト、ターゲットのサイズ、テキストの間隔は、
					<code>pass</code>
					が限界に近かった場合に
					<code>margin</code>
					を報告します。最低4.5:1に対して4.52:1のテキストは合格し、marginでどれだけ近かったかがわかります。
					<a href="/results-reports/output-schema/#margin"><code>margin</code></a>
					を参照してください。
				</dd>
				<dt>仕様の細部ではなく、WCAGの不適合</dt>
				<dd>
					WAI-ARIAやHTMLのコンテンツモデルにだけ違反していて、人が頼りにする名前、ロール、値が機能している場合、ルールは不合格にせず人の確認に回します。仕様そのものを基準に不合格にするには、
					<a href="/configuration/packs/#wai-aria-pack">WAI-ARIAパック</a>
					を追加します。
				</dd>
				<dt>ブラウザーが描画したとおりに測る</dt>
				<dd>ブラウザーでは、生成されたテキストやブラウザー自身のキャンバスも含め、描画されたページでコントラストを測ります。</dd>
				<dt>Webコンポーネントとスクリプトのリスナー</dt>
				<dd>
					カスタム要素は、公開している名前、ロール、状態で確認します。2つのオプトインのフックで、非公開の
					<code>ElementInternals</code>
					や、スクリプトから追加されたイベントリスナーをスキャンで読めるようになります。
					<a href="/getting-started/standalone/#internals-hook">非公開のinternalsを持つWebコンポーネント</a>
					と
					<a href="/getting-started/standalone/#listener-and-live-region-hooks">クリックハンドラーとライブリージョン</a>
					を参照してください。
				</dd>
			</dl>

			<h2 id="checked-against-the-act-corpus">ACTコーパスによる検証</h2>
			<p>
				エンジンには{rules.length}件のルールがあります。
				<a href="https://www.w3.org/WAI/standards-guidelines/act/rules/"><span lang="en">W3C ACT Rules</span></a>
				に対応するものは、W3Cが公開しているテストケース（60件のACTルールにわたる957件の例）に対して実行しています。
			</p>
			<p>ACTがpassedまたはinapplicableとしている例をfailにしたものは、jsdomでもChromiumでも1件もありません。つまり、このコーパスでは誤検出がありません。これはこれらの例についての結果であり、あらゆるページについての保証ではありません。</p>
			<p>
				ACTがfailedとしている例のうち、jsdomでは22件、Chromiumでは18件を検出していません。その多くは、見出しがその下の内容を説明しているかどうかといった、判断を要するものです。1件ずつの理由はGitHub上の
				<a href={`${core}/docs/ACT_RULE_MAPPING.md`}><code>ACT_RULE_MAPPING.md</code></a>
				（英語）にまとめています。
			</p>
			<p>
				2つの
				<a href="/results-reports/earl-report/">EARL</a>
				レポートが、passやinapplicableも含め、すべてのケースの判定結果を記録しています。
				<a href="https://surea11y.github.io/act-report/act-report.jsonld">jsdomでの結果</a>
				と
				<a href="https://surea11y.github.io/act-report/act-report-browser.jsonld">Chromiumでの結果</a>
				です。
			</p>

			<h2>基本方針</h2>
			<dl>
				<dt>決定論的</dt>
				<dd>同じ条件とオプションでスキャンした同じページは、同じ判定になります。アニメーションはスキャンの間止められます。</dd>
				<dt>保守的</dt>
				<dd><code>fail</code>は客観的な違反だけに使うので、誤った警告はまれです。</dd>
				<dt>追跡できる</dt>
				<dd>ルールは、適用されるWCAGの達成基準に紐付いています。</dd>
				<dt>安定した出力</dt>
				<dd>ルールIDと結果のフィールドは、言語によって変わりません。</dd>
				<dt>フレームワークに依存しない</dt>
				<dd>jsdomでも、どのブラウザー自動化フレームワークでも動きます。</dd>
				<dt>拡張できる</dt>
				<dd>独自のルール、プロファイル、標準をパックとして追加できます。</dd>
				<dt>多言語対応</dt>
				<dd>メッセージは英語、フランス語、ドイツ語、スペイン語、日本語で出力できます。</dd>
			</dl>

			<h2>考え方</h2>
			<p className="motto">客観的に判断できることは自動化する。できないことを自動化したふりは決してしない。</p>
			<p>
				WCAGの要件には、完全な確信を持ってチェックできるものもあれば、人の判断や文脈の知識が必要なものもあります。1つのスコアはその違いを押しつぶしてしまいますが、surea11yはその違いを報告します。
				<code>cantTell</code>
				があるのはそのためです。
			</p>

			<h2>surea11yが検出しないもの</h2>
			<p>たとえばsurea11yは、次のことはしません。</p>
			<ul>
				<li>代替テキストが<em>意味のある</em>ものかどうかは確認せず、あるかどうかだけを確認します（ファイル名のように見える代替テキストについては人の確認に回します）。</li>
				<li>エラーメッセージが問題を実際に<em>説明している</em>かどうかは判断しません。</li>
				<li>キーボードトラップは検出しません。時間をかけた実際の操作が必要だからです。</li>
				<li>ページを拡大することはしません。リフローと切れたテキストは、ルールが示す狭い幅でスキャンしたページでのみ測ります。</li>
			</ul>
			<p>
				これらの一部はまったくチェックしないため、代わりになる
				<code>cantTell</code>
				もありません。
				<code>cantTell</code>
				のない結果は、それらが確認済みであることを意味しません。全一覧は
				<a href="/help/known-limitations/">既知の制限事項</a>
				を参照してください。
			</p>
		</>
	);
}

export function OverviewAbout() {
	return (
		<section className="stewardship" aria-labelledby="about-the-project">
			<h2 id="about-the-project" className="stewardship-label">プロジェクトについて</h2>
			<p className="stewardship-lead">
				surea11yは、開発の過程もすべて公開している、独立した<span className="stewardship-nowrap">オープンソース</span>のプロジェクトです。
			</p>
			<p className="stewardship-body">
				<code>@surea11y/core</code>
				とすべての連携パッケージは
				<a href="https://www.npmjs.com/org/surea11y">npm</a>
				で公開しています。issue、議論、変更はすべて
				<a href="https://github.com/SureA11y">GitHub</a>
				上で公開の場で行っており、コントリビューションを歓迎します。コントリビューションのガイドラインは
				<a href="https://github.com/SureA11y/core/blob/main/CONTRIBUTING.md">
					<code>CONTRIBUTING.md</code>
				</a>
				を参照してください。
			</p>
			<div className="stewardship-byline">
				<p className="stewardship-credit">
					<span className="stewardship-credit-label">作成・現メンテナー</span>
					<span className="stewardship-name">Jorge Rumoroso</span>
				</p>
				<p className="stewardship-role">
					デジタルアクセシビリティの専門家。アクセシビリティの監査、標準、ガバナンスの分野で実務経験があります。
				</p>
				<p className="stewardship-link">
					<a href="https://www.linkedin.com/in/jorgerumoroso/">LinkedInプロフィール</a>
				</p>
			</div>
		</section>
	);
}
