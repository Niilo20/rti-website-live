<script lang="ts">
	import PageMetadata from '#lib/components/shared/PageMetadata.svelte';
	import Hero from '#lib/components/home/Hero.svelte';
	import ServicesPreview from '#lib/components/home/ServicesPreview.svelte';
	import ReferencesPreview from '#lib/components/home/ReferencesPreview.svelte';
	import ContactInvitation from '#lib/components/shared/ContactInvitation.svelte';
</script>

<svelte:head>
	<!-- Development content: remove noindex only after publication approval and resolution of blockers. -->
	<meta name="robots" content="noindex" />
</svelte:head>

<PageMetadata
	title="Rakennustyö Immonen – remontit ja rakennustyöt Kotkan seudulla"
	description="Remontit ja rakennustyöt Kotkan seudulla – luotettavasti ja ammattitaidolla. Rakennustyö Immonen."
/>

<main class="bg-rti-background" id="main" tabindex="-1">
	<Hero />
	<ServicesPreview />
	<ReferencesPreview />
	<ContactInvitation />
</main>
