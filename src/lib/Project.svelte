<script>
	import { reveal, scene, tilt } from './motion.js';

	let { project } = $props();
	let screen = $state(0);
</script>

<div class="anchor" id={project.id} {@attach scene}></div>
<section
	class={['panel', { outlined: project.color === '#000000' }]}
	style:--c={project.color}
	style:--t={project.text}
	onfocusin={reveal}
	{@attach tilt}
>
	<div class="info">
		<h2>{project.name}</h2>
		<p class="about">{project.about}</p>
		<p><strong>사용 기술</strong><br />{project.stack}</p>
		<div class="links">
			{#each project.links as [label, href]}<a {href}>{label}</a>{/each}
		</div>
	</div>

	{#if project.screens}
		<div class="screens visual">
			<div class="tabs" role="group" aria-label="{project.name} 화면 고르기">
				{#each project.screens as [label], i}
					<button type="button" aria-pressed={i === screen} onclick={() => (screen = i)}>{label}</button>
				{/each}
			</div>
			<div class="frame tilt">
				{#each project.screens as [label, src], i}
					<img
						{src}
						alt={i === screen ? `${project.name} ${label} 화면` : ''}
						class={{ on: i === screen }}
						style:--side={Math.sign(i - screen)}
						width="1760"
						height="1100"
						loading="lazy"
					/>
				{/each}
			</div>
		</div>
	{:else}
		<div class="visual">
			<img class="logo tilt" src={project.icon} alt="{project.name} 로고" loading="lazy" />
		</div>
	{/if}
</section>

<style>
	section {
		display: grid;
		grid-template-columns: 5fr 7fr;
		gap: clamp(28px, 4vw, 72px);
		align-items: center;
		background: var(--c);
		color: var(--t);
		overflow: clip;
	}
	/* 화면에 들어오면서 돌아 나와 제자리에 선다. */
	.visual {
		--rest: calc(1 - var(--in, 1));
		transform: translateY(calc(var(--rest) * 160px)) rotate(calc(var(--rest) * 22deg))
			scale(calc(1 - var(--rest) * 0.45));
	}
	.screens {
		transform: translateX(calc(var(--rest) * 30vw)) rotate(calc(var(--rest) * 9deg));
	}
	.outlined {
		border: 1px solid #3a3a3a;
	}
	h2 {
		font-size: clamp(2.25rem, 4.4vw, 4.25rem);
		line-height: 1.2;
		font-weight: 700;
		letter-spacing: -0.03em;
	}
	.info {
		display: grid;
		gap: 24px;
	}
	.about {
		font-size: clamp(1.25rem, 1.6vw, 1.5rem);
		line-height: 1.6;
		max-width: 26em;
	}
	.links {
		display: flex;
		flex-wrap: wrap;
		gap: 12px;
		margin-top: 8px;
	}
	.links a,
	.tabs button {
		min-height: 48px;
		padding: 10px 24px;
		border-radius: 24px;
		font-weight: 650;
		text-decoration: none;
	}
	.links a {
		background: var(--t);
		color: var(--c);
	}
	.links a + a {
		background: none;
		color: var(--t);
		box-shadow: inset 0 0 0 2px var(--t);
	}
	.links a:hover {
		text-decoration: underline;
	}
	.logo {
		width: 100%;
		height: min(60vh, 520px);
	}
	.tabs {
		display: flex;
		flex-wrap: wrap;
		gap: 8px;
		margin-bottom: 16px;
	}
	.tabs button {
		border: 0;
		background: none;
		color: var(--t);
	}
	.tabs button:hover {
		text-decoration: underline;
	}
	.tabs button[aria-pressed='true'] {
		background: var(--t);
		color: var(--c);
	}
	.frame {
		display: grid;
		border-radius: 14px;
		overflow: hidden;
	}
	.frame img {
		grid-area: 1 / 1;
		width: 100%;
		height: auto;
		opacity: 0;
		transform: translateX(calc(var(--side) * 14%));
		transition:
			opacity 0.3s,
			transform 0.55s cubic-bezier(0.2, 0.9, 0.2, 1);
	}
	.frame img.on {
		opacity: 1;
	}
	@media (max-width: 899px) {
		section {
			display: flex;
			flex-direction: column;
			align-items: stretch;
			justify-content: space-between;
			gap: 20px;
		}
		.info {
			gap: 14px;
		}
		.about {
			font-size: 1.125rem;
			text-wrap: pretty;
		}
		.links {
			margin-top: 4px;
		}
		.links a {
			flex: 1;
			text-align: center;
			white-space: nowrap;
		}
		/* 그림이 남는 높이를 채우고, 글과 버튼은 손이 닿는 아래에 둔다. */
		.visual {
			order: -1;
			flex: 1;
			min-height: 150px;
			position: relative;
		}
		.logo {
			position: absolute;
			inset: 0;
			height: 100%;
		}
		.screens {
			flex: none;
			transform: translateY(calc(var(--rest) * 80px)) rotate(calc(var(--rest) * 5deg));
		}
		.tabs {
			margin-bottom: 10px;
		}
		.tabs button {
			padding: 10px 18px;
		}
		/* 줄이면 글자를 못 읽으므로 크게 두고 옆으로 밀어 본다. */
		.frame {
			height: clamp(140px, 100svh - 515px, 375px);
			grid-template-rows: 100%;
			overflow: auto hidden;
		}
		.frame img {
			width: max(600px, 100%);
			max-width: none;
			/* 세로로 넘치면 그림 위에서 화면을 넘기는 손짓이 막힌다. */
			height: 100%;
			object-fit: cover;
			object-position: left top;
			transform: none;
		}
	}
</style>
