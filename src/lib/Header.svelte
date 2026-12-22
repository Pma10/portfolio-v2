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
		mark = box(bar.querySelector(`[data-to="${current}"]`));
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

<!-- 넓은 화면에는 이름이, 휴대폰의 아래쪽 독에는 아이콘이 보인다. -->
{#snippet to(id, href, label, icon)}
	<a {href} data-to={id} aria-current={mark && current === id ? 'true' : undefined}>
		{#if icon}<span class="icon">{@render icon()}</span>{/if}<span class={{ label: icon }}>{label}</span>
	</a>
{/snippet}
{#snippet glyph(d)}
	<svg viewBox="0 0 24 24" aria-hidden="true"><path {d} /></svg>
{/snippet}
{#snippet code()}{@render glyph('M8 6l-6 6 6 6M16 6l6 6-6 6')}{/snippet}
{#snippet letter()}{@render glyph('M3 5h18v14H3zM3 6l9 7 9-7')}{/snippet}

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
		{@render to('skills', '#skills', 'Skills', code)}
		{#each projects as p (p.id)}
			{#snippet logo()}<img src={p.icon} alt="" />{/snippet}
			{@render to(p.id, `#${p.id}`, p.name, logo)}
		{/each}
	</nav>
	<nav class="contact" aria-label="연락처">
		<a class="github" href="https://github.com/Pma10">GitHub</a>
		{@render to('contact', '#contact', 'Contact', letter)}
	</nav>
</header>

<style>
	header {
		position: sticky;
		top: 0;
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
	.icon {
		display: none;
	}
	@media (max-width: 1023px) {
		a {
			padding: 0 0.85em;
		}
	}
	@media (max-width: 899px) {
		header {
			position: fixed;
			top: auto;
			bottom: 8px;
			left: 50%;
			translate: -50%;
			display: flex;
			width: min(calc(100% - 16px), 420px);
			height: 56px;
			padding: 6px;
			border-radius: 20px;
			/* Chez 아이콘의 바탕보다 어두워야 아이콘이 묻히지 않는다. */
			background: #171717;
			box-shadow: inset 0 0 0 1px #3a3a3a;
		}
		.home,
		nav {
			display: contents;
		}
		a {
			flex: 1;
			display: grid;
			place-items: center;
			height: 44px;
			padding: 0;
		}
		.home a {
			font-size: 1.125rem;
		}
		.icon {
			display: block;
			transition: scale 0.5s var(--spring);
		}
		[aria-current] .icon {
			scale: 1.12;
		}
		.icon :is(img, svg) {
			display: block;
			width: 30px;
			height: 30px;
			border-radius: 9px;
		}
		.icon svg {
			padding: 2px;
			fill: none;
			stroke: currentColor;
			stroke-width: 2.2;
			stroke-linecap: round;
			stroke-linejoin: round;
		}
		/* 이름은 화면 낭독기에 남긴다. */
		.label {
			position: absolute;
			width: 1px;
			height: 1px;
			overflow: hidden;
			clip-path: inset(50%);
		}
		/* GitHub 링크는 Contact 화면에 있다. */
		.github {
			display: none;
		}
		.mark {
			top: 6px;
			height: 44px;
			border-radius: 14px;
		}
	}
</style>
