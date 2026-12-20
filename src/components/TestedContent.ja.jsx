import React from "react";
import { CodeBlock } from "./design-system/core/CodeBlock.jsx";
import { DataTable } from "./design-system/data/DataTable.jsx";

// Official asset location (Q-5). These URLs are permanent.
const badge = "https://surea11y.dev/badge";
// What this page shows and offers to download is served by the site itself.
const ownBadge = "/badge";

const variants = ["light", "dark", "mono-light", "mono-dark"];

const sizeRows = [
	{ id: "20", size: "20", use: "READMEでほかのバッジと並べるとき", dims: "128 × 20" },
	{ id: "26", size: "26", use: "標準のサイズ", dims: "166 × 26" },
	{ id: "32", size: "32", use: "アクセシビリティ方針やドキュメント", dims: "204 × 32" },
];

function Downloads(_, row) {
	return variants.map((variant, i) => (
		<React.Fragment key={variant}>
			{i > 0 && " · "}
			<a href={`${ownBadge}/surea11y-tested-${variant}-${row.size}.svg`} download>
				{`${variant}-${row.size}.svg`}
			</a>
		</React.Fragment>
	));
}

export function TestedContent() {
	return (
		<>
			<p>
				{/* Decorative here: the <h1> above already says "surea11y · tested". */}
				<img
					src={`${ownBadge}/surea11y-tested-light-32.svg`}
					alt=""
					width="204"
					height="32"
				/>
			</p>
			<p>
				<strong>
					<code>surea11y · tested</code>
					は、プロジェクトのアクセシビリティテストのやり方に、SureA11yが日常的に組み込まれていることを意味します。
				</strong>
				平たく言えば「
				<em>SureA11yでテストしている</em>
				」ということです。
			</p>
			<p>
				意味はそれだけです。サイトやアプリ、プロジェクトに携わる人たちが、自分たちの仕事をどうテストしているかを表すもので、そのテストの結果については何も述べていません。
			</p>

			<h2>意味しないこと</h2>
			<p>このバッジは、次のことを意味しません。</p>
			<ul>
				<li>サイト、アプリ、プロジェクトがアクセシブルであること</li>
				<li>WCAGやその他の規格に適合していること</li>
				<li>アクセシビリティ監査や、すべての自動チェックに合格したこと</li>
				<li>SureA11yが監査、認証、承認、推奨したこと</li>
				<li>アクセシビリティ上の障壁がないこと</li>
			</ul>
			<p>
				「
				<span lang="en">tested</span>
				」は、プロジェクトをどうテストしているかを表すもので、結果ではありません。すべてのチェックに合格したことも、WCAGのすべての達成基準を評価したことも意味しません。
			</p>

			<h2>誰が表示するのか</h2>
			<p>
				プロジェクトやサイトを運営している人たちです。自分たちの仕事のやり方についての自らの表明として、自分で表示します。SureA11yはバッジを発行せず、利用者の一覧も持たず、個々の利用を確認することもありません。バッジが当てはまるのは、SureA11yで実際にテストしている対象だけです。
			</p>
			<p>
				利用する人には
				<a href="#rules">下記のルール</a>
				に従うようお願いしています。この公開ルールと、すべてのバッジから直接、またはそのサイトのアクセシビリティ方針を経由してたどり着くこのページの説明が、バッジの意味を明確に保っています。
			</p>

			<h2>このバッジを見かけた方へ</h2>
			<p>
				このサイトやプロジェクトに携わる人たちは、テストの一環として、自動アクセシビリティテストツールであるSureA11yでチェックしていると述べています。
			</p>
			<p>
				自動チェックで見つかる障壁は一部であり、すべてではありません。つまりこのバッジが示すのは、その人たちの仕事のやり方であって、サイトがアクセシブルであることではありません。
			</p>
			<p>
				障壁に出会ったら、その人たちに伝えてください。報告先は、そのサイトのアクセシビリティ方針やお問い合わせページです。
			</p>

			<h3>自動テストでわかること、わからないこと</h3>
			<p>
				SureA11yは、アクセシビリティのルールに照らしてページをチェックします。ページそのものから判断でき、毎回同じ答えになる問いもあれば、意味や文脈、実際の使用での振る舞いに左右され、人にしか判断できない問いもあります。
			</p>
			<p>SureA11yはこの2つを区別しています。どのチェックも、次の4つの結果のいずれかになります。</p>
			<ul>
				<li>
					<strong lang="en">pass</strong>
					：判断できる範囲では、違反は見つかりませんでした。
				</li>
				<li>
					<strong lang="en">fail</strong>
					：確実に判断できる違反が見つかりました。
				</li>
				<li>
					<strong lang="en">can't tell</strong>
					：人が判断する必要のあるものが見つかりました。何を確認すべきかも示します。
				</li>
				<li>
					<strong lang="en">not applicable</strong>
					：調べる対象がありませんでした。
				</li>
			</ul>
			<p>
				確信が持てないとき、SureA11yは推測せずに「
				<span lang="en">can't tell</span>
				」と報告します。この誠実さは、自動テストの結果が決して全体像ではないということでもあります。キーボード、スクリーンリーダー、ズーム、実際のタスクを使った人によるテストは別の活動であり、このバッジはそれを表していません。
			</p>
			<p>
				SureA11yを含め、どのツールも、それだけでサイトがアクセシブルであることや、WCAGに適合していることを判断することはできません。
			</p>

			<h2>このバッジを使いたい方へ</h2>
			<p>
				<strong>テストのやり方を、正直に見せましょう。</strong>
				このバッジは、自動アクセシビリティチェックが開発のやり方に組み込まれていることを伝え、そのチェックで見つけられること、見つけられないことをわかりやすく説明したページへ案内します。その説明を自分で書く必要はありません。
			</p>
			<p>
				アクセシビリティ方針や「テストの方法」のセクションから参照できる、具体的な拠り所にもなります。そして、隣に並ぶビルドやテストのバッジと同じように、アクセシビリティテストを日常的な開発作業の一部として見えるようにします。
			</p>

			<h3>使ってよいか</h3>
			<p>
				<code>surea11y · tested</code>
				を表示してよいのは、次の4つが<strong>すべて</strong>当てはまっている間だけです。
			</p>
			<ol>
				<li>
					<strong>バッジを付ける対象そのものをSureA11yでチェックしていること。</strong>
					バッジを付けるページ、画面、コンポーネント自体で実行していることで、関連する別のものだけでは該当しません。実行方法は、
					<a href="/getting-started/">
						<code>@surea11y/core</code>
					</a>
					、
					<a href="/getting-started/cli/">CLI</a>
					、公式インテグレーション、またはSureA11yのエンジンを実行するどのツールでも構いません。
				</li>
				<li>
					<strong>対象が変わるたびに、または決まった間隔で実行していること。</strong>
					CI、テストスイート、リリース前のチェックなどです。一度試しただけでは該当しません。
				</li>
				<li>
					<strong>結果に誰かが対応していること。</strong>
					人が結果を確認しても、ツールが自動的に対応しても構いません。たとえば、CIのビルドを失敗させるといった形です。誰も見ない結果は該当しません。このバッジは、結果がどうだったか、それにどう対応したかについては何も述べません。それはあなたと利用者のあいだのことです。
				</li>
				<li>
					<strong>アクセシビリティにどう取り組んでいるかを公開していること。</strong>
					バッジの近く、README、アクセシビリティ方針のいずれかに、次のことを書いた短い文章を公開してください。
					<ul>
						<li>SureA11yが何を、どのくらいの頻度で、どのルールでチェックしているか。バッジを付けた対象の一部だけなら、どの部分か</li>
						<li>自動チェックで見つかる障壁は一部だけであり、アクセシビリティへの取り組みの一部にすぎないこと</li>
						<li>ほかに何をしているか（ほかのテストやレビューなど）と、誰が責任を持っているか。まだ何もしていなければ、そのこと</li>
						<li>障壁をどう報告できるか</li>
					</ul>
					CIワークフローへのリンクを含めても構いませんが、それだけでは代わりになりません。
				</li>
			</ol>
			<p>
				たとえば、ウェブサイトはテストしていてもアプリはテストしていないなら、バッジはウェブサイトだけに付けます。複数のサイトで共有しているフッターにバッジを置くと、そのすべてをテストしているように見えます。そうでない場合は、テストしている部分にバッジを置くか、何をテストしているかを横に書いてください。
			</p>
			<p>次のことだけでは不十分です。</p>
			<ul>
				<li>SureA11yのパッケージをインストールしていること</li>
				<li>一度だけ実行したこと</li>
				<li>取引先や依存先が、自社の製品にSureA11yを使っていること</li>
			</ul>
			<p>
				4つのうちどれかが当てはまらなくなったら、バッジを外してください。
			</p>
			<p>
				自動チェックで見つかる障壁は一部であり、すべてではありません。このバッジにほかの種類のテストは必須ではなく、実際にしていることを正直に書くことだけが求められます。ほかのテストを行うことをおすすめします。下の方針の例で、その書き方を示しています。
			</p>
			<p>
				すべてのチェックに合格すること、スコアを達成すること、登録すること、事前に許可を求めることは必要ありません。公式の
				<code>surea11y · tested</code>
				バッジを、改変せず、これらのルールに沿って表示できます。
			</p>

			<h3>追加する</h3>
			<p>
				<strong>GitHubのREADME。</strong>
				読む人のライトテーマ／ダークテーマに合わせて切り替わる版です。
			</p>
			<CodeBlock
				lang="html"
				lines={[
					'<a href="https://surea11y.dev/tested">',
					"  <picture>",
					`    <source media="(prefers-color-scheme: dark)" srcset="${badge}/surea11y-tested-dark-20.svg">`,
					`    <img src="${badge}/surea11y-tested-light-20.svg" alt="SureA11y tested" width="128" height="20">`,
					"  </picture>",
					"</a>",
				]}
			/>
			<p>
				<strong>その他のREADME（Markdown）：</strong>
			</p>
			<CodeBlock
				lines={[
					`[![SureA11y tested](${badge}/surea11y-tested-light-20.svg)](https://surea11y.dev/tested)`,
				]}
			/>
			<p>
				<strong>ウェブサイト。</strong>
				置く場所の背景に合うファイルをダウンロードし、自分のサイトから配信してください。そうすれば、訪問者のブラウザーがsurea11y.devに接続することはありません。
			</p>
			<CodeBlock
				lang="html"
				lines={[
					'<a href="https://surea11y.dev/tested">',
					'  <img src="/path/to/surea11y-tested-light-26.svg" alt="SureA11y tested" lang="en" width="166" height="26">',
					"</a>",
				]}
			/>
			<h4>ファイル</h4>
			<DataTable
				caption="バッジのファイル"
				columns={[
					{ key: "size", label: "サイズ" },
					{ key: "use", label: "用途", wrap: true },
					{ key: "dims", label: "幅 × 高さ" },
					{ key: "download", label: "ダウンロード", wrap: true, render: Downloads },
				]}
				rows={sizeRows}
			/>
			<p>
				<code>light</code>
				と
				<code>dark</code>
				はフルカラー、
				<code>mono-light</code>
				と
				<code>mono-dark</code>
				はグレースケールの場面向けの単色版です。明るい背景には
				<code>light</code>
				か
				<code>mono-light</code>
				、暗い背景には
				<code>dark</code>
				か
				<code>mono-dark</code>
				を使ってください。
			</p>

			<h3>アクセシブルに保つ</h3>
			<p>
				スニペットはそのまま使ってください。画像の代替テキスト
				<code>SureA11y tested</code>
				がリンクの名前になるので、ほかには何も要りません。
				<code>aria-label</code>
				や
				<code>title</code>
				は追加しないでください。
			</p>
			<p>
				代替テキストは、バッジに見えている単語を同じ順序で使っています。音声でコンピューターを操作する人は、見えているとおりに「
				<span lang="en">SureA11y tested</span>
				をクリック」と言うので、それと一致している必要があります。バッジの意味は「
				<span lang="en">Tested with SureA11y</span>
				」ですが、代替テキストがそうなっていないのはそのためです。詳しい意味はこのページが伝えます。
			</p>
			<p>
				代替テキストはどの言語でも英語のままにして、常にバッジと一致させてください。英語以外のページでは、スクリーンリーダーが正しく読み上げるよう、画像に
				<code>lang="en"</code>
				を付けてください。
			</p>

			<h3 id="rules">ルール</h3>
			<ul>
				<li>
					公式のバッジファイルをそのまま使ってください。描き直したり、色を変えたり、引き伸ばしたり、盾や印章の形に入れたりしないでください。
				</li>
				<li>
					緑のチェックはSureA11yのマークであり、結果ではありません。スコア、パーセンテージ、問題の件数、合否、色を、バッジ自体にもその横にも付け加えないでください。
				</li>
				<li>バッジを、SureA11yによる認証、印章、承認、推奨として示さないでください。</li>
				<li>
					バッジを規格の名前やロゴと組み合わせて1つのマークにしないでください（たとえば、バッジの横に「WCAG 2.2 AA」と並べるなど）。また、適合の証拠として示さないでください。
				</li>
				<li>バッジがあることを理由に、製品をアクセシブル、適合、認証済み、合格と呼ばないでください。</li>
				<li>
					バッジは、このページか、アクセシビリティ方針のうちSureA11yの使い方を説明している部分にリンクしてください。方針にリンクする場合は、ページの先頭ではなくその部分に直接リンクし、その部分からこのページへリンクしてください。印刷物などリンクできない場合は、余白があれば
					<code>surea11y.dev/tested</code>
					というアドレスを文字で添えてください。
				</li>
			</ul>

			<h3>アクセシビリティ方針の中で</h3>
			<p>
				このバッジは、アクセシビリティ方針のうち、サイトのテスト方法を説明するセクションに合います。結果ではなく、実際にしていることを書いてください。WCAGや適合状況は、引き続き方針の中の専用のセクションで示せます。
			</p>
			<p>書き換えて使う例です。すべての［］を、自分に当てはまる内容に書き換えるか、削除してください。</p>
			<blockquote>
				<p>
					<strong>テストの方法</strong>
				</p>
				<p>
					［このサイト／
					<em>テストする対象</em>
					］を、自動アクセシビリティテストツールであるSureA11yで、［プルリクエストごとに／リリース前に毎回／
					<em>頻度</em>
					］、［WCAG 2.2 AAのルールで／
					<em>使うルール</em>
					］チェックしています。
				</p>
				<p>
					自動チェックで見つかる障壁は一部であり、すべてではないため、アクセシビリティへの取り組みの一部にすぎません。［また、
					<em>ほかにしていることと責任者を書いてください。例：デザインチームが新しい機能ごとにキーボードとスクリーンリーダーで確認しています</em>
					。／ほかの方法ではまだテストしていません。］
				</p>
				<p>
					障壁を見つけたら、［
					<em>報告方法</em>
					］でお知らせください。
				</p>
			</blockquote>
			<p>
				方針の中の「SureA11y」は、
				<code>https://surea11y.dev/tested</code>
				にリンクしてください。読む人がその範囲を確認できます。
			</p>
			<p>次のような文は避けてください。バッジを、裏付けのない主張に変えてしまいます。</p>
			<ul>
				<li>「当サイトはSureA11yでテスト済みで、WCAG 2.2 AAに適合しています」</li>
				<li>「SureA11yによりアクセシビリティが検証済み」</li>
				<li>「SureA11yのアクセシビリティテストに合格」</li>
			</ul>

			<h3>次のステップ</h3>
			<ul>
				<li>
					<a href="/configuration/ci-integration/">CIでSureA11yを実行する</a>
				</li>
				<li>
					<a href="/results-reports/">結果とレポート</a>
				</li>
				<li>
					<a href="/help/known-limitations/">既知の制限事項</a>
				</li>
			</ul>
		</>
	);
}
