'use strict';
const $ = selector => document.querySelector(selector);
const $$ = selector => Array.from(document.querySelectorAll(selector));
const icon = id => `<svg aria-hidden="true"><use href="#${id}"/></svg>`;
const photo = id => 'img/' + id + '.webp';

function choices(selector, select) {
  const options = $$(selector);
  options.forEach((button, index) => {
    button.addEventListener('click', () => {
      options.forEach(item => item.setAttribute('aria-pressed', item === button));
      select(index);
    });
  });
}

// Navegación y luces de la portada
const header = $('header');
const menu = $('#menu');
function toggleMenu(open) {
  header.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', open);
  menu.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
}
menu.onclick = () => toggleMenu(!header.classList.contains('open'));
document.addEventListener('click', e => {
  if (!menu.contains(e.target)) toggleMenu(false);
});
header.addEventListener('focusout', e => {
  if (e.relatedTarget && !header.contains(e.relatedTarget)) toggleMenu(false);
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && header.classList.contains('open')) {
    toggleMenu(false);
    menu.focus();
  }
});
const links = $$('nav a');
const sections = $$('main section, footer');
function locationChanged() {
  header.classList.toggle('solid', scrollY > 50);
  let current = sections.filter(el => el.getBoundingClientRect().top <= innerHeight * .35).pop();
  if (scrollY + innerHeight >= document.documentElement.scrollHeight - 3) current = $('footer');
  for (const link of links) {
    if (link.hash === '#' + current?.id) link.setAttribute('aria-current','location');
    else link.removeAttribute('aria-current');
  }
}
window.addEventListener('scroll', locationChanged, {passive:true});
window.addEventListener('resize', locationChanged);
window.addEventListener('load', locationChanged);
choices('.lights button', index => document.body.dataset.light = index);
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  for (let n = 0; n < 62; n++) {
    const fleck = document.createElement('i');
    const size = .6 + Math.random() * 1.65;
    fleck.style.cssText = `width:${size}px;height:${size}px;left:${32+Math.random()*65}%;--t:${10+Math.random()*18}s;--delay:${-Math.random()*27}s`;
    $('.dust').append(fleck);
  }
}

// Visor común para fotos, carteles y programas
const viewer = $('#viewer');
let sequence = [], position = 0;
function view(items, index = 0) {
  sequence = items;
  position = index;
  showPhoto();
  if (!viewer.open) viewer.showModal();
}
function showPhoto(step = 0) {
  position = (position + step + sequence.length) % sequence.length;
  const [id,caption] = sequence[position];
  const image = $('.screen img');
  image.onload = () => image.style.setProperty('--width', Math.min(1500, Math.max(300, image.naturalWidth * 1.65)) + 'px');
  image.src = photo(id);
  image.alt = caption;
  const multiple = sequence.length > 1;
  $$('.viewbar button').forEach(button => button.hidden = !multiple);
  $('.viewbar p').innerHTML = caption + (multiple ? `<span>${position+1} / ${sequence.length}</span>` : '');
}
$('#viewer .prev').onclick = () => showPhoto(-1);
$('#viewer .next').onclick = () => showPhoto(1);
viewer.onkeydown = event => {
  if (event.key === 'ArrowLeft') showPhoto(-1);
  if (event.key === 'ArrowRight') showPhoto(1);
};
let touch;
viewer.addEventListener('touchstart', e => touch = e.touches[0].clientX, {passive:true});
viewer.addEventListener('touchend', e => {
  const dx = touch - e.changedTouches[0].clientX;
  if (Math.abs(dx) > 48) showPhoto(Math.sign(dx));
});
for (const dialog of $$('dialog')) {
  dialog.querySelector('.close').onclick = () => dialog.close();
  dialog.addEventListener('click', e => {
    if (e.target.matches('.screen')) dialog.close();
    if (e.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (dialog === viewer || e.clientX < rect.left || e.clientX > rect.right ||
      e.clientY < rect.top || e.clientY > rect.bottom) dialog.close();
  });
}

function media(item) {
  return ['audio','video'].map(type => item[type]
    ? `<${type} controls preload="none" aria-label="${item.titulo}" src="${item[type]}"></${type}>`
    : '').join('');
}
document.addEventListener('play', e => {
  $$('audio,video').forEach(player => { if (player !== e.target) player.pause(); });
},true);

// Enlaces a los catálogos originales
const youtubeURL = id => 'https://www.youtube.com/watch?v=' + id;
const spotifyURL = path => 'https://open.spotify.com/' + path;
const newTab = 'target="_blank" rel="noopener noreferrer"';
function external(href, glyph, label, title, css = 'source') {
  return `<a class="${css}" href="${href}" ${newTab} aria-label="${label} · ${title} (nueva pestaña)">${icon(glyph)}${label}</a>`;
}
// La sala comparte una sola pantalla entre fichas, repertorio y videoteca.
const sala = $('#sala');
const screenHost = $('#sala-media');
const catalogue = Object.values(videos);
const filmKeys = new Map(Object.entries(videos).map(([key,row]) => [row[0], key]));
const fileFor = (type,key) => {
  const path = archivosLocales[type][key];
  return typeof path === 'string' && path.startsWith('media/') ? path : '';
};
const isLocalVideo = id => fileFor('video', filmKeys.get(id));
const playsHere = id => Boolean(isLocalVideo(id) || salaYouTube.has(filmKeys.get(id)));

function videoAttributes(id) {
  return playsHere(id) ? `data-film="${id}" aria-haspopup="dialog"` : newTab;
}

function filmLink(row, label) {
  const [id,title] = row;
  const action = playsHere(id) ? 'Ver aquí' : 'Ver en YouTube en otra pestaña';
  return `<a class="source" href="${youtubeURL(id)}" ${videoAttributes(id)}
    aria-label="${action} · ${title} · ${label}">${icon(playsHere(id) ? 'play' : 'youtube')}${label}</a>`;
}

function playFilm(id) {
  const film = catalogue.find(row => row[0] === id);
  if (!film || !playsHere(id)) return;
  const [,title,genre,detail] = film;
  const group = catalogue.filter(row => row[2] === genre && playsHere(row[0]));
  const index = group.indexOf(film);
  $$('audio,video').forEach(player => player.pause());
  screenHost.replaceChildren();
  $('#sala-type').textContent = genre;
  $('#sala-title').textContent = title;
  $('#sala-detail').textContent = detail;
  $('#sala-original').href = youtubeURL(id);
  $('.sala-nav').hidden = group.length < 2;
  $('#sala-position').textContent = (index + 1) + ' / ' + group.length;
  const step = delta => playFilm(group[(index + group.length + delta) % group.length][0]);
  $('.sala-nav .prev').onclick = () => step(-1);
  $('.sala-nav .next').onclick = () => step(1);
  if (!sala.open) sala.showModal();

  const path = isLocalVideo(id);
  if (path) {
    const player = document.createElement('video');
    player.src = path;
    player.controls = player.playsInline = player.autoplay = true;
    player.setAttribute('aria-label',title);
    screenHost.append(player);
  } else {
    const frame = document.createElement('iframe');
    frame.title = title + ' · ' + detail;
    frame.allowFullscreen = true;
    frame.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    frame.referrerPolicy = 'strict-origin-when-cross-origin';
    frame.src = 'https://www.youtube-nocookie.com/embed/' + id + '?playsinline=1&rel=0&autoplay=1';
    screenHost.append(frame);
  }
  sala.scrollTop = 0;
}
document.addEventListener('click', event => {
  const link = event.target.closest('a[data-film]');
  if (!link || event.defaultPrevented || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  playFilm(link.dataset.film);
});
sala.addEventListener('close', () => screenHost.replaceChildren());

function trackPlayer(title) {
  const path = fileFor('audio',title);
  return path ? media({titulo:title,audio:path}) : '';
}


function listen(item) {
  const links = [];
  if (item.servicio || item.spotify) links.push(external(spotifyURL(item.servicio || 'track/' + item.spotify),'spotify','Spotify',item.titulo));
  if (item.youtube) links.push(external(youtubeURL(item.youtube),'youtube','YouTube',item.titulo));
  if (item.apple) links.push(external(item.apple,'note','Apple Music',item.titulo));
  if (item.directo) links.push(external(youtubeURL(videos[item.directo][0]),'youtube','En directo',item.titulo));
  return links.length ? '<div class="listen">' + links.join('') + '</div>' : '';
}
function theatreLinks(title) {
  const group = escenas[title.split(' (')[0]];
  if (!group) return '';
  return '<div class="scenes">' + group.map(([key,caption]) =>
    filmLink(videos[key],caption)
  ).join('') + '</div>';
}


// Cartelera
function playImages(item) {
  return [[item.cartel,'Cartel · ' + item.titulo],
    ...(item.fotos || []).map(id => [id, item.titulo + ' · Archivo teatral'])];
}
function showPoster(item) {
  const frame = $('.play-art');
  frame.style.setProperty('--poster', 'url(' + photo(item.cartel) + ')');
  frame.innerHTML = `<button class="art-button" aria-label="Ampliar cartel de ${item.titulo}"><img src="${photo(item.cartel)}" alt="Cartel de ${item.titulo}">${icon('zoom')}</button>`;
  frame.firstElementChild.onclick = () => view(playImages(item));
}
function selectPlay(index) {
  $$('.play').forEach((row,i) => {
    const button = row.querySelector('h3 button');
    const open = i === index && button.getAttribute('aria-expanded') !== 'true';
    button.setAttribute('aria-expanded', open);
    row.querySelector('.play-text').hidden = !open;
    if (!open) row.querySelectorAll('audio,video').forEach(p => p.pause());
  });
  showPoster(obras[index]);
}
obras.forEach((item, index) => {
  const row = document.createElement('article');
  row.className = 'play';
  row.innerHTML = `<h3><button aria-controls="obra-${index}" aria-expanded="false">
    <small>${item.fecha}</small>${item.titulo}${icon('plus')}</button></h3>
    <div class="play-text" id="obra-${index}" hidden>
      <button class="mobile-poster" aria-label="Ampliar cartel"><img src="${photo(item.cartel)}" alt="Cartel de ${item.titulo}"></button>
      <p>${item.texto}</p><p>${item.detalle}</p>
      <button class="document">${item.fotos ? 'Ver cartel y archivo' : 'Ver cartel'}</button>
      ${theatreLinks(item.titulo)}${media(item)}
    </div>`;
  row.querySelector('h3 button').onclick = event => {
    const button = event.currentTarget;
    selectPlay(index);
    if (button.getBoundingClientRect().top < header.offsetHeight) button.scrollIntoView({block:'start'});
  };
  row.querySelectorAll('.play-text button').forEach(button => button.onclick = () => view(playImages(item)));
  $('#play-list').append(row);
});
selectPlay(0);

const library = $('#library');
const search = $('#library input[type="search"]');
const withVideo = $('.only-video input');
const normalize = str => str.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f’']/g,'');
function findTitles() {
  const query = normalize(search.value.trim());
  const matches = repertorio.filter(title => normalize(title).includes(query) && (!withVideo.checked || escenas[title.split(' (')[0]]));
  $('#results').textContent = matches.length === 0 ? 'Sin coincidencias. Prueba con otra palabra.' :
    matches.length + (matches.length === 1 ? ' título' : ' títulos');
  $('#library ul').innerHTML = matches.map(title => '<li>' + title + theatreLinks(title) + '</li>').join('');
}
search.oninput = findTitles;
withVideo.onchange = findTitles;
$('#all-plays').onclick = () => {
  search.value = '';
  withVideo.checked = false;
  findTitles();
  library.showModal();
  library.scrollTop = 0;
};

// Discografía
$('#albums').innerHTML = discos.map(item =>
  `<button aria-pressed="false"><img src="${photo(item.portada)}" alt="">${item.titulo}${icon('star')}</button>`).join('');

function showAlbum(index) {
  const item = {...discos[index], ...publicaciones[discos[index].titulo]};
  const cover = `<img src="${photo(item.portada)}" alt="Portada de ${item.titulo}">`;
  const record = item.servicio
    ? `<a class="sleeve" href="${spotifyURL(item.servicio)}" ${newTab} aria-label="Escuchar ${item.titulo} en Spotify (nueva pestaña)">${cover}<span>${icon('spotify')} Escuchar</span></a>`
    : `<div class="sleeve">${cover}</div>`;
  $('#deck').innerHTML = `${record}
    <h3>${item.titulo}</h3>
    <div class="record-info">${item.info || 'Pokhara · Archivo discográfico'}</div>
    <p>${item.texto}</p>${listen(item)}
    ${item.fotos ? '<button class="document">Ver cartel de presentación</button>' : ''}
    ${media(item)}${!item.temas && !item.audio ? trackPlayer(item.titulo) : ''}`;
  if (item.fotos) $('#deck .document').onclick = () => view(item.fotos.map(id => [id,item.titulo]));
  $('#tracks').innerHTML = item.temas ? `
    <h4>Canciones de <i>${item.titulo}</i></h4>
    <ol>${item.temas.map(([titulo, spotify, youtube]) =>
      `<li><span>${titulo}</span>${listen({titulo,spotify,youtube})}${trackPlayer(titulo)}</li>`
    ).join('')}</ol>` : '';
}
choices('#albums button', index => {
  showAlbum(index);
  if (matchMedia('(max-width:620px)').matches || $('#deck').getBoundingClientRect().top < 0)
    $('#deck').scrollIntoView({block:'start'});
});
$('#albums button').setAttribute('aria-pressed','true');
showAlbum(0);
$('#songs').innerHTML = canciones.map(item =>
  `<div><h3>${item.titulo}</h3><p>${item.texto}</p>${listen(item)}${media(item)}${!item.audio ? trackPlayer(item.titulo) : ''}</div>`).join('');
$('.other').ontoggle = event => {
  if (!event.target.open) document.querySelectorAll('#songs audio,#songs video').forEach(player => player.pause());
};

// Sala de proyección. Si una miniatura no carga, queda la imagen local del archivo.
const genres = ['Teatro', 'Televisión y coloquios', 'Videoclips', 'Directos'];
const thumbnail = ([id,,,,fallback]) =>
  `<span class="still" style="background-image:url('${photo(fallback)}')"><img src="https://i.ytimg.com/vi/${id}/hqdefault.jpg" alt="" referrerpolicy="no-referrer"></span>`;
document.addEventListener('error', event => {
  if (event.target.matches?.('.still img')) event.target.hidden = true;
}, true);
function showFilm([id, title, genre, detail, fallback]) {
  $('#feature').innerHTML = `
    <a class="projection" href="${youtubeURL(id)}" ${videoAttributes(id)} aria-label="Ver ${title} · ${detail} ${playsHere(id) ? 'en el portfolio' : 'en YouTube (nueva pestaña)'}">
      ${thumbnail([id,title,genre,detail,fallback])}
      <span class="spot">${icon(playsHere(id) ? 'play' : 'youtube')}</span>
      <span class="screen-info"><span>${genre}</span><strong>${title}</strong></span>
    </a>
    <div class="film-caption"><p>${detail}</p>
       ${filmLink([id,title],playsHere(id) ? 'Reproducir aquí' : 'Ver en YouTube')}
    </div>`;
}
function showGenre(index) {
  const list = catalogue.filter(row => row[2] === genres[index]);
  const queue = $('#queue');
  queue.innerHTML = list.map((row,i) =>
    `<button aria-pressed="${i===0}" aria-controls="feature">${thumbnail(row)}
        <span>${row[1]}<small>${row[3]}</small></span>${icon('star')}</button>`
  ).join('');
  queue.scrollTop = 0;
  queue.scrollLeft = 0;
  let selected = 0;
  function chooseFilm(i) {
    selected = (i + list.length) % list.length;
    showFilm(list[selected]);
    $('#film-count').textContent = (selected + 1) + ' / ' + list.length;
    const current = queue.children[selected];
    const left = current.offsetLeft;
    const top = current.offsetTop;
    if (matchMedia('(max-width:800px)').matches) {
      queue.scrollLeft = left;
    } else if (top < queue.scrollTop || top + current.offsetHeight > queue.scrollTop + queue.clientHeight) {
      queue.scrollTop = top - (queue.clientHeight - current.offsetHeight) / 2;
    }
  }
  choices('#queue button', chooseFilm);
  function step(delta) {
    queue.children[(selected + delta + list.length) % list.length].click();
  }
  $('.paging .prev').onclick = () => step(-1);
  $('.paging .next').onclick = () => step(1);
  chooseFilm(0);
}
$('#genres').innerHTML = genres.map((label,i) =>
  `<button aria-pressed="${!i}">${label}</button>`).join('');
choices('#genres button', showGenre);
showGenre(0);
$('#appearances').innerHTML = ['sgae1','sgae2','badalona','realidadesTV','sabrinaTV','exit'].map(key => {
  const row = videos[key];
  return `<a href="${youtubeURL(row[0])}" ${videoAttributes(row[0])} aria-label="Ver ${row[1]} · ${row[3]} ${playsHere(row[0]) ? 'en el portfolio' : 'en YouTube (nueva pestaña)'}">
    ${thumbnail(row)}<span>${row[1]}<small>${row[3]}</small></span>${icon(playsHere(row[0]) ? 'play' : 'youtube')}</a>`;
}).join('');


// Galería
let filtered = [], count = 0;
function addPhotos() {
  const max = Math.min(count + 6, filtered.length);
  for (let i = count; i < max; i++) {
    const [id,caption] = filtered[i];
    const button = document.createElement('button');
    button.innerHTML = `<img alt="${caption}" src="${photo(id)}">${icon('zoom')}`;
    button.onclick = () => view(filtered, i);
    $('#photos').append(button);
  }
  count = max;
  $('#more').hidden = count === filtered.length;
}
function filterPhotos(index) {
  count = 0;
  $('#photos').replaceChildren();
  filtered = galeria.filter(row => !index || row[1] === ['Todas','Teatro','Música'][index]).map(([id,,caption]) => [id,caption]);
  addPhotos();
}
choices('#filters button',filterPhotos);
filterPhotos(0);
$('#more').onclick = () => {
  const first = count;
  addPhotos();
  $('#photos').children[first].focus({preventScroll:true});
};
