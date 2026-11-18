<script lang="ts">
	import { ChevronRight } from '@lucide/svelte';

	let {
		label,
		value = '',
		href,
		onclick,
		active = false
	}: {
		label: string;
		value?: string;
		href?: string;
		onclick?: () => void;
		active?: boolean;
	} = $props();
</script>

{#snippet body()}
	<span class="label">{label}</span>
	{#if value}<span class="value">{value}</span>{/if}
	<ChevronRight size={26} class="go" />
{/snippet}

{#if href}
	<a class="settings-row" class:on={active} data-nav {href}>{@render body()}</a>
{:else}
	<button class="settings-row" class:on={active} data-nav {onclick}>{@render body()}</button>
{/if}

<style>
	.settings-row {
		display: flex;
		align-items: center;
		gap: 16px;
		width: 100%;
		min-height: 58px;
		padding: 16px;
		background: linear-gradient(180deg, var(--cardtop), var(--cardbot));
		text-align: left;
	}

	.settings-row.on {
		box-shadow: 0 0 0 3px var(--brass);
	}

	.label {
		flex: 1;
		font-size: 20px;
		color: var(--cream);
	}

	.value {
		font-size: 18px;
		color: var(--crmdim);
	}

	.go {
		color: var(--crmdim);
	}
</style>
