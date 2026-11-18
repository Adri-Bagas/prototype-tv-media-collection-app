<script lang="ts">
	import { app } from '#lib/stores/app.svelte';
	import SidePanel from '#lib/components/SidePanel.svelte';
	import { Volume2, VolumeX, Minus, Plus } from '@lucide/svelte';

	const aspects = ['16:9', '4:3', 'Zoom', 'Cinema'];
	const pictures = ['Vivid', 'Cinema', 'Standard', 'Game'];
	const sleepers = ['Off', '15 min', '30 min', '60 min', '90 min'];
	const outputs = ['Stereo', 'TV speakers', 'Optical', 'HDMI ARC'];

	const levels = [0, 15, 30, 42, 55, 70, 85, 100];
</script>

<SidePanel open={app.tvPanel} title="TV controls" subtitle="Quick settings · press C" onclose={() => (app.tvPanel = false)}>
	<div class="vol card-solid">
		<div class="vol-head">
			<span class="muted">Volume</span>
			<span class="mono big">{app.muted ? 'MUTE' : app.volume}</span>
		</div>
		<div class="vol-row">
			<button class="round" data-nav onclick={() => app.setVolume(app.volume - 5)} aria-label="Volume down">
				<Minus size={20} />
			</button>
			<div class="meter">
				<span style:width={`${app.muted ? 0 : app.volume}%`}></span>
			</div>
			<button class="round" data-nav onclick={() => app.setVolume(app.volume + 5)} aria-label="Volume up">
				<Plus size={20} />
			</button>
		</div>
		<div class="levels">
			{#each levels as lvl (lvl)}
				<button class="level mono" class:on={app.volume >= lvl && !app.muted} data-nav onclick={() => app.setVolume(lvl)}>
					{lvl}
				</button>
			{/each}
		</div>
		<button class="mute" data-nav onclick={() => (app.muted = !app.muted)}>
			{#if app.muted}<VolumeX size={18} />{/if}
			{#if !app.muted}<Volume2 size={18} />{/if}
			{app.muted ? 'Unmute' : 'Mute'}
		</button>
	</div>

	<button class="row-btn" data-nav onclick={() => { app.aspect = app.cycle(app.aspect, aspects); app.toast(`Aspect: ${app.aspect}`); }}>
		<span>Aspect</span><span class="val">{app.aspect}</span>
	</button>
	<button class="row-btn" data-nav onclick={() => { app.pictureMode = app.cycle(app.pictureMode, pictures); app.toast(`Picture mode: ${app.pictureMode}`); }}>
		<span>Picture mode</span><span class="val">{app.pictureMode}</span>
	</button>
	<button class="row-btn" data-nav onclick={() => { app.sleepTimer = app.cycle(app.sleepTimer, sleepers); app.toast(`Sleep timer: ${app.sleepTimer}`); }}>
		<span>Sleep timer</span><span class="val">{app.sleepTimer}</span>
	</button>
	<button class="row-btn" data-nav onclick={() => { app.audioOutput = app.cycle(app.audioOutput, outputs); app.toast(`Audio output: ${app.audioOutput}`); }}>
		<span>Audio output</span><span class="val">{app.audioOutput}</span>
	</button>
</SidePanel>

<style>
	.vol {
		padding: 16px;
		display: flex;
		flex-direction: column;
		gap: 10px;
	}

	.vol-head {
		display: flex;
		align-items: baseline;
		justify-content: space-between;
	}

	.big {
		font-size: 26px;
		color: var(--brass);
	}

	.vol-row {
		display: flex;
		align-items: center;
		gap: 12px;
	}

	.round {
		width: 40px;
		height: 40px;
		flex: 0 0 40px;
		border-radius: 50%;
		display: grid;
		place-items: center;
		background: var(--velvet);
		color: var(--cream);
	}

	.meter {
		flex: 1;
		height: 8px;
		border-radius: 4px;
		background: var(--velvet);
		overflow: hidden;
	}

	.meter span {
		display: block;
		height: 100%;
		background: var(--brass);
		transition: width 120ms ease;
	}

	.levels {
		display: flex;
		gap: 6px;
	}

	.level {
		flex: 1;
		height: 32px;
		border-radius: 6px;
		background: var(--velvet);
		color: var(--crmdim);
		font-size: 13px;
	}

	.level.on {
		color: #fff;
		background: linear-gradient(180deg, var(--seahigh), var(--sealow));
	}

	.mute {
		align-self: flex-start;
		display: inline-flex;
		align-items: center;
		gap: 8px;
		padding: 8px 14px;
		border-radius: 20px;
		border: 1.5px solid var(--brass);
		color: var(--cream);
		font-size: 15px;
	}

	.row-btn {
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: 16px;
		border-radius: 8px;
		background: linear-gradient(180deg, var(--cardtop), var(--cardbot));
		color: var(--cream);
		font-size: 20px;
	}

	.val {
		font-size: 16px;
		color: var(--crmdim);
	}
</style>
