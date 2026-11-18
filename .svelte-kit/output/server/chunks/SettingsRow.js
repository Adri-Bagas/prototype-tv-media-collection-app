import { f as attr, g as escape_html, t as attr_class } from "./server.js";
import { t as Chevron_right } from "./chevron-right.js";
// src/lib/components/SettingsRow.svelte
function SettingsRow($$renderer, $$props) {
	let { label, value = "", href, onclick, active = false } = $$props;
	function body($$renderer) {
		$$renderer.push(`<span class="label svelte-122yhqn">${escape_html(label)}</span> `);
		if (value) $$renderer.push(`<!--[0--><span class="value svelte-122yhqn">${escape_html(value)}</span>`);
		else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--> `);
		Chevron_right($$renderer, {
			size: 26,
			class: "go"
		});
		$$renderer.push(`<!---->`);
	}
	if (href) {
		$$renderer.push(`<!--[0--><a${attr_class("settings-row svelte-122yhqn", void 0, { "on": active })} data-nav=""${attr("href", href)}>`);
		body($$renderer);
		$$renderer.push(`<!----></a>`);
	} else {
		$$renderer.push(`<!--[-1--><button${attr_class("settings-row svelte-122yhqn", void 0, { "on": active })} data-nav="">`);
		body($$renderer);
		$$renderer.push(`<!----></button>`);
	}
	$$renderer.push(`<!--]-->`);
}
export { SettingsRow as t };

//# sourceMappingURL=SettingsRow.js.map