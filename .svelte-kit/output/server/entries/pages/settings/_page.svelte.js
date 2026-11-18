import { n as attr_style } from "../../../chunks/server.js";
import { t as SectionTitle } from "../../../chunks/SectionTitle.js";
import { t as SettingsRow } from "../../../chunks/SettingsRow.js";
// src/routes/settings/+page.svelte
function _page($$renderer) {
	$$renderer.push(`<main class="main"${attr_style("", { gap: "8px" })}>`);
	SectionTitle($$renderer, { title: "Settings" });
	$$renderer.push(`<!----> `);
	SettingsRow($$renderer, {
		label: "System",
		value: "About this TV",
		href: "/settings/system"
	});
	$$renderer.push(`<!----> `);
	SettingsRow($$renderer, {
		label: "Network",
		value: "Connected",
		href: "/settings/network"
	});
	$$renderer.push(`<!----> `);
	SettingsRow($$renderer, {
		label: "Display",
		value: "4K HDR",
		href: "/settings/display"
	});
	$$renderer.push(`<!----> `);
	SettingsRow($$renderer, {
		label: "Sound",
		value: "Stereo",
		href: "/settings/display"
	});
	$$renderer.push(`<!----> `);
	SettingsRow($$renderer, {
		label: "TV",
		value: "HDMI 1",
		href: "/settings/smart-tv"
	});
	$$renderer.push(`<!----> `);
	SettingsRow($$renderer, {
		label: "Media playback",
		value: "Auto",
		href: "/settings/remote"
	});
	$$renderer.push(`<!----></main>`);
}
export { _page as default };

//# sourceMappingURL=_page.svelte.js.map