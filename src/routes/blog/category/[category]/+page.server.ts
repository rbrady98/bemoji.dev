import { getPosts } from '#lib/posts.ts';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ params }) => ({
	posts: (await getPosts()).filter((p) => p.categories.includes(params.category))
});
