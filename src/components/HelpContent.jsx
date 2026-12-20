import React from "react";

export function HelpContent() {
	return (
		<>
			<p>
				Two kinds of question land here. "Why did the engine do that?" is answered in the FAQ.
				"What will it never do?" is answered just as directly in Known limitations, before you find
				out the hard way.
			</p>

			<h2>FAQ</h2>
			<p>
				The questions that come up most, answered plainly. Fifteen minutes here saves most of the
				debugging people end up doing anyway. Among them:
			</p>
			<ul>
				<li>why a selection of tags and rule ids can run no rule and still look clean;</li>
				<li>why each WCAG criterion reads <code>cantTell</code> even when every check passed;</li>
				<li>why a web component comes back <code>cantTell</code>;</li>
				<li>why some rules are <code>notApplicable</code> under jsdom or in a frame;</li>
				<li>what changes in your results after an upgrade.</li>
			</ul>
			<p>
				See <a href="/help/faq/">FAQ</a>.
			</p>

			<h2>Known limitations</h2>
			<p>
				The engine's known boundaries, named up front. Knowing where it can't be sure is what lets
				you trust the rest of the results. Each comes with what to do about it:
			</p>
			<ul>
				<li>what one scan of one page state can't see;</li>
				<li>what depends on where you run it: jsdom, a browser, the page's own scripts;</li>
				<li>what it won't guess at, because a wrong guess would be worse than an honest <code>cantTell</code>.</li>
			</ul>
			<p>
				See <a href="/help/known-limitations/">Known limitations</a>.
			</p>
		</>
	);
}
