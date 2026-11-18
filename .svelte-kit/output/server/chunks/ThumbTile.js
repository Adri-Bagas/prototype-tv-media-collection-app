import { f as attr, g as escape_html, n as attr_style, t as attr_class } from "./server.js";
// src/lib/components/ThumbTile.svelte
function ThumbTile($$renderer, $$props) {
	let { title, img, badge = "", tall = false, picHeight = 0, href, onclick } = $$props;
	function inner($$renderer) {
		$$renderer.push(`<span${attr_class("pic svelte-111nm00", void 0, { "tall": tall })}${attr_style("", {
			"background-image": `url(${img})`,
			height: picHeight ? `${picHeight}px` : null
		})}>`);
		if (badge) $$renderer.push(`<!--[0--><span class="badge mono svelte-111nm00">${escape_html(badge)}</span>`);
		else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--></span> <span class="cap svelte-111nm00">${escape_html(title)}</span>`);
	}
	if (href) {
		$$renderer.push(`<!--[0--><a class="thumb svelte-111nm00" data-nav=""${attr("href", href)}${attr("aria-label", title)}>`);
		inner($$renderer);
		$$renderer.push(`<!----></a>`);
	} else {
		$$renderer.push(`<!--[-1--><button class="thumb svelte-111nm00" data-nav=""${attr("aria-label", title)}>`);
		inner($$renderer);
		$$renderer.push(`<!----></button>`);
	}
	$$renderer.push(`<!--]-->`);
}
export { ThumbTile as t };

//# sourceMappingURL=ThumbTile.js.map