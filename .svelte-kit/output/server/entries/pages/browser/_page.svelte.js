import { n as attr_style, s as ensure_array_like } from "../../../chunks/server.js";
import { t as app } from "../../../chunks/app.svelte.js";
import { t as SectionTitle } from "../../../chunks/SectionTitle.js";
import { t as Chip } from "../../../chunks/Chip.js";
import { t as SearchBar } from "../../../chunks/SearchBar.js";
import { t as SourceRow } from "../../../chunks/SourceRow.js";
// src/routes/browser/+page.svelte
function _page($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let tab = "Guide";
		let url = "";
		function go(value) {
			if (!value.trim()) return;
			app.toast(`Opening ${value.trim()}…`);
		}
		let $$settled = true;
		let $$inner_renderer;
		function $$render_inner($$renderer) {
			$$renderer.push(`<main class="main scroller"${attr_style("", { gap: "14px" })}><div class="tabs svelte-137v58f">`);
			Chip($$renderer, {
				label: "Guide",
				active: tab === "Guide",
				onclick: () => tab = "Guide"
			});
			$$renderer.push(`<!----> `);
			Chip($$renderer, {
				label: "New tab",
				active: tab === "New tab",
				onclick: () => tab = "New tab"
			});
			$$renderer.push(`<!----></div> `);
			SearchBar($$renderer, {
				placeholder: "Type address…",
				width: 1120,
				onsubmit: go,
				get value() {
					return url;
				},
				set value($$value) {
					url = $$value;
					$$settled = false;
				}
			});
			$$renderer.push(`<!----> `);
			SectionTitle($$renderer, { title: "Bookmarks" });
			$$renderer.push(`<!----> <!--[-->`);
			const each_array = ensure_array_like(app.bookmarks);
			for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
				let b = each_array[$$index];
				SourceRow($$renderer, {
					title: b.title,
					meta: b.meta,
					icon: "globe",
					onclick: () => app.toast(`Opening ${b.url}`)
				});
			}
			$$renderer.push(`<!--]--> <p class="muted">Browse with the arrow keys; OK opens, BACK returns.</p></main>`);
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