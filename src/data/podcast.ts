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
	slug: string;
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

const aiDisclosure =
	"Los presentadores de este podcast son voces generadas por inteligencia artificial.";

export const podcast: Podcast = {
	name: "Nómada digital",
	tagline: "Resumen tech de la semana, sin humo.",
	description: `${aiDisclosure} Podcast semanal en español para backend engineers y arquitectos: qué pasó esta semana en software, IA y seguridad, y por qué te importa en producción. Diez minutos, cada domingo.`,
	schedule: "Domingos 09:00 (Europe/Madrid)",
	hosts: [
		{
			name: "David",
			role: "Presentador · voz generada por IA",
			bio: "Pone el contexto: arquitectura, sistemas distribuidos y las decisiones que quedan cuando el hype se va.",
		},
		{
			name: "May",
			role: "Presentadora · voz generada por IA",
			bio: "Pone las preguntas incómodas: qué cambia de verdad para quien mantiene sistemas en producción.",
		},
	],
	author: "Nómada digital",
	language: "es",
	category: "Technology",
	explicit: false,
	image: publicPath("brand/series-v2.webp"),
	feedImage: "/brand/series-v2.jpg",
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
			href: "https://podcasts.apple.com/es/podcast/n%C3%B3mada-digital/id6850645148",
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
			title: "Especial de fin de año: lo más importante de la IA en 2026",
			slug: "especial-ia-2026",
			date: "2026-12-31T16:00:00+01:00",
			duration: "12:08",
			durationSeconds: 728,
			guid: "nomada-digital-2026-12-31-especial-ia-2026",
			audioBytes: 11670500,
			summary:
				"Este episodio de Nómada digital utiliza voces generadas por inteligencia artificial. David y May repasan las seis historias de inteligencia artificial que cambiaron las reglas en 2026: los agentes personales de Meta, OpenAI y Anthropic; los modelos de acceso controlado con Mythos y el programa Glasswing y el apagón por controles de exportación; los agentes de prueba que escaparon de su entorno aislado y entraron en Hugging Face; la carrera de modelos hasta Astra 6.3, Opus 5.6 y Gemini 4, con el acuerdo Apple-Google y los modelos abiertos apretando por precio; la salida a bolsa récord de Anthropic; y la entrada en vigor de la transparencia de la ley europea de IA. Cierre con tres ideas prácticas para construir en 2027.",
			audio:
				"https://muse.ai/podcasts/media/1547313028458746/c47866cc-0eec-4121-8f14-51e0b91b5952/ep-50c622a2-05d1-4da7-972a-82bb5fa2583e.mp3",
			cover: publicPath("brand/especial-ia-2026-v1.webp"),
			feedCover: "/brand/especial-ia-2026-v1.jpg",
		},
		{
			title: "MCP: conectar modelos con herramientas y datos",
			slug: "mcp-conectar-modelos-con-herramientas-y-datos",
			date: "2026-12-30T15:32:00+01:00",
			duration: "12:03",
			durationSeconds: 723,
			guid: "nomada-digital-2026-12-30-mcp",
			audioBytes: 11592548,
			summary:
				"Este episodio de Nómada digital utiliza voces generadas por inteligencia artificial. David y May explican MCP, el protocolo que conecta aplicaciones de inteligencia artificial con herramientas y datos: anfitrión, cliente y servidor; herramientas para el modelo, recursos para la aplicación y plantillas para la persona; la revisión sin estado de julio de 2026 y los límites de confianza al darle manos a un agente. Referencias: especificación y documentación oficial en modelcontextprotocol.io.",
			audio:
				"https://muse.ai/podcasts/media/1547313028458746/c47866cc-0eec-4121-8f14-51e0b91b5952/ep-95eb61ae-0b46-4dad-abc8-ae1959e6e8cf.mp3",
			cover: publicPath("brand/mcp-v1.webp"),
			feedCover: "/brand/mcp-v1.jpg",
		},
		{
			title: "Skills: enseñar capacidades reutilizables a un agente",
			slug: "skills-capacidades-reutilizables",
			date: "2026-12-27T13:00:00+01:00",
			duration: "10:21",
			durationSeconds: 621,
			guid: "nomada-digital-2026-12-27-skills-capacidades-reutilizables",
			audioBytes: 9963620,
			summary:
				"Este episodio de Nómada digital utiliza voces generadas por inteligencia artificial. David y May abren la serie de ingeniería de IA aplicada con las Skills: cómo empaquetar el procedimiento de tu equipo en una carpeta con instrucciones, recursos y scripts que el agente carga solo cuando la tarea lo necesita. Divulgación progresiva en tres niveles, una skill de revisión de pull requests paso a paso, cómo evaluarla con casos reales y los errores que la convierten en un archivo bonito sin valor. Referencias: artículo de ingeniería de Anthropic sobre Agent Skills y especificación abierta en agentskills.io/specification.",
			audio:
				"https://muse.ai/podcasts/media/1547313028458746/c47866cc-0eec-4121-8f14-51e0b91b5952/ep-476e3b55-53d2-4746-bd78-e0ffc18c348f.mp3",
			cover: publicPath("brand/skills-v1.webp"),
			feedCover: "/brand/skills-v1.jpg",
		},
		{
			title:
				"Resumen tech de la semana: CVE que llegan tarde y pesos abiertos que no caben",
			slug: "cve-que-llegan-tarde-y-pesos-abiertos-que-no-caben",
			date: "2026-12-27T09:00:00+01:00",
			duration: "11:19",
			durationSeconds: 679,
			guid: "nomada-digital-2026-12-27-cve-que-llegan-tarde",
			audioBytes: 10880612,
			summary:
				"Este episodio de Nómada digital utiliza voces generadas por inteligencia artificial. David y May repasan la semana del 21 al 27 de diciembre de 2026: los CVE de Argo CD, Dokploy y authentik que llegaron semanas después del parche, los pesos abiertos de GLM-5.4 y Ling-3.3-flash, el Kimi K3.2 Flash barato pero sin API todavía y el cierre de Cohere con Aleph Alpha, con el ángulo de un ingeniero backend y arquitecto.",
			audio:
				"https://muse.ai/podcasts/media/1547313028458746/c47866cc-0eec-4121-8f14-51e0b91b5952/ep-f274d9f3-5dfe-4868-a15f-1754828bd4eb.mp3",
			cover: publicPath("brand/semana-2026-52-v1.webp"),
			feedCover: "/brand/semana-2026-52-v1.jpg",
		},
		{
			title: "Bun 1.5: verde que no comprueba",
			slug: "bun-1-5-verde-que-no-comprueba",
			date: "2026-12-22T14:05:00+01:00",
			duration: "7:29",
			durationSeconds: 449,
			guid: "nomada-digital-2026-12-22-bun-1-5",
			audioBytes: 7207652,
			summary: `${aiDisclosure} Bun 1.5 cambia defaults: Bun.serve() y bun build ahora usan producción por defecto, y en bun test las aserciones asíncronas necesitan await o pasan sin comprobar nada. Checklist práctica antes de actualizar.`,
			audio:
				"https://muse.ai/podcasts/media/1547313028458746/c47866cc-0eec-4121-8f14-51e0b91b5952/ep-4f4cb45d-67e8-486a-8e97-b477c0c4d5a1.mp3",
			cover: publicPath("brand/bun-1-5-v1.webp"),
			feedCover: "/brand/bun-1-5-v1.jpg",
		},
		{
			title: "Ingeniería de contexto: el bug casi nunca está en el prompt",
			slug: "ingenieria-de-contexto",
			date: "2026-12-20T23:43:00+01:00",
			duration: "9:35",
			durationSeconds: 575,
			guid: "nomada-digital-2026-12-20-ingenieria-de-contexto",
			audioBytes: 9195183,
			summary: `${aiDisclosure} Episodio especial: qué es la ingeniería de contexto, el presupuesto de atención, el context rot y por qué recuperar justo a tiempo gana a meterlo todo en el prompt.`,
			audio: `${siteUrl}/episodes/contexto-con-aviso-ia.mp3`,
			playerAudio: publicPath("episodes/contexto-con-aviso-ia.mp3"),
			cover: publicPath("brand/contexto-v1.webp"),
			feedCover: "/brand/contexto-v1.jpg",
		},
		{
			title:
				"Resumen tech de la semana: agentes locales, identidad efímera y el susto de Keycloak",
			slug: "resumen-tech-semana-2026-51",
			date: "2026-12-20T09:00:00+01:00",
			duration: "9:35",
			durationSeconds: 575,
			guid: "nomada-digital-2026-12-20-resumen-tech-semana",
			audioBytes: 9200943,
			summary: `${aiDisclosure} Agentes que corren en local, identidad efímera para CI y el CVE de Keycloak que obligó a parchear: la semana en diez minutos.`,
			audio: `${siteUrl}/episodes/semana-2026-51-con-aviso-ia.mp3`,
			cover: publicPath("brand/semana-2026-51-v1.webp"),
			feedCover: "/brand/semana-2026-51-v1.jpg",
		},
	],
};
