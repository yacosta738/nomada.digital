export const podcast = {
  name: 'Nómada digital',
  tagline: 'Resumen tech de la semana, sin humo.',
  description:
    'Podcast semanal en español para backend engineers y arquitectos: qué pasó esta semana en software, IA y seguridad, y por qué te importa en producción. Diez minutos, cada domingo.',
  schedule: 'Domingos 09:00 (Europe/Madrid)',
  hosts: [
    {
      name: 'Kuko',
      role: 'Presentador',
      bio: 'Pone el contexto: arquitectura, sistemas distribuidos y las decisiones que quedan cuando el hype se va.',
    },
    {
      name: 'Alex',
      role: 'Presentadora',
      bio: 'Pone las preguntas incómodas: qué cambia de verdad para quien mantiene sistemas en producción.',
    },
  ],
  feed: 'https://muse.ai/podcasts/feed/1547313028458746/c47866cc-0eec-4121-8f14-51e0b91b5952',
  subscribe: [
    {
      label: 'Apple Podcasts',
      href: 'podcast://muse.ai/podcasts/feed/1547313028458746/c47866cc-0eec-4121-8f14-51e0b91b5952',
    },
    {
      label: 'Overcast',
      href: 'overcast://x-callback-url/add?url=https%3A%2F%2Fmuse.ai%2Fpodcasts%2Ffeed%2F1547313028458746%2Fc47866cc-0eec-4121-8f14-51e0b91b5952',
    },
    {
      label: 'Pocket Casts',
      href: 'pktc://subscribe/muse.ai/podcasts/feed/1547313028458746/c47866cc-0eec-4121-8f14-51e0b91b5952',
    },
    {
      label: 'RSS',
      href: 'https://muse.ai/podcasts/feed/1547313028458746/c47866cc-0eec-4121-8f14-51e0b91b5952',
    },
  ],
  episodes: [
    {
      title: 'Ingeniería de contexto: el bug casi nunca está en el prompt',
      date: '2026-12-20',
      duration: '9:29',
      summary:
        'Episodio especial: qué es la ingeniería de contexto, el presupuesto de atención, el context rot y por qué recuperar justo a tiempo gana a meterlo todo en el prompt.',
      audio:
        'https://muse.ai/podcasts/media/1547313028458746/c47866cc-0eec-4121-8f14-51e0b91b5952/ep-caee2a4d-a9e8-421e-91f1-a9e4621b7a3a.mp3',
      cover: '/cover.webp',
    },
    {
      title: 'Resumen tech de la semana: agentes locales, identidad efímera y el susto de Keycloak',
      date: '2026-12-20',
      duration: '9:29',
      summary:
        'Agentes que corren en local, identidad efímera para CI y el CVE de Keycloak que obligó a parchear: la semana en diez minutos.',
      audio:
        'https://muse.ai/podcasts/media/1547313028458746/c47866cc-0eec-4121-8f14-51e0b91b5952/ep-06891882-755f-4b00-974a-acd0fcc3170b.mp3',
      cover: '/cover-ep1.webp',
    },
  ],
};
