<script lang="ts">
	import '@fontsource-variable/inter/opsz.css';
	import '@fontsource-variable/inter/opsz-italic.css';
	import '@fontsource/voltaire';
	import '../app.css';
	import NavBar from '#lib/components/NavBar.svelte';

	let { children } = $props();
</script>

<NavBar />
<main>
	{@render children()}
</main>
