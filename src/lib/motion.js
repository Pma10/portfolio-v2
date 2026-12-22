import { goto } from '$app/navigation';

const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp = (n) => Math.min(1, Math.max(0, n));

const scenes = new Set();
let frame = 0;
function update() {
	frame = 0;
	for (const run of scenes) run();
}
const schedule = () => (frame ||= requestAnimationFrame(update));

/**
 * 스크롤 위치를 CSS 변수로 넘긴다. JavaScript가 없으면 CSS의 기본값(완성된 모습)이 쓰인다.
 * --in: 화면에 들어온 정도, --out: 다음 화면에 덮인 정도 (0~1)
 */
export function scene(anchor) {
	const target = anchor.nextElementSibling;
	const size = new ResizeObserver(() => {
		target.style.setProperty('--h', `${target.offsetHeight}px`);
		const root = document.documentElement;
		const room = innerHeight - parseFloat(getComputedStyle(anchor).scrollMarginTop);
		const bottom = parseFloat(getComputedStyle(root).getPropertyValue('--bottom'));
		const fits = [...document.querySelectorAll('.panel')].every((p) => p.offsetHeight <= room - bottom + 1);
		root.classList.toggle('fits', fits && document.querySelector('main > section').offsetHeight <= innerHeight + 1);
	});
	size.observe(target);
	// 첫 화면만 달라져도(글꼴이 늦게 도착한 때 등) 다시 판단한다.
	size.observe(document.body);
	if (calm()) return () => size.disconnect();
	const next = target.nextElementSibling;
	const run = () => {
		// 고정되거나 변형된 화면 대신, 제자리에 있는 기준점의 위치를 잰다.
		const top = anchor.getBoundingClientRect().top;
		// 페이지 끝에 있어 더 올라올 수 없는 화면도 끝까지 스크롤하면 1이 된다.
		const left = document.documentElement.scrollHeight - innerHeight - scrollY;
		const distance = Math.min(innerHeight * 0.75, innerHeight - top + left);
		target.style.setProperty('--in', clamp((innerHeight - top) / distance).toFixed(3));
		const stop = parseFloat(getComputedStyle(anchor).scrollMarginTop);
		const covered = next ? clamp(1 - (next.getBoundingClientRect().top - stop) / target.offsetHeight) : 0;
		target.style.setProperty('--out', covered.toFixed(3));
	};
	scenes.add(run);
	run();
	if (scenes.size === 1) {
		addEventListener('scroll', schedule, { passive: true });
		addEventListener('resize', schedule);
	}
	return () => {
		size.disconnect();
		scenes.delete(run);
		if (scenes.size) return;
		removeEventListener('scroll', schedule);
		removeEventListener('resize', schedule);
	};
}

/** 다음 화면에 덮인 링크로 키보드 초점이 가면 그 화면을 다시 꺼내 보여준다. */
export function reveal({ currentTarget: panel, target }) {
	const next = panel.nextElementSibling;
	const covered = next?.getBoundingClientRect().top < panel.getBoundingClientRect().bottom - 40;
	if (covered && target.matches(':focus-visible')) panel.previousElementSibling.scrollIntoView();
}

/**
 * 휠을 한 번 굴리면 다음 화면으로 넘어간다. 멈추는 자리와 켜지는 화면 크기는 app.css의 scroll-snap을 따른다.
 * scroll-snap만 쓰면 휠 한 칸은 거리가 짧아 제자리로 되돌아온다.
 */
export function pager(main) {
	let last = 0;
	let size = 0;
	let busy = 0;
	const wheel = (e) => {
		if (e.ctrlKey || Math.abs(e.deltaX) > Math.abs(e.deltaY) || !e.deltaY) return;
		if (getComputedStyle(document.documentElement).scrollSnapType !== 'y mandatory') return;
		e.preventDefault();

		// 화면이 버벅여도 실제로 굴린 간격을 재도록 이벤트가 생긴 시각을 쓴다.
		const now = e.timeStamp;
		const delta = Math.abs(e.deltaY) * (e.deltaMode ? 40 : 1);
		// 터치패드는 손을 뗀 뒤에도 점점 작아지는 신호를 보낸다. 그것은 새 동작으로 치지 않는다.
		const fresh = now - last > 150 || (delta >= 100 && delta >= size);
		last = now;
		size = delta;
		if (now < busy || !fresh) return;

		const stops = [0];
		for (const a of main.querySelectorAll('.anchor'))
			stops.push(a.getBoundingClientRect().top + scrollY - parseFloat(getComputedStyle(a).scrollMarginTop));
		const to = e.deltaY > 0 ? stops.find((y) => y > scrollY + 2) : stops.findLast((y) => y < scrollY - 2);
		if (to === undefined) return;
		busy = now + 700;
		scrollTo({ top: to });
	};
	addEventListener('wheel', wheel, { passive: false });
	return () => removeEventListener('wheel', wheel);
}

/** 마우스 위치에 따라 안쪽의 .tilt 요소가 기울어진다. */
export function tilt(node) {
	if (calm()) return;
	const move = (e) => {
		if (e.pointerType !== 'mouse') return;
		const r = node.getBoundingClientRect();
		node.style.setProperty('--ry', `${((e.clientX - r.left) / r.width - 0.5) * 34}deg`);
		node.style.setProperty('--rx', `${((e.clientY - r.top) / r.height - 0.5) * -26}deg`);
	};
	const leave = () => {
		node.style.removeProperty('--rx');
		node.style.removeProperty('--ry');
	};
	node.addEventListener('pointermove', move);
	node.addEventListener('pointerleave', leave);
	return () => {
		node.removeEventListener('pointermove', move);
		node.removeEventListener('pointerleave', leave);
	};
}

/** 카드가 커지면서 프로젝트 화면이 된다. 지원하지 않는 브라우저는 일반 링크처럼 이동한다. */
export function morph(event, id) {
	const modified = event.metaKey || event.ctrlKey || event.shiftKey || event.altKey;
	if (modified || !document.startViewTransition || calm()) return;
	event.preventDefault();

	const card = document.querySelector(`[data-card="${id}"]`);
	const section = document.getElementById(id).nextElementSibling;
	const root = document.documentElement;
	card.style.viewTransitionName = 'project';
	const transition = document.startViewTransition(async () => {
		card.style.viewTransitionName = '';
		section.style.viewTransitionName = 'project';
		root.style.scrollBehavior = 'auto';
		await goto(`#${id}`);
		update();
	});
	transition.finished.finally(() => {
		section.style.viewTransitionName = '';
		root.style.scrollBehavior = '';
	});
}
