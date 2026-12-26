// Archivo editorial. Las imágenes se identifican con el número del JPG de origen.
// Los campos "audio" y "video" son opcionales. Consulta la guía del paquete.
const obras = [
  {
    titulo: "El llarg dinar de Nadal", fecha: "2023–24", cartel: 7,
    texto: "Dirección de Cristina Poch para la compañía Secret de Sumari, a partir de la obra de Thornton Wilder.",
    detalle: "Funciones en el Centre Cívic Parc Sandaru de Barcelona en diciembre de 2023 y enero de 2024.",
    fotos: [9, 8, 2, 3, 4, 5, 6]
  },
  {
    titulo: "L’aposta", fecha: "2016–17", cartel: 37,
    texto: "La traición de un amigo desencadena la venganza de dos hermanos. Un thriller escrito y dirigido por Cristina Poch para la compañía Poks.",
    detalle: "Seleccionada para la Mostra de Teatre de Barcelona en 2016 y para la campaña «L’autor et convida» de la SGAE en 2017.",
    fotos: [32, 33, 35, 36]
  },
  {
    titulo: "El adiós de Sabrina", fecha: "2015", cartel: 30,
    texto: "«Una misión más allá de la razón». Una obra escrita y dirigida por Cristina Poch, con Santiago Rusiñol y Laura Ameijide.",
    detalle: "La compañía Poks la llevó a la sala Porta 4 de Barcelona. Seleccionada para la campaña «L’autor et convida» de la SGAE.",
    fotos: [31]
  },
  {
    titulo: "Los cuernos de Alfonso", fecha: "2010", cartel: 41,
    texto: "Comedia escrita y dirigida por Cristina Poch para Pokhara Teatral. Se representó en el Teatreneu de Barcelona.",
    detalle: "Primer premio a la mejor obra en el VII Concurso de Teatro Terraza Abierta de La Rioja y finalista en el certamen de teatro de Toledo."
  },
  {
    titulo: "Realidades", fecha: "2009", cartel: 42,
    texto: "«No sólo es una comedia…». Una producción de Pokhara Teatral con texto y dirección de Cristina Poch.",
    detalle: "Premio del público a la mejor obra y premio al mejor actor en el VI Concurso de Teatro Terraza Abierta de La Rioja."
  },
  {
    titulo: "Una nit un terrat", fecha: "2005", cartel: 43,
    texto: "Lectura dramatizada de un texto de Cristina Poch, dirigido por la propia autora en el marco del Projecte 8s Creadors.",
    detalle: "Selección de la Associació d’Actors i Directors Professionals de Catalunya (AADPC)."
  }
];

const repertorio = [
  "Gracias mamá", "Acid House (adaptación)", "Instantes (poético)", "Locos",
  "Leo se queda solo", "Acomiada’t de mi", "Henriette", "Un diumenge qualsevol",
  "La promesa o Hijos de la mafia", "Momentos (de amor, desamor y amistad)",
  "Un rato en una boda", "La musa del Geni", "La declaración (adaptación)",
  "97 Park Avenue (adaptación de escenas)", "L’entrevista", "Robot", "El cásting",
  "Ensayo general", "Elena para los miércoles (adaptación)", "La cena",
  "New York Hotel", "Mi padre viene a verme", "Amnesia", "Nunca es tarde", "Víctimas",
  "Las joyas de la familia", "Los versos de papá", "La cita de Bárbara", "Despídete de mí",
  "L’arribada de la Sílvia (lectura dramatizada)", "El interrogatorio", "El duelo (coautoría)",
  "Realidades", "Los cuernos de Alfonso", "Una nit un terrat (lectura dramatizada)",
  "La decisión de Ernesto", "Personatgets", "Hotel Serenata (adaptación de escenas)",
  "La presentació", "El secuestro", "El adiós de Sabrina", "Samuel", "Amigos",
  "L’aposta", "Una casa molt particular", "Quién eres tú", "Hostal La Parada",
  "Tres ases (adaptación)", "Secretos", "Canciones discontinuas (musical)",
  "El llarg dinar de Nadal (dirección)"
];

const discos = [
  {titulo: "Vuela", portada: 60, texto: "Un homenaje en cuatro canciones, publicadas por Audiovisuals de Sarrià el 29 de septiembre de 2021."},
  {titulo: "Canciones discontinuas", portada: 52, texto: "Cristina escribió las letras y las melodías, puso la voz y dirigió la presentación teatral del álbum. La música y la producción son de Alex Culla.", fotos:[54]},
  {titulo: "Ya estoy de vuelta", portada: 53, texto: "Una canción de Cristina Poch junto a Non Face Persons."},
  {titulo: "El paseo de las almas frágiles", portada: 57, texto: "Álbum de Cristina Poch con Pokhara. También forman parte de su discografía «Desierto», «Geni» y «Amor y duelo»."},
  {titulo: "En un mismo cielo", portada: 56, texto: "Un álbum de Cristina Poch en su etapa con Pokhara."}
];

const canciones = [
  {titulo:"El tren del mediodía", spotify:"4TBY0tdKTeG9eNlNJKLmFs", youtube:"gw5f0HYJJjM", texto:"Melodía y letra de Cristina Poch, música de Alex Culla y voz de Andrea Perrone."},
  {titulo:"¡Volveremos a abrazarnos!", texto:"Una colaboración con la cantautora Pepa Vives, autora de la letra. Cristina Poch compuso la música."},
  {titulo:"Canciones para Pepa Vives", texto:"«Todo desapareció», «Anyoro», «Ligada a tu piel», «No a mi lado», «Buscándote», «El amante», «No estoy», «Alas de sueños» y «Silenci»."},
  {titulo:"Paz", youtube:"UVv2gAXrvu4", texto:"Cristina Poch firma la melodía y la letra sobre la música de Alex Culla."},
  {titulo:"Momentos", spotify:"4oc4xT77sNryT0RyavL6kU", youtube:"G5uwEWzdvyk", texto:"Una colaboración con Non Face Persons."},
  {titulo:"Llega mi hora final", youtube:"jv1DMylsCLU", texto:"Composición de Cristina Poch y Alex Culla para Non Face Persons."},
  {titulo:"El rap de un sextiañero", texto:"Una canción del repertorio de Cristina Poch."}
];

// Número de imagen, sección, pie de foto.
const galeria = [
  [10, "Teatro", "Pokhara Teatral bajo la luz roja"],
  [44, "Música", "Cristina Poch a contraluz"],
  [9, "Teatro", "El equipo de El llarg dinar de Nadal"],
  [47, "Música", "Cristina Poch en concierto"],
  ["sala", "Teatro", "La sala antes del ensayo"],
  [1, "Música", "Bajo los focos · Fotografía original de la portada"],
  [15, "Teatro", "Pokhara Teatral · Saludo final"],
  [48, "Música", "Estrés · Retrato del grupo"],
  [46, "Música", "Vista del escenario desde el público"],
  [36, "Teatro", "Mostra de Teatre de Barcelona"],
  [45, "Música", "Cristina en el estudio"],
  [16, "Teatro", "Pokhara Teatral · Sobre las tablas"],
  [49, "Música", "Actuación en TV3"],
  [14, "Teatro", "Pokhara Teatral · La compañía en escena"],
  [50, "Música", "Voz y guitarras en directo"],
  [17, "Teatro", "Pokhara Teatral · Al final de la función"],
  [59, "Música", "La banda en directo"],
  [12, "Teatro", "Pokhara Teatral · Desde el patio de butacas"],
  [51, "Música", "Estrés · 1988"],
  [18, "Teatro", "Pokhara Teatral · Saludo al público"],
  [13, "Teatro", "Pokhara Teatral · Foto de compañía"],
  [11, "Teatro", "Pokhara Teatral · Dos momentos en escena"]
];
