<script lang="ts">
	import { goto } from '$app/navigation';
	import { app } from '#lib/stores/app.svelte';
	import { User, Smile, Plus } from '@lucide/svelte';

	let name = $state('');
	let touched = $state(false);

	const valid = $derived(name.trim().length >= 2 && name.trim().length <= 16);
	const error = $derived(
		!touched || valid ? '' : name.trim().length === 0 ? 'Give the profile a name' : 'Use 2–16 characters'
	);

	function pick(id: string) {
		app.selectProfile(id);
		goto('/home');
	}

	function create() {
		touched = true;
		if (!valid) return;
		app.addProfile(name.trim());
		app.addProfileOpen = false;
		name = '';
		touched = false;
	}
</script>

<main class="main center">
	<h1 class="display">Who is watching</h1>

	<div class="avatars">
		{#each app.profiles as p (p.id)}
			<button class="p" data-nav onclick={() => pick(p.id)} aria-label={`Continue as ${p.name}`}>
				<span class="av" class:on={app.profileId === p.id}>
					{#if p.icon === 'smile'}<Smile size={56} />{:else}<User size={56} />{/if}
				</span>
				<span class="name" class:on={app.profileId === p.id}>{p.name}</span>
			</button>
		{/each}
		<button class="p" data-nav onclick={() => (app.addProfileOpen = true)} aria-label="Add a profile">
			<span class="av add"><Plus size={48} /></span>
			<span class="name dim">Add</span>
		</button>
	</div>

	<p class="hint mono">↑↓←→ move · ENTER choose · ? shortcuts</p>

	{#if app.addProfileOpen}
		<button class="scrim" aria-label="Close" onclick={() => (app.addProfileOpen = false)}></button>
		<form
			class="dialog"
			data-modal
			onsubmit={(e) => {
				e.preventDefault();
				create();
			}}
		>
			<h2 class="display">New profile</h2>
			<label class="field">
				<span class="lbl">Name</span>
				<input
					data-nav
					bind:value={name}
					oninput={() => (touched = true)}
					placeholder="e.g. Ayu"
					maxlength="16"
					aria-invalid={!!error}
				/>
			</label>
			{#if error}<p class="err">{error}</p>{/if}
			<div class="actions">
				<button type="button" class="btn btn-ghost" data-nav onclick={() => (app.addProfileOpen = false)}>
					Cancel
				</button>
				<button type="submit" class="btn btn-accent" data-nav data-nav-disabled={!valid}>Create</button>
			</div>
		</form>
	{/if}
</main>

<style>
	.center {
		align-items: center;
		justify-content: center;
		gap: 32px;
	}

	h1 {
		font-family: var(--display);
		font-size: 32px;
		font-weight: 700;
	}

	.avatars {
		display: flex;
		gap: 36px;
		align-items: flex-start;
	}

	.p {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 16px;
	}

	.av {
		width: 132px;
		height: 132px;
		border-radius: 66px;
		display: grid;
		place-items: center;
		background: var(--leather);
		border: 1.5px solid var(--brass);
		color: var(--crmdim);
		transition: all 140ms ease;
	}

	.av.on {
		background: var(--brass);
		border: 4px solid var(--brasslight);
		color: #fff;
	}

	.av.add {
		background: transparent;
		border: 2px dashed var(--crmdim);
	}

	.p:focus .av {
		border: 4px solid var(--brass);
		color: var(--cream);
	}

	.name {
		font-size: 20px;
		color: var(--crmdim);
	}

	.name.on {
		font-weight: 700;
		color: var(--cream);
	}

	.dim {
		color: var(--crmdim);
	}

	.hint {
		font-size: 14px;
		color: var(--crmdim);
	}

	.scrim {
		position: absolute;
		inset: 0;
		background: #000000b3;
		border: 0;
	}

	.dialog {
		position: relative;
		width: 520px;
		padding: 28px;
		border-radius: 12px;
		background: var(--leather);
		display: flex;
		flex-direction: column;
		gap: 16px;
		box-shadow: 0 30px 80px #000c;
	}

	h2 {
		font-family: var(--display);
		font-size: 28px;
	}

	.field {
		display: flex;
		flex-direction: column;
		gap: 8px;
	}

	.lbl {
		font-size: 14px;
		color: var(--crmdim);
	}

	input {
		height: 56px;
		padding: 0 16px;
		border-radius: 8px;
		background: var(--velvet);
		font-size: 22px;
		color: var(--cream);
	}

	.err {
		font-size: 15px;
		color: var(--danger);
	}

	.actions {
		display: flex;
		gap: 12px;
		justify-content: flex-end;
	}
</style>
