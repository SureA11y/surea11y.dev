import React from "react";
import { CodeBlock } from "./design-system/core/CodeBlock.jsx";

const core = "https://github.com/SureA11y/core/blob/main";

export function CiIntegrationContent() {
	return (
		<>
			<p>
				<a href="https://github.com/SureA11y/cli#readme">CLI</a>
				（
				<code>npx @surea11y/cli scan ...</code>
				）を<span lang="en">GitHub Actions</span>、<span lang="en">Bitbucket Pipelines</span>、<span lang="en">GitLab CI</span>、<span lang="en">Azure DevOps</span>で実行する、そのまま貼り付けられるテンプレートです。このページが扱うのは、パイプラインのステップとしてのCLIです。
			</p>
			<p>
				自分のNodeスクリプトからライブラリーを呼び出す場合、結果でビルドをゲートする方法はGitHub上の
				<a href={`${core}/docs/INTEGRATION.md#ci-gating-a-build-on-the-result`}>
					<code>INTEGRATION.md</code>
				</a>
				を参照してください。
			</p>
			<p>
				CLIは静的なHTMLをスキャンし、ページのJavaScriptは実行しません。ビルド済みのページやサーバーでレンダリングされたページに適しています。クライアントサイドでレンダリングされるアプリや、レイアウトを必要とするルールには、代わりにいずれかの
				<a href="/getting-started/">ブラウザーのバインディング</a>
				でブラウザー内でスキャンしてください。
			</p>
			<p>
				どのテンプレートも、追加のスクリプトなしで、CLI自体の終了コードをパイプラインのゲートに使います。
			</p>
			<dl>
				<dt><code>0</code></dt>
				<dd>
					失敗なし。
					<code>fail</code>
					の判定結果はありません。
				</dd>
				<dt><code>1</code></dt>
				<dd>
					<code>fail</code>
					の判定結果が1件以上。
					<code>--baseline</code>
					を付けた場合は、
					<em>新しい</em>
					<code>fail</code>
					が1件以上。
				</dd>
				<dt><code>2</code></dt>
				<dd>使い方の誤りまたはスキャンのエラー。</dd>
			</dl>
			<p>
				パイプラインが成功したということは、どのチェックも（または新しいチェックが1つも）不合格にならなかったということです。適合性を主張するものではなく、
				<code>cantTell</code>
				の検出結果でパイプラインが失敗することもありません。
			</p>

			<h2><span lang="en">GitHub Actions</span></h2>
			<h3>基本：終了コードでゲートする</h3>
			<CodeBlock
				lang="yaml"
				lines={[
					"name: Accessibility scan",
					"on: [pull_request]",
					"",
					"jobs:",
					"  a11y-scan:",
					"    runs-on: ubuntu-latest",
					"    steps:",
					"      - uses: actions/checkout@v4",
					"      - uses: actions/setup-node@v4",
					"        with:",
					"          node-version: 22",
					"      - run: npm ci && npm run build   # produce whatever static HTML you're scanning",
					"      - run: npx @surea11y/cli scan ./dist/index.html",
				]}
			/>
			<p>
				<code>fail</code>
				の判定結果が1つでも見つかった時点でジョブが失敗します。すでに違反を抱えている既存サイトでも、このステップを無効にする必要はありません。以下のベースラインを使う例を使ってください。
			</p>

			<h3>ベースラインを使う（既存サイトで、新しい違反だけをゲートの対象にする）</h3>
			<CodeBlock
				lines={[
					"# Once, locally: record every current fail occurrence, commit the file.",
					{ text: "surea11y scan ./dist/index.html --write-baseline a11y-baseline.json", command: true },
					{ text: "git add a11y-baseline.json", command: true },
				]}
			/>
			<CodeBlock
				lang="yaml"
				lines={[
					"      - run: npm ci && npm run build",
					"      - run: npx @surea11y/cli scan ./dist/index.html --baseline a11y-baseline.json",
				]}
			/>
			<p>
				ベースラインは既知の違反でビルドが失敗しないようにするもので、それらを許容できるものにするわけではありません。違反を修正し、時間をかけてファイルを小さくしていってください。何が「既知」で何が「新規」とみなされるか、違反の修正に合わせてファイルを再生成する方法については、
				<a href="/conformance/baseline/">ベースライン／許可リスト</a>
				を参照してください。
			</p>

			<h3>SARIFを<span lang="en">GitHub Code Scanning</span>にアップロードする</h3>
			<p>
				<code>upload-sarif</code>
				には
				<code>security-events: write</code>
				の権限が必要で、
				<strong>それ自体はジョブを失敗させません</strong>
				。新しい違反でビルドも失敗させたい場合は、別のゲート用ステップか、
				<code>continue-on-error</code>
				と独自のチェックを組み合わせてください。
			</p>
			<p>
				不合格寄りの検出結果は、既定では
				<code>warning</code>
				のアラートです。
				<code>@surea11y/core/sarif</code>
				の
				<code>{"renderSarifReport(result, { leanFailAs: 'error' })"}</code>
				でレポートを出力すると
				<code>error</code>
				になるため、エラーで止めるゲートは不合格の可能性が高いものでも止まります。SARIFレポートの
				<a href="/results-reports/sarif-report/#options">オプション</a>
				を参照してください。
			</p>
			<p>
				<code>{"buildBaselineEntries(result, { leanFail: true })"}</code>
				で書いたベースラインは、ページにすでにあるものを受け入れます。
				<a href="/conformance/baseline/#findings-that-lean-fail">不適合の可能性が高い検出結果</a>
				を参照してください。
			</p>
			<CodeBlock
				lang="yaml"
				lines={[
					"name: Accessibility scan",
					"on: [pull_request]",
					"",
					"permissions:",
					"  contents: read",
					"  security-events: write",
					"",
					"jobs:",
					"  a11y-scan:",
					"    runs-on: ubuntu-latest",
					"    steps:",
					"      - uses: actions/checkout@v4",
					"      - uses: actions/setup-node@v4",
					"        with:",
					"          node-version: 22",
					"      - run: npm ci && npm run build",
					"      - name: Scan (report, don't fail the job here)",
					"        run: npx @surea11y/cli scan ./dist/index.html --baseline a11y-baseline.json --sarif results.sarif",
					"        continue-on-error: true",
					"        id: scan",
					"      - name: Upload SARIF to Code Scanning",
					"        uses: github/codeql-action/upload-sarif@v3",
					"        with:",
					"          sarif_file: results.sarif",
					"      - name: Fail the job on new violations",
					"        if: steps.scan.outcome == 'failure'",
					"        run: exit 1",
				]}
			/>
			<p>
				既知の制限事項があります。チェックアウトした
				<strong>ローカルファイル</strong>
				をスキャンした場合は<span lang="en">Code Scanning</span>のUIにインラインの注釈が付きますが、
				<strong>公開中のURL</strong>
				をスキャンした場合は付きません。SARIFと<span lang="en">Code Scanning</span>が検出結果を関連付けられるのは、リポジトリ内の実在するファイルだけです。
				<a href="/results-reports/sarif-report/">SARIFレポート</a>
				を参照してください。
			</p>

			<h3 id="manual-checks-artifact">スキャンが人に任せるものを公開する</h3>
			<p>
				ゲートが判定するのは、ルールが判定できるものです。残りを実行のたびに人へ渡すには、2つのファイルを書き出し、両方を成果物としてアップロードします。
			</p>
			<ul>
				<li>HTMLレポート</li>
				<li>どのルールも完全には判定しないチェックのワークシート（<code>--manual-checks</code>。<code>@surea11y/cli</code> 1.5.0かつcore 1.15.0以降が必要）</li>
			</ul>
			<p>
				どちらも終了コードを変えません。
				<a href="/conformance/procedures/">テスト手順</a>
				を参照してください。
			</p>
			<CodeBlock
				lang="yaml"
				lines={[
					"      - run: npx @surea11y/cli scan ./dist/index.html --html reports/report.html --manual-checks reports/manual-checks.html",
					"      - uses: actions/upload-artifact@v4",
					"        if: always()",
					"        with:",
					"          name: accessibility",
					"          path: reports/",
				]}
			/>

			<h2><span lang="en">Bitbucket Pipelines</span></h2>
			<p>
				<span lang="en">Bitbucket Pipelines</span>には、<span lang="en">GitHub Code Scanning</span>のようなSARIFを読む組み込みダッシュボードがありません。そのため、実用的な連携ポイントは
				<code>--sarif</code>
				ではなくCLIの終了コードです。必要に応じて、
				<code>--html</code>
				をダウンロード可能なパイプラインの成果物として追加します。
			</p>
			<CodeBlock
				lang="yaml"
				lines={[
					"pipelines:",
					"  pull-requests:",
					"    '**':",
					"      - step:",
					"          name: Accessibility scan",
					"          image: node:22",
					"          script:",
					"            - npm ci",
					"            - npm run build",
					"            - npx @surea11y/cli scan ./dist/index.html --baseline a11y-baseline.json --html a11y-report.html",
					"          artifacts:",
					"            - a11y-report.html",
				]}
			/>
			<p>
				このステップは、ほかの
				<code>script</code>
				のエントリーと同じように、CLIの終了コードでパイプラインを失敗させます。
				<code>a11y-report.html</code>
				はダウンロード可能なビルド成果物として添付されるので、レビュー担当者はローカルでスキャンを再実行せずにレポートを開けます。
				<a href="/results-reports/html-report/">HTMLレポート</a>
				を参照してください。
			</p>

			<h2 id="junit-test-reports">JUnitのテストレポート</h2>
			<p>
				GitLab、<span lang="en">Azure DevOps</span>、Jenkins、CircleCIは、<span lang="en">JUnit XML</span>をそれぞれのテストビューに表示します。WCAGの達成基準がスイートに、ルールがテストになります。
				<a href="/results-reports/junit-report/">JUnitレポート</a>
				を参照してください。
			</p>
			<p>
				CLIは
				<code>--junit &lt;path&gt;</code>
				（1.1.0以降の
				<code>@surea11y/cli</code>
				）で、ほかの出力と同じスキャンからそれを書き出します。レポートが終了コードを変えることはないため、このステップは引き続きビルドをゲートします。
			</p>
			<h3><span lang="en">GitLab CI</span></h3>
			<CodeBlock
				lang="yaml"
				lines={[
					"a11y:",
					"  image: node:22",
					"  script:",
					"    - npm ci",
					"    - npm run build",
					"    - npx @surea11y/cli scan ./dist/index.html --junit a11y.junit.xml",
					"  artifacts:",
					"    when: always",
					"    reports:",
					"      junit: a11y.junit.xml",
				]}
			/>
			<p>
				<code>when: always</code>
				を指定すると、スキャンの終了コードでジョブが失敗した場合にもレポートをアップロードします。マージリクエストのウィジェットを読む価値があるのは、まさにそのときです。
			</p>
			<h3><span lang="en">Azure DevOps</span></h3>
			<CodeBlock
				lang="yaml"
				lines={[
					"steps:",
					"  - script: |",
					"      npm ci",
					"      npm run build",
					"      npx @surea11y/cli scan ./dist/index.html --junit a11y.junit.xml",
					"    displayName: Accessibility scan",
					"  - task: PublishTestResults@2",
					"    condition: succeededOrFailed()",
					"    inputs:",
					"      testResultsFormat: JUnit",
					"      testResultsFiles: a11y.junit.xml",
				]}
			/>
			<p>
				<code>cantTell</code>
				のルールは、失敗ではなくスキップされたテストとして表示されます。
				<code>--baseline</code>
				を付けた場合は、ベースラインにある不合格もスキップされたテストになります。
			</p>
			<p>
				<code>cantTell</code>
				のルールを失敗として表示するCLIのフラグはありません。
				<code>--json</code>
				でスキャン結果を保存し、
				<code>@surea11y/core/junit</code>
				でレポートを生成してください。それにはプロジェクト自身の
				<code>devDependencies</code>
				に
				<code>@surea11y/core</code>
				が必要です。どちらのオプションでも、変わるのはレポートであり、CLIの終了コードではありません。
			</p>
			<dl>
				<dt><code>{"renderJunitReport(result, { cantTellAs: 'failure' })"}</code></dt>
				<dd>
					すべての
					<code>cantTell</code>
					のルールが失敗になります。
				</dd>
				<dt><code>{"{ leanFailAs: 'failure' }"}</code></dt>
				<dd>
					より狭い選択肢です。不合格寄りの
					<code>cantTell</code>
					の検出結果だけが不合格になり、それぞれに理由と確認の手順が付きます。
					<a href="/results-reports/output-schema/#leans">傾き</a>
					を参照してください。
				</dd>
			</dl>
			<p>
				両方のオプションについては
				<a href="/results-reports/junit-report/">JUnitレポート</a>
				を参照してください。
			</p>

			<h2>無料枠やプライベートリポジトリの実行時間制限</h2>
			<p>
				無料枠の実行時間を制限しているパイプラインサービスもあります。たとえば<span lang="en">Bitbucket Pipelines</span>の無料枠は、プライベートワークスペースで月50分のビルド時間です。その場合、静的なHTMLやサーバーでレンダリングされたHTMLを対象にしたCLIの
				<code>jsdom</code>
				ベースのスキャンは、実際のブラウザーを操作するよりはるかに低コストです。
			</p>
			<p>
				その代わり、クライアントサイドでレンダリングされるコンテンツと実際のCSSレイアウトは対象外になります。GitHub上のCLIのドキュメントの
				<a href="https://github.com/SureA11y/cli/blob/main/docs/CLI.md#what-it-can-and-cant-scan">
					<span lang="en">What it can and can't scan</span>
				</a>
				を参照してください。
			</p>
			<p>
				テストの一環としてSureA11yを日常的に実行していますか？
				<a href="/tested/">SureA11y Tested</a>
				で、その取り組みを見えるようにできます。
			</p>
		</>
	);
}
