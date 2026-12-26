<script lang="ts">
	import type { APIPost } from '#lib/types.ts';
	import { formatDate } from '#lib/format.ts';
	import SquareChevronRight from '@lucide/svelte/icons/square-chevron-right';

	const { post }: { post: APIPost } = $props();
</script>

<article>
	<div class="head">
		<div class="title">
			<span class="chevron"><SquareChevronRight size={20} /></span>
			<h3>
				<a href={`/blog/${post.slug}`}>
					{post.title}
				</a>
			</h3>
		</div>
		<time datetime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
	</div>
	<p class="summary">{post.summary}</p>
</article>

<style>
	article {
		position: relative;
		display: flex;
		flex-direction: column;
		gap: 0.375rem;
		padding-block: 1.25rem;
		border-top: 1px solid var(--border-subtle);
	}

	.head {
		display: flex;
		flex-wrap: wrap;
		align-items: baseline;
		justify-content: space-between;
		column-gap: var(--spacing);
		row-gap: 0.25rem;
	}

	time {
		font-size: 0.875rem;
		opacity: 0.7;
	}

	/* the title link stretches over the whole row, so the row is one link */
	a::before {
		content: '';
		position: absolute;
		inset: 0;
	}

	.title {
		display: flex;
		align-items: center;
		gap: 0.75rem;
	}

	h3 {
		font-size: var(--fs-500);
	}

	.summary {
		font-size: var(--fs-300);
		display: -webkit-box;
		-webkit-box-orient: vertical;
		-webkit-line-clamp: 2;
		line-clamp: 2;
		overflow: hidden;
	}

	.chevron {
		display: flex;
		transition: transform 0.2s ease;
	}

	article:hover .chevron {
		transform: translateX(4px);
	}

	article:hover a,
	article:focus-within a {
		color: var(--accent-hover);
		text-decoration: underline;
		text-underline-offset: 0.2em;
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
