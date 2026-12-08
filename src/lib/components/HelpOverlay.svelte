<script lang="ts">
	import { app } from '#lib/stores/app.svelte';

	const keys = [
		{ k: '↑ ↓ ← →', d: 'Move focus between tiles, rows and the rail' },
		{ k: 'Enter', d: 'Open, play, toggle or submit the focused item' },
		{ k: 'Esc / Backspace', d: 'Go back one screen, or close an open panel' },
		{ k: 'C', d: 'Open TV controls (volume, picture, sleep timer)' },
		{ k: 'I', d: 'Live TV info: subtitles, audio track, aspect, sleep timer' },
		{ k: 'T', d: 'Switch between the dark and light theme' },
		{ k: 'M', d: 'Mute or unmute' },
		{ k: '?', d: 'Show or hide this list' }
	];
</script>

{#if app.helpOpen}
	<div class="overlay" data-modal role="dialog" aria-label="Remote shortcuts">
		<div class="dialog">
			<h2 class="display">Remote shortcuts</h2>
			<p class="muted">This UI is built for a D-pad. Everything below also works with a mouse.</p>
			<ul>
				{#each keys as row (row.k)}
					<li><span class="mono k">{row.k}</span><span class="d">{row.d}</span></li>
				{/each}
			</ul>
			<button class="btn btn-ghost" data-nav onclick={() => (app.helpOpen = false)}>Got it</button>
		</div>
	</div>
{/if}

<style>
	.overlay {
		position: absolute;
		inset: 0;
		z-index: 80;
		display: grid;
		place-items: center;
		background: #000000b3;
	}

	.dialog {
		width: 720px;
		padding: 32px;
		border-radius: 12px;
		background: var(--leather);
		box-shadow: 0 30px 80px #000c;
		display: flex;
		flex-direction: column;
		gap: 16px;
	}

	h2 {
		font-family: var(--display);
		font-size: 32px;
	}

	ul {
		display: flex;
		flex-direction: column;
		gap: 10px;
		margin: 0;
		padding: 0;
		list-style: none;
	}

	li {
		display: flex;
		gap: 20px;
		align-items: baseline;
	}

	.k {
		width: 160px;
		flex: 0 0 160px;
		color: var(--brass);
		font-size: 15px;
	}

	.d {
		font-size: 17px;
		color: var(--cream);
	}

	.btn {
		align-self: flex-start;
		font-size: 16px;
		padding: 10px 20px;
	}
</style>
