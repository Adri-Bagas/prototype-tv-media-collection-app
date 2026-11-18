import { f as attr, i as bind_props, l as spread_props, n as attr_style } from "./server.js";
import { t as Search } from "./search.js";
import { t as Icon } from "./Icon.js";
// node_modules/@lucide/svelte/dist/icons/mic.svelte
var __iconData$1 = {
	"name": "mic",
	"size": 24,
	"node": [
		["path", { "d": "M12 19v3" }],
		["path", { "d": "M19 10v2a7 7 0 0 1-14 0v-2" }],
		["rect", {
			"x": "9",
			"y": "2",
			"width": "6",
			"height": "13",
			"rx": "3"
		}]
	]
};
__iconData$1.node;
function Mic($$renderer, $$props) {
	let { $$slots, $$events, ...props } = $$props;
	Icon($$renderer, spread_props([props, { icon: __iconData$1 }]));
}
// node_modules/@lucide/svelte/dist/icons/x.svelte
var __iconData = {
	"name": "x",
	"size": 24,
	"node": [["path", { "d": "M18 6 6 18" }], ["path", { "d": "m6 6 12 12" }]]
};
__iconData.node;
function X($$renderer, $$props) {
	let { $$slots, $$events, ...props } = $$props;
	Icon($$renderer, spread_props([props, { icon: __iconData }]));
}
// src/lib/components/SearchBar.svelte
function SearchBar($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { value = "", placeholder = "Search…", width = 560, onsubmit } = $$props;
		$$renderer.push(`<div class="searchbar svelte-yyldap"${attr_style("", { width: `${width}px` })}>`);
		Search($$renderer, { size: 24 });
		$$renderer.push(`<!----> <input data-nav=""${attr("value", value)}${attr("placeholder", placeholder)}${attr("aria-label", placeholder)} class="svelte-yyldap"/> `);
		if (value) {
			$$renderer.push(`<!--[0--><button class="clear svelte-yyldap" data-nav="" aria-label="Clear search">`);
			X($$renderer, { size: 20 });
			$$renderer.push(`<!----></button>`);
		} else {
			$$renderer.push("<!--[-1-->");
			Mic($$renderer, {
				size: 24,
				class: "mic"
			});
		}
		$$renderer.push(`<!--]--></div>`);
		bind_props($$props, { value });
	});
}
export { X as n, SearchBar as t };

//# sourceMappingURL=SearchBar.js.map