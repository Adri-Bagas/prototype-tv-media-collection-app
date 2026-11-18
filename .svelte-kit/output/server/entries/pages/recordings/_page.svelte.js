import { a as derived, g as escape_html, n as attr_style, s as ensure_array_like } from "../../../chunks/server.js";
import { t as app } from "../../../chunks/app.svelte.js";
import { t as SourceRow } from "../../../chunks/SourceRow.js";
// src/routes/recordings/+page.svelte
function _page($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		const scheduled = derived(() => app.recordings.filter((r) => r.state === "scheduled"));
		const done = derived(() => app.recordings.filter((r) => r.state === "recorded"));
		$$renderer.push(`<main class="main scroller"${attr_style("", { gap: "14px" })}><h1 class="display svelte-3lena1">Recordings</h1> <p class="label svelte-3lena1">Scheduled</p> <!--[-->`);
		const each_array = ensure_array_like(scheduled());
		for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
			let r = each_array[$$index];
			SourceRow($$renderer, {
				title: r.title,
				meta: r.meta,
				icon: "calendar-clock",
				onclick: () => app.toast(`Cancel recording for ${r.title}?`)
			});
		}
		$$renderer.push(`<!--]--> <p class="label svelte-3lena1">Recorded shows</p> <!--[-->`);
		const each_array_1 = ensure_array_like(done());
		for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
			let r = each_array_1[$$index_1];
			SourceRow($$renderer, {
				title: r.title,
				meta: r.meta,
				icon: "disc",
				onclick: () => app.removeRecording(r.id)
			});
		}
		$$renderer.push(`<!--]--> <p class="muted">${escape_html(app.recordingUsed)} GB of ${escape_html(app.recordingTotal)} GB used · press OK on a recording to delete it</p></main>`);
	});
}
export { _page as default };

//# sourceMappingURL=_page.svelte.js.map