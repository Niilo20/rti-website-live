<script lang="ts">
	import PageMetadata from '#lib/components/shared/PageMetadata.svelte';
</script>

<svelte:head>
	<meta name="robots" content="noindex" />
</svelte:head>

<PageMetadata
	title="Mikko Immonen – Rakennustyö Immonen"
	description="Mikko Immonen on työskennellyt rakennusalalla 1980-luvulta lähtien ja yrittäjänä vuodesta 2000."
/>

<main id="main" tabindex="-1" class="bg-rti-background">
	<section
		class="content-width py-12 sm:px-8 sm:py-16 lg:px-12 lg:py-20"
		aria-labelledby="mikko-heading"
	>
		<div class="max-w-3xl">
			<p
				class="mb-4 text-xs leading-relaxed font-semibold tracking-[0.14em] text-rti-accent sm:text-sm"
			>
				MIKKO IMMONEN
			</p>
			<h1 id="mikko-heading" class="font-serif text-3xl leading-tight font-bold sm:text-4xl">
				Pitkä kokemus rakentamisesta
			</h1>
			<div class="my-5 h-0.5 w-10 bg-rti-accent sm:my-6" aria-hidden="true"></div>
			<div
				class="max-w-[65ch] space-y-5 text-base leading-relaxed text-rti-text-secondary sm:text-lg"
			>
				<p>Olen työskennellyt rakennusalalla 1980-luvulta lähtien ja yrittäjänä vuodesta 2000.</p>
				<p>
					Työt ja projektit ovat vaihdelleet vuosien mittaan antaen laajan ja monipuolisen
					kokemuksen rakentamisesta ja remonteista.
				</p>
			</div>
		</div>
	</section>
</main>
