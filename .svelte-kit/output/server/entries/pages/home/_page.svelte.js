import { a as derived, g as escape_html, n as attr_style, s as ensure_array_like, t as attr_class } from "../../../chunks/server.js";
import "../../../chunks/navigation.js";
import { t as app } from "../../../chunks/app.svelte.js";
import { r as byId } from "../../../chunks/content.js";
import { t as SectionTitle } from "../../../chunks/SectionTitle.js";
import { t as PosterTile } from "../../../chunks/PosterTile.js";
import { t as Chevron_left } from "../../../chunks/chevron-left.js";
import { t as Chevron_right } from "../../../chunks/chevron-right.js";
import { t as Play } from "../../../chunks/play.js";
import { t as Plus } from "../../../chunks/plus.js";
import { t as Check } from "../../../chunks/check.js";
// src/routes/home/+page.svelte
function _page($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		const slides = [
			{
				img: "/media/m01.jpg",
				title: "Premiere night",
				sub: "New arrivals every Friday",
				id: "dune"
			},
			{
				img: "/media/m36.jpg",
				title: "Dune Part Two",
				sub: "Now streaming in 4K HDR",
				id: "dune"
			},
			{
				img: "/media/m21.jpg",
				title: "Harbor Lights",
				sub: "New season, tonight 20:00",
				id: "harbor-lights"
			},
			{
				img: "/media/m16.jpg",
				title: "Jazz Archive",
				sub: "24 albums remastered",
				id: "jazz-archive"
			}
		];
		let index = 0;
		const slide = derived(() => slides[index]);
		const continueWatching = derived(() => [
			"interstellar",
			"dune",
			"evening-news",
			"jazz-archive"
		].map((id) => byId(id)).filter((m) => !!m));
		const saved = derived(() => app.myList.includes(slide().id));
		$$renderer.push(`<main class="main">`);
		SectionTitle($$renderer, { title: "Media Center" });
		$$renderer.push(`<!----> <section class="hero svelte-1j6ictg"${attr_style("", { "background-image": `url(${slide().img})` })}><button class="nav svelte-1j6ictg" data-nav="" aria-label="Previous feature">`);
		Chevron_left($$renderer, { size: 24 });
		$$renderer.push(`<!----></button> <div class="ctr svelte-1j6ictg"><h1 class="display svelte-1j6ictg">${escape_html(slide().title)}</h1> <p class="sub svelte-1j6ictg">${escape_html(slide().sub)}</p> <div class="dots svelte-1j6ictg" aria-hidden="true"><!--[-->`);
		const each_array = ensure_array_like(slides);
		for (let i = 0, $$length = each_array.length; i < $$length; i++) {
			each_array[i];
			$$renderer.push(`<span${attr_class("dot svelte-1j6ictg", void 0, { "on": i === index })}></span>`);
		}
		$$renderer.push(`<!--]--></div> <div class="btns svelte-1j6ictg"><button class="play svelte-1j6ictg" data-nav="">`);
		Play($$renderer, { size: 22 });
		$$renderer.push(`<!----> Play</button> <button class="list svelte-1j6ictg" data-nav="">`);
		if (saved()) {
			$$renderer.push("<!--[0-->");
			Check($$renderer, { size: 22 });
		} else {
			$$renderer.push("<!--[-1-->");
			Plus($$renderer, { size: 22 });
		}
		$$renderer.push(`<!--]--> My List</button></div></div> <button class="nav svelte-1j6ictg" data-nav="" aria-label="Next feature">`);
		Chevron_right($$renderer, { size: 24 });
		$$renderer.push(`<!----></button></section> `);
		SectionTitle($$renderer, {
			title: "Continue watching",
			count: "6"
		});
		$$renderer.push(`<!----> <div class="row"><!--[-->`);
		const each_array_1 = ensure_array_like(continueWatching());
		for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
			let item = each_array_1[$$index_1];
			PosterTile($$renderer, { item });
		}
		$$renderer.push(`<!--]--></div></main>`);
	});
}
export { _page as default };

//# sourceMappingURL=_page.svelte.js.map