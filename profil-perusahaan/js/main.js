(function () {
  var S = window.SITE, I = window.I18N, $ = function (i) { return document.getElementById(i); };
  var LANG_KEY = 'site-lang', THEME_KEY = 'site-theme';
  var lang = (function () { try { return localStorage.getItem(LANG_KEY); } catch (e) { return null; } })() || 'id';

  function pick(v) { // ambil teks sesuai bahasa aktif, dengan id sebagai cadangan
    if (v == null) return '';
    if (typeof v === 'string') return v;
    return v[lang] || v.id || '';
  }
  function el(t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; }
  function ph(text, path) { var d = el('div', 'ph'); d.appendChild(el('span', '', text)); d.appendChild(el('code', '', path)); return d; }
  function img(src, alt, cls) {
    var i = new Image(); i.loading = 'lazy'; i.alt = alt || ''; if (cls) i.className = cls;
    i.onerror = function () { if (i.parentNode) i.parentNode.replaceChild(ph(lang === 'en' ? 'Image not added yet' : 'Gambar belum ditambahkan', src), i); };
    i.src = src; return i;
  }

  function applyStaticText() {
    var dict = I[lang] || I.id;
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-i18n]').forEach(function (e) {
      var k = e.getAttribute('data-i18n');
      if (dict[k] != null) e.textContent = dict[k];
    });
    document.title = S.nama + ' | ' + pick(S.judul);
    var md = document.querySelector('meta[name=description]'); if (md) md.content = pick(S.deskripsi);
  }

  function applyBindings() {
    document.querySelectorAll('[data-bind]').forEach(function (e) {
      var k = e.getAttribute('data-bind'); e.textContent = pick(S[k]);
      if (k === 'email') e.href = 'mailto:' + S[k];
    });
    $('peta').href = S.petaUrl;
  }

  function renderMap() {
    var q = (S.petaLat && S.petaLng) ? (S.petaLat + ',' + S.petaLng) : S.alamat;
    $('map-frame').src = 'https://www.google.com/maps?q=' + encodeURIComponent(q) + '&output=embed';
  }

  function renderDynamic() {
    var fp = $('foto-perusahaan'); fp.innerHTML = '';
    (S.fotoPerusahaan || []).forEach(function (p) { fp.appendChild(img(p, S.nama, 'media')); });

    var pl = $('produk-list'); pl.innerHTML = '';
    (S.produk || []).forEach(function (p) {
      var a = el('article', '');
      if (p.video) {
        var v = el('video', 'media'); v.controls = true; v.preload = 'metadata'; v.playsInline = true;
        if (p.foto) v.poster = p.foto;
        v.src = p.video;
        v.onerror = function () { if (v.parentNode) v.parentNode.replaceChild(ph(lang === 'en' ? 'Video not added yet' : 'Video belum ditambahkan', p.video), v); };
        a.appendChild(v);
      } else if (p.foto) { a.appendChild(img(p.foto, pick(p.nama), 'media')); }
      a.appendChild(el('h3', '', pick(p.nama)));
      a.appendChild(el('p', '', pick(p.deskripsi)));
      if (p.tag) a.appendChild(el('small', '', pick(p.tag)));
      pl.appendChild(a);
    });

    var cl = $('sertifikat-list'); cl.innerHTML = '';
    (S.sertifikat || []).forEach(function (c) {
      var f = el('figure', ''), pdf = /\.pdf$/i.test(c.file), b;
      if (pdf) {
        b = el('a', 'cert-btn pdf', lang === 'en' ? 'Open PDF' : 'Buka PDF'); b.href = c.file; b.target = '_blank'; b.rel = 'noopener';
      } else {
        b = el('button', 'cert-btn'); b.type = 'button';
        b.setAttribute('aria-label', (lang === 'en' ? 'Enlarge ' : 'Perbesar ') + pick(c.nama));
        b.appendChild(img(c.file, pick(c.nama)));
        b.addEventListener('click', function () {
          if (!b.querySelector('img')) return;
          var lbi = $('lb-img'), lbc = $('lb-cap');
          lbi.src = c.file; lbi.alt = pick(c.nama); lbc.textContent = pick(c.nama) + ' | ' + c.penerbit; $('lb').showModal();
        });
      }
      f.appendChild(b);
      var cap = el('figcaption', ''); cap.appendChild(el('b', '', pick(c.nama))); cap.appendChild(el('span', '', c.penerbit));
      f.appendChild(cap); cl.appendChild(f);
    });
  }

  function render() { applyStaticText(); applyBindings(); renderDynamic(); syncLangButtons(); }

  function syncLangButtons() {
    document.querySelectorAll('#lang-switch button').forEach(function (b) {
      var on = b.getAttribute('data-lang') === lang; b.setAttribute('aria-pressed', on);
    });
  }
  $('lang-switch').addEventListener('click', function (e) {
    var b = e.target.closest('button[data-lang]'); if (!b) return;
    lang = b.getAttribute('data-lang');
    try { localStorage.setItem(LANG_KEY, lang); } catch (e2) {}
    render();
  });

  // Tema: terang, gelap, atau transparan (latar tembus pandang, kartu memakai kaca buram).
  var THEMES = ['light', 'dark', 'transparent'];
  function applyTheme(t) {
    if (t === 'system') document.documentElement.removeAttribute('data-theme');
    else document.documentElement.setAttribute('data-theme', t);
    document.querySelectorAll('#theme-switch button').forEach(function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-theme-choice') === t);
    });
  }
  var savedTheme = (function () { try { return localStorage.getItem(THEME_KEY); } catch (e) { return null; } })();
  applyTheme(savedTheme && THEMES.indexOf(savedTheme) > -1 ? savedTheme : 'light');
  $('theme-switch').addEventListener('click', function (e) {
    var b = e.target.closest('button[data-theme-choice]'); if (!b) return;
    var t = b.getAttribute('data-theme-choice');
    try { localStorage.setItem(THEME_KEY, t); } catch (e2) {}
    applyTheme(t);
  });

  document.getElementById('yr').textContent = new Date().getFullYear();
  var lg = $('logo'), mk = document.querySelector('.mark');
  lg.onload = function () { lg.hidden = false; mk.hidden = true; };
  lg.src = S.logo;

  var lb = $('lb'); lb.addEventListener('click', function (e) { if (e.target === lb) lb.close(); });

  var t = $('tg'), m = $('menu');
  t.addEventListener('click', function () { var o = m.classList.toggle('open'); t.setAttribute('aria-expanded', o); });
  m.addEventListener('click', function (e) { if (e.target.tagName === 'A') { m.classList.remove('open'); t.setAttribute('aria-expanded', 'false'); } });
  var L = [].slice.call(m.querySelectorAll('a'));
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) L.forEach(function (a) { a.classList.toggle('on', a.getAttribute('href') === '#' + e.target.id); }); });
    }, { rootMargin: '-40% 0px -55% 0px' });
    document.querySelectorAll('section[id]').forEach(function (s) { io.observe(s); });
  }

  render();
  renderMap();
})();
