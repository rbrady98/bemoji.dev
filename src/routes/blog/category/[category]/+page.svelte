<script lang="ts">
	import type { PageProps } from './$types';
	import PostItem from '#lib/components/PostItem.svelte';
	let { data }: PageProps = $props();
</script>

<svelte:head>
	<title>{data.name} posts | bemoji.dev</title>
	<meta name="description" content="Posts about {data.name} on bemoji.dev." />
</svelte:head>

<div class="wrapper">
	<h1>{data.name}</h1>
	<section>
		<ul class="unstyled-list">
			{#each data.posts as post (post.slug)}
				<li>
					<PostItem {post} />
				</li>
			{/each}
		</ul>
	</section>
</div>
