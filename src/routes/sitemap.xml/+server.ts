import { productionOrigin } from '#lib/site.ts';

export const prerender = true;

export function GET() {
	const paths = ['/', '/palvelut', '/referenssit', '/mikko', '/yhteys'];
	const urls = paths.map((path) => `\t<url><loc>${productionOrigin}${path}</loc></url>`);

	return new Response(
		`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join('\n')}
</urlset>
`,
		{ headers: { 'Content-Type': 'application/xml; charset=utf-8' } }
	);
}
