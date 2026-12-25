<script lang="ts">
	import { page } from '$app/state';
	import PostItem from '#lib/components/PostItem.svelte';
	const { data } = $props();
</script>

<svelte:head>
	<title>{page.params.category} posts | bemoji.dev</title>
	<meta name="description" content="Posts about {page.params.category} on bemoji.dev." />
</svelte:head>

<div class="wrapper">
	<h1>{page.params.category}</h1>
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
