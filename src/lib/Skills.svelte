<script>
	import { reveal, scene } from './motion.js';
	import { projects } from './projects.js';

	const groups = [
		['언어', ['Kotlin', 'Java', 'Go', 'Python', 'TypeScript', 'JavaScript']],
		['백엔드', ['FastAPI', 'Spring', 'Node.js', 'Flask', 'Paper API', 'Discord.py']],
		['프론트엔드', ['Svelte', 'React', 'Next.js']],
		['데이터베이스와 운영', ['MongoDB', 'PostgreSQL', 'Linux', 'Docker']]
	];
	const uses = (project, skill) => project.stack.split(', ').includes(skill);

	// 마우스를 올리면 잠깐, 누르면 계속 강조한다.
	let hovered = $state.raw(null);
	let pressed = $state.raw(null);
	const active = $derived(hovered ?? pressed);
</script>

<div class="anchor" id="skills" {@attach scene}></div>
<section class="panel" onfocusin={reveal}>
	<div class="intro">
		<h2>만드는 것만큼<br />운영하는 것을 좋아합니다</h2>
		<p>저는 현재 고등학교에 재학 중인 학생입니다. 주로 백엔드 쪽 개발을 위주로 합니다.</p>
		<p class="hint" id="hint">프로젝트를 고르면 쓴 기술만 남습니다.</p>
		<div class="projects" role="group" aria-labelledby="hint">
			{#each projects as p (p.id)}
				<button
					type="button"
					aria-pressed={pressed === p}
					onclick={() => (pressed = pressed === p ? null : p)}
					onpointerenter={(e) => e.pointerType === 'mouse' && (hovered = p)}
					onpointerleave={() => (hovered = null)}><img src={p.icon} alt="" />{p.name}</button
				>
			{/each}
		</div>
	</div>

	<dl>
		{#each groups as [label, skills], i}
			<div style:--from={i % 2 ? 1 : -1}>
				<dt>{label}</dt>
				{#each skills as skill}
					<dd class={{ dim: active && !uses(active, skill) }}>
						{skill}{#each projects.filter((p) => uses(p, skill)) as p}<img
								src={p.icon}
								alt="{p.name}에 사용"
							/>{/each}
					</dd>
				{/each}
			</div>
		{/each}
	</dl>
</section>

<style>
	section {
		display: grid;
		grid-template-columns: 5fr 7fr;
		align-items: center;
		gap: clamp(28px, 4vw, 72px);
		background: var(--text);
		color: var(--bg);
		overflow: clip;
	}
	.intro {
		display: grid;
		gap: 24px;
	}
	h2 {
		font-size: clamp(1.75rem, 3vw, 3rem);
		line-height: 1.3;
		font-weight: 700;
		letter-spacing: -0.03em;
	}
	.projects {
		display: flex;
		flex-wrap: wrap;
		gap: 8px;
	}
	.hint {
		margin: 8px 0 -12px;
		color: #474747;
	}
	button {
		display: flex;
		align-items: center;
		gap: 10px;
		min-height: 48px;
		padding: 6px 18px 6px 8px;
		border: 0;
		border-radius: 24px;
		background: #dedede;
		color: var(--bg);
		font-weight: 600;
		transition:
			background 0.2s,
			color 0.2s;
	}
	button:hover,
	button[aria-pressed='true'] {
		background: var(--bg);
		color: var(--text);
	}
	button img {
		width: 34px;
		height: 34px;
		border-radius: 50%;
	}
	button:focus-visible {
		outline-color: #000;
		box-shadow: 0 0 0 3px #fff;
	}
	dl {
		display: grid;
		gap: clamp(14px, 2.4vh, 32px);
	}
	/* 줄마다 번갈아 양쪽에서 미끄러져 들어온다. */
	dl > div {
		display: flex;
		flex-wrap: wrap;
		gap: 0 0.9em;
		font-size: clamp(1.625rem, min(2.9vw, 4.4vh), 3rem);
		transform: translateX(calc((1 - var(--in, 1)) * var(--from) * 22vw));
	}
	dt {
		flex-basis: 100%;
		font-size: 1.125rem;
		color: #474747;
	}
	dd {
		margin: 0;
		line-height: 1.4;
		font-weight: 700;
		letter-spacing: -0.03em;
		white-space: nowrap;
		transition: opacity 0.25s;
	}
	dd.dim {
		opacity: 0.3;
	}
	dd img {
		display: inline-block;
		width: 0.72em;
		height: 0.72em;
		margin-left: 0.22em;
		border-radius: 0.16em;
		vertical-align: -0.03em;
	}
	@media (max-width: 899px) {
		section {
			display: flex;
			flex-direction: column;
			align-items: stretch;
			justify-content: space-between;
			gap: 12px;
		}
		.intro {
			grid-template-columns: minmax(0, 1fr);
			gap: 10px;
		}
		.intro p {
			line-height: 1.5;
			letter-spacing: -0.02em;
			text-wrap: pretty;
		}
		.hint {
			margin: 0;
		}
		/* 버튼 줄이 판의 가장자리까지 이어져 옆으로 밀린다. */
		.projects {
			flex-wrap: nowrap;
			overflow-x: auto;
			scrollbar-width: none;
			margin: 0 -20px;
			padding: 0 20px;
		}
		button {
			flex: none;
		}
		dl {
			gap: 4px;
		}
		dl > div {
			gap: 0 0.8em;
			font-size: clamp(1.1875rem, 5.3vw, 1.75rem);
		}
		dt {
			line-height: 1.25;
		}
		dd {
			line-height: 1.35;
		}
	}
	@media (min-width: 600px) and (max-width: 899px) {
		section {
			justify-content: center;
			gap: 40px;
		}
		dl {
			gap: 24px;
		}
		dl > div {
			font-size: clamp(1.75rem, 4.6vw, 2.5rem);
		}
	}
</style>
