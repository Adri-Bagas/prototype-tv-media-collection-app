<script lang="ts">
	import { movies } from '#lib/data/content';
	import SectionTitle from '#lib/components/SectionTitle.svelte';
	import SearchBar from '#lib/components/SearchBar.svelte';
	import Chip from '#lib/components/Chip.svelte';
	import PosterTile from '#lib/components/PosterTile.svelte';

	const chips = ['All', 'Action', 'Drama', 'Comedy', 'New', 'Collections'];

	let q = $state('');
	let chip = $state('All');

	const list = $derived(
		movies.filter(
			(m) =>
				m.title.toLowerCase().includes(q.toLowerCase()) &&
				(chip === 'All' || (m.tags ?? []).includes(chip))
		)
	);
</script>

<main class="main scroller" style:gap="16px">
	<div class="top">
		<SearchBar bind:value={q} placeholder="Search movies…" width={560} />
		<a class="jump" data-nav href="/shows">TV Shows</a>
	</div>

	<div class="chips">
		{#each chips as c (c)}
			<Chip label={c} active={chip === c} onclick={() => (chip = c)} />
		{/each}
	</div>

	<SectionTitle title="Movies" count={String(list.length)} />

	{#if list.length}
		<div class="grid">
			{#each list as m (m.id)}
				<PosterTile item={m} />
			{/each}
		</div>
	{:else}
		<p class="muted">No movies match “{q}”.</p>
	{/if}
</main>

<style>
	.top {
		display: flex;
		align-items: center;
		gap: 24px;
	}

	.jump {
		height: 47px;
		display: inline-flex;
		align-items: center;
		padding: 0 24px;
		border-radius: 22px;
		border: 1.5px solid var(--brass);
		color: var(--cream);
		font-size: 20px;
		white-space: nowrap;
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
