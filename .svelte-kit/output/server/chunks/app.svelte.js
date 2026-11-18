import "./server.js";
// src/lib/stores/app.svelte.ts
var toastSeq = 0;
var AppStore = class {
	theme = "light";
	profileId = "bagas";
	profiles = [
		{
			id: "bagas",
			name: "Bagas",
			icon: "user",
			kid: false
		},
		{
			id: "ayu",
			name: "Ayu",
			icon: "user",
			kid: false
		},
		{
			id: "kids",
			name: "Kids",
			icon: "smile",
			kid: true
		}
	];
	myList = ["interstellar", "crater-rim"];
	volume = 42;
	muted = false;
	aspect = "16:9";
	pictureMode = "Vivid";
	sleepTimer = "Off";
	audioOutput = "Stereo";
	subtitle = "Indonesia";
	audioTrack = "English 5.1";
	savedBookmarks = 3;
	recordingUsed = 88;
	recordingTotal = 500;
	autoPlay = true;
	autoVolume = false;
	shareHistory = true;
	highContrast = false;
	screenReader = false;
	subtitles = true;
	fontSize = "Large";
	language = "English";
	sleep = "15 min";
	resolution = "4K HDR";
	region = "DVB-T";
	ethernet = true;
	wifi = true;
	vpn = false;
	bluetooth = true;
	tvPanel = false;
	helpOpen = false;
	notifPopup = true;
	addProfileOpen = false;
	toasts = [];
	notifications = [{
		id: "n1",
		title: "New episode available",
		meta: "Harbor Lights S2E1 · 2m ago",
		icon: "bell"
	}, {
		id: "n2",
		title: "Download finished",
		meta: "Crater Rim 4K · 1h ago",
		icon: "download"
	}];
	recordings = [
		{
			id: "r1",
			title: "Evening News",
			meta: "Today 19:00",
			state: "scheduled"
		},
		{
			id: "r2",
			title: "Match Night",
			meta: "Sat 20:00",
			state: "scheduled"
		},
		{
			id: "r3",
			title: "Harbor Lights S2E1",
			meta: "2.1 GB",
			state: "recorded"
		},
		{
			id: "r4",
			title: "Jazz Hour",
			meta: "1.4 GB",
			state: "recorded"
		}
	];
	installedPlugins = [
		"subtitles",
		"weather",
		"lyrics"
	];
	bookmarks = [
		{
			id: "b1",
			title: "Newspaper",
			meta: "Morning paper",
			url: "news.local"
		},
		{
			id: "b2",
			title: "Cloud sun",
			meta: "Forecast",
			url: "weather.local"
		},
		{
			id: "b3",
			title: "Book open",
			meta: "Docs",
			url: "docs.local"
		}
	];
	get profile() {
		return this.profiles.find((p) => p.id === this.profileId) ?? this.profiles[0];
	}
	get inList() {
		return (id) => this.myList.includes(id);
	}
	toast(msg) {
		const id = ++toastSeq;
		this.toasts = [...this.toasts, {
			id,
			msg
		}];
		setTimeout(() => {
			this.toasts = this.toasts.filter((t) => t.id !== id);
		}, 2600);
	}
	selectProfile(id) {
		this.profileId = id;
		this.toast(`Signed in as ${this.profiles.find((p) => p.id === id)?.name ?? "guest"}`);
	}
	addProfile(name) {
		this.profiles = [...this.profiles, {
			id: "p" + (this.profiles.length + 1),
			name,
			icon: "user",
			kid: false
		}];
		this.toast(`Profile “${name}” added`);
	}
	toggleList(id, title) {
		if (this.myList.includes(id)) {
			this.myList = this.myList.filter((m) => m !== id);
			this.toast(`Removed ${title} from My List`);
		} else {
			this.myList = [...this.myList, id];
			this.toast(`Added ${title} to My List`);
		}
	}
	cycle(current, values) {
		return values[(values.indexOf(current) + 1) % values.length];
	}
	dismissNotification(id) {
		this.notifications = this.notifications.filter((n) => n.id !== id);
		this.toast("Notification dismissed");
	}
	removeRecording(id) {
		const rec = this.recordings.find((r) => r.id === id);
		this.recordings = this.recordings.filter((r) => r.id !== id);
		if (rec) this.toast(`Deleted ${rec.title}`);
	}
	toggleInstall(id, title) {
		if (this.installedPlugins.includes(id)) {
			this.installedPlugins = this.installedPlugins.filter((p) => p !== id);
			this.toast(`Removed ${title}`);
		} else {
			this.installedPlugins = [...this.installedPlugins, id];
			this.toast(`Installed ${title}`);
		}
	}
	toggleTheme() {
		this.theme = this.theme === "dark" ? "light" : "dark";
	}
	setVolume(v) {
		this.volume = Math.max(0, Math.min(100, v));
		this.muted = this.volume === 0;
	}
};
var app = new AppStore();
export { app as t };

//# sourceMappingURL=app.svelte.js.map