<!--
	fully functioning login form
	extracted to so it can be re-used on several occasions for a more fluent UX (e.g. SAFT signup form)
-->

<script lang="ts">

	import { getErrorMessage, pb, type UserRecord } from '$lib/pocketbase';
	import loadingSpinner from '$lib/assets/loading_spinner.gif';
	import { goto } from '$app/navigation';
	interface Props {
		title?: string;
		showAccountCreation?: boolean;
		redirectTo?: string | null;
	}

	let { title = 'SMD-KA intern', showAccountCreation = true, redirectTo = null }: Props = $props();

	let email = $state('');
	let password = $state('');
	let loading = $state(false);
	let errorMessage = $state('');

	const login = async () => {
		loading = true;
		try {
			await pb.collection('users').authWithPassword(email, password);
			await handleRedirect();
		} catch (e: any) {
			loading = false;
			errorMessage = getErrorMessage(e);
			return;
		}
	};

	// Will be main login some day
	// possibly link directly to authentik in the Future
	const loginOAuth = async () => {
		loading = true;
		try {
			await pb.collection('users').authWithOAuth2({
				provider: 'oidc'
			});
			await handleRedirect();
		} catch (e: any) {
			loading = false;
			errorMessage = 'Der Login mit authentik hat nicht geklappt.';
		}
	};

	const handleRedirect = async () => {
		await goto(getRedirectTarget());
	};

	function isSafeInternalRedirect(target: string | null): target is string {
		return target !== null && target.startsWith('/') && !target.startsWith('//');
	}

	const getRedirectTarget = () => {
		if (redirectTo !== null) {
			return isSafeInternalRedirect(redirectTo) ? redirectTo : '/intern';
		}

		const urlParams = new URLSearchParams(window.location.search);
		const redirect = urlParams.get('redirect');

		return isSafeInternalRedirect(redirect) ? redirect : '/intern';
	};
</script>

<div class="flex w-96 flex-col items-center gap-4 py-6">
	<section>
		{#if loading}
			<div class="my-20 flex items-center justify-center">
				<img src={loadingSpinner} class="h-32" alt="loading" />
			</div>
		{:else}
			<form method="post" class="flex w-80 flex-col gap-4 p-4" onsubmit={login}>
				<h2 class="text-center">{title}</h2>
				<div class="relative">
					<input
						bind:value={email}
						class="peer w-full rounded-md border-2 p-3"
						type="email"
						name="email"
						placeholder="E-Mail-Adresse"
						required
					/>
					<label
						for="email"
						class="absolute -top-2.5 left-3 bg-white px-1 text-[#555555] opacity-100 transition-all duration-100 peer-placeholder-shown:opacity-0"
					>
						E-Mail-Adresse
					</label>
				</div>
				<div class="relative">
					<input
						bind:value={password}
						class="peer w-full rounded-md border-2 p-3"
						type="password"
						name="password"
						placeholder="Passwort"
						required
					/>
					<label
						for="password"
						class="absolute -top-2.5 left-3 bg-white px-1 text-[#555555] opacity-100 transition-all duration-100 peer-placeholder-shown:opacity-0"
					>
						Passwort
					</label>
				</div>
				{#if errorMessage}
					<p class="text-red-500">Ungültige E-Mail-Adresse oder Passwort</p>
				{/if}
				<button type="submit" class="bg-black py-2 text-white">Log in</button>
				<button type="button" onclick={loginOAuth} class="border-2 border-black py-1.5"
					>Log in with OAuth</button
				>
				<a href="/account/reset" class="text-center text-sm text-gray-400 hover:underline"
					>Passwort vergessen?</a
				>
			</form>
		{/if}
	</section>

	{#if showAccountCreation}
		<section class="text-center text-sm text-gray-400">
			Noch kein Konto?
			<a href="/account/register" class="text-primary hover:underline">Jetzt eins anlegen.</a>
		</section>
	{/if}
</div>
