<script>
	import Contact from '#lib/Contact.svelte';
	import Gallery from '#lib/Gallery.svelte';
	import Header from '#lib/Header.svelte';
	import Mobile from '#lib/Mobile.svelte';
	import Project from '#lib/Project.svelte';
	import Skills from '#lib/Skills.svelte';
	import { pager } from '#lib/motion.js';
	import { projects } from '#lib/projects.js';

	const title = "Pma's Portfolio";
	const description = 'Backend Developer.';
</script>

<svelte:head>
	<title>{title}</title>
	<meta name="description" content={description} />
	<meta name="theme-color" content="#0d0d0d" />
	<link rel="icon" href="/favicon.svg" />
	<link rel="canonical" href="https://pma.kr/" />
	<meta property="og:type" content="website" />
	<meta property="og:url" content="https://pma.kr/" />
	<meta property="og:title" content={title} />
	<meta property="og:description" content={description} />
</svelte:head>

<div class="desktop">
	<Header />

	<main id="top" {@attach pager}>
		<Gallery />

		<div>
			<Skills />
			{#each projects as project (project.id)}
				<Project {project} />
			{/each}
			<Contact />
		</div>
	</main>
</div>
<Mobile />

<style>
	main {
		overflow-x: clip;
		/* 맨 위로 갈 때 헤더까지 보이게 한다. */
		scroll-margin-top: var(--head);
	}
</style>
