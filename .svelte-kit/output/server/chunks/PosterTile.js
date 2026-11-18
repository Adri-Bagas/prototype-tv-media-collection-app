import { a as derived, f as attr, g as escape_html, n as attr_style, t as attr_class } from "./server.js";
// src/lib/components/PosterTile.svelte
function PosterTile($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { item, compact = false } = $$props;
		const href = derived(() => item.kind === "live" ? "/live" : `/media/${item.id}`);
		$$renderer.push(`<a${attr_class("tile lift svelte-1ls9jlv", void 0, { "compact": compact })} data-nav=""${attr("href", href())}${attr("aria-label", `${item.title}, ${item.meta}`)}><span class="art svelte-1ls9jlv"${attr_style("", { "background-image": `url(${item.img})` })}>`);
		if (item.live) $$renderer.push(`<!--[0--><span class="live svelte-1ls9jlv">LIVE</span>`);
		else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--> `);
		if (item.progress !== void 0) $$renderer.push(`<!--[0--><span class="prog svelte-1ls9jlv"><span class="svelte-1ls9jlv"${attr_style("", { width: `${item.progress}%` })}></span></span>`);
		else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--></span> <span class="meta svelte-1ls9jlv"><span class="name svelte-1ls9jlv">${escape_html(item.title)}</span> <span class="sub svelte-1ls9jlv">${escape_html(item.meta)}</span></span></a>`);
	});
}
export { PosterTile as t };

//# sourceMappingURL=PosterTile.js.map