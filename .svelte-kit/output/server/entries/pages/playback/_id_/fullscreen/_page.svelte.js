import { a as derived, f as attr, g as escape_html, n as attr_style } from "../../../../../chunks/server.js";
import { t as page } from "../../../../../chunks/state.js";
import "../../../../../chunks/navigation.js";
import { r as byId } from "../../../../../chunks/content.js";
import { t as Chevron_left } from "../../../../../chunks/chevron-left.js";
import { i as Rotate_ccw, n as Skip_back, r as Rotate_cw, t as Skip_forward } from "../../../../../chunks/skip-forward.js";
import { t as Pause } from "../../../../../chunks/pause.js";
// src/routes/playback/[id]/fullscreen/+page.svelte
function _page($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		const item = derived(() => byId(page.params.id ?? "") ?? byId("dune"));
		let progress = 38;
		const clock = (s) => {
			const h = Math.floor(s / 3600);
			const m = Math.floor(s % 3600 / 60);
			const sec = Math.floor(s % 60);
			return h ? `${h}:${String(m).padStart(2, "0")}:${String(sec).padStart(2, "0")}` : `${String(m).padStart(2, "0")}:${String(sec).padStart(2, "0")}`;
		};
		const total = 9960;
		const elapsed = derived(() => Math.round(progress / 100 * total));
		$$renderer.push(`<div class="full svelte-1sx6wlo"${attr_style("", { "background-image": `url(${item().img})` })}><header class="svelte-1sx6wlo"><button class="back svelte-1sx6wlo" data-nav="" aria-label="Back to playback">`);
		Chevron_left($$renderer, { size: 30 });
		$$renderer.push(`<!----> <span>${escape_html(item().title)}</span></button> <span class="clock mono">19:42</span></header> <footer class="svelte-1sx6wlo"><h1 class="display svelte-1sx6wlo">${escape_html(item().title)}</h1> <p class="meta svelte-1sx6wlo">${escape_html([
			item().year,
			item().genre,
			"4K HDR",
			"EN 5.1"
		].filter(Boolean).join(" · "))}</p> <button class="scrub svelte-1sx6wlo" data-nav="" aria-label="Seek"><span class="done svelte-1sx6wlo"${attr_style("", { width: `${progress}%` })}></span> <span class="knob svelte-1sx6wlo"${attr_style("", { left: `calc(${progress}% - 9px)` })}></span></button> <div class="transport svelte-1sx6wlo"><button class="ib svelte-1sx6wlo" data-nav="" aria-label="Previous">`);
		Skip_back($$renderer, { size: 32 });
		$$renderer.push(`<!----></button> <button class="ib svelte-1sx6wlo" data-nav="" aria-label="Rewind">`);
		Rotate_ccw($$renderer, { size: 28 });
		$$renderer.push(`<!----></button> <button class="pp svelte-1sx6wlo" data-nav=""${attr("aria-label", "Pause")}>`);
		$$renderer.push("<!--[0-->");
		Pause($$renderer, { size: 30 });
		$$renderer.push(`<!--]--></button> <button class="ib svelte-1sx6wlo" data-nav="" aria-label="Fast forward">`);
		Rotate_cw($$renderer, { size: 28 });
		$$renderer.push(`<!----></button> <button class="ib svelte-1sx6wlo" data-nav="" aria-label="Next">`);
		Skip_forward($$renderer, { size: 32 });
		$$renderer.push(`<!----></button></div> <span class="times mono svelte-1sx6wlo">${escape_html(clock(elapsed()))} / ${escape_html(clock(total))}</span></footer></div>`);
	});
}
export { _page as default };

//# sourceMappingURL=_page.svelte.js.map