<script lang="ts">
	import { tick } from 'svelte';
	import type { Reference } from '#lib/utils/references.ts';

	let {
		reference,
		onOpen
	}: {
		reference: Reference;
		onOpen: (reference: Reference, index: number, trigger: HTMLButtonElement) => void;
	} = $props();

	let start = $state(0);
	let isSliding = $state(false);
	let previousButton: HTMLButtonElement | undefined = $state();
	let nextButton: HTMLButtonElement | undefined = $state();
	// Each column contains two unique images. Keep a final empty cell for odd image counts.
	let lastStart = $derived(Math.max(0, Math.ceil(reference.images.length / 2) - 2) * 2);

	async function navigate(direction: -1 | 1, trigger: HTMLButtonElement) {
		const hadFocus = document.activeElement === trigger;
		start = Math.min(lastStart, Math.max(0, start + direction * 2));
		await tick();
		// A disabled paging button loses focus. Keep keyboard users on an enabled control.
		if (hadFocus && trigger.disabled) {
			(direction === 1 ? previousButton : nextButton)?.focus({ preventScroll: true });
		}
	}

	function handleTransition(event: TransitionEvent) {
		if (event.target === event.currentTarget && event.propertyName === 'transform') {
			// Follow the actual CSS lifecycle, including rapid reversals and motion preference changes.
			isSliding = event.type === 'transitionrun';
		}
	}
</script>

<div class="min-w-0 lg:order-1" role="group" aria-label="Kohteen kuvat: {reference.title}">
	<div
		class="gallery-viewport overflow-hidden"
		class:fade-left={start > 0}
		class:fade-right={start < lastStart}
	>
		<div
			class="grid w-[calc(100%-3rem)] auto-cols-[calc((100%-var(--gallery-gap))/2)] grid-flow-col grid-rows-2 gap-(--gallery-gap) transition-transform duration-200 ease-in-out motion-reduce:transition-none"
			style:transform={`translateX(calc(1.5rem - ${start / 2} * (50% + var(--gallery-gap) / 2)))`}
			ontransitionrun={handleTransition}
			ontransitionend={handleTransition}
			ontransitioncancel={handleTransition}
		>
			{#each reference.images as image, index (image.thumbnail)}
				{@const interactive = index >= start && index < start + 4 && !isSliding}
				<button
					type="button"
					tabindex={interactive ? 0 : -1}
					inert={!interactive}
					aria-hidden={!interactive}
					onclick={(event) => onOpen(reference, index, event.currentTarget)}
					aria-label="Avaa kuva {index + 1}/{reference.images.length}: {image.alt}"
					class="block min-w-0 cursor-pointer rounded-lg hover:opacity-85 focus-visible:-outline-offset-3 focus-visible:outline-rti-accent"
				>
					<img
						src={image.thumbnail}
						alt={image.alt}
						width="400"
						height="300"
						loading="lazy"
						decoding="async"
						class="block aspect-[4/3] w-full rounded-lg bg-rti-background object-cover shadow-sm/30"
					/>
				</button>
			{/each}
		</div>
	</div>
	{#if reference.images.length > 4}
		<div class="mt-3 flex justify-between gap-4 sm:mt-4">
			<button
				bind:this={previousButton}
				type="button"
				onclick={(event) => navigate(-1, event.currentTarget)}
				disabled={start === 0}
				aria-label="Edelliset kohteen kuvat"
				class="group flex min-h-11 min-w-11 items-center justify-center rounded-md border border-transparent text-rti-accent transition-colors duration-200 ease-in-out focus-visible:outline-3 focus-visible:outline-rti-accent enabled:hover:border-rti-accent disabled:cursor-not-allowed disabled:opacity-40 motion-reduce:transition-none"
			>
				<svg
					aria-hidden="true"
					width="24"
					height="24"
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					stroke-width="1.5"
					stroke-linecap="round"
					stroke-linejoin="round"
					class="motion-safe:transition-transform motion-safe:duration-200 motion-safe:ease-in-out motion-safe:group-enabled:group-hover:scale-120"
				>
					<path d="m15 18-6-6 6-6" />
				</svg>
			</button>
			<button
				bind:this={nextButton}
				type="button"
				onclick={(event) => navigate(1, event.currentTarget)}
				disabled={start === lastStart}
				aria-label="Seuraavat kohteen kuvat"
				class="group flex min-h-11 min-w-11 items-center justify-center rounded-md border border-transparent text-rti-accent transition-colors duration-200 ease-in-out focus-visible:outline-3 focus-visible:outline-rti-accent enabled:hover:border-rti-accent disabled:cursor-not-allowed disabled:opacity-40 motion-reduce:transition-none"
			>
				<svg
					aria-hidden="true"
					width="24"
					height="24"
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					stroke-width="1.5"
					stroke-linecap="round"
					stroke-linejoin="round"
					class="motion-safe:transition-transform motion-safe:duration-200 motion-safe:ease-in-out motion-safe:group-enabled:group-hover:scale-120"
				>
					<path d="m9 18 6-6-6-6" />
				</svg>
			</button>
		</div>
	{/if}
</div>

<style>
	.gallery-viewport {
		--gallery-gap: 0.75rem;
		--fade-left: 0px;
		--fade-right: 0px;
	}

	@media (min-width: 40rem) {
		.gallery-viewport {
			--gallery-gap: 1rem;
		}
	}

	.gallery-viewport.fade-left,
	.gallery-viewport.fade-right {
		mask-image: linear-gradient(
			to right,
			transparent 0,
			black var(--fade-left),
			black calc(100% - var(--fade-right)),
			transparent 100%
		);
	}

	.gallery-viewport.fade-left {
		--fade-left: 16px;
	}

	.gallery-viewport.fade-right {
		--fade-right: 16px;
	}
</style>
