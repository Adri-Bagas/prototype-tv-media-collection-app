<script lang="ts">
	import { app } from '#lib/stores/app.svelte';
</script>

<div class="toast-wrap" aria-live="polite">
	{#each app.toasts as t (t.id)}
		<div class="toast">{t.msg}</div>
	{/each}
</div>
