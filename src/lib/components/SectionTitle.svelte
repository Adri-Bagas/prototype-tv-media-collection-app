<script lang="ts">
	let { title, count = '', action = '' }: { title: string; count?: string; action?: string } = $props();
</script>

<div class="title-row">
	<h2 class="display">{title}</h2>
	{#if count}<span class="count mono">{count}</span>{/if}
	<span class="spacer"></span>
	{#if action}<span class="action">{action}</span>{/if}
</div>

<style>
	.title-row {
		display: flex;
		align-items: center;
		gap: 16px;
		min-height: 40px;
	}

	h2 {
		font-family: var(--display);
		font-size: 32px;
		font-weight: 700;
		line-height: 1.1;
		color: var(--cream);
	}

	.count {
		font-size: 20px;
		color: var(--brass);
	}

	.action {
		font-size: 16px;
		color: var(--crmdim);
	}
</style>
