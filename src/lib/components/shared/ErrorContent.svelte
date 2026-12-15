<script lang="ts">
	import { resolve } from '$app/paths';

	let { status }: { status: number } = $props();
	const isNotFound = $derived(status === 404);
</script>

<svelte:head>
	<title
		>{isNotFound ? 'Etsimääsi sivua ei löytynyt' : 'Sivua ei voitu avata'} – Rakennustyö Immonen</title
	>
	<meta name="robots" content="noindex" />
</svelte:head>

<main
	id="main"
	tabindex="-1"
	class="grid flex-1 place-items-center px-5 py-[clamp(2.5rem,8vh,5rem)] text-center"
>
	<div class="w-full max-w-[45rem]">
		<p class="text-sm font-semibold tracking-[0.14em] text-rti-accent">{status}</p>
		<h1 class="mt-2 font-serif text-[clamp(1.875rem,4vw,3.25rem)] leading-[1.15] font-bold">
			{#if isNotFound}
				Etsimääsi sivua<br />ei löytynyt
			{:else}
				Sivua ei voitu avata
			{/if}
		</h1>
		<p class="mt-4 leading-relaxed text-rti-text-secondary">
			{isNotFound
				? 'Tarkista osoite tai palaa etusivulle.'
				: 'Yritä myöhemmin uudelleen tai palaa etusivulle.'}
		</p>
		<a
			class="mt-7 inline-flex min-h-12 items-center justify-center rounded-sm bg-rti-dark px-6 py-3.5 text-sm leading-[1.4] font-semibold tracking-[0.04em] text-rti-text-inverse hover:bg-rti-olive focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-rti-accent"
			href={resolve('/')}>PALAA ETUSIVULLE</a
		>
	</div>
</main>
