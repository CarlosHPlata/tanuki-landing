// Studio facts shared by the page, its metadata and the structured data.
export const SITE_URL = "https://tanukitattoostudio.com";
export const INSTAGRAM_URL = "https://www.instagram.com/tanuki_tattoostudio/";
export const MAPS_URL = "https://maps.app.goo.gl/wGctaT69Mh7QSnSFA";
export const PHONE = "+34 609 72 67 95";
export const PHONE_HREF = "tel:+34609726795";
// Legal identity for the legal notice (LSSI-CE art. 10). Fill in before going live.
// NOTE (2026-11-29): the NIF/NIE is left out on purpose for now, by the owner's decision, because the site
// sells nothing. LSSI-CE art. 10.1.a still asks for it on a site that promotes a business, so leaving it out
// is a minor infringement (art. 38.4, up to €30,000). Confirm with the gestor. To add it back: put a `nif`
// field here and a NIF/NIE line in both legal notices in src/i18n/legal.ts.
export const LEGAL = {
	owner: "Walter Nahuel Tello",
	email: "w.nahuelcaviglia@gmail.com",
	address: "Carrer Alacant, 2B, 03530 La Nucía (Alicante), España",
};
export const GEO = { latitude: 38.6139782, longitude: -0.1264436 };
