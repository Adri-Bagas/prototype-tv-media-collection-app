<script lang="ts">
	import { goto } from '$app/navigation';
	import { app } from '#lib/stores/app.svelte';
	import GuideBar from '#lib/components/GuideBar.svelte';
	import { Info } from '@lucide/svelte';

	let progress = $state(72);
</script>

<div class="still" style:background-image="url(/media/m41.jpg)">
	<div class="shade"></div>

	<div class="top">
		<button class="num mono" data-nav onclick={() => goto('/live/channels')} aria-label="Channel list">04</button>
		<div class="top-right">
			<span class="live"><span class="dot"></span>LIVE</span>
			<button class="info" data-nav onclick={() => (app.liveInfo = true)} aria-label="Live TV info">
				<Info size={24} />
				<span>Info</span>
			</button>
		</div>
	</div>

	<div class="info">
		<button class="guide" data-nav onclick={() => goto('/live/epg')} aria-label="Open the guide">
			<GuideBar name="MODERN FAMILY" number="04" />
		</button>

		<div class="prog">
			<button class="track" data-nav aria-label="Seek live buffer" onclick={(e) => {
				const box = e.currentTarget.getBoundingClientRect();
				progress = Math.round(((e.clientX - box.left) / box.width) * 100);
			}}>
				<span class="rail"><span class="fill" style:width={`${progress}%`}></span></span>
			</button>
			<p class="times mono">E12 Karma · 19:24 / 20:00</p>
		</div>
	</div>
</div>

<style>
	.still {
		position: absolute;
		inset: 0;
		width: 1280px;
		height: 720px;
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		padding: 32px;
		background-size: cover;
		background-position: center;
		background-color: #0f1b21;
		color: #fff;
	}

	.shade {
		position: absolute;
		left: 0;
		right: 0;
		top: 0;
		height: 283px;
		background: linear-gradient(180deg, #0f1b21, #ffffff00);
	}

	.top,
	.info {
		position: relative;
		z-index: 1;
	}

	.top {
		display: flex;
		align-items: center;
		justify-content: space-between;
	}

	.num {
		font-size: 32px;
		color: #fff;
		text-shadow: 0 2px 10px #00000099;
	}

	.top-right {
		display: flex;
		align-items: center;
		gap: 12px;
	}

	.live {
		display: flex;
		align-items: center;
		gap: 8px;
		padding: 8px 16px;
		border-radius: 16px;
		background: var(--danger);
		font-size: 18px;
		font-weight: 700;
	}

	.info {
		display: flex;
		align-items: center;
		gap: 8px;
		padding: 8px 16px;
		border-radius: 16px;
		background: #ffffff26;
		border: 1.5px solid #ffffff80;
		font-size: 18px;
		font-weight: 700;
		color: #fff;
	}

	.dot {
		width: 10px;
		height: 10px;
		border-radius: 50%;
		background: #fff;
	}

	.info {
		display: flex;
		flex-direction: column;
		gap: 10px;
	}

	.guide {
		display: block;
		width: 100%;
	}

	.prog {
		display: flex;
		flex-direction: column;
		gap: 6px;
	}

	.track {
		height: 16px;
		display: flex;
		align-items: center;
		border-radius: 4px;
	}

	.rail {
		width: 100%;
		height: 8px;
		border-radius: 4px;
		background: #ffffff80;
		overflow: hidden;
	}

	.fill {
		display: block;
		height: 100%;
		background: var(--brass);
	}

	.times {
		font-size: 16px;
		color: #fff;
		text-shadow: 0 2px 8px #00000099;
	}
</style>
