<script lang="ts">
	import { movies, shows, music } from '#lib/data/content';
	import SearchBar from '#lib/components/SearchBar.svelte';
	import ThumbTile from '#lib/components/ThumbTile.svelte';

	let q = $state('');

	const pool = [...movies, ...shows, ...music];
	const hits = $derived(
		q.trim() ? pool.filter((m) => m.title.toLowerCase().includes(q.trim().toLowerCase())) : pool.slice(0, 6)
	);
	const movieHits = $derived(hits.filter((m) => m.kind === 'movie').slice(0, 3));
	const otherHits = $derived(hits.filter((m) => m.kind !== 'movie').slice(0, 3));
</script>

<main class="main scroller">
	<div class="top">
		<SearchBar bind:value={q} placeholder="Type to search…" width={1120} />
	</div>

	<p class="keys mono">A B C D E F G H I J K L M N O P Q R S T U V W X Y Z 0-9</p>

	{#if movieHits.length}
		<p class="cat">Movies ({movieHits.length})</p>
		<div class="row">
			{#each movieHits as m (m.id)}
				<ThumbTile title={m.title} img={m.img} picHeight={120} href={`/media/${m.id}`} />
			{/each}
		</div>
	{/if}

	{#if otherHits.length}
		<p class="cat">Shows and more ({otherHits.length})</p>
		<div class="row">
			{#each otherHits as m (m.id)}
				<ThumbTile title={m.title} img={m.img} picHeight={120} href={`/media/${m.id}`} />
			{/each}
		</div>
	{/if}

	{#if !hits.length}
		<p class="muted">Nothing found for “{q}”. Try another title.</p>
	{/if}
</main>

<style>
	.top {
		display: flex;
		align-items: center;
	}

	.keys {
		font-size: 16px;
		color: var(--crmdim);
		letter-spacing: 0.06em;
	}

	.cat {
		font-size: 18px;
		font-weight: 700;
		color: var(--cream);
	}
</style>
