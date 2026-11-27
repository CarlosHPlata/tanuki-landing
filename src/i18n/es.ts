// Spanish is the default language and the shape every other dictionary must match.
// `title` fields are rendered as HTML; everything else is plain text.
const es = {
	place: {
		town: "La Nucía",
		province: "Alicante",
		country: "España"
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
		scrollDown: "Bajar"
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
		title: "Somos <span class=\"text-accent\">Tanuki</span>",
		p1: "En el folclore japonés, el tanuki es un cambiaformas: un embaucador que muda de piel a su antojo. Ese es nuestro oficio. Tomamos la historia que nos traes y le damos una piel nueva, línea a línea.",
		p2: "Nuestro estudio en La Nucía es un refugio para la expresión personal. Cada línea, cada sombra y cada gota de tinta dan fe de nuestra obsesión por un oficio que es para siempre.",
		years: "Años tatuando",
		artists: "Artistas residentes",
		pieces: "Piezas curadas"
	},
	where: {
		studio: "Estudio",
		hours: "Horario",
		weekdays: "Mar–Vie",
		saturday: "Sáb",
		appointment: "Con cita previa",
		directions: "Cómo llegar"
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
		title: "Tres formas<br />de llevarlo",
		items: {
			anime: {
				name: "Anime",
				text: "Personajes y escenas de las series con las que creciste. Línea limpia, color fiel y viñetas compuestas para encajar en el cuerpo.",
				link: "Ver trabajos de anime"
			},
			neotraditional: {
				name: "Neo tradicional",
				text: "Contornos gruesos, color saturado y un poco de Vice City en cada pieza. Tigres, rosas, dagas y tanukis, subidos a neón.",
				link: "Ver trabajos neo tradicionales"
			},
			otherworks: {
				name: "Otros trabajos",
				text: "Todo lo que no cabe en una etiqueta: blackwork, línea fina, lettering e ideas únicas. Trae el concepto y encontraremos el estilo que mejor lo lleve.",
				link: "Ver otros trabajos"
			}
		}
	},
	process: {
		title: "De la idea<br />a la <span class=\"sunset-text\">piel</span>",
		steps: [
			{
				title: "Consulta",
				text: "Envíanos tu idea, la zona y tus referencias. Respondemos en [RESPONSE TIME] para hablar de tamaño, estilo y presupuesto."
			},
			{
				title: "Diseño",
				text: "Tu artista dibuja una pieza original para tu cuerpo. Una señal de [DEPOSIT] reserva tu fecha."
			},
			{
				title: "Sesión",
				text: "Plantilla, últimos ajustes y, después, tinta. Los trabajos grandes se reparten en varias sesiones para que cures entre una y otra."
			},
			{
				title: "Curación",
				text: "Te vas con las instrucciones de cuidado y una revisión de retoque gratuita en [TOUCH-UP WINDOW]."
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
		nowBooking: "Agenda abierta",
		social: "Redes sociales"
	}
};

export type Dict = typeof es;
export default es;
