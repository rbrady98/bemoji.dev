<script lang="ts">
	import { page } from '$app/state';

	const message = $derived(
		page.status === 404 ? "Oh no, that page doesn't exist" : page.error?.message
	);
</script>

<svelte:head>
	<title>{page.status} | bemoji.dev</title>
</svelte:head>

<div class="error">
	<p class="status" aria-hidden="true">{page.status}</p>
	<h1>{message}</h1>
</div>

<style>
	.error {
		display: grid;
		place-items: center;
		text-align: center;
	}

	.status {
		font-family: var(--ff-accent);
		font-size: var(--fs-800);
		line-height: 1;
		opacity: 0.2;
	}

	h1 {
		font-size: var(--fs-500);
	}
</style>
