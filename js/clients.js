// Clientes: paneles que se expanden, cada uno con una escena animada en canvas.
(function(){
  const stage = document.getElementById('clientStage');
  if (!stage) return;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const wide = matchMedia('(min-width:1001px)');
  const panels = [...stage.querySelectorAll('.cl-panel')];
  const logos = [...document.querySelectorAll('.cl-logos button')];
  const pauseBtn = document.getElementById('clientPause');
  const W = 1000, H = 600, HOLD = 9000, TAU = Math.PI * 2;
  const VIOLET = '#a594ff', CYAN = '#22d3ee', SOFT = '#7c5cff', RED = '#ff5d7a';
  let active = 0, elapsed = 0, paused = reduce, hover = false, visible = false, last = 0, clock = 2.6, raf = 0;

  // Oscilografía trifásica: cada tanto entra una falla y queda enmarcada
  function fault(c, t){
    const mid = [85, 165, 245], cols = [VIOLET, CYAN, SOFT], P = 900, x0 = P - (t * 110) % P;
    c.strokeStyle = 'rgba(255,255,255,.06)'; c.lineWidth = 1;
    for (let x = -(t * 110) % 52; x < W; x += 52){ c.beginPath(); c.moveTo(x, 0); c.lineTo(x, 330); c.stroke(); }
    const amp = (x, k) => {
      let a = 20;
      for (const f of [x0 - P, x0]){ const d = x - f; if (d > 0 && d < 190) a += [42, 9, 16][k] * Math.exp(-d / 80) * Math.min(1, d / 10); }
      return a;
    };
    mid.forEach((m, k) => {
      c.beginPath();
      for (let x = 0; x <= W; x += 2){
        const y = m + Math.sin((x + t * 110) * .062 + k * TAU / 3) * amp(x, k);
        x ? c.lineTo(x, y) : c.moveTo(x, y);
      }
      c.strokeStyle = cols[k]; c.lineWidth = 2.2; c.shadowColor = cols[k]; c.shadowBlur = 12; c.stroke();
    });
    c.shadowBlur = 0;
    for (const f of [x0 - P, x0]){
      const on = Math.max(0, Math.min(1, (W * .72 - f) / 60));
      if (!on || f < -240) continue;
      c.globalAlpha = on; c.fillStyle = 'rgba(255,93,122,.10)'; c.fillRect(f - 12, 18, 200, 290);
      c.strokeStyle = RED; c.lineWidth = 2;
      for (const [x, y, dx, dy] of [[f-12,18,1,1],[f+188,18,-1,1],[f-12,308,1,-1],[f+188,308,-1,-1]]){
        c.beginPath(); c.moveTo(x + 22*dx, y); c.lineTo(x, y); c.lineTo(x, y + 22*dy); c.stroke();
      }
      c.globalAlpha = 1;
    }
  }

  // Unifilar: la energía baja por los alimentadores y un interruptor abre y cierra
  function scada(c, t){
    const feeders = [260, 380, 500, 620, 740], cyc = Math.floor(t / 4), openAt = t % 4 < 2.2 ? (cyc * 2 + 1) % 5 : -1;
    const line = (x1, y1, x2, y2, col, w) => { c.strokeStyle = col; c.lineWidth = w; c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke(); };
    const flow = (x, y1, y2, off) => {
      for (let i = 0; i < 3; i++){
        const y = y1 + ((t * 60 + off + i * (y2 - y1) / 3) % (y2 - y1));
        c.fillStyle = '#fff'; c.shadowColor = CYAN; c.shadowBlur = 12; c.beginPath(); c.arc(x, y, 2.6, 0, TAU); c.fill(); c.shadowBlur = 0;
      }
    };
    const breaker = (x, y, open) => {
      c.fillStyle = open ? '#0a0b18' : CYAN; c.strokeStyle = open ? RED : CYAN; c.lineWidth = 2;
      c.shadowColor = open ? RED : CYAN; c.shadowBlur = 14; c.fillRect(x - 9, y - 9, 18, 18); c.strokeRect(x - 9, y - 9, 18, 18); c.shadowBlur = 0;
    };
    line(0, 40, W, 40, VIOLET, 5);
    for (const x of [380, 620]){
      line(x, 40, x, 98, VIOLET, 2); line(x, 146, x, 190, CYAN, 2); flow(x, 44, 98, x);
      c.lineWidth = 2.5;
      c.strokeStyle = VIOLET; c.beginPath(); c.arc(x, 113, 16, 0, TAU); c.stroke();
      c.strokeStyle = CYAN; c.beginPath(); c.arc(x, 131, 16, 0, TAU); c.stroke();
      breaker(x, 70, false);
    }
    line(0, 190, W, 190, CYAN, 5);
    feeders.forEach((x, i) => {
      const open = i === openAt;
      line(x, 190, x, 225, CYAN, 2); line(x, 225, x, 320, open ? 'rgba(255,255,255,.14)' : CYAN, 2);
      if (!open) flow(x, 236, 320, i * 17);
      breaker(x, 225, open);
      c.fillStyle = open ? 'rgba(255,255,255,.2)' : CYAN; c.beginPath(); c.moveTo(x - 7, 318); c.lineTo(x + 7, 318); c.lineTo(x, 330); c.fill();
    });
  }

  // Globo con rutas de comercio
  const dots = Array.from({length: 620}, (_, i) => {
    const y = 1 - 2 * (i + .5) / 620, r = Math.sqrt(1 - y * y), a = i * 2.39996;
    return [Math.cos(a) * r, y, Math.sin(a) * r];
  });
  const routes = [[40, 300], [120, 420], [210, 380], [90, 250], [330, 480], [260, 150]];
  function globe(c, t){
    const R = 165, cx = W / 2, cy = 190, a = t * .22, ca = Math.cos(a), sa = Math.sin(a);
    const proj = ([x, y, z], k = 1) => [cx + (x * ca + z * sa) * R * k, cy + y * R * k, (z * ca - x * sa) * k];
    const g = c.createRadialGradient(cx - 50, cy - 60, 10, cx, cy, R * 1.25);
    g.addColorStop(0, 'rgba(90,110,255,.30)'); g.addColorStop(.75, 'rgba(42,58,208,.12)'); g.addColorStop(1, 'rgba(42,58,208,0)');
    c.fillStyle = g; c.beginPath(); c.arc(cx, cy, R * 1.25, 0, TAU); c.fill();
    for (const d of dots){
      const [x, y, z] = proj(d);
      c.fillStyle = `rgba(165,175,255,${z > 0 ? .25 + z * .65 : .08})`; c.beginPath(); c.arc(x, y, z > 0 ? 1.7 : 1.1, 0, TAU); c.fill();
    }
    routes.forEach(([p, q], i) => {
      const A = dots[p], B = dots[q], N = 36, pts = [];
      for (let s = 0; s <= N; s++){
        const k = s / N, v = A.map((n, j) => n + (B[j] - n) * k), l = Math.hypot(...v) || 1;
        pts.push(proj(v.map(n => n / l), 1 + Math.sin(k * Math.PI) * .22));
      }
      const head = ((t * .28 + i * .19) % 1.3) * N;
      for (let s = 1; s <= N; s++){
        if (pts[s][2] < 0) continue;
        const d = head - s, lit = d > 0 && d < 12 ? 1 - d / 12 : 0;
        c.strokeStyle = lit ? CYAN : VIOLET; c.globalAlpha = .22 + lit * .78; c.lineWidth = 1.2 + lit * 1.6;
        c.beginPath(); c.moveTo(pts[s-1][0], pts[s-1][1]); c.lineTo(pts[s][0], pts[s][1]); c.stroke();
      }
      c.globalAlpha = 1;
    });
  }

  const SCENES = {fault, scada, globe}, dpr = Math.min(devicePixelRatio || 1, 2);
  const views = panels.map(p => {
    const cv = p.querySelector('canvas'); cv.width = W * dpr; cv.height = H * dpr;
    const c = cv.getContext('2d'); c.lineJoin = c.lineCap = 'round';
    return {c, draw: SCENES[p.dataset.scene]};
  });
  const paint = () => views.forEach(({c, draw}) => { c.setTransform(dpr, 0, 0, dpr, 0, 0); c.clearRect(0, 0, W, H); draw(c, clock); });

  function sync(){
    panels.forEach((p, i) => {
      const on = i === active;
      p.classList.toggle('on', on);
      p.querySelector('.cl-open').setAttribute('aria-expanded', on);
      p.style.setProperty('--p', on ? elapsed / HOLD : 0);
    });
    logos.forEach(b => b.classList.toggle('on', b.dataset.client === panels[active].dataset.client));
  }
  function go(i){ if (i !== active){ active = i; elapsed = 0; sync(); } }
  function setPaused(v){ paused = v; pauseBtn.classList.toggle('paused', v); pauseBtn.setAttribute('aria-pressed', v); }

  panels.forEach((p, i) => {
    p.querySelector('.cl-open').addEventListener('click', () => { go(i); setPaused(true); });
    p.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse' && wide.matches) go(i); });
  });
  logos.forEach(b => b.addEventListener('click', () => {
    const i = panels.findIndex(p => p.dataset.client === b.dataset.client);
    go(i); setPaused(true);
    if (!wide.matches) stage.scrollTo({left: panels[i].offsetLeft - stage.offsetLeft - 16, behavior: reduce ? 'auto' : 'smooth'});
  }));
  pauseBtn.addEventListener('click', () => setPaused(!paused));
  stage.addEventListener('pointerenter', () => hover = true);
  stage.addEventListener('pointerleave', () => hover = false);
  // En celular se deslizan: el activo es el panel más cercano al centro
  stage.addEventListener('scroll', () => {
    if (wide.matches) return;
    const mid = stage.getBoundingClientRect().left + stage.clientWidth / 2;
    const dist = p => { const r = p.getBoundingClientRect(); return Math.abs(r.left + r.width / 2 - mid); };
    go(panels.reduce((b, p, i) => dist(p) < dist(panels[b]) ? i : b, 0));
  }, {passive: true});

  function tick(now){
    raf = 0;
    if (!visible) return;
    const dt = Math.min(now - (last || now), 60); last = now;
    if (!paused){
      clock += dt / 1000; paint();
      if (wide.matches && !hover && !stage.contains(document.activeElement)){
        elapsed += dt;
        if (elapsed >= HOLD) go((active + 1) % panels.length);
        panels[active].style.setProperty('--p', elapsed / HOLD);
      }
    }
    raf = requestAnimationFrame(tick);
  }
  setPaused(paused); sync(); paint();
  new IntersectionObserver(([e]) => {
    visible = e.isIntersecting; last = 0;
    if (visible && !raf) raf = requestAnimationFrame(tick);
  }).observe(stage);
})();
