<script lang="ts">
	import type { PageProps } from './$types';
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
		<p>
			I'm a software engineer from Ireland.<br />Interested in Go, Svelte, Neovim and keyboard-based
			development.<br />Writing about learning, projects and mistakes.
		</p>
	</section>

	<h2 class="section-title">Latest blog posts</h2>

	{#if data.posts.length === 0}
		<p>Well... There aren't any.</p>
	{:else}
		<section style="margin-bottom: var(--spacing);">
			{#each data.posts as post (post.slug)}
				<article class="flow">
					<h3>
						<a href={`/blog/${post.slug}`}>
							{post.title}
						</a>
					</h3>
					<p>{post.summary}</p>
					<ul class="category-list">
						{#each post.categories as category (category)}
							<li>{category}</li>
						{/each}
					</ul>
				</article>
			{/each}
		</section>
	{/if}
</div>

<style>
	.section-title {
		font-family: var(--ff-base);
		font-size: var(--fs-300);
		line-height: 1.5;
		color: inherit;
	}
</style>
