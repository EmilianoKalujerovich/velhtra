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

  // Videos de soluciones: la miniatura abre el video en un visor (Esc o clic afuera para cerrar)
  let vbox = null;
  function closeVideo(){
    if (!vbox || vbox.hidden) return;
    const v = vbox.querySelector('video');
    v.pause(); v.removeAttribute('src'); v.load();
    vbox.classList.remove('open');
    vbox._hide = setTimeout(() => { vbox.hidden = true; }, 250);
    if (vbox._from) vbox._from.focus();
  }
  function openVideo(btn){
    if (!vbox) {
      vbox = document.createElement('div');
      vbox.className = 'vbox'; vbox.hidden = true;
      vbox.setAttribute('role', 'dialog'); vbox.setAttribute('aria-modal', 'true');
      vbox.innerHTML = '<div class="vbox-in"><button type="button" class="vbox-x" data-i18n-attr="aria-label:solvideo.close">×</button>'
        + '<video controls playsinline preload="auto"></video><p class="vbox-note" data-i18n="video.note"></p></div>';
      document.body.appendChild(vbox);
      vbox.addEventListener('click', e => { if (e.target === vbox || e.target.closest('.vbox-x')) closeVideo(); });
    }
    vbox.querySelector('.vbox-x').setAttribute('aria-label', i18n.t('solvideo.close'));
    vbox.querySelector('.vbox-note').innerHTML = i18n.t('video.note'); // en inglés avisa que el video es en español
    const v = vbox.querySelector('video');
    v.poster = btn.querySelector('img').src;
    v.src = btn.dataset.solVideo;
    vbox._from = btn;
    clearTimeout(vbox._hide); // si se abre otro video mientras el anterior termina de cerrarse
    vbox.hidden = false;
    requestAnimationFrame(() => vbox.classList.add('open'));
    vbox.querySelector('.vbox-x').focus();
    v.play().catch(() => {});
  }
  document.querySelectorAll('[data-sol-video]').forEach(b => b.addEventListener('click', () => openVideo(b)));
  addEventListener('keydown', e => { if (e.key === 'Escape') closeVideo(); });

  // Las tarjetas con video ocupan toda la fila; una tarjeta común que queda sola en su fila también
  function layoutSolo(){
    document.querySelectorAll('.cards.cols-2').forEach(g => {
      let col = 0, prev = null;
      g.querySelectorAll(':scope > .card').forEach(c => {
        c.classList.remove('sol-solo');
        if (c.hidden) return;
        if (c.classList.contains('sol-feat')) {
          if (col === 1 && prev) prev.classList.add('sol-solo');
          col = 0; prev = null; return;
        }
        col = 1 - col; prev = c;
      });
      if (col === 1 && prev && g.querySelector(':scope > .sol-feat')) prev.classList.add('sol-solo');
    });
  }
  layoutSolo();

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
      layoutSolo();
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
