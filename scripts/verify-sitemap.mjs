import assert from "node:assert/strict";
import { readdir, readFile, stat } from "node:fs/promises";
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
// Check the actual published artwork, not just the source metadata. A missing
// cover must fail the same build that produces the RSS and HTML.
const assertAsset = async (href) => {
	const url = new URL(href, site);
	assert.equal(url.origin, site, `Unexpected artwork origin: ${href}`);
	assert.match(
		url.pathname,
		/^\/brand\/[a-z0-9][a-z0-9.-]*\.(jpg|jpeg|png|webp|svg)$/i,
	);
	const file = await stat(new URL(url.pathname.slice(1), output));
	assert.ok(file.isFile() && file.size > 0, `Missing artwork: ${href}`);
};
const feed = await read("feed.xml");
const feedImages = [
	...feed.matchAll(/<itunes:image href="([^"]+)"\s*\/>/g),
].map((match) => match[1]);
assert.equal(feedImages.length, episodes.length + 1, "Feed cover count");
for (const href of feedImages) {
	assert.match(new URL(href).pathname, /\.(jpg|jpeg|png)$/i);
	await assertAsset(href);
}
const webImages = new Set();
for (const path of paths) {
	const html = await read(`${path}index.html`);
	for (const match of html.matchAll(/<img\b[^>]*\bsrc="(\/brand\/[^"]+)"/g)) {
		webImages.add(match[1]);
	}
}
assert.ok(webImages.size > 0, "No brand images emitted in HTML");
for (const href of webImages) await assertAsset(href);
console.log(
	`Verified ${feedImages.length} RSS artwork entries and ${webImages.size} web brand assets.`,
);

console.log(
	`Verified ${indexed.length} canonical pages, ${chunks.length} sitemap chunk(s), robots.txt and legacy sitemap URL.`,
);
