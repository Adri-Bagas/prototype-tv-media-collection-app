<script lang="ts">
	import { page } from '$app/state';
	import { app } from '#lib/stores/app.svelte';
	import Icon from '#lib/components/Icon.svelte';
	import Tooltip from '#lib/components/Tooltip.svelte';

	interface NavItem {
		href: string;
		label: string;
		icon: string;
	}

	const items: NavItem[] = [
		{ href: '/home', label: 'Home', icon: 'home' },
		{ href: '/search', label: 'Search', icon: 'search' },
		{ href: '/movies', label: 'Movies', icon: 'film' },
		{ href: '/music', label: 'Music', icon: 'list-music' },
		{ href: '/live', label: 'Live TV', icon: 'radio' },
		{ href: '/apps', label: 'Apps', icon: 'grid' },
		{ href: '/notifications', label: 'Notifications', icon: 'bell' },
		{ href: '/settings', label: 'Settings', icon: 'settings' }
	];

	const active = (href: string) => page.url.pathname === href || page.url.pathname.startsWith(href + '/');
</script>

<nav class="rail" aria-label="Global navigation">
	<Tooltip label={`Switch profile · ${app.profile.name}`}>
		<a class="avatar" href="/" data-nav aria-label={`Switch profile (${app.profile.name})`}>
			<Icon name={app.profile.kid ? 'smile' : 'user'} size={30} />
		</a>
	</Tooltip>
	{#each items as item (item.href)}
		<Tooltip label={item.label}>
			<a class="item" class:on={active(item.href)} href={item.href} data-nav aria-label={item.label}>
				<Icon name={item.icon} size={28} />
			</a>
		</Tooltip>
	{/each}
</nav>

<style>
	.rail {
		width: 96px;
		flex: 0 0 96px;
		height: 720px;
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 8px;
		padding: 16px;
		background: linear-gradient(180deg, var(--cardtop), var(--cardbot));
	}

	.avatar {
		width: 64px;
		height: 64px;
		flex: 0 0 64px;
		margin-bottom: 8px;
		border-radius: 32px;
		display: grid;
		place-items: center;
		background: var(--brass);
		color: #fff;
	}

	.item {
		width: 64px;
		height: 64px;
		flex: 0 0 64px;
		border-radius: 18px;
		display: grid;
		place-items: center;
		color: var(--crmdim);
	}

	.item.on {
		background: var(--brass);
		color: #fff;
	}
</style>
