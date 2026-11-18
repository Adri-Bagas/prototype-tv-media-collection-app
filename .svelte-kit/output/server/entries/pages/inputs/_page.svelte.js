import { n as attr_style, s as ensure_array_like } from "../../../chunks/server.js";
import { t as app } from "../../../chunks/app.svelte.js";
import { s as inputs } from "../../../chunks/content.js";
import { t as SectionTitle } from "../../../chunks/SectionTitle.js";
import { t as SourceRow } from "../../../chunks/SourceRow.js";
// src/routes/inputs/+page.svelte
function _page($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		$$renderer.push(`<main class="main scroller"${attr_style("", { gap: "14px" })}>`);
		SectionTitle($$renderer, { title: "Inputs" });
		$$renderer.push(`<!----> <!--[-->`);
		const each_array = ensure_array_like(inputs);
		for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
			let i = each_array[$$index];
			SourceRow($$renderer, {
				title: i.title,
				meta: i.meta,
				icon: i.icon,
				active: i.status === "active",
				onclick: () => app.toast(`${i.title} · ${i.status}`)
			});
		}
		$$renderer.push(`<!--]--> <p class="muted">Long-press OK to rename a source.</p></main>`);
	});
}
export { _page as default };

//# sourceMappingURL=_page.svelte.js.map