<script lang="ts">
	import { Moon, Sun } from '@lucide/svelte';
	import { fly } from 'svelte/transition';

	import { themeToggle } from '#lib/stores/theme.svelte.ts';
</script>

<button class="rounded-lg p-1 hover:bg-accent/20" onclick={themeToggle.toggle}>
	{#key themeToggle.isDark}
		<div in:fly={{ y: 20 }}>
			{#if themeToggle.isDark}
				<Moon />
			{:else}
				<Sun />
			{/if}
		</div>
	{/key}
</button>
