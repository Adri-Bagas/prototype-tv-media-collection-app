<script lang="ts">
	import { goto } from '$app/navigation';
	import { epg } from '#lib/data/content';
	import SectionTitle from '#lib/components/SectionTitle.svelte';
	import EpgRow from '#lib/components/EpgRow.svelte';
</script>

<main class="main scroller" style:gap="16px">
	<SectionTitle title="Guide" count="Tonight" />

	{#each epg as row (row.id)}
		<EpgRow
			time={row.time}
			channel={row.channel}
			title={row.title}
			range={row.range}
			progress={row.progress}
			live={row.live ?? false}
			onwatch={() => goto('/live')}
		/>
	{/each}
</main>
