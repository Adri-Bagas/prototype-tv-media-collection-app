<script lang="ts">
	import type { Snippet } from 'svelte';

	let {
		label,
		placement = 'right',
		hoverDelay = 140,
		focusDelay = 700,
		children
	}: {
		label: string;
		placement?: 'right' | 'bottom';
		hoverDelay?: number;
		focusDelay?: number;
		children: Snippet;
	} = $props();

	let open = $state(false);
	let timer: ReturnType<typeof setTimeout> | undefined;

	function show(delay: number) {
		clearTimeout(timer);
		timer = setTimeout(() => (open = true), delay);
	}

	function hide() {
		clearTimeout(timer);
		open = false;
	}
</script>

<span
	class="tip"
	role="presentation"
	onmouseenter={() => show(hoverDelay)}
	onmouseleave={hide}
	onfocusin={() => show(focusDelay)}
	onfocusout={hide}
>
	{@render children()}
	<span class="bubble {placement}" class:open role="tooltip" aria-hidden="true">{label}</span>
</span>

<style>
	.tip {
		position: relative;
		display: flex;
	}

	.bubble {
		position: absolute;
		z-index: 45;
		padding: 7px 12px;
		border-radius: 8px;
		background: var(--cream);
		color: var(--wood);
		font-size: 15px;
		font-weight: 500;
		line-height: 1.1;
		white-space: nowrap;
		pointer-events: none;
		box-shadow: 0 8px 22px #00000059;
		opacity: 0;
		visibility: hidden;
		transition:
			opacity 120ms ease,
			transform 120ms ease;
	}

	.bubble.open {
		opacity: 1;
		visibility: visible;
	}

	.bubble.right {
		left: calc(100% + 12px);
		top: 50%;
		transform: translate(-4px, -50%);
	}

	.bubble.right.open {
		transform: translate(0, -50%);
	}

	.bubble.bottom {
		left: 50%;
		top: calc(100% + 10px);
		transform: translate(-50%, -4px);
	}

	.bubble.bottom.open {
		transform: translate(-50%, 0);
	}
</style>
