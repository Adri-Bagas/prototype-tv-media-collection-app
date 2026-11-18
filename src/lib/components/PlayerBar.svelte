<script lang="ts">
	import { SkipBack, SkipForward, RotateCcw, RotateCw, Play, Pause } from '@lucide/svelte';

	let {
		playing = $bindable(true),
		progress = $bindable(38),
		total = 5400,
		flags = ['4K HDR', 'EN 5.1', 'ID subs']
	}: {
		playing?: boolean;
		progress?: number;
		total?: number;
		flags?: string[];
	} = $props();

	const clock = (s: number) => {
		const h = Math.floor(s / 3600);
		const m = Math.floor((s % 3600) / 60);
		const sec = Math.floor(s % 60);
		const mm = String(m).padStart(2, '0');
		const ss = String(sec).padStart(2, '0');
		return h > 0 ? `${h}:${mm}:${ss}` : `${mm}:${ss}`;
	};

	const elapsed = $derived(Math.round((progress / 100) * total));
	const times = $derived(`${clock(elapsed)}  /  ${clock(total)}`);
</script>

<div class="player">
	<div class="transport">
		<button class="icon" data-nav onclick={() => (progress = Math.max(0, progress - 4))} aria-label="Back 15 seconds">
			<SkipBack size={34} />
		</button>
		<button class="icon" data-nav onclick={() => (progress = Math.max(0, progress - 1))} aria-label="Rewind">
			<RotateCcw size={28} />
		</button>
		<button class="play" data-nav onclick={() => (playing = !playing)} aria-label={playing ? 'Pause' : 'Play'}>
			{#if playing}<Pause size={34} />{:else}<Play size={34} />{/if}
		</button>
		<button class="icon" data-nav onclick={() => (progress = Math.min(100, progress + 1))} aria-label="Fast forward">
			<RotateCw size={28} />
		</button>
		<button class="icon" data-nav onclick={() => (progress = Math.min(100, progress + 4))} aria-label="Forward 15 seconds">
			<SkipForward size={34} />
		</button>
	</div>

	<div class="flags">
		{#each flags as f (f)}
			<span class="flag mono">{f}</span>
		{/each}
	</div>

	<button
		class="scrub"
		data-nav
		aria-label="Seek"
		onclick={(e) => {
			const box = e.currentTarget.getBoundingClientRect();
			progress = Math.round(Math.max(0, Math.min(1, (e.clientX - box.left) / box.width)) * 100);
		}}
	>
		<span class="rail"><span class="done" style:width={`${progress}%`}></span></span>
		<span class="knob" style:left={`calc(${progress}% - 8px)`}></span>
	</button>

	<span class="times mono">{times}</span>
</div>

<style>
	.player {
		width: 1000px;
		flex: 0 0 auto;
		display: flex;
		flex-direction: column;
		gap: 8px;
		padding: 16px;
		border-radius: 8px;
		background: linear-gradient(180deg, var(--cardtop), var(--cardbot));
	}

	.transport {
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 24px;
		height: 76px;
	}

	.icon {
		display: grid;
		place-items: center;
		color: var(--cream);
	}

	.play {
		width: 76px;
		height: 76px;
		flex: 0 0 76px;
		border-radius: 38px;
		display: grid;
		place-items: center;
		background: var(--brass);
		color: #fff;
	}

	.flags {
		display: flex;
		gap: 8px;
	}

	.flag {
		padding: 6px 12px;
		border-radius: 12px;
		background: var(--velvet);
		color: var(--cream);
		font-size: 16px;
	}

	.scrub {
		position: relative;
		height: 20px;
		display: flex;
		align-items: center;
		border-radius: 4px;
	}

	.rail {
		width: 100%;
		height: 8px;
		border-radius: 4px;
		background: var(--velvet);
		overflow: hidden;
	}

	.done {
		display: block;
		height: 100%;
		background: var(--brass);
	}

	.knob {
		position: absolute;
		width: 16px;
		height: 16px;
		border-radius: 50%;
		background: var(--brass);
		border: 2px solid var(--cream);
	}

	.times {
		font-size: 16px;
		color: var(--crmdim);
	}
</style>
