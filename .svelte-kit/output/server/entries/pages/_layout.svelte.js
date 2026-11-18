import { a as derived, f as attr, g as escape_html, l as spread_props, n as attr_style, s as ensure_array_like, t as attr_class, u as stringify } from "../../chunks/server.js";
import { t as page } from "../../chunks/state.js";
import { t as afterNavigate } from "../../chunks/navigation.js";
import "../../chunks/index-server.js";
import { t as app } from "../../chunks/app.svelte.js";
import { n as Volume_2, t as Icon } from "../../chunks/Icon2.js";
import { t as Icon$1 } from "../../chunks/Icon.js";
import { t as Plus } from "../../chunks/plus.js";
function scopeRoot() {
	return document.querySelector("[data-modal]") ?? document;
}
function candidates() {
	return Array.from(scopeRoot().querySelectorAll("[data-nav]")).filter((el) => {
		if (el.hasAttribute("data-nav-disabled")) return false;
		if (el instanceof HTMLButtonElement && el.disabled) return false;
		if (el instanceof HTMLInputElement && el.disabled) return false;
		const r = el.getBoundingClientRect();
		if (r.width < 4 || r.height < 4) return false;
		const style = getComputedStyle(el);
		if (style.visibility === "hidden" || style.display === "none") return false;
		if (style.opacity === "0") return false;
		return true;
	});
}
function currentItem() {
	const el = document.activeElement;
	if (el && el.hasAttribute && el.hasAttribute("data-nav")) return el;
	return null;
}
function focusFirst(force = false) {
	const all = candidates();
	if (!all.length) return false;
	const active = currentItem();
	if (!force && active && all.includes(active)) return true;
	const target = document.querySelector("[data-modal]")?.querySelector("[data-nav]") ?? document.querySelector("[data-nav-autofocus]") ?? document.querySelector(".main [data-nav]") ?? all[0];
	target.focus({ preventScroll: true });
	reveal(target);
	return true;
}
function reveal(el) {
	el.scrollIntoView({
		block: "nearest",
		inline: "nearest",
		behavior: "smooth"
	});
}
// node_modules/@lucide/svelte/dist/icons/minus.svelte
var __iconData$1 = {
	"name": "minus",
	"size": 24,
	"node": [["path", { "d": "M5 12h14" }]]
};
__iconData$1.node;
function Minus($$renderer, $$props) {
	let { $$slots, $$events, ...props } = $$props;
	Icon$1($$renderer, spread_props([props, { icon: __iconData$1 }]));
}
// node_modules/@lucide/svelte/dist/icons/volume-x.svelte
var __iconData = {
	"name": "volume-x",
	"size": 24,
	"node": [
		["path", { "d": "M11 4.702a.7.7 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.7.7 0 0 0 11 19.298z" }],
		["path", { "d": "m16.5 14.5 5-5" }],
		["path", { "d": "m16.5 9.5 5 5" }]
	]
};
__iconData.node;
function Volume_x($$renderer, $$props) {
	let { $$slots, $$events, ...props } = $$props;
	Icon$1($$renderer, spread_props([props, { icon: __iconData }]));
}
// src/lib/components/Rail.svelte
function Rail($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		const items = [
			{
				href: "/home",
				label: "Home",
				icon: "home"
			},
			{
				href: "/search",
				label: "Search",
				icon: "search"
			},
			{
				href: "/movies",
				label: "Movies",
				icon: "film"
			},
			{
				href: "/music",
				label: "Music",
				icon: "list-music"
			},
			{
				href: "/live",
				label: "Live TV",
				icon: "radio"
			},
			{
				href: "/apps",
				label: "Apps",
				icon: "grid"
			},
			{
				href: "/notifications",
				label: "Notifications",
				icon: "bell"
			},
			{
				href: "/settings",
				label: "Settings",
				icon: "settings"
			}
		];
		const active = (href) => page.url.pathname === href || page.url.pathname.startsWith(href + "/");
		$$renderer.push(`<nav class="rail svelte-xuy8as" aria-label="Global navigation"><a class="avatar svelte-xuy8as" href="/" data-nav=""${attr("aria-label", `Switch profile (${app.profile.name})`)}>`);
		Icon($$renderer, {
			name: app.profile.kid ? "smile" : "user",
			size: 30
		});
		$$renderer.push(`<!----></a> <!--[-->`);
		const each_array = ensure_array_like(items);
		for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
			let item = each_array[$$index];
			$$renderer.push(`<a${attr_class("item svelte-xuy8as", void 0, { "on": active(item.href) })}${attr("href", item.href)} data-nav=""${attr("aria-label", item.label)}${attr("title", item.label)}>`);
			Icon($$renderer, {
				name: item.icon,
				size: 28
			});
			$$renderer.push(`<!----></a>`);
		}
		$$renderer.push(`<!--]--></nav>`);
	});
}
// src/lib/components/Toasts.svelte
function Toasts($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		$$renderer.push(`<div class="toast-wrap" aria-live="polite"><!--[-->`);
		const each_array = ensure_array_like(app.toasts);
		for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
			let t = each_array[$$index];
			$$renderer.push(`<div class="toast">${escape_html(t.msg)}</div>`);
		}
		$$renderer.push(`<!--]--></div>`);
	});
}
// src/lib/components/SidePanel.svelte
function SidePanel($$renderer, $$props) {
	let { open = false, title, subtitle = "", width = 560, onclose, children } = $$props;
	if (open) {
		$$renderer.push(`<!--[0--><button class="scrim svelte-4epbbf" aria-label="Close panel"></button> <aside class="panel svelte-4epbbf" data-modal=""${attr_style("", { width: `${width}px` })}><header class="svelte-4epbbf"><div><h2 class="display svelte-4epbbf">${escape_html(title)}</h2> `);
		if (subtitle) $$renderer.push(`<!--[0--><p class="muted">${escape_html(subtitle)}</p>`);
		else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--></div> <button class="close svelte-4epbbf" data-nav="" aria-label="Close">✕</button></header> <div class="body scroller svelte-4epbbf">`);
		children($$renderer);
		$$renderer.push(`<!----></div> <footer class="hint svelte-4epbbf"><span class="mono svelte-4epbbf">ESC</span> close · <span class="mono svelte-4epbbf">↑↓</span> move · <span class="mono svelte-4epbbf">OK</span> change</footer></aside>`);
	} else $$renderer.push("<!--[-1-->");
	$$renderer.push(`<!--]-->`);
}
// src/lib/components/TvPanel.svelte
function TvPanel($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		const levels = [
			0,
			15,
			30,
			42,
			55,
			70,
			85,
			100
		];
		SidePanel($$renderer, {
			open: app.tvPanel,
			title: "TV controls",
			subtitle: "Quick settings · press C",
			onclose: () => app.tvPanel = false,
			children: ($$renderer) => {
				$$renderer.push(`<div class="vol card-solid svelte-k9jijo"><div class="vol-head svelte-k9jijo"><span class="muted">Volume</span> <span class="mono big svelte-k9jijo">${escape_html(app.muted ? "MUTE" : app.volume)}</span></div> <div class="vol-row svelte-k9jijo"><button class="round svelte-k9jijo" data-nav="" aria-label="Volume down">`);
				Minus($$renderer, { size: 20 });
				$$renderer.push(`<!----></button> <div class="meter svelte-k9jijo"><span class="svelte-k9jijo"${attr_style("", { width: `${app.muted ? 0 : app.volume}%` })}></span></div> <button class="round svelte-k9jijo" data-nav="" aria-label="Volume up">`);
				Plus($$renderer, { size: 20 });
				$$renderer.push(`<!----></button></div> <div class="levels svelte-k9jijo"><!--[-->`);
				const each_array = ensure_array_like(levels);
				for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
					let lvl = each_array[$$index];
					$$renderer.push(`<button${attr_class("level mono svelte-k9jijo", void 0, { "on": app.volume >= lvl && !app.muted })} data-nav="">${escape_html(lvl)}</button>`);
				}
				$$renderer.push(`<!--]--></div> <button class="mute svelte-k9jijo" data-nav="">`);
				if (app.muted) {
					$$renderer.push("<!--[0-->");
					Volume_x($$renderer, { size: 18 });
				} else $$renderer.push("<!--[-1-->");
				$$renderer.push(`<!--]--> `);
				if (!app.muted) {
					$$renderer.push("<!--[0-->");
					Volume_2($$renderer, { size: 18 });
				} else $$renderer.push("<!--[-1-->");
				$$renderer.push(`<!--]--> ${escape_html(app.muted ? "Unmute" : "Mute")}</button></div> <button class="row-btn svelte-k9jijo" data-nav=""><span>Aspect</span><span class="val svelte-k9jijo">${escape_html(app.aspect)}</span></button> <button class="row-btn svelte-k9jijo" data-nav=""><span>Picture mode</span><span class="val svelte-k9jijo">${escape_html(app.pictureMode)}</span></button> <button class="row-btn svelte-k9jijo" data-nav=""><span>Sleep timer</span><span class="val svelte-k9jijo">${escape_html(app.sleepTimer)}</span></button> <button class="row-btn svelte-k9jijo" data-nav=""><span>Audio output</span><span class="val svelte-k9jijo">${escape_html(app.audioOutput)}</span></button>`);
			},
			$$slots: { default: true }
		});
	});
}
// src/lib/components/HelpOverlay.svelte
function HelpOverlay($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		const keys = [
			{
				k: "↑ ↓ ← →",
				d: "Move focus between tiles, rows and the rail"
			},
			{
				k: "Enter",
				d: "Open, play, toggle or submit the focused item"
			},
			{
				k: "Esc / Backspace",
				d: "Go back one screen, or close an open panel"
			},
			{
				k: "C",
				d: "Open TV controls (volume, picture, sleep timer)"
			},
			{
				k: "T",
				d: "Switch between the dark and light theme"
			},
			{
				k: "M",
				d: "Mute or unmute"
			},
			{
				k: "?",
				d: "Show or hide this list"
			}
		];
		if (app.helpOpen) {
			$$renderer.push(`<!--[0--><div class="overlay svelte-286xo5" data-modal="" role="dialog" aria-label="Remote shortcuts"><div class="dialog svelte-286xo5"><h2 class="display svelte-286xo5">Remote shortcuts</h2> <p class="muted">This UI is built for a D-pad. Everything below also works with a mouse.</p> <ul class="svelte-286xo5"><!--[-->`);
			const each_array = ensure_array_like(keys);
			for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
				let row = each_array[$$index];
				$$renderer.push(`<li class="svelte-286xo5"><span class="mono k svelte-286xo5">${escape_html(row.k)}</span><span class="d svelte-286xo5">${escape_html(row.d)}</span></li>`);
			}
			$$renderer.push(`<!--]--></ul> <button class="btn btn-ghost svelte-286xo5" data-nav="">Got it</button></div></div>`);
		} else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]-->`);
	});
}
// src/routes/+layout.svelte
function _layout($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { children } = $$props;
		let scale = 1;
		const path = derived(() => page.url.pathname);
		const bare = derived(() => path() === "/" || path() === "/live" || path().startsWith("/profiles") || path().endsWith("/fullscreen"));
		afterNavigate(() => {
			setTimeout(() => focusFirst(true), 40);
		});
		$$renderer.push(`<div class="viewport svelte-12qhfyh"><div class="screen svelte-12qhfyh"${attr_style("", { transform: `scale(${stringify(scale)})` })}>`);
		if (!bare()) {
			$$renderer.push("<!--[0-->");
			Rail($$renderer, {});
		} else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--> `);
		children($$renderer);
		$$renderer.push(`<!----> `);
		Toasts($$renderer, {});
		$$renderer.push(`<!----> `);
		TvPanel($$renderer, {});
		$$renderer.push(`<!----> `);
		HelpOverlay($$renderer, {});
		$$renderer.push(`<!----></div></div>`);
	});
}
export { _layout as default };

//# sourceMappingURL=_layout.svelte.js.map