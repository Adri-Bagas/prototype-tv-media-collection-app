<script lang="ts">
	import { apps } from '#lib/data/content';
	import SectionTitle from '#lib/components/SectionTitle.svelte';
	import SourceRow from '#lib/components/SourceRow.svelte';
	import Icon from '#lib/components/Icon.svelte';

	const shelf = apps.slice(0, 4);
	const targets = ['/movies', '/music', '/browser', '/photos'];

	const more = [
		{ title: 'On now', meta: 'Live picks tonight', icon: 'radio', href: '/on-now' },
		{ title: 'Recordings', meta: 'Scheduled and saved', icon: 'calendar-clock', href: '/recordings' },
		{ title: 'Plug-ins', meta: 'Installed and discover', icon: 'shopping-bag', href: '/plugins' },
		{ title: 'Media sources', meta: 'USB, NAS, DLNA, cloud', icon: 'hard-drive', href: '/sources' },
		{ title: 'Inputs', meta: 'HDMI, antenna, USB', icon: 'tv', href: '/inputs' },
		{ title: 'Weekly recap', meta: 'Your viewing stats', icon: 'tag', href: '/stats' },
		{ title: 'TV states', meta: 'No signal, empty library', icon: 'monitor', href: '/states' }
	];
</script>

<main class="main scroller" style:gap="14px">
	<SectionTitle title="Apps" count="6" />

	<div class="grid">
		{#each shelf as a, i (a.id)}
			<a class="app" data-nav href={targets[i]} aria-label={a.title}>
				<Icon name={a.icon} size={36} />
				<span>{a.title}</span>
			</a>
		{/each}
	</div>

	<SectionTitle title="App store" />

	<SourceRow title="Featured" meta="Editors picks" icon="shopping-bag" href="/on-now" />
	<SourceRow title="Updates" meta="2 pending" icon="arrow-down-to-line" onclick={() => {}} />

	<SectionTitle title="More screens" />

	{#each more as m (m.href)}
		<SourceRow title={m.title} meta={m.meta} icon={m.icon} href={m.href} />
	{/each}
</main>

<style>
	.grid {
		display: grid;
		grid-template-columns: repeat(4, 1fr);
		gap: 16px;
	}

	.app {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 8px;
		padding: 16px;
		border-radius: 8px;
		background: var(--leather);
		color: var(--brass);
		font-size: 18px;
	}

	.app span {
		color: var(--cream);
	}
</style>
