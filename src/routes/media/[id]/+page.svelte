<script lang="ts">
	import { page } from '$app/state';
	import { goto } from '$app/navigation';
	import { app } from '#lib/stores/app.svelte';
	import { byId } from '#lib/data/content';
	import { Play, Plus, Check } from '@lucide/svelte';

	const item = $derived(byId(page.params.id ?? '') ?? byId('dune')!);
	const tags = $derived(item.tags ?? []);
	const metaLine = $derived([item.year, item.genre, item.duration, item.rating ? `${item.rating} ★` : ''].filter(Boolean).join(' · '));
	const inList = $derived(app.myList.includes(item.id));
</script>

<main class="main scroller" style:gap="16px">
	<section class="hero" style:background-image={`url(${item.img})`}>
		<button class="play-round" data-nav onclick={() => goto(`/playback/${item.id}`)} aria-label={`Play ${item.title}`}>
			<Play size={40} />
		</button>
	</section>

	<h1 class="display">{item.title}</h1>
	<p class="meta">{metaLine}</p>
	<p class="match">98% Match · A {item.genre?.toLowerCase() ?? 'great'} story</p>
	<p class="over">{item.desc ?? ''}</p>

	<div class="cast">
		{#each item.cast ?? [] as c (c)}
			<span class="chip">{c}</span>
		{/each}
	</div>

	<button class="playbtn" data-nav onclick={() => goto(`/playback/${item.id}`)}>Play</button>
	{#if item.kind === 'show'}
		<a class="episodes" data-nav href={`/shows/${item.id}`}>Episodes</a>
	{/if}
	<button class="listbtn" data-nav onclick={() => app.toggleList(item.id, item.title)}>
		{#if inList}<Check size={20} /> In My List{:else}<Plus size={20} /> Add to My List{/if}
	</button>

	{#if tags.length}
		<p class="tags">Tagged {tags.join(' · ')}</p>
	{/if}
</main>

<style>
	.hero {
		height: 300px;
		flex: 0 0 300px;
		display: grid;
		place-items: center;
		border-radius: 8px;
		background-color: var(--woodlight);
		background-size: cover;
		background-position: center;
		box-shadow: 0 12px 28px #0000002e;
	}

	.play-round {
		width: 96px;
		height: 96px;
		border-radius: 48px;
		display: grid;
		place-items: center;
		background: linear-gradient(180deg, var(--seahigh), var(--sealow));
		color: #fff;
		box-shadow: 0 12px 30px #00000059;
	}

	h1 {
		font-family: var(--display);
		font-size: 32px;
		font-weight: 700;
		line-height: 1.1;
	}

	.meta,
	.over {
		font-size: 18px;
		color: var(--crmdim);
	}

	.match {
		font-size: 18px;
		color: var(--brass);
	}

	.cast {
		display: flex;
		gap: 12px;
	}

	.chip {
		padding: 8px 16px;
		border-radius: 20px;
		border: 1.5px solid var(--brass);
		font-size: 18px;
		color: var(--cream);
	}

	.playbtn {
		width: 320px;
		padding: 16px;
		border-radius: 8px;
		background: linear-gradient(180deg, var(--seahigh), var(--sealow));
		color: #fff;
		font-size: 20px;
		font-weight: 700;
		text-align: center;
	}

	.episodes {
		font-size: 17px;
		color: var(--brass);
		align-self: flex-start;
	}

	.listbtn {
		display: flex;
		align-items: center;
		gap: 10px;
		align-self: flex-start;
		font-size: 17px;
		color: var(--cream);
	}

	.tags {
		font-size: 16px;
		color: var(--crmdim);
	}
</style>
