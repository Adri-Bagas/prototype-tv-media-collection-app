import { n as attr_style, s as ensure_array_like } from "../../../chunks/server.js";
import { t as app } from "../../../chunks/app.svelte.js";
import { p as sources } from "../../../chunks/content.js";
import { t as SectionTitle } from "../../../chunks/SectionTitle.js";
import { t as SourceRow } from "../../../chunks/SourceRow.js";
// src/routes/sources/+page.svelte
function _page($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		$$renderer.push(`<main class="main"${attr_style("", { gap: "16px" })}>`);
		SectionTitle($$renderer, {
			title: "Media sources",
			count: String(sources.length)
		});
		$$renderer.push(`<!----> <!--[-->`);
		const each_array = ensure_array_like(sources);
		for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
			let s = each_array[$$index];
			SourceRow($$renderer, {
				title: s.title,
				meta: s.meta,
				icon: s.icon,
				onclick: () => app.toast(`Scanning ${s.title}…`)
			});
		}
		$$renderer.push(`<!--]--> <p class="muted">Last scanned 2 hours ago</p></main>`);
	});
}
export { _page as default };

//# sourceMappingURL=_page.svelte.js.map