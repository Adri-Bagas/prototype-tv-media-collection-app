import { a as derived, f as attr, g as escape_html, s as ensure_array_like, t as attr_class } from "../../chunks/server.js";
import "../../chunks/navigation.js";
import { t as app } from "../../chunks/app.svelte.js";
import { n as Face_slightly_smiling, t as User } from "../../chunks/user.js";
import { t as Plus } from "../../chunks/plus.js";
// src/routes/+page.svelte
function _page($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let name = "";
		const valid = derived(() => name.trim().length >= 2 && name.trim().length <= 16);
		const error = derived(() => "");
		$$renderer.push(`<main class="main center svelte-1uha8ag"><h1 class="display svelte-1uha8ag">Who is watching</h1> <div class="avatars svelte-1uha8ag"><!--[-->`);
		const each_array = ensure_array_like(app.profiles);
		for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
			let p = each_array[$$index];
			$$renderer.push(`<button class="p svelte-1uha8ag" data-nav=""${attr("aria-label", `Continue as ${p.name}`)}><span${attr_class("av svelte-1uha8ag", void 0, { "on": app.profileId === p.id })}>`);
			if (p.icon === "smile") {
				$$renderer.push("<!--[0-->");
				Face_slightly_smiling($$renderer, { size: 56 });
			} else {
				$$renderer.push("<!--[-1-->");
				User($$renderer, { size: 56 });
			}
			$$renderer.push(`<!--]--></span> <span${attr_class("name svelte-1uha8ag", void 0, { "on": app.profileId === p.id })}>${escape_html(p.name)}</span></button>`);
		}
		$$renderer.push(`<!--]--> <button class="p svelte-1uha8ag" data-nav="" aria-label="Add a profile"><span class="av add svelte-1uha8ag">`);
		Plus($$renderer, { size: 48 });
		$$renderer.push(`<!----></span> <span class="name dim svelte-1uha8ag">Add</span></button></div> <p class="hint mono svelte-1uha8ag">↑↓←→ move · ENTER choose · ? shortcuts</p> `);
		if (app.addProfileOpen) {
			$$renderer.push(`<!--[0--><button class="scrim svelte-1uha8ag" aria-label="Close"></button> <form class="dialog svelte-1uha8ag" data-modal=""><h2 class="display svelte-1uha8ag">New profile</h2> <label class="field svelte-1uha8ag"><span class="lbl svelte-1uha8ag">Name</span> <input data-nav=""${attr("value", name)} placeholder="e.g. Ayu" maxlength="16"${attr("aria-invalid", !!error())} class="svelte-1uha8ag"/></label> `);
			if (error()) $$renderer.push(`<!--[0--><p class="err svelte-1uha8ag">${escape_html(error())}</p>`);
			else $$renderer.push("<!--[-1-->");
			$$renderer.push(`<!--]--> <div class="actions svelte-1uha8ag"><button type="button" class="btn btn-ghost" data-nav="">Cancel</button> <button type="submit" class="btn btn-accent" data-nav=""${attr("data-nav-disabled", !valid())}>Create</button></div></form>`);
		} else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--></main>`);
	});
}
export { _page as default };

//# sourceMappingURL=_page.svelte.js.map