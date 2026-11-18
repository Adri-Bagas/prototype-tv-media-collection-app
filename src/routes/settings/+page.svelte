<script lang="ts">
	import SectionTitle from '#lib/components/SectionTitle.svelte';
	import SettingsRow from '#lib/components/SettingsRow.svelte';
</script>

<main class="main" style:gap="8px">
	<SectionTitle title="Settings" />

	<SettingsRow label="System" value="About this TV" href="/settings/system" />
	<SettingsRow label="Network" value="Connected" href="/settings/network" />
	<SettingsRow label="Display" value="4K HDR" href="/settings/display" />
	<SettingsRow label="Sound" value="Stereo" href="/settings/display" />
	<SettingsRow label="TV" value="HDMI 1" href="/settings/smart-tv" />
	<SettingsRow label="Media playback" value="Auto" href="/settings/remote" />
</main>
