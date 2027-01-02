import React from "react";
import engine from "../data/engine.generated.json";
import rules from "../data/rules.generated.json";
import { CodeBlock } from "./design-system/core/CodeBlock.jsx";
import { DataTable } from "./design-system/data/DataTable.jsx";

const core = "https://github.com/SureA11y/core/blob/main";
const report = "https://surea11y.github.io/act-report";

export function EngineTestingContent() {
	return (
		<>
			<p>
				surea11yは、W3Cのテストケースで検証し、速度を以前のバージョンと比べて測定しています。このページでは、その方法と結果、そしてそれが証明しないことを説明します。
			</p>

			<h2 id="w3c-test-cases">W3Cのテストケース</h2>
			<p>
				W3Cは<a href="https://www.w3.org/WAI/standards-guidelines/act/rules/"><span lang="en">ACT Rules</span></a>を公開しています。アクセシビリティの問題を1つずつ確かめる方法に、例のページとそれぞれの正解を付けたものです。surea11yにはそのうち60件に対応するルールがあり、W3Cの例は957件あります。
			</p>
			<p>
				対応するルールは、そのすべての例に対して2回実行します。1回はコマンドラインやテストマッチャーと同じjsdomで、もう1回はブラウザー用パッケージと同じChromiumです。
			</p>
			<DataTable
				minWidth="24rem"
				caption={"957件の例に対するcore 1.22.1の結果"}
				columns={[
					{ key: "what", label: "誤りの種類", rowHeader: true },
					{ key: "jsdom", label: "jsdom" },
					{ key: "chromium", label: "Chromium" },
				]}
				rows={[
					{ id: "false-positives", what: "正しい例をfailにしたもの（誤検出）", jsdom: "0", chromium: "0" },
					{ id: "not-flagged", what: "誤った例について何も報告しなかったもの", jsdom: "22", chromium: "17" },
				]}
			/>
			<p>
				何も報告しなかった例の多くは、見出しがその下の文章を説明しているかどうかといった、判断を要するものです。1件ずつの理由はGitHub上の<a href={`${core}/docs/ACT_RULE_MAPPING.md`}><code>ACT_RULE_MAPPING.md</code></a>（英語）にまとめています。
			</p>

			<h3 id="how-it-is-counted">数え方</h3>
			<ul>
				<li><strong>ルールごとに数えます。</strong>例は1件のACTルールのために書かれているので、対応するルールだけを採点します。同じページで、別のルールが別の問題をfailにすることはあります。</li>
				<li><strong>質問は不合格ではありません。</strong>ルールが判断できないときは<code>cantTell</code>を返します。ACTはこれを認めています。誤った例では、人に確認を求めるので、気づいたものとして数えます。</li>
				<li><strong>XMLの例のうち2件は、2回ともjsdomで読み込みます。</strong>Chromiumは代わりに独自のページを表示するため、W3Cの例としてスキャンするものが残りません。</li>
				<li><strong>誤検出があると公開を止めます。</strong>jsdomでの検証は各バージョンの公開前に実行し、誤検出が1件でもあれば公開できません。</li>
			</ul>

			<h2 id="speed">速度</h2>
			<p>
				各バージョンは、Chromiumで1つ前のバージョンと比べて測定します。同じページで交互に実行し、一時的な遅れが両方に等しく影響するようにしています。core 1.22.0は10件の大きなページで測定しました。
			</p>
			<ul>
				<li>1.21.1より2～5%短い時間で完了しました。</li>
				<li>すべてのルールを使うページでは、1.8.0の1.51倍の時間がかかりました。当時よりルールが確かめることが増え、その分時間がかかります。</li>
				<li>core 1.22.1の所要時間は1.22.0と同じです。</li>
			</ul>
			<p>
				比べているのはsurea11yのバージョンだけです。方法と1.8.0以降の履歴は、GitHub上の<a href={`${core}/docs/PERFORMANCE.md`}><code>PERFORMANCE.md</code></a>（英語）にあります。
			</p>

			<h2 id="what-this-does-not-show">この結果が示さないこと</h2>
			<ul>
				<li><strong>実際のページはもっと複雑です。</strong>W3Cの例は小さく、ルールはそれを使って開発しました。そこで誤検出がなくても、あらゆるページについての約束にはなりません。</li>
				<li><strong>すべてのルールが対象ではありません。</strong>surea11y {engine.version}には{rules.length}件のルールがあり、その多くには検証に使えるACTルールがありません。それらはsurea11y自身のテストで確かめています。</li>
				<li><strong>かかる時間は環境によって変わります。</strong>ページとマシンによって異なります。測定したページは意図的に大きいので、小さなページでは短縮が少ないことがあります。</li>
				<li><strong>適合性については何も示しません。</strong><a href="/conformance/automation-limits/">自動化では見つけられないもの</a>を参照してください。</li>
			</ul>

			<h2 id="check-it-yourself">自分で確かめる</h2>
			<p>
				どちらの検証もcoreのリポジトリにあります。W3Cの例を取得するため、最初の実行には時間がかかります。
			</p>
			<CodeBlock
				lines={[
					"git clone https://github.com/SureA11y/core.git",
					"cd core",
					"npm ci",
					"node scripts/act-report.js",
					"",
					"npx playwright install chromium",
					"node scripts/act-report.js --runner=chromium",
				]}
			/>
			<p>
				すべての例の結果は、<a href={`${report}/act-report.jsonld`}>jsdom</a>と<a href={`${report}/act-report-browser.jsonld`}>Chromium</a>のそれぞれについて、<a href="/results-reports/earl-report/">EARL</a>レポートとしても公開しています。npmの最新バージョンから毎週作り直します。
			</p>
			<p>
				正しいものをsurea11yがfailにするページを見つけたら、<a href="https://github.com/SureA11y/core/issues">GitHubで報告</a>してください。
			</p>
		</>
	);
}
