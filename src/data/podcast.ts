export interface Host {
	name: string;
	role: string;
	bio: string;
}

export interface SubscribeLink {
	label: string;
	href: string;
}

export interface Episode {
	title: string;
	date: string;
	duration: string;
	durationSeconds: number;
	guid: string;
	audioBytes: number;
	summary: string;
	audio: string;
	playerAudio?: string;
	cover: string;
	/** JPEG/PNG 1400-3000px para itunes:image (Apple no acepta WebP). */
	feedCover: string;
}

export interface Podcast {
	name: string;
	tagline: string;
	description: string;
	schedule: string;
	hosts: Host[];
	author: string;
	language: string;
	category: string;
	explicit: boolean;
	image: string;
	/** JPEG/PNG 1400-3000px para itunes:image (Apple no acepta WebP). */
	feedImage: string;
	feed: string;
	feedPath: string;
	legacyFeed: string;
	subscribe: SubscribeLink[];
	episodes: Episode[];
}

// URL pública de la landing, coherente con Astro, robots.txt y sitemap.xml.
// El feed propio y los enlaces de suscripción se derivan de esta constante.
export const siteUrl: string = "https://nd.yunielacosta.com";
export const feedPath: string = "/feed.xml";
export const feedUrl: string = `${siteUrl}${feedPath}`;
const baseUrl = import.meta.env.BASE_URL.endsWith("/")
	? import.meta.env.BASE_URL
	: `${import.meta.env.BASE_URL}/`;
export const publicPath = (path: string): string =>
	`${baseUrl}${path.replace(/^\/+/, "")}`;

export const podcast: Podcast = {
	name: "Nómada digital",
	tagline: "Resumen tech de la semana, sin humo.",
	description:
		"Podcast semanal en español para backend engineers y arquitectos: qué pasó esta semana en software, IA y seguridad, y por qué te importa en producción. Diez minutos, cada domingo.",
	schedule: "Domingos 09:00 (Europe/Madrid)",
	hosts: [
		{
			name: "David",
			role: "Presentador",
			bio: "Pone el contexto: arquitectura, sistemas distribuidos y las decisiones que quedan cuando el hype se va.",
		},
		{
			name: "May",
			role: "Presentadora",
			bio: "Pone las preguntas incómodas: qué cambia de verdad para quien mantiene sistemas en producción.",
		},
	],
	author: "Nómada digital",
	language: "es",
	category: "Technology",
	explicit: false,
	image: publicPath("brand/series-v1.webp"),
	feedImage: "/brand/series-v1.jpg",
	// Feed propio, generado en /feed.xml desde este mismo archivo.
	feed: feedUrl,
	feedPath,
	// Feed anterior (Muse). Se mantiene publicado; los suscriptores actuales
	// no se mueven solos al feed propio.
	legacyFeed:
		"https://muse.ai/podcasts/feed/1547313028458746/c47866cc-0eec-4121-8f14-51e0b91b5952",
	subscribe: [
		{
			label: "Apple Podcasts",
			href: `podcast://${feedUrl.replace("https://", "")}`,
		},
		{
			label: "Overcast",
			href: `overcast://x-callback-url/add?url=${encodeURIComponent(feedUrl)}`,
		},
		{
			label: "Pocket Casts",
			href: `pktc://subscribe/${feedUrl.replace("https://", "")}`,
		},
		{
			label: "RSS",
			href: publicPath("feed.xml"),
		},
	],
	episodes: [
		{
			title: "Ingeniería de contexto: el bug casi nunca está en el prompt",
			date: "2026-12-20T23:43:00+01:00",
			duration: "9:29",
			durationSeconds: 569,
			guid: "nomada-digital-2026-12-20-ingenieria-de-contexto",
			audioBytes: 9125732,
			summary:
				"Episodio especial: qué es la ingeniería de contexto, el presupuesto de atención, el context rot y por qué recuperar justo a tiempo gana a meterlo todo en el prompt.",
			audio:
				"https://muse.ai/podcasts/media/1547313028458746/c47866cc-0eec-4121-8f14-51e0b91b5952/ep-caee2a4d-a9e8-421e-91f1-a9e4621b7a3a.mp3",
			playerAudio: publicPath("episode-ingenieria-de-contexto.mp3"),
			cover: publicPath("brand/contexto-v1.webp"),
			feedCover: "/brand/contexto-v1.jpg",
		},
		{
			title:
				"Resumen tech de la semana: agentes locales, identidad efímera y el susto de Keycloak",
			date: "2026-12-20T09:00:00+01:00",
			duration: "9:29",
			durationSeconds: 569,
			guid: "nomada-digital-2026-12-20-resumen-tech-semana",
			audioBytes: 9131492,
			summary:
				"Agentes que corren en local, identidad efímera para CI y el CVE de Keycloak que obligó a parchear: la semana en diez minutos.",
			audio:
				"https://muse.ai/podcasts/media/1547313028458746/c47866cc-0eec-4121-8f14-51e0b91b5952/ep-06891882-755f-4b00-974a-acd0fcc3170b.mp3",
			cover: publicPath("brand/semana-2026-51-v1.webp"),
			feedCover: "/brand/semana-2026-51-v1.jpg",
		},
	],
};
