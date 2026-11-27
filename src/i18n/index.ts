import es, { type Dict } from "./es";
import en from "./en";
import sv from "./sv";
import no from "./no";
import de from "./de";
import va from "./va";

export type { Dict };

// `lang` is the BCP 47 tag for the <html> element; the key is the URL segment and the code shown in the switcher.
export const locales = {
	es: { name: "Español", lang: "es", dict: es },
	en: { name: "English", lang: "en", dict: en },
	sv: { name: "Svenska", lang: "sv", dict: sv },
	no: { name: "Norsk", lang: "nb", dict: no },
	de: { name: "Deutsch", lang: "de", dict: de },
	va: { name: "Valencià", lang: "ca-valencia", dict: va },
} satisfies Record<string, { name: string; lang: string; dict: Dict }>;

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
