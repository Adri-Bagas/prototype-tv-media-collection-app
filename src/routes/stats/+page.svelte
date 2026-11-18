<script lang="ts">
	import { app } from '#lib/stores/app.svelte';
	import { stats } from '#lib/data/content';
	import SectionTitle from '#lib/components/SectionTitle.svelte';
	import SourceRow from '#lib/components/SourceRow.svelte';
</script>

<main class="main scroller" style:gap="14px">
	<SectionTitle title="Weekly recap" />

	<div class="hero">
		<p class="v display">{stats.week}</p>
		<p class="d">{stats.delta}</p>
	</div>

	<div class="chart">
		<p class="h">Hours per day</p>
		<div class="bars">
			{#each stats.bars as b, i (i)}
				<span class="bar" style:height={`${b.h}px`}></span>
			{/each}
		</div>
	</div>

	<p class="label">Top genres</p>
	{#each stats.genres as g (g.id)}
		<SourceRow title={g.title} meta={g.meta} icon="tag" onclick={() => app.toast(`${g.title} · ${g.meta}`)} />
	{/each}
</main>

<style>
	.hero {
		display: flex;
		flex-direction: column;
		gap: 4px;
		padding: 20px;
		border-radius: 8px;
		background: var(--leather);
	}

	.v {
		font-family: var(--display);
		font-size: 44px;
		font-weight: 700;
		color: var(--cream);
	}

	.d {
		font-size: 16px;
		color: var(--crmdim);
	}

	.chart {
		display: flex;
		flex-direction: column;
		gap: 10px;
		padding: 16px;
		border-radius: 8px;
		background: var(--leather);
	}

	.h {
		font-size: 16px;
		color: var(--cream);
	}

	.bars {
		display: flex;
		align-items: flex-end;
		gap: 16px;
		height: 110px;
	}

	.bar {
		flex: 1;
		border-radius: 4px;
		background: var(--brass);
	}

	.label {
		font-size: 16px;
		font-weight: 700;
		color: var(--cream);
	}
</style>
