// Menú en celular
const menuBtn = document.querySelector('.menu-btn');
const menu = document.getElementById('menu');
menuBtn.addEventListener('click', () => {
  const abierto = menu.classList.toggle('abierto');
  menuBtn.setAttribute('aria-expanded', abierto);
});
menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  menu.classList.remove('abierto');
  menuBtn.setAttribute('aria-expanded', false);
}));

// Pestañas de los BIA
document.querySelectorAll('.pestanas').forEach(grupo => {
  const botones = grupo.querySelectorAll('[role="tab"]');
  botones.forEach(btn => btn.addEventListener('click', () => {
    botones.forEach(b => {
      const activo = b === btn;
      b.setAttribute('aria-selected', activo);
      const panel = document.getElementById(b.dataset.tab);
      panel.hidden = !activo;
      // Carga el PDF solo cuando se abre su pestaña
      if (activo) panel.querySelectorAll('object[data-src]').forEach(o => {
        o.data = o.dataset.src;
        o.removeAttribute('data-src');
      });
    });
  }));
});

// Resaltar la sección visible en el menú
const enlaces = [...menu.querySelectorAll('a:not(.logo)')];
const observador = new IntersectionObserver(entradas => {
  entradas.forEach(e => {
    if (e.isIntersecting) {
      enlaces.forEach(a => a.classList.toggle('activo', a.getAttribute('href') === '#' + e.target.id));
    }
  });
}, { rootMargin: '-40% 0px -55% 0px' });
document.querySelectorAll('main section').forEach(s => observador.observe(s));

// Barra de progreso y botón "volver arriba"
const barra = document.querySelector('.progreso');
const arriba = document.querySelector('.arriba');
function alDesplazar() {
  const h = document.documentElement;
  const avance = h.scrollTop / (h.scrollHeight - h.clientHeight || 1);
  barra.style.width = (avance * 100) + '%';
  arriba.classList.toggle('visible', h.scrollTop > 600);
}
window.addEventListener('scroll', alDesplazar, { passive: true });
arriba.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
alDesplazar();

// ===== Carpetas: mostrar una a la vez y navegar con el hash =====
const carpetas = [...document.querySelectorAll('.carpeta')];
const pestanasC = [...document.querySelectorAll('.pc')];
const grupos = [...document.querySelectorAll('.sidebar a.grupo')];
const migas = document.querySelector('.migas');

function carpetaDe(id) {
  const el = id && document.getElementById(id);
  if (!el) return null;
  return el.classList.contains('carpeta') ? el : el.closest('.carpeta');
}

function abrir(id, desplazar) {
  const destino = carpetaDe(id) || carpetas[0];
  carpetas.forEach(c => c.classList.toggle('activa', c === destino));
  pestanasC.forEach(p => {
    const activa = p.dataset.carpeta === destino.id;
    p.classList.toggle('activa', activa);
    if (activa) p.setAttribute('aria-current', 'page'); else p.removeAttribute('aria-current');
    if (activa) p.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  });
  grupos.forEach(g => g.classList.toggle('abierta', g.getAttribute('href') === '#' + destino.id));

  // Migas de pan
  const el = document.getElementById(id);
  let html = '<a href="#inicio">Inicio</a>';
  if (destino.id !== 'inicio') {
    html += ` <i>/</i> <a href="#${destino.id}">${destino.dataset.num} · ${destino.dataset.titulo}</a>`;
    if (el && el.tagName === 'SECTION') html += ` <i>/</i> <b>${el.querySelector('h2').textContent}</b>`;
    else html = html.replace(/<a href="#parte[^>]*>(.*?)<\/a>$/, '<b>$1</b>');
  } else html = '<b>Inicio</b>';
  migas.innerHTML = html;

  document.title = (destino.id === 'inicio' ? '' : destino.dataset.titulo + ' · ') + 'PoliHosting · Gobierno de TI';
  if (desplazar) {
    if (el && el !== destino && el.tagName === 'SECTION') el.scrollIntoView();
    else window.scrollTo(0, 0);
  }
  alDesplazar();
}

function alCambiarHash() {
  const id = decodeURIComponent(location.hash.slice(1)) || 'inicio';
  document.documentElement.style.scrollBehavior = 'auto';
  abrir(id, true);
  document.documentElement.style.scrollBehavior = '';
}
window.addEventListener('hashchange', alCambiarHash);
alCambiarHash();
