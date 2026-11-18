import { f as attr, g as escape_html, t as attr_class } from "./server.js";
import { t as Icon } from "./Icon2.js";
import { t as Chevron_right } from "./chevron-right.js";
// src/lib/components/SourceRow.svelte
function SourceRow($$renderer, $$props) {
	let { title, meta, icon, href, onclick, active = false, trailing = "" } = $$props;
	function body($$renderer) {
		if (icon) {
			$$renderer.push(`<!--[0--><span class="icon svelte-1nv8njr">`);
			Icon($$renderer, {
				name: icon,
				size: 30
			});
			$$renderer.push(`<!----></span>`);
		} else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--> <span class="tx svelte-1nv8njr"><span class="h svelte-1nv8njr">${escape_html(title)}</span> `);
		if (meta) $$renderer.push(`<!--[0--><span class="d svelte-1nv8njr">${escape_html(meta)}</span>`);
		else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--></span> `);
		if (trailing) $$renderer.push(`<!--[0--><span class="mono trailing svelte-1nv8njr">${escape_html(trailing)}</span>`);
		else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--> `);
		Chevron_right($$renderer, {
			size: 28,
			class: "go"
		});
		$$renderer.push(`<!---->`);
	}
	if (href) {
		$$renderer.push(`<!--[0--><a${attr_class("source-row svelte-1nv8njr", void 0, { "on": active })} data-nav=""${attr("href", href)}${attr("aria-label", `${title}${meta ? ", " + meta : ""}`)}>`);
		body($$renderer);
		$$renderer.push(`<!----></a>`);
	} else {
		$$renderer.push(`<!--[-1--><button${attr_class("source-row svelte-1nv8njr", void 0, { "on": active })} data-nav=""${attr("aria-label", `${title}${meta ? ", " + meta : ""}`)}>`);
		body($$renderer);
		$$renderer.push(`<!----></button>`);
	}
	$$renderer.push(`<!--]-->`);
}
export { SourceRow as t };

//# sourceMappingURL=SourceRow.js.map