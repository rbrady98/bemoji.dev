<script lang="ts">
	import type { Component } from 'svelte';
	import Github from '#lib/components/GithubIcon.svelte';
</script>

{#snippet navLink(href: string, itemBody: string | Component<{ class?: string }>, label?: string)}
	<li>
		<a {href} aria-label={label}>
			{#if typeof itemBody === 'string'}
				{itemBody}
			{:else}
				{@const Icon = itemBody}
				<Icon class="nav-icon" />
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
