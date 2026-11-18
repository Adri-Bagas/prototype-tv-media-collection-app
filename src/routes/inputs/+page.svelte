<script lang="ts">
	import { app } from '#lib/stores/app.svelte';
	import { inputs } from '#lib/data/content';
	import SectionTitle from '#lib/components/SectionTitle.svelte';
	import SourceRow from '#lib/components/SourceRow.svelte';
</script>

<main class="main scroller" style:gap="14px">
	<SectionTitle title="Inputs" />

	{#each inputs as i (i.id)}
		<SourceRow
			title={i.title}
			meta={i.meta}
			icon={i.icon}
			active={i.status === 'active'}
			onclick={() => app.toast(`${i.title} · ${i.status}`)}
		/>
	{/each}

	<p class="muted">Long-press OK to rename a source.</p>
</main>
