<script lang="ts">
	import './layout.css';
	import { page } from '$app/state';
	import { productionOrigin } from '#lib/site.ts';
	import SiteHeader from '#lib/components/layout/SiteHeader.svelte';
	import SiteFooter from '#lib/components/layout/SiteFooter.svelte';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();
	const isErrorPage = $derived(Boolean(page.error) || page.data.isNotFoundDocument === true);
</script>

<svelte:head>
	{#if !isErrorPage}
		<link rel="canonical" href={`${productionOrigin}${page.url.pathname}`} />
	{/if}
</svelte:head>

<div class="flex min-h-dvh flex-col">
	<SiteHeader />
	<div class="flex-1" class:flex={isErrorPage} class:flex-col={isErrorPage}>
		{@render children()}
	</div>
	<SiteFooter />
</div>
