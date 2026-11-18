import { a as derived, f as attr, g as escape_html, i as bind_props, n as attr_style, t as attr_class } from "../../../../chunks/server.js";
import { t as page } from "../../../../chunks/state.js";
import "../../../../chunks/navigation.js";
import { t as app } from "../../../../chunks/app.svelte.js";
import { t as SectionTitle } from "../../../../chunks/SectionTitle.js";
import { t as SettingsRow } from "../../../../chunks/SettingsRow.js";
// src/lib/components/ToggleRow.svelte
function ToggleRow($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { label, checked = false, onchange } = $$props;
		$$renderer.push(`<button class="toggle-row svelte-a78yyw" data-nav="" role="switch"${attr("aria-checked", checked)}${attr("aria-label", label)}><span class="label svelte-a78yyw">${escape_html(label)}</span> <span${attr_class("switch svelte-a78yyw", void 0, { "on": checked })}><span class="knob svelte-a78yyw"></span></span></button>`);
		bind_props($$props, { checked });
	});
}
// src/routes/settings/[section]/+page.svelte
function _page($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		const section = derived(() => page.params.section ?? "system");
		const titles = {
			system: "System",
			network: "Network",
			display: "Display and sound",
			accessibility: "Accessibility",
			remote: "Remote and input",
			"smart-tv": "Smart TV",
			account: "Account"
		};
		const current = derived(() => titles[section()] ?? "Settings");
		const languages = [
			"English",
			"Bahasa Indonesia",
			"日本語"
		];
		const sleeps = [
			"Off",
			"15 min",
			"30 min",
			"60 min"
		];
		const resolutions = [
			"4K HDR",
			"4K",
			"1080p",
			"Auto"
		];
		const pictures = [
			"Vivid",
			"Cinema",
			"Standard",
			"Game"
		];
		const outputs = [
			"Stereo",
			"TV speakers",
			"Optical",
			"HDMI ARC"
		];
		const sizes = [
			"Small",
			"Medium",
			"Large"
		];
		const regions = [
			"DVB-T",
			"DVB-T2",
			"DVB-C"
		];
		function cycle(field, values) {
			const next = app.cycle(app[field], values);
			app[field] = next;
			app.toast(next);
		}
		let $$settled = true;
		let $$inner_renderer;
		function $$render_inner($$renderer) {
			$$renderer.push(`<main class="main scroller"${attr_style("", { gap: "14px" })}>`);
			SectionTitle($$renderer, { title: current() });
			$$renderer.push(`<!----> `);
			if (section() === "network") {
				$$renderer.push("<!--[0-->");
				ToggleRow($$renderer, {
					label: "Ethernet",
					get checked() {
						return app.ethernet;
					},
					set checked($$value) {
						app.ethernet = $$value;
						$$settled = false;
					}
				});
				$$renderer.push(`<!----> `);
				ToggleRow($$renderer, {
					label: "Wi-Fi",
					get checked() {
						return app.wifi;
					},
					set checked($$value) {
						app.wifi = $$value;
						$$settled = false;
					}
				});
				$$renderer.push(`<!----> `);
				ToggleRow($$renderer, {
					label: "VPN",
					get checked() {
						return app.vpn;
					},
					set checked($$value) {
						app.vpn = $$value;
						$$settled = false;
					}
				});
				$$renderer.push(`<!----> `);
				ToggleRow($$renderer, {
					label: "Bluetooth",
					get checked() {
						return app.bluetooth;
					},
					set checked($$value) {
						app.bluetooth = $$value;
						$$settled = false;
					}
				});
				$$renderer.push(`<!----> <p class="muted">Ethernet is preferred; Wi-Fi is the fallback.</p>`);
			} else if (section() === "display") {
				$$renderer.push("<!--[1-->");
				SettingsRow($$renderer, {
					label: "Resolution",
					value: app.resolution,
					onclick: () => cycle("resolution", resolutions)
				});
				$$renderer.push(`<!----> `);
				SettingsRow($$renderer, {
					label: "Picture calibration",
					value: app.pictureMode,
					onclick: () => cycle("pictureMode", pictures)
				});
				$$renderer.push(`<!----> `);
				SettingsRow($$renderer, {
					label: "Audio output",
					value: app.audioOutput,
					onclick: () => cycle("audioOutput", outputs)
				});
				$$renderer.push(`<!----> `);
				ToggleRow($$renderer, {
					label: "Auto volume",
					get checked() {
						return app.autoVolume;
					},
					set checked($$value) {
						app.autoVolume = $$value;
						$$settled = false;
					}
				});
				$$renderer.push(`<!----> `);
				SettingsRow($$renderer, {
					label: "TV controls",
					value: "Volume, aspect, sleep",
					onclick: () => app.tvPanel = true
				});
				$$renderer.push(`<!---->`);
			} else if (section() === "accessibility") {
				$$renderer.push("<!--[2-->");
				ToggleRow($$renderer, {
					label: "High contrast",
					get checked() {
						return app.highContrast;
					},
					set checked($$value) {
						app.highContrast = $$value;
						$$settled = false;
					}
				});
				$$renderer.push(`<!----> `);
				SettingsRow($$renderer, {
					label: "Font size",
					value: app.fontSize,
					onclick: () => cycle("fontSize", sizes)
				});
				$$renderer.push(`<!----> `);
				ToggleRow($$renderer, {
					label: "Screen reader",
					get checked() {
						return app.screenReader;
					},
					set checked($$value) {
						app.screenReader = $$value;
						$$settled = false;
					}
				});
				$$renderer.push(`<!----> `);
				ToggleRow($$renderer, {
					label: "Subtitles by default",
					get checked() {
						return app.subtitles;
					},
					set checked($$value) {
						app.subtitles = $$value;
						$$settled = false;
					}
				});
				$$renderer.push(`<!---->`);
			} else if (section() === "smart-tv") {
				$$renderer.push("<!--[3-->");
				SettingsRow($$renderer, {
					label: "Auto-tune",
					onclick: () => app.toast("Auto-tune started · 12 channels found")
				});
				$$renderer.push(`<!----> `);
				SettingsRow($$renderer, {
					label: "Channel scan",
					onclick: () => app.toast("Scanning DVB-T…")
				});
				$$renderer.push(`<!----> `);
				SettingsRow($$renderer, {
					label: "Region",
					value: app.region,
					onclick: () => cycle("region", regions)
				});
				$$renderer.push(`<!----> `);
				SettingsRow($$renderer, {
					label: "HTPC settings",
					onclick: () => app.toast("HTPC mapped to HDMI 2")
				});
				$$renderer.push(`<!----> `);
				SettingsRow($$renderer, {
					label: "About and updates",
					value: "v1.0",
					onclick: () => app.toast("System is up to date")
				});
				$$renderer.push(`<!---->`);
			} else if (section() === "account") {
				$$renderer.push(`<!--[4--><div class="id svelte-s8ccg6"><span class="av svelte-s8ccg6">${escape_html(app.profile.name.slice(0, 1))}</span> <span class="tx svelte-s8ccg6"><span class="h svelte-s8ccg6">${escape_html(app.profile.name)}</span> <span class="d svelte-s8ccg6">bagas@home.tv</span></span></div> `);
				SettingsRow($$renderer, {
					label: "Subscription",
					value: "Premium",
					onclick: () => app.toast("Premium · renews 12 Dec")
				});
				$$renderer.push(`<!----> `);
				SettingsRow($$renderer, {
					label: "Storage",
					value: "412 GB free",
					onclick: () => app.toast("412 GB free of 512 GB")
				});
				$$renderer.push(`<!----> <div class="store svelte-s8ccg6"><p class="d svelte-s8ccg6">Recordings storage</p> <div class="bar svelte-s8ccg6"><span class="svelte-s8ccg6"${attr_style("", { width: `${app.recordingUsed / app.recordingTotal * 100}%` })}></span></div> <p class="d svelte-s8ccg6">${escape_html(app.recordingUsed)} GB of ${escape_html(app.recordingTotal)} GB</p></div> `);
				ToggleRow($$renderer, {
					label: "Auto-play next",
					get checked() {
						return app.autoPlay;
					},
					set checked($$value) {
						app.autoPlay = $$value;
						$$settled = false;
					}
				});
				$$renderer.push(`<!----> <button class="link svelte-s8ccg6" data-nav="">Edit profile</button> <button class="link svelte-s8ccg6" data-nav="">Switch profile</button>`);
			} else if (section() === "remote") {
				$$renderer.push("<!--[5-->");
				SettingsRow($$renderer, {
					label: "D-pad navigation",
					value: "Standard",
					onclick: () => app.toast("Standard D-pad mapping")
				});
				$$renderer.push(`<!----> `);
				SettingsRow($$renderer, {
					label: "Pointer speed",
					value: "Medium",
					onclick: () => app.toast("Pointer speed: Medium")
				});
				$$renderer.push(`<!----> `);
				SettingsRow($$renderer, {
					label: "Button remapping",
					onclick: () => app.toast("Press a button to remap")
				});
				$$renderer.push(`<!----> `);
				ToggleRow($$renderer, {
					label: "Voice control",
					get checked() {
						return app.bluetooth;
					},
					set checked($$value) {
						app.bluetooth = $$value;
						$$settled = false;
					}
				});
				$$renderer.push(`<!----> `);
				SettingsRow($$renderer, {
					label: "Key guide",
					value: "?",
					onclick: () => app.helpOpen = true
				});
				$$renderer.push(`<!---->`);
			} else {
				$$renderer.push("<!--[-1-->");
				SettingsRow($$renderer, {
					label: "Date and time",
					value: "Auto",
					onclick: () => app.toast("Time synced from network")
				});
				$$renderer.push(`<!----> `);
				SettingsRow($$renderer, {
					label: "Language",
					value: app.language,
					onclick: () => cycle("language", languages)
				});
				$$renderer.push(`<!----> `);
				SettingsRow($$renderer, {
					label: "Power and sleep",
					value: app.sleep,
					onclick: () => cycle("sleep", sleeps)
				});
				$$renderer.push(`<!----> `);
				SettingsRow($$renderer, {
					label: "Storage",
					value: "88 GB free",
					onclick: () => app.toast("Internal storage · 88 GB free")
				});
				$$renderer.push(`<!----> `);
				SettingsRow($$renderer, {
					label: "Software update",
					value: "Up to date",
					onclick: () => app.toast("No updates available")
				});
				$$renderer.push(`<!---->`);
			}
			$$renderer.push(`<!--]--></main>`);
		}
		do {
			$$settled = true;
			$$inner_renderer = $$renderer.copy();
			$$render_inner($$inner_renderer);
		} while (!$$settled);
		$$renderer.subsume($$inner_renderer);
	});
}
export { _page as default };

//# sourceMappingURL=_page.svelte.js.map