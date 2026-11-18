<script lang="ts">
	import { shows } from '#lib/data/content';
	import SectionTitle from '#lib/components/SectionTitle.svelte';
	import SearchBar from '#lib/components/SearchBar.svelte';
	import Chip from '#lib/components/Chip.svelte';
	import PosterTile from '#lib/components/PosterTile.svelte';

	const chips = ['All', 'Drama', 'Comedy', 'Docs'];
	let q = $state('');
	let chip = $state('All');

	const list = $derived(
		shows.filter(
			(s) =>
				s.title.toLowerCase().includes(q.toLowerCase()) && (chip === 'All' || (s.tags ?? []).includes(chip))
		)
	);
</script>

<main class="main scroller" style:gap="16px">
	<div class="top">
		<SearchBar bind:value={q} placeholder="Search shows…" width={560} />
	</div>

	<div class="chips">
		{#each chips as c (c)}
			<Chip label={c} active={chip === c} onclick={() => (chip = c)} />
		{/each}
	</div>

	<SectionTitle title="TV Shows" count={String(list.length)} />

	{#if list.length}
		<div class="grid">
			{#each list as s (s.id)}
				<PosterTile item={s} />
			{/each}
		</div>
	{:else}
		<p class="muted">No shows in “{chip}”.</p>
	{/if}
</main>

<style>
	.top {
		display: flex;
		align-items: center;
		gap: 24px;
	}

	.chips {
		display: flex;
		gap: 12px;
	}

	.grid {
		display: grid;
		grid-template-columns: repeat(4, 1fr);
		gap: 24px;
	}
</style>
