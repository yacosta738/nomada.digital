import type { APIRoute } from "astro";
import { siteUrl } from "../data/podcast";

// robots.txt generado en build: apunta al sitemap autogenerado.
export const GET: APIRoute = () =>
	new Response(
		`User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap-index.xml\n`,
		{ headers: { "Content-Type": "text/plain; charset=utf-8" } },
	);
