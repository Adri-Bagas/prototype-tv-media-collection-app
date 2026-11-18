import { f as attr, g as escape_html, s as ensure_array_like } from "../../../chunks/server.js";
import { m as states } from "../../../chunks/content.js";
import { t as Icon } from "../../../chunks/Icon2.js";
// src/routes/states/+page.svelte
function _page($$renderer) {
	$$renderer.push(`<main class="main states svelte-xut0q3"><h1 class="display svelte-xut0q3">When things go wrong</h1> <div class="cards svelte-xut0q3"><!--[-->`);
	const each_array = ensure_array_like(states);
	for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
		let s = each_array[$$index];
		$$renderer.push(`<div class="state svelte-xut0q3"><span class="ic svelte-xut0q3">`);
		Icon($$renderer, {
			name: s.icon,
			size: 44
		});
		$$renderer.push(`<!----></span> <p class="h svelte-xut0q3">${escape_html(s.title)}</p> <p class="d svelte-xut0q3">${escape_html(s.desc)}</p> <a class="go svelte-xut0q3" data-nav=""${attr("href", s.href)}>${escape_html(s.action)}</a></div>`);
	}
	$$renderer.push(`<!--]--></div></main>`);
}
export { _page as default };

//# sourceMappingURL=_page.svelte.js.map