import { a as derived, s as ensure_array_like } from "../../../chunks/server.js";
import { g as tracks, l as music } from "../../../chunks/content.js";
import { t as SectionTitle } from "../../../chunks/SectionTitle.js";
import { t as SearchBar } from "../../../chunks/SearchBar.js";
import { t as Chip } from "../../../chunks/Chip.js";
import { t as PosterTile } from "../../../chunks/PosterTile.js";
import { t as SourceRow } from "../../../chunks/SourceRow.js";
// src/routes/music/+page.svelte
function _page($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		const chips = [
			"All",
			"Artists",
			"Albums",
			"Playlists"
		];
		let q = "";
		let chip = "All";
		const artists = derived(() => music.filter((m) => m.title.toLowerCase().includes(q.toLowerCase()) && chip !== "Playlists"));
		let $$settled = true;
		let $$inner_renderer;
		function $$render_inner($$renderer) {
			$$renderer.push(`<main class="main scroller"><div class="top svelte-1d376ng">`);
			SearchBar($$renderer, {
				placeholder: "Search music…",
				width: 560,
				get value() {
					return q;
				},
				set value($$value) {
					q = $$value;
					$$settled = false;
				}
			});
			$$renderer.push(`<!----></div> <div class="chips svelte-1d376ng"><!--[-->`);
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
				title: "Artists",
				count: "9"
			});
			$$renderer.push(`<!----> <div class="row"><!--[-->`);
			const each_array_1 = ensure_array_like(artists());
			for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
				let a = each_array_1[$$index_1];
				PosterTile($$renderer, {
					item: a,
					compact: true
				});
			}
			$$renderer.push(`<!--]--></div> `);
			SectionTitle($$renderer, { title: "Recently played" });
			$$renderer.push(`<!----> <!--[-->`);
			const each_array_2 = ensure_array_like(tracks);
			for (let $$index_2 = 0, $$length = each_array_2.length; $$index_2 < $$length; $$index_2++) {
				let t = each_array_2[$$index_2];
				SourceRow($$renderer, {
					title: t.title,
					meta: t.meta,
					icon: "music",
					href: "/playback/jazz-archive"
				});
			}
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