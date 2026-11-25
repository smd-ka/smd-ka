<script lang="ts">
	import Fa from 'svelte-fa';
	import { faPlus } from '@fortawesome/free-solid-svg-icons';
	import AddEventForm from './addEventForm.svelte';
	import EditEventForm from './editEventForm.svelte';
	import dayjs from 'dayjs';
	import { _duplicateEvent, _eventStore, _shownEvent } from './+page';
	import type { CalendarEvent } from '$lib/models';
	import Breadcrumbs from '$lib/components/navigation/Breadcrumbs.svelte';

	let loading = $state(false);
	let updated = $state(false);

	const getDateString = (startDateString: string, endDateString: string) => {
		if (!endDateString) {
			return dayjs(startDateString).format('DD.MM.YYYY HH:mm');
		}
		if (dayjs(startDateString).isSame(dayjs(endDateString), 'day')) {
			return `${dayjs(startDateString).format('DD.MM HH:mm')} - ${dayjs(endDateString).format('HH:mm')}`;
		}
		return `${dayjs(startDateString).format('DD.MM.YYYY HH:mm')} - ${dayjs(endDateString).format('DD.MM.YYYY HH:mm')}`;
	};

	function onChangeEventSelection(event: CalendarEvent) {
		_shownEvent.set(event);
		_duplicateEvent.set(undefined);
		updated = false;
	}
</script>

<Breadcrumbs
	crumbs={[
		['Intern', '/intern'],
		['Kalender bearbeiten', '/intern/kalender']
	]}
>
	<button
		onclick={() => {
			_shownEvent.set(undefined);
			_duplicateEvent.set(undefined);
			return;
		}}
		class="fa rounded-md bg-primary p-2 text-white"
	>
		<Fa icon={faPlus}></Fa>
		<span class="max-md:hidden"> Event hinzufügen </span>
	</button>
</Breadcrumbs>

{#if !$_eventStore}
	<p>loadingSpinner</p>
{:else}
	<main class="container mx-auto px-4 pb-8">
		<div></div>

		<p class="mb-2 rounded-md bg-gray-300 text-center">
			Übersetzung wird aktuell nur auf der Kings-Café-Seite angezeigt! Übersetzung ist aber auch für
			die Hauptseite geplant.
		</p>

		<div class="grid gap-4 rounded-lg lg:grid-cols-[32rem_1fr]">
			<section class="h-[82svh] overflow-y-auto overflow-x-hidden text-ellipsis max-lg:h-64">
				<div class="mr-1 grid gap-2">
					{#each $_eventStore as event}
						<div class="rounded-md bg-white p-4 shadow-md">
							<button
								onclick={() => onChangeEventSelection(event)}
								disabled={loading}
								class="overflow-hidden text-ellipsis py-2 text-left"
							>
								<b class="{$_shownEvent?.id === event.id ? 'text-primary underline' : ''}  "
									>{event.title}
								</b>
								<div>
									{getDateString(event.start_date_time, event.end_date_time)} +++
									{event.location}
								</div>
							</button>
						</div>
					{/each}
				</div>
			</section>
			<div class="h-0.5 bg-black md:hidden"></div>
			<section
				class="overflow-y-auto overflow-x-hidden rounded-md bg-white p-4 shadow-md lg:h-[82svh]"
			>
				{#if !$_shownEvent}
					<AddEventForm />
				{:else}
					<EditEventForm shownEvent={$_shownEvent} bind:loading bind:updated />
				{/if}
			</section>
		</div>
	</main>
{/if}
