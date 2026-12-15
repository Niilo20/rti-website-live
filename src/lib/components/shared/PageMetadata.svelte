<script lang="ts">
	import { page } from '$app/state';
	import { productionOrigin } from '#lib/site.ts';

	let { title, description }: { title: string; description: string } = $props();
</script>

<svelte:head>
	<title>{title}</title>
	<meta name="description" content={description} />
	<meta property="og:type" content="website" />
	<meta property="og:site_name" content="Rakennustyö Immonen" />
	<meta property="og:locale" content="fi_FI" />
	<meta property="og:title" content={title} />
	<meta property="og:description" content={description} />
	<meta property="og:url" content={`${productionOrigin}${page.url.pathname}`} />
	<meta property="og:image" content={`${productionOrigin}/images/social/rti-og.jpg`} />
	<meta
		property="og:image:alt"
		content="Valaistu puuterassi, pergola ja ruokailuryhmä metsäisessä pihassa illalla."
	/>
	<meta property="og:image:width" content="1200" />
	<meta property="og:image:height" content="630" />
	<meta property="og:image:type" content="image/jpeg" />
	<meta name="twitter:card" content="summary_large_image" />
</svelte:head>
