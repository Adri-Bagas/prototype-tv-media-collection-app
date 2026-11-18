<script lang="ts">
	let {
		title,
		img,
		badge = '',
		tall = false,
		picHeight = 0,
		href,
		onclick
	}: {
		title: string;
		img: string;
		badge?: string;
		tall?: boolean;
		picHeight?: number;
		href?: string;
		onclick?: () => void;
	} = $props();
</script>

{#snippet inner()}
	<span class="pic" style:background-image={`url(${img})`} style:height={picHeight ? `${picHeight}px` : null} class:tall>
		{#if badge}<span class="badge mono">{badge}</span>{/if}
	</span>
	<span class="cap">{title}</span>
{/snippet}

{#if href}
	<a class="thumb" data-nav {href} aria-label={title}>{@render inner()}</a>
{:else}
	<button class="thumb" data-nav {onclick} aria-label={title}>{@render inner()}</button>
{/if}

<style>
	.thumb {
		display: flex;
		flex-direction: column;
		gap: 8px;
		flex: 1 1 0;
		min-width: 0;
		padding: 8px;
		border-radius: 8px;
		background: linear-gradient(180deg, var(--cardtop), var(--cardbot));
		text-align: left;
	}

	.pic {
		display: block;
		width: 100%;
		aspect-ratio: 360 / 172;
		border-radius: 8px;
		background-color: var(--woodlight);
		background-size: cover;
		background-position: center;
	}

	.pic.tall {
		aspect-ratio: 1 / 1;
	}

	.badge {
		position: absolute;
		top: 8px;
		right: 8px;
		padding: 2px 8px;
		border-radius: 10px;
		background: var(--brass);
		color: #fff;
		font-size: 12px;
	}

	.cap {
		font-size: 18px;
		color: var(--ink);
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
	}
</style>
