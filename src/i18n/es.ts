// Spanish is the default language and the shape every other dictionary must match.
// `title` fields are rendered as HTML; everything else is plain text.
const es = {
	seo: {
		title: "Tanuki Tattoo Studio · Tatuajes en La Nucía, Alicante",
		description: "Estudio de tatuajes en La Nucía (Alicante) de Nahuel Caviglia: anime, neo tradicional japonés y color. Diseños originales y flash. Reserva por Instagram."
	},
	place: {
		town: "La Nucía",
		province: "Alicante",
		country: "España",
		street: "Carrer Alacant, 2B · 03530"
	},
	nav: {
		who: "Quiénes somos",
		where: "Dónde estamos",
		works: "Trabajos",
		styles: "Estilos",
		process: "Proceso",
		flash: "Flash"
	},
	header: {
		findStudio: "Cómo llegar al estudio",
		openMenu: "Abrir menú",
		language: "Idioma",
		scrollDown: "Bajar",
		skip: "Saltar al contenido"
	},
	menu: {
		label: "Menú del sitio",
		main: "Principal",
		close: "Cerrar menú"
	},
	book: {
		short: "Reservar",
		instagram: "Reserva por Instagram",
		now: "Reserva ya",
		nowInstagram: "Reserva ya por Instagram"
	},
	who: {
		title: "Hola, mi nombre es <span class=\"text-accent\">Nahuel Caviglia</span>",
		p1: "En el folclore japonés, el tanuki es un cambiaformas que cambia cuando quiere. Ese es también mi oficio: tomo la historia que me traes y le doy una piel nueva, línea a línea, con cuidado y una pizca de picardía.",
		p2: "Tatúo desde hace más de diez años y la cultura japonesa me acompaña desde el principio. Empecé en Argentina y desde entonces he tatuado en América y Europa, como artista invitado en estudios de Barcelona, Madrid, Estocolmo e Inglaterra y en varias convenciones de tatuaje. Tanuki es mi estudio en La Nucía, abierto desde febrero de 2026: anime, neo tradicional japonés y color.",
		years: "Años tatuando",
		artists: "Artista residente",
		pieces: "Trabajos creados"
	},
	where: {
		studio: "Estudio",
		hours: "Horario",
		weekdays: "Lun–Vie",
		weekdayHours: "10:00–13:00 · 17:00–20:00",
		saturday: "Sáb",
		saturdayHours: "10:00–13:00",
		note: "Los horarios pueden variar, consulta el mapa antes de venir.",
		appointment: "Sesiones según agenda, cualquier día",
		directions: "Cómo llegar",
		mapTitle: "Mapa: Tanuki Tattoo Studio en La Nucía",
		mapLoad: "Cargar mapa",
		mapNotice: "El mapa lo sirve Google, que recibirá tu IP y puede usar cookies.",
		mapPolicy: "Más información"
	},
	works: {
		eyebrow: "Trabajos seleccionados",
		title: "Curados y<br />frescos",
		railTitle: "Curados y frescos",
		filterAria: "Filtrar trabajos por estilo",
		all: "Todos",
		piece: "pieza",
		pieces: "piezas",
		fresh: "Fresco",
		healed: "Curado",
		placement: "Zona",
		artist: "Artista",
		photo: "Foto",
		prev: "Pieza anterior",
		next: "Pieza siguiente",
		close: "Cerrar"
	},
	styles: {
		title: "Tres estilos<br />para llevarlo",
		items: {
			anime: {
				name: "Anime",
				text: "Personajes y escenas de las series con las que creciste, con línea limpia, color fiel y composiciones pensadas para encajar en el cuerpo.",
				link: "Ver trabajos de anime"
			},
			neotraditional: {
				name: "Neo tradicional",
				text: "Contornos marcados, color intenso y motivos clásicos japoneses como tanuki, koi, tigres o peonías, llevados un poco más allá de la tradición.",
				link: "Ver trabajos neo tradicionales"
			},
			otherworks: {
				name: "Otros trabajos",
				text: "Todo lo que no cabe en una etiqueta: piezas a color, ideas propias y lo que tengas en mente. Trae el concepto y encontraremos el estilo que mejor lo lleve.",
				link: "Ver otros trabajos"
			}
		}
	},
	process: {
		title: "De la idea<br />a la <span class=\"sunset-text\">piel</span>",
		steps: [
			{
				title: "Consulta",
				text: "Envíame tu idea, la zona y tus referencias. Respondo en menos de 5 horas para hablar de tamaño, estilo y presupuesto."
			},
			{
				title: "Diseño",
				text: "Dibujo una pieza original pensada para tu cuerpo. Una señal de la mitad del precio reserva tu fecha. El precio depende del tamaño, la zona, el diseño y la complejidad, así que cada presupuesto es personal."
			},
			{
				title: "Sesión",
				text: "Plantilla, últimos ajustes y, después, tinta. Las piezas grandes se reparten en varias sesiones para que la piel pueda curar entre una y otra."
			},
			{
				title: "Curación",
				text: "Te vas con instrucciones de cuidado para que tu pieza cure bien y se mantenga viva."
			}
		]
	},
	flash: {
		title: "Listos<br />para tatuar",
		intro: "Diseños ya dibujados que se tatúan una sola vez. Reserva uno y es tuyo; después se retira.",
		claimed: "Reservado",
		items: [
			"Maneki tanuki",
			"Koi",
			"Hannya",
			"Peonía",
			"La gran ola",
			"Serpiente y daga",
			"Grulla",
			"Máscara oni"
		]
	},
	outro: {
		headline: "Tu próxima pieza<br />empieza aquí",
		nowBooking: "Agenda abierta",
		social: "Redes sociales",
		legal: "Aviso legal y privacidad"
	}
};

export type Dict = typeof es;
export default es;
