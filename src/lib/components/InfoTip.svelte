<script lang="ts">
	const { children } = $props();
	import BadgeInfo from '@lucide/svelte/icons/badge-info';
</script>

<aside class="info-callout">
	<div class="callout-badge">
		<BadgeInfo size={48} color="var(--accent)" fill="var(--bg-color)" />
	</div>
	<div>
		{@render children?.()}
	</div>
</aside>

<style>
	.info-callout {
		position: relative;
		margin-inline-start: 1.5rem;
		padding-block: 1.5rem;
		padding-inline: 3rem 1.5rem;
		background-color: oklch(from var(--accent) 0.38 calc(c * 0.7) h);
		border-inline-start: 4px solid var(--accent);
		border-radius: var(--border-radius);

		/* links come from the post markup, so they need :global; about 6:1 on this background */
		& :global(a) {
			color: oklch(from var(--accent) 0.84 c h);

			&:hover,
			&:focus-visible {
				color: oklch(from var(--accent) 0.93 c h);
			}
		}

		& .callout-badge {
			position: absolute;
			top: -13px;
			left: -26px;
		}
	}
</style>
