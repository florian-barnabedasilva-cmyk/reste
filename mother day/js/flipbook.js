/* ============================================================
   BONNE FÊTE, ÉVELYNE — moteur du flipbook
   (ne nécessite aucune modification)
   ============================================================ */
(function () {
  'use strict';

  var $ = function (s) { return document.querySelector(s); };

  var loader = $('#loader'), ldFill = $('#ld-fill');
  var book = $('#book'), scene = $('#scene');
  var cl = $('#cl'), cr = $('#cr');
  var flip = $('#flip'), ffc = $('#ffc'), fbc = $('#fbc');
  var barInfo = $('#bar-info');
  var thumbs = $('#thumbs');
  var hint = $('#hint');
  var prevBtn = $('#nav-prev'), nextBtn = $('#nav-next'), fsBtn = $('#btn-fs');

  var N = PAGES.length;
  var cur = 0;            // index du spread courant (desktop)
  var mono = false;       // mode page unique (mobile)
  var monoIdx = 0;        // index dans SIDES (mobile)
  var SIDES = [];         // liste à plat des pages
  var busy = false;

  /* ---- construit la liste à plat pour le mode mobile ---- */
  PAGES.forEach(function (p, i) {
    if (p.l) SIDES.push({ side: p.l, spread: i });
    if (p.r) SIDES.push({ side: p.r, spread: i });
  });

  /* =========================================================
     RENDU D'UNE PAGE
     ========================================================= */
  function esc(t) { return (t == null ? '' : String(t)); }

  function render(side) {
    if (!side) return '<div class="pg"></div>';
    switch (side.t) {

      case 'cover':
        return '<div class="pg pg-cover">' +
                 '<img class="cover-img" src="' + esc(side.src) + '" alt="Couverture"/>' +
               '</div>';

      case 'intro':
        return '<div class="pg pg-intro">' +
                 '<div class="intro-orn">\u2766</div>' +
                 '<div class="intro-kicker">' + esc(side.kicker) + '</div>' +
                 '<div class="intro-title">' + esc(side.title) + '</div>' +
                 '<div class="intro-sub">' + esc(side.sub) + '</div>' +
                 '<div class="intro-rule"></div>' +
                 '<div class="intro-body">' +
                    (side.body || []).map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('') +
                 '</div>' +
                 (side.sig ? '<div class="intro-sig">' + esc(side.sig) + '</div>' : '') +
               '</div>';

      case 'img':
        return '<div class="pg pg-photo">' +
                 '<div class="photo-frame">' +
                   '<img src="' + esc(side.src) + '" alt="Souvenir"/>' +
                   (side.num ? '<span class="photo-num">' + esc(side.num) + '</span>' : '') +
                 '</div>' +
               '</div>';

      case 'text':
        var finale = side.finale;
        var verse = (side.body || []).map(function (l) {
          return '<span class="vl">' + esc(l) + '</span>';
        }).join('');
        return '<div class="pg pg-text' + (finale ? ' is-finale' : '') + '">' +
                 '<div class="tx-head">' +
                   '<span class="tx-num">' + esc(side.num) + '</span>' +
                   '<span class="rule"></span>' +
                 '</div>' +
                 '<h2 class="tx-title">' + esc(side.title) + '</h2>' +
                 '<div class="tx-orn">\u2767</div>' +
                 '<div class="verse">' + verse + '</div>' +
                 (finale ? '<div class="finale-sig"><span class="heart">\u2665</span> Ton fils, pour toujours.</div>' : '') +
               '</div>';

      default:
        return '<div class="pg"></div>';
    }
  }

  /* =========================================================
     DESKTOP : double-page + tourne-page 3D
     ========================================================= */
  function paint(i) {
    cl.innerHTML = render(PAGES[i].l);
    cr.innerHTML = render(PAGES[i].r);
    info(i);
    markThumb(i);
    syncNav();
  }

  function info(i) {
    barInfo.textContent = (i === 0 ? 'Couverture' : 'Strophe ' + i + ' / ' + (N - 1));
  }

  function syncNav() {
    var idx = mono ? monoIdx : cur;
    var max = mono ? SIDES.length - 1 : N - 1;
    prevBtn.disabled = idx <= 0;
    nextBtn.disabled = idx >= max;
  }

  function flipNext() {
    if (busy || cur >= N - 1) return;
    busy = true;
    var n = cur + 1;
    ffc.innerHTML = render(PAGES[cur].r);   // face avant = droite actuelle
    fbc.innerHTML = render(PAGES[n].l);     // face arrière = gauche suivante
    cr.innerHTML = render(PAGES[n].r);      // révèle la nouvelle droite dessous
    flip.style.left = '50%';
    flip.style.transformOrigin = 'left center';
    flip.style.display = 'block';
    flip.style.transform = 'rotateY(0deg)';
    book.getBoundingClientRect();           // reflow
    flip.classList.add('flipping');
    requestAnimationFrame(function () {
      flip.style.transform = 'rotateY(-180deg)';
    });
    onFlipEnd(function () { cur = n; paint(cur); });
  }

  function flipPrev() {
    if (busy || cur <= 0) return;
    busy = true;
    var n = cur - 1;
    ffc.innerHTML = render(PAGES[cur].l);   // face avant = gauche actuelle
    fbc.innerHTML = render(PAGES[n].r);     // face arrière = droite précédente
    cl.innerHTML = render(PAGES[n].l);      // révèle la nouvelle gauche dessous
    flip.style.left = '0';
    flip.style.transformOrigin = 'right center';
    flip.style.display = 'block';
    flip.style.transform = 'rotateY(0deg)';
    book.getBoundingClientRect();
    flip.classList.add('flipping');
    requestAnimationFrame(function () {
      flip.style.transform = 'rotateY(180deg)';
    });
    onFlipEnd(function () { cur = n; paint(cur); });
  }

  function onFlipEnd(done) {
    var fired = false;
    function end() {
      if (fired) return; fired = true;
      flip.removeEventListener('transitionend', end);
      flip.classList.remove('flipping');
      flip.style.display = 'none';
      flip.style.transform = 'rotateY(0deg)';
      done();
      busy = false;
    }
    flip.addEventListener('transitionend', end);
    setTimeout(end, 1100); // filet de sécurité
  }

  function jump(i) {
    if (busy || i === cur) return;
    cur = i; paint(cur);
    [cl, cr].forEach(function (el) {
      if (el.animate) el.animate([{ opacity: .2 }, { opacity: 1 }], { duration: 320, easing: 'ease' });
    });
  }

  /* =========================================================
     MOBILE : une page à la fois
     ========================================================= */
  function monoPaint(k) {
    monoIdx = Math.max(0, Math.min(SIDES.length - 1, k));
    cr.innerHTML = render(SIDES[monoIdx].side);
    info(SIDES[monoIdx].spread);
    markThumb(SIDES[monoIdx].spread);
    syncNav();
  }

  function monoGo(k, fromThumb) {
    if (busy) return;
    k = Math.max(0, Math.min(SIDES.length - 1, k));
    if (k === monoIdx) return;
    busy = true;
    var pg = cr.firstElementChild;
    if (pg) pg.classList.add('mono-anim-out');
    setTimeout(function () {
      monoPaint(k);
      var np = cr.firstElementChild;
      if (np) np.classList.add('mono-anim-in');
      busy = false;
    }, 200);
  }

  /* =========================================================
     NAVIGATION UNIFIÉE
     ========================================================= */
  function next() { mono ? monoGo(monoIdx + 1) : flipNext(); killHint(); }
  function prev() { mono ? monoGo(monoIdx - 1) : flipPrev(); killHint(); }
  function goSpread(i) {
    killHint();
    if (mono) { monoGo(spreadToSide(i)); }
    else { jump(i); }
  }
  function spreadToSide(i) {
    for (var k = 0; k < SIDES.length; k++) if (SIDES[k].spread === i) return k;
    return 0;
  }

  /* =========================================================
     VIGNETTES
     ========================================================= */
  function buildThumbs() {
    thumbs.innerHTML = '';
    PAGES.forEach(function (p, i) {
      var src = (p.l && p.l.src) ? p.l.src : '';
      var num = (p.l && p.l.num) ? p.l.num : (i === 0 ? '' : '');
      var d = document.createElement('div');
      d.className = 'thumb' + (i === 0 ? ' active' : '');
      d.setAttribute('data-i', i);
      d.innerHTML = (src ? '<img src="' + src + '" alt=""/>' : '') +
                    (num ? '<span class="tnum">' + num + '</span>' : '');
      d.addEventListener('click', function () { goSpread(i); });
      thumbs.appendChild(d);
    });
  }
  function markThumb(i) {
    var all = thumbs.children;
    for (var k = 0; k < all.length; k++) all[k].classList.toggle('active', +all[k].getAttribute('data-i') === i);
    var act = thumbs.querySelector('.thumb.active');
    if (act && act.scrollIntoView) act.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' });
  }

  /* =========================================================
     MODE (desktop / mobile) + RÉ-INIT
     ========================================================= */
  function decideMode() { return window.matchMedia('(max-width:820px)').matches; }

  function applyMode() {
    var nowMono = decideMode();
    if (nowMono === mono && document.body.classList.contains('ready')) return;
    // conserve la position approximative en changeant de mode
    if (nowMono && !mono) { monoIdx = spreadToSide(cur); }
    else if (!nowMono && mono) { cur = SIDES[monoIdx] ? SIDES[monoIdx].spread : 0; }
    mono = nowMono;
    document.body.classList.toggle('mono', mono);
    if (mono) monoPaint(monoIdx);
    else paint(cur);
  }

  /* =========================================================
     ENTRÉES (clavier, swipe, boutons, plein écran)
     ========================================================= */
  function bind() {
    nextBtn.addEventListener('click', next);
    prevBtn.addEventListener('click', prev);

    document.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown' || e.key === 'PageDown') { e.preventDefault(); next(); }
      if (e.key === 'ArrowLeft' || e.key === 'ArrowUp' || e.key === 'PageUp') { e.preventDefault(); prev(); }
      if (e.key === 'Home') goSpread(0);
      if (e.key === 'End') goSpread(N - 1);
    });

    // swipe
    var x0 = null, y0 = null;
    scene.addEventListener('touchstart', function (e) {
      x0 = e.touches[0].clientX; y0 = e.touches[0].clientY;
    }, { passive: true });
    scene.addEventListener('touchend', function (e) {
      if (x0 == null) return;
      var dx = e.changedTouches[0].clientX - x0;
      var dy = e.changedTouches[0].clientY - y0;
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) { dx < 0 ? next() : prev(); }
      x0 = y0 = null;
    }, { passive: true });

    // clic sur la page (gauche/droite)
    book.addEventListener('click', function (e) {
      if (busy) return;
      var r = book.getBoundingClientRect();
      ((e.clientX - r.left) > r.width / 2) ? next() : prev();
    });

    // plein écran
    fsBtn.addEventListener('click', function () {
      if (!document.fullscreenElement) {
        (document.documentElement.requestFullscreen || function () {}).call(document.documentElement);
      } else {
        (document.exitFullscreen || function () {}).call(document);
      }
    });

    window.addEventListener('resize', debounce(applyMode, 180));
  }

  function debounce(fn, ms) {
    var t; return function () { clearTimeout(t); t = setTimeout(fn, ms); };
  }
  function killHint() { if (hint) hint.classList.add('gone'); }

  /* =========================================================
     PRÉCHARGE + LOADER
     ========================================================= */
  function preload(cb) {
    var srcs = [];
    PAGES.forEach(function (p) {
      if (p.l && p.l.src) srcs.push(p.l.src);
    });
    var done = 0, total = srcs.length || 1, pct = 0;
    var tick = setInterval(function () {
      pct = Math.min(pct + 3, Math.max(8, Math.round(done / total * 100)));
      ldFill.style.width = pct + '%';
    }, 60);

    if (!srcs.length) { finish(); return; }
    srcs.forEach(function (s) {
      var im = new Image();
      im.onload = im.onerror = function () { done++; if (done >= total) finish(); };
      im.src = s;
    });
    // garde-fou : ne reste pas bloqué
    setTimeout(finish, 4500);

    var ended = false;
    function finish() {
      if (ended) return; ended = true;
      clearInterval(tick);
      ldFill.style.width = '100%';
      setTimeout(cb, 420);
    }
  }

  /* =========================================================
     INIT
     ========================================================= */
  var started = false;
  function init() {
    if (started) return; started = true;
    buildThumbs();
    bind();
    mono = decideMode();
    document.body.classList.toggle('mono', mono);
    if (mono) monoPaint(0); else paint(0);

    preload(function () {
      loader.classList.add('hide');
      document.body.classList.add('ready');
      setTimeout(killHint, 5200);
    });
  }

  if (typeof PAGES === 'undefined' || !PAGES.length) {
    document.body.innerHTML = '<p style="color:#fff;font-family:sans-serif;padding:40px">Erreur : data.js introuvable ou vide.</p>';
    return;
  }
  document.addEventListener('DOMContentLoaded', init);
  if (document.readyState !== 'loading') init();
})();
