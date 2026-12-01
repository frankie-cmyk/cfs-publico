/* Nexo · fotos de la ficha (Claude, 17-11-2026; Frankie: «nos queda el ampliar foto y el carrusel de fotos si hubiese más de una»).
   Datos: las fotos que trae Tatanka en su visor de la ficha (principal y miniaturas), con su título y su texto alternativo; nexo-ficha.js las deja en la galería (data-fotos). Nada metido a mano.
   - Ampliar: al pulsar la foto se abre una ventana sobre la página con la foto grande, su título y su descripción; se cierra con la X, con Esc o pulsando fuera.
   - Varias fotos: en la página, pestañas de flecha a los lados de la foto (solo al pasar el ratón) y una fila de miniaturas debajo; en la ventana, pestañas a los bordes, contador y tira de miniaturas. Teclado: flechas izquierda y derecha. */
(function () {
  function q(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function arranca(G) {
    if (G.getAttribute('data-nxfotos')) { return; }
    G.setAttribute('data-nxfotos', '1');
    var fotos = []; try { fotos = JSON.parse(G.getAttribute('data-fotos') || '[]'); } catch (e) { fotos = []; }
    var main = G.querySelector('img');
    if (!main) { return; }
    if (!fotos.length) { fotos = [{ url: main.getAttribute('src'), alt: main.getAttribute('alt') || '', titulo: main.getAttribute('alt') || '' }]; }
    var actual = 0, varias = fotos.length > 1;
    G.classList.add('nx-galeria'); if (varias) { G.classList.add('nx-varias'); }
    var marco = document.createElement('button'); marco.type = 'button'; marco.className = 'nx-galeria-foto'; marco.setAttribute('aria-label', 'Ampliar la foto');
    main.parentNode.insertBefore(marco, main); marco.appendChild(main);
    function flecha(dir, cls) { var b = document.createElement('button'); b.type = 'button'; b.className = 'nx-pestana ' + cls + ' ' + (dir < 0 ? 'nx-pestana-ant' : 'nx-pestana-sig'); b.setAttribute('aria-label', dir < 0 ? 'Foto anterior' : 'Foto siguiente'); return b; }
    function mini(f, k, cb) { var b = document.createElement('button'); b.type = 'button'; b.className = 'nx-miniatura'; b.setAttribute('aria-label', 'Ver foto ' + (k + 1) + ' de ' + fotos.length); var im = document.createElement('img'); im.alt = ''; im.src = f.url; b.appendChild(im); b.addEventListener('click', cb); return b; }
    var ov = document.createElement('div'); ov.className = 'nx-visor'; ov.hidden = true; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true'); ov.setAttribute('aria-label', 'Foto ampliada');
    ov.innerHTML = '<div class="nx-visor-cab"><div class="nx-visor-txt"><p class="nx-visor-titulo"></p><p class="nx-visor-alt"></p></div><span class="nx-visor-cuenta"></span><button type="button" class="nx-visor-cerrar" aria-label="Cerrar"></button></div><div class="nx-visor-cuerpo"><img class="nx-visor-img" alt=""></div><div class="nx-visor-tira"></div>';
    document.body.appendChild(ov);
    var vImg = ov.querySelector('.nx-visor-img'), vTit = ov.querySelector('.nx-visor-titulo'), vAlt = ov.querySelector('.nx-visor-alt'), vCta = ov.querySelector('.nx-visor-cuenta'), vTira = ov.querySelector('.nx-visor-tira'), cuerpo = ov.querySelector('.nx-visor-cuerpo');
    var abierta = false, antes = null;
    function pinta(i) {
      actual = (i + fotos.length) % fotos.length; var f = fotos[actual];
      main.src = f.url; main.alt = f.alt || f.titulo || '';
      q('.nx-miniatura', G).forEach(function (m, k) { m.classList.toggle('activa', k === actual); m.setAttribute('aria-current', k === actual ? 'true' : 'false'); });
      vImg.src = f.url; vImg.alt = f.alt || ''; vTit.textContent = f.titulo || ''; vAlt.textContent = f.alt || ''; vCta.textContent = (actual + 1) + ' / ' + fotos.length;
      q('.nx-miniatura', vTira).forEach(function (m, k) { m.classList.toggle('activa', k === actual); });
    }
    function abre() { antes = document.activeElement; abierta = true; ov.hidden = false; document.documentElement.classList.add('nx-sin-scroll'); pinta(actual); ov.querySelector('.nx-visor-cerrar').focus(); }
    function cierra() { abierta = false; ov.hidden = true; document.documentElement.classList.remove('nx-sin-scroll'); if (antes && antes.focus) { antes.focus(); } }
    marco.addEventListener('click', abre);
    if (varias) {
      var pa = flecha(-1, 'nx-pestana-foto'), ps = flecha(1, 'nx-pestana-foto');
      pa.addEventListener('click', function () { pinta(actual - 1); }); ps.addEventListener('click', function () { pinta(actual + 1); });
      G.appendChild(pa); G.appendChild(ps);
      var fila = document.createElement('div'); fila.className = 'nx-miniaturas';
      fotos.forEach(function (f, k) { fila.appendChild(mini(f, k, function () { pinta(k); })); });
      G.parentNode.insertBefore(fila, G.nextSibling);
      var fila2 = fila; q('.nx-miniatura', fila2).forEach(function () {});
      var va = flecha(-1, 'nx-pestana-visor'), vs = flecha(1, 'nx-pestana-visor');
      va.addEventListener('click', function () { pinta(actual - 1); }); vs.addEventListener('click', function () { pinta(actual + 1); });
      cuerpo.appendChild(va); cuerpo.appendChild(vs);
      fotos.forEach(function (f, k) { vTira.appendChild(mini(f, k, function () { pinta(k); })); });
      G.__fila = fila;
    } else { vTira.hidden = true; vCta.hidden = true; }
    var miniPagina = G.__fila ? q('.nx-miniatura', G.__fila) : [];
    var pintaBase = pinta;
    pinta = function (i) { pintaBase(i); miniPagina.forEach(function (m, k) { m.classList.toggle('activa', k === actual); m.setAttribute('aria-current', k === actual ? 'true' : 'false'); }); };
    ov.querySelector('.nx-visor-cerrar').addEventListener('click', cierra);
    ov.addEventListener('click', function (e) { if (e.target === ov || e.target === cuerpo) { cierra(); } });
    document.addEventListener('keydown', function (e) {
      if (!abierta) { return; }
      if (e.key === 'Escape') { cierra(); } else if (varias && e.key === 'ArrowLeft') { pinta(actual - 1); } else if (varias && e.key === 'ArrowRight') { pinta(actual + 1); }
    });
    pinta(0);
    window.nxFotos = { fotos: fotos, pinta: function (i) { pinta(i); }, abre: abre, cierra: cierra };
  }
  var n = 0;
  (function espera() { var G = document.querySelector('.nxf .galeria'); if (G) { arranca(G); } else if (n++ < 40) { setTimeout(espera, 150); } })();
})();
