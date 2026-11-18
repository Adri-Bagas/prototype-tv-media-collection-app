<script lang="ts">
	import { app } from '#lib/stores/app.svelte';
	import SectionTitle from '#lib/components/SectionTitle.svelte';
	import Chip from '#lib/components/Chip.svelte';
	import SearchBar from '#lib/components/SearchBar.svelte';
	import SourceRow from '#lib/components/SourceRow.svelte';

	let tab = $state('Guide');
	let url = $state('');

	function go(value: string) {
		if (!value.trim()) return;
		app.toast(`Opening ${value.trim()}…`);
	}
</script>

<main class="main scroller" style:gap="14px">
	<div class="tabs">
		<Chip label="Guide" active={tab === 'Guide'} onclick={() => (tab = 'Guide')} />
		<Chip label="New tab" active={tab === 'New tab'} onclick={() => (tab = 'New tab')} />
	</div>

	<SearchBar bind:value={url} placeholder="Type address…" width={1120} onsubmit={go} />

	<SectionTitle title="Bookmarks" />

	{#each app.bookmarks as b (b.id)}
		<SourceRow title={b.title} meta={b.meta} icon="globe" onclick={() => app.toast(`Opening ${b.url}`)} />
	{/each}

	<p class="muted">Browse with the arrow keys; OK opens, BACK returns.</p>
</main>

<style>
	.tabs {
		display: flex;
		gap: 12px;
	}
</style>
