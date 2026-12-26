<script lang="ts">
	import type { PageProps } from './$types';
	import PostItem from '#lib/components/PostItem.svelte';
	let { data }: PageProps = $props();
</script>

<svelte:head>
	<title>bemoji.dev</title>
	<meta
		name="description"
		content="Rían Brady, a software engineer from Ireland, writing about Go, Svelte, Neovim and keyboard-based development."
	/>
</svelte:head>

<div class="wrapper flow">
	<section>
		<h1>Hi, I'm Rían</h1>
		<p>I'm a software engineer living in Amsterdam.</p>
		<p>I've been writing Go for 7 years and love to help people write better Go.</p>
		<p>Beyond Go, I love learning about DevEx, Platform Engineering and Kubernetes</p>
	</section>

	<h2 class="section-title">Latest blog posts</h2>

	{#if data.posts.length === 0}
		<p>Well... There aren't any.</p>
	{:else}
		<ul class="unstyled-list latest">
			{#each data.posts as post (post.slug)}
				<li>
					<PostItem {post} />
				</li>
			{/each}
		</ul>
	{/if}
</div>

<style>
	.latest {
		margin-bottom: var(--spacing);
	}

	.section-title {
		font-size: var(--fs-500);
		color: var(--text-headers);
	}
</style>
