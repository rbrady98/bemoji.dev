import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';
import { escapeSvelte, mdsvex } from 'mdsvex';
import { getSingletonHighlighter } from 'shiki';
import { defineConfig } from 'vite';

export default defineConfig({
	plugins: [
		sveltekit({
			extensions: ['.svelte', '.mdx'],
			preprocess: [
				vitePreprocess(),
				mdsvex({
					extensions: ['.mdx'],
					highlight: {
						highlighter: async (code, lang) => {
							const highlighter = await getSingletonHighlighter({
								themes: ['catppuccin-mocha', 'catppuccin-latte'],
								langs: ['javascript', 'typescript', 'go', 'bash', 'svelte']
							});
							await highlighter.loadLanguage('javascript', 'typescript', 'go', 'bash', 'svelte');
							const html = escapeSvelte(
								highlighter.codeToHtml(code, {
									lang: lang ?? 'text',
									theme: 'catppuccin-mocha'
								})
							);
							return `{@html \`${html}\` }`;
						}
					}
				})
			],
			adapter: adapter()
		})
	]
});
