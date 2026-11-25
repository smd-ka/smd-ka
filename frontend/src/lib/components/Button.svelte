<script lang="ts">
	

	
	interface Props {
		/** target of the link; acts like the anchor's `href` */
		href: string;
		/** opens the link in a new tab when set */
		external?: boolean;
		children?: import('svelte').Snippet;
	}

	let { href, external = false, children }: Props = $props();
</script>

<a
	{href}
	class="flex items-center gap-2 rounded-sm bg-primary px-4 py-2 text-white no-underline hover:underline"
	{...external ? { target: '_blank', rel: 'noopener noreferrer' } : {}}
>
	{@render children?.()}
</a>

<style>
	a :global(svg) {
		height: 1em;
	}
</style>
