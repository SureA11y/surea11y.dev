import React from "react";

export function HelpContent() {
	return (
		<>
			<p>
				Hier landen zwei Arten von Fragen. „Warum hat die Engine das getan?“ beantwortet die FAQ.
				„Was wird sie nie tun?“ beantworten die Bekannten Einschränkungen genauso direkt, bevor Sie
				es auf die harte Tour herausfinden.
			</p>

			<h2>FAQ</h2>
			<p>
				Die häufigsten Fragen, klar beantwortet. Eine Viertelstunde hier erspart den Großteil der
				Fehlersuche, die man sonst ohnehin macht. Darunter:
			</p>
			<ul>
				<li>warum eine Auswahl von Tags und Regel-IDs keine Regel ausführen und trotzdem ohne Befunde aussehen kann;</li>
				<li>warum jedes WCAG-Kriterium <code>cantTell</code> lautet, auch wenn jede Prüfung <code>pass</code> ergab;</li>
				<li>warum eine Web Component <code>cantTell</code> zurückgibt;</li>
				<li>warum manche Regeln unter jsdom oder in einem Frame <code>notApplicable</code> sind;</li>
				<li>was sich nach einem Upgrade an Ihren Ergebnissen ändert.</li>
			</ul>
			<p>
				Siehe <a href="/help/faq/">FAQ</a>.
			</p>

			<h2>Bekannte Einschränkungen</h2>
			<p>
				Die bekannten Grenzen der Engine, vorab benannt. Sie zu kennen, ist das, was Ihnen erlaubt,
				den übrigen Ergebnissen zu vertrauen. Zu jeder steht, was Sie tun können:
			</p>
			<ul>
				<li>was ein Scan eines einzigen Seitenzustands nicht sehen kann;</li>
				<li>was davon abhängt, wo Sie ihn ausführen: jsdom, ein Browser, die eigenen Skripte der Seite;</li>
				<li>was sie nicht errät, weil eine falsche Vermutung schlimmer wäre als ein ehrliches <code>cantTell</code>.</li>
			</ul>
			<p>
				Siehe <a href="/help/known-limitations/">Bekannte Einschränkungen</a>.
			</p>
		</>
	);
}
