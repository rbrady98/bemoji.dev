import { getPosts } from '#lib/posts.ts';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async () => ({ posts: (await getPosts()).slice(0, 5) });
