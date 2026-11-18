import { a as derived, n as attr_style, s as ensure_array_like } from "../../../chunks/server.js";
import { t as app } from "../../../chunks/app.svelte.js";
import { d as plugins } from "../../../chunks/content.js";
import { t as SectionTitle } from "../../../chunks/SectionTitle.js";
import { t as ThumbTile } from "../../../chunks/ThumbTile.js";
// src/routes/plugins/+page.svelte
function _page($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		const installed = derived(() => plugins.filter((p) => app.installedPlugins.includes(p.id)));
		const discover = derived(() => plugins.filter((p) => !app.installedPlugins.includes(p.id)));
		$$renderer.push(`<main class="main scroller"${attr_style("", { gap: "16px" })}>`);
		SectionTitle($$renderer, {
			title: "Installed",
			count: String(installed().length)
		});
		$$renderer.push(`<!----> <div class="row"><!--[-->`);
		const each_array = ensure_array_like(installed());
		for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
			let p = each_array[$$index];
			ThumbTile($$renderer, {
				title: p.title,
				img: p.img,
				badge: "ON",
				onclick: () => app.toggleInstall(p.id, p.title)
			});
		}
		$$renderer.push(`<!--]--></div> `);
		SectionTitle($$renderer, { title: "Discover" });
		$$renderer.push(`<!----> <div class="row"><!--[-->`);
		const each_array_1 = ensure_array_like(discover());
		for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
			let p = each_array_1[$$index_1];
			ThumbTile($$renderer, {
				title: `${p.title} · ${p.price}`,
				img: p.img,
				onclick: () => app.toggleInstall(p.id, p.title)
			});
		}
		$$renderer.push(`<!--]--></div> <p class="muted">Select a tile to install or remove it.</p></main>`);
	});
}
export { _page as default };

//# sourceMappingURL=_page.svelte.js.map