<script lang="ts">
	import { Search, Mic, X } from '@lucide/svelte';

	let {
		value = $bindable(''),
		placeholder = 'Search…',
		width = 560,
		onsubmit
	}: {
		value?: string;
		placeholder?: string;
		width?: number;
		onsubmit?: (value: string) => void;
	} = $props();
</script>

<div class="searchbar" style:width={`${width}px`}>
	<Search size={24} />
	<input
		data-nav
		bind:value
		{placeholder}
		aria-label={placeholder}
		onkeydown={(e) => {
			if (e.key === 'Enter') onsubmit?.(value);
		}}
	/>
	{#if value}
		<button class="clear" data-nav onclick={() => (value = '')} aria-label="Clear search"><X size={20} /></button>
	{:else}
		<Mic size={24} class="mic" />
	{/if}
</div>

<style>
	.searchbar {
		flex: 0 0 auto;
		height: 64px;
		display: flex;
		align-items: center;
		gap: 16px;
		padding: 0 16px;
		border-radius: 8px;
		background: var(--velvet);
		color: var(--crmdim);
		box-shadow: 0 8px 20px #0000001a;
	}

	input {
		flex: 1;
		font-size: 20px;
		color: var(--cream);
	}

	.mic {
		color: var(--brass);
	}

	.clear {
		width: 32px;
		height: 32px;
		display: grid;
		place-items: center;
		border-radius: 50%;
		background: var(--leather);
		color: var(--cream);
	}
</style>
