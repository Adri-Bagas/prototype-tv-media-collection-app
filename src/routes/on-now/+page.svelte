<script lang="ts">
	import { onNow } from '#lib/data/content';
	import SectionTitle from '#lib/components/SectionTitle.svelte';
	import SourceRow from '#lib/components/SourceRow.svelte';
	import { Pause } from '@lucide/svelte';
</script>

<main class="main spread">
	<div class="top">
		<SectionTitle title="On now" count="Tonight" />

		{#each onNow as live (live.id)}
			<a class="live" data-nav href={`/media/${live.id}`} aria-label={live.title}>
				<span class="art" style:background-image={`url(${live.img})`}></span>
				<span class="tx">
					<span class="pill onair">LIVE</span>
					<span class="h">{live.title}</span>
					<span class="d">{live.meta}</span>
				</span>
			</a>
		{/each}

		<SourceRow title="Dune Part Two" meta="Resume  42:18" icon="play" onclick={() => {}} />
	</div>

	<div class="mini">
		<Pause size={26} class="eq" />
		<div class="mintx">
			<span class="h">Evening News · CH 04</span>
			<span class="bar"><span class="fill"></span></span>
		</div>
		<span class="mono time">19:24</span>
	</div>
</main>

<style>
	.spread {
		justify-content: space-between;
	}

	.top {
		display: flex;
		flex-direction: column;
		gap: 12px;
	}

	.live {
		display: flex;
		align-items: center;
		gap: 16px;
		padding: 8px;
		border-radius: 8px;
		background: var(--leather);
	}

	.art {
		width: 260px;
		height: 146px;
		flex: 0 0 260px;
		border-radius: 8px;
		background-color: var(--woodlight);
		background-size: cover;
		background-position: center;
	}

	.tx {
		display: flex;
		flex-direction: column;
		gap: 4px;
	}

	.onair {
		align-self: flex-start;
		background: var(--danger);
		color: #fff;
		font-size: 16px;
	}

	.h {
		font-size: 22px;
		font-weight: 700;
		color: var(--cream);
	}

	.d {
		font-size: 18px;
		color: var(--crmdim);
	}

	.mini {
		display: flex;
		align-items: center;
		gap: 14px;
		padding: 8px;
		border-radius: 8px;
		background: var(--velvet);
		box-shadow: 0 8px 20px #00000014;
	}

	.eq {
		color: var(--brass);
	}

	.mintx {
		flex: 1;
		display: flex;
		flex-direction: column;
		gap: 6px;
	}

	.bar {
		height: 6px;
		width: 220px;
		border-radius: 4px;
		background: var(--woodlight);
		overflow: hidden;
	}

	.fill {
		display: block;
		height: 100%;
		width: 46%;
		background: var(--brass);
	}

	.time {
		font-size: 16px;
		color: var(--crmdim);
	}
</style>
