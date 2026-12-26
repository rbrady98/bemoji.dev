<script lang="ts">
	import type { PageProps } from './$types';
	import { formatDate } from '#lib/format.ts';

	let { data }: PageProps = $props();

	const Post = $derived(data.post);
	const metadata = $derived(data.metadata);
</script>

<svelte:head>
	<title>{metadata.title} | bemoji.dev</title>
	<meta name="description" content={metadata.summary} />
</svelte:head>

<div class="wrapper flow">
	<div>
		<h1>{metadata.title}</h1>
		<p><time datetime={metadata.publishedAt}>{formatDate(metadata.publishedAt)}</time></p>
	</div>

	<Post />
</div>
