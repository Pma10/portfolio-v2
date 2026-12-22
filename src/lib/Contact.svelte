<script>
	import { scene } from './motion.js';
</script>

<div class="anchor" id="contact" {@attach scene}></div>
<section class="panel">
	<div class="top">
		<h2>Contact</h2>
		<div class="ways">
			<a href="https://github.com/Pma10">GitHub</a>
			<a class="discord" href="https://discord.com/users/959696962523914260">Discord pma10</a>
		</div>
	</div>
	<div class="fit">
		<a class="mail" href="mailto:me@pma.kr" aria-label="me@pma.kr"
			>{#each 'me@pma.kr' as letter, i}<span style:--i={i}>{letter}</span>{/each}</a
		>
	</div>
</section>

<style>
	section {
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		gap: 48px;
		background: var(--text);
		color: var(--bg);
	}
	.top {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		align-items: flex-start;
		gap: 28px;
	}
	h2 {
		font-size: clamp(1.75rem, 4.2vw, 4.25rem);
		line-height: 1.25;
		font-weight: 700;
		letter-spacing: -0.03em;
	}
	.ways {
		display: flex;
		flex-wrap: wrap;
		gap: 12px;
	}
	.ways a {
		min-height: 48px;
		padding: 10px 24px;
		border-radius: 24px;
		box-shadow: inset 0 0 0 2px currentColor;
		font-weight: 650;
		text-decoration: none;
	}
	.ways .discord {
		background: var(--bg);
		color: var(--text);
	}
	.ways a:hover {
		text-decoration: underline;
	}
	/* 주소 한 줄이 판의 너비를 꽉 채운다. */
	.fit {
		container-type: inline-size;
	}
	.mail {
		display: inline-block;
		margin-left: -0.05em;
		font-size: 19.1cqi;
		line-height: 1.15;
		font-weight: 700;
		letter-spacing: -0.045em;
		white-space: nowrap;
		text-decoration: none;
	}
	.mail span {
		display: inline-block;
	}
	.mail:is(:hover, :focus-visible) span {
		animation: hop 0.7s var(--spring) calc(var(--i) * 0.035s);
	}
	@keyframes hop {
		25% {
			transform: translateY(-0.1em);
		}
	}
	@media (max-width: 599px) {
		section {
			min-height: 68svh;
			gap: 24px;
		}
		/* 버튼을 엄지가 닿는 아래쪽에 크게 둔다. */
		.top {
			display: contents;
		}
		h2 {
			font-size: 2.25rem;
		}
		.ways {
			order: 1;
			flex-direction: column;
		}
		.ways a {
			padding: 14px 24px;
			border-radius: 29px;
			text-align: center;
		}
	}
	section :focus-visible {
		outline-color: #000;
		box-shadow: 0 0 0 3px #fff;
	}
</style>
