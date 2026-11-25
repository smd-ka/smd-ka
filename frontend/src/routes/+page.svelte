<script lang="ts">
	import { preventDefault } from 'svelte/legacy';

	import Saos from 'saos';
	import header from '$lib/assets/pages/home/schloss.jpg';
	import { faArrowDown, faChevronRight } from '@fortawesome/free-solid-svg-icons';
	import HeroShot from '$lib/components/HeroShot.svelte';
	import TextInput from '$lib/components/forms/TextInput.svelte';
	import TextArea from '$lib/components/forms/TextArea.svelte';
	import CheckboxInput from '$lib/components/forms/CheckboxInput.svelte';
	import EmailInput from '$lib/components/forms/EmailInput.svelte';
	import loadingSpinner from '$lib/assets/loading_spinner_white.gif';
	import { pb } from '$lib/pocketbase';
	import type { PageData } from './$types';
	import trailer from '$lib/assets/videos/trailer.mp4';
	import HomeMotto from './_components/HomeMotto.svelte';
	import HomeCalendarEventCard from './_components/HomeCalendarEventCard.svelte';
	import Fa from 'svelte-fa';

	let success = $state(false);
	let error = $state(false);
	let loading = $state(false);

	interface Props {
		data: PageData;
	}

	let { data }: Props = $props();

	async function sendMail(event: Event) {
		loading = true;
		error = false;
		const form = document.getElementById('form') as HTMLFormElement;
		let formData = new FormData(form);

		try {
			const record = await pb.collection('contact').create(formData);
			form.reset();
			success = true;
		} catch (e) {
			console.error(e);
			error = true;
		}
	}
</script>

<HeroShot imgSrc={header} bgPosition={'bg-[center_left_60%]'}>
	<div
		class="absolute left-1/2 top-1/3 w-full -translate-x-1/2 -translate-y-1/2 px-4 text-center text-grey"
	>
		<div class="font-mincho text-4xl sm:text-5xl xl:text-7xl">Hier bist du richtig!</div>
		<div class="font-caveat text-xl sm:text-2xl xl:text-3xl">
			Herzlich Willkommen bei der Hochschul-SMD Karlsruhe
		</div>
	</div>
</HeroShot>

<main class="container mx-auto flex flex-col gap-24 py-12 text-lg">
	{#if data.events}
		<section class="px-4">
			<h1 class="text-center">Was läuft aktuell?</h1>

			<Saos
				animation={'slide-in-bottom 0.75s cubic-bezier(0.250, 0.460, 0.450, 0.940) both'}
				animation_out={'slide-out-bottom 0.75s cubic-bezier(0.250, 0.460, 0.450, 0.940) both'}
			>
				<div class="grid gap-8 md:grid-cols-2 xl:px-20">
					{#each data.events.items as event}
						<HomeCalendarEventCard {event} />
					{/each}
				</div>
			</Saos>
			<Saos
				animation={'slide-in-bottom 0.75s cubic-bezier(0.250, 0.460, 0.450, 0.940) both'}
				animation_out={'slide-out-bottom 0.75s cubic-bezier(0.250, 0.460, 0.450, 0.940) both'}
			>
				<div class="flex justify-center p-8">
					<a
						href="/events/kalender"
						class="flex items-center gap-2 rounded-sm bg-primary px-4 py-2 text-white no-underline"
					>
						<Fa icon={faChevronRight} />
						Alle Events
					</a>
				</div>
			</Saos>
		</section>
	{/if}

	<HomeMotto />

	<section>
		<h1 class="text-center font-caveat">Lust auf einen Sneak Peak?</h1>
		<video controls>
			<source src={trailer} type="video/mp4" />
			<track kind="captions" />
			Your browser does not support the video tag.
		</video>
	</section>

	<Saos animation="slide-in-bottom 0.75s cubic-bezier(0.250, 0.460, 0.450, 0.940) both">
		<section class="grid gap-4 px-4 text-center text-2xl xl:px-40">
			<p>
				Die SMD ist ein Treffpunkt für Studierende aller Karlsruher Hochschulen und darüber hinaus.
				Uns verbindet der Wunsch nach Gemeinschaft, Diskussion und gelebtem Glauben.
			</p>
			<p>
				Wir sind Studierende aller Fachrichtungen, kommen aus verschiedenen Kirchen und Gemeinden
				und wünschen uns, dass jeder Student und jede Studentin von der guten Nachricht von Jesus
				hört.
			</p>
			<p>
				In unserer Hochschulgruppe sind alle herzlich willkommen. Egal, was dein Hintergrund ist und
				was du glaubst, wir freuen uns auf dich!
			</p>
		</section>
	</Saos>

	<div class="flex flex-col gap-8 px-4 xl:px-80">
		<h1 class="pb-0">schreib uns</h1>
		<h2 class="flex items-center justify-end gap-2">Hier <Fa icon={faArrowDown}></Fa></h2>
		<form id="form" class="flex flex-col gap-6" onsubmit={preventDefault(sendMail)}>
			<TextInput name="name" label="Name" required />
			<TextInput name="subject" label="Betreff" required />
			<EmailInput name="email" label="Deine E-Mail-Addresse" required />
			<TextArea name="message" label="Deine Nachricht" />
			<CheckboxInput
				id="datenschutz"
				label="Ich bin damit einverstanden, dass meine Daten zur Bearbeitung meines Anliegens verwendet werden."
				required
			/>

			{#if error}
				<p class="text-red-500">Es ist ein Fehler aufgetreten. Bitte versuche es erneut.</p>
			{/if}

			<button
				disabled={loading}
				type="submit"
				class="w-fit bg-black p-4 text-white hover:underline"
			>
				{#if loading}
					<img class="absolute left-2 h-8" src={loadingSpinner} alt="loading" />
				{/if}
				Abschicken</button
			>
		</form>
		{#if success}
			<p class="font-bold">Vielen Dank für deine Kontaktaufnahme. Wir melden uns!</p>
		{/if}
	</div>
</main>

<style>
	@keyframes -global-slide-in {
		0% {
			transform: translateY(200vh);
			opacity: 0;
		}
		100% {
			transform: translateY(0);
			opacity: 1;
		}
	}

	@keyframes -global-slide-in-bottom {
		0% {
			transform: translateY(30vh);
			opacity: 0;
		}
		100% {
			transform: translateY(0);
			opacity: 1;
		}
	}

	@keyframes -global-slide-out-bottom {
		0% {
			opacity: 1;
		}
		100% {
			opacity: 0;
		}
	}
</style>
