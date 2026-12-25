import type { APIPost } from '../../../api/posts/+server.js';
import type { PageServerLoad } from './$types';

// load all of posts of the given category
export const load: PageServerLoad = async ({ fetch, params }) => {
	const res = await fetch('/api/posts');
	const allPosts: APIPost[] = await res.json();

	const posts = allPosts.filter((p) => p.categories.includes(params.category));

	return { posts };
};
