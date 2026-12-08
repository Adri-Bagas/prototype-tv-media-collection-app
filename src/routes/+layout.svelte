<script lang="ts">
	import '../app.css';
	import { page } from '$app/state';
	import { afterNavigate, goto } from '$app/navigation';
	import { onMount } from 'svelte';
	import { app } from '#lib/stores/app.svelte';
	import { activate, focusFirst, isDirection, move } from '#lib/nav';
	import Rail from '#lib/components/Rail.svelte';
	import Toasts from '#lib/components/Toasts.svelte';
	import TvPanel from '#lib/components/TvPanel.svelte';
	import LiveInfoPanel from '#lib/components/LiveInfoPanel.svelte';
	import HelpOverlay from '#lib/components/HelpOverlay.svelte';

	let { children } = $props();
	let scale = $state(1);

	const path = $derived(page.url.pathname);
	const bare = $derived(
		path === '/' || path === '/live' || path.startsWith('/profiles') || path.endsWith('/fullscreen')
	);

	$effect(() => {
		const fit = () => {
			scale = Math.min(window.innerWidth / 1280, window.innerHeight / 720);
		};
		fit();
		window.addEventListener('resize', fit);
		return () => window.removeEventListener('resize', fit);
	});

	$effect(() => {
		document.documentElement.dataset.theme = app.theme;
		try {
			localStorage.setItem('tv-theme', app.theme);
		} catch {
			/* storage may be unavailable */
		}
	});

	afterNavigate(() => {
		setTimeout(() => focusFirst(true), 40);
	});

	let hadModal = false;
	$effect(() => {
		const anyModal = app.tvPanel || app.liveInfo || app.helpOpen || app.addProfileOpen;
		if (anyModal) hadModal = true;
		else if (!hadModal) return;
		else hadModal = false;
		const t = setTimeout(() => focusFirst(true), 60);
		return () => clearTimeout(t);
	});

	function back() {
		if (window.history.length > 2) history.back();
		else goto('/home');
	}

	onMount(() => {
		const onKey = (e: KeyboardEvent) => {
			const target = e.target as HTMLElement | null;
			const inField =
				!!target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable);

			if (e.key === '?') {
				app.helpOpen = !app.helpOpen;
				e.preventDefault();
				return;
			}
			if (app.helpOpen) {
				if (e.key === 'Escape') app.helpOpen = false;
				return;
			}
			if (e.key === 'Escape') {
				if (app.addProfileOpen) app.addProfileOpen = false;
				else if (app.tvPanel) app.tvPanel = false;
				else if (app.liveInfo) app.liveInfo = false;
				else back();
				e.preventDefault();
				return;
			}
			if (isDirection(e.key)) {
				if (move(e.key)) e.preventDefault();
				return;
			}
			if (e.key === 'Enter') {
				if (inField) return;
				if (activate()) e.preventDefault();
				return;
			}
			if (inField) return;
			if (e.key === 'Backspace') {
				e.preventDefault();
				back();
				return;
			}
			const k = e.key.toLowerCase();
			if (k === 't') {
				app.toggleTheme();
				app.toast(`Theme: ${app.theme}`);
			} else if (k === 'c') {
				app.tvPanel = !app.tvPanel;
			} else if (k === 'i' && path === '/live') {
				app.liveInfo = !app.liveInfo;
			} else if (k === 'm') {
				app.muted = !app.muted;
				app.toast(app.muted ? 'Sound muted' : 'Sound on');
			}
		};

		window.addEventListener('keydown', onKey);
		const t = setTimeout(() => focusFirst(), 80);
		return () => {
			window.removeEventListener('keydown', onKey);
			clearTimeout(t);
		};
	});
</script>

<div class="viewport">
	<div class="screen" style:transform="scale({scale})">
		{#if !bare}
			<Rail />
		{/if}
		{@render children()}
		<Toasts />
		<TvPanel />
		<LiveInfoPanel />
		<HelpOverlay />
	</div>
</div>

<style>
	.viewport {
		position: fixed;
		inset: 0;
		display: grid;
		place-items: center;
		background: #050607;
		overflow: hidden;
	}

	.screen {
		transform-origin: center center;
		box-shadow: 0 40px 120px #000c;
	}
</style>
