<script>
	import { projects, skills } from './projects.js';

	// #panel 같은 주소로 들어오면 그 프로젝트를 펼쳐 보여준다. id는 PC 화면이 쓰고 있다.
	function openLinked(main) {
		const target = main.querySelector(`[data-for="${CSS.escape(location.hash.slice(1))}"]`);
		if (!target || !main.offsetHeight) return;
		if (target.matches('details')) target.open = true;
		target.scrollIntoView();
	}
</script>

{#snippet buttons(links)}
	<div class="buttons">
		{#each links as [label, href]}<a {href}>{label}</a>{/each}
	</div>
{/snippet}

<main class="mobile" {@attach openLinked}>
	<h1>Pma</h1>
	<p class="lead">백엔드 개발자입니다.<br />게임 서버와 웹 서비스를 만들고<br />직접 운영합니다.</p>
	<p class="soft">현재 고등학교에 재학 중인 학생입니다.</p>

	<h2 data-for="skills">Skills</h2>
	<dl>
		{#each skills as [label, names]}
			<dt>{label}</dt>
			<dd>{names.join(', ')}</dd>
		{/each}
	</dl>

	<h2>Projects</h2>
	{#each projects as p, i (p.id)}
		<details data-for={p.id} open={i === 0}>
			<summary>
				<img src={p.icon} alt="" width="56" height="56" style:background={p.color} />
				<span><strong>{p.name}</strong><span class="soft">{p.short}</span></span>
			</summary>
			<div class="more">
				<p>{p.detail}</p>
				<p class="soft">{p.stack}</p>
				{@render buttons(p.links)}
			</div>
		</details>
	{/each}

	<h2 data-for="contact">Contact</h2>
	<a class="mail" href="mailto:me@pma.kr">me@pma.kr</a>
	{@render buttons([
		['Discord', 'https://discord.com/users/959696962523914260'],
		['GitHub', 'https://github.com/Pma10']
	])}
</main>

<style>
	main {
		max-width: 608px;
		margin: 0 auto;
		padding: 48px 24px 56px;
		line-height: 1.7;
		interpolate-size: allow-keywords;
	}
	h1,
	h2 {
		line-height: 1.3;
		letter-spacing: -0.03em;
	}
	h1 {
		font-size: 2.75rem;
		font-weight: 800;
	}
	h2 {
		margin: 64px 0 8px;
		font-size: 1.75rem;
		font-weight: 750;
		scroll-margin-top: 24px;
	}
	.lead {
		margin: 12px 0 16px;
		font-size: 1.375rem;
		line-height: 1.55;
		font-weight: 600;
	}
	.soft,
	dt {
		color: var(--soft);
	}
	dt {
		margin-top: 20px;
	}
	dd {
		margin: 0;
		font-size: 1.25rem;
		line-height: 1.6;
		font-weight: 650;
	}
	details {
		border-bottom: 1px solid #2b2b2b;
		scroll-margin-top: 12px;
	}
	summary {
		display: flex;
		align-items: center;
		gap: 16px;
		padding: 20px 0;
		cursor: pointer;
		list-style: none;
	}
	summary::-webkit-details-marker {
		display: none;
	}
	summary > span {
		flex: 1;
		line-height: 1.55;
		text-wrap: balance;
	}
	summary strong {
		display: block;
		font-size: 1.3125rem;
		font-weight: 700;
	}
	summary img {
		border-radius: 14px;
		object-fit: cover;
		box-shadow: 0 0 0 1px #2b2b2b;
	}
	/* 펼치면 더하기가 빼기로 바뀐다. */
	summary::after {
		content: '';
		width: 18px;
		height: 18px;
		background:
			linear-gradient(var(--soft) 0 0) center / 100% 2px no-repeat,
			linear-gradient(var(--soft) 0 0) center / 2px 100% no-repeat;
		transition: background-size 0.25s;
	}
	details[open] summary::after {
		background-size:
			100% 2px,
			2px 0;
	}
	/* 지원하지 않는 브라우저에서는 움직임 없이 바로 펼쳐진다. */
	details::details-content {
		height: 0;
		overflow: clip;
		transition:
			height 0.3s ease,
			content-visibility 0.3s allow-discrete;
	}
	details[open]::details-content {
		height: auto;
	}
	.more {
		padding-bottom: 28px;
	}
	.more p + p {
		margin-top: 12px;
	}
	.mail {
		display: inline-block;
		margin-top: 8px;
		font-size: clamp(1.875rem, 9vw, 2.5rem);
		font-weight: 750;
		letter-spacing: -0.03em;
		text-decoration: none;
	}
	.buttons {
		display: flex;
		gap: 8px;
		margin-top: 20px;
	}
	.buttons a {
		flex: 1;
		padding: 12px 8px;
		border-radius: 14px;
		background: var(--text);
		color: var(--bg);
		font-weight: 700;
		text-align: center;
		text-decoration: none;
	}
	.buttons a + a {
		background: none;
		color: var(--text);
		box-shadow: inset 0 0 0 1.5px #5a5a5a;
	}
</style>
