<script lang="ts">
	import { page } from '$app/state';
	import { byId, episodes } from '#lib/data/content';
	import SourceRow from '#lib/components/SourceRow.svelte';

	const show = $derived(byId(page.params.id ?? '') ?? byId('harbor-lights')!);
</script>

<main class="main scroller" style:gap="14px">
	<h1 class="display">{show.title}</h1>
	<p class="muted">{show.meta} · {show.genre} · {show.duration}</p>

	{#each episodes as ep (ep.id)}
		<SourceRow
			title={`${ep.code}  ${ep.title}`}
			meta={`${ep.length} · ${ep.desc}`}
			icon="play"
			href={`/playback/${show.id}`}
		/>
	{/each}
</main>

<style>
	h1 {
		font-family: var(--display);
		font-size: 32px;
		font-weight: 700;
		line-height: 1.1;
	}

	.muted {
		font-size: 18px;
	}
</style>
