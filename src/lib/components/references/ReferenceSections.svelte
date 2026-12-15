<script lang="ts">
	import ReferenceGallery from '#lib/components/references/ReferenceGallery.svelte';
	import ReferenceLightbox from '#lib/components/references/ReferenceLightbox.svelte';
	import { references } from '#lib/utils/references.ts';

	let lightbox: ReferenceLightbox;
</script>

{#if references.length === 0}
	<section class="bg-rti-surface py-10 sm:py-12 lg:py-8" aria-label="Kohteiden tilanne">
		<div class="content-width">
			<p class="max-w-xl leading-relaxed text-rti-text-secondary sm:text-lg">
				Kohdekuvat ja tarkemmat tiedot odottavat vahvistusta.
			</p>
		</div>
	</section>
{:else}
	{#each references as reference, index (reference.id)}
		<section
			id={reference.id}
			class="{index % 2 === 0
				? 'bg-rti-surface'
				: 'bg-rti-surface-alt'} scroll-mt-24 py-10 sm:py-12 lg:py-8"
			aria-labelledby="reference-{reference.id}-title"
		>
			<div
				class="content-width grid items-start gap-7 sm:gap-9 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-14 xl:gap-20"
			>
				<div class="min-w-0 lg:order-2">
					<p class="font-serif text-xl leading-none text-rti-accent" aria-hidden="true">
						{String(index + 1).padStart(2, '0')}
					</p>
					<h2
						id="reference-{reference.id}-title"
						class="mt-3 font-serif text-3xl leading-tight font-bold text-balance sm:text-4xl"
					>
						{reference.title}
					</h2>
					<div class="my-4 h-0.5 w-10 bg-rti-accent" aria-hidden="true"></div>
					<p class="max-w-xl leading-relaxed text-rti-text-secondary sm:text-lg">
						{reference.description}
					</p>
					{#if reference.location}
						<p class="mt-4 leading-relaxed text-rti-text-secondary">{reference.location}</p>
					{/if}
					{#if reference.highlights?.length}
						<ul
							class="mt-4 list-disc space-y-2 pl-5 text-rti-text-secondary marker:text-rti-accent"
						>
							{#each reference.highlights as highlight (highlight)}
								<li class="leading-snug">{highlight}</li>
							{/each}
						</ul>
					{/if}
				</div>
				<ReferenceGallery
					{reference}
					onOpen={(project, imageIndex, trigger) =>
						lightbox.openGallery(project, imageIndex, trigger)}
				/>
			</div>
		</section>
	{/each}
{/if}

<ReferenceLightbox bind:this={lightbox} />
