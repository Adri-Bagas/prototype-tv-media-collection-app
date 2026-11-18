import { a as derived, f as attr, g as escape_html } from "../../../../../chunks/server.js";
import { t as page } from "../../../../../chunks/state.js";
import "../../../../../chunks/navigation.js";
import { t as app } from "../../../../../chunks/app.svelte.js";
import { n as Face_slightly_smiling, t as User } from "../../../../../chunks/user.js";
// src/routes/profiles/[id]/edit/+page.svelte
function _page($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		const profile = derived(() => app.profiles.find((p) => p.id === page.params.id) ?? app.profile);
		let name = profile().name;
		const valid = derived(() => name.trim().length >= 2 && name.trim().length <= 16);
		const error = derived(() => "");
		$$renderer.push(`<main class="main center svelte-pshgq2"><h1 class="display svelte-pshgq2">Edit profile</h1> <span class="av svelte-pshgq2">`);
		if (profile().icon === "smile") {
			$$renderer.push("<!--[0-->");
			Face_slightly_smiling($$renderer, { size: 56 });
		} else {
			$$renderer.push("<!--[-1-->");
			User($$renderer, { size: 56 });
		}
		$$renderer.push(`<!--]--></span> <label class="name svelte-pshgq2"><span class="sr svelte-pshgq2">Profile name</span> <input data-nav=""${attr("value", name)} maxlength="16" placeholder="Profile name"${attr("aria-invalid", !!error())} class="svelte-pshgq2"/></label> `);
		if (error()) $$renderer.push(`<!--[0--><p class="err svelte-pshgq2">${escape_html(error())}</p>`);
		else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--> <button class="save svelte-pshgq2" data-nav=""${attr("aria-disabled", !valid())}>Save</button></main>`);
	});
}
export { _page as default };

//# sourceMappingURL=_page.svelte.js.map