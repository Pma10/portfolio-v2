<script>
	import { fade } from 'svelte/transition';
	import { projects } from './projects.js';

	let current = $state('top');
	let bar;
	let mark = $state(null);
	let hover = $state(null);

	const box = (link) => ({ x: link.offsetLeft, w: link.offsetWidth });
	function point(e) {
		const link = e.pointerType === 'mouse' && e.target.closest('a');
		hover = link ? box(link) : null;
	}

	/** 지금 보이는 화면을 찾아 그 이름 뒤로 표시를 옮긴다. */
	function update() {
		const anchors = [...document.querySelectorAll('.anchor')];
		current = anchors.findLast((a) => a.getBoundingClientRect().top < innerHeight / 2)?.id ?? 'top';
	}
	function place() {
		const link = bar.querySelector(`[data-to="${current}"]`);
		// 좁은 화면에서는 프로젝트 이름이 숨겨져 있다.
		mark = link?.offsetWidth ? box(link) : null;
	}
	$effect(place);
	$effect(() => {
		update();
		// 글꼴이 늦게 도착해도 표시가 글자 폭에 맞는다.
		const sizes = new ResizeObserver(place);
		for (const link of bar.querySelectorAll('a')) sizes.observe(link);
		return () => sizes.disconnect();
	});
</script>

<svelte:window onscroll={update} onresize={update} />

{#snippet to(id, href, label)}
	<a {href} data-to={id} aria-current={mark && current === id ? 'true' : undefined}>{label}</a>
{/snippet}

<!-- 보이는 효과만 더한다. 링크는 그대로 키보드로 쓸 수 있다. -->
<!-- svelte-ignore a11y_no_static_element_interactions -->
<header bind:this={bar} onpointerover={point} onpointerleave={() => (hover = null)}>
	{#if hover}
		<span
			class="mark hover"
			style:width="{hover.w}px"
			style:translate="{hover.x}px"
			transition:fade={{ duration: 150 }}
		></span>
	{/if}
	{#if mark}<span class="mark" style:width="{mark.w}px" style:translate="{mark.x}px"></span>{/if}
	<div class="home">{@render to('top', '#top', 'Pma')}</div>
	<nav class="projects" aria-label="Skills와 프로젝트">
		{@render to('skills', '#skills', 'Skills')}
		{#each projects as p (p.id)}{@render to(p.id, `#${p.id}`, p.name)}{/each}
	</nav>
	<nav class="contact" aria-label="연락처">
		<a href="https://github.com/Pma10">GitHub</a>
		{@render to('contact', '#contact', 'Contact')}
	</nav>
</header>

<style>
	header {
		position: relative;
		z-index: 2;
		height: var(--head);
		padding: 0 calc(var(--pad) - 4px);
		display: grid;
		grid-template-columns: 1fr auto 1fr;
		align-items: center;
		background: var(--bg);
		font-weight: 600;
		/* 카드가 커지는 전환 중에도 제자리에 남는다. */
		view-transition-name: header;
	}
	nav,
	.home {
		display: flex;
	}
	.contact {
		grid-column: 3;
		justify-content: flex-end;
	}
	a {
		position: relative;
		padding: 0 1em;
		line-height: 2.75rem;
		border-radius: 1.375rem;
		white-space: nowrap;
		text-decoration: none;
		transition:
			color 0.3s,
			scale 0.3s var(--spring);
	}
	a:active {
		scale: 0.94;
	}
	.home a {
		font-size: 1.375rem;
		font-weight: 750;
	}
	[aria-current] {
		color: var(--bg);
	}
	.mark {
		position: absolute;
		left: 0;
		top: calc(50% - 1.375rem);
		height: 2.75rem;
		border-radius: 1.375rem;
		background: var(--text);
		transition:
			translate 0.5s cubic-bezier(0.2, 0.9, 0.2, 1),
			width 0.5s cubic-bezier(0.2, 0.9, 0.2, 1);
	}
	/* 마우스를 따라 메뉴 사이를 미끄러진다. */
	.hover {
		background: #383838;
		transition-duration: 0.3s;
	}
	@media (min-width: 64em) and (min-height: 44em) {
		header {
			position: sticky;
			top: 0;
		}
	}
	@media (max-width: 1023px) {
		.projects {
			display: none;
		}
	}
</style>
