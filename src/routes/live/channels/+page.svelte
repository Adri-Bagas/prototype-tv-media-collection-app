<script lang="ts">
	import { goto } from '$app/navigation';
	import { channels } from '#lib/data/content';
	import SectionTitle from '#lib/components/SectionTitle.svelte';
	import Chip from '#lib/components/Chip.svelte';
	import SearchBar from '#lib/components/SearchBar.svelte';

	const chips = ['All', 'Favorites', 'Recent'];
	let chip = $state('All');
	let q = $state('');

	const list = $derived(
		channels.filter((c) => (chip === 'All' || (chip === 'Favorites' && c.live) || chip === 'Recent') && c.title.toLowerCase().includes(q.toLowerCase()))
	);
</script>

<main class="main" style:gap="16px">
	<SectionTitle title="Channels" count="12" />

	<div class="chips">
		{#each chips as c (c)}
			<Chip label={c} active={chip === c} onclick={() => (chip = c)} />
		{/each}
	</div>

	<SearchBar bind:value={q} placeholder="Search channels…" width={560} />

	{#each list as c, i (c.number)}
		<a class="ch" data-nav href="/live" class:first={i === 0} aria-label={`Channel ${c.number}, ${c.title}`}>
			<span class="n mono">{c.number}</span>
			<span class="tx">
				<span class="h">{c.title}</span>
				<span class="d">{c.meta}</span>
			</span>
		</a>
	{/each}

	<button class="to-guide" data-nav onclick={() => goto('/live/epg')}>Open the guide</button>
</main>

<style>
	.chips {
		display: flex;
		gap: 12px;
	}

	.ch {
		display: flex;
		align-items: center;
		gap: 16px;
		height: 78px;
		padding: 0 16px;
		border-radius: 8px;
		background: var(--leather);
		border: 4px solid transparent;
	}

	.ch.first {
		border-color: var(--brass);
	}

	.n {
		font-size: 24px;
		color: var(--brass);
	}

	.tx {
		display: flex;
		flex-direction: column;
		gap: 2px;
	}

	.h {
		font-size: 20px;
		font-weight: 700;
		color: var(--cream);
	}

	.d {
		font-size: 18px;
		color: var(--crmdim);
	}

	.to-guide {
		align-self: flex-start;
		font-size: 16px;
		color: var(--brass);
	}
</style>
