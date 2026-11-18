<script lang="ts">
	import { page } from '$app/state';
	import { goto } from '$app/navigation';
	import { byId } from '#lib/data/content';
	import PlayerBar from '#lib/components/PlayerBar.svelte';
	import { Play, Maximize } from '@lucide/svelte';

	const item = $derived(byId(page.params.id ?? '') ?? byId('dune')!);
</script>

<main class="main centered" style:gap="16px">
	<div class="art" style:background-image={`url(${item.img})`}>
		<button class="play" data-nav onclick={() => goto(`/playback/${item.id}/fullscreen`)} aria-label="Play fullscreen">
			<Play size={40} />
		</button>
	</div>

	<h1 class="display">{item.title}</h1>

	<PlayerBar />

	<a class="fs" data-nav href={`/playback/${item.id}/fullscreen`}><Maximize size={18} /> Fullscreen</a>
</main>

<style>
	.centered {
		align-items: center;
		justify-content: center;
	}

	.art {
		width: 880px;
		height: 400px;
		flex: 0 0 400px;
		display: grid;
		place-items: center;
		border-radius: 8px;
		background-color: var(--woodlight);
		background-size: cover;
		background-position: center;
		box-shadow: 0 12px 30px #00000033;
	}

	.play {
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

	.fs {
		display: flex;
		align-items: center;
		gap: 8px;
		font-size: 16px;
		color: var(--crmdim);
	}
</style>
