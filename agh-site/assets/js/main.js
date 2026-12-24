/* AGH Heat Exchanger — interaction layer (no dependencies) */
(() => {
  'use strict';
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover:hover) and (pointer:fine)').matches;
  const root = document.documentElement;
  const WA = '918171782091';
  const MAIL = 'adeshguddu@aghheatexchanger.com';

  /* one rAF-throttled scroll loop shared by every effect */
  const scrollFns = [];
  let ticking = false;
  const onScroll = fn => scrollFns.push(fn);
  addEventListener('scroll', () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => { ticking = false; for (const f of scrollFns) f(); });
  }, { passive: true });

  /* ---------------- preloader ---------------- */
  function boot() {
    const loader = $('.loader');
    let seen = false;
    try { seen = sessionStorage.getItem('agh-seen') === '1'; } catch (e) {}
    if (!loader || seen || reduce) {
      if (loader) loader.remove();
      requestAnimationFrame(() => root.classList.add('ready'));
      return;
    }
    try { sessionStorage.setItem('agh-seen', '1'); } catch (e) {}
    const num = $('.loader__num', loader), bar = $('.loader__bar span', loader);
    const t0 = performance.now(), dur = 1300;
    const tick = (now) => {
      const p = Math.min(1, (now - t0) / dur);
      const e = 1 - Math.pow(1 - p, 3);
      num.textContent = String(Math.round(e * 35)).padStart(2, '0');
      bar.style.transform = `scaleX(${e})`;
      if (p < 1) requestAnimationFrame(tick);
      else {
        loader.classList.add('done');
        setTimeout(() => root.classList.add('ready'), 250);
        setTimeout(() => loader.remove(), 1200);
      }
    };
    requestAnimationFrame(tick);
  }

  /* ---------------- header / menu / progress ---------------- */
  function chrome() {
    const hdr = $('.hdr'), prog = $('.progress span');
    let last = scrollY;
    const hdrRun = () => {
      const y = scrollY;
      hdr && hdr.classList.toggle('scrolled', y > 30);
      if (hdr && !document.body.classList.contains('menu-open')) hdr.classList.toggle('hide', y > 500 && y > last + 4);
      if (hdr && y < last - 4) hdr.classList.remove('hide');
      last = y;
      const max = document.documentElement.scrollHeight - innerHeight;
      if (prog) prog.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
    };
    onScroll(hdrRun);
    hdrRun();
    const burger = $('.burger');
    if (burger) burger.addEventListener('click', () => {
      const open = document.body.classList.toggle('menu-open');
      burger.setAttribute('aria-expanded', open);
      $$('.mnav a').forEach((a, i) => (a.style.transitionDelay = open ? `${0.15 + i * 0.05}s` : '0s'));
    });
    $$('.mnav a').forEach(a => a.addEventListener('click', () => document.body.classList.remove('menu-open')));
    const y = $('#year'); if (y) y.textContent = new Date().getFullYear();
  }

  /* ---------------- cursor + magnetic ---------------- */
  function cursor() {
    if (!fine || reduce) return;
    const c = $('.cursor'), d = $('.cursor-dot');
    if (!c) return;
    let x = innerWidth / 2, y = innerHeight / 2, cx = x, cy = y;
    let looping = false;
    const loop = () => {
      cx += (x - cx) * 0.22; cy += (y - cy) * 0.22;
      c.style.transform = `translate3d(${cx}px,${cy}px,0)`;
      d.style.transform = `translate3d(${x}px,${y}px,0)`;
      if (Math.abs(x - cx) + Math.abs(y - cy) > 0.3) requestAnimationFrame(loop); else looping = false;
    };
    addEventListener('mousemove', e => {
      x = e.clientX; y = e.clientY;
      document.body.classList.add('has-cursor');
      if (!looping) { looping = true; requestAnimationFrame(loop); }
    }, { passive: true });
    document.addEventListener('mouseleave', () => document.body.classList.remove('has-cursor'));
    document.addEventListener('mouseover', e => {
      if (e.target.closest('a,button,summary,input,select,textarea,[data-hover]')) c.classList.add('is-hover');
    });
    document.addEventListener('mouseout', e => {
      if (e.target.closest('a,button,summary,input,select,textarea,[data-hover]')) c.classList.remove('is-hover');
    });
    $$('.btn').forEach(b => {
      b.addEventListener('mousemove', e => {
        const r = b.getBoundingClientRect();
        b.style.setProperty('--bx', `${(e.clientX - r.left - r.width / 2) * 0.25}px`);
        b.style.setProperty('--by', `${(e.clientY - r.top - r.height / 2) * 0.35}px`);
      });
      b.addEventListener('mouseleave', () => { b.style.setProperty('--bx', '0px'); b.style.setProperty('--by', '0px'); });
    });
  }

  /* ---------------- split text + reveal ---------------- */
  function reveal() {
    $$('[data-split]').forEach(el => {
      const words = el.textContent.trim().split(/\s+/);
      const grad = el.dataset.split; // optional word index list to colour
      const hi = grad ? grad.split(',').map(Number) : [];
      el.innerHTML = words.map((w, i) => `<span class="w"><span style="--i:${i}"${hi.includes(i) ? ' class="grad"' : ''}>${w}</span></span>`).join(' ');
      el.classList.add('split');
      el.setAttribute('aria-label', words.join(' '));
    });
    const items = $$('.rv,.rv-mask,.split,.gauge,[data-count],.tl');
    if (!('IntersectionObserver' in window) || reduce) { items.forEach(i => { i.classList.add('in'); if (i.dataset.count) countUp(i, true); }); gaugeAll(true); return; }
    const io = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (!en.isIntersecting) return;
        const t = en.target;
        t.classList.add('in');
        if (t.dataset.count) countUp(t);
        io.unobserve(t);
      });
    }, { rootMargin: '0px 0px -12% 0px', threshold: 0.05 });
    items.forEach(i => io.observe(i));
  }

  function countUp(el, instant) {
    const end = parseFloat(el.dataset.count), dec = (el.dataset.count.split('.')[1] || '').length;
    if (instant) { el.textContent = end.toLocaleString('en-IN', { minimumFractionDigits: dec }); return; }
    const t0 = performance.now(), dur = 2000;
    const step = now => {
      const p = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - p, 4);
      el.textContent = (end * e).toLocaleString('en-IN', { minimumFractionDigits: dec, maximumFractionDigits: dec });
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  function gaugeAll() {
    $$('.gauge').forEach(g => g.classList.add('in'));
  }

  /* ---------------- tilt + spotlight ---------------- */
  function tilt() {
    if (!fine) return;
    $$('[data-tilt]').forEach(el => {
      el.addEventListener('mousemove', e => {
        const r = el.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
        el.style.setProperty('--mx', `${px * 100}%`);
        el.style.setProperty('--my', `${py * 100}%`);
        if (!reduce && el.classList.contains('pcard')) {
          el.style.setProperty('--ry', `${(px - 0.5) * 8}deg`);
          el.style.setProperty('--rx', `${(0.5 - py) * 8}deg`);
        }
      });
      el.addEventListener('mouseleave', () => { el.style.setProperty('--rx', '0deg'); el.style.setProperty('--ry', '0deg'); });
    });
  }

  /* ---------------- parallax ---------------- */
  function parallax() {
    if (reduce) return;
    const els = $$('[data-parallax]');
    if (!els.length) return;
    const run = () => {
      els.forEach(el => {
        const r = el.parentElement.getBoundingClientRect();
        if (r.bottom < 0 || r.top > innerHeight) return;
        const p = (r.top + r.height / 2 - innerHeight / 2) / innerHeight;
        el.style.transform = `translate3d(0,${p * -parseFloat(el.dataset.parallax) * 100}px,0)`;
      });
    };
    onScroll(run);
    run();
  }

  /* ---------------- horizontal process ---------------- */
  function hscroll() {
    const sec = $('.hscroll');
    if (!sec) return;
    const track = $('.hscroll__track', sec), bar = $('.hscroll__bar span', sec), cnt = $('.hscroll__count b', sec);
    const steps = $$('.step', track);
    const mq = matchMedia('(max-width:860px)');
    let dist = 0;
    const size = () => {
      if (mq.matches || reduce) { sec.style.height = ''; track.style.transform = ''; return; }
      dist = track.scrollWidth - innerWidth + parseFloat(getComputedStyle(track).paddingLeft);
      sec.style.height = `${innerHeight + dist}px`;
      run();
    };
    const run = () => {
      if (mq.matches || reduce) return;
      const r = sec.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, -r.top / (sec.offsetHeight - innerHeight)));
      track.style.transform = `translate3d(${-p * dist}px,0,0)`;
      if (bar) bar.style.transform = `scaleX(${p})`;
      if (cnt) cnt.textContent = String(Math.min(steps.length, Math.floor(p * (steps.length - 1)) + 1)).padStart(2, '0');
    };
    addEventListener('resize', size);
    onScroll(run);
    addEventListener('load', size);
    size();
  }

  /* ---------------- timeline fill ---------------- */
  function timeline() {
    const tl = $('.tl'); if (!tl) return;
    const fill = $('.tl__fill', tl);
    const run = () => {
      const r = tl.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (innerHeight * 0.7 - r.top) / r.height));
      fill.style.height = `${p * (r.height - 16)}px`;
    };
    onScroll(run);
    run();
  }

  /* ---------------- thermal flow canvas ---------------- */
  function flow(canvas) {
    const ctx = canvas.getContext('2d');
    const lite = canvas.dataset.flow === 'lite';
    const HOT = [242, 106, 27], AMB = [245, 158, 11], VIO = [99, 102, 241], COLD = [14, 165, 233];
    let w, h, dpr, parts = [], running = false, visible = true, t = 0;
    const mouse = { x: -9999, y: -9999, on: false };
    const BUCKETS = 12, paths = Array.from({ length: BUCKETS }, () => []);
    const col = k => { // k: 1 hot → 0 cold
      let a, b, f;
      if (k > 0.66) { a = AMB; b = HOT; f = (k - 0.66) / 0.34; }
      else if (k > 0.33) { a = VIO; b = AMB; f = (k - 0.33) / 0.33; }
      else { a = COLD; b = VIO; f = k / 0.33; }
      return `rgb(${a[0] + (b[0] - a[0]) * f | 0},${a[1] + (b[1] - a[1]) * f | 0},${a[2] + (b[2] - a[2]) * f | 0})`;
    };
    const bucketCol = Array.from({ length: BUCKETS }, (_, b) => col((b + 0.5) / BUCKETS));
    const resize = () => {
      dpr = Math.min(devicePixelRatio || 1, 1.25);
      const r = canvas.getBoundingClientRect();
      w = r.width; h = r.height;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const small = w < 700;
      const n = Math.round(Math.min(lite ? (small ? 60 : 130) : (small ? 180 : 420), (w * h) / (lite ? 6000 : 2600)));
      parts = Array.from({ length: n }, () => spawn(true));
      ctx.fillStyle = '#f6f7fa'; ctx.fillRect(0, 0, w, h);
    };
    const spawn = (any) => ({
      x: any ? Math.random() * w : -10 - Math.random() * 60,
      y: Math.random() * h,
      v: 1 + Math.random() * 1.8,
      k: 1,
      s: Math.random() * 1.4 + 0.4,
    });
    const coilX0 = () => w * (lite ? 0.55 : 0.5), coilX1 = () => w * (lite ? 0.7 : 0.6);
    const drawCoil = () => {
      const x0 = coilX0(), x1 = coilX1();
      ctx.save();
      ctx.globalAlpha = 0.04;
      ctx.strokeStyle = '#0e1726'; ctx.lineWidth = 1;
      for (let x = x0; x <= x1; x += 7) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke(); }
      ctx.restore();
    };
    const frame = () => {
      if (!running) return;
      t += 0.004;
      ctx.globalCompositeOperation = 'source-over';
      ctx.fillStyle = lite ? 'rgba(246,247,250,0.14)' : 'rgba(246,247,250,0.1)';
      ctx.fillRect(0, 0, w, h);
      drawCoil();
      ctx.globalCompositeOperation = 'source-over';
      const x0 = coilX0(), x1 = coilX1();
      for (let b = 0; b < BUCKETS; b++) paths[b].length = 0;
      for (let i = 0; i < parts.length; i++) {
        const p = parts[i];
        const ang = Math.sin(p.x * 0.0035 + t * 2 + p.y * 0.006) * 0.55 + Math.cos(p.y * 0.004 - t) * 0.25;
        let vx = Math.cos(ang) * p.v * 1.4, vy = Math.sin(ang) * p.v;
        if (p.x > x0 && p.x < x1) { vx *= 0.55; vy *= 0.25; p.k = Math.max(0, p.k - 0.012 * p.v); }
        if (mouse.on) {
          const dx = p.x - mouse.x, dy = p.y - mouse.y, d2 = dx * dx + dy * dy;
          if (d2 < 22000) { const f = 1 - d2 / 22000; p.k = Math.min(1, p.k + f * 0.08); vx += dx * f * 0.04; vy += dy * f * 0.04; }
        }
        const ox = p.x, oy = p.y;
        p.x += vx; p.y += vy;
        paths[Math.min(BUCKETS - 1, (p.k * BUCKETS) | 0)].push(ox, oy, p.x, p.y);
        if (p.x > w + 10 || p.y < -20 || p.y > h + 20) parts[i] = spawn(false);
      }
      ctx.globalAlpha = lite ? 0.5 : 0.7;
      ctx.lineWidth = 1.5;
      for (let b = 0; b < BUCKETS; b++) {
        const a = paths[b]; if (!a.length) continue;
        ctx.strokeStyle = bucketCol[b];
        ctx.beginPath();
        for (let j = 0; j < a.length; j += 4) { ctx.moveTo(a[j], a[j + 1]); ctx.lineTo(a[j + 2], a[j + 3]); }
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
      requestAnimationFrame(frame);
    };
    const start = () => { if (!running && visible && !document.hidden) { running = true; requestAnimationFrame(frame); } };
    const stop = () => { running = false; };
    resize();
    if (reduce) { // static snapshot
      for (let s = 0; s < 160; s++) { running = true; t += 0.004; }
      running = false;
      for (let k = 0; k < 120; k++) { running = true; frame(); running = false; }
      return;
    }
    new IntersectionObserver(([e]) => { visible = e.isIntersecting; visible ? start() : stop(); }).observe(canvas);
    document.addEventListener('visibilitychange', () => (document.hidden ? stop() : start()));
    let rt; addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(resize, 200); });
    const host = canvas.parentElement;
    host.addEventListener('pointermove', e => { const r = canvas.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; mouse.on = true; }, { passive: true });
    host.addEventListener('pointerleave', () => { mouse.on = false; });
    start();
  }

  /* ---------------- coil configurator ---------------- */
  function configurator() {
    const box = $('#cfg'); if (!box) return;
    const st = { type: 'Cooling Coil', rows: 4, fpi: 12, od: '3/8"', fin: 'Aluminium', w: 900, h: 600 };
    const svg = $('#cfgSvg', box);
    const out = n => $(`[data-out="${n}"]`, box);
    $$('.chips', box).forEach(g => {
      g.addEventListener('click', e => {
        const b = e.target.closest('.chip'); if (!b) return;
        $$('.chip', g).forEach(c => c.setAttribute('aria-pressed', c === b));
        st[g.dataset.key] = b.dataset.v;
        if (g.dataset.key === 'type') {
          const r = $('#cfgRows', box);
          r.max = b.dataset.v === 'AHU Coil' ? 12 : b.dataset.v === 'Cassette AC Coil' ? 3 : 8;
          if (+r.value > +r.max) r.value = r.max;
          st.rows = +r.value;
        }
        render();
      });
    });
    $$('input[type=range]', box).forEach(r => r.addEventListener('input', () => { st[r.dataset.key] = +r.value; render(); }));
    $$('.cfg__dims input', box).forEach(i => i.addEventListener('input', () => { st[i.dataset.key] = Math.max(0, +i.value || 0); render(); }));

    const fill = r => r.style.setProperty('--p', `${((r.value - r.min) / (r.max - r.min)) * 100}%`);

    function render() {
      $$('input[type=range]', box).forEach(fill);
      out('rows').textContent = st.rows;
      out('fpi').textContent = st.fpi + ' FPI';
      const pitch = st.od === '1/2"' ? 31.75 : 25.4;
      const tpr = Math.max(1, Math.floor(st.h / pitch));
      const area = (st.w * st.h) / 1e6;
      const fins = Math.round(st.fpi * st.w / 25.4);
      out('area').textContent = area.toFixed(2) + ' m²';
      out('tubes').textContent = (tpr * st.rows).toLocaleString('en-IN');
      out('fins').textContent = fins.toLocaleString('en-IN');
      out('test').textContent = '35 bar';
      draw(tpr);
    }

    function draw(tpr) {
      const W = 520, H = 360, pad = 40;
      const rows = st.rows, showT = Math.min(tpr, 10);
      const cw = W - pad * 2, chh = H - pad * 2;
      const gx = cw / (rows + 1), gy = chh / (showT + 0.5);
      const rad = Math.min(gx, gy) * (st.od === '1/2"' ? 0.42 : 0.34);
      const finCol = st.fin === 'Copper' ? '#e2894b' : '#9aa6b8';
      const finN = Math.round(st.fpi * 2.2);
      let s = `<defs>
        <linearGradient id="air" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="520" y2="0"><stop offset="0" stop-color="#ff7a2f"/><stop offset=".5" stop-color="#7b8cff"/><stop offset="1" stop-color="#38c6ff"/></linearGradient>
        <radialGradient id="tube" cx=".35" cy=".35" r=".7"><stop offset="0" stop-color="#ffd2a8"/><stop offset=".45" stop-color="#e2894b"/><stop offset="1" stop-color="#7a3b14"/></radialGradient>
      </defs>`;
      // casing
      s += `<rect x="${pad - 10}" y="${pad - 14}" width="${cw + 20}" height="${chh + 28}" rx="10" fill="rgba(255,255,255,.6)" stroke="rgba(14,23,38,.2)"/>`;
      // fins (horizontal lines across depth — side view)
      for (let i = 0; i < finN; i++) {
        const y = pad + (chh / finN) * (i + 0.5);
        s += `<line x1="${pad}" x2="${pad + cw}" y1="${y}" y2="${y}" stroke="${finCol}" stroke-opacity=".28" stroke-width="1"/>`;
      }
      // tubes staggered
      for (let r = 0; r < rows; r++) {
        const x = pad + gx * (r + 1);
        for (let tt = 0; tt < showT; tt++) {
          const y = pad + gy * (tt + 0.5) + (r % 2 ? gy / 2 : 0);
          if (y > pad + chh - rad) continue;
          s += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${rad.toFixed(1)}" fill="url(#tube)" stroke="rgba(0,0,0,.4)"/>`;
        }
      }
      // airflow arrows
      for (let i = 0; i < 5; i++) {
        const y = pad + (chh / 5) * (i + 0.5);
        s += `<path d="M-30 ${y} H${W + 30}" stroke="url(#air)" stroke-width="2.5" stroke-dasharray="8 16" stroke-linecap="round" opacity=".9"><animate attributeName="stroke-dashoffset" from="40" to="0" dur="${0.9 + i * 0.12}s" repeatCount="indefinite"/></path>`;
      }
      svg.innerHTML = s;
    }

    $('#cfgSend', box).addEventListener('click', () => {
      const msg = `Hello AGH, I need a quote for:\n• Type: ${st.type}\n• Rows: ${st.rows}\n• Fin spacing: ${st.fpi} FPI\n• Tube OD: ${st.od}\n• Fin material: ${st.fin}\n• Face size: ${st.w} × ${st.h} mm\nPlease share price and lead time.`;
      window.open(`https://wa.me/${WA}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
    });
    render();
  }

  /* ---------------- quote forms ---------------- */
  function forms() {
    $$('form[data-quote]').forEach(f => {
      const msgEl = $('.form__msg', f);
      const collect = () => {
        let ok = true;
        $$('[required]', f).forEach(i => {
          const bad = !i.value.trim() || (i.type === 'email' && !/^\S+@\S+\.\S+$/.test(i.value));
          i.closest('.field').classList.toggle('err', bad);
          if (bad) ok = false;
        });
        if (!ok) { msgEl.style.color = '#dc2626'; msgEl.textContent = 'Please fill the highlighted fields.'; return null; }
        const d = Object.fromEntries(new FormData(f).entries());
        return `New enquiry from website\nName: ${d.name || ''}\nCompany: ${d.company || '-'}\nEmail: ${d.email || ''}\nPhone: ${d.phone || '-'}\nProduct: ${d.product || '-'}\n\nRequirement:\n${d.message || ''}`;
      };
      f.addEventListener('submit', e => {
        e.preventDefault();
        const body = collect(); if (!body) return;
        window.open(`https://wa.me/${WA}?text=${encodeURIComponent(body)}`, '_blank', 'noopener');
        msgEl.style.color = '#15803d'; msgEl.textContent = 'Opening WhatsApp with your details — just press send.';
      });
      const mail = $('[data-mail]', f);
      if (mail) mail.addEventListener('click', () => {
        const body = collect(); if (!body) return;
        location.href = `mailto:${MAIL}?subject=${encodeURIComponent('Quote request — website')}&body=${encodeURIComponent(body)}`;
        msgEl.style.color = '#15803d'; msgEl.textContent = 'Opening your email app…';
      });
      $$('input,textarea', f).forEach(i => i.addEventListener('input', () => i.closest('.field').classList.remove('err')));
    });
  }

  /* ---------------- init ---------------- */
  document.addEventListener('DOMContentLoaded', () => {
    boot(); chrome(); cursor(); reveal(); tilt(); parallax(); hscroll(); timeline(); configurator(); forms();
    $$('canvas[data-flow]').forEach(flow);
  });
})();
