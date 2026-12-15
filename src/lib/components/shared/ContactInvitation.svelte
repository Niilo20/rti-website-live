<script lang="ts">
	import { contactPhone } from '#lib/contact.ts';
</script>

<section
	class="bg-linear-to-br from-rti-accent-hover to-rti-accent py-12 sm:py-16 lg:py-14"
	aria-labelledby="contact-invitation"
>
	<div class="content-width">
		<div class="mx-auto max-w-2xl text-center">
			<p class="text-sm font-semibold tracking-[0.14em] text-rti-surface-alt">SEURAAVA ASKEL</p>
			<h2
				id="contact-invitation"
				class="mt-2 font-serif text-3xl leading-tight font-bold text-balance text-rti-text-inverse sm:text-4xl"
			>
				Keskustellaan tarpeestasi
			</h2>
			<div class="mx-auto my-4 h-0.5 w-10 bg-rti-surface-alt/70" aria-hidden="true"></div>
			<p class="mx-auto max-w-xl leading-relaxed text-rti-text-inverse/85">
				Ota yhteyttä, kun haluat kertoa suunnitteilla olevasta työstäsi.
			</p>
			{#if contactPhone.verified}
				<a
					href={`tel:${contactPhone.number}`}
					class="mt-7 inline-flex min-h-12 items-center justify-center gap-3 rounded-sm border border-rti-surface-alt/75 bg-transparent px-6 py-3.5 text-sm leading-[1.4] font-semibold tracking-[0.04em] text-rti-text-inverse transition-colors duration-200 ease-in-out hover:bg-rti-surface-alt/15 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rti-surface-alt active:bg-rti-surface-alt/25 motion-reduce:transition-none"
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
					>
						<path
							d="m5 3 4 1 1 5-3 2a15 15 0 0 0 6 6l2-3 5 1 1 4c0 1-1 2-2 2C10 21 3 14 3 5c0-1 1-2 2-2Z"
						/>
					</svg>
					Soita Mikolle
				</a>
			{/if}
		</div>
	</div>
</section>
