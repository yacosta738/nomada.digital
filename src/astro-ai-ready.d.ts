// astro-ai-ready no publica tipos; declaración mínima de la integración.
declare module "astro-ai-ready" {
	import type { AstroIntegration } from "astro";

	interface AiReadyOptions {
		title?: string;
		description?: string;
		details?: string;
		sections?: { title: string; match: string | RegExp; optional?: boolean }[];
		exclude?: (string | RegExp)[];
		full?: boolean;
		maxFullChars?: number;
		overwrite?: boolean;
		markdownPages?: boolean;
		linkMarkdown?: boolean;
	}

	export default function aiReady(options?: AiReadyOptions): AstroIntegration;
}
