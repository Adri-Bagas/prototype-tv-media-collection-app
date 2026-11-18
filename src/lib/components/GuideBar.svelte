<script lang="ts">
	let { name, number }: { name: string; number: string } = $props();
</script>

<div class="guide-bar">
	<span class="name display">{name}</span>
	<span class="num mono">{number}</span>
</div>

<style>
	.guide-bar {
		display: flex;
		align-items: center;
		gap: 16px;
		padding: 16px;
		border-radius: 8px;
		border: 2px solid var(--brass);
		background: linear-gradient(180deg, var(--cardtop), var(--cardbot));
	}

	.name {
		font-family: var(--display);
		font-size: 32px;
		font-weight: 700;
		color: var(--cream);
	}

	.num {
		font-size: 32px;
		color: var(--brass);
	}
</style>
