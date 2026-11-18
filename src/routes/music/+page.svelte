<script lang="ts">
	import { music, tracks } from '#lib/data/content';
	import SectionTitle from '#lib/components/SectionTitle.svelte';
	import SearchBar from '#lib/components/SearchBar.svelte';
	import Chip from '#lib/components/Chip.svelte';
	import PosterTile from '#lib/components/PosterTile.svelte';
	import SourceRow from '#lib/components/SourceRow.svelte';

	const chips = ['All', 'Artists', 'Albums', 'Playlists'];
	let q = $state('');
	let chip = $state('All');

	const artists = $derived(
		music.filter((m) => m.title.toLowerCase().includes(q.toLowerCase()) && chip !== 'Playlists')
	);
</script>

<main class="main scroller">
	<div class="top">
		<SearchBar bind:value={q} placeholder="Search music…" width={560} />
	</div>

	<div class="chips">
		{#each chips as c (c)}
			<Chip label={c} active={chip === c} onclick={() => (chip = c)} />
		{/each}
	</div>

	<SectionTitle title="Artists" count="9" />

	<div class="row">
		{#each artists as a (a.id)}
			<PosterTile item={a} compact />
		{/each}
	</div>

	<SectionTitle title="Recently played" />

	{#each tracks as t (t.id)}
		<SourceRow title={t.title} meta={t.meta} icon="music" href="/playback/jazz-archive" />
	{/each}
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
</style>
