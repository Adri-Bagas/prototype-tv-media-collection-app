import { g as escape_html, n as attr_style } from "../../../chunks/server.js";
import "../../../chunks/navigation.js";
// src/lib/components/GuideBar.svelte
function GuideBar($$renderer, $$props) {
	let { name, number } = $$props;
	$$renderer.push(`<div class="guide-bar svelte-118i80v"><span class="name display svelte-118i80v">${escape_html(name)}</span> <span class="num mono svelte-118i80v">${escape_html(number)}</span></div>`);
}
// src/routes/live/+page.svelte
function _page($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let progress = 72;
		$$renderer.push(`<div class="still svelte-jp09wb"${attr_style("", { "background-image": "url(/media/m41.jpg)" })}><div class="shade svelte-jp09wb"></div> <div class="top svelte-jp09wb"><button class="num mono svelte-jp09wb" data-nav="" aria-label="Channel list">04</button> <span class="live svelte-jp09wb"><span class="dot svelte-jp09wb"></span>LIVE</span></div> <div class="info svelte-jp09wb"><button class="guide svelte-jp09wb" data-nav="" aria-label="Open the guide">`);
		GuideBar($$renderer, {
			name: "MODERN FAMILY",
			number: "04"
		});
		$$renderer.push(`<!----></button> <div class="prog svelte-jp09wb"><button class="track svelte-jp09wb" data-nav="" aria-label="Seek live buffer"><span class="rail svelte-jp09wb"><span class="fill svelte-jp09wb"${attr_style("", { width: `${progress}%` })}></span></span></button> <p class="times mono svelte-jp09wb">E12 Karma · 19:24 / 20:00</p></div></div></div>`);
	});
}
export { _page as default };

//# sourceMappingURL=_page.svelte.js.map