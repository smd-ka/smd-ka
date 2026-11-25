<!-- hint: this button might also be included from pages outside this path -->
<script lang="ts">
	
	

	// API lib
	import { onMount } from 'svelte';
	import { RegistrationStatus, requestRegStatus } from '$lib/saftRegistrationApi';
	// components
	import MessageAfterwards from './MessageAfterwards.svelte';
	import MessageBefore from './MessageBefore.svelte';
	import MessageClosed from './MessageClosed.svelte';
	interface Props {
		href?: string;
		class?: string;
		// only show when actually open (even not while loading)
		raw?: boolean;
		children?: import('svelte').Snippet;
	}

	let {
		href = '/saft/signup',
		class: classes = 'pointer mt-4 w-fit bg-black p-4 text-white',
		raw = false,
		children
	}: Props = $props();

	let status: RegistrationStatus = $state(RegistrationStatus.Unknown);

	onMount(async () => {
		status = await requestRegStatus();
	});
</script>

{#if raw}
	{#if status === RegistrationStatus.Open}
		{@render children?.()}
	{/if}
{:else if status === RegistrationStatus.Before}
	<MessageBefore />
{:else if status === RegistrationStatus.Closed}
	<MessageClosed />
{:else if status === RegistrationStatus.Afterwards}
	<MessageAfterwards />
{:else}
	<!-- if we are unsure here, its better invite people to the registration page, where the check will be more restrictive -->
	<a {href} class={classes}>{@render children?.()}</a>
{/if}
