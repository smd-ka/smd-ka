<script lang="ts">
	import { faSearch } from '@fortawesome/free-solid-svg-icons';
	import { _postImages } from '../list/+page';
	import Fa from 'svelte-fa';
	import Breadcrumbs from '$lib/components/navigation/Breadcrumbs.svelte';

	let { data } = $props();
	let search = $state('');

	let filteredList = $derived(
		search === ''
			? data.list
			: data.list.filter((record) => record.name.toLowerCase().includes(search.toLowerCase()))
	);
</script>

<Breadcrumbs
	crumbs={[
		['Intern', '/intern'],
		['PRIT Regiokon', '/intern/regiokon/prit']
	]}
/>

<main class="container mx-auto px-4">
	<div class="grid md:flex md:justify-between">
		<h3 class="max-md:text-center">Bildrechte Regiokon</h3>
		<div class="relative flex gap-2 px-4 pb-4">
			<Fa class="absolute left-8 top-3 text-2xl" icon={faSearch} />
			<input
				bind:value={search}
				class="backdrop: w-full rounded-full border-2 border-black p-2 pl-14"
				placeholder="Suche"
				type="text"
			/>
		</div>
	</div>

	<div class="grid xl:grid-cols-2"></div>
	<div class="grid grid-cols-3 divide-y-2 divide-y-reverse">
		<b>Name</b>
		<b>Bildrechte</b>
		<b>Widerrufen</b>

		{#each filteredList as item}
			<div>
				{item.name}
				{item.surname}
			</div>
			<div>
				{_postImages(item.permission)}
			</div>
			<div>
				{item.revoked ? 'Ja' : 'Nein'}
			</div>
		{/each}
	</div>
</main>
