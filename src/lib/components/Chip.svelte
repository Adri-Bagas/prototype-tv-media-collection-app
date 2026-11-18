<script lang="ts">
	let {
		label,
		active = false,
		onclick
	}: { label: string; active?: boolean; onclick?: () => void } = $props();
</script>

<button class="chip" class:on={active} data-nav aria-pressed={active} {onclick}>
	{label}
</button>

<style>
	.chip {
		height: 47px;
		flex: 0 0 auto;
		padding: 0 24px;
		border-radius: 22px;
		border: 1.5px solid var(--brass);
		color: var(--cream);
		font-size: 20px;
		font-weight: 400;
		white-space: nowrap;
	}

	.chip.on {
		border-color: transparent;
		background: linear-gradient(180deg, var(--seahigh), var(--sealow));
		color: #fff;
		font-weight: 700;
	}
</style>
