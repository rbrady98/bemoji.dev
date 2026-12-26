<script lang="ts">
	import type { APIPost } from '#lib/types.ts';
	import { formatDate } from '#lib/format.ts';
	import SquareChevronRight from '@lucide/svelte/icons/square-chevron-right';

	// `meta` picks what goes under the summary: the date or the category tags
	const { post, meta = 'date' }: { post: APIPost; meta?: 'date' | 'categories' } = $props();
</script>

<article>
	<div class="title">
		<span class="chevron"><SquareChevronRight /></span>
		<h3>
			<a href={`/blog/${post.slug}`}>
				{post.title}
			</a>
		</h3>
	</div>
	<p>{post.summary}</p>
	{#if meta === 'categories'}
		<ul class="category-list">
			{#each post.categories as category (category)}
				<li>{category}</li>
			{/each}
		</ul>
	{:else}
		<p><time datetime={post.publishedAt}>{formatDate(post.publishedAt)}</time></p>
	{/if}
</article>

<style>
	article {
		position: relative;
		display: flex;
		flex-direction: column;
		gap: var(--spacing);
		margin-top: var(--spacing);
		padding: var(--spacing);
		background-color: var(--bg-surface);
		border-radius: var(--border-radius);

		&:hover,
		&:focus-within {
			background-color: hsl(from var(--bg-surface) h s 25%);
		}
	}

	/* the title link stretches over the whole card, so the card is one link */
	a::before {
		content: '';
		position: absolute;
		inset: 0;
	}

	.title {
		display: flex;
		align-items: center;
		gap: var(--spacing);
	}

	p {
		font-size: var(--fs-300);
	}

	.chevron {
		display: flex;
		transition: transform 0.2s ease;
	}

	article:hover .chevron {
		transform: translateX(4px);
	}

	@media (prefers-reduced-motion: reduce) {
		.chevron {
			transition: none;
		}

		article:hover .chevron {
			transform: none;
		}
	}
</style>
