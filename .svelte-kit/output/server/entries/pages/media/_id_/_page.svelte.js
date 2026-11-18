import { a as derived, f as attr, g as escape_html, n as attr_style, s as ensure_array_like } from "../../../../chunks/server.js";
import { t as page } from "../../../../chunks/state.js";
import "../../../../chunks/navigation.js";
import { t as app } from "../../../../chunks/app.svelte.js";
import { r as byId } from "../../../../chunks/content.js";
import { t as Play } from "../../../../chunks/play.js";
import { t as Plus } from "../../../../chunks/plus.js";
import { t as Check } from "../../../../chunks/check.js";
// src/routes/media/[id]/+page.svelte
function _page($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		const item = derived(() => byId(page.params.id ?? "") ?? byId("dune"));
		const tags = derived(() => item().tags ?? []);
		const metaLine = derived(() => [
			item().year,
			item().genre,
			item().duration,
			item().rating ? `${item().rating} ★` : ""
		].filter(Boolean).join(" · "));
		const inList = derived(() => app.myList.includes(item().id));
		$$renderer.push(`<main class="main scroller"${attr_style("", { gap: "16px" })}><section class="hero svelte-1o883e3"${attr_style("", { "background-image": `url(${item().img})` })}><button class="play-round svelte-1o883e3" data-nav=""${attr("aria-label", `Play ${item().title}`)}>`);
		Play($$renderer, { size: 40 });
		$$renderer.push(`<!----></button></section> <h1 class="display svelte-1o883e3">${escape_html(item().title)}</h1> <p class="meta svelte-1o883e3">${escape_html(metaLine())}</p> <p class="match svelte-1o883e3">98% Match · A ${escape_html(item().genre?.toLowerCase() ?? "great")} story</p> <p class="over svelte-1o883e3">${escape_html(item().desc ?? "")}</p> <div class="cast svelte-1o883e3"><!--[-->`);
		const each_array = ensure_array_like(item().cast ?? []);
		for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
			let c = each_array[$$index];
			$$renderer.push(`<span class="chip svelte-1o883e3">${escape_html(c)}</span>`);
		}
		$$renderer.push(`<!--]--></div> <button class="playbtn svelte-1o883e3" data-nav="">Play</button> `);
		if (item().kind === "show") $$renderer.push(`<!--[0--><a class="episodes svelte-1o883e3" data-nav=""${attr("href", `/shows/${item().id}`)}>Episodes</a>`);
		else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--> <button class="listbtn svelte-1o883e3" data-nav="">`);
		if (inList()) {
			$$renderer.push("<!--[0-->");
			Check($$renderer, { size: 20 });
			$$renderer.push(`<!----> In My List`);
		} else {
			$$renderer.push("<!--[-1-->");
			Plus($$renderer, { size: 20 });
			$$renderer.push(`<!----> Add to My List`);
		}
		$$renderer.push(`<!--]--></button> `);
		if (tags().length) $$renderer.push(`<!--[0--><p class="tags svelte-1o883e3">Tagged ${escape_html(tags().join(" · "))}</p>`);
		else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--></main>`);
	});
}
export { _page as default };

//# sourceMappingURL=_page.svelte.js.map