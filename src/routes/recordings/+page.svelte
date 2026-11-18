<script lang="ts">
	import { app } from '#lib/stores/app.svelte';
	import SourceRow from '#lib/components/SourceRow.svelte';

	const scheduled = $derived(app.recordings.filter((r) => r.state === 'scheduled'));
	const done = $derived(app.recordings.filter((r) => r.state === 'recorded'));
</script>

<main class="main scroller" style:gap="14px">
	<h1 class="display">Recordings</h1>

	<p class="label">Scheduled</p>
	{#each scheduled as r (r.id)}
		<SourceRow
			title={r.title}
			meta={r.meta}
			icon="calendar-clock"
			onclick={() => app.toast(`Cancel recording for ${r.title}?`)}
		/>
	{/each}

	<p class="label">Recorded shows</p>
	{#each done as r (r.id)}
		<SourceRow
			title={r.title}
			meta={r.meta}
			icon="disc"
			onclick={() => app.removeRecording(r.id)}
		/>
	{/each}

	<p class="muted">{app.recordingUsed} GB of {app.recordingTotal} GB used · press OK on a recording to delete it</p>
</main>

<style>
	h1 {
		font-family: var(--display);
		font-size: 32px;
		font-weight: 700;
		line-height: 1.1;
	}

	.label {
		font-size: 18px;
		font-weight: 700;
		color: var(--cream);
	}
</style>
