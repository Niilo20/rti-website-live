<script lang="ts">
	import PageMetadata from '#lib/components/shared/PageMetadata.svelte';
	import ServicesIntroduction from '#lib/components/services/ServicesIntroduction.svelte';
	import ServiceSections from '#lib/components/services/ServiceSections.svelte';
	import ContactInvitation from '#lib/components/shared/ContactInvitation.svelte';
</script>

<svelte:head>
	<meta name="robots" content="noindex" />
</svelte:head>

<PageMetadata
	title="Palvelut – Rakennustyö Immonen"
	description="Rakennustyö Immosen palvelualueet: rakentaminen, remontit, korjaukset sekä terassit ja ulkorakennukset."
/>

<main id="main" tabindex="-1">
	<ServicesIntroduction />
	<ServiceSections />
	<ContactInvitation />
</main>
