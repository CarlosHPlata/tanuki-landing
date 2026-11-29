import es, { type Dict } from "./es";
import en from "./en";
import sv from "./sv";
import no from "./no";
import de from "./de";
import va from "./va";

export type { Dict };

// `lang` is the BCP 47 tag for the <html> element; the key is the URL segment and the code shown in the switcher.
// `hreflang` is what search engines accept (language plus optional region only), `og` the Open Graph locale.
export const locales = {
	es: { name: "Español", lang: "es", hreflang: "es", og: "es_ES", dict: es },
	en: { name: "English", lang: "en", hreflang: "en", og: "en_GB", dict: en },
	sv: { name: "Svenska", lang: "sv", hreflang: "sv", og: "sv_SE", dict: sv },
	no: { name: "Norsk", lang: "nb", hreflang: "nb", og: "nb_NO", dict: no },
	de: { name: "Deutsch", lang: "de", hreflang: "de", og: "de_DE", dict: de },
	va: { name: "Valencià", lang: "ca-valencia", hreflang: "ca", og: "ca_ES", dict: va },
} satisfies Record<string, { name: string; lang: string; hreflang: string; og: string; dict: Dict }>;

export type Locale = keyof typeof locales;
export const defaultLocale: Locale = "es";
export const localeCodes = Object.keys(locales) as Locale[];

// The default language lives at the root; the others under their own segment.
export const localePath = (locale: Locale) => (locale === defaultLocale ? "/" : `/${locale}/`);

const isLocale = (value: unknown): value is Locale => typeof value === "string" && value in locales;

// Call with the Astro global from any page or component: the language comes from the route.
export function useI18n(astro: { params: Record<string, string | undefined> }) {
	const locale = isLocale(astro.params.lang) ? astro.params.lang : defaultLocale;
	return { locale, lang: locales[locale].lang, t: locales[locale].dict as Dict };
}
