import { a as derived, g as escape_html, n as attr_style, s as ensure_array_like } from "../../../chunks/server.js";
import { t as albums } from "../../../chunks/content.js";
import { t as SectionTitle } from "../../../chunks/SectionTitle.js";
import { n as X, t as SearchBar } from "../../../chunks/SearchBar.js";
import { t as ThumbTile } from "../../../chunks/ThumbTile.js";
import { t as Play } from "../../../chunks/play.js";
import { t as Chevron_left } from "../../../chunks/chevron-left.js";
import { t as Chevron_right } from "../../../chunks/chevron-right.js";
// src/routes/photos/+page.svelte
function _page($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let q = "";
		let viewer = -1;
		const all = derived(() => albums.filter((a) => a.title.toLowerCase().includes(q.toLowerCase())));
		const current = derived(() => viewer >= 0 ? all()[viewer % all().length] : null);
		let $$settled = true;
		let $$inner_renderer;
		function $$render_inner($$renderer) {
			$$renderer.push(`<main class="main scroller"><div class="top svelte-1pgek9m">`);
			SearchBar($$renderer, {
				placeholder: "Search photos…",
				width: 560,
				get value() {
					return q;
				},
				set value($$value) {
					q = $$value;
					$$settled = false;
				}
			});
			$$renderer.push(`<!----></div> `);
			SectionTitle($$renderer, {
				title: "Albums",
				count: "4"
			});
			$$renderer.push(`<!----> <div class="row"><!--[-->`);
			const each_array = ensure_array_like(all().slice(0, 3));
			for (let i = 0, $$length = each_array.length; i < $$length; i++) {
				let a = each_array[i];
				ThumbTile($$renderer, {
					title: a.title,
					img: a.img,
					onclick: () => viewer = i
				});
			}
			$$renderer.push(`<!--]--></div> `);
			SectionTitle($$renderer, { title: "Timeline" });
			$$renderer.push(`<!----> <div class="row"><!--[-->`);
			const each_array_1 = ensure_array_like(all().slice(3, 6));
			for (let i = 0, $$length = each_array_1.length; i < $$length; i++) {
				let a = each_array_1[i];
				ThumbTile($$renderer, {
					title: a.title,
					img: a.img,
					onclick: () => viewer = i + 3
				});
			}
			$$renderer.push(`<!--]--></div> <button class="slide svelte-1pgek9m" data-nav="">`);
			Play($$renderer, { size: 20 });
			$$renderer.push(`<!----> Slideshow</button> `);
			if (current()) {
				$$renderer.push(`<!--[0--><div class="viewer svelte-1pgek9m" data-modal="" role="dialog" aria-label="Photo slideshow"><div class="frame svelte-1pgek9m"${attr_style("", { "background-image": `url(${current().img})` })}></div> <div class="vbar svelte-1pgek9m"><button class="vbtn svelte-1pgek9m" data-nav="" aria-label="Previous photo">`);
				Chevron_left($$renderer, { size: 30 });
				$$renderer.push(`<!----></button> <span class="cap display svelte-1pgek9m">${escape_html(current().title)}</span> <button class="vbtn svelte-1pgek9m" data-nav="" aria-label="Next photo">`);
				Chevron_right($$renderer, { size: 30 });
				$$renderer.push(`<!----></button> <button class="vbtn svelte-1pgek9m" data-nav="" aria-label="Close slideshow">`);
				X($$renderer, { size: 28 });
				$$renderer.push(`<!----></button></div></div>`);
			} else $$renderer.push("<!--[-1-->");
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