<script lang="ts">
	import { onMount } from 'svelte';
	import type { Snippet } from 'svelte';

	/**
	 * Block link wrapper (https://css-tricks.com/block-links-the-search-for-a-perfect-solution/).
	 * Makes the whole wrapped area clickable while inner links/buttons stay usable:
	 * - either pass `href` (the card navigates via SvelteKit goto) or include a
	 *   real, visible <a> yourself and mark it with `data-main-link` (its click
	 *   is emulated on card clicks); exactly one of the two must be present
	 * - clicks on any <a>/<button> inside don't trigger the card handler
	 *   (stopPropagation, like the original JS solution)
	 * - a click only navigates when no text is being selected
	 */
	import { goto } from '$app/navigation';

	type Props = {
		class?: string;
		href?: string;
		children: Snippet;
	};

	let { class: className = '', href, children }: Props = $props();

	let card: HTMLDivElement | undefined;
	let mainLink: HTMLAnchorElement | undefined;

	onMount(() => {
		const mainLinks = card?.querySelectorAll('a[data-main-link]') ?? [];
		if (href && mainLinks.length > 0) {
			throw new Error(
				'BlockLink: `href` and a `data-main-link` element are mutually exclusive; use either.'
			);
		}
		if (!href && mainLinks.length === 0) {
			throw new Error(
				'BlockLink: no primary link found. Pass `href` or include an <a data-main-link> element.'
			);
		}
		if (mainLinks.length > 1) {
			throw new Error(`BlockLink: multiple data-main-link elements found (${mainLinks.length}).`);
		}
		mainLink = href ? undefined : (mainLinks[0] as HTMLAnchorElement);

		// stopPropagation on all inner anchors/buttons so the card handler
		// doesn't fire for them (and can't recurse when clicking mainLink)
		if (card) {
			card.querySelectorAll('a, button').forEach((element) => {
				// this includes the main link itself: without it, mainLink.click()
				// would bubble back up to the card handler and recurse forever
				element.addEventListener('click', (event) => event.stopPropagation());
			});
		}
	});

	function handleClick(event: MouseEvent) {
		if (window.getSelection()?.toString()) {
			return;
		}
		// stop propagation on our own handling as well
		event.stopPropagation();
		if (href) {
			goto(href);
		} else {
			mainLink?.click();
		}
	}
</script>

<div bind:this={card} class={className} onclick={handleClick}>
	{@render children()}
</div>
