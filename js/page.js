// Comportamiento común a todas las páginas: header, menú mobile, spotlight de tarjetas,
// revelado al scrollear y filtro del catálogo. Lo propio de la home (partículas, video,
// máquina de escribir) está en js/main.js.
(function(){
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const i18n = window.velhtraI18n;

  // Header al scrollear
  const hdr = document.getElementById('hdr');
  const onScrollHdr = () => hdr.classList.toggle('scrolled', scrollY > 20);
  addEventListener('scroll', onScrollHdr, {passive:true}); onScrollHdr();

  // Menú mobile
  const burger = document.getElementById('burger');
  const mobileMenu = document.getElementById('mobileMenu');
  function setMenu(open){
    burger.setAttribute('aria-expanded', open);
    burger.setAttribute('aria-label', i18n.t(open ? 'nav.close' : 'nav.menu'));
    hdr.classList.toggle('menu-open', open);
    if (open) mobileMenu.hidden = false;
    requestAnimationFrame(() => mobileMenu.classList.toggle('open', open));
    if (!open) setTimeout(() => { if (!hdr.classList.contains('menu-open')) mobileMenu.hidden = true; }, 250);
  }
  burger.addEventListener('click', () => setMenu(burger.getAttribute('aria-expanded') !== 'true'));
  mobileMenu.addEventListener('click', e => { if (e.target.closest('a, button')) setMenu(false); });
  addEventListener('keydown', e => { if (e.key === 'Escape' && hdr.classList.contains('menu-open')) setMenu(false); });
  addEventListener('resize', () => { if (innerWidth > 820 && hdr.classList.contains('menu-open')) setMenu(false); });
  i18n.onChange(() => setMenu(false));

  // Spotlight: el borde de las tarjetas sigue al mouse
  document.querySelectorAll('[data-spotlight]').forEach(grid => {
    grid.addEventListener('pointermove', e => {
      grid.querySelectorAll('.card').forEach(c => {
        const r = c.getBoundingClientRect(), x = (e.clientX - r.left) + 'px', y = (e.clientY - r.top) + 'px';
        c.style.setProperty('--x', x); c.style.setProperty('--y', y);
        c.firstElementChild.style.setProperty('--x', x); c.firstElementChild.style.setProperty('--y', y);
      });
    });
  });

  // Revelado + contadores
  function countUp(n){
    const to = +n.dataset.count;
    if (reduce) { n.textContent = to; return; }
    const t0 = performance.now(), dur = 1600;
    (function f(t){
      const p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 4);
      n.textContent = Math.round(to * e);
      if (p < 1) requestAnimationFrame(f);
    })(t0);
  }
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add('in');
    e.target.querySelectorAll('[data-count]').forEach(countUp);
    io.unobserve(e.target);
  }), {threshold:.15});
  document.querySelectorAll('.rv').forEach(n => io.observe(n));
  const reveal = el => { el.classList.add('in'); io.unobserve(el); };

  // Filtros del catálogo: rubro y tipo se combinan (?rubro=clinicas&tipo=crm también funciona como link directo)
  const grid = document.getElementById('solGrid');
  if (grid) {
    const chips = [...document.querySelectorAll('[data-filter-group]')];
    const indLink = document.getElementById('indLink');
    const state = {rubro: 'all', tipo: 'all'};
    function render(push){
      chips.forEach(c => {
        const on = state[c.dataset.filterGroup] === c.dataset.filter;
        c.classList.toggle('on', on);
        c.setAttribute('aria-pressed', on);
        if (on && c.dataset.filterGroup === 'rubro' && indLink) {
          indLink.hidden = !c.dataset.href;
          if (c.dataset.href) indLink.href = c.dataset.href;
        }
      });
      grid.querySelectorAll('.sol-group').forEach(group => {
        const typeOk = state.tipo === 'all' || group.dataset.group === state.tipo;
        let visible = 0;
        group.querySelectorAll('.card').forEach(card => {
          const tags = (card.dataset.ind || '').split(' ');
          const show = typeOk && (state.rubro === 'all' || tags.includes('*') || tags.includes(state.rubro));
          card.hidden = !show;
          if (show) { visible++; reveal(card); }
        });
        group.hidden = !visible;
        if (visible) group.querySelectorAll('.rv').forEach(reveal);
      });
      if (push) {
        const url = new URL(location.href);
        Object.keys(state).forEach(k => {
          if (state[k] === 'all') url.searchParams.delete(k); else url.searchParams.set(k, state[k]);
        });
        url.hash = '';
        history.replaceState(null, '', url);
      }
    }
    chips.forEach(c => c.addEventListener('click', () => { state[c.dataset.filterGroup] = c.dataset.filter; render(true); }));
    const params = new URLSearchParams(location.search);
    Object.keys(state).forEach(k => {
      const v = params.get(k);
      if (v && chips.some(c => c.dataset.filterGroup === k && c.dataset.filter === v)) state[k] = v;
    });
    if (state.rubro !== 'all' || state.tipo !== 'all') render(false);
  }

  // Al llegar con #solucion, la tarjeta se ve aunque la animación de revelado no haya corrido
  if (location.hash) {
    const target = document.getElementById(location.hash.slice(1));
    if (target && target.classList.contains('rv')) reveal(target);
  }

  i18n.apply();
})();
