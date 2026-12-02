import React from "react";

export function ConfigurationContent() {
	return (
		<>
			<p>
				Cada runner toma el mismo objeto <code>engineOptions</code> plano. No hay archivo de
				configuración que mantener ni un conjunto de flags propio de la CLI que sincronizar: la
				CLI y cada integración construyen ese objeto a partir de sus propios flags o métodos. Lo
				que aprendas aquí sirve en cualquier sitio donde ejecutes un análisis.
			</p>

			<h2>Opciones del motor</h2>
			<p>
				Limita un análisis a aquello de lo que respondes, ni más ni menos. Las opciones del motor
				te permiten:
			</p>
			<ul>
				<li>elegir las reglas por versión y nivel de WCAG, por un perfil como <code>wcag21-aa</code>, por id o por etiqueta;</li>
				<li>juzgar un análisis con varios perfiles a la vez, como WCAG junto a WAI-ARIA o tu propia política;</li>
				<li>ejecutar solo unas pocas comprobaciones y obtener igualmente los criterios de WCAG a los que pertenecen;</li>
				<li>dejar fuera widgets ruidosos, para todas las reglas o para una;</li>
				<li>ajustar las comprobaciones de contraste para una persona que revisa o para una puerta de CI desatendida;</li>
				<li>mantener una página pesada dentro de un límite de tiempo de CI, y un defecto repetido en cada fila de una tabla en un resultado legible.</li>
			</ul>
			<p>
				Los perfiles EN 301 549 de core siguen funcionando, pero están obsoletos: esa norma viene
				ahora como <a href="/configuration/packs/#en-301-549-pack">un pack</a>. El perfil Section
				508, que es WCAG 2.0 AA con otro nombre, deja paso a <code>wcag20-aa</code>. Consulta{" "}
				<a href="/configuration/engine-options/">Opciones del motor</a> para la referencia completa.
			</p>

			<h2>Packs</h2>
			<p>
				Prueba contra más que WCAG sin bifurcar el motor. Un pack trae un estándar nacional, la
				política de accesibilidad de tu organización o unas cuantas reglas propias, y el motor lo
				ejecuta igual que sus propias reglas:
			</p>
			<ul>
				<li>sus perfiles eligen qué se ejecuta, y sus elementos de lista de comprobación devuelven un resultado cada uno;</li>
				<li>todos los informes los muestran junto a los criterios de WCAG;</li>
				<li>el mismo pack funciona desde Node, cada integración, los test matchers y la CLI;</li>
				<li><code>npx surea11y-pack new</code> genera uno que pasa sus propias pruebas tal cual.</li>
			</ul>
			<p>
				Hay dos listos para instalar: EN 301 549, y WAI-ARIA 1.2, que falla lo que WAI-ARIA exige
				donde WCAG solo pregunta. Consulta <a href="/configuration/packs/">Packs</a> para usar uno
				o escribir el tuyo.
			</p>

			<h2>Integración con CI</h2>
			<p>
				Lleva una puerta de accesibilidad a tu pipeline sin escribirla desde cero. Plantillas
				listas para pegar que:
			</p>
			<ul>
				<li>condicionan una compilación al código de salida de la CLI (GitHub Actions, Bitbucket Pipelines);</li>
				<li>aceptan con una baseline los problemas que un sitio ya tiene, para que solo fallen los nuevos;</li>
				<li>envían SARIF a GitHub Code Scanning, donde tu equipo ya mira;</li>
				<li>ponen los resultados en las vistas de pruebas de GitLab y Azure DevOps como JUnit.</li>
			</ul>
			<p>
				Consulta <a href="/configuration/ci-integration/">Integración con CI</a> para las
				plantillas completas.
			</p>

			<h2>Locales</h2>
			<p>
				Da a tu equipo hallazgos en el idioma que lee más rápido. Los títulos de las reglas, los
				mensajes, los pasos de «Cómo comprobarlo» y los procedimientos de prueba están en inglés,
				francés, alemán, español y japonés. Una cadena que falta recurre al inglés, nunca queda en
				blanco, y cada resultado indica qué locale usó. Consulta{" "}
				<a href="/configuration/locales/">Locales</a> para ver la cobertura y cómo aportar tu propio
				diccionario.
			</p>
		</>
	);
}
