<script lang="ts">
	import { app } from '#lib/stores/app.svelte';

	let {
		open = false,
		title,
		subtitle = '',
		width = 560,
		onclose,
		children
	}: {
		open?: boolean;
		title: string;
		subtitle?: string;
		width?: number;
		onclose: () => void;
		children: import('svelte').Snippet;
	} = $props();
</script>

{#if open}
	<button class="scrim" aria-label="Close panel" onclick={onclose}></button>
	<aside class="panel" data-modal style:width={`${width}px`}>
		<header>
			<div>
				<h2 class="display">{title}</h2>
				{#if subtitle}<p class="muted">{subtitle}</p>{/if}
			</div>
			<button class="close" data-nav onclick={onclose} aria-label="Close">✕</button>
		</header>
		<div class="body scroller">
			{@render children()}
		</div>
		<footer class="hint">
			<span class="mono">ESC</span> close · <span class="mono">↑↓</span> move · <span class="mono">OK</span> change
		</footer>
	</aside>
{/if}

<style>
	.scrim {
		position: absolute;
		inset: 0;
		width: 1280px;
		height: 720px;
		background: var(--scrim);
		border: 0;
		z-index: 40;
		cursor: default;
	}

	.panel {
		position: absolute;
		top: 0;
		right: 0;
		height: 720px;
		display: flex;
		flex-direction: column;
		background: var(--leather);
		box-shadow: -30px 0 80px #000a;
		z-index: 50;
		animation: slide-in 220ms ease both;
	}

	@keyframes slide-in {
		from {
			transform: translateX(60px);
			opacity: 0.4;
		}
	}

	header {
		display: flex;
		align-items: flex-start;
		justify-content: space-between;
		gap: 16px;
		padding: 24px 20px 12px;
	}

	h2 {
		font-family: var(--display);
		font-size: 32px;
		font-weight: 700;
	}

	.close {
		width: 40px;
		height: 40px;
		border-radius: 50%;
		display: grid;
		place-items: center;
		color: var(--cream);
		background: var(--velvet);
		font-size: 16px;
	}

	.body {
		flex: 1;
		display: flex;
		flex-direction: column;
		gap: 12px;
		padding: 0 20px 20px;
	}

	.hint {
		padding: 12px 20px 20px;
		font-size: 13px;
		color: var(--crmdim);
		border-top: 1px solid var(--glasshi);
	}

	.hint .mono {
		color: var(--brass);
	}
</style>
