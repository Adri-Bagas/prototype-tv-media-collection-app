<script lang="ts">
	import { page } from '$app/state';
	import { goto } from '$app/navigation';
	import { app } from '#lib/stores/app.svelte';
	import SectionTitle from '#lib/components/SectionTitle.svelte';
	import SettingsRow from '#lib/components/SettingsRow.svelte';
	import ToggleRow from '#lib/components/ToggleRow.svelte';

	const section = $derived(page.params.section ?? 'system');

	const titles: Record<string, string> = {
		system: 'System',
		network: 'Network',
		display: 'Display and sound',
		accessibility: 'Accessibility',
		remote: 'Remote and input',
		'smart-tv': 'Smart TV',
		account: 'Account'
	};
	const current = $derived(titles[section] ?? 'Settings');

	const languages = ['English', 'Bahasa Indonesia', '日本語'];
	const sleeps = ['Off', '15 min', '30 min', '60 min'];
	const resolutions = ['4K HDR', '4K', '1080p', 'Auto'];
	const pictures = ['Vivid', 'Cinema', 'Standard', 'Game'];
	const outputs = ['Stereo', 'TV speakers', 'Optical', 'HDMI ARC'];
	const sizes = ['Small', 'Medium', 'Large'];
	const regions = ['DVB-T', 'DVB-T2', 'DVB-C'];

	function cycle(
		field: 'language' | 'sleep' | 'resolution' | 'pictureMode' | 'audioOutput' | 'fontSize' | 'region',
		values: string[]
	) {
		const next = app.cycle(app[field], values);
		app[field] = next;
		app.toast(next);
	}
</script>

<main class="main scroller" style:gap="14px">
	<SectionTitle title={current} />

	{#if section === 'network'}
		<ToggleRow label="Ethernet" bind:checked={app.ethernet} />
		<ToggleRow label="Wi-Fi" bind:checked={app.wifi} />
		<ToggleRow label="VPN" bind:checked={app.vpn} />
		<ToggleRow label="Bluetooth" bind:checked={app.bluetooth} />
		<p class="muted">Ethernet is preferred; Wi-Fi is the fallback.</p>
	{:else if section === 'display'}
		<SettingsRow label="Resolution" value={app.resolution} onclick={() => cycle('resolution', resolutions)} />
		<SettingsRow label="Picture calibration" value={app.pictureMode} onclick={() => cycle('pictureMode', pictures)} />
		<SettingsRow label="Audio output" value={app.audioOutput} onclick={() => cycle('audioOutput', outputs)} />
		<ToggleRow label="Auto volume" bind:checked={app.autoVolume} />
		<SettingsRow label="TV controls" value="Volume, aspect, sleep" onclick={() => (app.tvPanel = true)} />
	{:else if section === 'accessibility'}
		<ToggleRow label="High contrast" bind:checked={app.highContrast} />
		<SettingsRow label="Font size" value={app.fontSize} onclick={() => cycle('fontSize', sizes)} />
		<ToggleRow label="Screen reader" bind:checked={app.screenReader} />
		<ToggleRow label="Subtitles by default" bind:checked={app.subtitles} />
	{:else if section === 'smart-tv'}
		<SettingsRow label="Auto-tune" onclick={() => app.toast('Auto-tune started · 12 channels found')} />
		<SettingsRow label="Channel scan" onclick={() => app.toast('Scanning DVB-T…')} />
		<SettingsRow label="Region" value={app.region} onclick={() => cycle('region', regions)} />
		<SettingsRow label="HTPC settings" onclick={() => app.toast('HTPC mapped to HDMI 2')} />
		<SettingsRow label="About and updates" value="v1.0" onclick={() => app.toast('System is up to date')} />
	{:else if section === 'account'}
		<div class="id">
			<span class="av">{app.profile.name.slice(0, 1)}</span>
			<span class="tx">
				<span class="h">{app.profile.name}</span>
				<span class="d">bagas@home.tv</span>
			</span>
		</div>

		<SettingsRow label="Subscription" value="Premium" onclick={() => app.toast('Premium · renews 12 Dec')} />
		<SettingsRow label="Storage" value="412 GB free" onclick={() => app.toast('412 GB free of 512 GB')} />

		<div class="store">
			<p class="d">Recordings storage</p>
			<div class="bar"><span style:width={`${(app.recordingUsed / app.recordingTotal) * 100}%`}></span></div>
			<p class="d">{app.recordingUsed} GB of {app.recordingTotal} GB</p>
		</div>

		<ToggleRow label="Auto-play next" bind:checked={app.autoPlay} />

		<button class="link" data-nav onclick={() => goto(`/profiles/${app.profile.id}/edit`)}>Edit profile</button>
		<button class="link" data-nav onclick={() => goto('/')}>Switch profile</button>
	{:else if section === 'remote'}
		<SettingsRow label="D-pad navigation" value="Standard" onclick={() => app.toast('Standard D-pad mapping')} />
		<SettingsRow label="Pointer speed" value="Medium" onclick={() => app.toast('Pointer speed: Medium')} />
		<SettingsRow label="Button remapping" onclick={() => app.toast('Press a button to remap')} />
		<ToggleRow label="Voice control" bind:checked={app.bluetooth} />
		<SettingsRow label="Key guide" value="?" onclick={() => (app.helpOpen = true)} />
	{:else}
		<SettingsRow label="Date and time" value="Auto" onclick={() => app.toast('Time synced from network')} />
		<SettingsRow label="Language" value={app.language} onclick={() => cycle('language', languages)} />
		<SettingsRow label="Power and sleep" value={app.sleep} onclick={() => cycle('sleep', sleeps)} />
		<SettingsRow label="Storage" value="88 GB free" onclick={() => app.toast('Internal storage · 88 GB free')} />
		<SettingsRow label="Software update" value="Up to date" onclick={() => app.toast('No updates available')} />
	{/if}
</main>

<style>
	.id {
		display: flex;
		align-items: center;
		gap: 16px;
		padding: 16px;
		border-radius: 8px;
		background: var(--leather);
	}

	.av {
		width: 72px;
		height: 72px;
		flex: 0 0 72px;
		border-radius: 36px;
		display: grid;
		place-items: center;
		background: var(--brass);
		color: #fff;
		font-size: 28px;
		font-weight: 700;
	}

	.tx {
		display: flex;
		flex-direction: column;
		gap: 2px;
	}

	.h {
		font-size: 24px;
		font-weight: 700;
		color: var(--cream);
	}

	.d {
		font-size: 18px;
		color: var(--crmdim);
	}

	.store {
		display: flex;
		flex-direction: column;
		gap: 8px;
		padding: 16px;
		border-radius: 8px;
		background: var(--leather);
	}

	.bar {
		height: 12px;
		border-radius: 4px;
		background: var(--velvet);
		overflow: hidden;
	}

	.bar span {
		display: block;
		height: 100%;
		background: var(--brass);
	}

	.link {
		align-self: flex-start;
		font-size: 17px;
		color: var(--brass);
	}
</style>
