import type { APIRoute } from "astro";
import { defaultLocale, localeCodes, localePath, locales, type Locale } from "@/i18n";
import { legalLocales } from "@/i18n/legal";
import { SITE_URL } from "@/lib/site";

// Each page once per language, listing all its translations so search engines link them.
const pages: { path: string; langs: Locale[] }[] = [
	{ path: "", langs: localeCodes },
	{ path: "legal/", langs: [...legalLocales] },
];

export const GET: APIRoute = ({ site }) => {
	const base = site?.href.replace(/\/$/, "") ?? SITE_URL;
	const urls = pages.flatMap(({ path, langs }) => {
		const href = (code: Locale) => base + localePath(code) + path;
		const alternates = [
			...langs.map((code) => `<xhtml:link rel="alternate" hreflang="${locales[code].hreflang}" href="${href(code)}"/>`),
			...(langs.includes(defaultLocale) ? [`<xhtml:link rel="alternate" hreflang="x-default" href="${href(defaultLocale)}"/>`] : []),
		].join("");
		return langs.map((code) => `<url><loc>${href(code)}</loc>${alternates}</url>`);
	});
	const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join("\n")}
</urlset>
`;
	return new Response(body, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
};
