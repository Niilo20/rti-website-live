<script lang="ts">
	import { contactEmail } from '#lib/contact.ts';
</script>

<article class="content-width py-12 sm:py-16 lg:py-20" aria-labelledby="accessibility-heading">
	<div class="max-w-3xl">
		<h1 id="accessibility-heading" class="font-serif text-3xl leading-tight font-bold sm:text-4xl">
			Saavutettavuusseloste
		</h1>
		<p class="mt-6 text-base leading-relaxed text-rti-text-secondary sm:text-lg">
			Haluamme, että Rakennustyö Immosen verkkosivusto on mahdollisimman helppo käyttää ja että sen
			sisältö on saavutettavissa erilaisilla laitteilla ja apuvälineillä.
		</p>

		<div class="mt-10 space-y-10 text-base leading-relaxed text-rti-text-secondary sm:text-lg">
			<section aria-labelledby="assessment-heading">
				<h2 id="assessment-heading" class="font-serif text-2xl font-bold text-rti-text-primary">
					Saavutettavuuden arviointi
				</h2>
				<p class="mt-4">
					Sivuston saavutettavuutta on tarkistettu kehitystyön yhteydessä automaattisilla
					tarkistuksilla ja käytännön käyttötesteillä. Tarkistuksissa on huomioitu muun muassa
					näppäimistökäyttö, tekstin suurentaminen, mobiilinäkymät ja kuvagalleriat.
				</p>
			</section>

			<section aria-labelledby="limitations-heading">
				<h2 id="limitations-heading" class="font-serif text-2xl font-bold text-rti-text-primary">
					Saavutettavuuden rajoitukset
				</h2>
				<p class="mt-4">
					Kaikkia mahdollisia laite-, selain- ja apuvälineyhdistelmiä ei ole voitu testata.
					Sivustolla voi siksi edelleen esiintyä saavutettavuusongelmia. Pyrimme korjaamaan havaitut
					puutteet.
				</p>
			</section>

			<section aria-labelledby="feedback-heading">
				<h2 id="feedback-heading" class="font-serif text-2xl font-bold text-rti-text-primary">
					Palaute saavutettavuudesta
				</h2>
				<p class="mt-4">
					Jos sivuston käyttö tuottaa vaikeuksia tai huomaat saavutettavuuspuutteen, voit ottaa
					yhteyttä sähköpostitse:
					<a
						href={`mailto:${contactEmail.address}`}
						class="underline underline-offset-4 hover:text-rti-text-primary focus-visible:outline-rti-accent"
						>{contactEmail.address}</a
					>. Kerro mahdollisuuksien mukaan, millä sivulla ongelma esiintyi ja mitä yritit tehdä.
				</p>
			</section>
		</div>

		<p class="mt-10 text-sm leading-relaxed text-rti-text-secondary">
			Seloste laadittu <time datetime="2026-11-24">24.11.2026</time>.
		</p>
	</div>
</article>
