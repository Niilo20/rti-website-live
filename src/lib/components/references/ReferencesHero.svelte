<div class="bg-rti-hero-frame">
	<section
		class="references-hero relative isolate mx-auto grid w-full max-w-[2400px] grid-cols-[minmax(0,1fr)] bg-rti-dark text-rti-text-inverse"
		aria-labelledby="page-title"
	>
		<picture class="col-start-1 row-start-1 block w-full min-w-0">
			<source
				media="(max-width: 39.999rem)"
				type="image/avif"
				srcset="/images/hero/referenssit-hero-mobile.avif"
				width="600"
				height="450"
			/>
			<source
				media="(max-width: 39.999rem)"
				type="image/webp"
				srcset="/images/hero/referenssit-hero-mobile.webp"
				width="600"
				height="450"
			/>
			<source
				media="(max-width: 39.999rem)"
				type="image/jpeg"
				srcset="/images/hero/referenssit-hero-mobile.jpg"
				width="600"
				height="450"
			/>
			<source type="image/avif" srcset="/images/hero/referenssit-hero-desktop.avif" />
			<source type="image/webp" srcset="/images/hero/referenssit-hero-desktop.webp" />
			<img
				class="block h-auto w-full"
				src="/images/hero/referenssit-hero-desktop.jpg"
				alt=""
				width="1600"
				height="550"
				fetchpriority="high"
			/>
		</picture>
		<div
			class="relative z-10 col-start-1 row-start-1 content-width flex min-w-0 items-center py-5 sm:py-6 lg:py-10"
		>
			<div class="w-full min-w-0 lg:max-w-165">
				<p class="text-xs font-semibold tracking-[0.14em] sm:text-sm">REFERENSSIT</p>
				<h1
					id="page-title"
					class="mt-1 font-serif text-[clamp(28px,7.7vw,40px)] leading-[1.2] font-bold tracking-tight sm:mt-2 sm:text-[clamp(40px,5.5vw,56px)] lg:text-[clamp(48px,4vw,60px)] lg:leading-[1.12]"
				>
					Työn jälkiä vuosien varrelta
				</h1>
				<div
					class="mt-4 mb-4 h-0.75 w-12 bg-rti-accent sm:my-5 sm:w-16 lg:h-1 lg:w-14"
					aria-hidden="true"
				></div>
				<p
					class="max-w-[35ch] text-sm leading-[1.65] text-shadow-sm/70 sm:max-w-[55ch] sm:text-lg lg:text-xl"
				>
					Rakennusalan vuosikymmeniin on mahtunut monenlaisia töitä aina uudisrakennuksista
					lauteisiin ja perustuksista viimeistelyyn. Tältä sivulta löydät muutamia niistä kuvien
					muodossa.
				</p>
			</div>
		</div>
	</section>
</div>

<style>
	.references-hero::before {
		content: '';
		position: absolute;
		inset: 0;
		z-index: 0;
		/* Keep the copy backed before fading into the right edge. */
		background: linear-gradient(90deg, rgb(0 0 0 / 68%), rgb(0 0 0 / 55%) 90%, rgb(0 0 0 / 25%));
	}
	@media (min-width: 40rem) {
		.references-hero::before {
			background: linear-gradient(90deg, rgb(0 0 0 / 68%), rgb(0 0 0 / 60%) 88%, rgb(0 0 0 / 25%));
		}
	}
	@media (min-width: 64rem) {
		.references-hero::before {
			background: linear-gradient(
				90deg,
				rgb(0 0 0 / 82%),
				rgb(0 0 0 / 70%) 40%,
				rgb(0 0 0 / 38%) 70%,
				rgb(0 0 0 / 5%)
			);
		}
	}
	@media (64rem <= width < 80rem) {
		.references-hero::before {
			background: linear-gradient(
				90deg,
				rgb(0 0 0 / 82%),
				rgb(0 0 0 / 70%) 40%,
				rgb(0 0 0 / 61%) 66%,
				rgb(0 0 0 / 5%)
			);
		}
	}
</style>
