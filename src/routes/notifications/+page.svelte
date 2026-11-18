<script lang="ts">
	import { app } from '#lib/stores/app.svelte';
	import { goto } from '$app/navigation';
	import SectionTitle from '#lib/components/SectionTitle.svelte';
	import SourceRow from '#lib/components/SourceRow.svelte';
</script>

<main class="main">
	<SectionTitle title="Notifications" count={String(app.notifications.length)} />

	{#each app.notifications as n (n.id)}
		<SourceRow
			title={n.title}
			meta={n.meta}
			icon={n.icon}
			onclick={() => {
				app.dismissNotification(n.id);
			}}
		/>
	{:else}
		<p class="muted">You are all caught up.</p>
	{/each}

	{#if app.notifPopup}
		<div class="popup">
			<p class="h">Now playing on Living room TV</p>
			<p class="d">Dune Part Two  42:18</p>
			<div class="btns">
				<button class="ghost" data-nav onclick={() => (app.notifPopup = false)}>Dismiss</button>
				<button class="solid" data-nav onclick={() => goto('/playback/dune')}>View</button>
			</div>
		</div>
	{/if}
</main>

<style>
	.popup {
		align-self: center;
		width: 560px;
		display: flex;
		flex-direction: column;
		gap: 8px;
		padding: 14px;
		border-radius: 8px;
		border: 2px solid var(--brass);
		background: var(--leather);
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

	.btns {
		display: flex;
		gap: 12px;
	}

	.ghost,
	.solid {
		padding: 6px 14px;
		border-radius: 8px;
		font-size: 18px;
	}

	.ghost {
		border: 1.5px solid var(--crmdim);
		color: var(--cream);
	}

	.solid {
		background: var(--brass);
		color: #fff;
		font-weight: 700;
	}
</style>
