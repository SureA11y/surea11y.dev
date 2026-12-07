import React from "react";
import engine from "../data/engine.generated.json";
import { CodeBlock } from "./design-system/core/CodeBlock.jsx";
import { Callout } from "./design-system/feedback/Callout.jsx";
import {
	AtAGlance,
	CaseList,
	FacetBar,
	FacetExample,
	FindingExample,
	NextSteps,
	Statement,
	UnseenCriteria,
	WayCards,
	rule,
} from "./ArticleParts.jsx";

const { procedures } = engine;
const facetTotal = procedures.facets.full + procedures.facets.partial + procedures.facets.manual;
const example = procedures.example;
const exampleTotal = example.facets.full + example.facets.partial + example.facets.manual;

const caseLabels = { whyLabel: "スキャンが合格させる理由", engineLabel: "ツールができること" };

const inSurea11y = (...ids) => (
	<span className="article-ref">
		surea11yでは：
		{ids.map((id, i) => (
			<React.Fragment key={id}>
				{i ? "、" : ""}
				{rule(id)}
			</React.Fragment>
		))}
	</span>
);

const presentRows = [
	{
		id: "link-text",
		case: <>リンクのテキストが「<span lang="en">Read more</span>」（続きを読む）になっている</>,
		why: "リンクには名前があります。その名前がリンク先を伝えているかは、判断の問題です。",
		engine: (
			<>
				ツールは、複数の言語で汎用的な語句を認識し、合格にする代わりに問いかけることができます。
				{inSurea11y("link-name-quality")}
			</>
		),
	},
	{
		id: "alt-text",
		case: <>画像の代替テキストが「<span lang="en">image</span>」やファイル名になっている</>,
		why: "alt属性はあります。それが画像を説明しているかは、画像を見る人にしかわかりません。",
		engine: (
			<>
				ツールは、ファイル名やプレースホルダーの語を不合格の可能性が高いものとして示し、それ以外について問いかけることができます。
				{inSurea11y("img-alt-quality")}
			</>
		),
	},
	{
		id: "label-source",
		case: "フィールドのラベルがプレースホルダーしかない",
		why: "フィールドには名前があります。しかし、プレースホルダーは入力を始めるとすぐに消えます。",
		engine: (
			<>
				ツールは、フィールドの名前がプレースホルダー、title属性、隠れたテキストだけから来る場合に、問いかけることができます。
				{inSurea11y("form-control-programmatic-label-quality")}
			</>
		),
	},
	{
		id: "errors",
		case: <>フォームが、フィールドから離れた場所に「<span lang="en">Invalid input</span>」（入力が無効です）と表示する</>,
		why: "エラーメッセージはあります。それが役に立つか、読み上げられるかは、人が判断します。",
		engine: (
			<>
				ツールは、メッセージがフィールドに結び付けられているかをチェックし、それが読み上げられるかを問いかけることができます。
				{inSurea11y("invalid-field-error-message", "live-region-announcements")}
			</>
		),
	},
	{
		id: "contrast",
		case: "写真やグラデーションの上のテキスト",
		why: "CSSを読むツールに見えるのは色で、テキストの下に描画されているものではありません。",
		engine: (
			<>
				実際のブラウザーでは、ツールは描画されたものを測定できます。測定できない場合は、比を推測せず、そう伝えて原因を示すべきです。
				{inSurea11y("contrast-computable")}
			</>
		),
	},
];

const stateRows = [
	{
		id: "stateful-label",
		case: <>ダークモードでも、トグルが常に「<span lang="en">Switch to dark mode</span>」（ダークモードに切り替え）と読まれる</>,
		why: "それぞれの状態の名前は有効です。誤りは状態の変化にあり、スキャンが読むのは1つの状態です。",
		engine: "どのツールもこれを判定しません。それぞれの状態をスキャンし、名前が状態に合わせて変わるかを手作業で確認してください。",
	},
	{
		id: "keyboard",
		case: "ダイアログが、フォーカスを自身に移さない、または元に戻さない",
		why: "読み込まれたページのスキャンは、ダイアログを開くこともキーを押すこともしません。",
		engine: (
			<>
				ツールは、ウィジェットにTabで到達できるかと、クリックハンドラーにキーボードで同等の操作があるかをチェックできます。キーを押したときに何が起こるかは、やはり人が確認する必要があります。
				{inSurea11y("widget-keyboard-focusable", "click-handler-keyboard-operable")}
			</>
		),
	},
	{
		id: "focus-style",
		case: "消えてしまうフォーカスのスタイル",
		why: "フォーカスのスタイルは、キーでフォーカスが移るまで描画されません。",
		engine: (
			<>
				ツールは、スタイルシートがアウトラインを取り除き、代わりになるものがない場合に問いかけることができます。
				{inSurea11y("css-focus-indicator-suppressed")}
			</>
		),
	},
];

const unseenGroups = [
	{
		key: "watch",
		title: "人が見たり聞いたりする必要がある",
		why: "動画、音声、点滅は時間の中で起こるもので、ページのコードにはありません。",
		ids: ["1.2.3", "1.2.4", "1.2.5", "2.3.1"],
	},
	{
		key: "interact",
		title: "誰かが操作したときにだけ起こる",
		why: "キー操作、ジェスチャー、ホバー、値の変更。スキャンはどれも行いません。",
		ids: ["1.4.13", "2.1.2", "2.1.4", "2.5.1", "2.5.2", "2.5.4", "2.5.7", "3.2.1", "3.2.2"],
	},
	{
		key: "pages",
		title: "ページどうしを比べる",
		why: "サイト全体での一貫性です。スキャンが読むのは1度に1ページです。",
		ids: ["2.4.5", "3.2.3", "3.2.4", "3.2.6"],
	},
	{
		key: "understand",
		title: "理解が必要",
		why: "順序、説明、タスクが、読む人にとって意味が通るかどうかです。",
		ids: ["1.3.2", "1.3.3", "3.3.3", "3.3.4", "3.3.7"],
	},
];

const facetNotes = {
	"img-alt-attr-present": (
		<>
			完全に判定：
			{rule("img-alt-present")}
			が、alt属性のない画像を不合格にします。
		</>
	),
	"text-alternative-quality": "一部を判定：ルールが疑わしいテキストについて問いかけ、残りは人が判断します。",
	"decorative-null": "どのルールも判定しない：画像が純粋に装飾的かどうかは、人にしかわかりません。",
};

export function AutomationLimitsContent() {
	return (
		<>
			<p>
				自動のアクセシビリティテストには価値がありますが、監査ではありません。本当の問題は、ツールが見落とすことではありません。合格のスキャンが、
				<em>何を</em>
				見落としたかを伝えないことです。
			</p>
			<p>
				このページでは、スキャンが判定できることとできないこと、そして残りの計画の立て方を説明します。内容はどのツールにも当てはまります。例は、このサイトが解説するオープンソースのエンジン、surea11yから取っています。
			</p>

			<AtAGlance
				id="at-a-glance"
				title="概要"
				columns={[
					{
						key: "can",
						title: "スキャンにできること",
						items: [
							"不足しているもの（代替テキスト、ラベル、ページタイトル）を見つける",
							"一意のidのように、厳密な規則に従うものをチェックする",
							"コントラスト、ターゲットのサイズ、テキストの間隔を測定する",
							"変更のたびに実行し、回帰を見つける",
							"人が確認すべきものを示す",
						],
					},
					{
						key: "cannot",
						title: "スキャンにできないこと",
						items: [
							"テキストが正しいことを伝えているかを判断する",
							"キーを押す、ホバーする、ダイアログを開く",
							"動画を見る、音声を聞く",
							"ページどうしを比べる",
							"ページがWCAGに適合していると伝える",
						],
					},
				]}
			/>

			<h2 id="three-ways">合格のスキャンが誤解を招く3つの形</h2>
			<p>
				スキャンは、ページのコードと、実際のブラウザーではそのレイアウトに対してルールを実行します。ルールは、<span lang="en">Web Content Accessibility Guidelines</span>（WCAG）のテスト可能な要件である達成基準をチェックします。速く正確なので、CIに向いています。それでも、3つの形で及びません。
			</p>
			<WayCards
				items={[
					{
						href: "#present-not-right",
						title: "あるが、正しくない",
						text: "代替テキストがあることは確かめますが、それが画像を説明しているかは確かめません。",
					},
					{
						href: "#one-state",
						title: "1つの状態だけで、動作は見ない",
						text: "ページをその時点のまま読みます。ダイアログを開くことも、キーを押すこともありません。",
					},
					{
						href: "#no-rule",
						title: "まったく見ない",
						text: "ルールのない達成基準があり、合格のスキャンはそれについて何も伝えません。",
					},
				]}
			/>
			<Statement>いちばん損失が大きいのは3つ目です。黙ったままだからです。</Statement>

			<h2 id="present-not-right">あるが、正しくない</h2>
			<p>
				ほとんどのルールは、何かがあることを確かめるか、上限や下限に照らして測定します。下のどのケースでも、チェックは合格します。その結果が人にとって適切かは、判断の問題です。
			</p>
			<CaseList rows={presentRows} {...caseLabels} />

			<h2 id="one-state">1つの状態だけで、動作は見ない</h2>
			<p>
				スキャンは、実行した時点のページを読みます。クリック、キー操作、送信の後にだけ起こることは見えません。
			</p>
			<CaseList rows={stateRows} {...caseLabels} />
			<h3 id="scan-each-state">重要な状態をそれぞれスキャンする</h3>
			<p>ページをそれぞれの状態にして、もう一度スキャンします。たとえばsurea11yとPlaywrightでは次のようにします。</p>
			<CodeBlock
				lines={[
					"await page.goto('https://example.com/account');",
					"const atLoad = await new A11yCoreBuilder({ page }).analyze();",
					"",
					"// Open the menu, then scan what it shows.",
					"await page.getByRole('button', { name: 'Menu' }).click();",
					"const menuOpen = await new A11yCoreBuilder({ page }).analyze();",
				]}
			/>
			<p>
				ダークモードや狭い画面では、
				<code>.conditions()</code>
				がこれを行います。
				<a href="/getting-started/playwright/">Playwright</a>
				を参照してください。キーを押したときの動作は、やはりキーボードを使う人が確認する必要があります。
			</p>

			<h2 id="no-rule">どのルールも見ないもの</h2>
			<p>
				これは推定ではなく一覧です。WCAG 2.2のレベルAとAAの{procedures.criteria}の達成基準のうち、{procedures.criteriaWithoutRules.length}にはsurea11y {engine.version}の自動のルールがありません。ほとんどは、読み込まれた1ページのスキャンにはないものを必要とします。これらについては、スキャンが何も言わなくても何の意味もありません。
			</p>
			<UnseenCriteria
				locale="ja"
				groups={unseenGroups}
				other={{ title: "その他", why: "まだどのルールもチェックしていない達成基準です。" }}
				level={(level) => `（${level}）`}
			/>
			<p>
				よいツールはこれらを人の作業として挙げるので、一覧が誰かの頭の中だけにとどまることはありません。surea11yはそれぞれのテスト手順を提供しています。
				<a href="/conformance/procedures/">テスト手順</a>
				を参照してください。
			</p>

			<h2 id="how-much">自動化はどれだけ見つけるのか</h2>
			<p>
				公表されている割合は一致しません。数えているものが違うからです。サンプルに左右されない数え方が1つあります。各達成基準を
				<em>ファセット</em>
				（その達成基準が求める個別の事柄）に分け、ルールが各ファセットをどこまで判定できるかを示すことです。surea11yは、すべての達成基準についてこの内訳を公開しています。
			</p>
			<h3 id="one-criterion">1つの達成基準を分けると</h3>
			<p>
				{example.id}「{example.title.ja}」には{exampleTotal}のファセットがあります。ルールが完全に判定するものが{example.facets.full}、一部を判定するものが{example.facets.partial}、人だけが判定するものが{example.facets.manual}です。そのうち3つを示します。
			</p>
			<FacetExample locale="ja" notes={facetNotes} />
			<h3 id="across-wcag">WCAG 2.2のレベルAとAA全体</h3>
			<FacetBar
				labels={{
					full: "ルールが完全に判定",
					partial: "一部を判定",
					manual: "どのルールも判定しない",
				}}
				caption={`surea11y ${engine.version}における、${procedures.criteria}の達成基準の${facetTotal}のファセット。`}
			/>
			<p>
				{facetTotal}のファセットのうち{procedures.facets.partial + procedures.facets.manual}が、人に何かを残します。{procedures.criteriaAllFull === 0 ? "ルールだけで判定される達成基準はありません。" : `ルールだけで判定される達成基準は${procedures.criteriaAllFull}だけです。`}
			</p>

			<h2 id="what-to-expect">ツールに期待すること</h2>
			<p>
				判定できないツールには、黙る、推測する、そう伝える、の3つの選択肢があります。安全なのは最後の1つだけです。このツールも含め、どのツールにも次のことを尋ねてください。
			</p>
			<dl>
				<dt>判定できないときに、そう伝えるか</dt>
				<dd>
					レポートでは、黙った合格は本当の合格と見分けがつきません。surea11yでは、判定できないルールは
					<code>cantTell</code>
					、つまり「人が判断する必要がある」と報告します。
				</dd>
				<dt>確認のしかたを示すか</dt>
				<dd>
					問いは、答えるための手順があって初めて役に立ちます。surea11yでは、各検出結果に
					<a href="/results-reports/output-schema/#how-to-check">確認方法</a>
					の手順が付きます。
				</dd>
				<dt>何から確認すべきかを示すか</dt>
				<dd>
					証拠がどちらかを指すことがあります。surea11yでは、検出結果が合格か不合格への
					<a href="/results-reports/output-schema/#leans">傾き</a>
					を示すので、不合格の可能性が高いものから確認できます。
				</dd>
				<dt>一部しかチェックしていないものを、合格にしないか</dt>
				<dd>
					surea11yでは、ルールがすべて合格しても、達成基準が求めることすべてを対象にしていなければ、その達成基準は
					<code>pass</code>
					ではなく
					<code>cantTell</code>
					になります。
					<a href="/conformance/wcag-mapping/">WCAG適合性との対応</a>
					を参照してください。
				</dd>
			</dl>
			<h3 id="a-real-finding">よい答えの例</h3>
			<p>代替テキストがファイル名になっている画像についての例です。</p>
			<FindingExample
				locale="ja"
				labels={{
					summary: "内容",
					lean: "傾き",
					steps: "確認方法",
					pass: "満たす場合",
					fail: "満たさない場合",
				}}
				summary={
					<>
						この
						<code>{"<img>"}</code>
						のテキストによる代替「IMG_2041.jpg」はファイル名のように見えます。
					</>
				}
				lean="不適合の可能性が高い：ファイル名、Webアドレス、汎用的な語では、画像が何を示しているかは伝わりません。"
				caption={
					<>
						surea11yの
						<a href="/sample-report.html">サンプルレポート</a>
						にある実際の検出結果です。
					</>
				}
			/>
			<Callout tone="unknown" title="問題のないスキャンは適合の主張ではありません">
				<p>
					不合格がゼロということは、実行したチェックで何も見つからなかったということです。未解決の問いと、どのルールもチェックしないものが、まだ残っています。
				</p>
			</Callout>

			<h2 id="with-a-person">人に残るもの</h2>
			<p>いくつかのチェックには、これからも人、キーボード、スクリーンリーダー、そして判断力が必要です。</p>
			<ul>
				<li>テキスト、ラベル、メッセージが、伝えるべきことを伝えているか。</li>
				<li>キーボード操作：Tabの順序、トラップ、ダイアログやメニューでのフォーカス。</li>
				<li>ページが変わったときに、スクリーンリーダーが何を読み上げるか。</li>
				<li>400%のズーム、テキストの間隔の変更、強制カラー。</li>
				<li>ページが理解できるか。</li>
			</ul>
			<p>
				書かれた手順があれば、この作業を繰り返し行えます。surea11yは、すべての達成基準について5つの言語で手順を提供しています。
				<a href="/conformance/procedures/">テスト手順</a>
				を参照してください。
			</p>
			<Statement>自動化は手作業を絞り込みます。なくすわけではありません。</Statement>

			<h2 id="process">両方を使うプロセス</h2>
			<ol>
				<li>
					変更のたびに、重要な状態で、CIでスキャンします（
					<a href="/getting-started/">はじめに</a>
					）。
				</li>
				<li>
					新しい問題があるときだけビルドを失敗させます（
					<a href="/conformance/baseline/">ベースライン／許可リスト</a>
					）。
				</li>
				<li>
					問いを、不合格の可能性が高いものから確認します（
					<a href="/results-reports/html-report/">HTMLレポート</a>
					）。
				</li>
				<li>どのルールも対象にしないものを、手作業でテストします。</li>
				<li>公開前、リデザインの後、または適合表明のために監査します。</li>
			</ol>

			<h2 id="next">次のステップ</h2>
			<NextSteps
				items={[
					{
						key: "try",
						title: "自分のページで試す",
						children: (
							<p>
								surea11yは無料のオープンソースです。テスト、CI、コマンドラインで実行でき、判定できないことはそう伝えます。
								<a href="/getting-started/">はじめに</a>
								を参照してください。
							</p>
						),
					},
					{
						key: "person",
						title: "どのツールも答えられないことは人に頼む",
						children: (
							<p>
								私はsurea11yを作り、メンテナンスしています。デジタルアクセシビリティの仕事もしています。監査、手作業のテスト、トレーニングです。
								<a href="https://www.linkedin.com/in/jorgerumoroso/">LinkedIn</a>
								でご連絡ください。
							</p>
						),
					},
				]}
			/>
		</>
	);
}
