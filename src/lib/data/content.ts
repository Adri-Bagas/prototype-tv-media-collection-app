const img = (n: number) => `/media/m${String(n).padStart(2, '0')}.jpg`;

export type Kind = 'movie' | 'show' | 'music' | 'photo' | 'live' | 'app' | 'plugin';

export interface MediaItem {
	id: string;
	title: string;
	meta: string;
	img: string;
	kind: Kind;
	genre?: string;
	year?: string;
	duration?: string;
	rating?: string;
	desc?: string;
	cast?: string[];
	progress?: number;
	live?: boolean;
	tags?: string[];
}

export const movies: MediaItem[] = [
	{
		id: 'dune',
		title: 'Dune Part Two',
		meta: '8.5 · 2024 · 4K HDR',
		img: img(6),
		kind: 'movie',
		genre: 'Action',
		year: '2024',
		duration: '2h 46m',
		rating: '8.5',
		desc: 'Paul Atreides unites the Fremen for the battle of Arrakis.',
		cast: ['Chalamet', 'Zendaya', 'Ferguson'],
		progress: 38,
		tags: ['Action', 'Drama', 'New']
	},
	{
		id: 'interstellar',
		title: 'Interstellar',
		meta: '8.7 · 2014 · 4K',
		img: img(7),
		kind: 'movie',
		genre: 'Drama',
		year: '2014',
		duration: '2h 49m',
		rating: '8.7',
		desc: 'A farmer leads a mission through a wormhole to save humanity.',
		cast: ['McConaughey', 'Hathaway', 'Caine'],
		progress: 62,
		tags: ['Drama', 'Collections']
	},
	{
		id: 'crater-rim',
		title: 'Crater Rim',
		meta: '7.6 · 2023 · HD',
		img: img(8),
		kind: 'movie',
		genre: 'Action',
		year: '2023',
		duration: '1h 58m',
		rating: '7.6',
		desc: 'A survey crew uncovers a signal at the edge of the crater.',
		cast: ['Okafor', 'Reyes', 'Lindqvist'],
		tags: ['Action']
	},
	{
		id: 'old-town',
		title: 'Old Town',
		meta: '7.2 · 2022 · 4K',
		img: img(9),
		kind: 'movie',
		genre: 'Drama',
		year: '2022',
		duration: '2h 04m',
		rating: '7.2',
		desc: 'Three families share one street across four seasons.',
		cast: ['Novak', 'Haddad', 'Mori'],
		tags: ['Drama', 'Collections']
	},
	{
		id: 'night-ferry',
		title: 'Night Ferry',
		meta: '7.9 · 2023 · 4K',
		img: img(35),
		kind: 'movie',
		genre: 'Comedy',
		year: '2023',
		duration: '1h 47m',
		rating: '7.9',
		desc: 'A late crossing turns into an unlikely reunion.',
		cast: ['Silva', 'Brandt', 'Park'],
		tags: ['Comedy']
	},
	{
		id: 'spice-route',
		title: 'Spice Route',
		meta: 'New · 2026 · 4K',
		img: img(30),
		kind: 'movie',
		genre: 'Documentary',
		year: '2026',
		duration: '1h 36m',
		rating: '—',
		desc: 'A journey through trade winds, harbours and recipes.',
		cast: ['Dir. Wibowo'],
		tags: ['New', 'Comedy']
	}
];

export const shows: MediaItem[] = [
	{
		id: 'harbor-lights',
		title: 'Harbor Lights',
		meta: '8.4 · S2 · 4K',
		img: img(21),
		kind: 'show',
		genre: 'Drama',
		year: '2024',
		duration: '8 episodes',
		rating: '8.4',
		desc: 'A lighthouse family weathers a second season of secrets.',
		cast: ['A. Reyes', 'M. Tan', 'J. Okafor'],
		progress: 55,
		tags: ['Drama', 'New']
	},
	{
		id: 'evening-news',
		title: 'Evening News',
		meta: '8.0 · Live · CH 04',
		img: img(20),
		kind: 'live',
		genre: 'News',
		rating: '8.0',
		desc: 'The day in 30 minutes, live from the harbour desk.',
		live: true,
		tags: ['News']
	},
	{
		id: 'crater-rim-show',
		title: 'Crater Rim',
		meta: '7.6 · S1 · HD',
		img: img(22),
		kind: 'show',
		genre: 'Action',
		year: '2023',
		duration: '10 episodes',
		rating: '7.6',
		desc: 'The survey crew returns to the crater, one season later.',
		cast: ['Okafor', 'Reyes'],
		tags: ['Action']
	},
	{
		id: 'old-town-show',
		title: 'Old Town',
		meta: '7.9 · S3 · 4K',
		img: img(23),
		kind: 'show',
		genre: 'Drama',
		year: '2025',
		duration: '12 episodes',
		rating: '7.9',
		desc: 'The street changes, the neighbours stay the same.',
		cast: ['Novak', 'Mori'],
		tags: ['Drama', 'New']
	}
];

export const music: MediaItem[] = [
	{ id: 'jazz-archive', title: 'Jazz Archive', meta: '24 albums', img: img(16), kind: 'music', genre: 'Jazz', duration: '24 albums', tags: ['Artists'] },
	{ id: 'harbor-choir', title: 'Harbor Choir', meta: '12 albums', img: img(17), kind: 'music', genre: 'Choir', duration: '12 albums', tags: ['Artists'] },
	{ id: 'night-buskers', title: 'Night Buskers', meta: '8 albums', img: img(18), kind: 'music', genre: 'Acoustic', duration: '8 albums', tags: ['Artists'] },
	{ id: 'old-town-band', title: 'Old Town', meta: '5 albums', img: img(19), kind: 'music', genre: 'Folk', duration: '5 albums', tags: ['Artists'] }
];

export const tracks = [
	{ id: 'midnight-take-five', title: 'Midnight Take Five', meta: 'Jazz Archive  5:24', img: img(33) },
	{ id: 'low-tide', title: 'Low Tide', meta: 'Harbor Choir  3:58', img: img(34) },
	{ id: 'street-lamp', title: 'Street Lamp', meta: 'Night Buskers  4:12', img: img(5) }
];

export const albums: MediaItem[] = [
	{
		id: 'bali-2025',
		title: 'Bali 2025 · 128',
		meta: '128 photos',
		img: img(10),
		kind: 'photo',
		year: '2025',
		desc: 'November · 128 photos · 1.2 GB'
	},
	{ id: 'family', title: 'Family · 86', meta: '86 photos', img: img(11), kind: 'photo', desc: 'October · 86 photos' },
	{ id: 'crater', title: 'Crater · 42', meta: '42 photos', img: img(12), kind: 'photo', desc: 'September · 42 photos' },
	{ id: 'november', title: 'November · 35', meta: '35 photos', img: img(13), kind: 'photo', desc: '35 photos' },
	{ id: 'october', title: 'October · 51', meta: '51 photos', img: img(14), kind: 'photo', desc: '51 photos' },
	{ id: 'september', title: 'September · 29', meta: '29 photos', img: img(15), kind: 'photo', desc: '29 photos' }
];

export const plugins = [
	{ id: 'subtitles', title: 'Subtitles', meta: 'v2.4 · Installed', img: img(24), price: 'Installed' },
	{ id: 'weather', title: 'Weather', meta: 'v1.1 · Installed', img: img(25), price: 'Installed' },
	{ id: 'lyrics', title: 'Lyrics', meta: 'v3.0 · Installed', img: img(26), price: 'Installed' },
	{ id: 'trailers', title: 'Trailers', meta: 'Free', img: img(27), price: 'Free' },
	{ id: 'kids-lock', title: 'Kids lock', meta: 'Free', img: img(28), price: 'Free' },
	{ id: 'concerts', title: 'Concerts', meta: '$2 one-off', img: img(29), price: '$2' }
];

export const sources = [
	{ id: 'local', title: 'Local storage', meta: 'USB  1.2 TB free', icon: 'hard-drive', href: '/sources/local' },
	{ id: 'nas', title: 'Network share', meta: 'NAS  3.4 TB', icon: 'network', href: '/sources/nas' },
	{ id: 'dlna', title: 'DLNA', meta: 'Living room server', icon: 'monitor-play', href: '/sources/dlna' },
	{ id: 'cloud', title: 'Cloud', meta: 'Add an account', icon: 'cloud', href: '/settings/account' }
];

export const heroes = [
	{ img: img(1), title: 'Premiere night', sub: 'New arrivals every Friday' },
	{ img: img(36), title: 'Dune Part Two', sub: 'Now streaming in 4K HDR' },
	{ img: img(21), title: 'Harbor Lights', sub: 'New season, tonight 20:00' },
	{ img: img(16), title: 'Jazz Archive', sub: '24 albums remastered' }
];

export const onNow = [
	{ id: 'evening-news', title: 'Evening News', meta: 'CH 04 · ends 20:00', img: img(39), live: true },
	{ id: 'match-night', title: 'Match Night', meta: 'CH 08 · ends 22:00', img: img(40), live: true }
];

export const channels = [
	{ number: '04', title: 'Evening News', meta: 'Live now · ends 20:00', live: true },
	{ number: '05', title: 'Harbor Lights', meta: '20:00', live: false },
	{ number: '06', title: 'Jazz Hour', meta: '21:30', live: false },
	{ number: '07', title: 'Kids Hour', meta: '18:00', live: false }
];

export const epg = [
	{ id: 'e1', time: '18:00', channel: '04', title: 'Kids Hour', range: '18:00 – 19:00', progress: 100 },
	{ id: 'e2', time: '19:00', channel: '04', title: 'Evening News', range: '19:00 – 20:00', progress: 62, live: true },
	{ id: 'e3', time: '20:00', channel: '05', title: 'Harbor Lights', range: '20:00 – 21:30', progress: 0 },
	{ id: 'e4', time: '21:30', channel: '06', title: 'Jazz Hour', range: '21:30 – 22:30', progress: 0 },
	{ id: 'e5', time: '22:30', channel: '07', title: 'Late Replay', range: '22:30 – 23:30', progress: 0 }
];

export const episodes = [
	{ id: 's2e1', code: 'S2E1', title: 'Harbor Lights', length: '42 min', desc: 'A storm knocks out the lighthouse radio.' },
	{ id: 's2e2', code: 'S2E2', title: 'Low Tide', length: '38 min', desc: 'The ferry brings an unexpected guest.' },
	{ id: 's2e3', code: 'S2E3', title: 'Night Ferry', length: '45 min', desc: 'A crossing that nobody booked.' },
	{ id: 's2e4', code: 'S2E4', title: 'Homecoming', length: '41 min', desc: 'The season closes on the pier.' }
];

export const apps = [
	{ id: 'cinema', title: 'Cinema', icon: 'play', meta: 'Movies' },
	{ id: 'waves', title: 'Waves', icon: 'music', meta: 'Music' },
	{ id: 'arcade', title: 'Arcade', icon: 'gamepad-2', meta: 'Games' },
	{ id: 'sky', title: 'Sky', icon: 'cloud', meta: 'Cloud' },
	{ id: 'news', title: 'Newsroom', icon: 'newspaper', meta: 'News' },
	{ id: 'photos', title: 'Frames', icon: 'image', meta: 'Photos' }
];

export const inputs = [
	{ id: 'hdmi1', title: 'HDMI 1', meta: 'Set-top box', icon: 'tv', status: 'active' },
	{ id: 'hdmi2', title: 'HDMI 2', meta: 'Console', icon: 'tv', status: 'idle' },
	{ id: 'antenna', title: 'Antenna', meta: 'DVB-T', icon: 'cable', status: 'idle' },
	{ id: 'usb', title: 'USB', meta: 'No device', icon: 'usb', status: 'empty' },
	{ id: 'network', title: 'Network', meta: 'Connected', icon: 'wifi', status: 'active' }
];

export const stats = {
	week: '14h 20m',
	delta: 'watched this week · up 18%',
	bars: [
		{ day: 'M', h: 40 },
		{ day: 'T', h: 64 },
		{ day: 'W', h: 52 },
		{ day: 'T', h: 88 },
		{ day: 'F', h: 60 },
		{ day: 'S', h: 104 },
		{ day: 'S', h: 76 }
	],
	genres: [
		{ id: 'drama', title: 'Drama', meta: '6h 10m' },
		{ id: 'news', title: 'News', meta: '3h 05m' },
		{ id: 'music', title: 'Music', meta: '2h 40m' }
	]
};

export const states = [
	{ id: 'no-signal', icon: 'tv', title: 'No signal', desc: 'Check the HDMI 1 cable', action: 'Rescan', href: '/inputs' },
	{ id: 'drive-removed', icon: 'hard-drive', title: 'Drive removed', desc: 'Playback paused safely', action: 'Browse sources', href: '/sources' },
	{ id: 'empty-library', icon: 'film', title: 'Empty library', desc: 'Plug in a drive to begin', action: 'How it works', href: '/sources' }
];

export const catalog: MediaItem[] = [...movies, ...shows, ...music];

export const byId = (id: string): MediaItem | undefined => catalog.find((m) => m.id === id);

export const settingsRows = [
	{ id: 'system', label: 'System', value: 'About this TV', href: '/settings/system' },
	{ id: 'network', label: 'Network', value: 'Connected', href: '/settings/network' },
	{ id: 'display', label: 'Display', value: '4K HDR', href: '/settings/display' },
	{ id: 'sound', label: 'Sound', value: 'Stereo', href: '/settings/display' },
	{ id: 'tv', label: 'TV', value: 'HDMI 1', href: '/settings/smart-tv' },
	{ id: 'playback', label: 'Media playback', value: 'Auto', href: '/settings/remote' }
];
