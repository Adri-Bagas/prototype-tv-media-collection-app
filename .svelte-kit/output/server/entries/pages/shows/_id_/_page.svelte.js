import { a as derived, g as escape_html, n as attr_style, s as ensure_array_like } from "../../../../chunks/server.js";
import { t as page } from "../../../../chunks/state.js";
import { o as episodes, r as byId } from "../../../../chunks/content.js";
import { t as SourceRow } from "../../../../chunks/SourceRow.js";
// src/routes/shows/[id]/+page.svelte
function _page($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		const show = derived(() => byId(page.params.id ?? "") ?? byId("harbor-lights"));
		$$renderer.push(`<main class="main scroller"${attr_style("", { gap: "14px" })}><h1 class="display svelte-1mhr431">${escape_html(show().title)}</h1> <p class="muted svelte-1mhr431">${escape_html(show().meta)} · ${escape_html(show().genre)} · ${escape_html(show().duration)}</p> <!--[-->`);
		const each_array = ensure_array_like(episodes);
		for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
			let ep = each_array[$$index];
			SourceRow($$renderer, {
				title: `${ep.code}  ${ep.title}`,
				meta: `${ep.length} · ${ep.desc}`,
				icon: "play",
				href: `/playback/${show().id}`
			});
		}
		$$renderer.push(`<!--]--></main>`);
	});
}
export { _page as default };

//# sourceMappingURL=_page.svelte.js.map