<script lang="ts">
	import { app } from '#lib/stores/app.svelte';
	import { plugins } from '#lib/data/content';
	import SectionTitle from '#lib/components/SectionTitle.svelte';
	import ThumbTile from '#lib/components/ThumbTile.svelte';

	const installed = $derived(plugins.filter((p) => app.installedPlugins.includes(p.id)));
	const discover = $derived(plugins.filter((p) => !app.installedPlugins.includes(p.id)));
</script>

<main class="main scroller" style:gap="16px">
	<SectionTitle title="Installed" count={String(installed.length)} />

	<div class="row">
		{#each installed as p (p.id)}
			<ThumbTile title={p.title} img={p.img} badge="ON" onclick={() => app.toggleInstall(p.id, p.title)} />
		{/each}
	</div>

	<SectionTitle title="Discover" />

	<div class="row">
		{#each discover as p (p.id)}
			<ThumbTile title={`${p.title} · ${p.price}`} img={p.img} onclick={() => app.toggleInstall(p.id, p.title)} />
		{/each}
	</div>

	<p class="muted">Select a tile to install or remove it.</p>
</main>
