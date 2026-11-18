import { a as derived, g as escape_html, n as attr_style, s as ensure_array_like } from "../../../chunks/server.js";
import { c as movies } from "../../../chunks/content.js";
import { t as SectionTitle } from "../../../chunks/SectionTitle.js";
import { t as SearchBar } from "../../../chunks/SearchBar.js";
import { t as Chip } from "../../../chunks/Chip.js";
import { t as PosterTile } from "../../../chunks/PosterTile.js";
// src/routes/movies/+page.svelte
function _page($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		const chips = [
			"All",
			"Action",
			"Drama",
			"Comedy",
			"New",
			"Collections"
		];
		let q = "";
		let chip = "All";
		const list = derived(() => movies.filter((m) => m.title.toLowerCase().includes(q.toLowerCase()) && (chip === "All" || (m.tags ?? []).includes(chip))));
		let $$settled = true;
		let $$inner_renderer;
		function $$render_inner($$renderer) {
			$$renderer.push(`<main class="main scroller"${attr_style("", { gap: "16px" })}><div class="top svelte-1kw5pk2">`);
			SearchBar($$renderer, {
				placeholder: "Search movies…",
				width: 560,
				get value() {
					return q;
				},
				set value($$value) {
					q = $$value;
					$$settled = false;
				}
			});
			$$renderer.push(`<!----></div> <div class="chips svelte-1kw5pk2"><!--[-->`);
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
			SectionTitle($$renderer, {
				title: "Movies",
				count: String(list().length)
			});
			$$renderer.push(`<!----> `);
			if (list().length) {
				$$renderer.push(`<!--[0--><div class="grid svelte-1kw5pk2"><!--[-->`);
				const each_array_1 = ensure_array_like(list());
				for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
					let m = each_array_1[$$index_1];
					PosterTile($$renderer, { item: m });
				}
				$$renderer.push(`<!--]--></div>`);
			} else $$renderer.push(`<!--[-1--><p class="muted">No movies match “${escape_html(q)}”.</p>`);
			$$renderer.push(`<!--]--></main>`);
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