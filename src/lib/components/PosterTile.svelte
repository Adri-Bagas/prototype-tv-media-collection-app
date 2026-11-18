<script lang="ts">
	import type { MediaItem } from '#lib/data/content';

	let { item, compact = false }: { item: MediaItem; compact?: boolean } = $props();

	const href = $derived(item.kind === 'live' ? '/live' : `/media/${item.id}`);
</script>

<a class="tile lift" class:compact data-nav href={href} aria-label={`${item.title}, ${item.meta}`}>
	<span class="art" style:background-image={`url(${item.img})`}>
		{#if item.live}<span class="live">LIVE</span>{/if}
		{#if item.progress !== undefined}
			<span class="prog"><span style:width={`${item.progress}%`}></span></span>
		{/if}
	</span>
	<span class="meta">
		<span class="name">{item.title}</span>
		<span class="sub">{item.meta}</span>
	</span>
</a>

<style>
	.tile {
		display: flex;
		flex-direction: column;
		flex: 1 1 0;
		min-width: 0;
		border-radius: 8px;
		background: linear-gradient(180deg, var(--cardtop), var(--cardbot));
		box-shadow: 0 10px 24px #0000001f;
		overflow: hidden;
	}

	.tile.compact {
		height: 280px;
	}

	.tile.compact .art {
		flex: 1;
		aspect-ratio: auto;
	}

	.art {
		position: relative;
		display: block;
		width: 100%;
		aspect-ratio: 260 / 312;
		border-radius: 8px;
		background-color: var(--woodlight);
		background-size: cover;
		background-position: center;
	}

	.live {
		position: absolute;
		top: 10px;
		left: 10px;
		padding: 2px 10px;
		border-radius: 12px;
		background: var(--danger);
		color: #fff;
		font-size: 13px;
		font-weight: 700;
		letter-spacing: 0.08em;
	}

	.prog {
		position: absolute;
		left: 0;
		right: 0;
		bottom: 0;
		height: 6px;
		border-radius: 0 0 8px 8px;
		background: var(--velvet);
	}

	.prog span {
		display: block;
		height: 100%;
		border-radius: 0 0 0 8px;
		background: var(--brass);
	}

	.meta {
		display: flex;
		flex-direction: column;
		gap: 2px;
		padding: 8px;
	}

	.name {
		font-size: 20px;
		font-weight: 700;
		color: var(--cream);
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
	}

	.sub {
		font-size: 18px;
		color: var(--crmdim);
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
	}
</style>
