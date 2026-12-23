import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";
import config from "../astro.config.mjs";

const output = new URL("../dist/", import.meta.url);
const site = new URL(config.site).origin;
const read = (path) => readFile(new URL(path, output), "utf8");
const locations = (xml) =>
	[...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => match[1]);

const index = await read("sitemap-index.xml");
assert.match(index, /<sitemapindex\b/);
assert.equal(
	await read("sitemap.xml"),
	index,
	"Legacy sitemap URL must serve the generated index",
);
assert.ok(
	(await read("robots.txt"))
		.split(/\r?\n/)
		.includes(`Sitemap: ${site}/sitemap-index.xml`),
	"robots.txt must reference the sitemap index on the configured site",
);

const chunks = locations(index);
assert.ok(chunks.length > 0);
const indexed = [];
for (const chunk of chunks) {
	const url = new URL(chunk);
	assert.match(url.pathname, /^\/sitemap-\d+\.xml$/);
	assert.equal(chunk, `${site}${url.pathname}`);
	const xml = await read(url.pathname.slice(1));
	assert.match(xml, /<urlset\b/);
	indexed.push(...locations(xml));
}

const episodes = (
	await readdir(new URL("episodes/", output), { withFileTypes: true })
)
	.filter((entry) => entry.isDirectory())
	.map((entry) => `episodes/${entry.name}/`);
const paths = ["", ...episodes];
assert.deepEqual(indexed.sort(), paths.map((path) => `${site}/${path}`).sort());
for (const path of paths) {
	assert.ok(
		(await read(`${path}index.html`)).includes(
			`rel="canonical" href="${site}/${path}"`,
		),
		`Canonical URL must match sitemap entry for /${path}`,
	);
}
console.log(
	`Verified ${indexed.length} canonical pages, ${chunks.length} sitemap chunk(s), robots.txt and legacy sitemap URL.`,
);
