<script lang="ts">
	import { app } from '#lib/stores/app.svelte';
	import SidePanel from '#lib/components/SidePanel.svelte';
	import GuideBar from '#lib/components/GuideBar.svelte';
	import SettingsRow from '#lib/components/SettingsRow.svelte';

	const subtitles = ['Off', 'Indonesia', 'English'];
	const audio = ['English 5.1', 'English Stereo', 'Indonesian'];
	const sleepers = ['Off', '15 min', '30 min', '60 min'];
	const aspects = ['16:9', '4:3', 'Zoom', 'Cinema'];
</script>

<SidePanel
	open={app.liveInfo}
	title="Live TV"
	subtitle="Channel 04 · MODERN FAMILY"
	onclose={() => (app.liveInfo = false)}
>
	<GuideBar name="MODERN FAMILY" number="04" />

	<SettingsRow
		label="Subtitle"
		value={app.subtitle}
		onclick={() => {
			app.subtitle = app.cycle(app.subtitle, subtitles);
			app.toast(`Subtitle: ${app.subtitle}`);
		}}
	/>
	<SettingsRow
		label="Audio track"
		value={app.audioTrack}
		onclick={() => {
			app.audioTrack = app.cycle(app.audioTrack, audio);
			app.toast(`Audio: ${app.audioTrack}`);
		}}
	/>
	<SettingsRow
		label="Sleep timer"
		value={app.sleepTimer}
		onclick={() => {
			app.sleepTimer = app.cycle(app.sleepTimer, sleepers);
			app.toast(`Sleep timer: ${app.sleepTimer}`);
		}}
	/>
	<SettingsRow
		label="Aspect"
		value={app.aspect}
		onclick={() => {
			app.aspect = app.cycle(app.aspect, aspects);
			app.toast(`Aspect: ${app.aspect}`);
		}}
	/>
	<SettingsRow
		label="Bookmarks"
		value={`${app.savedBookmarks} saved`}
		onclick={() => app.toast(`Subtitle: ${app.subtitle} · Audio: ${app.audioTrack}`)}
	/>
</SidePanel>
