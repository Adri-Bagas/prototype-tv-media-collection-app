<script lang="ts">
	import { app } from '#lib/stores/app.svelte';
	import { sources } from '#lib/data/content';
	import SectionTitle from '#lib/components/SectionTitle.svelte';
	import SourceRow from '#lib/components/SourceRow.svelte';
</script>

<main class="main" style:gap="16px">
	<SectionTitle title="Media sources" count={String(sources.length)} />

	{#each sources as s (s.id)}
		<SourceRow title={s.title} meta={s.meta} icon={s.icon} onclick={() => app.toast(`Scanning ${s.title}…`)} />
	{/each}

	<p class="muted">Last scanned 2 hours ago</p>
</main>
