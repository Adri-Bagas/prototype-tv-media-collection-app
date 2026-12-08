export interface Profile {
	id: string;
	name: string;
	icon: 'user' | 'smile';
	kid: boolean;
}

export interface Toast {
	id: number;
	msg: string;
}

export interface Recording {
	id: string;
	title: string;
	meta: string;
	state: 'scheduled' | 'recorded';
}

export interface Plugin {
	id: string;
	title: string;
	meta: string;
	img: string;
	price: string;
}

let toastSeq = 0;

function savedTheme(): 'dark' | 'light' {
	try {
		const saved = localStorage.getItem('tv-theme');
		if (saved === 'light' || saved === 'dark') return saved;
	} catch {
		/* storage may be unavailable */
	}
	return 'light';
}

class AppStore {
	theme = $state<'dark' | 'light'>(savedTheme());
	profileId = $state('bagas');
	profiles = $state<Profile[]>([
		{ id: 'bagas', name: 'Bagas', icon: 'user', kid: false },
		{ id: 'ayu', name: 'Ayu', icon: 'user', kid: false },
		{ id: 'kids', name: 'Kids', icon: 'smile', kid: true }
	]);

	myList = $state<string[]>(['interstellar', 'crater-rim']);

	volume = $state(42);
	muted = $state(false);
	aspect = $state('16:9');
	pictureMode = $state('Vivid');
	sleepTimer = $state('Off');
	audioOutput = $state('Stereo');
	subtitle = $state('Indonesia');
	audioTrack = $state('English 5.1');
	savedBookmarks = $state(3);
	recordingUsed = $state(88);
	recordingTotal = $state(500);

	autoPlay = $state(true);
	autoVolume = $state(false);
	shareHistory = $state(true);
	highContrast = $state(false);
	screenReader = $state(false);
	subtitles = $state(true);
	fontSize = $state('Large');

	language = $state('English');
	sleep = $state('15 min');
	resolution = $state('4K HDR');
	region = $state('DVB-T');

	ethernet = $state(true);
	wifi = $state(true);
	vpn = $state(false);
	bluetooth = $state(true);

	tvPanel = $state(false);
	liveInfo = $state(false);
	helpOpen = $state(false);
	notifPopup = $state(true);
	addProfileOpen = $state(false);

	toasts = $state<Toast[]>([]);
	notifications = $state([
		{ id: 'n1', title: 'New episode available', meta: 'Harbor Lights S2E1 · 2m ago', icon: 'bell' },
		{ id: 'n2', title: 'Download finished', meta: 'Crater Rim 4K · 1h ago', icon: 'download' }
	]);
	recordings = $state<Recording[]>([
		{ id: 'r1', title: 'Evening News', meta: 'Today 19:00', state: 'scheduled' },
		{ id: 'r2', title: 'Match Night', meta: 'Sat 20:00', state: 'scheduled' },
		{ id: 'r3', title: 'Harbor Lights S2E1', meta: '2.1 GB', state: 'recorded' },
		{ id: 'r4', title: 'Jazz Hour', meta: '1.4 GB', state: 'recorded' }
	]);
	installedPlugins = $state<string[]>(['subtitles', 'weather', 'lyrics']);
	bookmarks = $state([
		{ id: 'b1', title: 'Newspaper', meta: 'Morning paper', url: 'news.local' },
		{ id: 'b2', title: 'Cloud sun', meta: 'Forecast', url: 'weather.local' },
		{ id: 'b3', title: 'Book open', meta: 'Docs', url: 'docs.local' }
	]);

	get profile(): Profile {
		return this.profiles.find((p) => p.id === this.profileId) ?? this.profiles[0];
	}

	get inList() {
		return (id: string) => this.myList.includes(id);
	}

	toast(msg: string) {
		const id = ++toastSeq;
		this.toasts = [...this.toasts, { id, msg }];
		setTimeout(() => {
			this.toasts = this.toasts.filter((t) => t.id !== id);
		}, 2600);
	}

	selectProfile(id: string) {
		this.profileId = id;
		this.toast(`Signed in as ${this.profiles.find((p) => p.id === id)?.name ?? 'guest'}`);
	}

	addProfile(name: string) {
		this.profiles = [
			...this.profiles,
			{ id: 'p' + (this.profiles.length + 1), name, icon: 'user', kid: false }
		];
		this.toast(`Profile “${name}” added`);
	}

	toggleList(id: string, title: string) {
		if (this.myList.includes(id)) {
			this.myList = this.myList.filter((m) => m !== id);
			this.toast(`Removed ${title} from My List`);
		} else {
			this.myList = [...this.myList, id];
			this.toast(`Added ${title} to My List`);
		}
	}

	cycle(current: string, values: string[]): string {
		const i = values.indexOf(current);
		return values[(i + 1) % values.length];
	}

	dismissNotification(id: string) {
		this.notifications = this.notifications.filter((n) => n.id !== id);
		this.toast('Notification dismissed');
	}

	removeRecording(id: string) {
		const rec = this.recordings.find((r) => r.id === id);
		this.recordings = this.recordings.filter((r) => r.id !== id);
		if (rec) this.toast(`Deleted ${rec.title}`);
	}

	toggleInstall(id: string, title: string) {
		if (this.installedPlugins.includes(id)) {
			this.installedPlugins = this.installedPlugins.filter((p) => p !== id);
			this.toast(`Removed ${title}`);
		} else {
			this.installedPlugins = [...this.installedPlugins, id];
			this.toast(`Installed ${title}`);
		}
	}

	toggleTheme() {
		this.theme = this.theme === 'dark' ? 'light' : 'dark';
	}

	setVolume(v: number) {
		this.volume = Math.max(0, Math.min(100, v));
		this.muted = this.volume === 0;
	}
}

export const app = new AppStore();
