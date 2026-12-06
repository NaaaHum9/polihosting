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
