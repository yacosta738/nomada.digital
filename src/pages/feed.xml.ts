import type { APIRoute } from "astro";
import { feedUrl, podcast, siteUrl } from "../data/podcast";

// Feed RSS propio del podcast, generado en build desde src/data/podcast.ts.
// Al publicar un episodio nuevo basta añadir su entrada en podcast.ts
// (guid estable, audioBytes y durationSeconds) y reconstruir/desplegar.
export const prerender = true;

const esc = (s: string): string =>
	s
		.replaceAll("&", "&amp;")
		.replaceAll("<", "&lt;")
		.replaceAll(">", "&gt;")
		.replaceAll('"', "&quot;");

const abs = (path: string): string =>
	path.startsWith("http") ? path : `${siteUrl}${path}`;

export const GET: APIRoute = () => {
	const items = podcast.episodes
		.map(
			(ep) => `    <item>
      <title>${esc(ep.title)}</title>
      <description>${esc(ep.summary)}</description>
      <link>${esc(siteUrl)}</link>
      <guid isPermaLink="false">${esc(ep.guid)}</guid>
      <pubDate>${new Date(ep.date).toUTCString()}</pubDate>
      <enclosure url="${esc(ep.audio)}" length="${ep.audioBytes}" type="audio/mpeg" />
      <itunes:duration>${ep.durationSeconds}</itunes:duration>
      <itunes:explicit>${podcast.explicit ? "true" : "false"}</itunes:explicit>
      <itunes:image href="${esc(abs(ep.feedCover))}" />
    </item>`,
		)
		.join("\n");

	const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0"
  xmlns:itunes="http://www.itunes.com/dtds/podcast-1.0.dtd"
  xmlns:atom="http://www.w3.org/2005/Atom"
  xmlns:content="http://purl.org/rss/1.0/modules/content/">
  <channel>
    <title>${esc(podcast.name)}</title>
    <link>${esc(siteUrl)}</link>
    <atom:link href="${esc(feedUrl)}" rel="self" type="application/rss+xml" />
    <description>${esc(podcast.description)}</description>
    <language>${esc(podcast.language)}</language>
    <copyright>© ${new Date().getFullYear()} ${esc(podcast.author)}</copyright>
    <itunes:author>${esc(podcast.author)}</itunes:author>
    <itunes:owner>
      <itunes:name>${esc(podcast.author)}</itunes:name>
      <itunes:email>nomadadigital738@gmail.com</itunes:email>
    </itunes:owner>
    <itunes:summary>${esc(podcast.description)}</itunes:summary>
    <itunes:explicit>${podcast.explicit ? "true" : "false"}</itunes:explicit>
    <itunes:image href="${esc(abs(podcast.feedImage))}" />
    <itunes:category text="${esc(podcast.category)}" />
    <image>
      <url>${esc(abs(podcast.feedImage))}</url>
      <title>${esc(podcast.name)}</title>
      <link>${esc(siteUrl)}</link>
    </image>
${items}
  </channel>
</rss>
`;

	return new Response(xml, {
		headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
	});
};
