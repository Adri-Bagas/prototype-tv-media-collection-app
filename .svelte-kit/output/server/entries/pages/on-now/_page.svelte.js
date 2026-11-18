import { f as attr, g as escape_html, n as attr_style, s as ensure_array_like } from "../../../chunks/server.js";
import { u as onNow } from "../../../chunks/content.js";
import { t as SectionTitle } from "../../../chunks/SectionTitle.js";
import { t as SourceRow } from "../../../chunks/SourceRow.js";
import { t as Pause } from "../../../chunks/pause.js";
// src/routes/on-now/+page.svelte
function _page($$renderer) {
	$$renderer.push(`<main class="main spread svelte-1c7zrat"><div class="top svelte-1c7zrat">`);
	SectionTitle($$renderer, {
		title: "On now",
		count: "Tonight"
	});
	$$renderer.push(`<!----> <!--[-->`);
	const each_array = ensure_array_like(onNow);
	for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
		let live = each_array[$$index];
		$$renderer.push(`<a class="live svelte-1c7zrat" data-nav=""${attr("href", `/media/${live.id}`)}${attr("aria-label", live.title)}><span class="art svelte-1c7zrat"${attr_style("", { "background-image": `url(${live.img})` })}></span> <span class="tx svelte-1c7zrat"><span class="pill onair svelte-1c7zrat">LIVE</span> <span class="h svelte-1c7zrat">${escape_html(live.title)}</span> <span class="d svelte-1c7zrat">${escape_html(live.meta)}</span></span></a>`);
	}
	$$renderer.push(`<!--]--> `);
	SourceRow($$renderer, {
		title: "Dune Part Two",
		meta: "Resume  42:18",
		icon: "play",
		onclick: () => {}
	});
	$$renderer.push(`<!----></div> <div class="mini svelte-1c7zrat">`);
	Pause($$renderer, {
		size: 26,
		class: "eq"
	});
	$$renderer.push(`<!----> <div class="mintx svelte-1c7zrat"><span class="h svelte-1c7zrat">Evening News · CH 04</span> <span class="bar svelte-1c7zrat"><span class="fill svelte-1c7zrat"></span></span></div> <span class="mono time svelte-1c7zrat">19:24</span></div></main>`);
}
export { _page as default };

//# sourceMappingURL=_page.svelte.js.map