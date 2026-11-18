<script lang="ts">
	import { albums } from '#lib/data/content';
	import SectionTitle from '#lib/components/SectionTitle.svelte';
	import SearchBar from '#lib/components/SearchBar.svelte';
	import ThumbTile from '#lib/components/ThumbTile.svelte';
	import { Play, ChevronLeft, ChevronRight, X } from '@lucide/svelte';

	let q = $state('');
	let viewer = $state(-1);

	const all = $derived(albums.filter((a) => a.title.toLowerCase().includes(q.toLowerCase())));
	const current = $derived(viewer >= 0 ? all[viewer % all.length] : null);

	function step(d: number) {
		if (current) viewer = (viewer + d + all.length) % all.length;
	}
</script>

<main class="main scroller">
	<div class="top">
		<SearchBar bind:value={q} placeholder="Search photos…" width={560} />
	</div>

	<SectionTitle title="Albums" count="4" />

	<div class="row">
		{#each all.slice(0, 3) as a, i (a.id)}
			<ThumbTile title={a.title} img={a.img} onclick={() => (viewer = i)} />
		{/each}
	</div>

	<SectionTitle title="Timeline" />

	<div class="row">
		{#each all.slice(3, 6) as a, i (a.id)}
			<ThumbTile title={a.title} img={a.img} onclick={() => (viewer = i + 3)} />
		{/each}
	</div>

	<button class="slide" data-nav onclick={() => (viewer = 0)}>
		<Play size={20} /> Slideshow
	</button>

	{#if current}
		<div class="viewer" data-modal role="dialog" aria-label="Photo slideshow">
			<div class="frame" style:background-image={`url(${current.img})`}></div>
			<div class="vbar">
				<button class="vbtn" data-nav onclick={() => step(-1)} aria-label="Previous photo"><ChevronLeft size={30} /></button>
				<span class="cap display">{current.title}</span>
				<button class="vbtn" data-nav onclick={() => step(1)} aria-label="Next photo"><ChevronRight size={30} /></button>
				<button class="vbtn" data-nav onclick={() => (viewer = -1)} aria-label="Close slideshow"><X size={28} /></button>
			</div>
		</div>
	{/if}
</main>

<style>
	.top {
		display: flex;
		align-items: center;
		gap: 24px;
	}

	.slide {
		align-self: center;
		display: flex;
		align-items: center;
		gap: 10px;
		padding: 8px 16px;
		border-radius: 8px;
		background: var(--brass);
		color: #fff;
		font-size: 18px;
		font-weight: 700;
	}

	.viewer {
		position: absolute;
		inset: 0;
		z-index: 60;
		display: grid;
		grid-template-rows: 1fr auto;
		padding: 32px;
		gap: 16px;
		background: #000000e6;
	}

	.frame {
		background-size: contain;
		background-position: center;
		background-repeat: no-repeat;
	}

	.vbar {
		display: flex;
		align-items: center;
		gap: 16px;
		justify-content: center;
	}

	.cap {
		font-family: var(--display);
		font-size: 24px;
		color: #fff;
		min-width: 260px;
		text-align: center;
	}

	.vbtn {
		width: 52px;
		height: 52px;
		border-radius: 50%;
		display: grid;
		place-items: center;
		background: #ffffff26;
		color: #fff;
	}
</style>
