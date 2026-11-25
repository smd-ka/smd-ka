<script lang="ts">
	import dayjs from 'dayjs';

	interface Props {
		disabled?: boolean;
		initialValue?: Date | string;
		label?: string;
		required?: boolean;
		id?: string;
		name?: string;
		children?: import('svelte').Snippet;
	}

	let {
		disabled = false,
		initialValue,
		label = '',
		required = false,
		id = '',
		name = '',
		children
	}: Props = $props();

	// <input type="datetime-local"> needs exactly 'YYYY-MM-DDTHH:mm'
	const formattedInitialValue = $derived(
		initialValue ? dayjs(initialValue).format('YYYY-MM-DDTHH:mm') : ''
	);
</script>

<div class="relative">
	<input
		value={formattedInitialValue}
		class="peer w-full rounded-md border-2 p-3"
		placeholder={label}
		{name}
		{disabled}
		{required}
		type="datetime-local"
	/>
	<label
		for={id}
		class="text-secondary-text absolute -top-2.5 left-3 bg-white px-1 opacity-100 transition-all duration-100 peer-placeholder-shown:opacity-0"
	>
		{@render children?.()}
	</label>
</div>
