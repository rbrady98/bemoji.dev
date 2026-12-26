<script lang="ts">
	import type { PageProps } from './$types';
	import { resolve } from '$app/paths';
	import { slugify } from '#lib/format.ts';
	import PostItem from '#lib/components/PostItem.svelte';

	let { data }: PageProps = $props();

	// one entry per slug, so "Go" and "go" are the same category
	const categories = $derived([
		...new Map(
			data.posts.flatMap((p) => p.categories).map((name) => [slugify(name), name])
		).entries()
	]);
</script>

<svelte:head>
	<title>Posts | bemoji.dev</title>
	<meta name="description" content="All posts on bemoji.dev, grouped by category." />
</svelte:head>

{#if data.posts.length === 0}
	<h1>Tumbleweeds...</h1>
{:else}
	<div class="wrapper columns">
		<section>
			<h1>Posts</h1>
			<ul class="unstyled-list">
				{#each data.posts as post (post.slug)}
					<li>
						<PostItem {post} />
					</li>
				{/each}
			</ul>
		</section>

		<section>
			<h2 style="margin-bottom: var(--spacing)">Categories</h2>
			<ul class="category-list flex-wrap">
				{#each categories as [slug, name] (slug)}
					<li>
						<a
							href={resolve('/blog/category/[category]', { category: slug })}
							style="text-decoration: none;"
						>
							{name}
						</a>
					</li>
				{/each}
			</ul>
		</section>
	</div>
{/if}

<style>
	.columns {
		display: flex;
		flex-wrap: wrap;
		gap: calc(var(--spacing) * 2);

		& > :first-child {
			flex-grow: 3;
			flex-basis: 400px;
		}

		& > :last-child {
			flex-grow: 1;
			flex-basis: 200px;
		}
	}

	.flex-wrap {
		flex-wrap: wrap;
	}
</style>
