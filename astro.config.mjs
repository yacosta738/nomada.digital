// @ts-check
import { copyFile } from "node:fs/promises";
import sitemap from "@astrojs/sitemap";
import { defineConfig } from "astro/config";

// Landing estática en la raíz del dominio personalizado.
export default defineConfig({
	base: "/",
	site: "https://nd.yunielacosta.com",
	integrations: [
		sitemap({
			filter: (page) => {
				const { pathname } = new URL(page);
				return pathname === "/" || /^\/episodes\/[^/]+\/$/.test(pathname);
			},
		}),
		{
			name: "legacy-sitemap-url",
			hooks: {
				"astro:build:done": async ({ dir }) => {
					// GitHub Pages serves static files; keep the old discovery URL valid.
					await copyFile(
						new URL("sitemap-index.xml", dir),
						new URL("sitemap.xml", dir),
					);
				},
			},
		},
	],
});
