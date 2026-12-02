/* Rule pages: a "Copy ID" button beside the rule id. Without JavaScript the
   button stays hidden and the id is plain, selectable text. */
for (const button of document.querySelectorAll<HTMLButtonElement>("[data-copy-id]")) {
	if (!navigator.clipboard) continue;
	const label = button.textContent ?? "";
	const copied = button.dataset.copiedLabel ?? label;
	// Announced politely; the button's own name stays "Copy ID".
	const status = document.createElement("span");
	status.className = "visually-hidden";
	status.setAttribute("role", "status");
	button.after(status);
	let timer: number | undefined;
	button.hidden = false;
	button.addEventListener("click", async () => {
		try {
			await navigator.clipboard.writeText(button.dataset.copyId ?? "");
		} catch {
			return;
		}
		status.textContent = copied;
		button.textContent = copied;
		window.clearTimeout(timer);
		timer = window.setTimeout(() => {
			button.textContent = label;
			status.textContent = "";
		}, 2000);
	});
}
