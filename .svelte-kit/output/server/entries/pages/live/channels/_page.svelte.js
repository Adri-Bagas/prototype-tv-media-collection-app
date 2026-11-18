import { a as derived, f as attr, g as escape_html, n as attr_style, s as ensure_array_like, t as attr_class } from "../../../../chunks/server.js";
import "../../../../chunks/navigation.js";
import { i as channels } from "../../../../chunks/content.js";
import { t as SectionTitle } from "../../../../chunks/SectionTitle.js";
import { t as Chip } from "../../../../chunks/Chip.js";
import { t as SearchBar } from "../../../../chunks/SearchBar.js";
// src/routes/live/channels/+page.svelte
function _page($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		const chips = [
			"All",
			"Favorites",
			"Recent"
		];
		let chip = "All";
		let q = "";
		const list = derived(() => channels.filter((c) => (chip === "All" || chip === "Favorites" && c.live || chip === "Recent") && c.title.toLowerCase().includes(q.toLowerCase())));
		let $$settled = true;
		let $$inner_renderer;
		function $$render_inner($$renderer) {
			$$renderer.push(`<main class="main"${attr_style("", { gap: "16px" })}>`);
			SectionTitle($$renderer, {
				title: "Channels",
				count: "12"
			});
			$$renderer.push(`<!----> <div class="chips svelte-rkaghs"><!--[-->`);
			const each_array = ensure_array_like(chips);
			for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
				let c = each_array[$$index];
				Chip($$renderer, {
					label: c,
					active: chip === c,
					onclick: () => chip = c
				});
			}
			$$renderer.push(`<!--]--></div> `);
			SearchBar($$renderer, {
				placeholder: "Search channels…",
				width: 560,
				get value() {
					return q;
				},
				set value($$value) {
					q = $$value;
					$$settled = false;
				}
			});
			$$renderer.push(`<!----> <!--[-->`);
			const each_array_1 = ensure_array_like(list());
			for (let i = 0, $$length = each_array_1.length; i < $$length; i++) {
				let c = each_array_1[i];
				$$renderer.push(`<a${attr_class("ch svelte-rkaghs", void 0, { "first": i === 0 })} data-nav="" href="/live"${attr("aria-label", `Channel ${c.number}, ${c.title}`)}><span class="n mono svelte-rkaghs">${escape_html(c.number)}</span> <span class="tx svelte-rkaghs"><span class="h svelte-rkaghs">${escape_html(c.title)}</span> <span class="d svelte-rkaghs">${escape_html(c.meta)}</span></span></a>`);
			}
			$$renderer.push(`<!--]--> <button class="to-guide svelte-rkaghs" data-nav="">Open the guide</button></main>`);
		}
		do {
			$$settled = true;
			$$inner_renderer = $$renderer.copy();
			$$render_inner($$inner_renderer);
		} while (!$$settled);
		$$renderer.subsume($$inner_renderer);
	});
}
export { _page as default };

//# sourceMappingURL=_page.svelte.js.map