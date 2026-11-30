import React from "react";

/** Opens each binding's internals-hook passage; the snippet and its binding-specific note follow. */
const webComponents = (
	<p>
		<strong>Webコンポーネント。</strong>
		<code>ElementInternals</code>
		をプライベートフィールドに保持し、それを通じて名前や状態、ロールを自分に設定するコンポーネントは、ページのどのスクリプトからも読み取れません。そのため既定では、スキャンはそのようなコンポーネントを判定せずに確認を求め（
		<code>cantTell</code>
		）、その方法だけで設定されたロールはまったくチェックされません。コンポーネントライブラリーを作ったりテストしたりしているなら、ページ自身のスクリプトが実行される前に、バインディングのオプトインのinternalsフックをインストールしてください。そうすれば、それらのコンポーネントもほかのコントロールと同じように判定されます。
	</p>
);

const hookCaveat = (repo) => (
	<p>
		このフックはテストや監査の実行のためのものです。記録した内容をページのどのスクリプトからも読める場所に保持するため、オプトインになっています。フックがない場合、スキャンはそのようなコンポーネントについて確認を求めたときに、一度だけそのことを知らせます。詳しくは
		<a href={`https://github.com/SureA11y/${repo}#web-components-the-internals-hook`}>READMEのinternalsフックの節</a>
		を参照してください。
	</p>
);

/** Opens each binding's listener- and live-region-hook passage; the snippet and its note follow. */
const moreHooks = (
	<p>
		<strong>クリックハンドラーとライブリージョン。</strong>
		core 1.14から、オプトインのフックがさらに2つあります。多くのページはクリックハンドラーをスクリプトから追加しますが、後からそれを一覧にできるページのスクリプトはありません。そのため、スキャンはクリックリスナーを持つ
		<code>&lt;div role="button"&gt;</code>
		がキーボードでは何もしないことを見抜けません。リスナーフックがあれば、そのようなボタンは失敗します（
		<code>CLICK_HANDLER_NO_KEY_LISTENER</code>
		）。ライブリージョンフックは、ページのライブリージョンに何が与えられたかを記録します。スキャンはテキストが入った状態で追加された、スクリーンリーダーが読み上げないことの多いステータスメッセージについて確認を求め、
		<code>announcements()</code>
		はページが読み上げ用に提供した内容を返します。これで、操作の結果がユーザーに伝えられたかをテストで確かめられます。internalsフックと同じように、ページ自身のスクリプトが実行される前にインストールしてください。
	</p>
);

const moreHooksCaveat = (repo) => (
	<p>
		internalsフックと同じく、どちらもテストや監査の実行のためのものです。記録した内容はページのどのスクリプトからも読めます。
		<code>announcements()</code>
		はページが読み上げ用に提供した内容で、スクリーンリーダーが実際に読み上げた内容ではありません。ライブリージョンフックがなければ
		<code>null</code>
		です。どちらかのフックがない場合、そのフックなら判断できた検出結果がフックなしで判定されたときに
		<code>getScanNotes()</code>
		がそのことを示します。詳しくはREADMEの
		<a href={`https://github.com/SureA11y/${repo}#click-handlers-added-from-script-the-listener-hook`}>リスナーフック</a>
		と
		<a href={`https://github.com/SureA11y/${repo}#live-regions-the-live-region-hook-and-announcements`}>ライブリージョンフック</a>
		の節を参照してください。
	</p>
);

/**
 * Several profiles and frames (binding 1.6.0), a time budget and a cap (binding 1.7.0), conditions, the severity gate and leaning
 * questions (binding 1.5.0), then a pointer to the
 * builder methods this page leaves to the binding's README.
 */
const alsoAvailable = (repo, { logger = true, conditions = null, cypress = false } = {}) => (
	<>
		<p>
			<strong>複数のプロファイルを同時に。</strong>
			core 1.15（バインディング1.6.0）では、
			<code>.options({"{ profile }"})</code>
			もリストを受け取り、WCAGのプロファイルと並べてパックのプロファイルを、あるいは別のパックのプロファイルを指定できます。
			{cypress ? (
				<code>{".withPacks('@surea11y/pack-wai-aria').options({ profile: ['wcag22-aa', 'wai-aria-1.2'] })"}</code>
			) : (
				<code>{".withPacks(waiAria).options({ profile: ['wcag22-aa', 'wai-aria-1.2'] })"}</code>
			)}
			は、1回のスキャンでWCAGとWAI-ARIAによってページを判定します。両方が実行するルールは1つのチェックになり、その判定結果は最も悪いもので、その
			<code>verdicts</code>
			はそれぞれのプロファイルがそのチェックをどう判定するかを示します（
			<a href="/configuration/engine-options/#several-profiles">エンジンオプション</a>
			を参照）。実行されなかったプロファイルは
			<code>results.engine.profilesNotRun</code>
			に入り、
			<code>getScanGaps()</code>
			はそれを
			<code>'profile-not-run'</code>
			として報告します。
		</p>
		<p>
			<strong>フレームは、ブラウザーが読むとおりに読みます。</strong>
			core 1.15から、フレーム内の文書はそれ自体で1つのページではないので、そのタイトル、言語、ビューポート、ランドマークのルールは
			<code>notApplicable</code>
			になります。
			<code>aria-hidden</code>
			や
			<code>inert</code>
			の下にあるフレームはそのとおりに読み、開いているモーダルダイアログの背後にあるフレームは除外し、シャドウルート内のフレームはそのホストを通じて読みます。
			{cypress ? (
				<>
					Cypressはテスト対象のアプリをランナーのフレームの中に表示するので、
					<code>.analyze()</code>
					はそのアプリについて
					<code>engineOptions.topLevelDocument: true</code>
					を渡し、アプリは引き続きページとして判定されます。アプリの中のフレームはフレームとして読みます。
				</>
			) : null}
			また、WAI-ARIAやHTMLのコンテンツモデルだけが破られている場合、ARIAとHTMLの構造のルールは不合格にせずに問いかけるようになりました（
			<a href="/help/faq/#results-changed-1-15">変更点</a>
			）。検出結果の理由コードはそのままなので、ベースラインは引き続き一致します。
			<code>text-spacing-content-loss</code>
			の検出結果は、
			<code>.screenshots()</code>
			を使うと、間隔を適用した状態で撮影されます。
		</p>
		<p>
			<strong>時間予算と上限。</strong>
			core 1.18（バインディング1.7.0）から、
			<code>{".options({ timeBudgetMs: 20000 })"}</code>
			を指定すると、スキャンはその時間を使い切った時点で新しいルールを開始しなくなります。{cypress ? "その前にページ内で取得するスタイルシート" : "バインディングが取得するスタイルシート"}も時間に含まれます（多くても予算の半分まで）。途中で打ち切られたスキャンが、検出結果のないスキャンとして扱われることはありません。
			<code>getScanGaps()</code>
			はそれを<code>'scan-incomplete'</code>として報告し、実行されなかったルールと読めなかったスタイルシートを示します。<code>.analyze()</code>は警告し、<code>formatFailures()</code>はそれを一覧にします。
			<code>{".options({ output: { maxOccurrencesPerRule: 50 } })"}</code>
			は、ルールごとに保持するオカレンスを不合格を優先してその数までにします。判定結果やゲートは変わりません（<a href="/configuration/engine-options/#a-time-budget-timebudgetms">エンジンオプション</a>を参照してください）。
		</p>
		<p>
			<strong>ダークモード、スマートフォンの幅、重大度によるゲート。</strong>
			<code>{".conditions([{ colorScheme: 'dark' }, { width: 320 }])"}</code>
			は、ページをそのままの状態でスキャンしたあと、条件ごとにもう一度スキャンし、1つの結果を返します。ルールの判定結果はすべてのスキャンのうち最も悪いものになり、各検出結果にはそれが見つかった条件が示されます。条件ごとに完全なスキャンを行います。また、
			<code>.frames(true)</code>
			とはまだ組み合わせられません。
			{conditions}
			<code>{"getGatingFailures(results, { failOnSeverity: 'serious' })"}</code>
			は、その重大度以上で失敗したルールを返します。これにより、ほかの問題は報告し続けながら、まず重大な問題と致命的な問題でテストを止められます。
			<code>formatFailures()</code>
			も同じオプションを受け取ります。
		</p>
		<p>
			<strong>傾きと確認手順のある問い。</strong>
			core 1.14から、
			<code>cantTell</code>
			の検出結果は理由とともに
			<code>fail</code>
			または
			<code>pass</code>
			のどちらかに傾くことがあり、人が答えるための手順である
			<code>howToCheck</code>
			を持ちます。
			<code>formatFailures()</code>
			は失敗の直後に不適合の可能性が高い問いを並べ、
			<code>{"{ howToCheck: true }"}</code>
			で手順も出力します。不適合の可能性が高いものでもテストを失敗させるには、coreの
			<code>leaningFailures(results)</code>
			をゲートに加えてください。
			{cypress ? (
				<>
					Cypressでは手順はプラグインから届きます。
					<code>setupNodeEvents</code>
					は
					<code>surea11y(on, config)</code>
					の戻り値を返す必要があります。返さない場合、結果に手順は含まれませんが、何も失敗しません。
				</>
			) : null}
		</p>
		<p>
			<code>A11yCoreBuilder</code>
			にはほかにも、実行するルールを変えずに報告する達成基準をWCAGのレベルまでに絞る
			<code>.wcagLevel()</code>
			、タグのルールに名前を挙げたルールを加えて実行する
			<code>.includeMode('or')</code>
			、スキャンが何をチェックするかを実行前に一覧にし、何も実行しない選択が問題のないスキャンに見えないようにする
			<code>.plannedChecks()</code>
			と
			<code>.plannedCriteria()</code>
			、
			{logger ? (
				<>
					スキャンギャップの警告を自分のログに送る
					<code>.logger()</code>
					、
				</>
			) : null}
			CSSを読むルールのために、ページ自身が読めない別オリジンのスタイルシートを
			<code>.analyze()</code>
			が取得しないようにする
			<code>.fetchStyleSheets(false)</code>
			、ページがどのようにスキャンされたかを示す
			<code>getScanNotes(results)</code>
			があります。それぞれの説明は
			<a href={`https://github.com/SureA11y/${repo}#readme`}>バインディングのREADME</a>
			にあります。
		</p>
	</>
);

export const bindingUsage = {
	cypress: {
		intro: (
			<p>
				<a href="https://www.cypress.io/">Cypress</a>
				は、テスト対象のアプリと並んでブラウザー自体の中でテストを実行するJavaScriptのE2Eテストフレームワークです。surea11yは
				<a href="https://github.com/SureA11y/cypress"><code>@surea11y/cypress</code></a>
				バインディングで連携します。
			</p>
		),
		install: ["npm install @surea11y/core @surea11y/cypress cypress"],
		installNote: (
			<p>
				<code>cypress</code>
				は
				<code>peerDependencies</code>
				のエントリーです。ふつうにCypressのspecを書くときと同じく、型とランタイムを解決するにはCypressを自分でインストールしておく必要があります。
			</p>
		),
		usage: [
			"// cypress/e2e/my-page.cy.js",
			"const { A11yCoreBuilder } = require('@surea11y/cypress');",
			"",
			"it('has no accessibility violations', () => {",
			"  cy.visit('https://example.com/');",
			"",
			"  new A11yCoreBuilder()",
			"    .include('#main')            // optional -- call multiple times for multi-region scans",
			"    .exclude('.cookie-banner')    // optional",
			"    .withWcag('2.2', 'AA')         // the rules for WCAG 2.2's A and AA criteria",
			"    .disableRules(['meta-refresh-no-exceptions'])",
			"    .analyze()",
			"    .then((results) => {",
			"      const fails = results.checksResults.filter((r) => r.outcome === 'fail');",
			"      expect(fails).to.have.length(0);",
			"    });",
			"});",
		],
		note: (
			<p>
				ドライバーを使うほかのバインディングと違い、コンストラクターに
				<code>{"{ page }"}</code>
				／
				<code>{"{ browser }"}</code>
				／
				<code>{"{ driver }"}</code>
				の引数はありません。Cypressにはそのようなハンドルがないからです。
				<code>cy</code>
				はすべてのspecファイルで暗黙的に使え、それ自体が
				<em>ドライバー</em>
				です。
				<strong>
					<code>analyze()</code>
					が返すのはPromiseではなくCypressのchainableなので、
					<code>await</code>
					しないでください
				</strong>
				。例のように
				<code>.then()</code>
				を呼び出します。
			</p>
		),
		packs: (
			<p>
				<a href="/configuration/packs/">パック</a>はNodeで準備され、Cypressのテストはブラウザーで実行されます。そのため、Cypressの<code>.withPacks()</code>は各パックのモジュール名（パッケージ名、またはプロジェクトのルートからのパス）を受け取り、バインディングのプラグイン<code>@surea11y/cypress/plugin</code>がNodeでパックを準備します。<code>setupNodeEvents</code>から<code>surea11y(on, config)</code>の戻り値を返して登録してください。<code>{".options({ profile })"}</code>でパックのプロファイルを選びます。実行されなかったパックは<code>'pack-skipped'</code>のスキャンギャップとして報告されます。
			</p>
		),
		internals: {
			intro: webComponents,
			code: [
				"// cypress/support/e2e.js",
				"import { installInternalsHook } from '@surea11y/cypress';",
				"",
				"installInternalsHook();",
			],
			note: (
				<p>
					サポートファイルで一度呼び出せば、Cypressの
					<code>window:before:load</code>
					を通じてすべての訪問で実行されます。1回の訪問だけなら、
					<code>cy.visit()</code>
					に
					<code>{"{ onBeforeLoad: installInternalsHook }"}</code>
					として渡します。アプリのウィンドウの
					<code>eval</code>
					で実行されます。Cypressは既定でアプリのContent Security Policyを取り除くので、これで動作します。アプリ内のフレームには適用されません。
				</p>
			),
			caveat: hookCaveat("cypress"),
		},
		hooks: {
			intro: moreHooks,
			code: [
				"// cypress/support/e2e.js",
				"import { installListenerHook, installLiveRegionHook } from '@surea11y/cypress';",
				"",
				"installListenerHook();",
				"installLiveRegionHook();",
				"",
				"// in a spec",
				"cy.get('#save').click();",
				"A11yCoreBuilder.announcements().then((said) => {",
				"  expect(said.map((a) => a.text)).to.include('Saved');",
				"});",
			],
			note: (
				<p>
					internalsフックと同じく、サポートファイルですべての訪問をカバーでき、適用されるのはアプリ自身のウィンドウだけで、その中のフレームには適用されません。
					<code>announcements()</code>
					はアプリのウィンドウを読み、
					<code>.analyze()</code>
					と同じくchainableを返します。
				</p>
			),
			caveat: moreHooksCaveat("cypress"),
		},
		more: alsoAvailable("cypress", {
			logger: false,
			cypress: true,
			conditions: (
				<>
					幅は
					<code>cy.viewport()</code>
					で設定します。カラースキームにはChromium系のブラウザー（Chrome、Edge、Electron）が必要で、Firefoxでは
					<code>.analyze()</code>
					がスキャンの前に失敗します。
				</>
			),
		}),
		exampleHref: "https://github.com/SureA11y/cypress/blob/main/examples/basic-scan.cy.js",
	},

	playwright: {
		intro: (
			<p>
				<a href="https://playwright.dev/">Playwright</a>
				は、Microsoftが開発したクロスブラウザーのE2Eテストフレームワークで、Node.jsから実際のChromium、Firefox、WebKitのエンジンを操作します。surea11yは
				<a href="https://github.com/SureA11y/playwright"><code>@surea11y/playwright</code></a>
				バインディングで連携します。
			</p>
		),
		install: [
			"npm install @surea11y/core @surea11y/playwright playwright",
			"npx playwright install chromium",
		],
		installNote: (
			<p>
				2つ目のコマンドが重要です。どのテストも実際のブラウザーを起動しますが、
				<code>npm install</code>
				だけではブラウザーは取得されません。
			</p>
		),
		usage: [
			"const { chromium } = require('playwright');",
			"const { A11yCoreBuilder } = require('@surea11y/playwright');",
			"",
			"const browser = await chromium.launch();",
			"const page = await browser.newPage();",
			"await page.goto('https://example.com/');",
			"",
			"const results = await new A11yCoreBuilder({ page })",
			"  .include('#main')            // optional -- call multiple times for multi-region scans",
			"  .exclude('.cookie-banner')    // optional",
			"  .withWcag('2.2', 'AA')         // the rules for WCAG 2.2's A and AA criteria",
			"  .disableRules(['meta-refresh-no-exceptions'])",
			"  .analyze();",
			"",
			"console.log(results.checksResults.filter(r => r.outcome === 'fail'));",
			"await browser.close();",
		],
		note: (
			<p>
				Chromiumだけでなく、Playwrightの3つのエンジンすべてで動作します。実際のFirefoxとWebKitでの実行で検証済みです。
			</p>
		),
		internals: {
			intro: webComponents,
			code: [
				"const context = await browser.newContext();",
				"await A11yCoreBuilder.installInternalsHook(context); // before any page navigates",
				"const page = await context.newPage();",
				"await page.goto('https://example.com/');",
			],
			note: (
				<p>
					<code>page.goto()</code>
					の前に、ページかそのブラウザーコンテキストに対して呼び出してください。
					<code>addInitScript()</code>
					を通じて実行されるので、1回の呼び出しでページの、あるいはコンテキストが開くすべてのページの、すべてのフレームとナビゲーションがカバーされます。Chromium、Firefox、WebKitで動作します。
					<code>@playwright/test</code>
					では、
					<code>context</code>
					フィクスチャーに対する
					<code>beforeEach</code>
					で呼び出します。
				</p>
			),
			caveat: hookCaveat("playwright"),
		},
		hooks: {
			intro: moreHooks,
			code: [
				"const context = await browser.newContext();",
				"await A11yCoreBuilder.installListenerHook(context); // before any page navigates",
				"await A11yCoreBuilder.installLiveRegionHook(context);",
				"const page = await context.newPage();",
				"await page.goto('https://example.com/settings');",
				"await page.getByRole('button', { name: 'Save' }).click();",
				"",
				"const said = await A11yCoreBuilder.announcements(page);",
				"// [{ text: 'Saved', politeness: 'polite', ..., selector: '#status' }]",
			],
			note: (
				<p>
					どちらもinternalsフックと同じように、ページまたはそのブラウザーコンテキストに、ナビゲーションの前にインストールします。
					<code>@playwright/test</code>
					では、
					<code>context</code>
					フィクスチャーの
					<code>beforeEach</code>
					でインストールしてください。
				</p>
			),
			caveat: moreHooksCaveat("playwright"),
		},
		more: alsoAvailable("playwright", {
			conditions: (
				<>
					Chromium、Firefox、WebKitで動作します。
				</>
			),
		}),
		exampleHref: "https://github.com/SureA11y/playwright/blob/main/examples/basic-scan.js",
	},

	puppeteer: {
		intro: (
			<p>
				<a href="https://pptr.dev/">Puppeteer</a>
				は、DevToolsプロトコル経由でヘッドレスまたは通常のChrome/Chromiumを操作するNode.jsライブラリーです。ブラウザーの自動化とスクリプト実行のためのもので、テストによく使われますが、それ自体はテストフレームワークではありません。surea11yは
				<a href="https://github.com/SureA11y/puppeteer"><code>@surea11y/puppeteer</code></a>
				バインディングで連携します。
			</p>
		),
		install: ["npm install @surea11y/core @surea11y/puppeteer puppeteer"],
		installNote: (
			<p>
				Puppeteerは
				<code>npm install</code>
				の一部として専用のChromeをダウンロードします。Playwrightと違い、ブラウザーを別途インストールする手順はありません。
			</p>
		),
		usage: [
			"const puppeteer = require('puppeteer');",
			"const { A11yCoreBuilder } = require('@surea11y/puppeteer');",
			"",
			"const browser = await puppeteer.launch();",
			"const page = await browser.newPage();",
			"await page.goto('https://example.com/');",
			"",
			"const results = await new A11yCoreBuilder({ page })",
			"  .include('#main')            // optional -- call multiple times for multi-region scans",
			"  .exclude('.cookie-banner')    // optional",
			"  .withWcag('2.2', 'AA')         // the rules for WCAG 2.2's A and AA criteria",
			"  .disableRules(['meta-refresh-no-exceptions'])",
			"  .analyze();",
			"",
			"console.log(results.checksResults.filter(r => r.outcome === 'fail'));",
			"await browser.close();",
		],
		note: null,
		internals: {
			intro: webComponents,
			code: [
				"const page = await browser.newPage();",
				"await A11yCoreBuilder.installInternalsHook(page); // before goto",
				"await page.goto('https://example.com/');",
			],
			note: (
				<p>
					<code>page.goto()</code>
					の前に呼び出してください。
					<code>page.evaluateOnNewDocument()</code>
					を通じて実行されるので、1回の呼び出しでページが存在する間のフレームとナビゲーションがすべてカバーされます。ChromeとFirefoxで動作します。ページ自身が開いた新しいタブには適用されません。
				</p>
			),
			caveat: hookCaveat("puppeteer"),
		},
		hooks: {
			intro: moreHooks,
			code: [
				"const page = await browser.newPage();",
				"await A11yCoreBuilder.installListenerHook(page); // before goto",
				"await A11yCoreBuilder.installLiveRegionHook(page);",
				"await page.goto('https://example.com/settings');",
				"await page.click('#save');",
				"",
				"const said = await A11yCoreBuilder.announcements(page);",
				"// [{ text: 'Saved', politeness: 'polite', ..., selector: '#status' }]",
			],
			note: (
				<p>
					どちらもinternalsフックと同じように、
					<code>page.goto()</code>
					の前に
					<code>page.evaluateOnNewDocument()</code>
					でインストールします。
				</p>
			),
			caveat: moreHooksCaveat("puppeteer"),
		},
		more: alsoAvailable("puppeteer", {
			conditions: (
				<>
					Firefoxでは幅は使えますが、カラースキームにはDevToolsプロトコルが必要で、PuppeteerではChromeにしかないため、Firefoxでは
					<code>.analyze()</code>
					がスキャンの前に拒否されます。
				</>
			),
		}),
		exampleHref: "https://github.com/SureA11y/puppeteer/blob/main/examples/basic-scan.js",
	},

	selenium: {
		intro: (
			<p>
				<a href="https://www.selenium.dev/"><span lang="en">Selenium WebDriver</span></a>
				は、あらゆる言語から実際のブラウザーを操作するための昔からの標準です。クロスブラウザーの自動化ツールとして最も定着しており、E2Eテストによく使われます。surea11yは
				<a href="https://github.com/SureA11y/selenium"><code>@surea11y/selenium</code></a>
				バインディングで連携します。
			</p>
		),
		install: ["npm install @surea11y/core @surea11y/selenium selenium-webdriver"],
		installNote: (
			<p>
				<code>selenium-webdriver</code>
				にはSelenium Managerが同梱されており、初めてドライバーを作成するときに、対応する
				<code>chromedriver</code>
				を自動でダウンロードして管理します。Seleniumサーバーを別に用意する必要も、ドライバーを手動でインストールする必要もありません（Chrome自体は、あらかじめマシンにインストールしておいてください）。
			</p>
		),
		usage: [
			"const { Builder, Browser } = require('selenium-webdriver');",
			"const chrome = require('selenium-webdriver/chrome');",
			"const { A11yCoreBuilder } = require('@surea11y/selenium');",
			"",
			"const options = new chrome.Options().addArguments('--headless=new');",
			"const driver = await new Builder().forBrowser(Browser.CHROME).setChromeOptions(options).build();",
			"await driver.get('https://example.com/');",
			"",
			"const results = await new A11yCoreBuilder({ driver })",
			"  .include('#main')            // optional -- call multiple times for multi-region scans",
			"  .exclude('.cookie-banner')    // optional",
			"  .withWcag('2.2', 'AA')         // the rules for WCAG 2.2's A and AA criteria",
			"  .disableRules(['meta-refresh-no-exceptions'])",
			"  .analyze();",
			"",
			"console.log(results.checksResults.filter(r => r.outcome === 'fail'));",
			"await driver.quit();",
		],
		note: (
			<p>
				Puppeteer/Playwrightが
				<code>{"{ page }"}</code>
				を受け取るのに対し、このビルダーは
				<code>{"{ driver }"}</code>
				（Seleniumの
				<code>WebDriver</code>
				）を受け取ります。生成時の違いはこの1点だけで、それ以降はすべて同じです。
			</p>
		),
		internals: {
			intro: webComponents,
			code: [
				"const options = new chrome.Options().enableBidi(); // the webSocketUrl: true capability",
				"const driver = await new Builder().forBrowser(Browser.CHROME).setChromeOptions(options).build();",
				"",
				"await A11yCoreBuilder.installInternalsHook(driver); // 'bidi' (or 'cdp' without BiDi on Chrome)",
				"await driver.get('https://example.com/');",
			],
			note: (
				<p>
					<code>driver.get()</code>
					の前に呼び出してください。従来のWebDriverではページのスクリプトより前にスクリプトを実行できないため、フックはセッションがWebDriver BiDiに対応していればそれを使い（Chrome、Edge、Firefoxで、上の例のようにドライバーの作成時にBiDiを有効にした場合）、そうでなければChromeとEdgeでDevToolsプロトコルを使います。戻り値は
					<code>'bidi'</code>
					か
					<code>'cdp'</code>
					です。Safari、またはBiDiなしのFirefoxでの従来のセッションでは、呼び出しは拒否されます。
				</p>
			),
			caveat: hookCaveat("selenium"),
		},
		hooks: {
			intro: moreHooks,
			code: [
				"await A11yCoreBuilder.installListenerHook(driver); // before driver.get()",
				"await A11yCoreBuilder.installLiveRegionHook(driver);",
				"await driver.get('https://example.com/settings');",
				"await driver.findElement(By.css('#save')).click();",
				"",
				"const said = await A11yCoreBuilder.announcements(driver);",
				"// [{ text: 'Saved', politeness: 'polite', ..., selector: '#status' }]",
			],
			note: (
				<p>
					どちらもinternalsフックと同じように
					<code>driver.get()</code>
					の前にインストールします。セッションにWebDriver BiDiがあればそれを使い、なければChromeとEdgeでDevToolsプロトコルを使います。それぞれ
					<code>'bidi'</code>
					または
					<code>'cdp'</code>
					を返します。
					<code>By</code>
					は
					<code>selenium-webdriver</code>
					から取得します。
				</p>
			),
			caveat: moreHooksCaveat("selenium"),
		},
		more: alsoAvailable("selenium", {
			conditions: (
				<>
					ChromeとEdgeではどちらもDevToolsプロトコルで設定します。ほかのブラウザーでは幅はウィンドウのサイズを変え、カラースキームを指定すると
					<code>.analyze()</code>
					がスキャンの前に拒否されます。
				</>
			),
		}),
		exampleHref: "https://github.com/SureA11y/selenium/blob/main/examples/basic-scan.js",
	},

	webdriverio: {
		intro: (
			<p>
				<a href="https://webdriver.io/">WebdriverIO</a>
				は、WebDriverプロトコルの上に構築されたNode.jsのテスト自動化フレームワークで、E2Eテストとコンポーネントテストの両方に対応しています。surea11yは
				<a href="https://github.com/SureA11y/webdriverio"><code>@surea11y/webdriverio</code></a>
				バインディングで連携します。
			</p>
		),
		install: ["npm install @surea11y/core @surea11y/webdriverio webdriverio"],
		installNote: (
			<p>
				WebdriverIO v9は、初めてChromeを起動するときにローカルの
				<code>chromedriver</code>
				を自動で管理します。インストールしたばかりの状態で、そのまま実際のヘッドレスChromeを起動できます。
			</p>
		),
		usage: [
			"const { remote } = require('webdriverio');",
			"const { A11yCoreBuilder } = require('@surea11y/webdriverio');",
			"",
			"const browser = await remote({",
			"  capabilities: {",
			"    browserName: 'chrome',",
			"    'wdio:enforceWebDriverClassic': true,               // recommended -- see below",
			"    'goog:chromeOptions': { args: ['--headless=new'] }",
			"  }",
			"});",
			"await browser.url('https://example.com/');",
			"",
			"const results = await new A11yCoreBuilder({ browser })",
			"  .include('#main')            // optional -- call multiple times for multi-region scans",
			"  .exclude('.cookie-banner')    // optional",
			"  .withWcag('2.2', 'AA')         // the rules for WCAG 2.2's A and AA criteria",
			"  .disableRules(['meta-refresh-no-exceptions'])",
			"  .analyze();",
			"",
			"console.log(results.checksResults.filter(r => r.outcome === 'fail'));",
			"await browser.deleteSession();",
		],
		note: (
			<p>
				<strong>この用途では、BiDiではなく従来のWebDriverを強制してください。</strong>
				WebdriverIO v9はデフォルトでBiDiプロトコルを使います。多数の
				<code>browser.execute()</code>
				呼び出しを発行する長時間のセッション（スキャンがまさにそれです）は、テストでBiDi上では大きく性能が落ち、1回のスキャンの所要時間が約2秒から数分にまで伸びました。上の例のように
				<code>'wdio:enforceWebDriverClassic': true</code>
				で従来のWebDriverを強制すると、1回のスキャンあたり約150msで安定しました。
			</p>
		),
		internals: {
			intro: webComponents,
			code: [
				"await A11yCoreBuilder.installInternalsHook(browser); // 'bidi' or 'cdp'",
				"await browser.url('https://example.com/');",
			],
			note: (
				<p>
					<code>browser.url()</code>
					の前に呼び出してください。WDIOのテストランナーでは
					<code>before</code>
					フックで呼び出します。BiDiセッションでは
					<code>browser.addInitScript()</code>
					を、そうでなければChromeとEdgeでchromedriver経由のDevToolsプロトコルを使います。上で推奨している従来のセッションもこれでカバーされます。FirefoxまたはSafariでの従来のセッションでは、呼び出しは拒否されます。
				</p>
			),
			caveat: hookCaveat("webdriverio"),
		},
		hooks: {
			intro: moreHooks,
			code: [
				"await A11yCoreBuilder.installListenerHook(browser); // before browser.url()",
				"await A11yCoreBuilder.installLiveRegionHook(browser);",
				"await browser.url('https://example.com/settings');",
				"await $('#save').click();",
				"",
				"const said = await A11yCoreBuilder.announcements(browser);",
				"// [{ text: 'Saved', politeness: 'polite', ..., selector: '#status' }]",
			],
			note: (
				<p>
					どちらもinternalsフックと同じセッションで、
					<code>browser.url()</code>
					の前に（WDIOのテストランナーでは
					<code>before</code>
					フックで）インストールし、
					<code>'bidi'</code>
					または
					<code>'cdp'</code>
					を返します。
				</p>
			),
			caveat: moreHooksCaveat("webdriverio"),
		},
		more: alsoAvailable("webdriverio", {
			conditions: (
				<>
					ChromeとEdgeでは、クラシックとBiDiのどちらのセッションでもDevToolsプロトコルで設定します。ほかのブラウザーでは幅はウィンドウのサイズを変え、カラースキームを指定すると
					<code>.analyze()</code>
					がスキャンの前に拒否されます。
				</>
			),
		}),
		exampleHref: "https://github.com/SureA11y/webdriverio/blob/main/examples/basic-scan.js",
	},
};
