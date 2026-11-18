import { f as attr, g as escape_html, t as attr_class } from "./server.js";
// src/lib/components/Chip.svelte
function Chip($$renderer, $$props) {
	let { label, active = false, onclick } = $$props;
	$$renderer.push(`<button${attr_class("chip svelte-ogjsci", void 0, { "on": active })} data-nav=""${attr("aria-pressed", active)}>${escape_html(label)}</button>`);
}
export { Chip as t };

//# sourceMappingURL=Chip.js.map