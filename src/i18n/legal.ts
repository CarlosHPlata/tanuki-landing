import type { Locale } from "@/i18n";
import { LEGAL, PHONE, PHONE_HREF } from "@/lib/site";

// The legal page exists in Spanish (binding) and English. Valencian readers get Spanish, the rest English.
export const legalLocales = ["es", "en"] as const satisfies Locale[];
export type LegalLocale = (typeof legalLocales)[number];
export const legalLocaleFor = (locale: Locale): LegalLocale => (locale === "es" || locale === "va" ? "es" : "en");
export const legalPath = (locale: Locale) => (legalLocaleFor(locale) === "es" ? "/legal/" : "/en/legal/");

const mail = `<a href="mailto:${LEGAL.email}">${LEGAL.email}</a>`;
const phone = `<a href="${PHONE_HREF}">${PHONE}</a>`;
const ext = (href: string, text: string) => `<a href="${href}" target="_blank" rel="noopener">${text}</a>`;

type Section = { id: string; heading: string; html: string };
type LegalCopy = { title: string; description: string; updated: string; back: string; otherLang: string; contents: string; sections: Section[] };

export const legal: Record<LegalLocale, LegalCopy> = {
	es: {
		title: "Aviso legal y privacidad",
		description: "Aviso legal, política de privacidad y política de cookies de Tanuki Tattoo Studio, La Nucía.",
		updated: "Última actualización: 29 de noviembre de 2026",
		back: "Volver al inicio",
		otherLang: "English",
		contents: "En esta página",
		sections: [
			{
				id: "aviso",
				heading: "Aviso legal",
				html: `
<p>En cumplimiento del artículo 10 de la Ley 34/2002, de servicios de la sociedad de la información y de comercio electrónico (LSSI-CE), estos son los datos del titular de este sitio web:</p>
<ul>
	<li><strong>Titular:</strong> ${LEGAL.owner}</li>
	<li><strong>Nombre comercial:</strong> Tanuki Tattoo Studio</li>
	<li><strong>Domicilio:</strong> ${LEGAL.address}</li>
	<li><strong>Teléfono:</strong> ${phone}</li>
	<li><strong>Correo electrónico:</strong> ${mail}</li>
</ul>
<h3>Uso del sitio</h3>
<p>Este sitio presenta el estudio y su trabajo. No se venden productos ni servicios en línea: las citas, los presupuestos y las condiciones de cada trabajo se acuerdan directamente con el estudio.</p>
<h3>Propiedad intelectual</h3>
<p>Los diseños, fotografías, textos, logotipos y demás contenidos de este sitio pertenecen a su titular o se usan con permiso. No se permite reproducirlos, distribuirlos ni modificarlos sin autorización por escrito.</p>
<h3>Enlaces externos</h3>
<p>Este sitio enlaza a Instagram y a Google Maps. El titular no es responsable de los contenidos ni de las prácticas de privacidad de esos servicios.</p>
<h3>Legislación aplicable</h3>
<p>Este aviso se rige por la legislación española.</p>`,
			},
			{
				id: "privacidad",
				heading: "Política de privacidad",
				html: `
<h3>Responsable del tratamiento</h3>
<p>${LEGAL.owner} (Tanuki Tattoo Studio), ${LEGAL.address}. Contacto: ${mail}.</p>
<h3>Qué datos tratamos y para qué</h3>
<ul>
	<li><strong>Navegación.</strong> Este sitio no tiene formularios, cuentas, analítica ni publicidad. El proveedor de alojamiento, Vercel Inc., registra datos técnicos como la dirección IP para servir las páginas y proteger el sitio. Base legal: interés legítimo en mantener el sitio seguro y en funcionamiento (art. 6.1.f RGPD).</li>
	<li><strong>Contacto y reservas.</strong> Si nos escribes por Instagram o nos llamas, usamos los datos que nos facilites (nombre, forma de contacto, idea del tatuaje, imágenes de referencia) para responderte y gestionar tu cita. Base legal: aplicación de medidas precontractuales a petición tuya (art. 6.1.b RGPD). Instagram es un servicio de Meta Platforms con su propia política de privacidad.</li>
	<li><strong>Mapa.</strong> El mapa de Google solo se carga si pulsas «Cargar mapa». En ese momento Google recibe tu dirección IP y puede usar cookies según su propia ${ext("https://policies.google.com/privacy", "política de privacidad")}. Base legal: tu consentimiento (art. 6.1.a RGPD), que das al pulsar el botón.</li>
</ul>
<p>La información de salud y el consentimiento informado que se recogen en el estudio antes de tatuar se tratan aparte; se te informa de ello al firmarlos.</p>
<h3>Conservación</h3>
<p>Los mensajes de contacto se conservan mientras hagan falta para atender tu solicitud y, después, durante los plazos que exija la ley. Los registros técnicos del alojamiento se conservan durante el periodo breve que fija el proveedor.</p>
<h3>Destinatarios y transferencias internacionales</h3>
<p>No cedemos tus datos a terceros salvo obligación legal. Vercel, Meta y Google pueden tratar datos fuera del Espacio Económico Europeo con las garantías que prevé el RGPD, como el Marco de Privacidad de Datos UE-EE. UU. o las cláusulas contractuales tipo de la Comisión Europea.</p>
<h3>Tus derechos</h3>
<p>Puedes ejercer tus derechos de acceso, rectificación, supresión, oposición, limitación del tratamiento y portabilidad escribiendo a ${mail}. Si crees que no se han respetado, puedes presentar una reclamación ante la Agencia Española de Protección de Datos (${ext("https://www.aepd.es", "aepd.es")}).</p>`,
			},
			{
				id: "cookies",
				heading: "Política de cookies",
				html: `
<p>Este sitio no usa cookies propias ni de terceros y no guarda nada en tu navegador: no hay analítica, publicidad ni seguimiento. Por eso no te pedimos que aceptes cookies al entrar.</p>
<p>La única excepción es el mapa de Google. No se carga hasta que pulsas «Cargar mapa», y solo a partir de ese momento Google puede instalar sus propias cookies. Si no lo cargas, no se instala ninguna. Puedes ver cómo las usa Google en ${ext("https://policies.google.com/technologies/cookies", "policies.google.com")} y borrarlas desde la configuración de tu navegador.</p>`,
			},
		],
	},
	en: {
		title: "Legal notice & privacy",
		description: "Legal notice, privacy policy and cookie policy of Tanuki Tattoo Studio, La Nucía.",
		updated: "Last updated: 29 November 2026",
		back: "Back to home",
		otherLang: "Español",
		contents: "On this page",
		sections: [
			{
				id: "aviso",
				heading: "Legal notice",
				html: `
<p>As required by article 10 of Spanish Law 34/2002 on information society services and e-commerce (LSSI-CE), these are the details of the owner of this website:</p>
<ul>
	<li><strong>Owner:</strong> ${LEGAL.owner}</li>
	<li><strong>Trading name:</strong> Tanuki Tattoo Studio</li>
	<li><strong>Address:</strong> ${LEGAL.address}</li>
	<li><strong>Phone:</strong> ${phone}</li>
	<li><strong>Email:</strong> ${mail}</li>
</ul>
<h3>Use of this site</h3>
<p>This site presents the studio and its work. Nothing is sold online: appointments, quotes and the terms of each piece are agreed directly with the studio.</p>
<h3>Intellectual property</h3>
<p>The designs, photos, texts, logos and other content on this site belong to the owner or are used with permission. They may not be copied, distributed or modified without written permission.</p>
<h3>External links</h3>
<p>This site links to Instagram and Google Maps. The owner is not responsible for the content or privacy practices of those services.</p>
<h3>Governing law</h3>
<p>This notice is governed by Spanish law. If this English version differs from the Spanish one, the Spanish version prevails.</p>`,
			},
			{
				id: "privacidad",
				heading: "Privacy policy",
				html: `
<h3>Data controller</h3>
<p>${LEGAL.owner} (Tanuki Tattoo Studio), ${LEGAL.address}. Contact: ${mail}.</p>
<h3>What data we process and why</h3>
<ul>
	<li><strong>Browsing.</strong> This site has no forms, accounts, analytics or advertising. Our hosting provider, Vercel Inc., logs technical data such as your IP address to serve the pages and protect the site. Legal basis: legitimate interest in keeping the site secure and running (art. 6.1.f GDPR).</li>
	<li><strong>Contact and bookings.</strong> If you message us on Instagram or call us, we use the details you give us (name, contact details, tattoo idea, reference images) to reply and manage your appointment. Legal basis: steps taken at your request before entering into a contract (art. 6.1.b GDPR). Instagram is a Meta Platforms service with its own privacy policy.</li>
	<li><strong>Map.</strong> The Google map only loads if you press “Load map”. Google then receives your IP address and may set cookies under its own ${ext("https://policies.google.com/privacy", "privacy policy")}. Legal basis: your consent (art. 6.1.a GDPR), given by pressing the button.</li>
</ul>
<p>Health information and informed consent collected at the studio before tattooing are handled separately; you are informed about them when you sign.</p>
<h3>Retention</h3>
<p>Contact messages are kept for as long as needed to handle your request and then for the periods the law requires. Hosting logs are kept for the short period set by the provider.</p>
<h3>Recipients and international transfers</h3>
<p>We do not share your data with third parties unless the law requires it. Vercel, Meta and Google may process data outside the European Economic Area under the safeguards the GDPR provides, such as the EU-US Data Privacy Framework or the European Commission's standard contractual clauses.</p>
<h3>Your rights</h3>
<p>You can exercise your rights of access, rectification, erasure, objection, restriction and portability by writing to ${mail}. If you believe they have not been respected, you can complain to the Spanish Data Protection Agency (${ext("https://www.aepd.es", "aepd.es")}) or the authority in your own country.</p>`,
			},
			{
				id: "cookies",
				heading: "Cookie policy",
				html: `
<p>This site uses no cookies of its own or from third parties and stores nothing in your browser: no analytics, advertising or tracking. That is why you are not asked to accept cookies when you arrive.</p>
<p>The only exception is the Google map. It does not load until you press “Load map”, and only then can Google set its own cookies. If you don't load it, none are set. See how Google uses them at ${ext("https://policies.google.com/technologies/cookies", "policies.google.com")} and delete them in your browser settings.</p>`,
			},
		],
	},
};
