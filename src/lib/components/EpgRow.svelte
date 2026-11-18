<script lang="ts">
	let {
		time,
		channel,
		title,
		range,
		progress = 0,
		live = false,
		onwatch
	}: {
		time: string;
		channel: string;
		title: string;
		range: string;
		progress?: number;
		live?: boolean;
		onwatch?: () => void;
	} = $props();
</script>

<button class="epg-row" data-nav onclick={() => onwatch?.()} aria-label={`${title}, ${range}, channel ${channel}`}>
	<span class="time mono">{time}</span>
	<span class="ch mono">{channel}</span>
	<span class="tx">
		<span class="h">{title}</span>
		<span class="d">{range}</span>
	</span>
	{#if live}<span class="pill live">ON AIR</span>{/if}
	<span class="bar"><span class="fill" style:width={`${progress}%`}></span></span>
</button>

<style>
	.epg-row {
		display: flex;
		align-items: center;
		gap: 16px;
		width: 100%;
		min-height: 78px;
		padding: 16px;
		border-radius: 8px;
		background: linear-gradient(180deg, var(--cardtop), var(--cardbot));
		text-align: left;
	}

	.time {
		width: 72px;
		flex: 0 0 72px;
		font-size: 20px;
		color: var(--brass);
	}

	.ch {
		width: 32px;
		flex: 0 0 32px;
		font-size: 20px;
		color: var(--cream);
	}

	.tx {
		flex: 1;
		min-width: 0;
		display: flex;
		flex-direction: column;
		gap: 2px;
	}

	.h {
		font-size: 20px;
		font-weight: 700;
		color: var(--cream);
	}

	.d {
		font-size: 18px;
		color: var(--crmdim);
	}

	.live {
		background: var(--danger);
		color: #fff;
		font-size: 13px;
	}

	.bar {
		width: 220px;
		flex: 0 0 220px;
		height: 8px;
		border-radius: 4px;
		background: var(--velvet);
		overflow: hidden;
	}

	.fill {
		display: block;
		height: 100%;
		background: var(--brass);
	}
</style>
