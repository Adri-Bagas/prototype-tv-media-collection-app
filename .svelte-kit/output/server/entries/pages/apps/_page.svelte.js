import { f as attr, g as escape_html, n as attr_style, s as ensure_array_like } from "../../../chunks/server.js";
import { n as apps } from "../../../chunks/content.js";
import { t as SectionTitle } from "../../../chunks/SectionTitle.js";
import { t as SourceRow } from "../../../chunks/SourceRow.js";
import { t as Icon } from "../../../chunks/Icon2.js";
// src/routes/apps/+page.svelte
function _page($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		const shelf = apps.slice(0, 4);
		const targets = [
			"/movies",
			"/music",
			"/browser",
			"/photos"
		];
		const more = [
			{
				title: "On now",
				meta: "Live picks tonight",
				icon: "radio",
				href: "/on-now"
			},
			{
				title: "Recordings",
				meta: "Scheduled and saved",
				icon: "calendar-clock",
				href: "/recordings"
			},
			{
				title: "Plug-ins",
				meta: "Installed and discover",
				icon: "shopping-bag",
				href: "/plugins"
			},
			{
				title: "Media sources",
				meta: "USB, NAS, DLNA, cloud",
				icon: "hard-drive",
				href: "/sources"
			},
			{
				title: "Inputs",
				meta: "HDMI, antenna, USB",
				icon: "tv",
				href: "/inputs"
			},
			{
				title: "Weekly recap",
				meta: "Your viewing stats",
				icon: "tag",
				href: "/stats"
			},
			{
				title: "TV states",
				meta: "No signal, empty library",
				icon: "monitor",
				href: "/states"
			}
		];
		$$renderer.push(`<main class="main scroller"${attr_style("", { gap: "14px" })}>`);
		SectionTitle($$renderer, {
			title: "Apps",
			count: "6"
		});
		$$renderer.push(`<!----> <div class="grid svelte-12ewbr5"><!--[-->`);
		const each_array = ensure_array_like(shelf);
		for (let i = 0, $$length = each_array.length; i < $$length; i++) {
			let a = each_array[i];
			$$renderer.push(`<a class="app svelte-12ewbr5" data-nav=""${attr("href", targets[i])}${attr("aria-label", a.title)}>`);
			Icon($$renderer, {
				name: a.icon,
				size: 36
			});
			$$renderer.push(`<!----> <span class="svelte-12ewbr5">${escape_html(a.title)}</span></a>`);
		}
		$$renderer.push(`<!--]--></div> `);
		SectionTitle($$renderer, { title: "App store" });
		$$renderer.push(`<!----> `);
		SourceRow($$renderer, {
			title: "Featured",
			meta: "Editors picks",
			icon: "shopping-bag",
			href: "/on-now"
		});
		$$renderer.push(`<!----> `);
		SourceRow($$renderer, {
			title: "Updates",
			meta: "2 pending",
			icon: "arrow-down-to-line",
			onclick: () => {}
		});
		$$renderer.push(`<!----> `);
		SectionTitle($$renderer, { title: "More screens" });
		$$renderer.push(`<!----> <!--[-->`);
		const each_array_1 = ensure_array_like(more);
		for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
			let m = each_array_1[$$index_1];
			SourceRow($$renderer, {
				title: m.title,
				meta: m.meta,
				icon: m.icon,
				href: m.href
			});
		}
		$$renderer.push(`<!--]--></main>`);
	});
}
export { _page as default };

//# sourceMappingURL=_page.svelte.js.map