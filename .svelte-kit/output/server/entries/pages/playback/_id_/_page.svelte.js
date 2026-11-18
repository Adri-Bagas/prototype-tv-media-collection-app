import { a as derived, f as attr, g as escape_html, i as bind_props, l as spread_props, n as attr_style, s as ensure_array_like } from "../../../../chunks/server.js";
import { t as page } from "../../../../chunks/state.js";
import "../../../../chunks/navigation.js";
import { r as byId } from "../../../../chunks/content.js";
import { i as Rotate_ccw, n as Skip_back, r as Rotate_cw, t as Skip_forward } from "../../../../chunks/skip-forward.js";
import { t as Play } from "../../../../chunks/play.js";
import { t as Pause } from "../../../../chunks/pause.js";
import { t as Icon } from "../../../../chunks/Icon.js";
// node_modules/@lucide/svelte/dist/icons/maximize.svelte
var __iconData = {
	"name": "maximize",
	"size": 24,
	"node": [
		["path", { "d": "M8 3H5a2 2 0 0 0-2 2v3" }],
		["path", { "d": "M21 8V5a2 2 0 0 0-2-2h-3" }],
		["path", { "d": "M3 16v3a2 2 0 0 0 2 2h3" }],
		["path", { "d": "M16 21h3a2 2 0 0 0 2-2v-3" }]
	]
};
__iconData.node;
function Maximize($$renderer, $$props) {
	let { $$slots, $$events, ...props } = $$props;
	Icon($$renderer, spread_props([props, { icon: __iconData }]));
}
// src/lib/components/PlayerBar.svelte
function PlayerBar($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { playing = true, progress = 38, total = 5400, flags = [
			"4K HDR",
			"EN 5.1",
			"ID subs"
		] } = $$props;
		const clock = (s) => {
			const h = Math.floor(s / 3600);
			const m = Math.floor(s % 3600 / 60);
			const sec = Math.floor(s % 60);
			const mm = String(m).padStart(2, "0");
			const ss = String(sec).padStart(2, "0");
			return h > 0 ? `${h}:${mm}:${ss}` : `${mm}:${ss}`;
		};
		const elapsed = derived(() => Math.round(progress / 100 * total));
		const times = derived(() => `${clock(elapsed())}  /  ${clock(total)}`);
		$$renderer.push(`<div class="player svelte-1kz01ly"><div class="transport svelte-1kz01ly"><button class="icon svelte-1kz01ly" data-nav="" aria-label="Back 15 seconds">`);
		Skip_back($$renderer, { size: 34 });
		$$renderer.push(`<!----></button> <button class="icon svelte-1kz01ly" data-nav="" aria-label="Rewind">`);
		Rotate_ccw($$renderer, { size: 28 });
		$$renderer.push(`<!----></button> <button class="play svelte-1kz01ly" data-nav=""${attr("aria-label", playing ? "Pause" : "Play")}>`);
		if (playing) {
			$$renderer.push("<!--[0-->");
			Pause($$renderer, { size: 34 });
		} else {
			$$renderer.push("<!--[-1-->");
			Play($$renderer, { size: 34 });
		}
		$$renderer.push(`<!--]--></button> <button class="icon svelte-1kz01ly" data-nav="" aria-label="Fast forward">`);
		Rotate_cw($$renderer, { size: 28 });
		$$renderer.push(`<!----></button> <button class="icon svelte-1kz01ly" data-nav="" aria-label="Forward 15 seconds">`);
		Skip_forward($$renderer, { size: 34 });
		$$renderer.push(`<!----></button></div> <div class="flags svelte-1kz01ly"><!--[-->`);
		const each_array = ensure_array_like(flags);
		for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
			let f = each_array[$$index];
			$$renderer.push(`<span class="flag mono svelte-1kz01ly">${escape_html(f)}</span>`);
		}
		$$renderer.push(`<!--]--></div> <button class="scrub svelte-1kz01ly" data-nav="" aria-label="Seek"><span class="rail svelte-1kz01ly"><span class="done svelte-1kz01ly"${attr_style("", { width: `${progress}%` })}></span></span> <span class="knob svelte-1kz01ly"${attr_style("", { left: `calc(${progress}% - 8px)` })}></span></button> <span class="times mono svelte-1kz01ly">${escape_html(times())}</span></div>`);
		bind_props($$props, {
			playing,
			progress
		});
	});
}
// src/routes/playback/[id]/+page.svelte
function _page($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		const item = derived(() => byId(page.params.id ?? "") ?? byId("dune"));
		$$renderer.push(`<main class="main centered svelte-1rfy14u"${attr_style("", { gap: "16px" })}><div class="art svelte-1rfy14u"${attr_style("", { "background-image": `url(${item().img})` })}><button class="play svelte-1rfy14u" data-nav="" aria-label="Play fullscreen">`);
		Play($$renderer, { size: 40 });
		$$renderer.push(`<!----></button></div> <h1 class="display svelte-1rfy14u">${escape_html(item().title)}</h1> `);
		PlayerBar($$renderer, {});
		$$renderer.push(`<!----> <a class="fs svelte-1rfy14u" data-nav=""${attr("href", `/playback/${item().id}/fullscreen`)}>`);
		Maximize($$renderer, { size: 18 });
		$$renderer.push(`<!----> Fullscreen</a></main>`);
	});
}
export { _page as default };

//# sourceMappingURL=_page.svelte.js.map