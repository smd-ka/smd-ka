<script lang="ts">
	import { page } from '$app/stores';
	import { pb } from '$lib/pocketbase';
	import { onMount } from 'svelte';
	import defaultAvatar from '$lib/assets/user_default.png';
	import {
		faBirthdayCake,
		faChurch,
		faEnvelope,
		faGraduationCap,
		faHouse,
		faPhone,
		faSignature,
		faUserGroup
	} from '@fortawesome/free-solid-svg-icons';
	import { faSignalMessenger } from '@fortawesome/free-brands-svg-icons';
	import Breadcrumbs from '$lib/components/navigation/Breadcrumbs.svelte';
	import Fa from 'svelte-fa';
	import { telHref, signalHref } from '$lib/profile';

	let record: any = $state();

	onMount(async () => {
		page.subscribe((value) => {
			if (!value) return;
			pb.collection('users')
				.getOne(value.params.slug)
				.then((res) => (record = res));
		});
	});

	const src = (
		avatar: string | undefined,
		id: string,
		collectionId: string,
		collectionName: string
	) => {
		if (avatar && id)
			return pb.files.getUrl(
				{
					collectionId: collectionId,
					collectionName: collectionName,
					id: id
				},
				avatar,
				{ thumb: '200x200' }
			);
		return defaultAvatar;
	};
</script>

{#if record}
	<Breadcrumbs
		crumbs={[
			['Intern', '/intern'],
			['Address List', '/intern/address-list'],
			[`${record.name} ${record.surname}`, `/intern/address-list/person/${record.id}`]
		]}
	/>

	<div class="container mx-auto flex justify-center gap-2 py-8">
		<div class="person-card">
			<img
				src={src(record.avatar, record.id, record.collectionId, record.collectionName)}
				alt="avatar"
			/>
			<h2>{record.name} {record.surname}</h2>

			<div class="details">
				<h3>Kontakt Details</h3>
				<div>
					<Fa icon={faEnvelope} />
					<a href={`mailto:${record.email}`}>
						{record.email}
					</a>
				</div>
				{#if record.phonenumber}
					{@const phoneHref = telHref(record.phonenumber)}
					{@const sigHref = signalHref(record.phonenumber)}
					<div>
						<a class="fa" href={phoneHref}>
							<Fa icon={faPhone} />
							{record.phonenumber}
						</a>
					</div>
					<a
						class="fa"
						href={sigHref}
						target="_blank"
						rel="noreferrer"
					>
						<Fa icon={faSignalMessenger} />
						mit Signal anschreiben
					</a>
				{/if}
				{#if record.birthday}
					<div>
						<Fa icon={faBirthdayCake} />
						{new Date(record.birthday).toLocaleDateString()}
					</div>
				{/if}
				{#if record.address}
					<div>
						<Fa icon={faHouse} />
						{record.address}
					</div>
				{/if}
				{#if record.field_of_study}
					<div>
						<Fa icon={faGraduationCap} />
						{record.field_of_study}
						{#if record.start_of_studies}
							seit
							{new Date(record.start_of_studies).toLocaleDateString()}
						{/if}
					</div>
				{/if}
				{#if record.church}
					<div>
						<Fa icon={faChurch} />
						{record.church}
					</div>
				{/if}
				{#if record.team}
					<div>
						<Fa icon={faUserGroup} />
						SMD-Bereich: {record.team}
					</div>
				{/if}
				{#if record.rili}
					<div>
						<Fa icon={faSignature} />
						Rili
					</div>
				{/if}
			</div>
		</div>
	</div>
{/if}

<style>
	.person-card {
		@apply p-4 max-sm:w-full;
	}
	.person-card > img {
		@apply mx-auto flex h-32 w-32 rounded-full border-primary object-cover;
	}
	.person-card > h2 {
		@apply py-4 text-center uppercase;
	}
	.person-card > .details {
		@apply rounded-md bg-slate-100 p-4;
	}
	.person-card > .details > div {
		@apply flex gap-2 md:items-center;
	}
</style>
