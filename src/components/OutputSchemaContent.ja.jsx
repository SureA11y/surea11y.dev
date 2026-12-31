import React from "react";
import { CodeBlock } from "./design-system/core/CodeBlock.jsx";
import { DataTable } from "./design-system/data/DataTable.jsx";

const core = "https://github.com/SureA11y/core/blob/main";

const uncertaintyRows = [
	{ id: "not-computable", code: <code>not-computable</code>, meaning: "ルールが必要とする証拠を、この環境では読み取れませんでした。", shape: "クロスオリジンのスタイルシート、値に解決されない背景色、解決できないsrc。" },
	{ id: "runtime-dependent", code: <code>runtime-dependent</code>, meaning: "実行時にスクリプトが決めるため、マークアップからは判断できません。", shape: "ウィジェットが開いたときに生成する要素を指すaria-controls。" },
	{ id: "spec-only", code: <code>spec-only</code>, meaning: "仕様違反ではあるものの、公開される名前、役割、値はその影響を受けないため、どの達成基準も不合格とは確定できません。", shape: "省略時のデフォルト値が仕様で定められているARIA属性。" },
	{ id: "equivalence-unknown", code: <code>equivalence-unknown</code>, meaning: "2つのものが同じ目的を果たしているかどうかが、マークアップからも内容からも判断できません。", shape: "アクセシブルな名前は同じなのに、異なるリソースを埋め込んでいる2つのフレーム。" },
	{ id: "judgement-required", code: <code>judgement-required</code>, meaning: "問いそのものが、本質的に人間の判断を必要とします。", shape: "サイズの小さいターゲットが必須かどうか。type: \"manual\"のルールはすべてこれに当たります。" },
	{ id: "out-of-scope", code: <code>out-of-scope</code>, meaning: "検出結果自体は本物ですが、このスキャンが対象とする規格の範囲外です。", shape: "対象のWCAGバージョンで削除された達成基準だけに対応するルール。" },
];

const rollupReasonRows = [
	{ id: "anyFail", code: <code>composite.rollup.fail.anyFail</code>, outcome: <code>fail</code>, when: <>構成ルールのいずれかが<code>fail</code>です。</> },
	{ id: "anyCantTell", code: <code>composite.rollup.cantTell.anyCantTell</code>, outcome: <code>cantTell</code>, when: <><code>fail</code>のものはなく、<code>cantTell</code>のものがあります。</> },
	{ id: "notSelectedChild", code: <code>composite.rollup.cantTell.notSelectedChild</code>, outcome: <code>cantTell</code>, when: <><code>fail</code>や<code>cantTell</code>のものはなく、スキャンが選ばなかったために実行されなかったものがあります。一部だけチェックされた状態です。</> },
	{ id: "missingChild", code: <code>composite.rollup.cantTell.missingChild</code>, outcome: <code>cantTell</code>, when: <><code>fail</code>や<code>cantTell</code>のものはなく、別の理由で実行されなかったものがあります。</> },
	{ id: "allInapplicable", code: <code>composite.rollup.notApplicable.allInapplicable</code>, outcome: <code>notApplicable</code>, when: <>すべての構成ルールが<code>notApplicable</code>で、ルールが達成基準の当てはまるすべてのケースを見つけます。</> },
	{ id: "partialCoverage", code: <code>composite.rollup.cantTell.partialCoverage</code>, outcome: <code>cantTell</code>, when: <>すべての構成ルールが<code>notApplicable</code>ですが、達成基準（または<code>partial</code>と示された規格の要件）は、ルールが探さないコンテンツにも当てはまりうるため、該当するものがないとは示されていません。</> },
	{ id: "emptyComposite", code: <code>composite.rollup.cantTell.emptyComposite</code>, outcome: <code>cantTell</code>, when: "集約にルールがありません。" },
	{ id: "partialCheck", code: <code>composite.rollup.cantTell.partialCheck</code>, outcome: <code>cantTell</code>, when: <><code>fail</code>も<code>cantTell</code>もなく、すべてが<code>notApplicable</code>でもありませんが、ルールは達成基準（または<code>partial</code>と示された規格の要件）の求めることの一部しかチェックしません。残りは人が確認します。</> },
	{ id: "otherwise", code: <code>composite.rollup.pass.otherwise</code>, outcome: <code>pass</code>, when: "上記以外の場合。" },
];

const severityRows = [
	{ id: "critical", severity: <code>critical</code>, impact: "人がコンテンツを知覚することもタスクを完了することもまったくできず、手の届く回避策もありません。例：キーボードで操作できないコントロール、支援技術から隠されたコンテンツ、アクセシブルな名前のないリンクやボタン。" },
	{ id: "serious", severity: <code>serious</code>, impact: "かなりの手間や外部の助けなしには、人がコンテンツや機能を意図どおりに使えません。例：ラベルのないフォームフィールド、コントラストのしきい値を明らかに下回るテキスト、テキスト間隔を広げると失われる単語全体。" },
	{ id: "moderate", severity: <code>moderate</code>, impact: "コンテンツや機能は使えますが、手間がかかるか、文脈からたいてい取り戻せる部分的な損失があります。例：1つの単語の末尾の切れ、しきい値を下回るもののWCAGがほかで定めるより低いしきい値は満たすコントラスト、飛ばされた見出しレベル。" },
	{ id: "minor", severity: <code>minor</code>, impact: "アクセスへの実際の影響がほとんどない、不便さや良い慣行からの逸脱です。例：非推奨だがまだサポートされているロール、重複した代替テキスト。" },
];

const outcomeRows = [
	{ id: "fail", outcome: <code>fail</code>, meaning: "ルールが、チェックする要件を満たしていないと報告しています。検出結果を解釈するには、その対応、確度、検出箇所を読んでください。", manual: "デフォルトのポリシーでは、いいえ（cantTellに強制変換）" },
	{ id: "pass", outcome: <code>pass</code>, meaning: "ルールの適用対象が存在し、どれにもフラグが立ちませんでした。", manual: "はい" },
	{ id: "cantTell", outcome: <code>cantTell</code>, meaning: "人間の判断が必要です。本当にあいまいな場合か、手動ルールによる参考情報の検出結果のどちらかです。", manual: "はい" },
	{ id: "notApplicable", outcome: <code>notApplicable</code>, meaning: "このページ／範囲には、ルールが適用される要素がありませんでした。", manual: "はい" },
];

export function OutputSchemaContent() {
	return (
		<>
			<p>
				これは<code>runDomRulesInPage(...)</code> / <code>runa11yCoreInPage(...)</code>が返すオブジェクトの正確な形です。どちらを呼ぶべきかは<a href={`${core}/docs/INTEGRATION.md`}><code>INTEGRATION.md</code></a>を参照してください。このページの例はすべて現在のエンジンの実際の出力（<code>schemaVersion: "1.0.0"</code>）で、手書きしたものではありません。
			</p>
			<p>
				<code>runa11yCoreAcrossFrames</code>は、これを包む別の再帰的な形を返します。後述の<a href="#cross-frame-result">フレームをまたぐ結果</a>を参照してください。
			</p>

			<h2 id="top-level-result">トップレベルの結果</h2>
			<CodeBlock
				lines={[
					"{",
					"  engine: {",
					"    tag: string,",
					"    version: string,       // the @surea11y/core release that produced the result",
					"    schemaVersion: string,",
					"    locale: { requested: string, resolved: string, reason: string },",
					'    wcagVersion: "2.0" | "2.1" | "2.2",',
					'    wcagLevel?: "A" | "AA" | "AAA",',
'    profile?: string,      // "wcag20-a" … "wcag22-aaa" (wcag<version>-<level>), the deprecated "en301549-v4.1.1", "en301549-v3.2.1" and "section508", or a pack\'s own',
					"    profiles?: string[],   // a scan of several profiles only: the profiles that ran",
					"    profilesNotRun?: { profile: string, reason: string }[],  // a scan of several profiles only",
					'    mappings?: string[],   // e.g. ["en301549"] or ["en301549:V3.2.1"]',
					"    profileExcludes?: { rules: string[], criteria: string[], requirements?: string[] },",
					"    law?: { id: string, name: string, jurisdiction: string, lang: string },",
					"    optInRules?: string[],",
					'    outputDetail?: "findings",',
					"    packs?: string[],      // name@version",
					'    incomplete?: { reason: "timeBudget", timeBudgetMs: number, rulesNotRun: number, profilesNotRun?: number, styleSheetsNotRead?: string[] },',
					"    occurrenceCap?: { maxOccurrencesPerRule: number, occurrencesOmitted: number, rulesCapped: number },",
					"    environment: {",
					"      layout: boolean,",
					"      viewport?: { width: number, height: number },  // CSS px",
					"      devicePixelRatio?: number,",
					'      colorScheme?: "light" | "dark",',
					'      forcedColors?: "active" | "none",',
					"      forcedColorsCss?: true,          // under forced colors, when the page's own CSS reacts to them",
					'      fonts?: "loaded" | "loading",',
					'      images?: "loaded" | "loading",',
					"      animationsSettled?: number,",
					"      contentVisibilitySkipped?: number, // elements whose content-visibility: auto content was skipped",
					'      internalsHook?: "early" | "late",  // only where the page runs the internals hook',
					'      listenerHook?: "early" | "late",   // only where the page runs the listener hook',
					'      liveRegionHook?: "early" | "late"  // only where the page runs the live-region hook',
					"    }",
					"  },",
					"  url: string | null,",
					"  title: string | null,",
					"  timestamp: string | null,",
					"  perfStats: object | null,",
					"  contextSelector: string | string[] | null,",
					"  contextMatch: { elementCount: number, unmatchedSelectors: string[] } | null,",
					"  checksResults: CheckResult[],",
					"  rulesResults: CompositeResult[],",
					"  standards?: Array<{ key: string, standard: string, titleLang?: string, note?: string }>,",
					"  overriddenBuiltinIds: string[],",
					"  skippedCustomRules: Array<{ id: string | null, reason: string, excluded?: true }>,",
					"  skippedPacks?: Array<{ name: string | null, reason: string }>,",
					'  notRun?: Array<{ ruleId: string, reason: "timeBudget", profile?: string }>,',
					"  profiles?: { [profile: string]: { wcagVersion, wcagLevel?, standards, rulesResults } }  // a scan of several profiles only",
					"}",
				]}
			/>

			<h3 id="engine-fields">エンジンのフィールド</h3>
			<dl>
				<dt><code>engine.tag</code></dt>
				<dd>
					エンジン自身の識別タグで、現在は<code>"a11ycore"</code>です。すべてのルールは、組み込みもカスタムも、<code>meta.tags</code>にこのタグを持ちます。ルールの<code>ruleId</code>自体にはプレフィックスが付きません。
				</dd>

				<dt><code>engine.version</code></dt>
				<dd>
					結果を生成した<code>@surea11y/core</code>のリリースで、<code>"1.11.1"</code>のような値です。バグ報告ではこの値を示し、2つのリリースの結果を見分けるのにも使ってください。
				</dd>
				<dd>
					結果は形が変わらないままリリース間で変わることがあるため、これは<code>schemaVersion</code>とは別のものです。<a href="/results-reports/sarif-report/">SARIF</a>と<a href="/results-reports/earl-report/">EARL</a>のレポーターは、ツールのバージョンが指定されていなければこの値を使います。
				</dd>

				<dt><code>engine.schemaVersion</code></dt>
				<dd>
					結果スキーマのバージョン（<code>"1.0.0"</code>）です。このドキュメントで示す形に互換性のない変更が入れば変わるので、出力をプログラムで解析する場合はこの値に固定してください。安定・不安定なフィールドの一覧と、バージョンを上げる方針については<a href={`${core}/docs/API_STABILITY.md`}><code>API_STABILITY.md</code></a>を参照してください。
				</dd>

				<dt><code>engine.locale</code></dt>
				<dd>
					スキャンで実際に使われた辞書です。<code>requested</code>はトリム後の<code>engineOptions.locale</code>です（何も渡さなかった場合や文字列以外を渡した場合は<code>"en"</code>）。<code>resolved</code>は実際に辞書が使われたロケールです。<code>reason</code>はその組み合わせになった理由です。
				</dd>
				<dd>
					ロケールのフォールバックはエラーにならず文字列単位で行われるため、<strong>ビルドに含まれていない言語を指定すると、エラーではなく英語のテキストになります</strong>。このフィールドを見れば、文字列を読まなくてもそれが分かります。1回のスキャンでは全体を通して1つの辞書を使うので、結果ごとに1回だけ報告されます。
				</dd>

				<dt><code>engine.locale.reason</code></dt>
				<dd>
					その辞書になった理由です。この値の集合は今後も増えうるものとして扱ってください。後のリリースで追加されることがあります。
				</dd>
				<dd>
					<code>"ok"</code>：指定した辞書が使われ、すべてのキーがそろっています。
				</dd>
				<dd>
					<code>"primary-subtag"</code>：コードにサブタグが付いていて、それ専用の辞書がないため、ベース言語が使われました。<code>"de-DE"</code>は<code>"de"</code>に解決されます。
				</dd>
				<dd>
					<code>"dictionary-not-loaded"</code>：プロジェクトとしてはその言語を提供していますが、このビルドには含まれておらず、辞書も渡されませんでした（ロケールの別ファイルなしでスタンドアロンのブラウザー用バンドルを使った場合）。
				</dd>
				<dd>
					<code>"unknown-locale"</code>：プロジェクトにその言語の翻訳がそもそもありません。
				</dd>
				<dd>
					<code>"partial-dictionary"</code>：辞書は使われましたが、英語にあるキーの一部が欠けているため、それらの文字列は英語にフォールバックしました。
				</dd>

				<dt><code>engine.wcagVersion</code></dt>
				<dd>
					このスキャンがどのバージョンのWCAGに照らしてチェックしたかです。<code>engineOptions.wcagVersion</code>の値、実行に適用されたパックのプロファイルの<code>wcagVersion</code>、導入バージョンタグから推定された値、そうでなければデフォルトの<code>"2.2"</code>です。1回のスキャンでは全体を通して対象は1つなので、結果ごとに1回だけ報告されます。
				</dd>
				<dd>
					SC 4.1.1（構文解析）については、<strong>それだけに対応するルールが<code>fail</code>にならない</strong>理由を示します。2.2ではこの達成基準が削除され、2.0と2.1の2023年の正誤表では常に満たされているものとして扱われるためです。<a href="#check-result">チェック結果</a>の<code>wcagVersionScope</code>を参照してください。
				</dd>

				<dt><code>engine.wcagLevel</code></dt>
				<dd>
					報告される達成基準を絞り込んだWCAGのレベルで、<code>"A"</code>、<code>"AA"</code>、<code>"AAA"</code>のいずれかです。指定されていて有効なら<code>engineOptions.wcagLevel</code>です。そうでなければ選択が示すレベルで、<code>runOnly.wcag.level</code>、またはプロファイルのタグも含め、選択のバージョンとレベルのタグが示す最も高いレベルです。
				</dd>
				<dd>
					それより上のWCAGの集約は<code>rulesResults</code>に含まれませんが、そのルールは実行されており、<code>checksResults</code>に含まれます。選択がIDで指定した集約は、<code>engineOptions.wcagLevel</code>にかかわらず報告されます。レポーターは、示す達成基準をこれで絞り込みます。
				</dd>
				<dd>
					全体のスキャンやルールだけを指定したスキャンのようにレベルがない場合は含まれず、その場合はすべてのレベルが報告されます。<a href="/configuration/engine-options/#giving-the-level-of-a-scan-that-names-checks-wcaglevel">チェックを指定するスキャンのレベルを示す</a>を参照してください。
				</dd>

				<dt><code>engine.profile</code></dt>
				<dd>
					この実行のルールを選んだプロファイル（<code>engineOptions.profile</code>）の名前を小文字で示します。複数のプロファイルでのスキャンでは、実行された最初のものです。
				</dd>
				<dd>
					プロファイルを要求しなかった場合は含まれません。要求しても適用されなかった場合も含まれません。不明な名前の場合や、<code>runOnly</code>や<code>engineOptions</code>のincludeが代わりにルールを選んだ場合です。そのため、これがあることで、実行が本当にそのプロファイルを対象にしたことを確認できます。<a href="/configuration/engine-options/#conformance-profiles">適合性プロファイル</a>を参照してください。
				</dd>

				<dt><code>engine.profiles</code></dt>
				<dd>
					複数のプロファイルでのスキャン（<code>engineOptions.profile</code>をリストで指定）のみ。実行されたプロファイルを、求められた順に示します。そのとき<code>engine.profile</code>はその最初のものです。<a href="#several-profiles">複数のプロファイル</a>を参照してください。
				</dd>

				<dt><code>engine.profilesNotRun</code></dt>
				<dd>
					複数のプロファイルでのスキャンで、そのうちのどれかが実行されなかった場合のみ含まれます：<code>{"[{ profile, reason }]"}</code>。理由の種類は今後増えることがあります。
				</dd>
				<dd>
					<code>unknown-profile</code>：そのようなプロファイルがありません。
				</dd>
				<dd>
					<code>pack-skipped</code>：そのパックがスキップされました。<code>skippedPacks</code>を参照してください。
				</dd>
				<dd>
					<code>timeBudget</code>：開始する前にスキャンの時間の予算が尽きました。<a href="#incomplete-scan">完了しなかったスキャン</a>を参照してください。
				</dd>
				<dd>
					<code>overridden-by-selection</code>：<code>runOnly</code>の含める指定、または<code>engineOptions</code>のルールIDやタグが、1つのプロファイルの場合と同じく代わりにルールを選びます。これはすべてのプロファイルのスキャンで起こります。
				</dd>

				<dt><code>engine.profileExcludes</code></dt>
				<dd>
					適用されたプロファイルがルールを除外する場合にだけ含まれます：<code>{"{ rules, criteria, requirements }"}</code>。<code>rules</code>は指定されたルール、<code>criteria</code>は除外されるWCAGの達成基準です。<code>requirements</code>は、プロファイルが従う法律が求めない、その規格の要件です。ある場合にだけ含まれます（<a href="/configuration/packs/#laws">プロファイルが対象とする法律</a>を参照）。
				</dd>
				<dd>
					指定されたルール、すべての達成基準が除外されるルール、除外される達成基準のWCAGの集約、それらの要件の集約は実行されていません。プロファイルが残す達成基準もチェックするルールは実行され、その達成基準に数えられます。
				</dd>
				<dd>
					これはスキャンの範囲を狭めるもので、WCAGが求めることは変わりません。組み込みのプロファイルで何かを除外するものはありません。
				</dd>

				<dt><code>engine.law</code></dt>
				<dd>
					適用されたプロファイルが法律、つまりパックの規格の評価の根拠となる法律を示す場合にだけ含まれます：<code>{"{ id, name, jurisdiction, lang }"}</code>。<code>lang</code>は<code>name</code>の言語です。coreは法律を示すだけで、その法律が誰に適用されるかを決めることはありません。core 1.18.0から安定しています。
				</dd>
				<dd>
					複数のプロファイルでのスキャンでは、すべてのプロファイルが同じ法律に従う場合にだけ含まれます。各プロファイルの法律は<code>profiles[name].law</code>にあります。<a href="/configuration/packs/#laws">プロファイルが対象とする法律</a>を参照してください。
				</dd>

				<dt><code>engine.optInRules</code></dt>
				<dd>
					<code>engineOptions.optInRules</code>が、ほかの選択では実行されなかったオプトインルールを少なくとも1つ実行した場合にだけ含まれ、そのタグを列挙します。これがある場合、結果には対象の規格を超える要件のルールが含まれるため、不合格がWCAGの不合格とは限りません。<a href="/configuration/engine-options/#running-every-rule-optinrules">すべてのルールを実行する</a>を参照してください。
				</dd>

				<dt><code>engine.mappings</code></dt>
				<dd>
					実行が<code>meta.normativeMappings</code>でWCAG以外の規格を示す場合（<code>engineOptions.mappings</code>または規格のプロファイルによる）にだけ含まれます。正規の表記で列挙し、すべてのバージョンなら<code>"en301549"</code>、1つなら<code>"en301549:V3.2.1"</code>です。ない場合、どの結果もWCAGだけを示します。<a href="/configuration/engine-options/#other-standards-mappings">ほかの規格</a>を参照してください。
				</dd>

				<dt><code>engine.packs</code></dt>
				<dd>
					スキャンを<code>engineOptions.packs</code>付きで実行した場合にだけ含まれます。実行された各パックを<code>name@version</code>の形で、名前順に並べたものです。<a href="/configuration/packs/">パック</a>を参照してください。
				</dd>

				<dt><code>engine.outputDetail</code></dt>
				<dd>
					<code>engineOptions.output.detail</code>が<code>'findings'</code>の場合にだけ、<code>"findings"</code>として含まれます。このとき、検出箇所を1つも持たない<code>pass</code>または<code>notApplicable</code>のチェック結果はコンパクトになり、<code>{"{ ruleId, outcome, type }"}</code>と、ある場合はその<code>margin</code>または<code>error</code>だけになります。空のページの結果は、約263 KBから90 KBになります。
				</dd>
				<dd>
					タイトル、説明、<code>meta</code>はカタログのものでどのページでも同じなので、含まれません。<code>fail</code>と<code>cantTell</code>の結果、集約、<code>engine</code>は完全なままなので、判定は何も変わりません。
				</dd>
				<dd>
					レポーター（SARIF、JUnit、HTMLレポート、EARL、ベースラインの関数）は、コンパクトな結果をコアのカタログで補って完全な結果として読みます。カタログで補えない結果は完全なまま残ります。<code>packs</code>付きのスキャンのすべてのチェック結果、カスタムルールの結果、スキャンの<code>messages</code>がタイトルや説明を変えた結果です。
				</dd>

				<dt><code>engine.incomplete</code></dt>
				<dd>
					<code>engineOptions.timeBudgetMs</code>が先に尽きたために、スキャンが選択したルールをすべて実行しなかった場合、または取得するスタイルシートをすべて読まなかった場合にだけ含まれます：<code>{"{ reason, timeBudgetMs, rulesNotRun }"}</code>。<code>reason</code>は<code>"timeBudget"</code>、<code>timeBudgetMs</code>は指定された予算、<code>rulesNotRun</code>は<code>notRun</code>のエントリの数です。<a href="#incomplete-scan">完了しなかったスキャン</a>を参照してください。
				</dd>
				<dd>
					複数のプロファイルでのスキャンでは、<code>profilesNotRun</code>が開始されなかったプロファイルを数えます。ブラウザー用バンドルの<code>runa11yCoreInPageAsync</code>では、取得に使える予算の半分が尽きた時点でまだ取得していなかったスタイルシートを<code>styleSheetsNotRead</code>が列挙します。すべてのルールが実行された場合、<code>rulesNotRun</code>は<code>0</code>になります。
				</dd>
				<dd>
					このような結果が問題なしの結果になることはありません。<code>notRun</code>のルールは何もチェックしておらず、それらをまとめる集約は<code>cantTell</code>になります。
				</dd>

				<dt><code>engine.occurrenceCap</code></dt>
				<dd>
					<code>engineOptions.output.maxOccurrencesPerRule</code>が結果から検出箇所を省いた場合にだけ含まれます：<code>{"{ maxOccurrencesPerRule, occurrencesOmitted, rulesCapped }"}</code>。上限、省いた検出箇所の総数、そのルールの数です。該当する各チェック結果は、自身の数を<code>occurrencesOmitted</code>に示します。判定結果、集約、件数は何も変わりません。<a href="#occurrence-cap">検出箇所の上限がある結果</a>を参照してください。
				</dd>

				<dt><code>engine.environment</code></dt>
				<dd>
					ページがレンダリングされた条件です。スキャンの開始時、どのルールも実行される前に読み取ります。<a href="/rules/text-spacing-content-loss/"><code>text-spacing-content-loss</code></a>のようにレイアウトを計測するルールは、同じマークアップでも、ビューポートの幅が違ったり、Webフォントが読み込み中だったりすると別の判定結果になることがあります。実行を再現するにはこの情報が必要です。<a href="#rendering-conditions">レンダリングの条件</a>を参照してください。
				</dd>
			</dl>

			<h3 id="rendering-conditions">レンダリングの条件</h3>
			<p>
				<code>engine.environment</code>のフィールドです。ページが報告できないフィールドは省略されます。これらを読み取っても非決定性は加わりません。DOMと同じく、入力だからです。<a href="#cross-frame-result">フレームをまたぐ結果</a>では、各フレームがそれぞれ独自の値を持ちます。
			</p>
			<p>
				実行間で比較できる結果が必要なら、スキャンの前に<code>document.fonts.ready</code>とページの<code>load</code>イベントを待ってください。
			</p>
			<dl>
				<dt><code>layout</code></dt>
				<dd>
					ページにレイアウトがあったかどうかです。jsdomなどのDOMエミュレーターでは<code>false</code>になります。その場合、ビューポートなどのレンダリングのフィールドは、計測されたものを何も表さないため省略されます。並びうるのは、ページがフックを実行している場合の<code>internalsHook</code>、<code>listenerHook</code>、<code>liveRegionHook</code>だけです。
				</dd>

				<dt><code>viewport</code></dt>
				<dd>
					CSSピクセル単位の<code>innerWidth</code>と<code>innerHeight</code>です。
				</dd>

				<dt><code>devicePixelRatio</code></dt>
				<dd>ページのデバイスピクセル比です。ブラウザーのズームもここに表れます。</dd>

				<dt><code>colorScheme</code></dt>
				<dd>
					<code>prefers-color-scheme</code>が一致する値です。
				</dd>

				<dt><code>forcedColors</code></dt>
				<dd>
					<code>forced-colors: active</code>が一致するかどうかです。Windowsのハイコントラストや、Chromiumでエミュレートした強制カラーのもとでは<code>"active"</code>、それ以外は<code>"none"</code>です。どちらの場合もルールはページ自身の色を計測します。<a href={`${core}/docs/LAYOUT_MEASUREMENT.md#forced-colors`}><span lang="en">Forced colors</span></a>を参照してください。
				</dd>

				<dt><code>forcedColorsCss</code></dt>
				<dd>
					強制カラーのもとで、ページ自身のCSSがスキャンでは抑えられない形でそれに反応する場合に<code>true</code>です。なお一致する<code>forced-colors</code>メディアクエリや、なお強制パレットの色を取る<code>GrayText</code>などのシステムカラーです。その場合、コントラストの結果は強制カラーをオフにしたスキャンと異なることがあります。
				</dd>

				<dt><code>fonts</code></dt>
				<dd>
					ページのフォントフェイスのいずれかがまだ読み込み中なら<code>"loading"</code>、それ以外は<code>"loaded"</code>です。
				</dd>

				<dt><code>images</code></dt>
				<dd>
					いずれかの画像がまだ読み込み中なら<code>"loading"</code>、それ以外は<code>"loaded"</code>です。後から届いた画像は、レイアウトのルールが計測したものを動かすことがあります。<code>loading="lazy"</code>の画像は、読む人がスクロールするまで読み込まれないため除外されます。
				</dd>

				<dt><code>animationsSettled</code></dt>
				<dd>
					スキャンが静止させた実行中のアニメーションとトランジションの数です。有限のもの（フェードインなど）は終了時点の状態で、無限に繰り返すもの（マーキーやスピナーなど）は開始時点の状態で読み取ります。
				</dd>
				<dd>
					その後それぞれを元の位置に正確に戻すので、フェードインの途中でスキャンしたページも、その後にスキャンしたページと同じ結果になります。スキャンは1つの同期タスクなので、静止させた状態がブラウザーに描画されることはありません。
				</dd>

				<dt><code>contentVisibilitySkipped</code></dt>
				<dd>
					<code>content-visibility: auto</code>を持つ要素のうち、画面外にあるときのようにブラウザーが内容を省略していた要素の数です。スキャンはその内容をビューポートの近くにあるときと同じようにレイアウトし、その後ふたたびブラウザーが省略できる状態に戻します。該当する要素がない場合は含まれません。GitHubの<a href={`${core}/docs/LAYOUT_MEASUREMENT.md#skipped-content`}><code>LAYOUT_MEASUREMENT.md</code></a>を参照してください。
				</dd>

				<dt><code>internalsHook</code></dt>
				<dd>
					スキャンしたドキュメントでページがオプトインの内部フック（<code>internalsHookScript()</code>。<a href={`${core}/docs/INTEGRATION.md#reading-private-elementinternals-the-internals-hook`}><code>INTEGRATION.md</code></a>を参照）を実行している場合にだけ、レイアウトの有無にかかわらず含まれます。フックがなければこのフィールドはありません。
				</dd>
				<dd>
					<code>"early"</code>：ページのスクリプトより前にインストールされ、今もページの<code>attachInternals</code>です。スキャンはすべてのカスタム要素の<code>ElementInternals</code>を読み取っているので、それを持たない要素について問いは生じません。
				</dd>
				<dd>
					<code>"late"</code>：ページのスクリプトより後にインストールされたか、その後でページが<code>attachInternals</code>を置き換えました。フックより後に関連付けられた内部状態だけが読み取られています。
				</dd>

				<dt><code>listenerHook</code></dt>
				<dd>
					オプトインのリスナーフック（<code>listenerHookScript()</code>。<a href={`${core}/docs/INTEGRATION.md#seeing-listeners-added-from-script-the-listener-hook`}><code>INTEGRATION.md</code></a>を参照）について同じことを示します。
				</dd>
				<dd>
					<code>"early"</code>：ページのスクリプトより前にインストールされ、今もページの<code>addEventListener</code>です。キーボードのルールはページがスクリプトから追加したすべてのリスナーを見ているので、リスナーがなければ本当にないことが証明されます。
				</dd>
				<dd>
					<code>"late"</code>：ページのスクリプトより後にインストールされたか、その後でページが<code>addEventListener</code>を置き換えました。
				</dd>

				<dt><code>liveRegionHook</code></dt>
				<dd>
					ページがオプトインのライブリージョンフック（<code>liveRegionHookScript()</code>。<a href={`${core}/docs/INTEGRATION.md#seeing-what-live-regions-are-given-the-live-region-hook`}><code>INTEGRATION.md</code></a>を参照）を実行している場合にだけ含まれます。
				</dd>
				<dd>
					<code>"early"</code>：ドキュメントの読み込みが終わる前にインストールされたので、それ以降のページのライブリージョンへの変更をすべて見ています。それ以外は<code>"late"</code>です。
				</dd>
			</dl>

			<h3 id="result-fields">結果のフィールド</h3>
			<dl>
				<dt><code>url</code></dt>
				<dd>
					渡した<code>pageUrl</code>引数です。<code>null</code>を渡したか省略した場合、または文字列以外を渡した場合（このときは<code>console.warn</code>も記録されます）は<code>document.location.href</code>です。どちらも得られない場合は<code>null</code>になります。
				</dd>

				<dt><code>title</code></dt>
				<dd>
					スキャン時点の<code>document.title</code>、または<code>null</code>です。
				</dd>

				<dt><code>timestamp</code></dt>
				<dd>
					<strong>自動では生成されません。</strong><code>engineOptions.timestamp</code>にISO 8601の日時（<code>new Date().toISOString()</code>）を渡した場合にだけ設定されます。それ以外のテキストは警告とともに捨てられます。エンジンは決定論的であるために、組み込みの時計を持たない設計です。結果にスキャンのタイムスタンプを入れたい場合は、自分で渡してください。
				</dd>

				<dt><code>perfStats</code></dt>
				<dd>
					<code>engineOptions.perfStats: true</code>でない限り<code>null</code>です。内部の所要時間やカウンターです。その形はこのドキュメントの対象外なので、デバッグ専用として扱ってください。
				</dd>

				<dt><code>contextSelector</code></dt>
				<dd>
					渡した<code>contextSelector</code>引数をトリムしたものです。文字列、文字列の配列（複数領域のスキャン。<a href="/configuration/engine-options/">エンジンオプション</a>を参照）、または未指定・空の場合は<code>null</code>になります。
				</dd>

				<dt><code>contextMatch</code></dt>
				<dd>
					<code>contextSelector</code>がどう解決されたかを示します。指定がなかった場合は<code>null</code>です。<code>elementCount</code>は一致した異なる要素の数で、これがスキャンの起点になります。<code>unmatchedSelectors</code>は、どの要素にも一致しなかったセレクターを、渡したとおりの形で列挙します。カンマ区切りの文字列は、1回の<code>querySelectorAll</code>呼び出しであるのと同じく、ここでも1つのセレクターです。
				</dd>
				<dd>
					<strong><code>elementCount</code>が0なら、何もスキャンされていません</strong>。ページにその範囲がなく、<code>checksResults</code>と<code>rulesResults</code>のエントリはすべて<code>notApplicable</code>で、結果はページについて何も述べていません。検出結果のないスキャンとしてではなく、範囲が見つからなかったものとして報告してください。
				</dd>
				<dd>
					ブラウザーが解析できないセレクターは結果まで届かず、スキャンが<code>code: 'INVALID_CONTEXT_SELECTOR'</code>付きのエラーを投げます（<a href="/configuration/engine-options/">エンジンオプション</a>を参照）。
				</dd>

				<dt><code>checksResults</code></dt>
				<dd>
					実行された<strong>アトミックルール</strong>ごとに1件のエントリです。<code>runOnly</code>で除外されなかったすべてのルールです（<a href="/configuration/engine-options/">エンジンオプション</a>を参照）。<strong>読み込まれたルールはすべてエントリを生成し、判定結果が<code>notApplicable</code>のものも含まれます</strong>。「違反だけ」のリストではありません。
				</dd>

				<dt><code>rulesResults</code></dt>
				<dd>
					実行された<strong>複合ルール（集約ルール）</strong>ごとに1件のエントリです。<a href="#composite-result">複合ルールの結果</a>と<a href="/conformance/wcag-mapping/">WCAG適合性との対応</a>を参照してください。通常はWCAGの達成基準ごとに1件です。独自の集約を持つ規格のプロファイルで実行した場合は、それらも含まれます（<code>meta.standard</code>が設定されます）。
				</dd>
				<dd>
					選択が選んだ集約を含みます。選択が単独で（IDなどで）指定したルールがチェックする達成基準の集約も含み、それは<a href="#partly-checked">一部だけチェックされた</a>ものでありえます。<a href="/configuration/engine-options/#which-criteria-a-scan-reports">スキャンが報告する達成基準</a>を参照してください。どちらもなければ空の配列です。
				</dd>

				<dt><code>standards</code></dt>
				<dd>
					結果が<code>meta.normativeMappings</code>のエントリーや集約の<code>meta.standard</code>でWCAG以外の規格を示す場合にだけ含まれます。示している登録済みの規格（パックのものを含む）ごとに1つの<code>{"{ key, standard, titleLang?, note? }"}</code>を、登録簿の順に並べたものです。
				</dd>
				<dd>
					<code>key</code>は規格のキー（<code>"en301549"</code>）です。<code>standard</code>はそのエントリーが持つ名前（<code>"EN 301 549"</code>）です。<code>titleLang</code>は、規格独自の集約のタイトルがスキャンの言語以外で書かれている場合のその言語です。<code>note</code>はHTMLレポートで規格独自の集約の上に表示される、スキャンの言語のテキストです。
				</dd>
				<dd>
					レポーターは登録簿の代わりにこれを読むため、保存した結果は、その環境がその規格を知っているかどうかにかかわらず、どこでレンダリングしても同じになります。カスタムルールだけが示す規格は列挙されません。
				</dd>

				<dt><code>skippedPacks</code></dt>
				<dd>
					<code>engineOptions.packs</code>のパックが実行されなかった場合にだけ含まれます。それぞれ<code>{"{ name, reason }"}</code>の形で、パックに名前がなければ<code>name</code>は<code>null</code>です。それぞれ<code>console.warn</code>でも記録されます。
				</dd>
				<dd>
					ページ内（<code>runa11yCoreInPage</code>）では、<code>name</code>は指定された<code>name@version</code>で、理由はページがそのパックを実行しなかった訳を示します。指定されたセットとまったく同じものを登録した<code>packScript</code>の呼び出しがない、またはスクリプトが別のバージョンのコアで用意された、のどちらかです。
				</dd>

				<dt><code>notRun</code></dt>
				<dd>
					スキャンの時間の予算（<code>engineOptions.timeBudgetMs</code>）が、選択したルールがすべて開始する前に尽きた場合にだけ含まれます。開始しなかったルールをそれぞれ<code>{'{ ruleId, reason: "timeBudget" }'}</code>として挙げ、複数のプロファイルでのスキャンでは<code>profile</code>も付きます。そのようなルールには<code>checksResults</code>のエントリがありません。このとき<code>engine.incomplete</code>が設定されます。
				</dd>
				<dd>
					予算のために開始されなかったプロファイル（<code>engine.profilesNotRun</code>、理由<code>timeBudget</code>）では、選択するルールがすべてその<code>profile</code>とともに列挙されます。そのうち別のプロファイルが実行したルールは、そのプロファイルの<code>checksResults</code>のエントリを保ちます。
				</dd>

				<dt><code>overriddenBuiltinIds</code></dt>
				<dd>
					<code>engineOptions.customRules</code>のエントリが組み込みルールと同じ<code>id</code>を持っていたため、このスキャンで組み込みの実装がカスタムの実装に置き換えられたルールのIDです（<a href="/configuration/engine-options/">エンジンオプション</a>を参照）。常に配列で、衝突がなければ空です。
				</dd>
				<dd>
					同名のカスタムルールは、意図した上書きであるのと同じくらい偶然の衝突である可能性もあるため、スキャン時に<code>console.warn</code>でも記録されます。
				</dd>

				<dt><code>skippedCustomRules</code></dt>
				<dd>
					実行されなかった<code>engineOptions.customRules</code>のエントリで、それぞれ<code>{"{ id, reason }"}</code>の形です。エントリにIDがなければ<code>id</code>は<code>null</code>です。常に配列で、すべてのカスタムルールが実行されれば空です。ここに挙がったルールはどの結果にも含まれないため、ルールを除外したスキャンと、そのルールが合格したスキャンを区別できます。
				</dd>
				<dd>
					不正なエントリ：IDがない、<code>runInPage</code>が関数でないかソースから再構築できない、<code>meta</code>が検証に通らない、別のカスタムルールがすでにそのIDを持っている、複合ルールのIDである、のいずれかです。
				</dd>
				<dd>
					選択されないルール：妥当なルールでも実行の選択に含まれないものです。たとえば、プロファイルやWCAGの目標のもとで、<code>best-practice</code>のタグを持つか、WCAGのタグを持たないルールです。その<code>reason</code>はルールを選択する方法を示します。
				</dd>
				<dd>
					除外されたルール：選択の除外（<code>excludeRuleIds</code>、<code>excludeTestIds</code>、<code>excludeTags</code>、<code>rules.exclude</code>など）が外したルールです。その<code>reason</code>は<code>excluded by the selection.</code>で、<code>excluded: true</code>も付きます。そのため、ツールは理由を読まなくても、呼び出し側の選択と抜けを区別できます。
				</dd>
				<dd>
					それぞれ<code>console.warn</code>でも記録されますが、呼び出し側が外すよう求めた除外ルールは記録されません。
				</dd>
			</dl>

			<h2 id="several-profiles">複数のプロファイル</h2>
			<p>
				<code>engineOptions.profile</code>を2つ以上のリスト（<code>['wcag22-aa', 'wai-aria-1.2']</code>。<a href="/configuration/engine-options/#several-profiles">複数のプロファイルを同時に</a>を参照）にすると、各プロファイルはそれだけをスキャンしたときと同じようにページを判定します。結果は、すべてのルールを持つ1つのプロファイルのスキャンのように読めます。core 1.15.0以降。
			</p>
			<p>
				1つの名前、または要素が1つのリストでは、これまでとまったく同じ結果になり、以下のフィールドは含まれません。
			</p>
			<dl>
				<dt><code>checksResults</code></dt>
				<dd>
					各ルールは1回だけ含まれます。<code>verdicts</code>は、そのルールを実行したプロファイルについて、それぞれのプロファイルでの判定結果をプロファイルをキーにして示します（<code>{"{ 'wcag22-aa': 'cantTell', 'wai-aria-1.2': 'fail' }"}</code>）。
				</dd>
				<dd>
					<code>outcome</code>はそのうち最も悪いもので、<code>fail</code>、<code>cantTell</code>、<code>pass</code>、<code>notApplicable</code>の順です。<code>outcome</code>を読むレポーターは、スキャンをその1つのプロファイルとして数えます。
				</dd>
				<dd>
					<code>checkOutcome</code>は、規格が理由コードによってその検出結果を判定する前の、ルール自身の判定結果です。WCAGが確認を求めるだけの検出結果を規格が不合格にしても、それはWCAGの不合格ではないので、そのWCAGの達成基準はこちらを読みます。
				</dd>

				<dt>各検出箇所</dt>
				<dd>
					1回だけ挙げられ、<code>verdicts</code>にそれぞれのプロファイルがその検出箇所をどう判定するかが入ります。それは検出箇所の層ですが、規格の集約がルールをその検出結果の理由コードで判定する場合は、その集約による判定になります（WCAGでは<code>cantTell</code>でも、規格が確信を持つものはそこでは<code>fail</code>です）。規格がそれを数えない場合は<code>notApplicable</code>になります。
				</dd>
				<dd>
					あるプロファイルでは不合格で、別のプロファイルでは問いになる検出結果は、その両方を示します。<code>occurrenceOutcome</code>は、チェックの判定結果と異なる場合、そのうち最も悪いものです。
				</dd>

				<dt><code>rulesResults</code></dt>
				<dd>
					すべてのプロファイルの集約を、それぞれ1回ずつ、それを与えるプロファイルを示す<code>profiles</code>とともに含みます。2つのプロファイルが異なる判定結果で与える集約（たとえばWCAGの2つのバージョン）は、そのうち最も悪いものになります。
				</dd>

				<dt><code>profiles</code></dt>
				<dd>
					実行されたプロファイルごとの<code>{"{ wcagVersion, wcagLevel, standards, rulesResults }"}</code>です。<code>wcagLevel</code>はWCAGのレベルを対象にするプロファイルだけにあります。<code>rulesResults</code>は、その各集約の判定結果をIDごとに示したもので、そのプロファイルだけをスキャンした場合に報告されたはずのものです。法律を示すプロファイルには、<code>engine.law</code>と同じ<code>law</code>もあります。
				</dd>

				<dt>ルールの検出結果を1つも数えないプロファイル</dt>
				<dd>
					ルールを選択するが、その規格が検出結果をどの要件にも送らないプロファイルです。そのプロファイルだけでのスキャンと同じ判定結果、つまりルール自身の判定結果をチェックに与えます。<code>pass</code>ではありません。
				</dd>

				<dt>スキャンの<code>policy</code></dt>
				<dd>
					<code>policy</code>（または<code>policyContract</code>）はすべての判定に適用されます。<code>fail</code>を許可しないポリシーでは、規格が不合格にするチェックは<code>cantTell</code>になり、<code>policyOutcome: 'fail'</code>が付きます。プロファイルが1つでも複数でも同じです。
				</dd>

				<dt>時間の予算</dt>
				<dd>
					<code>engineOptions.timeBudgetMs</code>はプロファイルごとではなくスキャン全体のものです。最初より後の各プロファイルは残りを受け取ります。残りがない状態で始まるはずのプロファイルは<code>engine.profilesNotRun</code>に<code>timeBudget</code>として記録され、<code>allowProfilesNotRun</code>があってもSARIFとJUnitでエラーになります。
				</dd>
				<dd>
					プロファイルのスキャンが開始しなかったルールは、それぞれ<code>profile</code>とともに<code>notRun</code>に入ります。開始されなかったプロファイルは、そのすべてのルールがそこに入ります。
				</dd>

				<dt><code>severity</code></dt>
				<dd>
					プロファイルの列挙順にかかわらず、そのルールを不合格にするか問いにするプロファイルが与える重大度のうち最も高いものです。
				</dd>
			</dl>
			<DataTable
				label="複数のプロファイルの結果を読むもの"
				rowKey="id"
				columns={[
					{ key: "reader", label: "読むもの", width: "22%" },
					{ key: "does", label: "複数のプロファイルで行うこと", wrap: true },
				]}
				rows={[
					{
						id: "gates",
						reader: "SARIF、JUnit",
						does: (
							<>
								<code>outcome</code>でゲートします。どれかのプロファイルが不合格ならビルドは失敗します。求めたのに実行されなかったプロファイルは、<code>allowProfilesNotRun</code>を指定しない限りエラーです（<a href="/results-reports/sarif-report/#options">SARIF</a>、<a href="/results-reports/junit-report/#options">JUnit</a>）。
							</>
						),
					},
					{
						id: "earl",
						reader: "EARL",
						does: (
							<>
								各ルールを、そのWCAGの達成基準に対して<code>checkOutcome</code>でアサートするので、規格の不合格がWCAGの不合格としてアサートされることはありません（<a href="/results-reports/earl-report/#several-profiles">EARLレポート</a>）。
							</>
						),
					},
					{
						id: "html",
						reader: "HTMLレポート",
						does: (
							<>
								見出しですべてのプロファイルの名前を挙げ、検出結果のカードに、そのWCAGの達成基準と並べて各プロファイルの判定を示します（<code>wai-aria-1.2: Fail</code>。<a href="/results-reports/html-report/">HTMLレポート</a>）。
							</>
						),
					},
					{
						id: "baselines",
						reader: "ベースライン",
						does: (
							<>
								ほかの結果と同じく、ルール、理由コード、マークアップで検出結果を照合します。検出結果は、その判定がどうであれ1つのエントリーです（<a href="/conformance/baseline/#several-profiles">ベースライン</a>）。
							</>
						),
					},
					{
						id: "bindings",
						reader: "バインディング",
						does: (
							<>
								<code>engineOptions</code>をそのまま渡します。フレームがある場合、各フレームの結果は統合されたものです。実行されなかったプロファイルは、<code>profile-not-run</code>のスキャンの抜けになります。
							</>
						),
					},
				]}
			/>

			<h2 id="incomplete-scan">完了しなかったスキャン</h2>
			<p>
				<code>engineOptions.timeBudgetMs</code>（<a href="/configuration/engine-options/#a-time-budget-timebudgetms">時間の予算</a>を参照）を指定すると、スキャンはそのミリ秒数を使い切った時点でそれ以上ルールを開始しません。開始しなかったルールは<code>notRun</code>に入り、<code>engine.incomplete</code>がスキャンが途中で打ち切られたことを示します。
			</p>
			<p>
				<strong>このような結果が合格と読まれることはありません。</strong>それらのルールをまとめる集約は<code>cantTell</code>になり、どのレポーターもスキャンが打ち切られたことを示します。
			</p>
			<ul>
				<li>
					<a href="/results-reports/html-report/">HTMLレポート</a>は、スキャンが完了していないことを示します。
				</li>
				<li>
					<a href="/results-reports/sarif-report/">SARIF</a>は、実行されなかったルールごとにエラーの通知を出します（<code>executionSuccessful: false</code>）。
				</li>
				<li>
					<a href="/results-reports/junit-report/">JUnit</a>は、ルールごとにエラーを出します。
				</li>
				<li>
					<a href="/results-reports/earl-report/">EARL</a>は<code>earl:untested</code>を出します。
				</li>
				<li>
					<code>matchBaseline</code>は<code>incomplete</code>を加えます（<a href="/conformance/baseline/#incomplete-scan">ベースライン／許可リスト</a>を参照）。
				</li>
			</ul>

			<h2 id="occurrence-cap">検出箇所の上限がある結果</h2>
			<p>
				<code>engineOptions.output.maxOccurrencesPerRule</code>（<a href="/configuration/engine-options/#a-cap-on-occurrences-outputmaxoccurrencesperrule">検出箇所の上限</a>を参照）を指定すると、各チェック結果は最大でその数の検出箇所を保持します。不合格のものが先で、次に不合格に傾く未確定のもの、その後に残りが、ルールの順で並びます。
			</p>
			<p>
				各チェック結果は、省いたものを<code>occurrencesOmitted</code>、<code>occurrencesOmittedByOutcome</code>、<code>occurrencesOmittedLeaningFail</code>に数えます（<a href="#check-result">チェック結果</a>を参照）。<code>engine.occurrenceCap</code>がスキャン全体の合計を示します。
			</p>
			<p>
				<code>outcome</code>、<code>severity</code>、集約とその件数、ゲート（不合格への傾きによるゲートを含む）は、省いたものも含め、ルールが見つけたすべての検出箇所に基づきます。レポーターは「+N件」と表示します。ベースラインと照合すると、上限で省かれた不合格は新しいものとして数えられます（<a href="/conformance/baseline/#incomplete-scan">ベースライン／許可リスト</a>を参照）。
			</p>

			<h2 id="cross-frame-result">フレームをまたぐ結果（<code>runa11yCoreAcrossFrames</code>）</h2>
			<p>
				<code>runa11yCoreAcrossFrames</code>（<a href={`${core}/docs/INTEGRATION.md#cross-frame-scanning-including-cross-origin`}><code>INTEGRATION.md</code></a>を参照）は、通常のトップレベルの結果ではなく、別の再帰的な形を返します。
			</p>
			<CodeBlock
				lines={[
					"{",
					"  topFrame: <the normal top-level result shape above>,",
					"  frames: Array<",
					"    | { url: string | null, selector: string | null, title: string | null,",
					"        topFrame: <top-level result>, frames: [...same shape, recursively] }",
					"    | { url: string | null, selector: string | null, title: string | null, error: string }",
					"  >",
					"}",
				]}
			/>
			<ul>
				<li>
					<code>topFrame</code>は、関数が呼び出されたフレームについての、<a href="#top-level-result">トップレベルの結果</a>とまったく同じ形です。
				</li>
				<li>
					<code>frames</code>には、スキャン範囲内の直接の子である<code>&lt;iframe&gt;</code>/<code>&lt;frame&gt;</code>ごとに1件のエントリが入ります。開いたシャドウルートを含み、範囲自体がフレームであればそれも含みます。ページが表示していないフレームと、<code>excludeSelectors</code>が除外するフレームは、そのドキュメント全体とともに除かれます。
				</li>
				<li>
					各エントリはそのフレーム要素を示します。<code>selector</code>は親のドキュメントにおける<code>&lt;iframe&gt;</code>/<code>&lt;frame&gt;</code>のCSSセレクターです。<code>title</code>はその要素の<code>title</code>属性または<code>null</code>で、同じドキュメントを読み込むフレームを見分けられます。<code>url</code>はフレームが表示しているドキュメントで、まだ遷移していないフレームではその<code>src</code>です。
				</li>
				<li>
					到達できる子（<code>a11yCoreEnableFrameResponder()</code>を呼び出したもの）は、完全な<code>{"{ url, topFrame, frames }"}</code>を返します。<em>それ自身の</em>入れ子の<code>frames</code>も再帰的に含みます。さらに深い孫フレームには、直接の親を経由してしか到達できないためです。
				</li>
				<li>
					到達できない子は代わりに<code>{"{ url, error }"}</code>を返し、スキャンの残りは中断されません。ほとんどのサードパーティの埋め込みがこれに当たります。協力するレスポンダーがないか、タイムアウトした場合です。
				</li>
				<li>
					これは<strong>フラットなリストではなくツリー</strong>で、<code>@surea11y/playwright</code>バインディングの<code>.frames(true)</code>とは意図的に異なります。そちらはPlaywrightの<code>page.frames()</code>が入れ子の深さに関係なくすべてのフレームを返すので、フラットに<em>できます</em>。<code>postMessage</code>による中継にはそのような全体の視点がないため、入れ子を構造で表しています。
				</li>
				<li>
					<strong>レポーターはツリーをそのまま受け取ります。</strong><code>renderHtmlReport</code>、<code>renderSarifReport</code>、<code>renderJunitReport</code>、<code>buildBaselineEntries</code>、<code>matchBaseline</code>、<code>renderEarlReport</code>は、ツリーのすべてのフレームを報告します。応答した各フレームはそれ自身の検出結果を、それ自身のドキュメントに位置付けて示します。応答しなかった各フレームは未スキャンとして示すため、カバレッジの抜けが合格と読まれることはありません。
				</li>
				<li>
					フレームは<strong>パス</strong>で示されます。ページからそのフレームに至るフレーム要素の<code>selector</code>を、外側から順に並べたものです（<code>#checkout → iframe:nth-of-type(2)</code>）。
				</li>
				<li>
					レポーターは、スキャン結果でもフレームをまたぐ結果でもないもの（配列、失敗したスキャンの<code>null</code>や<code>undefined</code>）を渡されると、何も見つからなかったスキャンとして描画するのではなく<code>TypeError</code>を投げます。
				</li>
				<li>
					<strong>バインディングのフレームのスキャンも受け取ります。</strong>ブラウザー用バインディングの<code>.frames(true)</code>は、各フレームが入れ子のエントリではなく単純な結果（または<code>{"{ url, error }"}</code>）である<code>{"{ topFrame, frames }"}</code>を返します。レポーター、<code>getMargins</code>、<code>flattenCrossFrameResult</code>は、そうしたフレームをスキャン済みとして読み、<code>selector</code>を持たないため<code>['iframe']</code>というパスで示します。
				</li>
				<li>
					<code>@surea11y/core</code>の<code>flattenCrossFrameResult(result)</code>は、レポーターが読むとおりにフレームを列挙します：<code>{"[{ frame: { path, title, url }, result }]"}</code>。応答しなかったフレームでは<code>result</code>の代わりに<code>error</code>が入ります。ページが先頭で、各フレームはその中のフレームより前に並びます。ページの<code>path</code>は<code>[]</code>です。単純なスキャン結果は1件のエントリになります。
				</li>
			</ul>

			<h2 id="check-result">チェック結果（<code>checksResults[i]</code>）</h2>
			<CodeBlock
				lines={[
					"{",
					"  ruleId: string,",
					'  outcome: "pass" | "fail" | "cantTell" | "notApplicable",',
					'  outcomeNormalized: "pass" | "fail" | "cantTell" | "inapplicable",',
					'  severity: "minor" | "moderate" | "serious" | "critical",',
					'  ruleSeverity?: "minor" | "moderate" | "serious" | "critical", // the rule\'s own, when a profile gave it another',
					"  verdicts?: { [profile: string]: string },  // a scan of several profiles only: each profile's outcome",
					"  checkOutcome?: string,   // a scan of several profiles only: the rule's own outcome, which its WCAG criteria read",
					'  policyOutcome?: "pass" | "fail" | "cantTell" | "notApplicable", // what the rule found, when the policy made it cantTell',
					'  confidence: "high" | "medium" | "low",',
					'  type: "automatic" | "manual",',
					"  occurrences: Occurrence[],",
					"  title: string,",
					"  description: string,",
					"  i18n: { titleKey: string, descriptionKey: string, variantOfTitleKey?: string } | null,",
					"  meta: {",
					"    ruleId: string,",
					"    ruleInterfaceVersion: string,",
					"    ruleVersion: string,",
					"    normative: boolean,",
					"    atomic: boolean,",
					"    deprecated: boolean,",
					"    deprecation: object | null,",
					'    category: "perceivable" | "operable" | "understandable" | "robust" | null,',
					"    helpUrl: string,       // where to read how to fix it; \"\" when there is none",
					"    tags: string[],        // the rule's tags, its own and the engine's",
					"    normativeMappings: Array<{ standard: string, version: string, requirement: string, title: string,",
					"      conformanceLevel?: string, wcagSc?: string[], url?: string, understandingUrl?: string }>,",
					"    standard: string | null,",
					"    applicability: string,",
					"    expectation: string,",
					"    references: string[],",
					"    requirements: object | null,",
					"    mappings: object | null",
					"  },",
					"  engineOptions: object,   // the resolved engineOptions this rule actually ran under",
					"  schemaVersion: string,",
					"  rollupIds: string[],     // the rulesResults entries that group this rule in this run; [] if none",
					"  occurrencesOmitted?: number,  // output.maxOccurrencesPerRule only: how many occurrences were left out",
					"  occurrencesOmittedByOutcome?: { fail?: number, cantTell?: number, pass?: number, notApplicable?: number },",
					"  occurrencesOmittedLeaningFail?: number,  // of the cantTell ones left out, those that lean fail",
					"  variantOf?: string,      // a pack's variant only: the id of the rule it runs at other settings; i18n.variantOfTitleKey is that rule's titleKey",
					"  data?: object,           // page-level data a rule reports whatever its outcome; see below",
					"  margin?: {               // the closest a measurement came to its threshold while meeting it; see below",
					'    measure: string,       // "contrast-ratio" | "overflow-px" | "target-size-px" | ... (open set)',
					'    unit: "px" | "ratio",  // open set',
					'    limit: "min" | "max",',
					"    threshold: number,",
					"    value: number,",
					"    headroom: number,      // >= 0",
					"    measuredCount: number,",
					"    selector?: string,",
					"    shadowHostSelectors?: string[],  // as on an occurrence",
					"    structuralPath?: number[],",
					"    context?: object       // rule-specific; not a stable contract",
					"  },",
					"  wcagVersionScope?: {     // present only when the target WCAG version changed this outcome",
					'    target: "2.0" | "2.1" | "2.2",',
					"    removedSc: string[],",
					'    coercedFrom: "fail",',
					'    by?: "errata"         // 2.0 or 2.1: their errata count the criterion as always satisfied',
					"  },",
					"  ancestorWalkLimit?: {    // present only when a failed element is nested deeper than the engine walks up from it",
					"    limit: number,         // 10000: the ancestors read, the element included",
					"    occurrences: number,   // the fail-tier occurrences made cantTell-tier",
					'    coercedFrom?: "fail"   // no fail-tier occurrence was left, so the outcome went from fail to cantTell',
					"  },",
					"  excludedOccurrences?: {  // present only when the rule reported on elements left out with excludeSelectors",
					"    dropped: number,       // the occurrences dropped",
					'    coercedFrom?: "fail" | "cantTell" | "pass"  // the outcome changed; notApplicable when none was left',
					"  },",
					"  error?: string           // present when the rule did not complete, or the engine noted a change — see below",
					"}",
				]}
			/>
			<p>各フィールドの注意点：</p>
			<dl>
				<dt><code>outcome</code>と<code>outcomeNormalized</code></dt>
				<dd>
					<code>outcomeNormalized</code>では<code>notApplicable</code>が<code>"inapplicable"</code>になる点を除いて同一です。自分の用語とエンジン内部の用語のどちらにも合わせられるよう、両方を提供しています。
				</dd>

				<dt>手動ルール（<code>type: "manual"</code>）</dt>
				<dd>
					<strong>デフォルトの<code>a11y</code>ポリシーでは、<code>fail</code>ではなく<code>cantTell</code>を報告します。</strong>手動ルール自身のロジックが<code>fail</code>と判断した場合、エンジンはそれを<code>cantTell</code>に強制変換し、<code>error</code>に説明を追記します。
				</dd>
				<dd>
					これは一元的に適用される仕組みで、各ルールが気にかける必要はありません：<code>policy.coerceManualFailToCantTell</code>。<code>a11y</code>ポリシー契約ではデフォルトで有効です（<a href={`${core}/docs/POLICY.md`}><code>POLICY.md</code></a>を参照）。このポリシーのもとでは、<code>fail</code>は決定論的な<code>type: "automatic"</code>の検出結果だけのためにあります。
				</dd>

				<dt><code>meta.normativeMappings</code></dt>
				<dd>
					チェック結果をWCAGの達成基準に結び付けるものです。これらがどう集約されるかは<a href="/conformance/wcag-mapping/">WCAG適合性との対応</a>を参照してください。
				</dd>
				<dd>
					空のリストは、この結果ではそのルールに正式な対応がないことを意味します。それはルールが自動か手動かを示すものではありません。それには<code>type</code>を読んでください。たとえば<code>aria-allowed-role</code>は自動ルールで、WCAGとの対応がありません。
				</dd>
				<dd>
					<strong>このリストはWCAGだけのものではありません。</strong>スキャンが別の規格を要求した場合（<code>engineOptions.mappings</code>、または規格のプロファイル）、WCAGの各達成基準の後に、その規格で対応する要件が続きます。EN 301 549では、その達成基準を再掲する条項で、その達成基準を含むバージョンごとに1件です：<code>{'{ standard: "EN 301 549", version: "V3.2.1" | "V4.1.1", requirement: "9.1.1.1", title, wcagSc: ["1.1.1"] }'}</code>。
				</dd>
				<dd>
					ルールがWCAGのUnderstanding文書を引用することもあります（<code>type: "Understanding"</code>）。<code>requirement</code>を達成基準として読む前に、<code>standard</code>と、<code>type</code>がないことで絞り込んでください。複合ルールのWCAGのエントリーは常に先頭です。<a href="/conformance/wcag-mapping/#en-301-549">EN 301 549</a>を参照してください。
				</dd>

				<dt><code>rollupIds</code></dt>
				<dd>
					この実行でこのルールをまとめている<code>rulesResults</code>内の複合ルールです。選択がそのルールを単独で指定したために報告された複合ルールも含みます。空のリストは、そのルールの検出結果がどの集約にも現れないことを意味するため、<code>rulesResults</code>だけを読む利用者には見えません。たとえば<code>heading-order</code>はどのWCAGの集約にも属していません。
				</dd>

				<dt><code>wcagVersionScope</code></dt>
				<dd>
					スキャンの対象WCAGバージョンによって、このルールの<code>fail</code>が<code>cantTell</code>に変わった場合にだけ含まれます。SC 4.1.1（構文解析）に対応するルール（<code>duplicate-id</code>）がこれに当たります。2.2ではその達成基準が削除されたため、2.0と2.1では2023年の正誤表がHTMLとXMLについて常に満たされているものとして扱うためです（<code>by: "errata"</code>）。
				</dd>
				<dd>
					4.1.1の文言を残す規格のプロファイル（<code>en301549-v3.2.1</code>、または<code>keepsParsing</code>を持つパックのプロファイル）では変更されません。
				</dd>
				<dd>
					<code>removedSc</code>は該当する達成基準、<code>target</code>はスキャンのバージョン、<code>coercedFrom</code>はルール自身が報告した判定結果です。検出箇所はルール自身のもので、手を加えていません。捨てられたものは何もなく、変わったのは適合の判定だけです。
				</dd>
				<dd>
					それ以外の結果には含まれず、<code>error</code>で報告されることも<strong>ありません</strong>。何も問題は起きていないからです。<a href="/configuration/engine-options/#filtering-by-wcag-version">WCAGバージョンによる絞り込み</a>を参照してください。
				</dd>

				<dt><code>ancestorWalkLimit</code></dt>
				<dd>
					core 1.16.0以降。エンジンは、周囲の何かが要素を隠しているかどうかを判断するために、シャドウルートやスロットを通じて要素のすべての祖先を読みます。読むのは10,000個までで、どのブラウザーが描画するよりもはるかに深い階層です。
				</dd>
				<dd>
					それより深くネストした要素での不合格は確かではありません。エンジンが読まなかった要素がそれを隠しているかもしれないからです。そのため、その検出箇所は理由コードを保ったまま<code>cantTell</code>の層になり、<code>uncertainty.code: "not-computable"</code>と、要素が公開されているかどうかを問うエンジン独自の手順が付きます。
				</dd>
				<dd>
					ほかのすべての要素についてのルールの判定はそのままです。<code>fail</code>の層の検出箇所が1つでも残っていれば判定結果は<code>fail</code>のままで、残っていなければ<code>cantTell</code>になります（<code>coercedFrom: "fail"</code>）。<code>wcagVersionScope</code>と同じく、<code>error</code>では報告されません。ルールは完了しているからです。
				</dd>

				<dt><code>data</code></dt>
				<dd>
					判定結果にかかわらずページ全体について何かを報告するルールにだけ含まれます。コアのルールでこれを使うものはありません。検出箇所の<code>data.details</code>と同じく、安定した契約ではありません。
				</dd>

				<dt id="margin"><code>margin</code></dt>
				<dd>
					カタログでmarginを宣言しているルール（<code>getChecksCatalog()[i].margin</code>、<code>{"{ measure, unit, limit, band? }"}</code>）にだけ含まれます。しきい値を満たしつつ最もしきい値に近づいた要素を示します。そのため、4.5:1に対して4.52:1での合格や、テキストが切れるまであと0.4 pxでの合格を、余裕のある合格と区別できます。
				</dd>
				<dd>
					少なくとも1つの要素がルールのしきい値を満たし、宣言に<code>band</code>があればその範囲内に入った場合に報告されます。一部の要素が合格していれば、<code>fail</code>や<code>cantTell</code>の結果にも含まれます。21:1のテキストや48 pxのボタンは何にも近くないので、それを示すmarginはありません。
				</dd>
				<dd>
					<code>band.relative</code>はしきい値に対する割合です。<code>contrast-minimum</code>、<code>contrast-enhanced</code>、<code>link-in-text-block</code>は<code>0.1</code>で、必要な比の10%以内の比についてだけmarginを報告します。4.5:1に対して4.5〜4.95、3:1に対して3〜3.3です。
				</dd>
				<dd>
					<code>band.absolute</code>は<code>unit</code>での量です。<code>target-size-minimum</code>は<code>6</code>で、30 pxまでのターゲットだけを報告します。<code>text-spacing-content-loss</code>は<code>8</code>で、ボックスの端から6 px以内の行だけを報告します。
				</dd>
				<dd>
					marginは判定結果に添えられる情報で、検出結果ではありません。検出箇所を追加、削除、変更することはなく、ベースライン、SARIF、JUnit、EARLはこれを無視します。
				</dd>
				<dd>
					<code>limit</code>は、値がしきい値に達する必要がある場合（コントラスト、サイズ）は<code>min</code>、しきい値を下回る必要がある場合（はみ出し）は<code>max</code>です。<code>headroom</code>はしきい値の内側にどれだけ余裕があるかを<code>unit</code>で表したもので、<code>min</code>なら<code>value - threshold</code>、<code>max</code>なら<code>threshold - value</code>です。負になることはありません。
				</dd>
				<dd>
					<code>threshold</code>はその要素の判定に使われたしきい値で、要素ごとに異なることがあります（大きな文字なら3:1）。ピクセルは小数点以下1桁で示されます。CSSピクセルや、15pxのフォントの半分といったしきい値は小数になり、表示する側が人のために丸めるからです。比は丸めません。WCAGはコントラストを丸めないためです。
				</dd>
				<dd>
					同じ値の要素が複数あれば文書順で最初の要素が選ばれるので、同じページでは常に同じmarginになります。<code>measure</code>と<code>unit</code>はオープンな集合で、マイナーリリースで増えることがあります。<code>context</code>はルール固有で、<code>data.details</code>と同じく安定した契約ではありません。
				</dd>
				<dd>
					<code>getMargins(result)</code>は、結果に含まれるすべてのmarginを<code>ruleId</code>順に並べた<code>{"[{ ruleId, ...margin }]"}</code>として返します。フレームをまたぐ結果ではすべてのフレームのmarginを返し、子フレームのものには、そのフレームへのパスである<code>frame</code>が付きます。
				</dd>

				<dt><code>excludedOccurrences</code></dt>
				<dd>
					<code>excludeSelectors</code>（全体のもの、または<code>rules[ruleId]</code>のルール自身のもの）で除外された要素はどのルールも飛ばし、エンジンはそれをルールに守らせます。そうした要素について報告された検出箇所は、ルールがどう見つけたかにかかわらず捨てられます。要素を示すもの、その中のテキストノードを示すもの、セレクターだけを示すものも同じです。除外された領域にあるフレームの文書の要素も同じです。
				</dd>
				<dd>
					coreのルールがそれを報告することはありません。自分で文書をたどり、<code>helpers.isExcluded</code>を使い忘れたパックやカスタムのルールでは起こりえます。<code>dropped</code>がその数を示し、同じことが<code>error</code>にも記されるので、ルールの作成者が気づけます。
				</dd>
				<dd>
					検出箇所が1つも残らなかった結果は、それらの領域の外で何も見つけなかったことになり、<code>notApplicable</code>になります。ページの残りが合格したのか、ルールがそこで判断するものを持たなかったのか、エンジンには分からないからです。
				</dd>
				<dd>
					検出箇所が残った結果は、それらが示す判定結果になります。<code>fail</code>の層の検出箇所がすべて捨てられた<code>fail</code>は、<code>cantTell</code>の層のものが残れば<code>cantTell</code>に、<code>pass</code>の層のものだけが残れば<code>pass</code>になります。合格だけが残った<code>cantTell</code>は<code>pass</code>になります。
				</dd>
				<dd>
					判定結果が変わった場合は、<code>coercedFrom</code>がルールの判定を示します。何も捨てられなかった場合は含まれません。除外のないスキャンではすべてそうです。
				</dd>

				<dt><code>error</code></dt>
				<dd>
					ルールが完了しなかった場合、またはルールが返したものの一部をエンジンが変更したり無視したりした場合に含まれます。
				</dd>
				<dd>
					例外を投げた、または結果でないものを返したルールは、必ず<code>outcome: "cantTell"</code>、<code>occurrences: []</code>、例外メッセージを設定した<code>error</code>として現れます。そのため、検出箇所がなく<code>error</code>を持つ<code>cantTell</code>が、完了しなかったルールの見分け方です。エンジンは、壊れたルール1つでスキャン全体をクラッシュさせることはありません。
				</dd>
				<dd>
					それ以外の場合、<code>error</code>はエンジンの注記を保持し、ルール自身が返した<code>error</code>があればその後に<code>|</code>でつなげます。これらの結果はほかの検出箇所を保持します。ルールは完了しているからです。
				</dd>
				<dd>
					エンジンが注記するもの：
					<ul>
						<li>上記の手動ルールの強制変換</li>
						<li>集合の外にある<code>outcome</code>や<code>severity</code></li>
						<li>metaと異なる<code>type</code></li>
						<li>オブジェクトでない検出箇所（除外されます）</li>
						<li>
							ルールが返した<code>policyOutcome</code>や<code>ruleSeverity</code>（どちらもエンジンが設定するため採用されません）
						</li>
						<li>閉じた集合の外にある<code>uncertainty.code</code></li>
						<li>どの層でもない<code>occurrenceOutcome</code></li>
						<li>除外された要素についての検出箇所（捨てられます。<code>excludedOccurrences</code>を参照）</li>
					</ul>
				</dd>
				<dd>
					1.16.0より前のcoreの結果では、200段階の祖先をたどる処理が届かずに止まった<code>fail</code>もここに記録されていました。<code>ancestorWalkLimit</code>を参照してください。
				</dd>

				<dt><code>occurrencesOmitted</code>、<code>occurrencesOmittedByOutcome</code></dt>
				<dd>
					<code>engineOptions.output.maxOccurrencesPerRule</code>が、ルールの見つけた数より少ない検出箇所しか保持しなかった場合にだけ含まれます（<a href="#occurrence-cap">検出箇所の上限がある結果</a>を参照）。省かれた数と、そのうち各層に属する数です。層は<code>fail</code>、<code>cantTell</code>、<code>pass</code>、<code>notApplicable</code>で、それぞれある場合だけ含まれます。
				</dd>

				<dt><code>occurrencesOmittedLeaningFail</code></dt>
				<dd>
					ある場合にだけ含まれ、省かれた未確定の検出箇所のうち<code>lean</code>が不合格に傾くものを数えます。不合格への傾きによるゲート（<code>leanFailAs</code>、<code>matchBaseline</code>の<code>leanFail</code>）がこれを数えます。<code>leaningFailures</code>は保持されたものだけを列挙します。
				</dd>

				<dt><code>policyOutcome</code></dt>
				<dd>
					ポリシーの<code>allowedOutcomes</code>が、ルールの見つけた判定結果を許可しない場合に含まれます。その場合、結果は<code>cantTell</code>になり、ルール自身の判定結果がここに入り、<code>error</code>は付きません。そのため、レポーターがこれを完了しなかったルールとして読むことはありません。
				</dd>

				<dt><code>engineOptions</code></dt>
				<dd>
					渡したものそのままではなく、ロケールやコントラストのデフォルトを適用した後の<em>解決済みの</em>オプションオブジェクトです。あるルールが実際に何を受け取ったか、特に解決された<code>locale</code>と<code>contrast.mode</code>/<code>contrast.rootCanvasFallback</code>を確認するのに使ってください。
				</dd>
				<dd>
					呼び出し側が指定しなければ<code>contrast.rootCanvasFallback</code>は白です。<code>contrast.rootCanvasFallbackSet</code>がどちらかを示し、呼び出し側が指定した色なら<code>true</code>、デフォルトなら<code>false</code>です。
				</dd>
				<dd>
					スキャンが翻訳に使った辞書である<code>messages</code>（ブラウザー用バンドルのロケール用の別ファイル、または独自の文字列）は含まれません。これらは設定ではなくデータで、結果ごとにコピーを持たせるとスキャンが数十メガバイトになるからです。どの辞書が使われたかは<code>engine.locale</code>で分かります。
				</dd>
				<dd>
					さらに3つのオプションは、ルールが見たとおりの形で含まれます。結果を<code>JSON.stringify</code>や<code>structuredClone</code>（<code>postMessage</code>）で運べる単純なデータに保つためです。
					<ul>
						<li><code>probes</code>：ルールが読む上限付きのコピー</li>
						<li>
							<code>customRules</code>：関数を除いた<code>{"[{ id }]"}</code>。IDを持つカスタムルールごとに1件
						</li>
						<li>
							<code>styleSheetTexts</code>：テキストを除いた<code>{"[{ href }]"}</code>。渡したシートごとに1件。ページのCSSを結果ごとに持たせると、ルールの数だけ増えるため
						</li>
					</ul>
				</dd>
			</dl>

			<h2 id="occurrence">検出箇所（<code>occurrences[i]</code>）</h2>
			<p>
				<code>fail</code>には必ず1つ以上の検出箇所があります。要素を示さないカスタムルールの<code>fail</code>には、ドキュメント要素に1つ付きます（<code>selector: "html"</code>、理由コード<code>FAIL_WITHOUT_OCCURRENCE</code>）。
			</p>
			<p>
				それ以外では、検出箇所は通常<code>outcome</code>が<code>fail</code>または<code>cantTell</code>のときにだけ含まれます。このエンジンは合格した要素を列挙せず、フラグを立てた要素だけを報告するため、<code>pass</code>の結果は<code>occurrences: []</code>になります。
			</p>
			<p>
				例外はコントラストのルールで、その<code>pass</code>には、スキャンについて述べる検出箇所（対象となり計算できたテキストの量）が<code>selector</code>を空にして1つ付きます。そのため、テキストがまったくない合格と、テキストの多いページでの合格を区別できます。
			</p>
			<p>
				coreの<code>notApplicable</code>は検出箇所を挙げません。背景を計算できるテキストが1つもなかったためにコントラストのルールが<code>notApplicable</code>になる場合は、見たテキストの量を結果自体の<code>data.details</code>（<code>eligibleTextCount</code>、<code>computableTextCount</code>）で示します。<code>contrast-computable</code>は計測できなかったテキストをそれぞれ<code>cantTell</code>として報告します。
			</p>
			<p>
				「チェックしたが、フラグを立てるものはなかった」と「チェックできなかった」の違いを、このエンジンは隠さずに報告します。判定対象が何もなかったパックのルールやカスタムルールは、その理由を示す検出箇所を1つ付けることがあります。このような検出箇所は要素ではなくスキャンについて述べるものなので、<code>selector</code>は空です。
			</p>
			<p>
				<strong><code>outcome</code>を先に確認せずに、<code>occurrences.length</code>を違反の件数として読まないでください。</strong>
			</p>
			<CodeBlock
				lines={[
					"{",
					"  selector: string,",
					"  html: string,",
					"  structuralPath: number[] | null,",
					"  shadowHostSelectors?: string[],",
					"  summary: string,",
					"  hint: string,",
					"  i18n: { summaryKey: string, hintKey: string, params: object } | null,",
					'  occurrenceOutcome?: "fail" | "cantTell" | "pass",   // present when the rule graded its findings into tiers; "pass" marks one that passes',
					"  verdicts?: { [profile: string]: string },  // a scan of several profiles only",
					"  uncertainty?: {          // present only on a cantTell-tier occurrence",
					'    code: "not-computable" | "runtime-dependent" | "spec-only"',
					'        | "equivalence-unknown" | "judgement-required" | "out-of-scope",',
					"    needed?: string,       // what would settle the question",
					"    evidence?: object      // what the rule did establish, rule-specific",
					"  },",
					"  lean?: {                 // present only on a cantTell-tier occurrence, and only with evidence",
					'    toward: "pass" | "fail",',
					"    why: string,           // localized: what in the page points that way",
					"    signals: { signal: string, value: string | number | boolean | null }[],",
					"    caution?: string,      // localized: what could make it wrong",
					"    measured?: { agreed: number, cases: number, corpus?: string, coreVersion?: string },",
					"    i18n?: { whyKey?: string, cautionKey?: string, params?: object }",
					"  },",
					"  howToCheck?: {           // present only on a cantTell-tier occurrence, when the rule says",
					"    steps: string[],       // localized: what a person does, in order",
					"    passWhen: string,      // localized: what they see if it passes",
					"    failWhen: string       // localized: what they see if it fails",
					"  },",
					'  severity?: "minor" | "moderate" | "serious" | "critical",  // a fail- or cantTell-tier finding of a rule that grades them',
					'  ruleSeverity?: "minor" | "moderate" | "serious" | "critical",  // its rule\'s, when the applied profile gave another',
					"  severityBasis?: {        // with severity: which of the rule's severities the finding meets",
					"    key: string,",
					"    why: string,           // localized: why it has that severity",
					"    i18n?: { whyKey: string }",
					"  },",
					"  data?: {               // absent on manual-review's page-level finding",
					"    visibilityFilter?: { eligible?: boolean, targetSet: string, accEligible: boolean | null, reasons: string[] },",
					"    details?: object   // rule-specific, non-normative — see below",
					"  }",
					"}",
				]}
			/>
			<dl>
				<dt><code>selector</code></dt>
				<dd>
					フラグが立った要素を指し戻せるように組み立てた、ベストエフォートのCSSセレクターです（<code>RULE_AUTHORING.md</code>の<code>helpers.buildSelector</code>を参照）。ID、テストID、<code>name</code>、<code>aria-label</code>を起点にするのは、非表示、除外、範囲外の要素も含めて、ドキュメント内のほかのどの要素もそれを持っていない場合だけです。<code>querySelector</code>はそれをドキュメント全体に対して解決するためです。それ以外の場合、セレクターはパスになります。
				</dd>
				<dd>
					256文字を超える値も起点にならないので、ページが属性に何を入れてもセレクターは短く保たれます。値の中の制御文字は、CSSが読むとおりにエスケープされます（改行は<code>\a </code>）。
				</dd>
				<dd>
					どのDOM構造でも一意であるとは保証されません。シャドウルート内の要素はそれ自身のツリーの中で名前が付けられ（そこへの道筋は<code>shadowHostSelectors</code>が示します）、非常に深い要素のパスは上から短縮されます。テスト用と実際のページ255件で、39,857個のセレクターのうち15個が自身の要素をちょうど指していませんでしたが、すべてこうした種類のものでした。
				</dd>
				<dd>
					シャドウツリー内の要素では、<code>selector</code>はそのシャドウルートの中で解決され、そこまでのたどり方は<code>shadowHostSelectors</code>が示します。
				</dd>
				<dd>
					例外の1つは、要素が存在しないこと<em>そのもの</em>が検出結果であるルールです。<code>page-title-present</code>は、存在しない<code>&lt;title&gt;</code>を、それが属するはずの<code>&lt;head&gt;</code>のセレクター（<code>&lt;head&gt;</code>がなければ<code>&lt;html&gt;</code>）と、ページ上には存在しない<code>&lt;title&gt;(missing)&lt;/title&gt;</code>という<code>html</code>で報告します。
				</dd>
				<dd>
					その<code>html</code>は定数なので、それから作られるフィンガープリントは安定しています。ただし、<strong>ルールが実在するものを報告したことを確かめずに、それを実際のマークアップとして扱わないでください</strong>。
				</dd>

				<dt><code>shadowHostSelectors</code></dt>
				<dd>
					シャドウツリー内の要素にだけ含まれます。その要素に至るシャドウホストのセレクターを外側から順に並べたもので、それぞれ自分を含むツリーの中で解決されます。そのため、<code>document.querySelector(s[0]).shadowRoot.querySelector(s[1])…shadowRoot.querySelector(selector)</code>で要素が見つかります。
				</dd>
				<dd>
					同じ内容を持つ2つのコンポーネントは<code>selector</code>が同じになり、ここで区別されます。<code>selector</code>と同じく、検出結果の識別には含まれません。
				</dd>
				<dd>
					<a href="/results-reports/html-report/">HTMLレポート</a>、<a href="/results-reports/sarif-report/">SARIF</a>（<code>logicalLocations</code>）、<a href="/results-reports/junit-report/">JUnit</a>、ベースラインのエントリーは、この2つを1つの位置として示します。ホスト、続いてセレクターを<code>{" >>> "}</code>でつないだものです（<code>{"#card >>> img"}</code>）。
				</dd>

				<dt><code>html</code></dt>
				<dd>
					フラグが立った要素のouter HTMLのスニペットで、2,000文字で切り詰められます。要素を表示するのに使い、シャドウツリー内の要素では<code>shadowHostSelectors</code>と合わせて読んでください。
				</dd>
				<dd>
					ページ全体を含む<code>&lt;html&gt;</code>、<code>&lt;head&gt;</code>、<code>&lt;body&gt;</code>では開始タグだけ（<code>&lt;html class="x"&gt;</code>）になるため、ページ単位の検出結果は、ほかの内容が変わっても識別が保たれます。
				</dd>

				<dt><code>structuralPath</code></dt>
				<dd>
					<code>documentElement</code>からフラグが立った要素までを、兄弟要素の中でのインデックスでたどったパスです（例：<code>[1, 0, 2]</code>）。要素が<code>documentElement</code><em>そのもの</em>であれば<code>[]</code>です。特定できなかった場合は<code>null</code>で、シャドウツリー内の要素はすべてこれに当たります。その場合は<code>shadowHostSelectors</code>と<code>selector</code>を使ってください。
				</dd>
				<dd>
					<code>selector</code>だけに頼るより頑健に要素を特定できます。セレクター文字列なら壊れてしまうDOMの変更（IDやクラス名の変更など）にも耐えます。その代わり、<strong>実際のCSSセレクターとしては使えません</strong>。
				</dd>

				<dt><code>summary</code></dt>
				<dd>
					人が読むための文で、ローカライズ済みです（「<span lang="en">This button has no accessible name.</span>」）。引用するページのテキスト（ID、ロール、ラベル）は120文字で切られ、引用するリストは5項目の後に<code>…</code>を付けて止まります。
				</dd>
				<dd>
					文中の小数は、地域ではなくメッセージの言語の小数点で書かれます。フランス語、ドイツ語、スペイン語では「2,85:1」、英語と日本語では「2.85:1」です。core 1.18.0以降。
				</dd>

				<dt><code>hint</code></dt>
				<dd>人が読むための修正ガイダンスで、ローカライズ済みです。</dd>

				<dt><code>i18n</code></dt>
				<dd>
					<code>summary</code>/<code>hint</code>の元になった翻訳キーです。スキャンをやり直さずに、別のロケールで自分で表示し直したい場合に使えます。検出箇所がキーによるi18nを使っていない場合は<code>null</code>です。
				</dd>
				<dd>
					<code>params</code>は各値を書式化せずに保ち、小数は小数点にピリオドを使います（<code>ratio: "2.85"</code>、文字列）。<code>data.details</code>と<code>metrics</code>は数値を保ちます。言語に合わせるのはメッセージのテキストだけです。
				</dd>

				<dt><code>data.visibilityFilter</code></dt>
				<dd>
					ほとんどの検出箇所に含まれます。ルールが使った対象判定のモデルのもとで、エンジンがこの要素を対象とみなした（またはみなさなかった）理由です。
				</dd>
				<dd>
					<code>eligible</code>がその結果です。<code>bypass-blocks-present</code>、<code>html-lang-attr-present</code>、<code>page-title-present</code>のページ単位の検出結果には含まれません。
				</dd>
				<dd>
					<code>targetSet</code>はどのモデルによる判定かを示します。<code>'dom'</code>はDOM/CSS上の可視性そのもので、ほとんどのルールはこちらです。<code>'acc'</code>はアクセシビリティツリー上で対象となるかどうかです。<code>accEligible</code>は<code>targetSet</code>が<code>'acc'</code>のときだけ<code>eligible</code>と同じ値になり、それ以外は<code>null</code>です。<code>reasons</code>は、<code>eligible: false</code>のときの機械可読な除外コードのリストです。
				</dd>

				<dt><code>data.details</code></dt>
				<dd>
					ルール固有の構造化データ（計算した指標、解決済みの参照など）です。<strong>規範的なものではありません</strong>。より詳しいUIの構築やデバッグには役立ちますが、<code>outcome</code>/<code>severity</code>の意味を変えることはありません。形はルールごとに異なるので、安定した契約ではなく、ベストエフォートの補足情報として扱ってください。
				</dd>
				<dd>
					唯一の例外が<code>data.details.reasonCode</code>で、これは安定して<strong>います</strong>。ルールの検出結果のうち<em>どれ</em>であるかを識別し、<code>ruleId</code>、<code>html</code>とともに、ベースラインとSARIFのキーになるフィンガープリントを構成します。ルールはマイナーリリースで新しい理由コードを得たり、既存のコードを原因ごとに分けたりすることがあります。<a href={`${core}/docs/API_STABILITY.md#finding-identity`}><code>API_STABILITY.md</code></a>を参照してください。
				</dd>
				<dd>
					ほかにも安定しているフィールドがあります。<a href="#stable-detail-fields">安定した詳細フィールド</a>を参照してください。各ルールのページには、その検出結果が持つフィールドが「検出結果が報告する内容」の下に記載されています。
				</dd>

				<dt><code>occurrenceOutcome</code></dt>
				<dd>
					検出結果を確実な<code>fail</code>の層と、レビューが必要な<code>cantTell</code>の層に分けて評価するルールで、この検出箇所がどちらの層に属するかを示します。1つの層しか報告しないルールでは省略され、その場合は結果自体の<code>outcome</code>が検出箇所の層になります。
				</dd>
				<dd>
					<code>@surea11y/core</code>の<code>occurrenceOutcome(check, occurrence)</code>は、どちらの場合でも、すべてのレポーターが読むとおりの層を返します。合格したチェックの検出箇所と、不合格や未確定のチェックで<code>'pass'</code>と記された検出箇所には<code>'pass'</code>を返します。SARIF、JUnit、HTMLレポート、ベースラインはそのような検出箇所を不合格として数えません。
				</dd>
				<dd>
					これを網羅的に扱う<code>switch</code>には<code>'pass'</code>のケースが必要です。core 1.16.0より前は合格したチェックの検出箇所に<code>null</code>を、1.18.0より前は<code>'pass'</code>と記された検出箇所にチェックの判定結果を返していました。
				</dd>
				<dd>
					判定結果は常に層と一致するので、SARIF、JUnit、EARL、ベースラインは同じ答えを返します。<code>fail</code>の層の検出箇所が1つでもあれば<code>fail</code>になり、検出箇所がすべて<code>cantTell</code>の層である<code>fail</code>は<code>cantTell</code>になります。デフォルトのポリシーでは、手動ルールが<code>fail</code>になることはありません。
				</dd>
				<dd>
					カスタムルールやパックのルールが食い違うものを返した場合はエンジンが整合させ、ルールが示す層は大文字・小文字にかかわらず読みます（<code>'FAIL'</code>は<code>fail</code>）。それ以外の値（<code>'bogus'</code>）は捨てられ、検出箇所はルールの判定結果をとります。このことは結果の<code>error</code>に記されます。
				</dd>
				<dd>
					レポーターは、エンジンがこれを行う前に保存された結果も、その<code>engineOptions</code>が記録するポリシーのもとで同じ規則で読み、読んだものからWCAGの集約をまとめ直します。
				</dd>

				<dt><code>uncertainty</code></dt>
				<dd>
					この検出結果を判定できなかった理由です。後述の<a href="#uncertainty-codes">不確実性コード</a>を参照してください。
				</dd>

				<dt><code>lean</code></dt>
				<dd>
					ページがどちらかの根拠を示している場合に、この未判定の検出結果がどちらに傾いているかです。後述の<a href="#leans">傾き</a>を参照してください。
				</dd>

				<dt><code>howToCheck</code></dt>
				<dd>
					この未判定の検出結果に人がどう答えるかです。後述の<a href="#how-to-check">確認方法</a>を参照してください。
				</dd>

				<dt><code>severity</code>、<code>severityBasis</code>、<code>ruleSeverity</code></dt>
				<dd>
					検出結果を段階づけるルールの、不合格または未判定の検出結果に付く、その検出結果自身の重大度と、ルールのどのレベルに当たるかとその理由です。それ以外では含まれず、結果の<code>severity</code>がその検出結果の重大度になります。後述の<a href="#severity-and-confidence-values">重大度と確度の値</a>を参照してください。
				</dd>
			</dl>

			<h3 id="stable-detail-fields">安定した詳細フィールド</h3>
			<p>
				<code>reasonCode</code>のほかに、次の<code>data.details</code>のフィールドが安定しています。そのため、レポートやパックは、どの種類のテキスト、リスト、ウィジェット、リンク、メッセージが失敗したかを判別できます。
			</p>
			<ul>
				<li>
					コントラストの失敗のサイズと比のフィールド：<code>metrics.ratio</code>、<code>metrics.threshold</code>、<code>typography</code>の<code>fontSizePx</code>、<code>fontSizePt</code>、<code>fontWeight</code>、<code>isBold</code>、<code>isLargeText</code>
				</li>
				<li>
					<code>list-children-valid</code>の検出結果の<code>element</code>、<code>listitem-parent-valid</code>の検出結果の<code>parentElement</code>、<code>aria-role-name-present</code>の検出結果の<code>role</code>
				</li>
				<li>
					<code>contrast-computable</code>の検出結果の同じ<code>typography</code>のフィールド。コントラストを計算できなかったテキストのもので、<code>isLargeText</code>はcoreの定義で24px、または14ptかつ太字です（core 1.16.0以降）
				</li>
				<li>
					<code>link-name-quality</code>と<code>identical-links-same-purpose</code>の検出結果の<code>linkKind</code>。リンクが何でできているかで、<code>text</code>、<code>image</code>、<code>composite</code>、<code>svg</code>のいずれかです（core 1.16.0以降）
				</li>
				<li>
					<code>live-region-announcements</code>の検出結果の<code>messageKind</code>。領域が伝えると宣言しているメッセージの種類で、<code>status</code>、<code>alert</code>、<code>log</code>、<code>progress</code>、<code>unknown</code>のいずれかです。テキストからではなく、ロールとライブリージョンの属性から読みます（core 1.16.0以降）
				</li>
				<li>
					<code>data.details.evidenceState</code>（core 1.15.0以降）。ルールがページをある状態にし、ブラウザーが描画する前にその状態から戻した場合に、その状態でだけ現れる検出結果に付き、その状態の名前を示します。<code>text-spacing</code>は、切れた、重なった、またはスクロールが固定されたテキストについての<code>text-spacing-content-loss</code>の検出結果に付きます
				</li>
			</ul>
			<p>
				<code>linkKind</code>と<code>messageKind</code>は、マイナーリリースで値が増えることがあります。<code>evidenceState</code>があれば、ツールは<code>evidenceState()</code>でページを再びその状態にし、バインディングの<code>.screenshots()</code>と同じように検出結果を撮影できます。
			</p>

			<h3 id="uncertainty-codes">不確実性コード</h3>
			<p>
				<code>cantTell</code>は、エンジンが判定しなかったことを示します。<code>uncertainty</code>は<strong>その理由</strong>を閉じた語彙で示すので、利用側は要約の文字列を解析しなくても、理由に応じて処理を分けられます。
			</p>
			<p>
				含まれるのは<code>cantTell</code>の層の検出箇所だけです。<code>fail</code>の層の検出箇所に付いていれば、ルールが判定したと同時に判定しなかったと主張することになるため、エンジンはそれを取り除きます。<code>code</code>が下記のコードのいずれでもない不確実性も除かれ、ルールの<code>error</code>がそのコードを示します。
			</p>
			<DataTable
				label="不確実性コード"
				rowKey="id"
				columns={[
					{ key: "code", label: "code", width: "20%" },
					{ key: "meaning", label: "意味", wrap: true, width: "40%" },
					{ key: "shape", label: "典型的な例", wrap: true },
				]}
				rows={uncertaintyRows}
			/>
			<p>
				<code>needed</code>は、問いに決着をつけるには何が必要か、つまりレビュー担当者が実際に確認しに行くべきことを1文で述べます。<code>evidence</code>にはルールが<em>確定できた</em>ことが入るので、レビュー担当者はエンジンの作業を繰り返さず、その続きから始められます。その形はルール固有で、<code>data.details</code>と同様に安定した契約ではありません。
			</p>
			<p>
				<code>code</code>は安定しています。新しいコードがマイナーリリースで追加されることはありますが、既存のコードの意味は変わりません。知っているコードに応じて処理を分け、<strong>知らないコードはエラーではなく「レビューが必要」として扱ってください</strong>。
			</p>
			<p>
				<code>cantTell</code>を報告しうる自動ルールはすべてこれを持ち、テストでそれを担保しているので、これを持たない新しいルールが入り込むことはありません。<code>out-of-scope</code>コードはルールではなくエンジンが付けるもので、結果レベルの<code>wcagVersionScope</code>を生じさせるのと同じ検出箇所に付きます。
			</p>
			<p>
				手動ルールはこれを持ちません。<code>judgement-required</code>は<code>type: "manual"</code>がすでに意味していることなので、検出箇所ごとに繰り返しても、結果が示している以上のことは何も伝わらないからです。
			</p>

			<h3 id="leans">傾き</h3>
			<p>
				<code>cantTell</code>でも、どちらか一方を指していることがあります。ページがその根拠を示している場合、<code>lean</code>がどちらかを示します。<strong>判定結果は<code>cantTell</code>のままです</strong>。傾きは助言であって判定ではなく、判定結果や層を読むものは何も変わりません。
			</p>
			<dl>
				<dt><code>toward</code></dt>
				<dd>その根拠から可能性が高い答えです。</dd>

				<dt><code>why</code></dt>
				<dd>根拠が何かです。</dd>

				<dt><code>signals</code></dt>
				<dd>
					ルールが読み取った事実の一覧です。それぞれケバブケースの名前と単純な値からなるため、ツールはそれを表示したり重み付けしたりできます。
				</dd>

				<dt><code>caution</code></dt>
				<dd>
					<code>uncertainty.needed</code>から明らかでない場合に、傾きが誤りになりうる要因を述べます。
				</dd>

				<dt><code>measured</code></dt>
				<dd>
					答えの分かっている5件以上のケースで傾きが数えられると現れます。正しかった回数（<code>agreed</code>）、ケースの数（<code>cases</code>）、ケースの出典となったコーパス（<code>corpus</code>、読み取った日付付き）、数えたコアのバージョン（<code>coreVersion</code>）です。
				</dd>

				<dt><code>i18n</code></dt>
				<dd>
					検出箇所の<code>i18n</code>が<code>summary</code>と<code>hint</code>について持つのと同じように、<code>why</code>と<code>caution</code>のキーとパラメーターが入ります。<code>why</code>と<code>caution</code>自体はスキャンのロケールで書かれています。
				</dd>
			</dl>
			<p>
				<a href={`${core}/docs/LEANS.md`}><code>LEANS.md</code></a>は、レポートを読む人やツールを作る人のためのガイドで、どの検出結果がなぜ傾くのか、傾きをどう測定するのか、どこまで信頼できるのかを説明しています。
			</p>
			<p>
				<code>lean</code>は、ルールに根拠がある場合にだけ含まれます。<strong>ないこと自体も情報です</strong>。これは人にしか判断できないということです。<code>uncertainty</code>と同じく<code>cantTell</code>の層の検出箇所にだけ含まれます。エンジンは判定済みの検出箇所に付いたものを取り除きます。形の正しくないもの（<code>pass</code>と<code>fail</code>以外の<code>toward</code>、または<code>why</code>がないもの）も、検出結果には手を付けずに取り除きます。
			</p>
			<p>
				<code>measured</code>の数はW3C ACT Rulesのテストケースから、ルール、理由コード、方向ごとに数えたものです。エンジンが持っているため、どの入口から得た結果にも含まれます。数えられていない傾きや、ケースが5件に満たない傾きには含まれません。信頼度の数値はありません。まだどの傾きにもありません。jsdomでの最初の集計では9件の傾きが見つかりましたが、5件のケースに達したものはありませんでした。
			</p>
			<p>
				エンジン自身が傾きを付ける検出結果が1つあります。対象のWCAGバージョンで削除された達成基準、または2023年の正誤表で満たされているとされる達成基準だけに対応するルールは、<code>out-of-scope</code>の不確実性とともに<code>pass</code>に傾きます。
			</p>
			<p>
				<code>@surea11y/core</code>の<code>reviewGroupOf(check, occurrence)</code>は、レビューで検出箇所がどこに入るかを示します。<code>'fail'</code>、<code>'leanFail'</code>、<code>'leanPass'</code>、<code>'open'</code>（人にしか判断できない）のいずれかで、<a href="/results-reports/html-report/">HTMLレポート</a>のグループと同じです。<code>leaningFailures(result, {"{ wcagOnly }"})</code>は、不合格に傾く検出結果、つまり<code>leanFailAs</code>によるゲートが数える検出結果を列挙します（<a href="/results-reports/junit-report/#options">JUnit</a>、<a href="/results-reports/sarif-report/#options">SARIF</a>）。
			</p>
			<p>
				新しい傾きはマイナーリリースでルールごとに追加され、測定で誤りが多すぎると分かった傾きは削除されることがあります。傾きは、あるかないかが変わりうる助言として扱い、<strong>検出結果の同一性の一部として扱わないでください</strong>。フィンガープリントには含まれません。
			</p>
			<p>
				規格の対応付けは検出結果をその<code>data.details</code>で振り分けますが（<a href="/configuration/packs/#sending-findings-to-requirements">検出結果を要件に振り分ける</a>を参照）、傾きはその外にあります。そのため、<code>skip-link</code>は傾きの向きをそこにも写します。<code>data.details.lean</code>は<code>fail</code>または<code>pass</code>で、<code>lean.toward</code>と同じです。検出結果に傾きがない場合は含まれません。core 1.16.0から、1.18.0で安定しました。
			</p>
			<p>
				このフィールドは安定しています。<code>skip-link</code>がどの検出結果でどちらに傾くかは、ほかの傾きと同じく、マイナーリリースでまだ変わることがあります。
			</p>

			<h3 id="how-to-check">確認方法</h3>
			<p>
				<code>cantTell</code>は問いを人に渡します。<code>howToCheck</code>は、それにどう答えるかを示します。
			</p>
			<dl>
				<dt><code>steps</code></dt>
				<dd>
					検出結果が示す要素から始まる、順番に行う少数の操作です（「Tab to the element.」「Watch whether the focus indicator stays on it.」）。
				</dd>

				<dt><code>passWhen</code></dt>
				<dd>合格の場合に何が見えるかです。</dd>

				<dt><code>failWhen</code></dt>
				<dd>不合格の場合に何が見えるかで、不合格となる達成基準の名前を示します。</dd>
			</dl>
			<p>
				コアは、<code>cantTell</code>を報告しうるすべてのコアのルールの各理由コードについてこれを持っています。コアの<a href="/conformance/procedures/">テスト手順</a>と一緒に管理し、確認手順の辞書（<code>{"@surea11y/core/review/<locale>"}</code>）として公開しています。<code>cantTell</code>の層の各検出箇所には、そのコードのものがスキャンのロケールで付きます。バリアントの検出結果（<code>variantOf</code>）は、自身のものがなければベースのルールのものを受け取ります。
			</p>
			<p>
				パックのルールも英語で書くことができ、そのパックの辞書がそれを翻訳することもできます（<a href="/configuration/packs/#review-steps">人がcantTellを確認する方法</a>を参照）。その検出結果は、パックが分かっている場合、つまり<code>engineOptions.packs</code>付きの<code>runDomRulesInPage</code>と<code>addHowToCheck(result, {"{ packs }"})</code>で受け取ります。
			</p>
			<p>
				<code>howToCheck</code>は、判定済みの検出箇所、カスタムルールの検出結果、オーバーライド（<code>overriddenBuiltinIds</code>にあるカスタムルールまたはパックのルール）の検出結果、何も書いていないパックのルールの検出結果には含まれません。
			</p>
			<p>
				<strong>手順は、ページ内のエンジンではなく、スキャンの後にNodeで追加されます。</strong>エンジンはスキャンが開くすべてのページとフレームに注入されるため、どのルールも読まない何千もの文を持つ必要がないからです。
			</p>
			<p>
				<code>runDomRulesInPage</code>は自分の結果に追加します。ページ内で実行した<code>runa11yCoreInPage</code>の結果（バインディングや拡張機能のもの）には含まれません。<code>addHowToCheck(result)</code>は手順を加えたコピーを返し、<code>howToCheckFor(ruleId, reasonCode, locale)</code>は1つの検出結果の手順を返します。どちらもコアのレビュー用辞書をディスクから読むため、Nodeが必要です。
			</p>
			<p>
				コードがブラウザーで動くバインディング（Cypress）は、<code>{"@surea11y/core/review/<locale>"}</code>からインポートした辞書を使って<code>@surea11y/core/how-to-check</code>の<code>applyHowToCheck(result, {"{ en, fr }"})</code>を呼び、同じ手順を得ます。バインディングでの方法は<a href={`${core}/docs/BINDING_AUTHORS_GUIDE.md`}><code>BINDING_AUTHORS_GUIDE.md</code></a>にあります。
			</p>
			<p>
				<a href="/results-reports/html-report/">HTMLレポート</a>（<code>renderHtmlReport</code>）は、手順を持たない結果にNodeで追加します。ブラウザー（<code>surea11y.report.js</code>）では、結果が持っている手順を表示します。
			</p>
			<p>
				スキャンとは別の言語で結果を表示するツールは、<code>addHowToCheck</code>または<code>applyHowToCheck</code>に<code>{"{ locale }"}</code>を渡します：<code>{"addHowToCheck(result, { locale: 'de' })"}</code>、または優先度の高い順のロケールのリストです。手順は、すでにあるものも含めてその言語で示され、そのロケールにない手順は英語になります。<code>renderHtmlReport</code>は受け取りません。
			</p>
			<p>
				手順は、ブラウザー、その開発者ツール（アクセシビリティツリー）、キーボード、場合によってはスクリーンリーダーを前提としています。問いに決着をつけるには何が必要かを1文で述べる<code>uncertainty.needed</code>と違い、どう決着をつけるかを述べます。傾きと同じく助言であって検出結果の同一性の一部ではなく、文言はどのリリースでも改善されることがあります。
			</p>
			<p id="steps-that-name-the-case">
				<strong>ケースを名指しする手順。</strong>手順、<code>passWhen</code>、<code>failWhen</code>は、その検出結果が見つけたものを名指しできます（core 1.15.0以降）。<code>{"{{name|text}}"}</code>は、検出結果の<code>i18n.params</code>または<code>data.details</code>にある<code>name</code>の値として読まれ、値がない場合は<code>text</code>として読まれます。
			</p>
			<p>
				そのため、「Open the popup, which aria-haspopup says is a {"{{expectedRole|menu}}"}」という手順は、詳細が<code>expectedRole: 'listbox'</code>を示す検出結果では「…is a listbox」と読まれます。検出結果のない<code>howToCheckFor</code>やテスト手順のページでは「…is a menu」と読まれます。
			</p>
			<p>
				値は最大120文字の1行で、ページから取られたものなので、HTMLレポートと同じくテキストとして表示してください。<code>howToCheckFor(ruleId, code, locale, {"{ values }"})</code>は、与えられた値でそれらを埋めます。
			</p>
			<p>
				<strong>規格自身の言葉。</strong>パックの規格は、コアのルールのコードに対して独自の手順を与えることができます（<code>standard.review</code>）。その規格のプロファイルだけが問いにする検出結果は、コアの手順の代わりにそれを英語で読むので、WAI-ARIAのスキャンの問いはWCAG 4.1.2ではなくWAI-ARIAを名指しします。複数のプロファイルでのスキャンでWCAGのプロファイルも問いにする場合、その検出結果はコアの手順を読みます。
			</p>

			<h3 id="questions-asked-once">一度だけ尋ねる質問</h3>
			<p>
				未判定の検出結果の多くが、同じ1つの質問をしていることがあります。「<span lang="en">Read more</span>」という名前の40個のリンクは、同じ目的のものかどうかを一度だけ尋ねます。<code>questionGroups(result)</code>はそれらをまとめます（core 1.21以降）。
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"const { questionGroups } = require('@surea11y/core');",
					"",
					"for (const q of questionGroups(result)) {",
					"  console.log(q.ruleId, q.reviewGroup, `${q.occurrences.length} element(s)`);",
					"}",
				]}
			/>
			<p>
				各グループは<code>{"{ ruleId, reasonCode, reviewGroup, occurrences, frame? }"}</code>です。未判定の検出結果はそれぞれちょうど1つのグループに入り、結果そのものは変わりません。HTMLレポートはこの方法で質問を数えます。
			</p>
			<p>
				1つの答えはたいていグループ全体に当てはまりますが、常にそうとは限りません。同じアイコンが、ある場所では装飾で、別の場所では意味を持つことがあります。レビューする人がグループを開き、要素ごとに答えられるようにしてください。
			</p>

			<h3 id="checks-as-tasks">タスクとしての確認</h3>
			<p>
				画像が28個あるページは、画像のテキストが正しいかどうかを28回尋ねることがあります。<code>reviewTasks(result)</code>は、質問を短い一覧にまとめます（core 1.22以降）。画像とコントラストの確認は最大6つのタスクに、それ以外はルールと傾きごとに1つの項目にまとまります。
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"const { reviewTasks } = require('@surea11y/core');",
					"",
					"for (const { task, ruleId, questions, complete } of reviewTasks(result)) {",
					"  const elements = questions.reduce((n, q) => n + q.occurrences.length, 0);",
					"  console.log(task || ruleId, `${elements}${complete ? '' : ' or more'} element(s)`);",
					"}",
				]}
			/>
			<p>
				各項目は<code>{"{ task, ruleId, reviewGroup, questions, complete }"}</code>で、<code>questions</code>には<code>questionGroups</code>と同じ形のグループが入ります。結果そのものは変わりません。
			</p>
			<ul>
				<li><code>task</code>は、<code>images-described</code>や<code>text-over-image</code>など、確認の種類を示します。ルール自体の項目では<code>null</code>で、ルールは<code>ruleId</code>が示します。</li>
				<li>答えは引き続き要素ごとに必要なので、項目に含まれる要素の数を表示してください。</li>
				<li>ルールが検出結果の一部しか挙げていない場合、<code>complete</code>は<code>false</code>です。</li>
			</ul>
			<p>
				6つのタスクの一覧は<a href="https://github.com/SureA11y/core/blob/main/docs/OUTPUT_SCHEMA.md#checks-as-tasks"><code>OUTPUT_SCHEMA.md</code></a>（GitHub上、英語）にあります。
			</p>

			<h2 id="composite-result">複合ルールの結果（<code>rulesResults[i]</code>）</h2>
			<p>
				複合ルールは、複数のアトミックルールを1つのWCAG達成基準に集約します（例：<code>wcag-1.1.1-non-text-content</code>は21件のアトミックルールを集約します）。独自の集約を持つ規格のプロファイルでは、それらの集約もあり、規格の文言が<code>title</code>に、規格の名前が<code>meta.standard</code>に入ります。形はチェック結果と同じ外枠で、<code>data.details</code>が複合ルール固有の内容になります。
			</p>
			<CodeBlock
				lines={[
					"{",
					'  ruleId: string,              // e.g. "wcag-1.1.1-non-text-content"',
					'  outcome: "pass" | "fail" | "cantTell" | "notApplicable",',
					"  severity, confidence, type, title, description, meta, engineOptions, schemaVersion,  // as on a check result, except that",
					"                                // meta.normativeMappings names the criterion in a shorter form:",
					"                                // { standard, requirement, level }",
					"  occurrences: [],              // always empty — composites are rollups, not element-level findings",
					"  data: {",
					"    details: {",
					'      reasonCode: string,       // e.g. "composite.rollup.fail.anyFail"',
					"      standard?: string,        // a standard's own rollup only, with version and criterion",
					"      version?: string,",
					"      criterion?: string,",
					"      checksIds: string[],      // every atomic ruleId it rolls up, custom rules mapped to its criteria included",
					"      customChecksIds?: string[], // the custom rules among them; absent when none",
					"      restatesWcag?: string[],  // a standard's rollup that restates WCAG criteria (applicability: 'wcag'): those criteria",
					"      partial?: true,           // a standard's requirement its rules don't check in full (partial: true)",
					"      contributors: Array<{ testId: string, outcome: string, severity?: string | null, custom?: true, notSelected?: true,",
					"                            byReasonCode?: true, checkOutcome?: string, requirements?: string[] }>,",
					"      metrics: { failCount, cantTellCount, notApplicableCount, passCount, missingCount }",
					"    }",
					"  }",
					"}",
				]}
			/>
			<p>集約の優先順位は決定論的で、この順に適用されます。</p>
			<ol>
				<li>
					<strong>構成ルールに<code>fail</code>が1つでもあれば、複合ルールは<code>fail</code>。</strong>
				</li>
				<li>
					そうでなく<strong><code>cantTell</code>が1つでもある、または構成ルールのいずれかがまったく実行されなかった（<code>missingCount &gt; 0</code>）なら、複合ルールは<code>cantTell</code></strong>。
				</li>
				<li>
					そうでなく<strong>構成ルールがすべて<code>notApplicable</code>なら、複合ルールは<code>notApplicable</code></strong>。ただし、ルールが達成基準の当てはまるすべてのケースを見つける場合に限り、それ以外は<code>cantTell</code>（<code>partialCoverage</code>）です。
				</li>
				<li>
					それ以外は<strong><code>pass</code></strong>。ただし、ルールが達成基準の求めることをすべてチェックする場合に限り、それ以外は<code>cantTell</code>（<code>partialCheck</code>）です。
				</li>
			</ol>
			<p>
				<strong>すべてをチェックするとされたWCAGの達成基準はまだないため、WCAGの集約が<code>pass</code>になることはありません。</strong>これが全体としての適合表明にとって何を意味するかは<a href="/conformance/wcag-mapping/">WCAG適合性との対応</a>を参照してください。
			</p>
			<p>
				規格独自の集約は、ルールを全体としてではなく検出結果ごとに判断することがあります（<a href="/configuration/packs/">パック</a>を参照）。その場合、構成ルールは<code>byReasonCode: true</code>を示します。<code>outcome</code>はこの集約でのルールの判定結果（検出結果がすべて別の集約に属する<code>fail</code>は、ここでは<code>pass</code>）、<code>checkOutcome</code>はルール自身の判定結果です。
			</p>
			<p>
				集約に数えられる検出結果が、その集約のどの要件に属するかを示している場合、<code>requirements</code>がそれらを列挙します。そのとき集約の<code>meta.normativeMappings</code>は、そのルールがチェックするすべての要件ではなく、それらの要件を示します。
			</p>
			<p>
				WCAGの集約のルールは、それ自身のリストに加えて、実行されて（<code>meta.wcagSc</code>または<code>meta.normativeMappings</code>のWCAGのエントリーを通じて）その達成基準のいずれかに対応する<code>engineOptions.customRules</code>のすべてのルールです。それらは構成ルールの中で<code>custom: true</code>が付き、<code>customChecksIds</code>に列挙されるため、カスタムルールが判定結果を決めたことが読み手に分かります。規格独自の集約は、それ自身のリストを保ちます。
			</p>
			<p id="partly-checked">
				<strong>一部だけチェックされた達成基準。</strong>達成基準ではなくルールを指定するスキャン（<code>{"includeRuleIds: ['link-name-present']"}</code>）は、選択がその達成基準自体を選んでいない場合でも、それらのルールがチェックする達成基準の集約を受け取ります（<a href="/configuration/engine-options/#which-criteria-a-scan-reports">スキャンが報告する達成基準</a>を参照）。
			</p>
			<p>
				上の優先順位はほかと同じようにこれを決めます。<code>fail</code>のルールがあれば達成基準も<code>fail</code>になり、スキャンが選ばなかったルールがあると<code>pass</code>にはなりません。そうしたルールはそれぞれ<code>outcome: "missing"</code>と<code>notSelected: true</code>を持つ構成ルールで、<code>missingCount</code>に数えられます。
			</p>
			<p>
				それらが原因で集約が<code>cantTell</code>になる場合、その<code>reasonCode</code>は<code>composite.rollup.cantTell.notSelectedChild</code>で、<a href="/results-reports/html-report/">HTMLレポート</a>には「一部のみ確認」と、選択されなかったチェックの数が表示されます。
			</p>
			<p>
				<code>composite.rollup.cantTell.missingChild</code>は、プロファイルが除外したルール（<code>engine.profileExcludes</code>）のように、別の理由で実行されなかったルールを意味し、それに<code>notSelected</code>が付くことはありません。
			</p>
			<DataTable
				label="集約の理由コード"
				rowKey="id"
				columns={[
					{ key: "code", label: "reasonCode", width: "40%" },
					{ key: "outcome", label: "判定結果", width: "16%" },
					{ key: "when", label: "条件", wrap: true },
				]}
				rows={rollupReasonRows}
			/>

			<h2>判定結果の値</h2>
			<DataTable
				label="判定結果の値"
				rowKey="id"
				columns={[
					{ key: "outcome", label: "判定結果", width: "16%" },
					{ key: "meaning", label: "意味", wrap: true },
					{ key: "manual", label: 'type: "manual"で現れるか', width: "22%" },
				]}
				rows={outcomeRows}
			/>
			<p>
				コアの組み込みルールでは、<code>fail</code>は意図的に最も範囲が狭く、最も基準の高い判定結果にしてあります。決定論的で規範的な違反のためだけにあり、<strong>ルールのカバー範囲を広げるためにこれを薄めてはなりません</strong>。
			</p>

			<h2 id="severity-and-confidence-values">重大度と確度の値</h2>
			<h3 id="severity-scale">重大度の尺度</h3>
			<p>
				すべてのルールに1つの尺度を使うので、異なるルールの検出結果を互いに比べて順位を付けられます。検出結果の重大度は、その検出結果が本物だった場合に、ルールがチェックするものに頼る人への影響です。
			</p>
			<p>
				ルールがどれだけ確信しているか（それは<code>confidence</code>です）、修正の手間、同じ問題を持つ要素の数、達成基準のWCAGレベルではありません。
			</p>
			<DataTable
				label="重大度の尺度"
				rowKey="id"
				columns={[
					{ key: "severity", label: "重大度", width: "18%" },
					{ key: "impact", label: "影響", wrap: true },
				]}
				rows={severityRows}
			/>
			<p>
				同じ損失は、どのルールでも同じ重大度になります。2つのレベルが近い場合は、最も影響を受けるユーザーのグループ（スクリーンリーダー、キーボード、ロービジョン、認知）に合うほうを選びます。
			</p>
			<p>
				読めなかったテキストのように、ルールが損失を測定できなかった検出結果は、ルールの最も悪いレベルになります。損失がそもそも本物かどうかを示すのは<code>cantTell</code>で、重大度ではありません。
			</p>

			<h3 id="severity-per-finding">検出結果ごとの重大度</h3>
			<p>
				coreのルールはすべて検出結果を段階づけ、パックのルールやカスタムルールも段階づけることができます。そのとき、不合格または未判定の検出結果はそれぞれ自身の<code>severity</code>と<code>severityBasis</code>を持ちます。<code>severityBasis</code>は、当たるレベル（<code>key</code>）と、そのレベルがその重大度である理由（<code>why</code>、スキャンの言語）です。各ルールのページには、そのルールのレベルが「重大度」の下に載っています。
			</p>
			<p>
				結果の<code>severity</code>は、その結果自身の段階にある検出結果、つまり不合格、または不合格がない場合は問いの中で最も高いものです。複合ルールは、その構成ルールの中で最も高いものを使います。そのため、ページによっては結果の重大度がルールのデフォルトより低くなることがあります。
			</p>
			<ul>
				<li>
					<code>text-spacing-content-loss</code>は、最後の単語の末尾だけが切れた行を<code>moderate</code>、それ以外の失われたテキストを<code>serious</code>と段階づけます。
				</li>
				<li>
					<code>contrast-minimum</code>は、3:1以上でしきい値に届かないテキストを<code>moderate</code>、3:1未満を<code>serious</code>と段階づけます。
				</li>
			</ul>
			<p>
				列挙する検出結果の数に上限があるルールは、列挙しなかったものも結果の重大度に数えます。<code>@surea11y/core</code>の<code>occurrenceSeverity(check, occurrence)</code>は、ルールが段階づけるかどうかにかかわらず、検出結果の重大度を読みます。<code>leaningFailures</code>は、それぞれに<code>severity</code>を付けます。
			</p>
			<p>
				ルールカタログには各ルールのレベル（<code>getChecksCatalog()</code>の<code>severities</code>）が載っているので、ツールはスキャンなしでそれを表示できます。どのルールが何によって段階づけるかは、マイナーリリースで変わることがあります。レベルの<code>key</code>の意味は変わりませんが、<code>why</code>の文言はどのリリースでも改善されることがあります。
			</p>

			<h3 id="severity-and-confidence">2つのフィールド</h3>
			<dl>
				<dt><code>severity</code></dt>
				<dd>
					<code>minor</code> &lt; <code>moderate</code> &lt; <code>serious</code> &lt; <code>critical</code>。上の尺度による人への影響で、<code>confidence</code>とは独立しています。
				</dd>
				<dd>
					プロファイルはルールに別の重大度を与えることができます（規格やパックのチェックリストにあるプロファイルの<code>severity</code>）。その場合、結果と各検出結果にはプロファイルの重大度が表示され、ルール自身の重大度は<code>ruleSeverity</code>として保持されます（このときだけ含まれます）。それは検出結果の<code>severityBasis</code>が説明します。集約はプロファイルの重大度を使います。
				</dd>
				<dd>
					複数のプロファイルでのスキャンでは、プロファイルの列挙順にかかわらず、そのルールを不合格にするか問いにするプロファイルが与える重大度のうち最も高いもの（どれもそうしない場合はすべてのうち最も高いもの）になります。
				</dd>

				<dt><code>confidence</code></dt>
				<dd>
					<code>low</code> &lt; <code>medium</code> &lt; <code>high</code>。<code>fail</code>/<code>cantTell</code>の判定が正しいことに、エンジンがどれだけ確信を持っているかを示します。
				</dd>
			</dl>
			<p>
				どちらも優先順位付けのための情報としてのメタデータで、<code>outcome</code>の意味を変えることはありません。
			</p>
			<p>
				<strong><code>fail</code>が常に<code>confidence: "high"</code>とは限りませんが、それは矛盾ではありません。</strong>判定結果が表すのは判定の手順、つまり推測せずに問いを解決したことです。<code>confidence</code>が表すのは、その判定の拠り所となったモデルです。
			</p>
			<p>
				いくつかの自動ルールは、それ自体が近似であるもの（厳選したWAI-ARIAのロールの表、ネイティブ要素のロールの対応、静的なマークアップから推定したアクセシビリティツリー）に対して決定論的に判定し、<code>medium</code>を報告します。
			</p>
			<ul>
				<li><code>aria-required-children</code></li>
				<li><code>aria-prohibited-children</code></li>
				<li><code>aria-required-parent</code></li>
				<li><code>aria-allowed-attr</code></li>
				<li><code>form-control-programmatic-label-present</code></li>
				<li><code>identical-iframes-same-purpose</code></li>
				<li><code>svg-image-text-alternative-present</code></li>
				<li><code>target-size-minimum</code></li>
				<li><code>text-spacing-content-loss</code></li>
			</ul>
			<p>
				<code>confidence</code>はすべての結果に含まれるので、最も確実な不合格だけが欲しい利用側はこれで直接ゲートできます。<code>policy.allowedConfidence</code>ではこれはできません。許可されていない値は、判定結果を変えるのではなく、ルール自身の<code>defaultConfidence</code>に置き換えられるからです（<a href={`${core}/docs/POLICY.md`}><code>POLICY.md</code></a>を参照）。
			</p>

			<h2>実例</h2>
			<p>
				<code>&lt;img src="logo.png"&gt;</code>（<code>alt</code>なし）と<code>&lt;button&gt;&lt;/button&gt;</code>（アクセシブルな名前なし）を、<code>runOnly: {"{ includeRuleIds: [...] }"}</code>でこの2つのルールだけに絞ってスキャンします（<a href="/configuration/engine-options/">エンジンオプション</a>を参照）。core 1.10.0以降は、ルールIDの配列をそのまま渡しても同じです。
			</p>
			<CodeBlock
				lang="js"
				lines={[
					"const result = runDomRulesInPage(",
					"  'https://example.test/',",
					"  null,",
					"  {},",
					"  { includeRuleIds: ['img-alt-present', 'button-name-present'] }",
					");",
				]}
			/>
			<CodeBlock
				lang="json"
				lines={[
					"{",
					'  "engine": {',
					'    "tag": "a11ycore",',
					'    "version": "1.22.0",',
					'    "schemaVersion": "1.0.0",',
					'    "locale": { "requested": "en", "resolved": "en", "reason": "ok" },',
					'    "wcagVersion": "2.2",',
					'    "environment": { "layout": false }',
					"  },",
					'  "url": "https://example.test/",',
					'  "title": "Example",',
					'  "timestamp": null,',
					'  "perfStats": null,',
					'  "contextSelector": null,',
					'  "contextMatch": null,',
					'  "checksResults": [',
					"    {",
					'      "ruleId": "button-name-present",',
					'      "outcome": "fail",',
					'      "severity": "serious",',
					'      "confidence": "high",',
					'      "type": "automatic",',
					'      "occurrences": [',
					"        {",
					'          "selector": "html > body > button",',
					'          "html": "<button></button>",',
					'          "structuralPath": [1, 1],',
					'          "summary": "This button has no accessible name.",',
					'          "hint": "Give the button visible text, or name it with aria-label, so screen reader users know what it does.",',
					'          "data": {',
					'            "visibilityFilter": { "eligible": true, "reasons": [], "targetSet": "acc", "accEligible": true },',
					'            "details": { "reasonCode": "name_missing" }',
					"          }",
					"        }",
					"      ]",
					"    },",
					"    {",
					'      "ruleId": "img-alt-present",',
					'      "outcome": "fail",',
					'      "severity": "serious",',
					'      "confidence": "high",',
					'      "type": "automatic",',
					'      "occurrences": [',
					"        {",
					'          "selector": "html > body > img",',
					'          "html": "<img src=\\"logo.png\\">",',
					'          "structuralPath": [1, 0],',
					'          "summary": "This <img> has no alt attribute.",',
					'          "hint": "Add an alt attribute that says what the image shows, or alt=\\"\\" if the image is purely decorative.",',
					'          "data": {',
					'            "details": { "reasonCode": "TEXT_ALTERNATIVE_MISSING" },',
					'            "visibilityFilter": { "eligible": true, "reasons": [], "targetSet": "acc", "accEligible": true }',
					"          }",
					"        }",
					"      ]",
					"    }",
					"  ],",
					'  "rulesResults": [',
					"    {",
					'      "ruleId": "wcag-1.1.1-non-text-content",',
					'      "outcome": "fail",',
					'      "severity": "serious",',
					'      "title": "Non-text content: text alternatives",',
					'      "occurrences": [],',
					'      "data": {',
					'        "details": {',
					'          "reasonCode": "composite.rollup.fail.anyFail",',
					'          "checksIds": ["area-alt-present", "img-alt-decorative", "img-alt-quality", "..."],',
					'          "contributors": [',
					'            { "testId": "area-alt-present", "outcome": "missing", "notSelected": true },',
					'            "...",',
					'            { "testId": "img-alt-present", "outcome": "fail", "severity": "serious" },',
					'            "..."',
					"          ],",
					'          "metrics": { "failCount": 1, "cantTellCount": 0, "notApplicableCount": 0, "passCount": 0, "missingCount": 20 }',
					"        }",
					"      }",
					"    },",
					"    {",
					'      "ruleId": "wcag-4.1.2-name",',
					'      "outcome": "fail",',
					'      "severity": "serious",',
					'      "title": "Name, role, value: accessible name",',
					'      "occurrences": [],',
					'      "data": {',
					'        "details": {',
					'          "reasonCode": "composite.rollup.fail.anyFail",',
					'          "metrics": { "failCount": 1, "cantTellCount": 0, "notApplicableCount": 0, "passCount": 0, "missingCount": 23 }',
					"        }",
					"      }",
					"    }",
					"  ],",
'  "overriddenBuiltinIds": [],',
					'  "skippedCustomRules": []',
					"}",
				]}
			/>
			<p>
				読みやすさのために省略しています。実際の結果では、上に示した完全な形のとおり、すべてのエントリに<code>title</code>、<code>description</code>、<code>i18n</code>、<code>meta</code>、<code>engineOptions</code>、<code>schemaVersion</code>も含まれ、各集約のすべての構成ルールも含まれます。
			</p>
			<p>
				<code>rulesResults</code>には、指定した2つのルールがチェックする達成基準が入ります。<code>img-alt-present</code>の1.1.1と<code>button-name-present</code>の4.1.2で、どちらもそのルールが<code>fail</code>なので<code>fail</code>です。それらの達成基準のほかのルールは選ばれていないため、<code>notSelected: true</code>付きの<code>missing</code>になります。
			</p>
			<p>
				<code>fail</code>のルールがなければ、その達成基準は<code>cantTell</code>（<code>notSelectedChild</code>）、つまり<a href="#partly-checked">一部だけチェックされた</a>状態になります。各チェック結果の<code>rollupIds</code>は、その集約を示します。
			</p>
		</>
	);
}
