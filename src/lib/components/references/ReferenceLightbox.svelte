<script lang="ts">
	import { onDestroy, tick } from 'svelte';
	import type { Reference } from '#lib/utils/references.ts';

	let dialog: HTMLDialogElement;
	let panel: HTMLDivElement | undefined = $state();
	let closeButton: HTMLButtonElement | undefined = $state();
	let previousButton: HTMLButtonElement | undefined = $state();
	let nextButton: HTMLButtonElement | undefined = $state();
	let reference: Reference | null = $state(null);
	let imageIndex = $state(0);
	let origin: HTMLButtonElement | null = null;
	let previousBodyOverflow = '';
	let backdropPointerDown = false;

	onDestroy(() => {
		if (dialog?.open) document.body.style.overflow = previousBodyOverflow;
	});

	export async function openGallery(project: Reference, index: number, trigger: HTMLButtonElement) {
		if (dialog.open) return;
		reference = project;
		imageIndex = index;
		origin = trigger;
		await tick();
		previousBodyOverflow = document.body.style.overflow;
		document.body.style.overflow = 'hidden';
		dialog.showModal();
		closeButton?.focus();
	}

	function closeGallery() {
		dialog.close();
	}

	function handleClose() {
		backdropPointerDown = false;
		document.body.style.overflow = previousBodyOverflow;
		const fallback = reference
			? document
					.getElementById(reference.id)
					?.querySelector<HTMLButtonElement>('button[aria-label^="Avaa kuva"][tabindex="0"]')
			: null;
		reference = null;
		if (origin?.isConnected && origin.tabIndex >= 0 && !origin.closest('[inert]')) origin.focus();
		else fallback?.focus();
		origin = null;
	}

	function isOutsidePanel(target: EventTarget | null) {
		return target instanceof Node && !!panel && !panel.contains(target);
	}

	function handleBackdropClick(event: MouseEvent) {
		if (backdropPointerDown && isOutsidePanel(event.target)) closeGallery();
		backdropPointerDown = false;
	}

	function navigate(direction: -1 | 1) {
		if (!reference) return;
		const lastIndex = reference.images.length - 1;
		const targetIndex = imageIndex + direction;
		if (targetIndex < 0 || targetIndex > lastIndex) return;

		const movingBack = direction === -1;
		const boundary = movingBack ? 0 : lastIndex;
		const activeButton = movingBack ? previousButton : nextButton;
		if (targetIndex === boundary && document.activeElement === activeButton) {
			const oppositeButton = movingBack ? nextButton : previousButton;
			// Move focus before the current control becomes disabled.
			const focusTarget = oppositeButton && !oppositeButton.disabled ? oppositeButton : closeButton;
			focusTarget?.focus({ preventScroll: true });
		}
		imageIndex = targetIndex;
	}

	function handleKeydown(event: KeyboardEvent) {
		if (!reference) return;
		if (event.key === 'Tab') {
			// Native dialog traversal can include the dialog and document body between controls.
			const controls = Array.from(
				dialog.querySelectorAll<HTMLButtonElement>('button:not(:disabled)')
			);
			event.preventDefault();
			if (controls.length === 0) return;
			const current = controls.indexOf(document.activeElement as HTMLButtonElement);
			const next = event.shiftKey
				? current <= 0
					? controls.length - 1
					: current - 1
				: (current + 1) % controls.length;
			controls[next].focus();
			return;
		}
		if (event.key === 'ArrowLeft' && imageIndex > 0) {
			event.preventDefault();
			navigate(-1);
		} else if (event.key === 'ArrowRight' && imageIndex < reference.images.length - 1) {
			event.preventDefault();
			navigate(1);
		}
	}
</script>

<dialog
	bind:this={dialog}
	onclose={handleClose}
	onkeydown={handleKeydown}
	onpointerdown={(event) => (backdropPointerDown = isOutsidePanel(event.target))}
	onpointerup={(event) => {
		// A cross-panel drag can retarget the click to the shared layout wrapper.
		backdropPointerDown = backdropPointerDown && isOutsidePanel(event.target);
	}}
	onpointercancel={() => (backdropPointerDown = false)}
	onclick={handleBackdropClick}
	aria-label={reference ? `${reference.title}, kuvagalleria` : 'Kuvagalleria'}
	class="fixed inset-0 m-0 h-full max-h-none w-full max-w-none overflow-y-auto bg-transparent p-3 text-neutral-100 backdrop:bg-black/75 sm:p-6"
>
	{#if reference}
		<div class="flex min-h-full items-center justify-center">
			<div
				bind:this={panel}
				class="lightbox-panel flex w-fit max-w-full flex-col gap-2 rounded-lg p-2.5 shadow-2xl sm:gap-3 sm:p-3"
			>
				<div class="flex items-center justify-between gap-2">
					<p class="min-w-0 truncate text-sm text-neutral-200">{reference.title}</p>
					<button
						bind:this={closeButton}
						type="button"
						onclick={closeGallery}
						aria-label="Sulje kuvagalleria"
						class="group flex size-11 shrink-0 items-center justify-center rounded-md border border-transparent transition-colors duration-200 ease-in-out hover:border-neutral-100/50 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-neutral-100 motion-reduce:transition-none"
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
							class="motion-safe:transition-transform motion-safe:duration-200 motion-safe:ease-in-out motion-safe:group-hover:scale-120"
						>
							<path d="M18 6 6 18M6 6l12 12" />
						</svg>
					</button>
				</div>
				<figure class="flex min-h-0 max-w-full flex-col items-center">
					<img
						src={reference.images[imageIndex].full}
						alt={reference.images[imageIndex].alt}
						class="block h-auto max-h-[calc(100dvh-10rem)] max-w-full object-contain sm:max-h-[calc(100dvh-12rem)]"
					/>
				</figure>
				<div class="grid grid-cols-[1fr_auto_1fr] items-center gap-4">
					<button
						bind:this={previousButton}
						type="button"
						onclick={() => navigate(-1)}
						disabled={imageIndex === 0}
						aria-label="Edellinen kuva"
						class="group flex size-11 items-center justify-center justify-self-start rounded-md border border-transparent transition-colors duration-200 ease-in-out focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-neutral-100 enabled:hover:border-neutral-100/50 disabled:cursor-not-allowed disabled:opacity-40 motion-reduce:transition-none"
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
					<p class="text-center text-sm text-neutral-200" aria-live="polite" aria-atomic="true">
						{imageIndex + 1} / {reference.images.length}
					</p>
					<button
						bind:this={nextButton}
						type="button"
						onclick={() => navigate(1)}
						disabled={imageIndex === reference.images.length - 1}
						aria-label="Seuraava kuva"
						class="group flex size-11 items-center justify-center justify-self-end rounded-md border border-transparent transition-colors duration-200 ease-in-out focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-neutral-100 enabled:hover:border-neutral-100/50 disabled:cursor-not-allowed disabled:opacity-40 motion-reduce:transition-none"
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
			</div>
		</div>
	{/if}
</dialog>

<style>
	.lightbox-panel {
		background-color: #2b2927;
	}
</style>
