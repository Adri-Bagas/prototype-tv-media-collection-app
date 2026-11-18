import { l as spread_props } from "./server.js";
import { t as Icon } from "./Icon.js";
// node_modules/@lucide/svelte/dist/icons/face-slightly-smiling.svelte
var __iconData$1 = {
	"name": "face-slightly-smiling",
	"size": 24,
	"node": [
		["path", { "d": "M15 10V9" }],
		["path", { "d": "M16.472 15a6 6 0 01-8.943 0" }],
		["path", { "d": "M9 10V9" }],
		["circle", {
			"cx": "12",
			"cy": "12",
			"r": "10"
		}]
	],
	"aliases": ["smile"]
};
__iconData$1.node;
function Face_slightly_smiling($$renderer, $$props) {
	let { $$slots, $$events, ...props } = $$props;
	Icon($$renderer, spread_props([props, { icon: __iconData$1 }]));
}
// node_modules/@lucide/svelte/dist/icons/user.svelte
var __iconData = {
	"name": "user",
	"size": 24,
	"node": [["path", { "d": "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" }], ["circle", {
		"cx": "12",
		"cy": "7",
		"r": "4"
	}]]
};
__iconData.node;
function User($$renderer, $$props) {
	let { $$slots, $$events, ...props } = $$props;
	Icon($$renderer, spread_props([props, { icon: __iconData }]));
}
export { Face_slightly_smiling as n, User as t };

//# sourceMappingURL=user.js.map