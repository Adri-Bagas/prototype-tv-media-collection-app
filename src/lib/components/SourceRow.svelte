<script lang="ts">
	import Icon from '#lib/components/Icon.svelte';
	import { ChevronRight } from '@lucide/svelte';

	let {
		title,
		meta,
		icon,
		href,
		onclick,
		active = false,
		trailing = ''
	}: {
		title: string;
		meta?: string;
		icon?: string;
		href?: string;
		onclick?: () => void;
		active?: boolean;
		trailing?: string;
	} = $props();
</script>

{#snippet body()}
	{#if icon}<span class="icon"><Icon name={icon} size={30} /></span>{/if}
	<span class="tx">
		<span class="h">{title}</span>
		{#if meta}<span class="d">{meta}</span>{/if}
	</span>
	{#if trailing}<span class="mono trailing">{trailing}</span>{/if}
	<ChevronRight size={28} class="go" />
{/snippet}

{#if href}
	<a class="source-row" class:on={active} data-nav {href} aria-label={`${title}${meta ? ', ' + meta : ''}`}>
		{@render body()}
	</a>
{:else}
	<button class="source-row" class:on={active} data-nav {onclick} aria-label={`${title}${meta ? ', ' + meta : ''}`}>
		{@render body()}
	</button>
{/if}

<style>
	.source-row {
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

	.source-row.on {
		box-shadow: 0 0 0 3px var(--brass);
	}

	.icon {
		display: grid;
		place-items: center;
		color: var(--brass);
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

	.trailing {
		font-size: 20px;
		color: var(--brass);
	}

	.go {
		color: var(--crmdim);
	}
</style>
