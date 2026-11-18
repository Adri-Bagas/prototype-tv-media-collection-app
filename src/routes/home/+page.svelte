<script lang="ts">
	import { goto } from '$app/navigation';
	import { app } from '#lib/stores/app.svelte';
	import { byId, type MediaItem } from '#lib/data/content';
	import SectionTitle from '#lib/components/SectionTitle.svelte';
	import PosterTile from '#lib/components/PosterTile.svelte';
	import { ChevronLeft, ChevronRight, Play, Plus, Check } from '@lucide/svelte';

	const slides = [
		{ img: '/media/m01.jpg', title: 'Premiere night', sub: 'New arrivals every Friday', id: 'dune' },
		{ img: '/media/m36.jpg', title: 'Dune Part Two', sub: 'Now streaming in 4K HDR', id: 'dune' },
		{ img: '/media/m21.jpg', title: 'Harbor Lights', sub: 'New season, tonight 20:00', id: 'harbor-lights' },
		{ img: '/media/m16.jpg', title: 'Jazz Archive', sub: '24 albums remastered', id: 'jazz-archive' }
	];

	let index = $state(0);
	const slide = $derived(slides[index]);

	const continueWatching = $derived(
		['interstellar', 'dune', 'evening-news', 'jazz-archive'].map((id) => byId(id)).filter((m): m is MediaItem => !!m)
	);

	const saved = $derived(app.myList.includes(slide.id));
</script>

<main class="main">
	<SectionTitle title="Media Center" />

	<section class="hero" style:background-image={`url(${slide.img})`}>
		<button class="nav" data-nav onclick={() => (index = (index + 3) % 4)} aria-label="Previous feature">
			<ChevronLeft size={24} />
		</button>

		<div class="ctr">
			<h1 class="display">{slide.title}</h1>
			<p class="sub">{slide.sub}</p>
			<div class="dots" aria-hidden="true">
				{#each slides as s, i (s.title)}
					<span class="dot" class:on={i === index}></span>
				{/each}
			</div>
			<div class="btns">
				<button class="play" data-nav onclick={() => goto(`/playback/${slide.id}`)}>
					<Play size={22} /> Play
				</button>
				<button class="list" data-nav onclick={() => app.toggleList(slide.id, slide.title)}>
					{#if saved}<Check size={22} />{:else}<Plus size={22} />{/if}
					My List
				</button>
			</div>
		</div>

		<button class="nav" data-nav onclick={() => (index = (index + 1) % 4)} aria-label="Next feature">
			<ChevronRight size={24} />
		</button>
	</section>

	<SectionTitle title="Continue watching" count="6" />

	<div class="row">
		{#each continueWatching as item (item.id)}
			<PosterTile {item} />
		{/each}
	</div>
</main>

<style>
	.hero {
		position: relative;
		height: 160px;
		flex: 0 0 160px;
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: 20px 24px;
		border-radius: 8px;
		background-color: var(--woodlight);
		background-size: cover;
		background-position: center;
		box-shadow: 0 10px 24px #0000001f;
	}

	.hero::before {
		content: '';
		position: absolute;
		inset: 0;
		border-radius: 8px;
		background: #00000088;
	}

	.nav,
	.ctr {
		position: relative;
		z-index: 1;
	}

	.nav {
		width: 44px;
		height: 44px;
		flex: 0 0 44px;
		border-radius: 50%;
		display: grid;
		place-items: center;
		background: var(--brass);
		color: #fff;
		box-shadow: 0 6px 16px #00000059;
	}

	.ctr {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 5px;
		color: #fff;
		text-align: center;
	}

	h1 {
		font-family: var(--display);
		font-size: 30px;
		font-weight: 700;
		line-height: 1;
		text-shadow: 0 2px 10px #00000099;
	}

	.sub {
		font-size: 17px;
		line-height: 1;
		text-shadow: 0 2px 10px #00000099;
	}

	.dots {
		display: flex;
		gap: 8px;
		margin-top: 2px;
	}

	.dot {
		width: 12px;
		height: 12px;
		border-radius: 50%;
		background: var(--woodlight);
	}

	.dot.on {
		background: var(--brass);
	}

	.btns {
		display: flex;
		gap: 12px;
		align-items: center;
		justify-content: center;
		margin-top: 3px;
	}

	.play,
	.list {
		display: flex;
		align-items: center;
		gap: 10px;
		padding: 8px 20px;
		border-radius: 8px;
		font-size: 18px;
		color: #fff;
	}

	.play {
		background: var(--primary);
		font-weight: 700;
	}

	.list {
		background: #00000066;
		border: 1.5px solid var(--cream);
	}
</style>
