import { g as escape_html, n as attr_style, s as ensure_array_like } from "../../../chunks/server.js";
import { t as app } from "../../../chunks/app.svelte.js";
import { h as stats } from "../../../chunks/content.js";
import { t as SectionTitle } from "../../../chunks/SectionTitle.js";
import { t as SourceRow } from "../../../chunks/SourceRow.js";
// src/routes/stats/+page.svelte
function _page($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		$$renderer.push(`<main class="main scroller"${attr_style("", { gap: "14px" })}>`);
		SectionTitle($$renderer, { title: "Weekly recap" });
		$$renderer.push(`<!----> <div class="hero svelte-16pwk6k"><p class="v display svelte-16pwk6k">${escape_html(stats.week)}</p> <p class="d svelte-16pwk6k">${escape_html(stats.delta)}</p></div> <div class="chart svelte-16pwk6k"><p class="h svelte-16pwk6k">Hours per day</p> <div class="bars svelte-16pwk6k"><!--[-->`);
		const each_array = ensure_array_like(stats.bars);
		for (let i = 0, $$length = each_array.length; i < $$length; i++) {
			let b = each_array[i];
			$$renderer.push(`<span class="bar svelte-16pwk6k"${attr_style("", { height: `${b.h}px` })}></span>`);
		}
		$$renderer.push(`<!--]--></div></div> <p class="label svelte-16pwk6k">Top genres</p> <!--[-->`);
		const each_array_1 = ensure_array_like(stats.genres);
		for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
			let g = each_array_1[$$index_1];
			SourceRow($$renderer, {
				title: g.title,
				meta: g.meta,
				icon: "tag",
				onclick: () => app.toast(`${g.title} · ${g.meta}`)
			});
		}
		$$renderer.push(`<!--]--></main>`);
	});
}
export { _page as default };

//# sourceMappingURL=_page.svelte.js.map