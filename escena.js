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
$('.prev').onclick = () => showPhoto(-1);
$('.next').onclick = () => showPhoto(1);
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
      ${media(item)}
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
const search = $('#library input');
const normalize = str => str.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f’']/g,'');
function findTitles() {
  const query = normalize(search.value.trim());
  const matches = repertorio.filter(title => normalize(title).includes(query));
  $('#results').textContent = matches.length === 0 ? 'Sin coincidencias. Prueba con otra palabra.' :
    matches.length + (matches.length === 1 ? ' título' : ' títulos');
  $('#library ul').innerHTML = matches.map(title => '<li>' + title + '</li>').join('');
}
search.oninput = findTitles;
$('#all-plays').onclick = () => {
  search.value = '';
  findTitles();
  library.showModal();
  library.scrollTop = 0;
};

// Discografía
$('#albums').innerHTML = discos.map(item =>
  `<button aria-pressed="false"><img src="${photo(item.portada)}" alt="">${item.titulo}${icon('star')}</button>`).join('');
function showAlbum(index) {
  const item = discos[index];
  $('#deck').innerHTML = `<div class="sleeve"><img src="${photo(item.portada)}" alt="Portada de ${item.titulo}"></div>
    <h3>${item.titulo}</h3><p>${item.texto}</p>
    ${item.fotos ? '<button class="document">Ver cartel de presentación</button>' : ''}
    ${media(item)}`;
  if (item.fotos) $('#deck .document').onclick = () => view(item.fotos.map(id => [id,item.titulo]));
}
choices('#albums button', index => {
  showAlbum(index);
  if (matchMedia('(max-width:620px)').matches) $('#deck').scrollIntoView({block:'start'});
});
$('#albums button').setAttribute('aria-pressed','true');
showAlbum(0);
$('#songs').innerHTML = canciones.map(item =>
  `<div><h3>${item.titulo}</h3><p>${item.texto}</p>${media(item)}</div>`).join('');
$('.other').ontoggle = event => {
  if (!event.target.open) $$('#songs audio,#songs video').forEach(player => player.pause());
};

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
