import { server } from './../cloudflare-tmp/server.js';
import { env } from 'cloudflare:workers';

const base_path = "";
const assets = new Set(["media/m01.jpg","media/m02.jpg","media/m03.jpg","media/m04.jpg","media/m05.jpg","media/m06.jpg","media/m07.jpg","media/m08.jpg","media/m09.jpg","media/m10.jpg","media/m11.jpg","media/m12.jpg","media/m13.jpg","media/m14.jpg","media/m15.jpg","media/m16.jpg","media/m17.jpg","media/m18.jpg","media/m19.jpg","media/m20.jpg","media/m21.jpg","media/m22.jpg","media/m23.jpg","media/m24.jpg","media/m25.jpg","media/m26.jpg","media/m27.jpg","media/m28.jpg","media/m29.jpg","media/m30.jpg","media/m31.jpg","media/m32.jpg","media/m33.jpg","media/m34.jpg","media/m35.jpg","media/m36.jpg","media/m37.jpg","media/m38.jpg","media/m39.jpg","media/m40.jpg","media/m41.jpg"]);
const prerendered = new Set([]);

const immutable = `/${"_app"}/immutable/`;
const version_file = `/${"_app"}/version.json`;

/**
 * We don't know the origin until we receive a request, but
 * that's guaranteed to happen before we call `read`
 * @type {string}
 */
let origin;

const initialized = server.init({
	env,
	read: async (file) => {
		const url = `${origin}/${file}`;
		const response = await env.ASSETS.fetch(url);

		if (!response.ok) {
			throw new Error(
				`read(...) failed: could not fetch ${url} (${response.status} ${response.statusText})`
			);
		}

		return response.body;
	}
});

/** @type {import('@cloudflare/workers-types').ExportedHandler<Cloudflare.Env>} */
export default {
	async fetch(req, env) {
		if (!origin) {
			origin = new URL(req.url).origin;
		}

		// always await initialization to prevent race condition with concurrent requests
		await initialized;

		let { pathname, search } = new URL(req.url);
		try {
			pathname = decodeURIComponent(pathname);
		} catch {
			// ignore invalid URI
		}

		const stripped_pathname = pathname.replace(/\/$/, '');

		// files in /static, the service worker, and Vite imported server assets
		let is_static_asset = false;
		const filename = stripped_pathname.slice(base_path.length + 1);
		if (filename) {
			is_static_asset = assets.has(filename) || assets.has(filename + '/index.html');
		}

		let location = pathname.at(-1) === '/' ? stripped_pathname : pathname + '/';

		if (
			is_static_asset ||
			prerendered.has(pathname) ||
			pathname === version_file ||
			pathname.startsWith(immutable)
		) {
			let res = await env.ASSETS.fetch(req);
			// `_headers` applies cache regardless of status, so we need to ensure an
			// error response does not get cached
			if (res.status >= 400) {
				res = new Response(res.body, res); // headers from ASSETS are immutable. see https://developers.cloudflare.com/workers/examples/alter-headers/
				res.headers.set('cache-control', 'no-store');
			}
			return res;
		}

		// trailing slash redirect for prerendered pages
		if (location && prerendered.has(location)) {
			if (search) location += search;
			return new Response('', {
				status: 308,
				headers: {
					location
				}
			});
		}

		// dynamically-generated pages
		return await server.respond(req, {
			getClientAddress() {
				return /** @type {string} */ (req.headers.get('cf-connecting-ip'));
			}
		});
	}
};
