<script lang="ts">
	import type { FullNavTabRoute } from './types';
	import { faArrowUpRightFromSquare } from '@fortawesome/free-solid-svg-icons';
	import Fa from 'svelte-fa';

	
	interface Props {
		route: FullNavTabRoute;
		class?: string;
		forMobile?: boolean;
		children?: import('svelte').Snippet;
	}

	let {
		route,
		class: itemClass = '',
		forMobile = false,
		children
	}: Props = $props();
</script>

{#if route.action}
	<button
		class="{forMobile ? 'mobile' : 'desktop'} {itemClass}"
		onclick={route.action ? () => route.action?.() : undefined}
	>
		{#if children}{@render children()}{:else}
			{route.name}
			{#if route.extern}
				<Fa class="text-lg" icon={faArrowUpRightFromSquare}></Fa>
			{/if}
		{/if}
	</button>
{:else if route.url}
	<a class="{forMobile ? 'mobile' : 'desktop'} {itemClass}" href={route.url}>
		{#if children}{@render children()}{:else}
			{route.name}
			{#if route.extern}
				<Fa class="text-lg" icon={faArrowUpRightFromSquare}></Fa>
			{/if}
		{/if}
	</a>
{/if}

<style>
	.desktop {
		@apply px-4 py-2 hover:bg-gray-100 hover:text-black;
	}
	.mobile {
		/* nothing to apply yet */
	}
</style>
