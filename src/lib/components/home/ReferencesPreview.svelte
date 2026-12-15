<script lang="ts">
	import { resolve } from '$app/paths';
</script>

<div class="bg-rti-surface-alt">
	<section class="mx-auto max-w-[2400px] py-10 sm:py-12" aria-labelledby="references-heading">
		<div
			class="content-width grid items-start gap-8 sm:gap-10 lg:grid-cols-[2fr_3fr] lg:gap-14 xl:gap-20"
		>
			<div class="min-w-0">
				<p class="font-sans text-sm font-semibold tracking-[0.14em] text-rti-accent">
					TEHTYJÄ TÖITÄ
				</p>
				<h2 id="references-heading" class="mt-2 text-3xl leading-tight font-bold sm:text-4xl">
					Rakennuspalvelut vuodesta 2000
				</h2>
				<div class="my-5 h-0.5 w-10 bg-rti-accent sm:my-6" aria-hidden="true"></div>
				<p class="max-w-xl leading-relaxed text-rti-text-secondary">
					Vuosien varrelle on mahtunut monenlaisia rakennus- ja remonttitöitä. Referenssit-sivulta
					löydät poimintoja toteuttamistani kohteista.
				</p>
				<a
					href={resolve('/referenssit')}
					class="mt-7 inline-flex min-h-12 max-w-full items-center justify-center rounded-sm bg-rti-accent px-6 py-3.5 text-center text-sm leading-[1.4] font-semibold tracking-[0.04em] text-rti-text-inverse hover:bg-rti-accent-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rti-accent active:bg-rti-accent-active"
				>
					Tutustu referensseihin
				</a>
			</div>
			<picture class="block overflow-hidden rounded-lg bg-rti-background shadow-md/30">
				<source
					type="image/avif"
					srcset="/images/references/home-page-references-section/referenssit.avif"
				/>
				<source
					type="image/webp"
					srcset="/images/references/home-page-references-section/referenssit.webp"
				/>
				<img
					src="/images/references/home-page-references-section/referenssit.jpg"
					alt="Vaaleanharmaa puuverhoiltu rakennus ja kukkivat istutukset metsän reunassa."
					width="600"
					height="300"
					loading="lazy"
					decoding="async"
					class="block h-auto w-full"
				/>
			</picture>
		</div>
	</section>
</div>
