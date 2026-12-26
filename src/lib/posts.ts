import { error } from '@sveltejs/kit';
import type { APIPost, Post } from '#lib/types.ts';

// Lazy: a post's code is only loaded by the page that shows it.
const modules = import.meta.glob<Post>('/src/lib/posts/*.mdx');

const isVisible = (meta: Post['metadata']) => meta.published || !import.meta.env.PROD;

/** Published posts (all posts in dev), newest first. */
export async function getPosts(): Promise<APIPost[]> {
	const posts = await Promise.all(
		Object.entries(modules).map(async ([path, load]) => {
			const slug = path.split('/').at(-1)!.replace('.mdx', '');
			const { metadata } = await load();
			return { slug, ...metadata };
		})
	);

	// publishedAt is ISO (YYYY-MM-DD), so string order is date order
	return posts
		.filter(isVisible)
		.sort((a, b) => b.publishedAt.localeCompare(a.publishedAt) || a.slug.localeCompare(b.slug));
}

/** One post by slug. Unknown or unpublished slugs are a 404. */
export async function getPost(slug: string): Promise<Post> {
	const load = modules[`/src/lib/posts/${slug}.mdx`];
	if (!load) error(404, 'Post not found');

	const post = await load();
	if (!isVisible(post.metadata)) error(404, 'Post not found');

	return post;
}
