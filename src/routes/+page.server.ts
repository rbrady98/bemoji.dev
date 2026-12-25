import type { APIPost } from './api/posts/+server.js';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ fetch }) => {
	const res = await fetch('api/posts');
	const posts: APIPost[] = await res.json();

	return { posts: posts.slice(0, 5) };
};
