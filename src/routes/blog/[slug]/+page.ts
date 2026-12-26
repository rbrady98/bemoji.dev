import { getPost } from '#lib/posts.ts';
import type { PageLoad } from './$types';

export const load: PageLoad = async ({ params }) => {
	const post = await getPost(params.slug);

	return {
		metadata: post.metadata,
		post: post.default
	};
};
