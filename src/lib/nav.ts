export type Direction = 'ArrowLeft' | 'ArrowRight' | 'ArrowUp' | 'ArrowDown';

const DIRECTIONS: Direction[] = ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'];

export function isDirection(key: string): key is Direction {
	return (DIRECTIONS as string[]).includes(key);
}

function scopeRoot(): ParentNode {
	return document.querySelector<HTMLElement>('[data-modal]') ?? document;
}

function candidates(): HTMLElement[] {
	return Array.from(scopeRoot().querySelectorAll<HTMLElement>('[data-nav]')).filter((el) => {
		if (el.hasAttribute('data-nav-disabled')) return false;
		if (el instanceof HTMLButtonElement && el.disabled) return false;
		if (el instanceof HTMLInputElement && el.disabled) return false;
		const r = el.getBoundingClientRect();
		if (r.width < 4 || r.height < 4) return false;
		const style = getComputedStyle(el);
		if (style.visibility === 'hidden' || style.display === 'none') return false;
		if (style.opacity === '0') return false;
		return true;
	});
}

export function currentItem(): HTMLElement | null {
	const el = document.activeElement as HTMLElement | null;
	if (el && el.hasAttribute && el.hasAttribute('data-nav')) return el;
	return null;
}

export function focusFirst(force = false): boolean {
	const all = candidates();
	if (!all.length) return false;
	const active = currentItem();
	if (!force && active && all.includes(active)) return true;
	const modal = document.querySelector<HTMLElement>('[data-modal]');
	const target =
		modal?.querySelector<HTMLElement>('[data-nav]') ??
		document.querySelector<HTMLElement>('[data-nav-autofocus]') ??
		document.querySelector<HTMLElement>('.main [data-nav]') ??
		all[0];
	target.focus({ preventScroll: true });
	reveal(target);
	return true;
}

function reveal(el: HTMLElement) {
	el.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'smooth' });
}

export function move(dir: Direction): boolean {
	const all = candidates();
	if (!all.length) return false;
	const cur = currentItem();
	if (!cur) {
		all[0].focus({ preventScroll: true });
		reveal(all[0]);
		return true;
	}

	const rect = cur.getBoundingClientRect();
	const cx = rect.left + rect.width / 2;
	const cy = rect.top + rect.height / 2;

	let best: HTMLElement | null = null;
	let bestScore = Number.POSITIVE_INFINITY;

	for (const el of all) {
		if (el === cur || el.contains(cur) || cur.contains(el)) continue;
		const r = el.getBoundingClientRect();
		const px = r.left + r.width / 2;
		const py = r.top + r.height / 2;
		const dx = px - cx;
		const dy = py - cy;
		const horizontal = dir === 'ArrowLeft' || dir === 'ArrowRight';
		const along = dir === 'ArrowLeft' ? -dx : dir === 'ArrowRight' ? dx : dir === 'ArrowUp' ? -dy : dy;
		if (along <= 6) continue;
		const perp = horizontal ? Math.abs(dy) : Math.abs(dx);
		const overlap = horizontal
			? Math.min(rect.bottom, r.bottom) - Math.max(rect.top, r.top)
			: Math.min(rect.right, r.right) - Math.max(rect.left, r.left);
		const score = along + perp * 2.2 - Math.max(0, overlap) * 0.45;
		if (score < bestScore) {
			bestScore = score;
			best = el;
		}
	}

	if (!best) return false;
	best.focus({ preventScroll: true });
	reveal(best);
	return true;
}

export function activate(): boolean {
	const cur = currentItem();
	if (!cur) return false;
	if (cur instanceof HTMLInputElement) return false;
	cur.click();
	return true;
}
