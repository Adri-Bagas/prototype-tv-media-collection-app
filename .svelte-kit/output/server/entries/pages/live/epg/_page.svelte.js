import { f as attr, g as escape_html, n as attr_style, s as ensure_array_like } from "../../../../chunks/server.js";
import { n as goto } from "../../../../chunks/navigation.js";
import { a as epg } from "../../../../chunks/content.js";
import { t as SectionTitle } from "../../../../chunks/SectionTitle.js";
// src/lib/components/EpgRow.svelte
function EpgRow($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { time, channel, title, range, progress = 0, live = false, onwatch } = $$props;
		$$renderer.push(`<button class="epg-row svelte-rym516" data-nav=""${attr("aria-label", `${title}, ${range}, channel ${channel}`)}><span class="time mono svelte-rym516">${escape_html(time)}</span> <span class="ch mono svelte-rym516">${escape_html(channel)}</span> <span class="tx svelte-rym516"><span class="h svelte-rym516">${escape_html(title)}</span> <span class="d svelte-rym516">${escape_html(range)}</span></span> `);
		if (live) $$renderer.push(`<!--[0--><span class="pill live svelte-rym516">ON AIR</span>`);
		else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--> <span class="bar svelte-rym516"><span class="fill svelte-rym516"${attr_style("", { width: `${progress}%` })}></span></span></button>`);
	});
}
// src/routes/live/epg/+page.svelte
function _page($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		$$renderer.push(`<main class="main scroller"${attr_style("", { gap: "16px" })}>`);
		SectionTitle($$renderer, {
			title: "Guide",
			count: "Tonight"
		});
		$$renderer.push(`<!----> <!--[-->`);
		const each_array = ensure_array_like(epg);
		for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
			let row = each_array[$$index];
			EpgRow($$renderer, {
				time: row.time,
				channel: row.channel,
				title: row.title,
				range: row.range,
				progress: row.progress,
				live: row.live ?? false,
				onwatch: () => goto("/live")
			});
		}
		$$renderer.push(`<!--]--></main>`);
	});
}
export { _page as default };

//# sourceMappingURL=_page.svelte.js.map