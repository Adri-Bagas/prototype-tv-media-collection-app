import { a as derived, g as escape_html, s as ensure_array_like } from "../../../chunks/server.js";
import { c as movies, f as shows, l as music } from "../../../chunks/content.js";
import { t as SearchBar } from "../../../chunks/SearchBar.js";
import { t as ThumbTile } from "../../../chunks/ThumbTile.js";
// src/routes/search/+page.svelte
function _page($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let q = "";
		const pool = [
			...movies,
			...shows,
			...music
		];
		const hits = derived(() => q.trim() ? pool.filter((m) => m.title.toLowerCase().includes(q.trim().toLowerCase())) : pool.slice(0, 6));
		const movieHits = derived(() => hits().filter((m) => m.kind === "movie").slice(0, 3));
		const otherHits = derived(() => hits().filter((m) => m.kind !== "movie").slice(0, 3));
		let $$settled = true;
		let $$inner_renderer;
		function $$render_inner($$renderer) {
			$$renderer.push(`<main class="main scroller"><div class="top svelte-e12qt1">`);
			SearchBar($$renderer, {
				placeholder: "Type to search…",
				width: 1120,
				get value() {
					return q;
				},
				set value($$value) {
					q = $$value;
					$$settled = false;
				}
			});
			$$renderer.push(`<!----></div> <p class="keys mono svelte-e12qt1">A B C D E F G H I J K L M N O P Q R S T U V W X Y Z 0-9</p> `);
			if (movieHits().length) {
				$$renderer.push(`<!--[0--><p class="cat svelte-e12qt1">Movies (${escape_html(movieHits().length)})</p> <div class="row"><!--[-->`);
				const each_array = ensure_array_like(movieHits());
				for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
					let m = each_array[$$index];
					ThumbTile($$renderer, {
						title: m.title,
						img: m.img,
						picHeight: 120,
						href: `/media/${m.id}`
					});
				}
				$$renderer.push(`<!--]--></div>`);
			} else $$renderer.push("<!--[-1-->");
			$$renderer.push(`<!--]--> `);
			if (otherHits().length) {
				$$renderer.push(`<!--[0--><p class="cat svelte-e12qt1">Shows and more (${escape_html(otherHits().length)})</p> <div class="row"><!--[-->`);
				const each_array_1 = ensure_array_like(otherHits());
				for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
					let m = each_array_1[$$index_1];
					ThumbTile($$renderer, {
						title: m.title,
						img: m.img,
						picHeight: 120,
						href: `/media/${m.id}`
					});
				}
				$$renderer.push(`<!--]--></div>`);
			} else $$renderer.push("<!--[-1-->");
			$$renderer.push(`<!--]--> `);
			if (!hits().length) $$renderer.push(`<!--[0--><p class="muted">Nothing found for “${escape_html(q)}”. Try another title.</p>`);
			else $$renderer.push("<!--[-1-->");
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