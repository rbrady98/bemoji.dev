import { error } from '@sveltejs/kit';
import { slugify } from '#lib/format.ts';
import { getPosts } from '#lib/posts.ts';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ params }) => {
	const posts = (await getPosts()).filter((p) =>
		p.categories.some((c) => slugify(c) === params.category)
	);
	if (posts.length === 0) error(404, 'Category not found');

	// the URL has the slug, the page shows the name as written in the post
	const name = posts[0].categories.find((c) => slugify(c) === params.category)!;

	return { name, posts };
};
