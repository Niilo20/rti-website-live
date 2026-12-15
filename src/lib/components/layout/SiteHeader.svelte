<script lang="ts">
	import { onMount } from 'svelte';
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import { contactPhone } from '#lib/contact.ts';
	import { navigation } from '#lib/utils/navigation.ts';

	type NavHref = (typeof navigation)[number]['href'];
	let compact = $state(false);
	let menuOpen = $state(false);
	let menu: HTMLDialogElement;
	let menuButton: HTMLButtonElement;
	let closeButton: HTMLButtonElement;
	let homeLink: HTMLAnchorElement;

	function closeMenu(restoreFocus = true) {
		menu.close();
		if (restoreFocus) menuButton.focus({ preventScroll: true });
	}

	function openMenu() {
		menu.showModal();
		menuOpen = true;
		closeButton.focus({ preventScroll: true });
	}

	function isCurrent(href: NavHref) {
		return !page.error && href !== undefined && page.route.id === href;
	}

	$effect(() => {
		if (!menuOpen) return;
		const previousOverflow = document.documentElement.style.overflow;
		document.documentElement.style.overflow = 'hidden';
		return () => {
			document.documentElement.style.overflow = previousOverflow;
		};
	});

	onMount(() => {
		const desktop = window.matchMedia('(min-width: 64rem)');
		const updateScroll = () => (compact = window.scrollY > 40);
		const updateViewport = () => {
			if (desktop.matches && menu.open) {
				closeMenu(false);
				homeLink.focus({ preventScroll: true });
			}
		};
		updateScroll();
		window.addEventListener('scroll', updateScroll, { passive: true });
		desktop.addEventListener('change', updateViewport);
		return () => {
			window.removeEventListener('scroll', updateScroll);
			desktop.removeEventListener('change', updateViewport);
		};
	});
</script>

<a
	class="fixed top-2 left-5 z-30 -translate-y-[160%] bg-rti-surface px-4 py-3 text-rti-text-primary focus:translate-y-0 focus:outline-rti-accent"
	href="#main">Siirry sisältöön</a
>
<div class="h-16 bg-rti-dark sm:h-19 lg:h-22">
	<header
		class="group fixed inset-x-0 top-0 z-20 w-full bg-rti-dark text-rti-text-inverse"
		data-compact={compact}
	>
		<div
			class="content-width flex h-16 items-center justify-between sm:h-19 lg:grid lg:h-22 lg:grid-cols-[max-content_1fr_max-content] lg:gap-[clamp(20px,2vw,40px)] lg:transition-[height] lg:duration-180 lg:ease-[ease] lg:group-data-[compact=true]:h-16 lg:motion-reduce:transition-none"
		>
			<a
				class="flex min-h-11 min-w-0 items-center"
				bind:this={homeLink}
				href={resolve('/')}
				aria-label="Rakennustyö Immonen – etusivu"
			>
				<img
					class="h-9 w-auto object-contain sm:h-10 lg:h-11"
					src="/brand/rakennustyo-immonen-logo-teksti.svg"
					alt=""
				/>
			</a>
			<nav
				class="desktop-nav hidden items-center gap-[clamp(16px,1.8vw,32px)] justify-self-center lg:flex"
				aria-label="Päänavigaatio"
			>
				{#each navigation as item (item.label)}
					{#if item.href}
						<a
							class="relative py-4 text-sm leading-normal font-semibold tracking-[0.1em]"
							class:current-page={isCurrent(item.href)}
							href={resolve(item.href)}
							aria-current={isCurrent(item.href) ? 'page' : undefined}>{item.label}</a
						>
					{/if}
				{/each}
			</nav>
			<a
				class="hidden min-h-12 items-center justify-center gap-3 rounded-md border border-rti-border-subtle px-4.5 py-2.5 text-sm leading-normal font-semibold tracking-[0.04em] whitespace-nowrap hover:bg-rti-olive active:bg-rti-accent-active lg:inline-flex"
				href={`tel:${contactPhone.number}`}
				aria-label={`Soita Mikolle: ${contactPhone.display}`}
			>
				<svg
					class="shrink-0 text-rti-surface-alt"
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
				{contactPhone.display}
			</a>
			<button
				class="grid size-11 shrink-0 cursor-pointer place-items-center rounded-xs text-inherit hover:bg-rti-olive lg:hidden"
				bind:this={menuButton}
				aria-label="Avaa valikko"
				aria-expanded={menuOpen}
				aria-controls="mobile-menu"
				onclick={openMenu}
			>
				<svg
					width="24"
					height="24"
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					stroke-width="1.5"
					aria-hidden="true"><path d="M2 5h20M2 12h20M2 19h20" /></svg
				>
			</button>
		</div>
	</header>
</div>

<dialog
	class="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto border-0 bg-rti-dark p-0 text-rti-text-inverse backdrop:bg-rti-dark"
	id="mobile-menu"
	bind:this={menu}
	aria-label="Päänavigaatio"
	onclose={() => (menuOpen = false)}
>
	<div
		class="content-width flex h-16 items-center justify-between border-b border-rti-border-subtle/15 sm:h-19"
	>
		<a
			class="flex min-h-11 min-w-0 items-center"
			href={resolve('/')}
			aria-label="Rakennustyö Immonen – etusivu"
			onclick={() => closeMenu()}
		>
			<img
				class="h-9 w-auto object-contain sm:h-10"
				src="/brand/rakennustyo-immonen-logo-teksti.svg"
				alt=""
			/>
		</a>
		<button
			class="grid size-11 shrink-0 cursor-pointer place-items-center rounded-xs text-inherit hover:bg-rti-olive lg:hidden"
			aria-label="Sulje valikko"
			bind:this={closeButton}
			onclick={() => closeMenu()}
		>
			<svg
				width="26"
				height="26"
				viewBox="0 0 24 24"
				fill="none"
				stroke="currentColor"
				stroke-width="1.5"
				aria-hidden="true"><path d="m4 4 16 16M20 4 4 20" /></svg
			>
		</button>
	</div>
	<nav
		class="px-6 pt-8 pb-12 sm:m-auto sm:max-w-140 sm:px-8 sm:pt-[clamp(48px,14vh,180px)] sm:pb-16"
		aria-label="Mobiilin päänavigaatio"
	>
		{#each navigation as item (item.label)}
			{#if item.href}
				<a
					class="relative block border-b border-rti-border-subtle/12 py-5 text-xl leading-[1.4] font-semibold tracking-[0.04em] sm:py-6 sm:text-[28px]"
					class:current-page={isCurrent(item.href)}
					href={resolve(item.href)}
					aria-current={isCurrent(item.href) ? 'page' : undefined}
					onclick={() => closeMenu(false)}>{item.label}</a
				>
			{/if}
		{/each}
	</nav>
</dialog>

<style>
	/* One active-page indicator shared by both navigation presentations. */
	.current-page::after {
		content: '';
		position: absolute;
		width: 48px;
		height: 2px;
		bottom: 10px;
		left: 0;
		background: var(--color-rti-border-subtle);
	}
	@media (min-width: 64rem) {
		.desktop-nav .current-page::after {
			width: 100%;
			bottom: 7px;
		}
	}
</style>
