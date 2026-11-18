import { s as ensure_array_like } from "../../../chunks/server.js";
import { t as app } from "../../../chunks/app.svelte.js";
import "../../../chunks/navigation.js";
import { t as SectionTitle } from "../../../chunks/SectionTitle.js";
import { t as SourceRow } from "../../../chunks/SourceRow.js";
// src/routes/notifications/+page.svelte
function _page($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		$$renderer.push(`<main class="main">`);
		SectionTitle($$renderer, {
			title: "Notifications",
			count: String(app.notifications.length)
		});
		$$renderer.push(`<!----> `);
		const each_array = ensure_array_like(app.notifications);
		if (each_array.length !== 0) {
			$$renderer.push("<!--[-->");
			for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
				let n = each_array[$$index];
				SourceRow($$renderer, {
					title: n.title,
					meta: n.meta,
					icon: n.icon,
					onclick: () => {
						app.dismissNotification(n.id);
					}
				});
			}
		} else $$renderer.push(`<!--[!--><p class="muted">You are all caught up.</p>`);
		$$renderer.push(`<!--]--> `);
		if (app.notifPopup) $$renderer.push(`<!--[0--><div class="popup svelte-1ce0uvz"><p class="h svelte-1ce0uvz">Now playing on Living room TV</p> <p class="d svelte-1ce0uvz">Dune Part Two  42:18</p> <div class="btns svelte-1ce0uvz"><button class="ghost svelte-1ce0uvz" data-nav="">Dismiss</button> <button class="solid svelte-1ce0uvz" data-nav="">View</button></div></div>`);
		else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--></main>`);
	});
}
export { _page as default };

//# sourceMappingURL=_page.svelte.js.map