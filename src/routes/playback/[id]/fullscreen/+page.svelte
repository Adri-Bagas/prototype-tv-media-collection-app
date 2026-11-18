<script lang="ts">
	import { page } from '$app/state';
	import { goto } from '$app/navigation';
	import { byId } from '#lib/data/content';
	import { ChevronLeft, SkipBack, SkipForward, RotateCcw, RotateCw, Play, Pause } from '@lucide/svelte';

	const item = $derived(byId(page.params.id ?? '') ?? byId('dune')!);

	let playing = $state(true);
	let progress = $state(38);

	const clock = (s: number) => {
		const h = Math.floor(s / 3600);
		const m = Math.floor((s % 3600) / 60);
		const sec = Math.floor(s % 60);
		return h ? `${h}:${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')}` : `${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
	};
	const total = 9960;
	const elapsed = $derived(Math.round((progress / 100) * total));
</script>

<div class="full" style:background-image={`url(${item.img})`}>
	<header>
		<button class="back" data-nav onclick={() => goto(`/playback/${item.id}`)} aria-label="Back to playback">
			<ChevronLeft size={30} /> <span>{item.title}</span>
		</button>
		<span class="clock mono">19:42</span>
	</header>

	<footer>
		<h1 class="display">{item.title}</h1>
		<p class="meta">{[item.year, item.genre, '4K HDR', 'EN 5.1'].filter(Boolean).join(' · ')}</p>

		<button class="scrub" data-nav aria-label="Seek" onclick={(e) => {
			const box = e.currentTarget.getBoundingClientRect();
			progress = Math.round(((e.clientX - box.left) / box.width) * 100);
		}}>
			<span class="done" style:width={`${progress}%`}></span>
			<span class="knob" style:left={`calc(${progress}% - 9px)`}></span>
		</button>

		<div class="transport">
			<button class="ib" data-nav onclick={() => (progress = Math.max(0, progress - 5))} aria-label="Previous"><SkipBack size={32} /></button>
			<button class="ib" data-nav onclick={() => (progress = Math.max(0, progress - 1))} aria-label="Rewind"><RotateCcw size={28} /></button>
			<button class="pp" data-nav onclick={() => (playing = !playing)} aria-label={playing ? 'Pause' : 'Play'}>
				{#if playing}<Pause size={30} />{:else}<Play size={30} />{/if}
			</button>
			<button class="ib" data-nav onclick={() => (progress = Math.min(100, progress + 1))} aria-label="Fast forward"><RotateCw size={28} /></button>
			<button class="ib" data-nav onclick={() => (progress = Math.min(100, progress + 5))} aria-label="Next"><SkipForward size={32} /></button>
		</div>

		<span class="times mono">{clock(elapsed)} / {clock(total)}</span>
	</footer>
</div>

<style>
	.full {
		position: absolute;
		inset: 0;
		width: 1280px;
		height: 720px;
		background-size: cover;
		background-position: center;
		background-color: #000;
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		color: #fff;
	}

	header {
		height: 96px;
		padding: 0 32px;
		display: flex;
		align-items: center;
		justify-content: space-between;
		background: linear-gradient(180deg, #000000cc, #00000000);
	}

	.back {
		display: flex;
		align-items: center;
		gap: 12px;
		color: #fff;
		font-size: 20px;
	}

	footer {
		height: 220px;
		padding: 20px 32px;
		display: flex;
		flex-direction: column;
		justify-content: flex-end;
		gap: 12px;
		background: linear-gradient(0deg, #000000cc, #00000000);
	}

	h1 {
		font-family: var(--display);
		font-size: 32px;
		font-weight: 700;
		line-height: 1.1;
	}

	.meta {
		font-size: 16px;
		color: #fff;
		opacity: 0.85;
	}

	.scrub {
		position: relative;
		height: 20px;
		display: flex;
		align-items: center;
		border-radius: 4px;
	}

	.scrub::before {
		content: '';
		position: absolute;
		inset: 6px 0;
		border-radius: 4px;
		background: #ffffff40;
	}

	.done {
		position: relative;
		height: 8px;
		border-radius: 4px;
		background: var(--brass);
		z-index: 1;
	}

	.knob {
		position: absolute;
		width: 18px;
		height: 18px;
		border-radius: 50%;
		background: #fff;
		z-index: 2;
	}

	.transport {
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 32px;
	}

	.ib {
		color: #fff;
	}

	.pp {
		width: 68px;
		height: 68px;
		border-radius: 34px;
		display: grid;
		place-items: center;
		background: #fff;
		color: #111827;
	}

	.times {
		font-size: 15px;
		color: #ffffffcc;
	}
</style>
