<script lang="ts">
	import { contactPhone } from '#lib/contact.ts';
</script>

<div class="bg-rti-hero-frame">
	<section
		class="hero relative isolate mx-auto w-full max-w-[2400px] bg-rti-dark text-rti-text-inverse"
		aria-labelledby="hero-heading"
	>
		<picture class="absolute inset-0 -z-2">
			<source
				media="(max-width: 39.999rem)"
				type="image/avif"
				srcset="/images/hero/terassi-ilta-mobile.avif"
				width="720"
				height="720"
			/>
			<source
				media="(max-width: 39.999rem)"
				type="image/webp"
				srcset="/images/hero/terassi-ilta-mobile.webp"
				width="720"
				height="720"
			/>
			<source
				media="(max-width: 39.999rem)"
				type="image/jpeg"
				srcset="/images/hero/terassi-ilta-mobile.jpg"
				width="720"
				height="720"
			/>
			<source type="image/avif" srcset="/images/hero/terassi-ilta-desktop.avif" />
			<source type="image/webp" srcset="/images/hero/terassi-ilta-desktop.webp" />
			<img
				class="h-full w-full object-cover object-[55%_center]"
				src="/images/hero/terassi-ilta-desktop.jpg"
				alt=""
				width="1600"
				height="720"
				fetchpriority="high"
			/>
		</picture>
		<div
			class="content-width flex min-h-[max(100vw,400px)] items-end pt-12 pb-10 sm:min-h-145 sm:pt-16 sm:pb-14 lg:min-h-[clamp(600px,51.56vw,760px)] lg:items-center lg:py-18"
		>
			<div class="w-full lg:max-w-165">
				<h1
					class="hero-copy max-w-[20ch] text-[clamp(27px,7.7vw,40px)] leading-[1.2] font-bold tracking-tight sm:max-w-[23ch] sm:text-[clamp(40px,5.5vw,60px)] lg:max-w-[15ch] lg:text-[clamp(52px,4.5vw,68px)] lg:leading-[1.12]"
					id="hero-heading"
				>
					Rakennetaan parempaa arkiympäristöä
				</h1>
				<div
					class="mt-4.5 mb-4 h-0.75 w-12 bg-rti-accent sm:my-6 sm:w-16 lg:h-1 lg:w-14"
					aria-hidden="true"
				></div>
				<p
					class="hero-copy max-w-[56ch] text-sm leading-[1.65] sm:text-lg lg:max-w-[55ch] lg:text-xl"
				>
					Teen kaikenkokoisia rakennus- ja remonttitöitä koteihin, mökeille sekä yrityksille
					Kymenlaakson alueella.
				</p>
				<a
					class="mt-7 inline-flex min-h-12 items-center justify-center gap-3 rounded-sm bg-rti-accent px-6 py-3.5 text-sm leading-[1.4] font-semibold tracking-[0.04em] hover:bg-rti-accent-hover active:bg-rti-accent-active sm:mt-8 sm:min-h-13 sm:px-7 lg:mt-9 lg:min-h-12"
					href={`tel:${contactPhone.number}`}
				>
					<svg
						width="20"
						height="20"
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						stroke-width="1.8"
						stroke-linecap="round"
						stroke-linejoin="round"
						aria-hidden="true"
						><path
							d="m5 3 4 1 1 5-3 2a15 15 0 0 0 6 6l2-3 5 1 1 4c0 1-1 2-2 2C10 21 3 14 3 5c0-1 1-2 2-2Z"
						/></svg
					>
					SOITA MIKOLLE
				</a>
			</div>
		</div>
	</section>
</div>

<style>
	.hero-copy {
		text-shadow:
			0 0 2px rgb(0 0 0 / 90%),
			0 1px 4px rgb(0 0 0 / 85%);
	}
	.hero::before {
		content: '';
		position: absolute;
		inset: 0;
		z-index: -1;
		/* Keep the upper photo light while protecting the lower mobile/tablet copy. */
		background: linear-gradient(to bottom, rgb(0 0 0 / 40%), rgb(0 0 0 / 49%) 45%);
	}
	@media (min-width: 64rem) {
		.hero::before {
			/* Protect the text on the left while keeping the terrace lighting visible. */
			background: linear-gradient(90deg, rgb(0 0 0 / 65%), rgb(0 0 0 / 45%) 45%, rgb(0 0 0 / 8%));
		}
	}
	@media (64rem <= width < 80rem) {
		.hero::before {
			background: linear-gradient(90deg, rgb(0 0 0 / 65%), rgb(0 0 0 / 53%) 62%, rgb(0 0 0 / 8%));
		}
	}
</style>
