import { create_server } from '../output/server/index.js';
const manifest = (() => {
function __memo(fn) {
	let value;
	return () => value ??= (value = fn());
}

return {
	app_dir: "_app",
	app_path: "_app",
	assets: new Set(["media/m01.jpg","media/m02.jpg","media/m03.jpg","media/m04.jpg","media/m05.jpg","media/m06.jpg","media/m07.jpg","media/m08.jpg","media/m09.jpg","media/m10.jpg","media/m11.jpg","media/m12.jpg","media/m13.jpg","media/m14.jpg","media/m15.jpg","media/m16.jpg","media/m17.jpg","media/m18.jpg","media/m19.jpg","media/m20.jpg","media/m21.jpg","media/m22.jpg","media/m23.jpg","media/m24.jpg","media/m25.jpg","media/m26.jpg","media/m27.jpg","media/m28.jpg","media/m29.jpg","media/m30.jpg","media/m31.jpg","media/m32.jpg","media/m33.jpg","media/m34.jpg","media/m35.jpg","media/m36.jpg","media/m37.jpg","media/m38.jpg","media/m39.jpg","media/m40.jpg","media/m41.jpg"]),
	mime_types: {".jpg":"image/jpeg"},
	client: {start:"_app/immutable/entry/start.DGez94Oa.js",app:"_app/immutable/entry/app.D771cW81.js",imports:["_app/immutable/entry/start.DGez94Oa.js","_app/immutable/entry/payload.DSmR2FwN.js","_app/immutable/chunks/CRzLMJPS.js","_app/immutable/chunks/DefOl3or.js","_app/immutable/chunks/DX9n6wQx.js","_app/immutable/chunks/CvNVSaXA.js","_app/immutable/chunks/DSMDrCmC.js","_app/immutable/entry/app.D771cW81.js"],stylesheets:[],fonts:[],uses_env_dynamic_public:false},
	
	nodes: [
		__memo(() => import('../output/server/nodes/0.js')),
		__memo(() => import('../output/server/nodes/1.js')),
		__memo(() => import('../output/server/nodes/2.js')),
		__memo(() => import('../output/server/nodes/3.js')),
		__memo(() => import('../output/server/nodes/4.js')),
		__memo(() => import('../output/server/nodes/5.js')),
		__memo(() => import('../output/server/nodes/6.js')),
		__memo(() => import('../output/server/nodes/7.js')),
		__memo(() => import('../output/server/nodes/8.js')),
		__memo(() => import('../output/server/nodes/9.js')),
		__memo(() => import('../output/server/nodes/10.js')),
		__memo(() => import('../output/server/nodes/11.js')),
		__memo(() => import('../output/server/nodes/12.js')),
		__memo(() => import('../output/server/nodes/13.js')),
		__memo(() => import('../output/server/nodes/14.js')),
		__memo(() => import('../output/server/nodes/15.js')),
		__memo(() => import('../output/server/nodes/16.js')),
		__memo(() => import('../output/server/nodes/17.js')),
		__memo(() => import('../output/server/nodes/18.js')),
		__memo(() => import('../output/server/nodes/19.js')),
		__memo(() => import('../output/server/nodes/20.js')),
		__memo(() => import('../output/server/nodes/21.js')),
		__memo(() => import('../output/server/nodes/22.js')),
		__memo(() => import('../output/server/nodes/23.js')),
		__memo(() => import('../output/server/nodes/24.js')),
		__memo(() => import('../output/server/nodes/25.js')),
		__memo(() => import('../output/server/nodes/26.js')),
		__memo(() => import('../output/server/nodes/27.js')),
		__memo(() => import('../output/server/nodes/28.js'))
	],
	remotes: {
		
	},
	routes: [
		{
			id: "/",
			pattern: /^\/$/,
			params: [],
			page: { layouts: [0,], errors: [1,], leaf: 2 },
			endpoint: null
		},
		{
			id: "/apps",
			pattern: /^\/apps\/?$/,
			params: [],
			page: { layouts: [0,], errors: [1,], leaf: 3 },
			endpoint: null
		},
		{
			id: "/browser",
			pattern: /^\/browser\/?$/,
			params: [],
			page: { layouts: [0,], errors: [1,], leaf: 4 },
			endpoint: null
		},
		{
			id: "/home",
			pattern: /^\/home\/?$/,
			params: [],
			page: { layouts: [0,], errors: [1,], leaf: 5 },
			endpoint: null
		},
		{
			id: "/inputs",
			pattern: /^\/inputs\/?$/,
			params: [],
			page: { layouts: [0,], errors: [1,], leaf: 6 },
			endpoint: null
		},
		{
			id: "/live",
			pattern: /^\/live\/?$/,
			params: [],
			page: { layouts: [0,], errors: [1,], leaf: 7 },
			endpoint: null
		},
		{
			id: "/live/channels",
			pattern: /^\/live\/channels\/?$/,
			params: [],
			page: { layouts: [0,], errors: [1,], leaf: 8 },
			endpoint: null
		},
		{
			id: "/live/epg",
			pattern: /^\/live\/epg\/?$/,
			params: [],
			page: { layouts: [0,], errors: [1,], leaf: 9 },
			endpoint: null
		},
		{
			id: "/media/[id]",
			pattern: /^\/media\/([^/]+?)\/?$/,
			params: [{"name":"id","optional":false,"rest":false,"chained":false}],
			page: { layouts: [0,], errors: [1,], leaf: 10 },
			endpoint: null
		},
		{
			id: "/movies",
			pattern: /^\/movies\/?$/,
			params: [],
			page: { layouts: [0,], errors: [1,], leaf: 11 },
			endpoint: null
		},
		{
			id: "/music",
			pattern: /^\/music\/?$/,
			params: [],
			page: { layouts: [0,], errors: [1,], leaf: 12 },
			endpoint: null
		},
		{
			id: "/notifications",
			pattern: /^\/notifications\/?$/,
			params: [],
			page: { layouts: [0,], errors: [1,], leaf: 13 },
			endpoint: null
		},
		{
			id: "/on-now",
			pattern: /^\/on-now\/?$/,
			params: [],
			page: { layouts: [0,], errors: [1,], leaf: 14 },
			endpoint: null
		},
		{
			id: "/photos",
			pattern: /^\/photos\/?$/,
			params: [],
			page: { layouts: [0,], errors: [1,], leaf: 15 },
			endpoint: null
		},
		{
			id: "/playback/[id]",
			pattern: /^\/playback\/([^/]+?)\/?$/,
			params: [{"name":"id","optional":false,"rest":false,"chained":false}],
			page: { layouts: [0,], errors: [1,], leaf: 16 },
			endpoint: null
		},
		{
			id: "/playback/[id]/fullscreen",
			pattern: /^\/playback\/([^/]+?)\/fullscreen\/?$/,
			params: [{"name":"id","optional":false,"rest":false,"chained":false}],
			page: { layouts: [0,], errors: [1,], leaf: 17 },
			endpoint: null
		},
		{
			id: "/plugins",
			pattern: /^\/plugins\/?$/,
			params: [],
			page: { layouts: [0,], errors: [1,], leaf: 18 },
			endpoint: null
		},
		{
			id: "/profiles/[id]/edit",
			pattern: /^\/profiles\/([^/]+?)\/edit\/?$/,
			params: [{"name":"id","optional":false,"rest":false,"chained":false}],
			page: { layouts: [0,], errors: [1,], leaf: 19 },
			endpoint: null
		},
		{
			id: "/recordings",
			pattern: /^\/recordings\/?$/,
			params: [],
			page: { layouts: [0,], errors: [1,], leaf: 20 },
			endpoint: null
		},
		{
			id: "/search",
			pattern: /^\/search\/?$/,
			params: [],
			page: { layouts: [0,], errors: [1,], leaf: 21 },
			endpoint: null
		},
		{
			id: "/settings",
			pattern: /^\/settings\/?$/,
			params: [],
			page: { layouts: [0,], errors: [1,], leaf: 22 },
			endpoint: null
		},
		{
			id: "/settings/[section]",
			pattern: /^\/settings\/([^/]+?)\/?$/,
			params: [{"name":"section","optional":false,"rest":false,"chained":false}],
			page: { layouts: [0,], errors: [1,], leaf: 23 },
			endpoint: null
		},
		{
			id: "/shows",
			pattern: /^\/shows\/?$/,
			params: [],
			page: { layouts: [0,], errors: [1,], leaf: 24 },
			endpoint: null
		},
		{
			id: "/shows/[id]",
			pattern: /^\/shows\/([^/]+?)\/?$/,
			params: [{"name":"id","optional":false,"rest":false,"chained":false}],
			page: { layouts: [0,], errors: [1,], leaf: 25 },
			endpoint: null
		},
		{
			id: "/sources",
			pattern: /^\/sources\/?$/,
			params: [],
			page: { layouts: [0,], errors: [1,], leaf: 26 },
			endpoint: null
		},
		{
			id: "/states",
			pattern: /^\/states\/?$/,
			params: [],
			page: { layouts: [0,], errors: [1,], leaf: 27 },
			endpoint: null
		},
		{
			id: "/stats",
			pattern: /^\/stats\/?$/,
			params: [],
			page: { layouts: [0,], errors: [1,], leaf: 28 },
			endpoint: null
		}
	],
	prerendered_routes: new Set([]),
	matchers: async () => {
		return {};
	},
	server_assets: {}
}
})();
export const server = create_server(manifest);