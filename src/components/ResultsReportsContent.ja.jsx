import React from "react";
import { DataTable } from "./design-system/data/DataTable.jsx";

const formatRows = [
	{ format: <code>JSON</code>, use: "連携、保存、独自の処理", audience: "開発者、プラットフォーム" },
	{ format: "HTML", use: "特定の1回のスキャンを人がレビューする", audience: "QA、監査" },
	{ format: "SARIF", use: "コード解析ツールとの連携", audience: "開発チーム、セキュリティチーム" },
	{ format: "JUnit", use: "CIダッシュボードのテストビュー", audience: "開発チーム、QAチーム" },
	{ format: "EARL", use: "相互運用性、ACTの実装報告", audience: "標準化、研究、適合性" },
];

export function ResultsReportsContent() {
	return (
		<>
			<p>どのスキャンも、1つのシンプルなJSONオブジェクトとして返されます。4つのレポート形式はすべてこの同じオブジェクトから生成され、それぞれ別の読み手に合わせてあります。実際に読む人に合うものを選んでください。</p>
			<DataTable
				label="出力形式"
				rowKey="format"
				columns={[
					{ key: "format", label: "形式" },
					{ key: "use", label: "主な用途", wrap: true },
					{ key: "audience", label: "対象" },
				]}
				rows={formatRows}
			/>

			<h2>出力スキーマ</h2>
			<p>どのランナーも返す契約で、ほかのすべての形式の元になります。生の結果の上に何かを作るなら、一度読んでおく価値があります。含まれるのは次のものです。</p>
			<ul>
				<li>ルールごとに1つのエントリー。<code>pass</code>や<code>notApplicable</code>もすべて含み、違反だけのリストにはなりません。</li>
				<li>要素までの詳細と、ルールが判断できなかったものすべてについての理由コード。</li>
				<li>coreのルールの未判定の検出結果ごとに、人がどう答えるか。手がかりがどちらを指しているか（<em>傾き</em>）を示すこともあります。</li>
				<li>WCAGの達成基準ごとの結果。</li>
				<li>時間の予算でスキャンが打ち切られたときに実行しなかったルール。検出結果なしと読まれることはありません。</li>
			</ul>
			<p>
				構造の全体は
				<a href="/results-reports/output-schema/">出力スキーマ</a>
				を参照してください。
			</p>

			<h2>HTMLレポート</h2>
			<p>生の出力を読みたくない確認者に渡すためのレポートです。サーバーもビルドも不要で、どのブラウザーでも開ける1つのファイルです。</p>
			<ul>
				<li>わかりやすい言葉での概要と、それに続く不合格。</li>
				<li>不適合の可能性が高いもの、適合の可能性が高いもの、人にしか判断できないものに分けた問いと、それぞれの確認手順。</li>
				<li>レベル別にまとめたWCAGの達成基準ごとの結果と、人による確認が残っているもの。</li>
				<li>その下に、検索できる完全な表。</li>
			</ul>
			<p>
				<a href="/results-reports/html-report/">HTMLレポート</a>
				を参照してください。
			</p>

			<h2>SARIFレポート</h2>
			<p>
				変換ツールを書かずに、スキャンをGitHub Code ScanningやSARIFを読むダッシュボードに送れます。各検出結果には内容に基づく安定したフィンガープリントがあるので、ダッシュボードはコミットをまたいで追跡でき、
				<a href="/conformance/baseline/">ベースライン</a>
				でも引き続き絞り込めます。結果のないログは、実行されたチェックの中で失敗したものも確認が必要なものもないという意味で、適合の主張ではありません。
				<a href="/results-reports/sarif-report/">SARIFレポート</a>
				を参照してください。
			</p>

			<h2>JUnitレポート</h2>
			<p>
				アクセシビリティの結果を、CIにすでにあるテストビューに、ユニットテストと並べて表示できます（GitLab、Azure DevOps、Jenkins、CircleCI）。WCAGの達成基準ごとにスイート、ルールごとにテストになるので、ページ内で繰り返される不具合も1つの失敗したテストになります。
			</p>
			<p>
				<code>cantTell</code>
				はスキップされたテストになります。ただし、
				<code>fail</code>
				に傾くものを失敗にすることもできます。スイートが緑なのは、実行されたルールが何も見つけなかったという意味で、達成基準を満たしたという意味ではありません。
				<a href="/results-reports/junit-report/">JUnitレポート</a>
				を参照してください。
			</p>

			<h2>EARLレポート</h2>
			<p>
				JSON-LDによるW3CのEARLレポートで、
				<strong>失敗だけでなく、すべてのルールの判定結果を示します</strong>
				。ACT Rulesコミュニティグループが実装報告に受け入れている形式なので、エンジンが各ルールをどう実装しているかを誰でも確かめられます。認証でも、WCAG適合の証明でもありません。
				<a href="/results-reports/earl-report/">EARLレポート</a>
				を参照してください。
			</p>
		</>
	);
}
