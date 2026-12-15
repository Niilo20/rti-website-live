<script lang="ts">
	import ErrorContent from '#lib/components/shared/ErrorContent.svelte';
</script>

<!-- Prerendered as 404.html, which Cloudflare serves for missing paths. -->
<ErrorContent status={404} />
