import { g as escape_html } from "./server.js";
// src/lib/components/SectionTitle.svelte
function SectionTitle($$renderer, $$props) {
	let { title, count = "", action = "" } = $$props;
	$$renderer.push(`<div class="title-row svelte-1kuar01"><h2 class="display svelte-1kuar01">${escape_html(title)}</h2> `);
	if (count) $$renderer.push(`<!--[0--><span class="count mono svelte-1kuar01">${escape_html(count)}</span>`);
	else $$renderer.push("<!--[-1-->");
	$$renderer.push(`<!--]--> <span class="spacer"></span> `);
	if (action) $$renderer.push(`<!--[0--><span class="action svelte-1kuar01">${escape_html(action)}</span>`);
	else $$renderer.push("<!--[-1-->");
	$$renderer.push(`<!--]--></div>`);
}
export { SectionTitle as t };

//# sourceMappingURL=SectionTitle.js.map