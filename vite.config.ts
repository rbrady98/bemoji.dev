import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import { mdsvex } from 'mdsvex';
import { createHighlighter } from 'shiki';
import { defineConfig } from 'vite';

// mdsvex 1.x needs a synchronous highlighter, so load shiki once up front.
const highlighter = await createHighlighter({
	themes: ['catppuccin-mocha'],
	langs: ['javascript', 'typescript', 'go', 'bash', 'svelte']
});

export default defineConfig({
	plugins: [
		mdsvex({
			extensions: ['.mdx'],
			highlight: (code, { lang }) => {
				// null renders the block as plain code
				if (!lang || !highlighter.getLoadedLanguages().includes(lang)) return null;
				return highlighter.codeToHtml(code, { lang, theme: 'catppuccin-mocha' });
			},
			smart_punctuation: true
		}),
		sveltekit({
			extensions: ['.svelte', '.mdx'],
			onwarn: (warning, handler) => {
				// shiki puts tabindex="0" on <pre> so keyboard users can scroll code blocks, keep it
				if (
					warning.code === 'a11y_no_noninteractive_tabindex' &&
					warning.filename?.endsWith('.mdx')
				) {
					return;
				}
				handler(warning);
			},
			adapter: adapter()
		})
	]
});
