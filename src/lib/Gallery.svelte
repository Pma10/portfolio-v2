<script>
	import { morph, tilt } from './motion.js';
	import { projects } from './projects.js';

	const [server, panel, school, bot] = projects;

	/** 문장 속 낱말과 카드가 함께 강조된다. */
	let picked = $state(null);
	const pick = (id) => ({
		onpointerenter: (e) => e.pointerType === 'mouse' && (picked = id),
		onpointerleave: () => (picked = null),
		onfocus: () => (picked = id),
		onblur: () => (picked = null),
		onclick: (e) => morph(e, id)
	});
</script>

{#snippet word({ id, kind, icon }, i)}<a
		href="#{id}"
		class={{ dim: picked && picked !== id, on: picked === id }}
		style:--i={i}
		{...pick(id)}><img src={icon} alt="" />{kind}</a
	>{/snippet}

<section>
	<!-- 휴대폰에는 위쪽 헤더가 없어 여기서 이름을 보여준다. -->
	<p class="name">Pma</p>
	<h1>
		{@render word(server, 0)}와 {@render word(panel, 1)},<br />
		{@render word(school, 2)}과 {@render word(bot, 3)}을 만들고<br class="wide" />
		직접 운영하는 백엔드 개발자입니다.
	</h1>

	<div class="cards">
		{#each projects as p, i (p.id)}
			<a
				class={['card', { open: picked === p.id }]}
				href="#{p.id}"
				data-card={p.id}
				style:--i={i}
				style:--c={p.color}
				style:--t={p.text}
				{...pick(p.id)}
				{@attach tilt}
			>
				<span class="pic">
					{#if p.screens}
						<img class="shot tilt" src={p.screens[0][1]} alt="" />
					{:else}
						<img class="logo tilt" src={p.icon} alt="" />
					{/if}
				</span>
				<span class="caption"><strong>{p.name}</strong><span>{p.short}</span></span>
			</a>
		{/each}
	</div>
</section>

<style>
	section {
		min-height: calc(100svh - var(--head));
		display: flex;
		flex-direction: column;
		overflow: clip;
		gap: clamp(20px, 4vh, 48px);
		padding: 12px var(--pad) var(--pad);
	}
	.name {
		display: none;
	}
	h1 {
		/* 튀어 오르는 카드가 글자를 가리지 않게 한다. */
		position: relative;
		z-index: 1;
		font-size: clamp(1.875rem, min(4.6vw, 8vh), 4.5rem);
		font-weight: 650;
		line-height: 1.32;
		letter-spacing: -0.03em;
	}
	h1 a {
		text-decoration: none;
		white-space: nowrap;
		transition: opacity 0.25s;
	}
	h1 a.dim {
		opacity: 0.65;
	}
	h1 img {
		display: inline-block;
		width: 0.95em;
		height: 0.95em;
		margin-right: 0.18em;
		border-radius: 0.22em;
		vertical-align: -0.14em;
		animation: pop 0.7s var(--spring) calc(0.25s + var(--i) * 0.09s) backwards;
		transition: rotate 0.6s var(--spring), scale 0.6s var(--spring);
	}
	h1 a.on img {
		rotate: -12deg;
		scale: 1.18;
	}
	@keyframes pop {
		from {
			transform: scale(0) rotate(-120deg);
		}
	}
	@keyframes rise {
		from {
			transform: translateY(50vh) rotate(calc((var(--i) - 1.5) * 9deg));
		}
	}
	.cards {
		flex: 1;
		min-height: 300px;
		display: flex;
		gap: 12px;
	}
	.card {
		flex: 1 1 0;
		min-width: 0;
		display: flex;
		flex-direction: column;
		overflow: hidden;
		border-radius: 20px;
		background: var(--c);
		color: var(--t);
		text-decoration: none;
		transition: flex-grow 0.6s cubic-bezier(0.2, 0.8, 0.2, 1);
		animation: rise 1s var(--spring) calc(0.1s + var(--i) * 0.09s) backwards;
	}
	/* 검은 카드도 바탕과 구분되게 한다. */
	.card:first-child {
		border: 1px solid #3a3a3a;
	}
	.card.open {
		flex-grow: 2.3;
	}
	.pic {
		flex: 1;
		min-height: 0;
		position: relative;
		overflow: hidden;
	}
	.pic img {
		position: absolute;
		scale: 1;
	}
	.card.open .logo {
		scale: 1.16;
	}
	.card.open .shot {
		scale: 1.05;
		transform-origin: left top;
	}
	.pic .logo {
		inset: 0;
		width: 100%;
		height: 100%;
	}
	.pic .shot {
		left: 24px;
		top: 24px;
		width: max(calc(100% - 24px), 560px);
		min-height: calc(100% - 24px);
		object-fit: cover;
		object-position: left top;
		border-radius: 12px 0 0 0;
	}
	.caption {
		position: relative;
		padding: 18px 24px 22px;
		min-height: 8.1rem;
		line-height: 1.6;
		background: var(--c);
	}
	.caption strong {
		display: block;
		font-size: 1.625rem;
		line-height: 1.35;
		font-weight: 700;
	}
	@media (max-width: 1023px) {
		.cards {
			display: grid;
			grid-template-columns: 1fr 1fr;
			grid-auto-rows: minmax(270px, 1fr);
		}
	}
	@media (max-width: 899px) {
		section {
			padding: 20px 16px var(--bottom);
		}
		.name {
			display: block;
			margin-bottom: -10px;
			font-size: 2.75rem;
			line-height: 1.1;
			font-weight: 800;
			letter-spacing: -0.04em;
		}
	}
	@media (max-width: 599px) {
		section {
			gap: 18px;
		}
		.wide {
			display: none;
		}
		h1 {
			font-size: clamp(1.625rem, 8vw, 2.25rem);
		}
		/* 설명은 위 문장에 있으므로 네 장이 한눈에 들어오게 이름만 남긴다. */
		.caption span {
			display: none;
		}
		.cards {
			grid-auto-rows: minmax(150px, 1fr);
			gap: 8px;
		}
		.caption {
			padding: 8px 14px 14px;
			min-height: 0;
		}
		.caption strong {
			font-size: clamp(1.125rem, 5.2vw, 1.375rem);
		}
		.pic .shot {
			left: 14px;
			top: 14px;
			width: 400px;
		}
	}
</style>
