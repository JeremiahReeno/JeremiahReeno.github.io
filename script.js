/* Semua konten ada langsung di index.html (supaya terbaca Google).
   File ini hanya mengatur interaksi dan animasi.
   Tujuan tiap animasi (antislop R-19):
   - Nama di hero muncul per baris: satu titik fokus saat halaman dibuka.
   - Reveal per section: menuntun urutan baca, sekali saja, tidak berulang.
   - Garis timeline terisi mengikuti scroll: menunjukkan urutan waktu. */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const root = document.documentElement;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hasGsap = typeof window.gsap !== 'undefined' && typeof window.ScrollTrigger !== 'undefined';

  $('#year').textContent = new Date().getFullYear();

  /* ===== Menu mobile ===== */
  const burger = $('#burger'), links = $('#links');
  const setMenu = open => {
    links.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', open);
    const en = root.lang === 'en';
    burger.setAttribute('aria-label', open ? (en ? 'Close menu' : 'Tutup menu') : (en ? 'Open menu' : 'Buka menu'));
  };
  document.addEventListener('langchange', () => setMenu(links.classList.contains('open')));

  /* ===== Tema gelap / terang. Tema awal dipasang di <head>; di sini hanya tombolnya. ===== */
  const themeBtn = $('#themeBtn'), themeMeta = $('meta[name="theme-color"]');
  const syncTheme = () => {
    const light = root.dataset.theme === 'light', en = root.lang === 'en';
    if (themeBtn) themeBtn.setAttribute('aria-label', light
      ? (en ? 'Switch to dark theme' : 'Ganti ke tema gelap')
      : (en ? 'Switch to light theme' : 'Ganti ke tema terang'));
    if (themeMeta) themeMeta.content = light ? '#EEEAE0' : '#11100E';
  };
  themeBtn && themeBtn.addEventListener('click', () => {
    const next = root.dataset.theme === 'light' ? 'dark' : 'light';
    root.dataset.theme = next;
    try { localStorage.setItem('theme', next); } catch (e) {}
    syncTheme();
    document.dispatchEvent(new CustomEvent('themechange', { detail: next }));
  });
  document.addEventListener('langchange', syncTheme);
  syncTheme();
  burger.addEventListener('click', () => setMenu(!links.classList.contains('open')));
  $$('a', links).forEach(a => a.addEventListener('click', () => setMenu(false)));
  addEventListener('keydown', e => {
    if (e.key === 'Escape' && links.classList.contains('open')) { setMenu(false); burger.focus(); }
  });

  /* ===== Nav + progress bar ===== */
  const nav = $('#nav'), prog = $('#progress');
  const onScroll = () => {
    const y = scrollY, h = root.scrollHeight - innerHeight;
    nav.classList.toggle('scrolled', y > 30);
    prog.style.transform = `scaleX(${h > 0 ? y / h : 0})`;
  };
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ===== Amplop di layar sentuh (tanpa hover): terbuka sendiri saat terlihat ===== */
  if (matchMedia('(hover: none)').matches && 'IntersectionObserver' in window) {
    const eo = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('open', e.intersectionRatio > .55)), { threshold: [0, .55, 1] });
    $$('.env').forEach(el => eo.observe(el));
  }

  /* ===== Popup (CV & prototype Figma). Dialog native: Escape menutup, fokus kembali ke tombol.
     Tombol pembuka: data-open="idDialog" data-fallback="url jika browser tidak mendukung dialog".
     Iframe dengan data-src baru dimuat saat popup pertama kali dibuka (hemat kuota & cepat). ===== */
  let lenis = null;
  $$('[data-open]').forEach(btn => {
    const dlg = document.getElementById(btn.dataset.open);
    if (!dlg) return;
    if (typeof dlg.showModal !== 'function') {
      btn.addEventListener('click', () => { if (btn.dataset.fallback) window.open(btn.dataset.fallback, '_blank', 'noopener'); });
      return;
    }
    btn.addEventListener('click', () => {
      $$('iframe[data-src]', dlg).forEach(f => { f.src = f.dataset.src; f.removeAttribute('data-src'); });
      dlg.showModal(); lenis && lenis.stop();
      dlg._opener = btn;
    });
  });
  $$('dialog').forEach(dlg => {
    $$('[data-close]', dlg).forEach(b => b.addEventListener('click', () => dlg.close()));
    dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
    dlg.addEventListener('close', () => { lenis && lenis.start(); dlg._opener && dlg._opener.focus(); });
  });

  /* ===== Tanpa GSAP atau reduced motion: tampilkan semua apa adanya ===== */
  if (!hasGsap || reduce) { root.classList.add('anim-off'); return; }

  gsap.registerPlugin(ScrollTrigger);

  /* ===== Smooth scroll (Lenis) ===== */
  if (typeof window.Lenis !== 'undefined') {
    lenis = new Lenis({ duration: 1.1, smoothWheel: true });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(t => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
    $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
      const id = a.getAttribute('href');
      const target = id === '#top' ? 0 : $(id);
      if (target === null) return;
      e.preventDefault();
      lenis.scrollTo(target, { offset: id === '#top' ? 0 : -80 });
      if (target !== 0) { target.setAttribute('tabindex', '-1'); target.focus({ preventScroll: true }); }
    }));
  }

  /* ===== Hero intro ===== */
  if ($('.hero')) gsap.timeline({ defaults: { ease: 'power3.out' } })
    .fromTo('.hero-kicker', { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: .6 })
    .fromTo('.hero-title .hero-anim', { opacity: 0, yPercent: 105 }, { opacity: 1, yPercent: 0, duration: 1, stagger: .12 }, '-=.3')
    .fromTo('.hero-cta', { opacity: 0 }, { opacity: 1, duration: .8 }, '-=.4');

  /* ===== Reveal per section ===== */
  $$('.rv').forEach(el => { if (el.getBoundingClientRect().top > innerHeight * .9) gsap.set(el, { opacity: 0, y: 24 }); });
  ScrollTrigger.batch('.rv', {
    start: 'top 90%',
    once: true,
    onEnter: els => gsap.to(els, { opacity: 1, y: 0, duration: .6, ease: 'power2.out', stagger: .07, overwrite: true })
  });

  /* ===== Timeline: titik muncul berurutan, garis terisi mengikuti scroll ===== */
  $$('.timeline').forEach(tl => {
    const fill = document.createElement('span');
    fill.className = 'tl-fill'; fill.setAttribute('aria-hidden', 'true');
    tl.prepend(fill);
    gsap.to(fill, { height: () => tl.offsetHeight - 12, ease: 'none', scrollTrigger: { trigger: tl, start: 'top 75%', end: 'bottom 60%', scrub: true, invalidateOnRefresh: true } });
    $$('.tl-item', tl).forEach(item => {
      gsap.fromTo(item, { opacity: 0, x: -12 }, { opacity: 1, x: 0, duration: .6, ease: 'power2.out', scrollTrigger: { trigger: item, start: 'top 85%', once: true },
        onStart: () => item.classList.add('in') });   // titik timeline muncul membesar
    });
    root.classList.add('dots');
  });
})();
