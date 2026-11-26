<script lang="ts">
	import loadingSpinner from '$lib/assets/loading_spinner.gif';
	import { faExclamationTriangle } from '@fortawesome/free-solid-svg-icons';
	import Fa from 'svelte-fa';


	// lambda s.t. exception is thrown through

	interface Props {
		id: string;
		/** commited state of what the checkbox represents, only written on success */
		checked: boolean;
		/** performs the actual save; must reject on failure */
		update: (id: string, paid: boolean) => Promise<unknown>;
		onerror?: (detail: { id: string }) => void;
		onresolved?: (detail: { id: string }) => void;
	}

	let { id, checked = $bindable(), update, onerror, onresolved }: Props = $props();

	/** visual state of checkbox, changes immediately on user input */
	let displayChecked = $state(checked);
	$effect(() => {
		displayChecked = checked;
	});

	let loading = $state(false);
	let hasError = $state(false);

	async function onChange() {
		if (loading) return;
		loading = true;
		hasError = false;
		try {
			await update(id, displayChecked);
			checked = displayChecked; // propagate
			onresolved?.({ id });
		} catch (e) {
			console.error(e);
			hasError = true;
			displayChecked = checked; // revert
			onerror?.({ id });
		} finally {
			loading = false;
		}
	}
</script>

<div class="flex items-start gap-4 py-1">
	<input
		disabled={loading}
		bind:checked={displayChecked}
		onchange={onChange}
		type="checkbox"
	/>
	{#if loading}
		<img class="h-4 w-4" src={loadingSpinner} alt="loading" />
	{:else if hasError}
		<Fa class="text-red-700" icon={faExclamationTriangle} />
	{/if}
</div>
