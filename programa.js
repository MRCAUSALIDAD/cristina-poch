// Archivo audiovisual. Los identificadores apuntan a las publicaciones originales.
// Cada vídeo pertenece a una sección y puede aparecer también en una ficha.
const videos = {
  desierta: ['GQrFhaj8BT0', 'Desierta', 'Videoclips', 'Cristina Poch', 57],
  paz: ['lnOmsU9_ynk', 'Paz', 'Videoclips', 'Letra y melodía de Cristina Poch · Música de Alex Culla', 44],
  joseina: ['TfS3GuveCE4', 'Joseina', 'Videoclips', 'Pokhara', 47],
  berlin: ['3IK_2wT6y6k', 'No está muy lejos Berlín', 'Videoclips', 'Canal cris poch', 1],
  sabrinaMusica: ['T5a7mooHo0c', 'El adiós de Sabrina', 'Videoclips', 'Tema de la obra', 30],
  pazNFP: ['UVv2gAXrvu4', 'Paz', 'Videoclips', 'Non Face Persons · Canción contra las guerras', 59],
  discontinuas: ['OYf0bQat1iI', 'Canciones discontinuas', 'Directos', 'Presentación en directo · Non Face Persons', 46],
  exit: ['P3FUi_Oz32k', 'Cristina Poch en EXIT', 'Directos', 'TV3', 49],
  joseinaLive: ['xaAR0AuUVbs', 'Joseina', 'Directos', 'Pokhara en directo', 50],
  aire: ['go8mtx5KSrg', 'Aire', 'Directos', 'TV3', 49],
  aposta: ['pFoSCwtlHHg', 'L’aposta', 'Teatro', 'Tráiler · Poks', 37],
  apostaBreve: ['WQK-Y1ZQ1Yk', 'L’aposta', 'Teatro', 'Avance · Poks', 37],
  sabrina: ['t3LAmq8woAM', 'El adiós de Sabrina', 'Teatro', 'Poks · Sala Porta 4', 30],
  alfonso: ['jAtIpj9zG1o', 'Los cuernos de Alfonso', 'Teatro', 'Tráiler · Teatreneu', 41],
  realidades: ['ACup_Sq3L4Q', 'Realidades', 'Teatro', 'Tráiler · Pokhara Teatral', 42],
  terrat: ['AerRB7hV6Kg', 'Una nit un terrat', 'Teatro', 'Tráiler', 43],
  locos: ['9XYH83Y81Fo', 'Locos', 'Teatro', 'Tráiler · Pokhara Teatral', 10],
  promesa: ['C1TOQO9hh0M', 'La promesa', 'Teatro', 'Tráiler · Pokhara Teatral', 11],
  momentos: ['S2C_a9UMV6M', 'Momentos', 'Teatro', 'Tráiler · Pokhara Teatral', 14],
  park: ['VpkzO8N3lxE', '97 Park Avenue', 'Teatro', 'Adaptación de escenas', 15],
  mafia: ['oZomAX-imNk', 'Hijos de la mafia', 'Teatro', 'Fragmento', 16],
  hotel: ['3VZE4Yy-Azo', 'Hotel Serenata', 'Teatro', 'Adaptación de escenas', 17],
  sgae1: ['JGmvfXHoY7s', 'Coloquio de la SGAE', 'Televisión y coloquios', 'Encuentro con la autora · Primera parte', 35],
  sgae2: ['E3DkV7sBxXo', 'Coloquio de la SGAE', 'Televisión y coloquios', 'Encuentro con la autora · Segunda parte', 36],
  badalona: ['ukRNSZE_iWY', 'Pokhara en TV Badalona', 'Televisión y coloquios', 'Archivo de televisión', 10],
  realidadesTV: ['Nt87zNJUcLU', 'Realidades', 'Televisión y coloquios', 'Pokhara en TV Badalona', 42],
  sabrinaTV: ['OjTfGkw5SWM', 'El adiós de Sabrina', 'Televisión y coloquios', 'Pruebas de directo · BTV', 30]
};

const escenas = {
  'L’aposta': [['aposta','Tráiler'], ['apostaBreve','Avance']],
  'El adiós de Sabrina': [['sabrina','La obra'], ['sabrinaMusica','Tema musical'], ['sabrinaTV','BTV']],
  'Los cuernos de Alfonso': [['alfonso','Tráiler']],
  'Realidades': [['realidades','Tráiler'], ['realidadesTV','TV Badalona']],
  'Una nit un terrat': [['terrat','Tráiler']],
  'Locos': [['locos','Tráiler']],
  'La promesa o Hijos de la mafia': [['promesa','Tráiler'], ['mafia','Fragmento']],
  'Momentos': [['momentos','Tráiler']],
  '97 Park Avenue': [['park','Fragmento']],
  'Hotel Serenata': [['hotel','Fragmento']],
  'Canciones discontinuas': [['discontinuas','Directo']]
};

// Título, identificador de Spotify, identificador de YouTube (opcional).
const publicaciones = {
  'Vuela': {
    servicio: 'album/3O6fPHqF8vQfHQt7gVaE01', apple: 'https://music.apple.com/us/album/vuela-ep/1587730725',
    info: 'Cristina Poch · EP · 2021',
    temas: [
      ['Vuela','4xMRfdBwWr85OU9R09hSwX','wDxUbd0XUts'],
      ['Todo mi ser','1V2reDTURMHlZjwoCuMetz','wvT8oTBp8hU'],
      ['En mí','0ARrGT6FLxyUugyZAZJwrj','Hvyg7ukK6uA'],
      ['Que nos volvamos a ver','3nL0dY1IEBXxzQGZInC49O','mIR2EBHp0A8']
    ]
  },
  'Canciones discontinuas': {
    servicio: 'album/2CNgMKQSPnf6XFncAilpkR', directo: 'discontinuas',
    info: 'Non Face Persons · Álbum · 2018',
    temas: [
      ['Vivo por ti','2ndcW7CwMHi40TowQICZ83'],
      ['El sol brillará','2yC1Wf9PhzinG14vdudTyJ'],
      ['No creas que te vas','5gdJY3mTKbd1LOAfk6r2i4'],
      ['Nosotros dos','4DjaltLML5E0jpetDRUXka'],
      ['No sabemos nada','0BhdOpdOco9r3Ye6gxUmzk'],
      ['Pensando en quererte','4gYIYEfYHbbWd6GtHPf8Kt'],
      ['Soy','1K9E3ISsrlPOKtiWwlG625','JRfMJ3VjzD8'],
      ['Mujer pública','5le7hcY8VH8XR3buP5RHxy'],
      ['El blues del Dry Martini','7MDj4Gfe4zQ3G78xoRCd5T'],
      ['Tot es mou','0n2jMf3i7GWlpqabflXUTo']
    ]
  },
  'Ya estoy de vuelta': {
    servicio: 'track/1xrBLsu1cgbTvlfxb7ahHQ', youtube: 'Ai0cz_8rudQ', info: 'Non Face Persons · Sencillo'
  }
};

// Archivos propios de la artista, cuando estén disponibles en la carpeta media.
// En audio se usa el título de la canción. En vídeo, la clave de la entrada de videos.
const archivosLocales = {audio: {}, video: {}};

// Selección de teatro, entrevistas y coloquios para la sala.
const salaYouTube = new Set([
  'aposta', 'apostaBreve', 'sabrina', 'alfonso', 'realidades', 'terrat',
  'locos', 'promesa', 'momentos', 'park', 'mafia', 'hotel',
  'sgae1', 'sgae2', 'badalona', 'realidadesTV', 'sabrinaTV'
]);
