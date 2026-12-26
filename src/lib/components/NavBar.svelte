<script lang="ts">
	import type { Component } from 'svelte';
	import Github from '#lib/components/GithubIcon.svelte';
</script>

{#snippet navLink(href: string, itemBody: string | Component<{ size?: number }>, label?: string)}
	<li>
		<a {href} aria-label={label}>
			{#if typeof itemBody === 'string'}
				{itemBody}
			{:else}
				{@const Icon = itemBody}
				<Icon size={20} />
			{/if}
		</a>
	</li>
{/snippet}

<header class="wrapper">
	<nav>
		<ul>
			{@render navLink('/', '🅱️', 'Home')}
			{@render navLink('/blog', 'Blog')}
			{@render navLink('https://github.com/rbrady98', Github, 'GitHub')}
		</ul>
	</nav>
</header>

<style>
	nav {
		font-family: var(--ff-accent);
		margin-top: 1rem;
		margin-bottom: 2rem;
	}

	ul {
		list-style: none;
		padding-inline-start: 0;
		display: flex;
		align-items: center;
		gap: var(--spacing);
	}

	a {
		font-size: var(--fs-300);
		text-decoration: none;
	}
</style>
