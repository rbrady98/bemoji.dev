<script lang="ts">
	import type { APIPost } from '#lib/types.ts';
	import { formatDate } from '#lib/format.ts';
	import SquareChevronRight from '@lucide/svelte/icons/square-chevron-right';

	const { post }: { post: APIPost } = $props();
</script>

<article>
	<div>
		<SquareChevronRight class="chevron" />
		<h3>
			<a href={`/blog/${post.slug}`}>
				{post.title}
			</a>
		</h3>
	</div>
	<p>{post.summary}</p>
	<p><time datetime={post.publishedAt}>{formatDate(post.publishedAt)}</time></p>
</article>

<style>
	article {
		display: flex;
		gap: var(--spacing);
		flex-direction: column;
	}
	div {
		display: flex;
		align-items: center;
		gap: var(--spacing);
	}

	p {
		font-size: var(--fs-300);
	}

	:global(.chevron) {
		transition: transform 0.2s ease;
	}

	article:hover :global(.chevron) {
		transform: translateX(4px);
	}
</style>
