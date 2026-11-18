<script lang="ts">
	let {
		label,
		checked = $bindable(false),
		onchange
	}: { label: string; checked?: boolean; onchange?: (v: boolean) => void } = $props();
</script>

<button
	class="toggle-row"
	data-nav
	role="switch"
	aria-checked={checked}
	aria-label={label}
	onclick={() => {
		checked = !checked;
		onchange?.(checked);
	}}
>
	<span class="label">{label}</span>
	<span class="switch" class:on={checked}><span class="knob"></span></span>
</button>

<style>
	.toggle-row {
		display: flex;
		align-items: center;
		gap: 16px;
		width: 100%;
		min-height: 72px;
		padding: 16px;
		background: linear-gradient(180deg, var(--cardtop), var(--cardbot));
		text-align: left;
	}

	.label {
		flex: 1;
		font-size: 20px;
		color: var(--cream);
	}

	.switch {
		position: relative;
		width: 76px;
		height: 40px;
		flex: 0 0 76px;
		border-radius: 20px;
		background: var(--fog);
	}

	.switch.on {
		background: linear-gradient(180deg, var(--seahigh), var(--sealow));
	}

	.knob {
		position: absolute;
		top: 6px;
		left: 6px;
		width: 28px;
		height: 28px;
		border-radius: 50%;
		background: linear-gradient(180deg, var(--knobhi), var(--knoblo));
		transition: transform 140ms ease;
	}

	.switch.on .knob {
		transform: translateX(36px);
	}
</style>
