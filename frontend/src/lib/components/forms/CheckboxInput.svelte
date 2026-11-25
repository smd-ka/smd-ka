<script lang="ts">

	import { onMount } from 'svelte';
	interface Props {
		label?: string;
		checked?: boolean;
		id?: string;
		name?: string;
		disabled?: boolean;
		required?: boolean;
	}

	let {
		label = '',
		checked = $bindable(false),
		id = $bindable(''),
		name = '',
		disabled = false,
		required = false
	}: Props = $props();

	onMount(() => {
		if (!id) {
			id = 'textInput_' + name;
		}
	});
</script>

<div class="flex gap-2">
	<input bind:checked {required} {id} {disabled} {name} type="checkbox" />
	<label for={id}>{label}</label>
</div>
