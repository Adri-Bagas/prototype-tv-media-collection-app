<script lang="ts">
	import { states } from '#lib/data/content';
	import Icon from '#lib/components/Icon.svelte';
</script>

<main class="main states">
	<h1 class="display">When things go wrong</h1>

	<div class="cards">
		{#each states as s (s.id)}
			<div class="state">
				<span class="ic"><Icon name={s.icon} size={44} /></span>
				<p class="h">{s.title}</p>
				<p class="d">{s.desc}</p>
				<a class="go" data-nav href={s.href}>{s.action}</a>
			</div>
		{/each}
	</div>
</main>

<style>
	.states {
		align-items: center;
		justify-content: center;
		gap: 24px;
		padding: 48px;
	}

	h1 {
		font-family: var(--display);
		font-size: 32px;
		font-weight: 700;
	}

	.cards {
		display: flex;
		gap: 24px;
	}

	.state {
		width: 320px;
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 12px;
		padding: 24px;
		border-radius: 8px;
		background: var(--leather);
		text-align: center;
	}

	.ic {
		color: var(--brass);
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

	.go {
		padding: 10px 20px;
		border-radius: 20px;
		border: 1.5px solid var(--brass);
		font-size: 18px;
		color: var(--brass);
	}
</style>
