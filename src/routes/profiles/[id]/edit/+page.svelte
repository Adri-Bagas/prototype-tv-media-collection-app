<script lang="ts">
	import { page } from '$app/state';
	import { goto } from '$app/navigation';
	import { app } from '#lib/stores/app.svelte';
	import { User, Smile } from '@lucide/svelte';

	const profile = $derived(app.profiles.find((p) => p.id === page.params.id) ?? app.profile);

	let name = $state(profile.name);
	let touched = $state(false);

	const valid = $derived(name.trim().length >= 2 && name.trim().length <= 16);
	const error = $derived(!touched || valid ? '' : name.trim().length === 0 ? 'Give the profile a name' : 'Use 2–16 characters');

	function save() {
		touched = true;
		if (!valid) return;
		profile.name = name.trim();
		app.toast('Profile updated');
		goto('/home');
	}
</script>

<main class="main center">
	<h1 class="display">Edit profile</h1>

	<span class="av">
		{#if profile.icon === 'smile'}<Smile size={56} />{:else}<User size={56} />{/if}
	</span>

	<label class="name">
		<span class="sr">Profile name</span>
		<input
			data-nav
			bind:value={name}
			oninput={() => (touched = true)}
			maxlength="16"
			placeholder="Profile name"
			aria-invalid={!!error}
			onkeydown={(e) => {
				if (e.key === 'Enter') save();
			}}
		/>
	</label>
	{#if error}<p class="err">{error}</p>{/if}

	<button class="save" data-nav onclick={save} aria-disabled={!valid}>Save</button>
</main>

<style>
	.center {
		align-items: center;
		justify-content: center;
		gap: 24px;
		padding: 40px;
	}

	h1 {
		font-family: var(--display);
		font-size: 32px;
		font-weight: 700;
	}

	.av {
		width: 132px;
		height: 132px;
		border-radius: 66px;
		display: grid;
		place-items: center;
		background: var(--brass);
		color: #fff;
	}

	.name {
		width: 520px;
		padding: 24px;
		border-radius: 8px;
		background: var(--velvet);
		box-shadow: 0 8px 20px #0000001a;
		display: block;
	}

	input {
		font-size: 24px;
		color: var(--cream);
	}

	.sr {
		position: absolute;
		width: 1px;
		height: 1px;
		overflow: hidden;
		clip: rect(0 0 0 0);
	}

	.err {
		font-size: 16px;
		color: var(--danger);
	}

	.save {
		width: 520px;
		padding: 16px;
		border-radius: 8px;
		background: linear-gradient(180deg, var(--seahigh), var(--sealow));
		color: #fff;
		font-size: 20px;
		font-weight: 700;
		text-align: center;
	}

	.save[aria-disabled='true'] {
		opacity: 0.45;
	}
</style>
