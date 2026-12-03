/* Medidas con nombre (27-11-2026): las lee del manual (cfs-tokens.css) o de las «Medidas propias» de nexo.css, para no escribirlas aquí. */
function nxMed(n) { return parseFloat(getComputedStyle(document.documentElement).getPropertyValue(n)) || 0; }
/* Cortina (Claude 03-12-2026, Frankie: «hay como un refresco de una página distinta al refrescar», «esto pasa en más sitios», «resuélvelo», CAMBIALO 21:44).
 * La página llega de Tatanka y el nexo cambia después algunas partes con datos del gestor; mientras tanto se veía la página de Tatanka un instante.
 * Ahora esas partes quedan en blanco (ocupando su sitio) hasta que el nexo ha puesto lo suyo: la ayuda de Herramientas (centro y menú de la izquierda),
 * las preguntas frecuentes, Mis plantillas y su edición, la página de Verify con su logo, y los logos y el sello de imagen hasta que salen en vector.
 * Si algo no llega, a los 4 segundos se descorre igual. Volver atrás: borrar este bloque (copia «2026-12-03 2145 nexo.js»). */
(function () {
  var p = location.pathname, zonas = [], marcas = [];
  if (/\/centro-de-ayuda/.test(p) && /[?&]herramientas=/.test(location.search)) { zonas.push('main article', 'aside[class*="layout-module__"]'); marcas.push('.nx-ayuda'); }
  if (/\/faqs\/?$/.test(p)) { zonas.push('section[class*="FooterContentPage-module"][class*="__draftSection"]'); marcas.push('.nx-faq-pagina'); }
  if (/^\/nexoTTK\/perfil\/mis-plantillas\/?$/.test(p)) { zonas.push('main'); marcas.push('.nx-mis-plantillas-titulo'); }
  if (/^\/nexoTTK\/perfil\/mis-plantillas\/edit\/\d+\/?$/.test(p)) { zonas.push('main'); marcas.push('.nx-barra-edicion-dentro'); }
  if (/^\/nexoTTK\/verify\/?$/.test(p)) { zonas.push('main:not([data-nx-verify])', 'a[class*="logoLink"] img'); }
  var logos = 'img[src*="cfs-logo.png"],img[src*="logo-confirmsign-linea-blanco"],img[src*="sello-cfs-bn-parches26"]';
  var st = document.createElement('style'); st.id = 'nx-cortina';
  st.textContent = (zonas.length ? zonas.join(',') + '{visibility:hidden}' : '') + logos + '{visibility:hidden}';
  (document.head || document.documentElement).appendChild(st);
  var fin = Date.now() + 4000;
  var mira = function () {
    var listo = marcas.every(function (m) { return document.querySelector(m); });
    if (listo && zonas.length && marcas.length) { st.textContent = logos + '{visibility:hidden}'; zonas = []; }
    if (Date.now() > fin) { st.remove(); return; }
    if (!zonas.length && !document.querySelector(logos)) { st.remove(); return; }
    setTimeout(mira, 50);
  };
  mira();
})();
/* Regla única de las dos letras del título (Frankie, 18-11-2026: «siempre tiene que haber las dos fuentes»; «CAMBIAR»). Devuelve [parte en Syne, parte en cursiva]:
   1. si hay dos puntos, la cursiva empieza después de ellos (así manda quien escribe);
   2. si no, en la primera de «para», «por», «con», «sin», «entre», «en», «de» que tenga al menos tres palabras delante;
   3. si no, la mitad final de las palabras;
   4. una sola palabra va entera en Syne. La coma no cuenta. */
window.nxPartirTitulo = function (t) {
  t = String(t || '').replace(/\s+/g, ' ').trim();
  var m = t.match(/^(.+?:)\s*(.+)$/); if (m) { return [m[1], m[2]]; }
  var w = t.split(' '); if (w.length < 2) { return [t, '']; }
  var nexos = ['para', 'por', 'con', 'sin', 'entre', 'en', 'de'];
  for (var i = 3; i < w.length; i++) { if (nexos.indexOf(w[i].toLowerCase()) >= 0) { return [w.slice(0, i).join(' '), w.slice(i).join(' ')]; } }
  var k = Math.ceil(w.length / 2); return [w.slice(0, k).join(' '), w.slice(k).join(' ')];
};
/* Carrusel único del nexo (Claude 16-11-2026, Frankie: «hay que unificar todos los carruseles iguales… da igual cuántas tarjetas salgan… y debe moverse siempre»).
   Todos los carruseles de plantillas se comportan igual: avanzan solos de tarjeta en tarjeta y sin fin, las flechas pasan una y dan la vuelta,
   se paran mientras el ratón o el foco están encima y se pueden arrastrar. Si hay pocas tarjetas, se repiten para que siempre se mueva. */
window.nxCarrusel = function (list, ant, sig, modo) {
  if (!list || list.getAttribute('data-nxc')) { return; }
  var orig = Array.prototype.slice.call(list.children);
  if (!orig.length) { return; }
  list.setAttribute('data-nxc', '1');
  list.style.maxWidth = '100%'; list.style.minWidth = '0'; list.style.boxSizing = 'border-box';
  if (list.parentElement && getComputedStyle(list.parentElement).overflowX === 'visible') { list.parentElement.style.overflowX = 'hidden'; list.parentElement.style.maxWidth = '100%'; }
  list.style.overflowX = 'auto'; list.style.scrollSnapType = 'none'; list.style.scrollBehavior = 'auto'; list.style.scrollbarWidth = 'none';
  function gap() { return parseFloat(getComputedStyle(list).columnGap) || parseFloat(getComputedStyle(list).gap) || 0; }
  function paso() { return orig[0].getBoundingClientRect().width + gap(); }
  function anchoSet() { return paso() * orig.length; }
  function clona() {
    orig.forEach(function (li) {
      var c = li.cloneNode(true); c.setAttribute('aria-hidden', 'true'); c.removeAttribute('id');
      Array.prototype.forEach.call(c.querySelectorAll('[id]'), function (e) { e.removeAttribute('id'); });
      Array.prototype.forEach.call(c.querySelectorAll('a,button'), function (e) { e.setAttribute('tabindex', '-1'); });
      list.appendChild(c);
    });
  }
  var v = 0; clona();
  while (list.scrollWidth < list.clientWidth + anchoSet() + paso() && v < 8) { clona(); v++; }
  function normaliza() { var w = anchoSet(); if (w > 0) { while (list.scrollLeft >= w) { list.scrollLeft -= w; } } }
  function mover(dir) {
    normaliza();
    if (dir < 0 && list.scrollLeft < paso() - 1) { list.scrollLeft += anchoSet(); }
    list.scrollBy({ left: dir * paso(), behavior: 'smooth' });
  }
  var parado = false;
  list.addEventListener('mouseenter', function () { parado = true; });
  list.addEventListener('mouseleave', function () { parado = false; });
  list.addEventListener('focusin', function () { parado = true; });
  list.addEventListener('focusout', function () { parado = false; });
  list.addEventListener('scroll', function () { clearTimeout(list._nxn); list._nxn = setTimeout(normaliza, 200); });
  [ant, sig].forEach(function (b, i) {
    if (!b) { return; }
    b.disabled = false; b.removeAttribute('disabled');
    b.addEventListener('click', function (ev) { ev.preventDefault(); ev.stopImmediatePropagation(); mover(i === 0 ? -1 : 1); }, true);
  });
  var down = false, sx = 0, sl = 0, movido = false;
  list.addEventListener('mousedown', function (e) { down = true; movido = false; sx = e.pageX; sl = list.scrollLeft; parado = true; });
  window.addEventListener('mouseup', function () { if (down) { down = false; parado = false; normaliza(); } });
  list.addEventListener('mousemove', function (e) { if (!down) { return; } var d = e.pageX - sx; if (Math.abs(d) > 4) { movido = true; } list.scrollLeft = sl - d; e.preventDefault(); });
  list.addEventListener('click', function (e) { if (movido) { e.preventDefault(); e.stopPropagation(); } }, true);
  if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) { return; }
  /* Modo «continuo» (17-11-2026, Frankie: «la de fondo crema se desplaza lentamente de derecha a izquierda; las otras hacen saltos con animación de ficha en ficha»): avanza sin parar a 30 px por segundo. Se para con el ratón o el foco encima, como los demás. */
  if (modo === 'continuo') {
    var t0 = 0, resto = 0;
    var anda = function (t) {
      if (t0 && !parado && !document.hidden) { resto += (t - t0) * 0.03; var px = Math.floor(resto); if (px > 0) { resto -= px; list.scrollLeft += px; normaliza(); } }
      t0 = t; requestAnimationFrame(anda);
    };
    requestAnimationFrame(anda);
    return;
  }
  /* Desincronizados (17-11-2026, Frankie: «¿puedes desincronizar el movimiento de los carruseles?»): cada carrusel de saltos arranca con 1,3 s de retraso respecto al anterior, así no saltan todos a la vez. */
  window.nxSaltos = (window.nxSaltos || 0) + 1;
  setTimeout(function () { setInterval(function () { if (!parado && !document.hidden) { mover(1); } }, 4000); }, ((window.nxSaltos - 1) % 3) * 1333);
};

/* Nexo · movimiento de la portada (Claude 16-11-2026, Frankie: «no funcionan los scroll de home ni la animacion de contadores»).
   El motor quita el código de Tatanka; esto devuelve solo el movimiento: carrusel de logos, flechas de los carruseles y contadores. */
(function () {
  function q(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  /* Contadores: ruedan al aparecer en pantalla */
  /* Cada cifra abre y cierra su ventana a la vez que gira: se le pasa su retraso (17-11-2026, Frankie) */
  q('.RollingNumber-module__gs_rIq__strip').forEach(function (s) {
    var d = s.style.getPropertyValue('--digit-delay');
    if (d && s.parentElement) { s.parentElement.style.setProperty('--nx-retraso', d); }
  });
  var nums = q('[class*="RollingNumber-module"][class*="__number"]');
  if (nums.length && 'IntersectionObserver' in window) {
    nums.forEach(function (n) { n.setAttribute('data-animate', 'false'); });
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) { e.target.setAttribute('data-animate', 'true'); io.unobserve(e.target); }
      });
    }, { threshold: 0.4 });
    nums.forEach(function (n) { io.observe(n); });
  }

  /* Carrusel de logos: avanza solo y sin fin; se para al pasar el ratón */
  q('[class*="PaymentLogosSlider"][class*="__track"]').forEach(function (track) {
    var set = track.children[0];
    if (!set || track.getAttribute('data-nexo')) { return; }
    track.setAttribute('data-nexo', '1');
    var copia = set.cloneNode(true); copia.setAttribute('aria-hidden', 'true');
    track.appendChild(copia);
    var x = 0, parado = false, antes = 0, vel = 45;
    track.addEventListener('mouseenter', function () { parado = true; });
    track.addEventListener('mouseleave', function () { parado = false; });
    function paso(t) {
      var dt = antes ? Math.min(64, t - antes) : 0; antes = t;
      var w = set.getBoundingClientRect().width;
      if (!parado && w) { x -= vel * dt / 1000; if (-x >= w) { x += w; } track.style.transform = 'translate3d(' + x + 'px,0,0)'; }
      requestAnimationFrame(paso);
    }
    if (!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) { requestAnimationFrame(paso); }
  });

  /* Carruseles de plantillas: todos con el carrusel único */
  q('[class*="CarouselControls"][class*="__carousel"]').forEach(function (c) {
    var list = c.querySelector('ul, ol'); if (!list) { return; }
    var ant = null, sig = null;
    q('button', c).forEach(function (b) { if (/anterior|prev/i.test((b.getAttribute('aria-label') || '') + b.className)) { ant = b; } else { sig = b; } });
    window.nxCarrusel(list, ant, sig, c.closest('[class*="__moreUsedTemplatesList"], [class*="__featuredTrack"]') ? 'continuo' : '');
  });
  /* Nuestros básicos, Avanzadas y Novedades (17-11-2026): cabecera del carrusel único, con su botón de ver todo en pequeño y las dos flechas arriba a la derecha */
  function flecha(t, l, c) { var b = document.createElement('button'); b.type = 'button'; b.className = 'boton boton-secundario boton-pequeno carrusel-flecha ' + c; b.setAttribute('aria-label', l); b.textContent = t; return b; }
  q('[class*="DraftCarousel-module"][class*="__region"]').forEach(function (r) {
    if (!r.querySelector('article[class*="DraftCarouselItem"]')) { return; }
    var list = r.querySelector('ul, ol') || r, ant = null, sig = null, sec = r.closest('[class*="__homeTemplatesSection"]');
    if (sec && !sec.querySelector('.carrusel-acciones')) {
      var acc = document.createElement('div'); acc.className = 'carrusel-acciones';
      var ver = sec.querySelector('a[class*="__homeTemplatesSectionButton"]');
      if (ver) { ver.className = 'boton boton-secundario boton-pequeno'; acc.appendChild(ver); }
      ant = flecha('\u2039', 'Plantillas anteriores', 'carrusel-anterior'); sig = flecha('\u203A', 'Plantillas siguientes', 'carrusel-siguiente');
      acc.appendChild(ant); acc.appendChild(sig); sec.appendChild(acc);
    }
    /* 01-12-2026 Claude (Frankie: «los carrousell NO»): Tatanka ha cambiado estos carruseles (ahora TemplateCarouselSection, con su cabecera y sus flechas); sin el programa de Tatanka sus flechas se quedaban apagadas y pequeñas. Se usan esas mismas flechas y el «Ver todas» con la pieza del manual (botón secundario pequeño; flechas de 24 con ‹ ›) y las mueve el carrusel único. */
    var sec2 = !sec && r.closest('[class*="TemplateCarouselSection-module__"]');
    if (sec2) {
      var fl = sec2.querySelectorAll('[class*="__header"] button[class*="__arrow"]');
      if (fl.length === 2) {
        ant = fl[0]; sig = fl[1]; ant.removeAttribute('aria-disabled'); sig.removeAttribute('aria-disabled');
        ant.className = 'boton boton-secundario boton-pequeno carrusel-flecha carrusel-anterior'; ant.setAttribute('aria-label', 'Plantillas anteriores'); ant.textContent = '\u2039';
        sig.className = 'boton boton-secundario boton-pequeno carrusel-flecha carrusel-siguiente'; sig.setAttribute('aria-label', 'Plantillas siguientes'); sig.textContent = '\u203A';
        var mas = sec2.querySelector('[class*="__header"] a[class*="__moreButton"]'); if (mas) { mas.className = 'boton boton-secundario boton-pequeno'; }
      }
    }
    window.nxCarrusel(list, ant, sig);
  });
})();

/* Títulos de las tarjetas de plantilla (Claude 16-11-2026): lo que sigue a los dos puntos o la coma va en Georgia cursiva; si no hay signo y el título es largo, la segunda mitad. */
(function () {
  var hs = document.querySelectorAll('[class*="DraftCarouselItem-module__"][class*="__info-title"]');
  Array.prototype.forEach.call(hs, function (h) {
    if (h.querySelector('.ttk-acento')) { return; }
    var pr = window.nxPartirTitulo(h.textContent), a = pr[0], b = pr[1];
    if (!b) { return; }
    h.textContent = a + ' ';
    var s = document.createElement('span'); s.className = 'ttk-acento'; s.textContent = b; h.appendChild(s);
  });
})();


/* Ficha de plantilla con el molde nuevo (Claude 16-11-2026, Frankie: «definimos esto como ficha de plantillas… móntalo»).
   En las fichas (/nexoTTK/<plantilla>/<número>/) carga nexo-ficha.css y nexo-ficha.js, que recolocan la ficha en el molde aprobado.
   Volver atrás: borrar este bloque. */
(function () {
  if (!/\/nexoTTK\/([^\/]+|perfil\/mis-plantillas\/edit)\/\d+\/?$/.test(location.pathname)) { return; } /* 18-11-2026: también Editar plantilla de la parte de usuario */
  var v = '20261202c', b = '/nexoTTK/estilos/', d = document;
  var st = d.createElement('style'); st.textContent = 'html.nxf-cargando main{visibility:hidden}'; d.head.appendChild(st);
  d.documentElement.classList.add('nxf-cargando');
  setTimeout(function () { d.documentElement.classList.remove('nxf-cargando'); }, 3000);
  var l = d.createElement('link'); l.rel = 'stylesheet'; l.href = b + 'nexo-ficha.css?v=' + v; d.head.appendChild(l);
  var s = d.createElement('script'); s.src = b + 'nexo-ficha.js?v=' + v; s.defer = true; d.body.appendChild(s);
  /* Fotos de la ficha (17-11-2026, Frankie: «ok»): ampliar foto y carrusel de fotos si hay más de una. */
  var lf = d.createElement('link'); lf.rel = 'stylesheet'; lf.href = b + 'nexo-fotos.css?v=' + v; d.head.appendChild(lf);
  var sf = d.createElement('script'); sf.src = b + 'nexo-fotos.js?v=' + v; sf.defer = true; d.body.appendChild(sf);
})();


/* Estilos comunes del nexo (Claude 17-11-2026): carga nexo.css en todas las páginas. Ahí van las reglas que valen para toda la web, como los radios, que salen de los tokens del Sketch (tatanka-tokens.css). Volver atrás: borrar este bloque. */
(function () {
  var l = document.createElement('link'); l.rel = 'stylesheet'; l.href = '/nexoTTK/estilos/nexo.css?v=20261203d'; document.head.appendChild(l);
})();


/* Marca en vector (Claude 03-12-2026, Frankie: «usa vectores en todas partes», CAMBIALO 15:20): carga la pieza común del manual que cambia los logos y el sello de imagen por sus vectores, con los colores de los papeles. Volver atrás: borrar este bloque. */
(function () {
  if (window.cfsMarca || document.querySelector('script[src*="cfs-marca.js"]')) { return; }
  var s = document.createElement('script'); s.src = '/manual/estilos/cfs-marca.js?v=1'; s.defer = true; document.head.appendChild(s);
})();


/* Enlace a Verify en la cabecera (Claude 03-12-2026, Frankie 19:58: «en la cabecera (la que no es verify) hay que poner a la izquierda de "iniciar sesión" o el menú de user el logo solo "verify" con el link a verify. Debe ser del alto de INICIAR SESIÓN»; 20:00: «lima», «quítalo del móvil»).
   En todas las páginas de nexoTTK menos Verify: la palabra «verify» en vector (manual/marca/verify.svg), en el color de acento, del mismo alto que el botón de al lado, enlazada a /nexoTTK/verify/. En el móvil (menos de 600) no sale; en la tableta sí. Volver atrás: borrar este bloque. */
(function () {
  if (/^\/nexoTTK\/verify\/?$/.test(location.pathname)) { return; }
  var svg = null;
  var estilo = function () {
    if (document.getElementById('nx-enlace-verify-estilo')) { return; }
    var st = document.createElement('style'); st.id = 'nx-enlace-verify-estilo';
    st.textContent = '.nx-enlace-verify{display:inline-flex;align-items:center;flex:0 0 auto;margin-right:24px;text-decoration:none}.nx-enlace-verify svg{display:block;width:auto}@media (max-width:599px){.nx-enlace-verify{display:none}}';
    document.head.appendChild(st);
  };
  var pon = function () {
    var caja = document.querySelector('[class*="cfs-header_user"]'); if (!caja || !svg) { return; }
    var boton = caja.querySelector('button, a'); if (!boton) { return; }
    var a = caja.querySelector('a.nx-enlace-verify');
    if (!a) {
      a = document.createElement('a'); a.className = 'nx-enlace-verify'; a.href = '/nexoTTK/verify/'; a.setAttribute('aria-label', 'Verify');
      a.innerHTML = svg; caja.insertBefore(a, caja.firstChild);
      if (getComputedStyle(caja).display.indexOf('flex') < 0) { caja.style.display = 'flex'; caja.style.alignItems = 'center'; }
    }
    var b = [].filter.call(caja.children, function (x) { return x !== a; })[0];
    var h = b ? b.getBoundingClientRect().height : 0;
    if (h > 0) { a.querySelector('svg').style.height = h + 'px'; }
  };
  fetch('/manual/marca/verify.svg?v=1').then(function (r) { return r.ok ? r.text() : null; }).then(function (t) {
    if (!t) { return; } svg = t.replace(/<!--[\s\S]*?-->\s*/, ''); estilo(); pon();
    var n = 0, r = setInterval(function () { pon(); if (++n > 10) { clearInterval(r); } }, 500);
    window.addEventListener('resize', pon);
  });
})();


/* Logo de la cabecera de Verify (Claude 03-12-2026, Frankie: «la cabecera de verify debe ser como es ahora la de tatanka y sin cambiar nada las proporciones debe llevar el /verify en lima», «1», CAMBIALO 14:57). En /nexoTTK/verify/ el logo de Tatanka se cambia por cabecera-verify.svg: el mismo sello y «confirmsign» al mismo tamaño y sitio, más «/verify» en lima; todo en vector salvo el sello con brillo. La caja del logo crece lo justo (563 en vez de 408) para que no cambie la proporción. En el móvil, si no cabe, solo el logo de Tatanka (Frankie: «2», 15:04). Volver atrás: borrar este bloque. */
(function () {
  if (!/^\/nexoTTK\/verify\/?$/.test(location.pathname)) { return; }
  var svg = null, ANCHO = 563, BASE = 408;
  var pon = function () {
    var a = document.querySelector('a[class*="logoLink"]'); if (!a || !svg || a.querySelector('svg.nx-logo-verify')) { return; }
    var im = a.querySelector('img'); if (!im) { return; }
    var caja = document.createElement('span'); caja.innerHTML = svg;
    var s = caja.querySelector('svg'); if (!s) { return; }
    s.setAttribute('class', im.className + ' nx-logo-verify'); s.style.height = 'auto'; s.style.display = 'block'; s.style.flex = '0 0 auto'; s.style.maxWidth = 'none';
    im.replaceWith(s); mide();
  };
  /* La caja del logo conserva su ancho de Tatanka en cada tamaño de pantalla (408, o el del móvil); «confirmsign» ocupa ese ancho y «/verify» sigue a la derecha. */
  var mide = function () {
    var a = document.querySelector('a[class*="logoLink"]'), s = a && a.querySelector('svg.nx-logo-verify'); if (!s) { return; }
    var w = a.clientWidth * ANCHO / BASE, x = a.getBoundingClientRect().left, tope = Infinity;
    /* Si no cabe entero antes de «Iniciar sesión» (móvil), va solo el logo de Tatanka, sin «/verify» (Frankie, 03-12-2026 15:04: «2»). */
    [].forEach.call(document.querySelectorAll('header button, header a'), function (e) { if (e === a || a.contains(e) || !e.offsetParent) { return; } var r = e.getBoundingClientRect(), al = a.getBoundingClientRect(); if (r.left > x + 40 && r.top < al.bottom && r.bottom > al.top) { tope = Math.min(tope, r.left); } });
    var cabe = tope === Infinity || w <= tope - 16 - x;
    s.setAttribute('viewBox', cabe ? '0 0 ' + ANCHO + ' 93' : '0 0 ' + BASE + ' 93');
    s.setAttribute('aria-label', cabe ? 'confirmsign/verify' : 'confirmsign');
    s.style.width = (cabe ? w : a.clientWidth).toFixed(1) + 'px';
  };
  window.addEventListener('resize', mide);
  fetch('/nexoTTK/estilos/cabecera-verify.svg?v=1').then(function (r) { return r.ok ? r.text() : null; }).then(function (t) {
    if (!t) { return; } svg = t.replace(/<!--[\s\S]*?-->/, ''); pon();
    var n = 0, r = setInterval(function () { pon(); if (++n > 10) { clearInterval(r); } }, 500);
  });
})();


/* Logo del pie (Claude 17-11-2026, Frankie: «en los footer, el logo tiene que ser este»): en el pie va el logo de línea en blanco de los parches nuevos, no el cromado. Volver atrás: borrar este bloque. */
(function () {
  var cambia = function () {
    var im = document.querySelectorAll('footer img[src*="cfs-logo"]');
    for (var i = 0; i < im.length; i++) {
      im[i].removeAttribute('srcset'); im[i].src = '/nexoTTK/estilos/logo-confirmsign-linea-blanco.png?v=1'; im[i].style.height = 'auto';
    }
  };
  /* El pie de Tatanka queda fijo detrás de la página y se descubre al final; su hueco lo calculaba el código de Tatanka, que el nexo quita. Aquí el hueco mide siempre lo que mide el pie, para que se vea entero. */
  var hueco = function () {
    var capa = document.querySelector('[class*="FooterReveal-module"][class*="__footerLayer"]');
    var area = document.querySelector('[class*="FooterReveal-module"][class*="__revealArea"]');
    if (!capa || !area) { return; }
    /* Si el pie es más alto que la pantalla (en móvil), no se queda fijo detrás: va a continuación de la página, para que se vea desde arriba. */
    var alto = capa.offsetHeight > window.innerHeight;
    if (capa.style.position !== (alto ? 'relative' : '')) { capa.style.position = alto ? 'relative' : ''; }
    if (area.style.height !== (alto ? 'auto' : '')) { area.style.height = alto ? 'auto' : ''; }
    var val = capa.offsetHeight + 'px';
    if (area.style.getPropertyValue('--footer-reveal-height') !== val) { area.style.setProperty('--footer-reveal-height', val); }
  };
  /* Tatanka puede volver a pintar el pie después de cargar y perder el hueco (pasaba en los canales: el pie tapaba la última pregunta). Se vuelve a comprobar al hacer scroll, una vez por fotograma y solo si ha cambiado (17-11-2026). */
  var pendiente = false;
  window.addEventListener('scroll', function () { if (pendiente) { return; } pendiente = true; requestAnimationFrame(function () { pendiente = false; hueco(); }); }, { passive: true });
  var empieza = function () {
    cambia(); hueco();
    var capa = document.querySelector('[class*="FooterReveal-module"][class*="__footerLayer"]');
    if (capa && window.ResizeObserver) { new ResizeObserver(hueco).observe(capa); }
    window.addEventListener('resize', hueco); window.addEventListener('load', hueco);
  };
  if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', empieza); } else { empieza(); }
})();

/* Imágenes de las tarjetas de los carruseles: se cargan desde el principio, para que ninguna tarjeta entre en blanco al moverse el carrusel (Claude, 17-11-2026, auditoría de carruseles; Frankie: «monta»). */
(function () {
  var pon = function () {
    Array.prototype.forEach.call(document.querySelectorAll('[class*="DraftCarouselItem-module"] img[loading="lazy"]'), function (i) { i.loading = 'eager'; });
  };
  var empieza = function () { pon(); setTimeout(pon, 1500); setTimeout(pon, 4000); };
  if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', empieza); } else { empieza(); }
})();

/* Página de preguntas frecuentes (Claude 17-11-2026, Frankie: «ok»). Tatanka pinta aquí por error el texto legal de relleno; el nexo lee las preguntas del gestor de contenidos, en directo: el grupo «Dudas más habituales», que es el que tiene puesto la ficha «100/FTR - FAQs» del gestor. La entrada de esa ficha no se puede leer sin contraseña, así que no sale. */
(function () {
  if (!/\/faqs\/?$/.test(location.pathname)) { return; }
  var sec = document.querySelector('section[class*="FooterContentPage-module"][class*="__draftSection"]');
  if (!sec || sec.getAttribute('data-nexo-faq')) { return; }
  sec.setAttribute('data-nexo-faq', '1');
  var D = 'DraftDetailFAQSection-module__R3IxoG__';
  function esc(s) { return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function md(t) {
    return String(t || '').split(/\n\s*\n/).map(function (p) {
      var h = esc(p.trim()).replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>').replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, function (m, txt, url) {
        var u = url.replace(/&amp;/g, '&');
        if (/^\/[^\/]/.test(u)) { u = '/nexoTTK' + u.replace(/\/?$/, '/'); }
        return '<a href="' + esc(u) + '">' + txt + '</a>';
      });
      return p.trim() ? '<p>' + h.replace(/\n/g, '<br>') + '</p>' : '';
    }).join('');
  }
  fetch('https://cms-sandbox.confirmsign.com/api/faq-groups?filters[documentId][$eq]=yfezs963yy1jlte7l938hwl6&populate=faqs', { credentials: 'omit' })
    .then(function (r) { return r.ok ? r.json() : null; })
    .then(function (j) {
      var g = j && j.data && j.data[0]; if (!g || !g.faqs || !g.faqs.length) { return; }
      var fs = g.faqs.slice(), mitad = Math.ceil(fs.length / 2);
      function col(lista) {
        return '<section class="' + D + 'cfs-column"><dl class="' + D + 'cfs-list">' + lista.map(function (f) {
          return '<div class="' + D + 'cfs-item"><dt class="' + D + 'cfs-question"><button type="button" aria-expanded="false" class="' + D + 'cfs-questionButton"><span class="' + D + 'cfs-questionText">' + esc(f.question) + '</span><span class="' + D + 'cfs-icon" aria-hidden="true">+</span></button></dt><dd class="' + D + 'cfs-answerWrapper"><div class="' + D + 'cfs-answerInner"><div class="' + D + 'cfs-answer">' + md(f.answer) + '</div></div></dd></div>';
        }).join('') + '</dl></section>';
      }
      Array.prototype.forEach.call(sec.children, function (c) { if (c.tagName !== 'H1') { c.hidden = true; } });
      var caja = document.createElement('div'); caja.className = 'nx-faq-pagina';
      caja.innerHTML = '<h2>' + esc(g.name) + '</h2><div class="' + D + 'cfs-grid">' + col(fs.slice(0, mitad)) + col(fs.slice(mitad)) + '</div>';
      sec.appendChild(caja);
      caja.addEventListener('click', function (e) {
        var b = e.target.closest('button[aria-expanded]'); if (!b) { return; }
        var abre = b.getAttribute('aria-expanded') !== 'true';
        b.setAttribute('aria-expanded', abre ? 'true' : 'false');
        b.querySelector('[class*="cfs-icon"]').classList.toggle(D + 'cfs-iconOpen', abre);
        b.closest('[class*="cfs-item"]').querySelector('dd').classList.toggle(D + 'cfs-answerWrapperOpen', abre);
      });
    }).catch(function () {});
})();
/* Buscador de plantillas (Claude 17-11-2026, Frankie: «los estilos manda Sketch y la estructura la web»; «hazlo»). El motor trae el buscador de Tatanka en directo; aquí se enseña lo que Tatanka deja escondido hasta que corre su programa (los trozos que llegan aparte, «S:», van al hueco que les toca, «B:» o «P:»), se le ponen las piezas de la casa (casilla, campo, selector, chip, botón) y se hace funcionar (también en Depósito y Publicación, que en Tatanka son el mismo buscador y al filtrar pasan a él): filtros, «Limpiar», búsqueda, orden, resultados por página y páginas. Las etiquetas de cada filtro salen de Tatanka (las añade el motor v10). Los enlaces al buscador (también los del menú de componentes) llevan «page=1» para que un navegador que guardó la copia vieja pida la nueva. Volver atrás: borrar este bloque. */
(function () {
  function enlaces() {
    Array.prototype.forEach.call(document.querySelectorAll('a[href]'), function (a) {
      var h = a.getAttribute('href'), m = h && h.match(/^(?:https:\/\/www\.m-cfs\.us)?\/nexoTTK\/search\/?(?:\?(.*))?$/);
      if (m && !/(^|&)page=/.test(m[1] || '')) { a.setAttribute('href', '/nexoTTK/search/?' + (m[1] ? m[1] + '&' : '') + 'page=1'); }
    });
  }
  function muestraEscondido() {
    var vueltas = 0, quedan;
    do { quedan = 0; Array.prototype.forEach.call(document.querySelectorAll('div[hidden][id^="S:"]'), function (s) {
      var num = s.id.slice(2), p = document.getElementById('P:' + num);
      if (p) { while (s.firstChild) { p.parentNode.insertBefore(s.firstChild, p); } p.parentNode.removeChild(p); s.parentNode.removeChild(s); quedan++; return; }
      var t = document.getElementById('B:' + num); if (!t) { return; }
      quedan++;
      var n = t.nextSibling, hondo = 0;
      while (n) { var sig = n.nextSibling; if (n.nodeType === 8) { if (n.data === '/$') { if (hondo === 0) { n.parentNode.removeChild(n); break; } hondo--; } else if (/^\$/.test(n.data)) { hondo++; } } n.parentNode.removeChild(n); n = sig; }
      var antes = t.previousSibling; if (antes && antes.nodeType === 8 && /^\$/.test(antes.data)) { antes.parentNode.removeChild(antes); }
      while (s.firstChild) { t.parentNode.insertBefore(s.firstChild, t); }
      t.parentNode.removeChild(t); s.parentNode.removeChild(s);
    }); vueltas++; } while (quedan && vueltas < 5);
  }
  window.nxMuestraEscondido = muestraEscondido;
  function buscador() {
    muestraEscondido();
    var raiz = document.querySelector('[class*="DraftCatalog-module__"][class*="__layout"]'); if (!raiz) { return; }
    document.documentElement.classList.add('nx-buscador');
    var Q = function (sel, d) { return Array.prototype.slice.call((d || document).querySelectorAll(sel)); };
    var et = {}; try { JSON.parse(document.getElementById('nx-etiquetas').textContent).forEach(function (t) { et[t[2] + '|' + t[1]] = String(t[0]); }); } catch (e) {}
    var CAT = { 'canales': 'Channels', 'por componentes': 'Component', 'por aplicación': 'Application', 'por sector': 'Sector', 'por subsector': 'Subsector', 'por sección': 'Service' };
    var url = new URLSearchParams(location.search);
    var puestos = url.getAll('tagIds');
    function ir(c) {
      var p = new URLSearchParams();
      var q = ('q' in c) ? c.q : url.get('q'); if (q) { p.set('q', q); }
      if (url.get('components') && !c.sinComponentes) { p.set('components', url.get('components')); }
      (c.tags || puestos).forEach(function (t) { p.append('tagIds', t); });
      var s = ('sort' in c) ? c.sort : url.get('sort'); if (s && s !== 'relevance') { p.set('sort', s); }
      var z = ('pageSize' in c) ? c.pageSize : url.get('pageSize'); if (z && z !== '12') { p.set('pageSize', z); }
      p.set('page', String(c.page || 1));
      location.href = '/nexoTTK/search/?' + p.toString();
    }
    function tituloDe(g) { var t = g.querySelector('[class*="__trigger"] span'); return t ? t.textContent.trim() : ''; }
    function idDe(cb) {
      var g = cb.closest('section'); var c = CAT[tituloDe(g).toLowerCase()]; var l = cb.closest('label').textContent.trim();
      if (c === 'Channels') { return et['Channels|' + l.replace(/^Canal /, 'Canal Principal ')] || et['Channels|' + l]; }
      return et[c + '|' + l];
    }
    function quita(ids) { return puestos.filter(function (t) { return ids.indexOf(t) < 0; }); }
    var sinTildes = function (s) { return s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''); };
    Q('aside input[type=checkbox]').forEach(function (cb) {
      cb.classList.add('casilla');
      cb.addEventListener('change', function () {
        var id = idDe(cb); if (!id) { cb.checked = !cb.checked; return; }
        if (!cb.checked && puestos.indexOf(id) < 0 && url.get('components')) { ir({ sinComponentes: true }); return; }
        ir({ tags: cb.checked ? puestos.concat([id]) : quita([id]) });
      });
    });
    Q('aside section').forEach(function (g) {
      var b = g.querySelector('[class*="__trigger"]'), panel = g.querySelector('[class*="__panel"]');
      if (b && panel) { b.addEventListener('click', function () { var abre = b.getAttribute('aria-expanded') !== 'true'; b.setAttribute('aria-expanded', abre ? 'true' : 'false'); panel.setAttribute('data-expanded', abre ? 'true' : 'false'); panel.setAttribute('aria-hidden', abre ? 'false' : 'true'); }); }
      var lim = g.querySelector('[class*="clearGroupButton"]');
      if (lim) { lim.addEventListener('click', function () { ir({ tags: quita(Q('input[type=checkbox]:checked', g).map(idDe).filter(Boolean)) }); }); }
      var bus = g.querySelector('input[type=search]');
      if (bus) {
        bus.classList.add('campo');
        bus.addEventListener('input', function () { var v = sinTildes(bus.value.trim()); Q('li', g).forEach(function (li) { li.hidden = v !== '' && sinTildes(li.textContent).indexOf(v) < 0; }); });
        bus.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); } });
      }
    });
    Q('[class*="ClearFiltersButton-module__"], [class*="ActiveFilterChips-module__"][class*="__clearButton"]').forEach(function (b) { b.addEventListener('click', function () { ir({ tags: [], sinComponentes: true }); }); });
    Q('[class*="ActiveFilterChips-module__"][class*="__chip"]').forEach(function (b) {
      b.classList.add('chip');
      b.addEventListener('click', function () {
        var cat = sinTildes((b.querySelector('[class*="__category"]') || { textContent: '' }).textContent.replace(':', '').trim());
        var val = b.textContent.replace(/×/g, '').replace(/^[^:]*:/, '').trim();
        var cands = Q('aside input[type=checkbox]:checked').filter(function (cb) { return cb.closest('label').textContent.trim() === val; });
        if (cands.length > 1) { cands = cands.filter(function (cb) { var t = sinTildes(tituloDe(cb.closest('section')).replace(/^Por /, '')); return t.slice(0, 5) === cat.slice(0, 5); }); }
        var id = cands[0] && idDe(cands[0]); if (id && puestos.indexOf(id) > -1) { ir({ tags: quita([id]) }); } else if (url.get('components')) { ir({ sinComponentes: true }); }
      });
    });
    var f = document.querySelector('form[class*="SearchBar-module__"]');
    if (f) { f.addEventListener('submit', function (e) { e.preventDefault(); var i = f.querySelector('input'); ir({ q: i ? i.value.trim() : '' }); }); }
    Q('select[class*="DraftSortBar-module__"]').forEach(function (s) { s.classList.add('selector'); s.addEventListener('change', function () { ir({ sort: s.value }); }); });
    Q('select[class*="DraftPagination-module__"]').forEach(function (s) { s.classList.add('selector'); s.addEventListener('change', function () { ir({ pageSize: s.value }); }); });
    var info = document.querySelector('[class*="DraftPagination-module__"][class*="__info"]');
    var m = info && info.textContent.match(/(\d+)\D+(\d+)/), pag = m ? +m[1] : 1, total = m ? +m[2] : 1;
    Q('button[class*="DraftPagination-module__"]').forEach(function (b) {
      var txt = b.textContent.trim(); var a = /anterior/i.test(txt) ? pag - 1 : /siguiente/i.test(txt) ? pag + 1 : null; if (a === null) { return; }
      b.classList.add('boton', 'boton-secundario');
      b.disabled = a < 1 || a > total;
      b.addEventListener('click', function () { if (!b.disabled) { ir({ page: a }); } });
    });
  }
  function arranca() {
    if (/^\/nexoTTK\/plantillas\/integraciones\/?$/.test(location.pathname) && !document.documentElement.hasAttribute('data-nx-copia')) { location.replace('/nexoTTK/'); return; } /* Tatanka manda a Inicio a quien no ha iniciado sesión; con copia del área de usuario (18-11-2026) se queda */
    enlaces(); if (/^\/nexoTTK\/(search|deposito|publicacion)\/?$/.test(location.pathname)) { buscador(); }
  }
  if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', arranca); } else { arranca(); }
})();

/* Parte de usuario (Claude 18-11-2026, Frankie: «CAMBIAR»; «todo con los estilos acordados»). Tatanka solo la da con sesión; el nexo la monta con los mismos datos en directo: Mis plantillas sale del buscador (las plantillas de Confirmsign, más nuevas primero, con sus componentes y fecha, que añade el motor v12) y Editar plantilla es la ficha de esa plantilla con la barra de edición abajo. Piezas del sistema: la cabecera con la cuenta, la fila de plantilla (la tarjeta de plantilla en horizontal), los botones de la casa (Editar principal; Suspender y Eliminar secundarios, sin rojo) y la barra de edición en noche con Metadatos y Guardar. Los nombres de los apartados son los de la interfaz de Tatanka. Los botones que en Tatanka cambian algo aquí no hacen nada. «Iniciar sesión» lleva a Mis plantillas, como si se hubiera entrado. Volver atrás: borrar este bloque. */
(function () {
  var d = document, ruta = location.pathname;
  var esLista = /^\/nexoTTK\/perfil\/mis-plantillas\/?$/.test(ruta), esEdicion = /^\/nexoTTK\/perfil\/mis-plantillas\/edit\/\d+\/?$/.test(ruta);
  var MIS = '/nexoTTK/perfil/mis-plantillas/?page=1', AREA = '/nexoTTK/area-de-usuario/'; /* 18-11-2026: «Iniciar sesión» lleva a Mis plantillas, como en Tatanka (solo para quien ha entrado en m-cfs.us) */
  function Q(sel, r) { return Array.prototype.slice.call((r || d).querySelectorAll(sel)); }
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function sesion() {
    var nav1 = Q('a').filter(function (a) { return /^(Todos los canales|Canal eMail|Canal móvil|Canal postal|Depósito|Publicación|Integración)$/.test(a.textContent.trim()); });
    ['Mis plantillas', 'Mi perfil', 'Facturación', 'Estadísticas'].forEach(function (t, i) { if (nav1[i]) { nav1[i].textContent = t; nav1[i].setAttribute('href', MIS); nav1[i].classList.toggle('nx-activo', i === 0); } });
    nav1.slice(4).forEach(function (a) { (a.parentElement && a.parentElement.tagName === 'LI' ? a.parentElement : a).style.display = 'none'; });
    var nav2 = Q('a').filter(function (a) { return /^(Todos los componentes|Textos|Imágenes|Esquemas|Adjuntos|Formularios|Firmas|Identificación)$/.test(a.textContent.trim()); });
    ['Todas mis plantillas', 'Borradores', 'Publicadas', 'Componentes', 'Integraciones'].forEach(function (t, i) { if (nav2[i]) { nav2[i].textContent = t; nav2[i].setAttribute('href', MIS); } });
    nav2.slice(5).forEach(function (a) { (a.parentElement && a.parentElement.tagName === 'LI' ? a.parentElement : a).style.display = 'none'; });
    var b = Q('a,button').filter(function (x) { return /Iniciar sesi/.test(x.textContent); })[0];
    if (b) { b.classList.add('nx-cuenta'); b.innerHTML = '<span class="nx-cuenta-inicial">CS</span><span>Confirmsign CFS</span>'; if (b.tagName === 'A') { b.setAttribute('href', MIS); } }
  }
  /* Ventana de confirmación (Claude 18-11-2026, Frankie: «este mensaje no puede ser de navegador, tiene que ser web»; «CAMBIAR»). Pieza del Sketch «Bloques/Ventana de confirmación»: velo noche, ventana blanca con radio y sombra de tarjeta, título y texto centrados, botones en fila y centrados: Cancelar en verde (la opción segura) y la acción en contorno. Se cierra con la equis, con Escape o pulsando fuera. En el nexo la acción no hace nada. */
  function confirma(titulo, texto, accion, alAceptar) {
    var v = d.createElement('div'); v.className = 'nx-ventana-velo ventana-velo';
    v.innerHTML = '<div class="nx-ventana ventana" role="dialog" aria-modal="true" aria-labelledby="nx-ventana-titulo"><button type="button" class="nx-ventana-cerrar ventana-cerrar" aria-label="Cerrar"></button><h2 class="nx-ventana-titulo ventana-titulo" id="nx-ventana-titulo">' + esc(titulo) + '</h2><p class="nx-ventana-texto ventana-texto">' + esc(texto) + '</p><div class="nx-ventana-botones ventana-botones"><button type="button" class="boton boton-principal nx-ventana-no">CANCELAR</button><button type="button" class="boton boton-secundario nx-ventana-si">' + esc(accion) + '</button></div></div>';
    var cierra = function () { d.removeEventListener('keydown', tecla); if (v.parentNode) { v.parentNode.removeChild(v); } };
    var tecla = function (e) { if (e.key === 'Escape') { cierra(); } };
    v.addEventListener('click', function (e) { if (e.target === v) { cierra(); } });
    v.querySelector('.nx-ventana-cerrar').addEventListener('click', cierra);
    v.querySelector('.nx-ventana-no').addEventListener('click', cierra);
    v.querySelector('.nx-ventana-si').addEventListener('click', function () { cierra(); if (alAceptar) { alAceptar(); } });
    d.addEventListener('keydown', tecla); d.body.appendChild(v); v.querySelector('.nx-ventana-no').focus();
  }
  function lista() {
    if (window.nxMuestraEscondido) { window.nxMuestraEscondido(); }
    d.documentElement.classList.add('nx-usuario', 'nx-mis-plantillas');
    var datos = {}; try { JSON.parse(d.getElementById('nx-mis-plantillas').textContent).forEach(function (x) { datos[x.id] = x; }); } catch (e) {}
    var grid = d.querySelector('ul[class*="DraftGrid-module__"]'); if (!grid) { return; }
    var cont = grid.closest('[class*="DraftCatalog-module__"][class*="__layout"]');
    var caja = d.createElement('section'); caja.className = 'nx-mis-plantillas-caja';
    caja.innerHTML = '<h1 class="nx-mis-plantillas-titulo">Mis plantillas</h1>';
    Q('li', grid).forEach(function (li) {
      var id = (li.id.match(/(\d+)$/) || [])[1]; if (!id) { return; }
      var x = datos[id] || {}, img = li.querySelector('img'), tit = li.querySelector('h3'), aut = li.querySelector('[class*="__info-author"]');
      var precio = (li.textContent.match(/GRATIS|[\d.,]+\s?€/) || ['GRATIS'])[0];
      var f = x.fecha ? x.fecha.slice(0, 10).split('-').reverse().join('/') : '';
      var fila = d.createElement('article'); fila.className = 'nx-fila-plantilla';
      fila.innerHTML = '<a class="nx-fila-foto" href="/nexoTTK/perfil/mis-plantillas/edit/' + id + '/"></a>' +
        '<div class="nx-fila-centro"><h3 class="nx-fila-titulo"></h3><span class="nx-fila-autor"></span>' +
        (x.componentes && x.componentes.length ? '<span class="nx-fila-etiqueta">Componentes incluidos</span><div class="nx-fila-chips">' + x.componentes.map(function (c) { return '<span class="chip">' + esc(c) + '</span>'; }).join('') + '</div>' : '') +
        (x.servicios && x.servicios.length ? '<span class="nx-fila-etiqueta">Servicios involucrados</span><div class="nx-fila-chips">' + x.servicios.map(function (c) { return '<span class="chip">' + esc(c) + '</span>'; }).join('') + '</div>' : '') + '</div>' + /* 18-11-2026 «CAMBIAR»: servicios, valoración y ventas como en Tatanka */
        '<div class="nx-fila-lado"><span class="nx-fila-precio">' + esc(precio) + '</span>' + (typeof x.valoracion === 'number' || typeof x.ventas === 'number' ? '<span class="nx-fila-datos">' + (typeof x.valoracion === 'number' ? '<span class="nx-fila-valoracion" aria-label="Valoración ' + String(x.valoracion).replace('.', ',') + ' de 5">' + String(x.valoracion).replace('.', ',') + ' de 5</span>' : '') + (typeof x.ventas === 'number' ? '<span class="nx-fila-ventas">Ventas: ' + x.ventas + '</span>' : '') + '</span>' : '') + (f ? '<span class="nx-fila-fecha">Última actualización ' + f + '</span>' : '') +
        '<a class="boton boton-principal" href="/nexoTTK/perfil/mis-plantillas/edit/' + id + '/">EDITAR</a><button type="button" class="boton boton-secundario">' + (/suspend|inactiv|paus/i.test(String(x.estado || '')) ? 'REACTIVAR' : 'SUSPENDER') + '</button><a class="nx-fila-eliminar" href="#" role="button">Eliminar plantilla</a></div>'; /* 18-11-2026 «CAMBIAR»: Eliminar pasa a enlace pequeño en gris con confirmación; Suspender dice Reactivar si la plantilla está suspendida */
      if (img) { var im = img.cloneNode(true); im.removeAttribute('style'); im.removeAttribute('srcset'); im.removeAttribute('sizes'); fila.querySelector('.nx-fila-foto').appendChild(im); }
      fila.querySelector('.nx-fila-titulo').innerHTML = tit ? tit.innerHTML : '';
      fila.querySelector('.nx-fila-autor').textContent = aut ? aut.textContent.trim() : '';
      var del = fila.querySelector('.nx-fila-eliminar'); if (del) { del.addEventListener('click', function (e) { e.preventDefault(); confirma('¿Eliminar esta plantilla?', '«' + (tit ? tit.textContent.trim() : 'Esta plantilla') + '» se borrará y no se puede deshacer.', 'ELIMINAR'); }); }
      caja.appendChild(fila);
    });
    var pag = d.querySelector('nav[class*="DraftPagination-module__"]');
    if (pag) {
      var info = pag.querySelector('[class*="__info"]'), m = info && info.textContent.match(/(\d+)\D+(\d+)/), n = m ? +m[1] : 1, tot = m ? +m[2] : 1;
      var np = d.createElement('nav'); np.className = 'nx-mis-plantillas-paginas';
      np.innerHTML = '<span>' + (info ? esc(info.textContent.trim()) : '') + '</span><span class="nx-mis-plantillas-flechas"><a class="boton boton-secundario' + (n <= 1 ? ' nx-apagado' : '') + '" href="/nexoTTK/perfil/mis-plantillas/?page=' + Math.max(1, n - 1) + '">ANTERIOR</a><a class="boton boton-secundario' + (n >= tot ? ' nx-apagado' : '') + '" href="/nexoTTK/perfil/mis-plantillas/?page=' + Math.min(tot, n + 1) + '">SIGUIENTE</a></span>';
      caja.appendChild(np);
    }
    if (cont) { cont.parentNode.replaceChild(caja, cont); }
    var form = d.querySelector('form[class*="SearchBar-module__"]'); if (form) { form.style.display = ''; form.classList.add('nx-buscador-usuario'); form.parentNode.insertBefore(form, form.parentNode.firstChild); }
  }
  function edicion() {
    /* Maqueta de edición en su sitio (Frankie, 18-11-2026): una sola barra, bajo el menú al entrar y fija abajo al bajar; cada parte editable con contorno y lápiz; la columna derecha apagada. No guarda nada todavía. */
    d.documentElement.classList.add('nx-usuario', 'nx-edicion');
    var LAPIZ = '<span class="nx-ed-lapiz" aria-hidden="true"><span class="icono" data-icono="pencil-edit-02"></span></span>';
    var hazBarra = function (arriba) {
      var b = d.createElement('div'); b.className = 'franja-accion nx-barra-edicion nx-barra-lima' + (arriba ? ' nx-barra-arriba' : ' franja-accion-abajo franja-accion-oculta nx-barra-abajo'); /* 02-12-2026 (Frankie, CAMBIALO): la franja de acción del manual. */
      b.innerHTML = '<div class="franja-accion-dentro nx-barra-edicion-dentro"><span class="franja-accion-texto nx-barra-edicion-texto"></span><span class="franja-accion-botones nx-barra-edicion-botones"><button type="button" class="boton boton-secundario nx-ed-guardar">GUARDAR</button><button type="button" class="boton boton-principal nx-ed-publicar">PUBLICAR</button><button type="button" class="nx-ed-ojo" title="Ver como la verá todo el mundo" aria-label="Ver como la verá todo el mundo"><span class="icono" data-icono="view" aria-hidden="true"></span></button></span></div>';
      return b;
    };
    var arriba = hazBarra(true), abajo = hazBarra(false);
    d.body.appendChild(abajo);
    var aviso = function (txt) { var t = d.querySelector('.nx-ed-aviso'); if (!t) { t = d.createElement('div'); t.className = 'nx-ed-aviso'; d.body.appendChild(t); } t.textContent = txt; t.classList.add('nx-ed-aviso-ver'); clearTimeout(t._h); t._h = setTimeout(function () { t.classList.remove('nx-ed-aviso-ver'); }, 3200); };
    var marca = function (el, texto) {
      if (!el || el.classList.contains('nx-ed')) { return; }
      el.classList.add('nx-ed'); el.insertAdjacentHTML('beforeend', LAPIZ);
      if (texto) { el.setAttribute('contenteditable', 'true'); el.setAttribute('spellcheck', 'true'); }
    };
    /* Caso entradilla (Frankie, 18-11-2026: «tiene que permitir añadir negritas, cursivas… es un p, no se pueden poner enlaces, solo editar el p»): al seleccionar texto sale una barra pequeña con Negrita, Cursiva, Subrayado y Quitar formato. Solo párrafos: Intro hace un párrafo nuevo; no hay títulos, listas ni enlaces; lo pegado entra como texto sin formato. */
    var barraF = null;
    var formato = function (zona) {
      zona.classList.add('nx-ed-rico');
      if (!barraF) {
        barraF = d.createElement('div'); barraF.className = 'nx-ed-formato'; barraF.setAttribute('role', 'toolbar'); barraF.setAttribute('aria-label', 'Formato del texto');
        barraF.innerHTML = '<button type="button" data-c="bold" title="Negrita"><b>N</b></button><button type="button" data-c="italic" title="Cursiva"><i>C</i></button><button type="button" data-c="underline" title="Subrayado"><u>S</u></button><button type="button" data-c="removeFormat" title="Quitar formato">✕</button>';
        d.body.appendChild(barraF);
        barraF.addEventListener('mousedown', function (e) { e.preventDefault(); });
        barraF.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) { return; } d.execCommand(b.getAttribute('data-c'), false, null); pinta(); });
      }
      var pinta = function () {
        var sel = window.getSelection(); if (!sel.rangeCount || sel.isCollapsed) { barraF.classList.remove('nx-ed-formato-ver'); return; }
        var r = sel.getRangeAt(0), z = (r.commonAncestorContainer.nodeType === 1 ? r.commonAncestorContainer : r.commonAncestorContainer.parentElement).closest('.nx-ed-rico');
        if (!z) { barraF.classList.remove('nx-ed-formato-ver'); return; }
        var q = r.getBoundingClientRect();
        barraF.style.left = Math.max(nxMed('--ttk-espacio-8'), q.left + q.width / 2 - nxMed('--nx-barra-formato-ancho') / 2 + window.scrollX) + 'px'; barraF.style.top = (q.top + window.scrollY - nxMed('--nx-barra-formato-arriba')) + 'px';
        ['bold', 'italic', 'underline'].forEach(function (c) { var b = barraF.querySelector('[data-c="' + c + '"]'); b.classList.toggle('nx-on', d.queryCommandState(c)); });
        barraF.classList.add('nx-ed-formato-ver');
      };
      if (!barraF._sel) { barraF._sel = 1; d.addEventListener('selectionchange', pinta); }
      try { d.execCommand('defaultParagraphSeparator', false, 'p'); } catch (x) {}
      zona.addEventListener('paste', function (e) { e.preventDefault(); var t = (e.clipboardData || window.clipboardData).getData('text'); d.execCommand('insertText', false, t); });
      zona.addEventListener('keydown', function (e) { if ((e.metaKey || e.ctrlKey) && /^k$/i.test(e.key)) { e.preventDefault(); } });
      zona.addEventListener('drop', function (e) { e.preventDefault(); });
    };
    var monta = function () {
      var h = d.querySelector('main h1'), lat = d.querySelector('.lat');
      if (!h || !lat) { return false; }
      var tit = h.textContent.trim();
      arriba.querySelector('.nx-barra-edicion-texto').innerHTML = '<span class="franja-accion-linea nx-barra-linea"><span class="nx-barra-tit"><b>Estás editando:</b> ' + esc(tit) + '</span><span class="nx-barra-sep">·</span><button type="button" class="nx-ed-meta nx-ed-meta-link">Ver metadatos</button></span><span class="franja-accion-aviso nx-barra-aviso">Pulsa cualquier parte con contorno para cambiarla. Cuando la publiques, el equipo de Confirmsign la revisará y validará antes de que sea pública.</span>';
      abajo.querySelector('.nx-barra-edicion-texto').innerHTML = '<span class="franja-accion-linea nx-barra-linea"><span class="nx-barra-tit">Editando · ' + esc(tit) + '</span><span class="nx-barra-sep">·</span><button type="button" class="nx-ed-meta nx-ed-meta-link">Ver metadatos</button></span>';
      var cab = d.querySelector('header'); if (cab && !arriba.parentNode) { cab.insertAdjacentElement('afterend', arriba); }
      /* 02-12-2026 (Frankie, CAMBIALO: «las bandas flotantes, ambas deben comportarse igual»): el comportamiento (copia fija abajo al bajar, apoyada sobre el pie) lo hace el guion del manual, cfs-franja.js, con esta pareja de franjas. */
      abajo.id = 'nx-franja-abajo'; arriba.setAttribute('data-franja-abajo', '#nx-franja-abajo');
      if (!d.querySelector('script[src*="cfs-franja.js"]')) { var sf = d.createElement('script'); sf.src = '/manual/estilos/cfs-franja.js?v=20261202e'; d.head.appendChild(sf); }
      Q('.nx-ed-guardar').forEach(function (b) { b.addEventListener('click', function () { aviso('Esto es una maqueta: todavía no guarda en Tatanka.'); }); });
      /* Datos para Google, cada uno junto a lo que refleja (Frankie, 18-11-2026): el título de Google bajo el título de la plantilla y el texto de Google bajo la entradilla. La dirección y la dirección principal las pone Confirmsign: se ven, no se cambian. METADATOS de la barra lleva hasta el primero. */
      var metaV = null;
      var metaMonta = function () {
        var md = function (n) { var m = d.querySelector('meta[name="' + n + '"]'); return m ? m.getAttribute('content') || '' : ''; };
        var can = (d.querySelector('link[rel="canonical"]') || {}).href || '';
        var slug = (can.split('/').filter(Boolean).slice(-2, -1)[0]) || '';
        var host = location.host.replace(/^www\./, '');
        var FAV = '/nexo-motor/?a=' + encodeURIComponent('/favicon.ico');
        var cab = '<span class="nx-ed-google-sitio"><span class="nx-ed-google-fav"><img alt="" src="' + esc(FAV) + '"></span><span class="nx-ed-google-nom"><b>Confirmsign</b><span class="nx-ed-google-url">https://' + esc(host) + ' › ' + esc(slug) + '</span></span></span>';
        /* El anuncio de la plantilla en Google sale una sola vez, entero, al final de la segunda caja; cada caja empieza por su campo (Frankie, 18-11-2026: «esto no debe ser cabecera, es el anuncio de la plantilla»). */
        var caja = function (cls, eb, campo, ayuda, valor, max, filas, nota, anuncio) {
          var z = d.createElement('section'); z.className = 'nx-ed nx-ed-gc ' + cls; z.setAttribute('aria-label', campo);
          z.innerHTML = '<label class="nx-ed-campo"><span>' + campo + '</span><small class="nx-ed-gz-ayuda">' + ayuda + '</small>' + (filas > 1 ? '<textarea rows="' + filas + '"></textarea>' : '<input type="text">') + '<small class="nx-ed-gc-cuenta"></small></label>' +
            (nota ? '<p class="nx-ed-gc-nota">' + nota + '</p>' : '') +
            (anuncio ? '<p class="nx-ed-gz-eb">Así sale tu plantilla en buscadores</p><p class="nx-ed-gc-nota">Así la verá quien la busque en Google y en otros buscadores: el título que has puesto arriba, la dirección y este texto.</p><div class="nx-ed-google nx-ed-google-real">' + cab + '<span class="nx-ed-google-tit"></span><span class="nx-ed-google-desc"></span></div>' : '');
          z.insertAdjacentHTML('beforeend', LAPIZ);
          var f = z.querySelector('input,textarea'); f.value = valor;
          z._f = f; z._max = max; return z;
        };
        var zt = caja('nx-ed-gc-tit', '', 'Título en buscadores', 'Es la línea grande y azul que se pulsa en Google y en otros buscadores. Di qué es el documento con las palabras que usaría alguien para buscarlo. Hasta 60 letras: si pasas, el buscador lo corta.', d.title, 60, 1, 'Verás cómo queda en «Así sale tu plantilla en buscadores», debajo de la entradilla. La dirección de la página la pone Confirmsign; no se cambia.', false);
        var zd = caja('nx-ed-gc-desc', '', 'Texto en buscadores', 'Son las dos líneas grises que salen debajo del título en los buscadores. Cuenta para qué sirve el documento y qué se puede hacer con él. Hasta 155 letras.', md('description'), 155, 3, '', true);
        cont.insertAdjacentElement('afterend', zt);
        var ent = d.querySelector('.nx-ed-entradilla'); ent = ent ? (ent.closest('.lead') || ent) : zt; ent.insertAdjacentElement('afterend', zd);
        var pinta = function () {
          var t = zt._f.value, ds = zd._f.value;
          zd.querySelector('.nx-ed-google-tit').textContent = t.length > 60 ? t.slice(0, 59) + '…' : t;
          zd.querySelector('.nx-ed-google-desc').textContent = ds.length > 155 ? ds.slice(0, 154) + '…' : ds;
          [zt, zd].forEach(function (z) {
            var n = z._f.value.length, c = z.querySelector('.nx-ed-gc-cuenta'); c.textContent = n + ' de ' + z._max + ' letras' + (n > z._max ? ' · el buscador cortará lo que sobra' : ''); c.classList.toggle('nx-ed-pasa', n > z._max);
          });
        };
        var orig = { t: zt._f.value, d: zd._f.value };
        [zt, zd].forEach(function (z) { z.addEventListener('input', function () { pinta(); z.classList.toggle('nx-ed-cambiada', z._f.value !== (z === zt ? orig.t : orig.d)); }); });
        pinta(); metaV = zt;
      };
      /* METADATOS enciende y apaga los datos para Google (Frankie, 18-11-2026: «si está activado se ven, si no, no») */
      var metaAbre = function () {
        var ver = !d.documentElement.classList.contains('nx-ed-meta-ver');
        d.documentElement.classList.toggle('nx-ed-meta-ver', ver);
        Q('.nx-ed-meta').forEach(function (b) { b.classList.toggle('nx-on', ver); b.setAttribute('aria-pressed', ver ? 'true' : 'false'); b.textContent = ver ? 'Ocultar metadatos' : 'Ver metadatos'; });
        if (ver) { metaV.scrollIntoView({ block: 'center', behavior: 'smooth' }); }
      };
      Q('.nx-ed-meta').forEach(function (b) { b.setAttribute('aria-pressed', 'false'); });
      /* Ojo de la barra (Frankie, 18-11-2026): enseña la página como la verá cualquier visitante, sin nada de la edición; un clic en cualquier sitio vuelve a editar. */
      var vista = function (si) {
        d.documentElement.classList.toggle('nx-ed-vista', si);
        if (si) { if (d.activeElement && d.activeElement.blur) { d.activeElement.blur(); } aviso('Así la verá todo el mundo. Pulsa en cualquier sitio para volver a editar.'); } else { var t = d.querySelector('.nx-ed-aviso'); if (t) { t.classList.remove('nx-ed-aviso-ver'); } }
      };
      Q('.nx-ed-ojo').forEach(function (b) { b.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); vista(true); }); });
      d.addEventListener('click', function (e) { if (!d.documentElement.classList.contains('nx-ed-vista')) { return; } e.preventDefault(); e.stopPropagation(); vista(false); }, true);
      d.addEventListener('keydown', function (e) { if (e.key === 'Escape' && d.documentElement.classList.contains('nx-ed-vista')) { vista(false); } });
      Q('.nx-ed-meta').forEach(function (b) { b.addEventListener('click', metaAbre); });
      Q('.nx-ed-publicar').forEach(function (b) { b.addEventListener('click', function () { aviso('Esto es una maqueta: todavía no publica. Al publicar, el equipo de Confirmsign la revisa antes de que sea pública.'); }); });
      marca(h, true);
      /* Caso 1, título: contador de letras y nota de Tatanka bajo el título; el título es de una sola línea. */
      var cont = d.createElement('p'); cont.className = 'nx-ed-contador'; h.insertAdjacentElement('afterend', cont);
      var cuenta = function () { var n = h.textContent.replace(/\s+/g, ' ').trim().length; cont.textContent = n + ' caracteres. Evita precio, marca, CTA, claims absolutos y emojis. La cursiva empieza después de los dos puntos; si no los pones, se coloca sola y, si no te gusta dónde cae, pon tú los dos puntos.'; };
      cuenta(); h.addEventListener('input', cuenta);
      /* La letra no la elige quien escribe: al terminar, lo que va antes de los dos puntos queda en Syne y lo de después en cursiva («acento»), como en toda la casa. */
      var acento = function () {
        var lap = h.querySelector('.nx-ed-lapiz'), sel = window.getSelection(), pos = -1;
        if (d.activeElement === h && sel.rangeCount) { var r = sel.getRangeAt(0).cloneRange(); r.selectNodeContents(h); r.setEnd(sel.getRangeAt(0).endContainer, sel.getRangeAt(0).endOffset); pos = r.toString().length; }
        var pr = window.nxPartirTitulo(h.textContent);
        h.innerHTML = pr[1] ? esc(pr[0]) + ' <span class="acento">' + esc(pr[1]) + '</span>' : esc(pr[0]);
        if (lap) { h.appendChild(lap); } cuenta();
        if (pos >= 0) { var n = pos, w = d.createTreeWalker(h, NodeFilter.SHOW_TEXT), x; while ((x = w.nextNode())) { if (n <= x.length) { var rg = d.createRange(); rg.setStart(x, n); rg.collapse(true); sel.removeAllRanges(); sel.addRange(rg); break; } n -= x.length; } }
      };
      h.addEventListener('input', acento); h.addEventListener('blur', acento);
      h.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); h.blur(); } });
      h.addEventListener('paste', function (e) { e.preventDefault(); var t = (e.clipboardData || window.clipboardData).getData('text').replace(/\s+/g, ' '); d.execCommand('insertText', false, t); });
      var col = h.closest('.col'), bloque = col && col.children[0], ps = bloque ? Q('p', bloque).filter(function (p) { return !p.classList.contains('nx-ed-contador'); }) : [];
      if (ps.length) { var w = d.createElement('div'); w.className = 'nx-ed-entradilla'; ps[0].parentNode.insertBefore(w, ps[0]); ps.forEach(function (p) { w.appendChild(p); }); marca(w, true); formato(w); }
      metaMonta();
      /* Ventajas (Frankie, 18-11-2026: «lo que puede hacer el editor es elegir cuáles quiere poner, sin poder repetir»): salen del gestor (OPN - Selector fichas plantilla). Tres huecos; al entrar, las que tocan por etiquetas, como hoy; al pulsar una se elige otra de la lista; las ya puestas no se pueden repetir; se puede quitar y dejar el hueco libre. */
      var ul = d.querySelector('ul.ventajas');
      if (ul) {
        var CMS = 'https://cms-sandbox.confirmsign.com';
        var icono = function (u) { return u ? '/nexo-motor/?a=' + encodeURIComponent(u) : ''; };
        var pintaV = function (li, v) { li.setAttribute('data-v', v ? v.t : ''); li.classList.toggle('nx-ed-vacia', !v); li.innerHTML = v ? '<span class="ventaja-ic"><img alt="" aria-hidden="true" src="' + esc(icono(v.i)) + '" width="40" height="40"></span><h2>' + esc(v.t) + '</h2><p>' + esc(v.c) + '</p>' : '<span class="nx-ed-hueco">+ Añadir ventaja</span>'; li.insertAdjacentHTML('beforeend', LAPIZ); li.classList.toggle('nx-ed-cambiada', li.hasAttribute('data-def') && li.getAttribute('data-v') !== li.getAttribute('data-def')); };
        var lis = Q('li', ul);
        /* Hasta cuatro ventajas (19-11-2026, Frankie: «máximo cuatro», «añado una 4ª», «o la tarjeta está o no está… ¿y si solo quiero una?»): solo se ven las ventajas puestas, sin huecos vacíos. Debajo, el botón «+ Añadir ventaja» mientras haya menos de cuatro; «Quitar esta ventaja» la quita del todo, aunque quede una sola. Sustituye a los tres huecos fijos del 18-11-2026. Volver atrás: copia previa del 19-11-2026 1455. */
        var masCaja = d.createElement('div'); masCaja.className = 'nx-ed-ap-mas nx-ed-ventaja-mas'; masCaja.innerHTML = '<button type="button">+ Añadir ventaja</button>'; ul.insertAdjacentElement('afterend', masCaja); var masV = masCaja.querySelector('button'); /* mismo botón que «+ Añadir apartado» (Frankie: «ya está definido el estilo») */
        var nuevaV = function () { var nl = d.createElement('li'); nl.className = 'ventaja nx-ed nx-ed-elige'; nl.setAttribute('data-def', ''); nl.setAttribute('tabindex', '0'); nl.setAttribute('role', 'button'); ul.appendChild(nl); return nl; };
        var ajusta = function () { Q('li.nx-ed-vacia', ul).forEach(function (x) { x.remove(); }); masCaja.hidden = Q('li', ul).length >= 4; };
        lis.forEach(function (li) { li.classList.add('nx-ed', 'nx-ed-elige'); if (!li.querySelector('.nx-ed-lapiz')) { li.insertAdjacentHTML('beforeend', LAPIZ); } li.setAttribute('data-v', (li.querySelector('h2') || {}).textContent || ''); li.setAttribute('data-def', li.getAttribute('data-v')); li.setAttribute('tabindex', '0'); li.setAttribute('role', 'button'); });
        ajusta();
        var lista = []; fetch(CMS + '/api/fichas-plantillas?populate[ficha][populate]=*&sort=order:asc&pagination[pageSize]=100').then(function (r) { return r.json(); }).then(function (j) { lista = (j.data || []).filter(function (x) { return x.ficha && (x.active !== false || /^\*/.test(x.ficha.title || '')); }) /* las de prueba empiezan por «*» y están apagadas en el gestor: solo salen en esta maqueta */.map(function (x) { return { t: x.ficha.title || '', c: x.ficha.content || '', i: x.ficha.image && x.ficha.image.url }; }); }).catch(function () {});
        var sinT = function (x) { return String(x || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/^\*\s*/, ''); };
        var menu = d.createElement('div'); menu.className = 'nx-ed-menu'; menu.setAttribute('role', 'listbox'); d.body.appendChild(menu);
        var cierra = function () { menu.classList.remove('nx-ed-menu-ver'); };
        var abre = function (li) {
          var usadas = Q('li', ul).map(function (x) { return x.getAttribute('data-v'); }).filter(Boolean);
          var actual = li.getAttribute('data-v');
          menu.innerHTML = '<p class="nx-ed-menu-tit">Elige la ventaja</p><div class="nx-ed-menu-busca"><input type="search" placeholder="Buscar ventaja…" aria-label="Buscar ventaja"></div><div class="nx-ed-menu-lista">' + lista.map(function (v, k) { var usada = usadas.indexOf(v.t) >= 0 && v.t !== actual; return '<button type="button" data-k="' + k + '" data-q="' + esc(sinT(v.t + ' ' + v.c)) + '"' + (usada ? ' disabled' : '') + (v.t === actual ? ' class="nx-on"' : '') + '><img alt="" src="' + esc(icono(v.i)) + '" width="24" height="24"><span>' + esc(v.t) + '</span>' + (usada ? '<em>ya puesta</em>' : '') + '</button>'; }).join('') + '<p class="nx-ed-menu-nada" hidden>No hay ninguna ventaja con ese nombre.</p></div>' + (actual ? '<button type="button" data-k="-1" class="nx-ed-menu-quita"><span>Quitar esta ventaja</span></button>' : '');
          var bq = menu.querySelector('input'); bq.addEventListener('input', function () { var t = sinT(bq.value.trim()), hay = 0; Q('.nx-ed-menu-lista button', menu).forEach(function (b) { var ok = !t || b.getAttribute('data-q').indexOf(t) >= 0; b.hidden = !ok; if (ok) { hay++; } }); menu.querySelector('.nx-ed-menu-nada').hidden = hay > 0; });
          setTimeout(function () { bq.focus(); }, 0);
          var q = li.getBoundingClientRect(); menu.style.left = (q.left + window.scrollX) + 'px'; menu.style.top = (q.bottom + window.scrollY + nxMed('--ttk-espacio-8')) + 'px'; menu.style.width = Math.max(nxMed('--nx-menu-ancho-min'), q.width) + 'px';
          menu.classList.add('nx-ed-menu-ver');
          menu.onclick = function (e) { var b = e.target.closest('button'); if (!b || b.disabled) { return; } var k = +b.getAttribute('data-k'); if (li === masV) { if (k >= 0) { pintaV(nuevaV(), lista[k]); } } else if (k < 0) { li.remove(); } else { pintaV(li, lista[k]); } cierra(); ajusta(); };
        };
        ul.addEventListener('click', function (e) { var li = e.target.closest('li'); if (li) { e.stopPropagation(); if (!lista.length) { aviso('Cargando las ventajas del gestor…'); return; } abre(li); } });
        masV.addEventListener('click', function (e) { e.stopPropagation(); if (!lista.length) { aviso('Cargando las ventajas del gestor…'); return; } abre(masV); });
        ul.addEventListener('keydown', function (e) { if ((e.key === 'Enter' || e.key === ' ') && e.target.closest('li')) { e.preventDefault(); e.target.closest('li').click(); } });
        d.addEventListener('click', function (e) { if (!menu.contains(e.target)) { cierra(); } });
        d.addEventListener('keydown', function (e) { if (e.key === 'Escape') { cierra(); } });
      }
      /* Pasos (Frankie, 18-11-2026: «el editor puede elegir entre banners pero no los pasos»): el bloque «Tu documento listo en…» es un grupo del gestor (OPN - Selector Stepper trazabilidad) con sus pasos dentro; en editar se elige el grupo entero con la misma lista y buscador de las ventajas; los pasos no se tocan. Al elegir, título, frase y pasos salen del gestor. */
      var psH = d.querySelector('.ps-head'), psL = d.querySelector('.ps-steps');
      if (psH && psL) {
        var CMSp = 'https://cms-sandbox.confirmsign.com', icP = function (u) { return u ? '/nexo-motor/?a=' + encodeURIComponent(u) : ''; };
        var sinTp = function (x) { return String(x || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/^\*\s*/, ''); };
        var zona = d.createElement('div'); zona.className = 'nx-ed nx-ed-elige nx-ed-pasos'; zona.setAttribute('tabindex', '0'); zona.setAttribute('role', 'button');
        psH.parentNode.insertBefore(zona, psH); zona.appendChild(psH); zona.appendChild(psL); var pf = d.querySelector('.ps-foot'); if (pf && pf.previousElementSibling === zona) { zona.appendChild(pf); }
        zona.insertAdjacentHTML('beforeend', LAPIZ);
        var fondos = Q('.ps-ic', psL).map(function (x) { return getComputedStyle(x).backgroundColor; });
        var actualP = 'Cómo completar · 5 pasos (con firma)', defP = actualP, grupos = [];
        fetch(CMSp + '/api/stepper-trazabilidads?populate[steps][populate]=*&pagination[pageSize]=100').then(function (r) { return r.json(); }).then(function (j) { grupos = (j.data || []).filter(function (x) { return (x.steps || []).length; }).map(function (x) { return { a: x.adminTitle || '', t: x.title || '', c: x.content || '', p: x.steps.map(function (st) { return { t: st.title || '', c: st.content || '', i: st.image && st.image.url }; }) }; }); }).catch(function () {});
        var md = function (t) { return esc(t).replace(/\*\*(.+?)\*\*/g, '<span>$1</span>'); };
        var pinta = function (g) {
          actualP = g.a;
          psH.querySelector('h2').innerHTML = g.t ? md(g.t) : 'Tu documento <span>listo en ' + g.p.length + ' pasos</span>';
          var pp = psH.querySelector('p'); if (pp) { pp.textContent = g.c; }
          psL.innerHTML = g.p.map(function (st, k) { return '<li><span aria-hidden="true" class="ps-n">' + ('0' + (k + 1)).slice(-2) + '</span><span aria-hidden="true" class="ps-dot"></span><div class="ps-card"><span class="ps-ic" style="background:' + (fondos[k % (fondos.length || 1)] || 'transparent') + '">' + (st.i ? '<img alt="" src="' + esc(icP(st.i)) + '" width="34" height="34">' : '') + '</span><span aria-hidden="true" class="ps-pill ps-pill-off">·</span><h3>' + esc(st.t) + '</h3><span aria-hidden="true" class="ps-dash"></span><p>' + esc(st.c) + '</p></div></li>'; }).join('');
          if (getComputedStyle(psL).display === 'grid') { psL.style.gridTemplateColumns = 'repeat(' + g.p.length + ',minmax(0,1fr))'; }
          zona.classList.toggle('nx-ed-cambiada', actualP !== defP);
        };
        var menuP = d.createElement('div'); menuP.className = 'nx-ed-menu'; d.body.appendChild(menuP);
        var cierraP = function () { menuP.classList.remove('nx-ed-menu-ver'); };
        zona.addEventListener('click', function (e) {
          e.stopPropagation(); if (!grupos.length) { aviso('Cargando los grupos de pasos del gestor…'); return; }
          menuP.innerHTML = '<p class="nx-ed-menu-tit">Elige los pasos</p><div class="nx-ed-menu-busca"><input type="search" placeholder="Buscar grupo de pasos…" aria-label="Buscar grupo de pasos"></div><div class="nx-ed-menu-lista">' + grupos.map(function (g, k) { return '<button type="button" data-k="' + k + '" data-q="' + esc(sinTp(g.a + ' ' + g.p.map(function (x) { return x.t; }).join(' '))) + '"' + (g.a === actualP ? ' class="nx-on"' : '') + '><span><b>' + esc(g.a) + '</b><br><small>' + esc(g.p.map(function (x) { return x.t; }).join(' · ')) + '</small></span></button>'; }).join('') + '<p class="nx-ed-menu-nada" hidden>No hay ningún grupo con ese nombre.</p></div>';
          var q = zona.getBoundingClientRect(); menuP.style.left = (q.left + window.scrollX + q.width / 2 - nxMed('--nx-menu-foto-ancho') / 2) + 'px'; menuP.style.top = (q.top + window.scrollY + nxMed('--nx-menu-foto-arriba')) + 'px'; menuP.style.width = 'var(--nx-menu-foto-ancho)';
          menuP.classList.add('nx-ed-menu-ver');
          var bq = menuP.querySelector('input'); bq.addEventListener('input', function () { var t = sinTp(bq.value.trim()), hay = 0; Q('.nx-ed-menu-lista button', menuP).forEach(function (b) { var ok = !t || b.getAttribute('data-q').indexOf(t) >= 0; b.hidden = !ok; if (ok) { hay++; } }); menuP.querySelector('.nx-ed-menu-nada').hidden = hay > 0; }); setTimeout(function () { bq.focus(); }, 0);
          menuP.onclick = function (ev) { ev.stopPropagation(); var b = ev.target.closest('button'); if (!b) { return; } pinta(grupos[+b.getAttribute('data-k')]); cierraP(); };
        });
        zona.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); zona.click(); } });
        d.addEventListener('click', function (e) { if (!menuP.contains(e.target)) { cierraP(); } });
        d.addEventListener('keydown', function (e) { if (e.key === 'Escape') { cierraP(); } });
      }
      var g = d.querySelector('.nx-galeria');
      if (g) { marca(g, false); g.insertAdjacentHTML('beforeend', '<span class="nx-ed-principal">★ Principal</span><button type="button" class="boton boton-secundario nx-ed-subir">CAMBIAR O SUBIR FOTOS</button>'); g.querySelector('.nx-ed-subir').addEventListener('click', function (e) { e.stopPropagation(); aviso('Esto es una maqueta: todavía no sube fotos.'); }); }
      /* La vista previa del documento la genera la empresa: no se edita */
      /* Relacionadas y canales los pone la empresa: no se editan */
      Q('section.caja, section.rel2').forEach(function (s) { s.classList.add('nx-ed-apagada'); s.setAttribute('aria-disabled', 'true'); s.setAttribute('inert', ''); });
      /* Apartados (Frankie, 18-11-2026: «hay más que uno… el editor tiene que poder añadir más o, si no las cubre, simplemente no salen»): cada apartado se edita en su sitio (etiqueta, título y texto con negrita y cursiva); se añade con «+ Añadir apartado» eligiendo el tipo, se quita y se sube o baja; el que se queda sin título o sin texto no se publica. */
      var ICOK = (d.querySelector('.puntos .n svg') || {}).outerHTML || '';
      var unaLinea = function (el, ph) { el.setAttribute('contenteditable', 'true'); el.setAttribute('data-ph', ph); el.classList.add('nx-ed-linea'); el.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); el.blur(); } }); el.addEventListener('paste', function (e) { e.preventDefault(); d.execCommand('insertText', false, (e.clipboardData || window.clipboardData).getData('text').replace(/\s+/g, ' ')); }); };
      var vacio = function (s) { var h2 = s.querySelector(':scope > h2'), txt = Q('.nx-ed-cuerpo, .puntos p, .compara p, .compara h3', s).map(function (x) { return x.textContent.trim(); }).join(''); var v = !h2 || !h2.textContent.trim() || !txt; s.classList.toggle('nx-ed-vacio', v); };
      var apMenu = null;
      var apartado = function (s, movible) {
        s.classList.add('nx-ed', 'nx-ed-ap'); s.insertAdjacentHTML('beforeend', LAPIZ);
        var k = s.querySelector(':scope > .etiqueta-jy'); if (!k) { k = d.createElement('p'); k.className = 'etiqueta-jy'; s.insertBefore(k, s.firstChild); }
        unaLinea(k, 'Etiqueta (opcional)');
        var h2 = s.querySelector(':scope > h2'); if (!h2) { h2 = d.createElement('h2'); k.insertAdjacentElement('afterend', h2); } unaLinea(h2, 'Título del apartado');
        var grupo = null;
        Q(':scope > *', s).forEach(function (c) {
          if (c.tagName === 'P' && !c.classList.contains('etiqueta-jy')) { if (!grupo) { grupo = d.createElement('div'); grupo.className = 'nx-ed-cuerpo'; grupo.setAttribute('data-ph', 'Escribe aquí el texto del apartado…'); c.parentNode.insertBefore(grupo, c); grupo.setAttribute('contenteditable', 'true'); formato(grupo); } grupo.appendChild(c); }
          else if (c !== k && c !== h2 && !c.classList.contains('nx-ed-lapiz')) { grupo = null; }
        });
        if (!s.querySelector('.nx-ed-cuerpo')) { var g0 = d.createElement('div'); g0.className = 'nx-ed-cuerpo'; g0.setAttribute('data-ph', 'Escribe aquí el texto del apartado…'); g0.setAttribute('contenteditable', 'true'); h2.insertAdjacentElement('afterend', g0); formato(g0); }
        Q('.compara h3', s).forEach(function (x) { unaLinea(x, 'Nombre de la columna'); });
        var punto = function (x) {
          unaLinea(x, 'Escribe aquí');
          /* Párrafo con lista (19-11-2026, Frankie: «propaga para poder verlo en uso»): al terminar de escribir un punto, lo que va antes de los dos puntos queda más grueso, como en la ficha pública. Volver atrás: quitar este bloque. */
          if (x.closest('ol.puntos')) { x.addEventListener('blur', function () { var t = x.textContent.replace(/\s+/g, ' ').trim(), i = t.indexOf(':'); x.innerHTML = i > 0 && i < 60 ? '<strong class="pt-cab">' + esc(t.slice(0, i + 1)) + '</strong>' + esc(t.slice(i + 1)) : esc(t); }); }
          /* 19-11-2026, Frankie: «propaga en web y Sketch». Al escribir o cambiar un punto, su icono sale de la norma de iconos (la misma de la ficha pública), salvo que traiga uno elegido en el gestor. Volver atrás: quitar este bloque. */
          x.addEventListener('blur', function () { var esL = !!x.closest('ol.puntos'), li = x.closest('li'), sp = li && li.querySelector(esL ? '.n' : 'span'); if (!sp || sp.querySelector('img') || !window.nxIconoPunto || !window.nxSvg) { return; } sp.innerHTML = window.nxSvg(window.nxIconoPunto(x.textContent), esL ? 26 : 18, esL ? 1.23 : 1); });
          x.addEventListener('keydown', function (e) {
            var li = x.closest('li');
            if (e.key === 'Enter') { var nl = li.cloneNode(true), np = nl.querySelector('p'); np.textContent = ''; li.insertAdjacentElement('afterend', nl); punto(np); np.focus(); }
            if (e.key === 'Backspace' && !x.textContent && li.parentNode.children.length > 1) { e.preventDefault(); var ant = li.previousElementSibling || li.nextElementSibling; li.remove(); var ap = ant && ant.querySelector('p'); if (ap) { ap.focus(); } }
          });
        };
        Q('.puntos li > p, .compara li > p', s).forEach(punto);
        Q('ol.puntos, .compara ul', s).forEach(function (l) { var b = d.createElement('button'); b.type = 'button'; b.className = 'nx-ed-punto-mas'; b.textContent = '+ Añadir punto'; l.insertAdjacentElement('afterend', b); b.addEventListener('click', function () { var ul2 = b.previousElementSibling, ult = ul2.lastElementChild; if (!ult) { return; } var nl = ult.cloneNode(true), np = nl.querySelector('p'); np.textContent = ''; np.removeAttribute('contenteditable'); ul2.appendChild(nl); punto(np); np.focus(); }); });
        var herr = d.createElement('div'); herr.className = 'nx-ed-ap-herr';
        herr.innerHTML = (movible ? '<button type="button" data-a="sube" title="Subir">↑</button><button type="button" data-a="baja" title="Bajar">↓</button>' : '') + '<button type="button" data-a="quita">Quitar</button>';
        s.appendChild(herr);
        var nota = d.createElement('p'); nota.className = 'nx-ed-ap-nota'; nota.textContent = 'Si lo dejas sin título o sin texto, no saldrá en la plantilla.'; s.appendChild(nota);
        herr.addEventListener('click', function (e) {
          var b = e.target.closest('button'); if (!b) { return; } var a = b.getAttribute('data-a');
          var todos = Q('section.nx-ed-ap'), i = todos.indexOf(s);
          if (a === 'quita') { var mas = s.nextElementSibling; if (mas && mas.classList.contains('nx-ed-ap-mas')) { mas.remove(); } s.remove(); aviso('Apartado quitado. En la maqueta no se guarda.'); return; }
          var otro = a === 'sube' ? todos[i - 1] : todos[i + 1]; if (!otro) { return; }
          var masS = s.nextElementSibling && s.nextElementSibling.classList.contains('nx-ed-ap-mas') ? s.nextElementSibling : null;
          if (a === 'sube') { otro.parentNode.insertBefore(s, otro); } else { var tras = otro.nextElementSibling && otro.nextElementSibling.classList.contains('nx-ed-ap-mas') ? otro.nextElementSibling : otro; tras.insertAdjacentElement('afterend', s); }
          if (masS) { s.insertAdjacentElement('afterend', masS); }
          s.scrollIntoView({ block: 'center', behavior: 'smooth' });
        });
        s.addEventListener('input', function () { vacio(s); }); vacio(s);
        if (movible) { botonMas(s); }
      };
      var nuevo = function (tipo) {
        var s = d.createElement('section'); s.className = 'jy';
        var cuerpo = '';
        if (tipo === 'lista') { cuerpo += '<ol class="puntos">' + [1, 2, 3].map(function () { return '<li><span aria-hidden="true" class="n">' + ICOK + '</span><p></p></li>'; }).join('') + '</ol>'; }
        if (tipo === 'tabla') { var col = function (este) { return '<div class="cmp' + (este ? ' cmp-este' : '') + '"><div class="cmp-cab"><span class="cmp-ic">' + ICOK + '</span><div><h3></h3>' + (este ? '<span class="marca">Esta plantilla</span>' : '') + '</div></div><ul>' + [1, 2, 3].map(function () { return '<li><span>' + ICOK + '</span><p></p></li>'; }).join('') + '</ul></div>'; }; cuerpo += '<div class="compara" role="group">' + col(true) + col(false) + '</div>'; }
        s.innerHTML = '<p class="etiqueta-jy"></p><h2></h2>' + cuerpo;
        return s;
      };
      var botonMas = function (s) {
        var m = d.createElement('div'); m.className = 'nx-ed-ap-mas'; m.innerHTML = '<button type="button">+ Añadir apartado</button>'; s.insertAdjacentElement('afterend', m);
        m.querySelector('button').addEventListener('click', function (e) {
          e.stopPropagation();
          if (!apMenu) { apMenu = d.createElement('div'); apMenu.className = 'nx-ed-menu nx-ed-menu-tipos'; d.body.appendChild(apMenu); d.addEventListener('click', function (ev) { if (!ev.target.closest('.nx-ed-menu')) { apMenu.classList.remove('nx-ed-menu-ver'); } }); }
          apMenu.innerHTML = '<p class="nx-ed-menu-tit">Tipo de apartado</p><div class="nx-ed-menu-lista"><button type="button" data-t="parrafo"><b>Párrafo</b><small>Título y texto</small></button><button type="button" data-t="lista"><b>Párrafo con lista</b><small>Título, texto y una lista de puntos</small></button><button type="button" data-t="tabla"><b>Párrafo con tabla</b><small>Título, texto y una comparación en dos columnas</small></button></div>';
          var r = e.target.getBoundingClientRect(); apMenu.style.left = (r.left + window.scrollX) + 'px'; apMenu.style.top = (r.bottom + window.scrollY + nxMed('--ttk-espacio-8')) + 'px'; apMenu.style.width = 'var(--nx-menu-ancho)';
          apMenu.classList.add('nx-ed-menu-ver');
          apMenu.onclick = function (ev) { var b = ev.target.closest('button[data-t]'); if (!b) { return; } apMenu.classList.remove('nx-ed-menu-ver'); var ns = nuevo(b.getAttribute('data-t')); m.insertAdjacentElement('afterend', ns); apartado(ns, true); ns.scrollIntoView({ block: 'center', behavior: 'smooth' }); var h2 = ns.querySelector('h2'); if (h2) { h2.focus(); } };
        });
      };
      Q('section.jy').forEach(function (s) { if (s.querySelector('.cta-prev')) { s.classList.add('nx-ed-apagada'); s.setAttribute('aria-disabled', 'true'); s.setAttribute('inert', ''); return; } apartado(s, true); });
      var intro = d.querySelector('.ps-intro'); if (intro) { apartado(intro, false); }
      /* Añadir también antes del primero y, si la plantilla no tiene ninguno, en su sitio (tras los pasos) */
      var aps = Q('section.nx-ed-ap');
      if (aps.length) { var antes = aps[0].previousElementSibling; if (antes && !antes.classList.contains('nx-ed-ap-mas')) { botonMas(antes); } }
      else { var sitio = d.querySelector('.ps') || d.querySelector('.nx-galeria') || d.querySelector('ul.ventajas'); if (sitio) { botonMas(sitio); } }
      /* Bandas de empresa: toman el nombre de la plantilla solas; no se editan */
      Q('.cta-banda').forEach(function (b) { b.classList.add('nx-ed-apagada'); b.setAttribute('aria-disabled', 'true'); b.setAttribute('inert', ''); });
      Q('.faq-zona details, .faq-zona li').forEach(function (x) { marca(x, true); });
      var et = d.querySelector('nav.etqs2');
      if (et) { marca(et, false); Q('a', et).forEach(function (a) { a.addEventListener('click', function (e) { e.preventDefault(); }); }); }
      /* Etiquetas como árbol (Frankie, 18-11-2026: «esto es un árbol de opciones… este apartado tiene que responder a ese árbol»). El árbol es una copia del de Tatanka (/api/tags, 18-11-2026) en nexo-arbol-etiquetas.json: canal principal (uno), aplicaciones (varias), sector → subsectores → usos típicos. No se puede elegir un hijo sin su padre; al quitar un padre se van sus hijos. */
      if (et) {
        var filas = Q('.etq-fila', et), ico = function (n) { var f = filas.filter(function (x) { return x.querySelector('.etq-nom') && x.querySelector('.etq-nom').textContent.trim() === n; })[0]; var s = f && f.querySelector('.etq-nom span'); return s ? s.outerHTML : ''; };
        var leer = function (n) { var f = filas.filter(function (x) { return x.querySelector('.etq-nom') && x.querySelector('.etq-nom').textContent.trim() === n; })[0]; return f ? Q('ul.chips2 > li > a', f).map(function (a) { return a.childNodes[0].textContent.trim(); }) : []; };
        var E = { canal: (leer('Canales').filter(function (c) { return /principal/i.test(c); })[0] || '').replace(/Canal Principal\s*/i, '') || 'Email', apps: leer('Aplicaciones'), sect: {} };
        var subsIni = leer('Subsectores');
        fetch('/nexoTTK/estilos/nexo-arbol-etiquetas.json?v=20261118').then(function (r) { return r.json(); }).then(function (A) {
          var uniq = function (a) { return a.filter(function (x, i) { return a.indexOf(x) === i; }); };
          var subsDe = function (sn) { var s = A.sectores.filter(function (x) { return x.n === sn; })[0]; return s ? uniq(s.s.map(function (x) { return x.n; })) : []; };
          var usosDe = function (sn, bn) { var s = A.sectores.filter(function (x) { return x.n === sn; })[0]; var b = s && s.s.filter(function (x) { return x.n === bn; })[0]; return b ? A.listas[b.u].map(function (i) { return A.usos[i]; }) : []; };
          leer('Sectores').forEach(function (sn) { E.sect[sn] = {}; subsDe(sn).forEach(function (bn) { if (subsIni.indexOf(bn) >= 0) { E.sect[sn][bn] = []; } }); });
          var caja = d.createElement('div'); caja.className = 'nx-ed-arbol'; et.insertBefore(caja, et.firstChild);
          var menu = d.createElement('div'); menu.className = 'nx-ed-menu nx-ed-menu-tipos'; d.body.appendChild(menu);
          d.addEventListener('click', function (e) { if (!e.target.closest('.nx-ed-menu') && !e.target.closest('.nx-ed-ar-mas')) { menu.classList.remove('nx-ed-menu-ver'); } });
          var pill = function (txt, on, data, x) { return '<button type="button" class="nx-ed-ar-p' + (on ? ' nx-on' : '') + '" ' + data + '>' + esc(txt) + (x ? '<span class="nx-ed-ar-x" aria-hidden="true">×</span>' : '') + '</button>'; };
          var abreMenu = function (btn, tit, ops, usados, elige) {
            menu.innerHTML = '<p class="nx-ed-menu-tit">' + esc(tit) + '</p><div class="nx-ed-menu-busca"><input type="search" placeholder="Buscar…" aria-label="Buscar"></div><div class="nx-ed-menu-lista">' + ops.map(function (o) { var u = usados.indexOf(o) >= 0; return '<button type="button" data-o="' + esc(o) + '"' + (u ? ' disabled' : '') + '><b>' + esc(o) + '</b>' + (u ? '<small>ya puesta</small>' : '') + '</button>'; }).join('') + '</div>';
            var r = btn.getBoundingClientRect(); menu.style.left = (r.left + window.scrollX) + 'px'; menu.style.top = (r.bottom + window.scrollY + nxMed('--ttk-espacio-8')) + 'px'; menu.style.width = 'var(--nx-menu-ancho)'; menu.classList.add('nx-ed-menu-ver');
            var bq = menu.querySelector('input'); bq.focus(); bq.addEventListener('input', function () { var t = bq.value.trim().toLowerCase(); Q('.nx-ed-menu-lista button', menu).forEach(function (b) { b.hidden = t && b.getAttribute('data-o').toLowerCase().indexOf(t) < 0; }); });
            menu.onclick = function (e) { var b = e.target.closest('button[data-o]'); if (!b || b.disabled) { return; } menu.classList.remove('nx-ed-menu-ver'); elige(b.getAttribute('data-o')); };
          };
          var pinta = function () {
            var h = '<div class="nx-ed-ar-fila"><p class="nx-ed-ar-nom">' + ico('Canales') + 'Canal principal</p><div class="nx-ed-ar-op">' + A.canales.map(function (c) { return pill(c, E.canal === c, 'data-canal="' + esc(c) + '"'); }).join('') + '<small class="nx-ed-ar-ayuda">Elige uno: el canal con el que se envía sobre todo esta plantilla.</small></div></div>';
            h += '<div class="nx-ed-ar-fila"><p class="nx-ed-ar-nom">' + ico('Aplicaciones') + 'Aplicaciones</p><div class="nx-ed-ar-op">' + E.apps.map(function (a) { return pill(a, true, 'data-app="' + esc(a) + '"', true); }).join('') + '<button type="button" class="nx-ed-ar-mas" data-mas="app">+ Añadir aplicación</button><small class="nx-ed-ar-ayuda">Para qué áreas de una empresa sirve. Puedes poner varias.</small></div></div>';
            h += '<div class="nx-ed-ar-fila nx-ed-ar-arbol"><p class="nx-ed-ar-nom">' + ico('Sectores') + 'Sectores</p><div class="nx-ed-ar-op nx-ed-ar-ramas">';
            Object.keys(E.sect).forEach(function (sn) {
              h += '<div class="nx-ed-ar-rama"><div class="nx-ed-ar-cab">' + pill(sn, true, 'data-sec="' + esc(sn) + '"', true) + '</div><div class="nx-ed-ar-hijos"><p class="nx-ed-ar-sub">Subsectores de ' + esc(sn) + '</p><div class="nx-ed-ar-ops">' + subsDe(sn).map(function (bn) { return pill(bn, bn in E.sect[sn], 'data-sub="' + esc(bn) + '" data-de="' + esc(sn) + '"'); }).join('') + '</div>';
              Object.keys(E.sect[sn]).forEach(function (bn) { h += '<div class="nx-ed-ar-hijos nx-ed-ar-nieto"><p class="nx-ed-ar-sub">Usos típicos de ' + esc(bn) + '</p><div class="nx-ed-ar-ops">' + uniq(usosDe(sn, bn)).map(function (u) { return pill(u, E.sect[sn][bn].indexOf(u) >= 0, 'data-uso="' + esc(u) + '" data-sub="' + esc(bn) + '" data-de="' + esc(sn) + '"'); }).join('') + '</div></div>'; });
              h += '</div></div>';
            });
            h += '<button type="button" class="nx-ed-ar-mas" data-mas="sec">+ Añadir sector</button><small class="nx-ed-ar-ayuda">Elige el sector; debajo salen sus subsectores y, al marcar uno, sus usos típicos. Si quitas un sector se quita todo lo que cuelga de él.</small></div></div>';
            caja.innerHTML = h;
          };
          var pintaNav = function () {
            /* Si la ficha no traía la fila (subsectores o usos típicos), se crea copiando la anterior, para que todo lo elegido tenga su reflejo en la página. */
            var fila = function (n, tras, icoDe) {
              var f = filas.filter(function (x) { return x.querySelector('.etq-nom') && x.querySelector('.etq-nom').textContent.trim() === n; })[0];
              if (!f && tras) { var base = fila(tras); if (!base) { return null; } f = base.cloneNode(true); var nom = f.querySelector('.etq-nom'), sp = nom.querySelector('span'); var ic = icoDe && fila(icoDe) ? fila(icoDe).querySelector('.etq-nom span') : null; nom.innerHTML = (ic ? ic.outerHTML : (sp ? sp.outerHTML : '')) + esc(n); base.insertAdjacentElement('afterend', f); filas.push(f); }
              return f;
            };
            var pon = function (n, lista, principal, tras, icoDe) { var f = fila(n, lista.length ? tras : null, icoDe), ul = f && f.querySelector('ul.chips2'); if (!ul) { return; } ul.innerHTML = lista.map(function (t, i) { return '<li><a href="#"' + (principal && i === 0 ? ' class="principal"' : '') + '>' + esc(t) + '</a></li>'; }).join(''); f.hidden = !lista.length; };
            var subs = [], usos = []; Object.keys(E.sect).forEach(function (sn) { Object.keys(E.sect[sn]).forEach(function (bn) { subs.push(bn); usos = usos.concat(E.sect[sn][bn]); }); });
            pon('Canales', ['Canal Principal ' + E.canal], true); pon('Aplicaciones', E.apps); pon('Sectores', Object.keys(E.sect)); pon('Subsectores', uniq(subs), false, 'Sectores'); pon('Usos típicos', uniq(usos), false, 'Subsectores', 'Aplicaciones');
          };
          var cambia = function () { pinta(); pintaNav(); et.classList.add('nx-ed-cambiada'); };
          caja.addEventListener('click', function (e) {
            var b = e.target.closest('button'); if (!b) { return; } e.preventDefault(); e.stopPropagation();
            if (b.hasAttribute('data-canal')) { E.canal = b.getAttribute('data-canal'); return cambia(); }
            if (b.hasAttribute('data-app')) { E.apps = E.apps.filter(function (a) { return a !== b.getAttribute('data-app'); }); return cambia(); }
            if (b.hasAttribute('data-uso')) { var L = E.sect[b.getAttribute('data-de')][b.getAttribute('data-sub')], u = b.getAttribute('data-uso'), i = L.indexOf(u); if (i >= 0) { L.splice(i, 1); } else { L.push(u); } return cambia(); }
            if (b.hasAttribute('data-sub')) { var S = E.sect[b.getAttribute('data-de')], bn = b.getAttribute('data-sub'); if (bn in S) { if (S[bn].length) { aviso('Quitado «' + bn + '» y sus usos típicos.'); } delete S[bn]; } else { S[bn] = []; } return cambia(); }
            if (b.hasAttribute('data-sec')) { var sn = b.getAttribute('data-sec'); if (Object.keys(E.sect[sn]).length) { aviso('Quitado el sector «' + sn + '» con sus subsectores y usos típicos.'); } delete E.sect[sn]; return cambia(); }
            if (b.getAttribute('data-mas') === 'app') { return abreMenu(b, 'Elige una aplicación', A.aplicaciones, E.apps, function (o) { E.apps.push(o); cambia(); }); }
            if (b.getAttribute('data-mas') === 'sec') { return abreMenu(b, 'Elige un sector', A.sectores.map(function (s) { return s.n; }), Object.keys(E.sect), function (o) { E.sect[o] = {}; cambia(); }); }
          });
          pinta(); pintaNav();
        }).catch(function () {});
      }
      Q('main a[href]').forEach(function (a) { if (a.closest('.nx-ed')) { a.addEventListener('click', function (e) { e.preventDefault(); }); } });
      lat.classList.add('nx-ed-apagada'); lat.setAttribute('aria-disabled', 'true'); lat.setAttribute('inert', '');
      return true;
    };
    var n = 0, t = setInterval(function () { if (monta() || ++n > 40) { clearInterval(t); } }, 250);
  }
  function arranca() {
    if (d.documentElement.hasAttribute('data-nx-copia')) { return; } /* copia real de Tatanka con sesión: ya trae su cabecera y su contenido */
    if (!esLista && !esEdicion) {
      var b = Q('a,button').filter(function (x) { return /Iniciar sesi/.test(x.textContent) && x.tagName === 'A'; })[0]; if (b) { b.setAttribute('href', MIS); }
      return;
    }
    sesion(); if (esLista) { lista(); } else { edicion(); }
  }
  if (d.readyState === 'loading') { d.addEventListener('DOMContentLoaded', arranca); } else { arranca(); }
})();

/* 26-11-2026 Claude (Frankie: «hazlo»): el remate del manual ya no va copiado aquí; se carga del manual (GitHub, manual/codigo/remate-del-manual.js), la misma copia que usa Madre. La versión anterior con la copia está en Nexo_/zz_Versiones anteriores. */
(function(){if(document.getElementById('cfs-manual-remate'))return;var s=document.createElement('script');s.id='cfs-manual-remate';s.src='/manual/codigo/remate-del-manual.js';(document.body||document.head).appendChild(s);})();

/* Menú «Herramientas» (Claude 27-11-2026, Frankie: CAMBIALO 11:04; «a la derecha», «banda en lima por debajo», «desplegable»; sale del Sketch Tatanka 1.0 UX, «Cabecera/Origen»). Va al final de la fila de canales, a la derecha, con la banda lima debajo, y abre un desplegable con la pieza «Menú desplegable» del manual (menu y menu-opcion). Sus opciones están por decidir: mientras no las haya, el desplegable no se abre. Volver atrás: borrar este bloque y el de «Menú Herramientas» de nexo.css. */
(function () {
  var monta = function () {
    var ul = document.querySelector('ul[class*="cfsPrimaryNav"]');
    if (!ul || ul.querySelector('.nx-herr')) { return; }
    var li = document.createElement('li'); li.className = 'nx-herr';
    li.innerHTML = '<button type="button" class="nx-herr-btn" aria-haspopup="true" aria-expanded="false">Herramientas</button><ul class="menu nx-herr-menu" role="menu" hidden></ul>';
    ul.appendChild(li);
    var b = li.querySelector('.nx-herr-btn'), m = li.querySelector('.nx-herr-menu');
    var cierra = function () { m.hidden = true; b.setAttribute('aria-expanded', 'false'); };
    b.addEventListener('click', function (e) { e.stopPropagation(); if (!m.children.length) { return; } var abrir = m.hidden; m.hidden = !abrir; b.setAttribute('aria-expanded', String(abrir)); });
    document.addEventListener('click', function (e) { if (!li.contains(e.target)) { cierra(); } });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { cierra(); } });
  };
  monta();
  if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', monta); }
  var n = 0, t = setInterval(function () { monta(); if (++n > 10) { clearInterval(t); } }, 500);
})();

/* Ayuda de «Herramientas» (Claude 27-11-2026, Frankie: CAMBIALO 11:21; «lo hacemos como los grandes»). Todo sale del gestor de Tatanka, tipo «TTK - Ayuda» (/api/ayudas-ttk): el desplegable enseña solo los apartados que tienen fichas, y la página se monta dentro de «Centro de ayuda» con «?herramientas=…». Las familias y sus nombres salen de la banda clara de componentes de Tatanka. Volver atrás: borrar este bloque y el de «Ayuda de Herramientas» de nexo.css. */
(function () {
  var API = 'https://cms-sandbox.confirmsign.com', BASE = '/nexoTTK/centro-de-ayuda/';
  var NOMK = { 'como-funciona': 'apartadoComoFunciona', 'componentes': 'apartadoComponentes', 'canales': 'apartadoCanales' }, NOM = {}; /* 30-11-2026 (CAMBIALO 13:22): los nombres salen del gestor («Textos fijos»); aquí solo el orden */
  var CAN = [['emailCertificado', 'canalEmailCertificado'], ['smsConEnlace', 'canalSmsConEnlace'], ['emailRegistrado', 'canalEmailRegistrado'], ['smsSimple', 'canalSmsSimple'], ['postal', 'canalPostal']];
  var VAL = { 'si': 'valorSi', 'no': 'valorNo', 'con-condicion': 'valorConCondicion' };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var datos = null;
  /* Textos fijos de la ayuda (Claude 30-11-2026, Frankie: CAMBIALO 13:05): los rótulos de la ayuda salen del gestor, tipo «TTK - Ayuda · Textos fijos» (/api/ayuda-textos-ttk). Volver atrás: poner la copia «2026-11-30 1309 nexo.js (antes de los textos fijos del gestor)». */
  var TX = {}, txP = null;
  var leeT = function () { if (!txP) { txP = fetch(API + '/api/ayuda-textos-ttk').then(function (r) { return r.json(); }).then(function (j) { TX = (j && j.data) || {}; Object.keys(NOMK).forEach(function (k) { NOM[k] = TX[NOMK[k]] || ''; }); return TX; }).catch(function () { return TX; }); } return txP; };
  var lee = function () { if (datos) { return Promise.resolve(datos); } return fetch(API + '/api/ayudas-ttk?pagination[pageSize]=200&sort[0]=orden:asc&populate=captura').then(function (r) { return r.json(); }).then(function (j) { datos = j.data || []; return datos; }); };
  var fdat = null;
  var leeF = function () { if (fdat) { return Promise.resolve(fdat); } return fetch(API + '/api/funciones-ayuda-ttk?pagination[pageSize]=200&sort[0]=orden:asc&populate[0]=captura&populate[1]=componente').then(function (r) { return r.json(); }).then(function (j) { fdat = j.data || []; return fdat; }).catch(function () { fdat = []; return fdat; }); };
  var lis = function (v) { return '<ul>' + String(v || '').split('\n').filter(function (l) { return l.trim(); }).map(function (l) { return '<li>' + (/^[^:]{2,60}: /.test(l) ? '<b>' + esc(l.slice(0, l.indexOf(': '))) + '</b>' + esc(l.slice(l.indexOf(': '))) : esc(l)) + '</li>'; }).join('') + '</ul>'; };
  var pasos = function (v) { return lis(v).replace(/^<ul>/, '<ol>').replace(/<\/ul>$/, '</ol>'); };
  var src = function (u) { return /^https?:/.test(u) ? u : API + u; };
  var real = function (url, alt, ancho, cls) { if (!url) { return ''; } return '<div class="nx-ay-real"><img class="' + (cls || 'nx-ay-captura') + '" alt="' + esc(alt) + '" src="' + esc(src(url)) + '"' + (ancho ? ' width="' + ancho + '"' : ' data-x2="1"') + '></div>'; };
  var ancho = function (c) { var m = c && /(\d{2,4})/.exec(c.caption || ''); return m ? m[1] : ''; };
  var detalle = function (z) { return !!(z.comoSeUsa || z.opciones || z.combinaciones || z.limites || (z.captura && z.captura.url)); };
  var bloqueF = function (z) { return '<section class="nx-ay-fn" id="' + esc(z.slug) + '"><h3 class="nx-ay-fn-t">' + (z.icono ? '<span class="nx-ay-ico" aria-hidden="true">' + (/^\s*</.test(z.icono) ? z.icono : '<img alt="" data-x2="1" src="' + esc(src(z.icono.trim())) + '">') + '</span>' : '') + esc(z.nombre) + (z.avanzado ? ' <span class="chip">' + esc(TX.avanzado || '') + '</span>' : '') + '</h3>' + (z.dondeEsta ? '<p class="nx-ay-donde"><b>' + esc(TX.dondeEsta || '') + '</b> ' + esc(z.dondeEsta) + '</p>' : '') + (z.queHace ? '<p>' + esc(z.queHace) + '</p>' : '') + (detalle(z) && TX.verPasoAPaso ? '<a class="nx-ay-ver" href="#paso-' + esc(z.slug) + '">' + esc(TX.verPasoAPaso) + '</a>' : '') + '</section>'; };
  var ico = function (z) { if (!z.icono) { return ''; } return /^\s*</.test(z.icono) ? z.icono : '<img alt="" data-x2="1" src="' + esc(src(z.icono.trim())) + '">'; };
  var bloqueF2 = function (z) { return '<section class="nx-ay-fn nx-ay-fn-dos" id="paso-' + esc(z.slug) + '"><h3 class="nx-ay-fn-t">' + (z.icono ? '<span class="nx-ay-ico" aria-hidden="true">' + ico(z) + '</span>' : '') + esc(z.nombre) + (z.avanzado ? ' <span class="chip">' + esc(TX.avanzado || '') + '</span>' : '') + '</h3><div class="nx-ay-fn-txt">' + (z.dondeEsta ? '<p class="nx-ay-donde"><b>' + esc(TX.dondeEsta || '') + '</b> ' + esc(z.dondeEsta) + '</p>' : '') + (z.queHace ? '<p>' + esc(z.queHace) + '</p>' : '') + (z.comoSeUsa ? '<h4>' + esc(TX.comoSeUsa || '') + '</h4>' + pasos(z.comoSeUsa) : '') + (z.opciones ? '<h4>' + esc(TX.opciones || '') + '</h4>' + lis(z.opciones) : '') + (z.combinaciones ? '<h4>' + esc(TX.combinaciones || '') + '</h4>' + lis(z.combinaciones) : '') + (z.limites ? '<h4>' + esc(TX.limites || '') + '</h4>' + lis(z.limites) : '') + '</div>' + (z.captura && z.captura.url ? real(z.captura.url, z.nombre, z.anchoReal || ancho(z.captura)) : '') + '</section>'; };
  var bloqueFns = function (suyas) { var h = '<h2 class="nx-ay-fns-t">' + esc(TX.funcionesTitulo || '') + '</h2><div class="nx-ay-rejilla">' + suyas.map(bloqueF).join('') + '</div>', pasos = suyas.filter(detalle); if (pasos.length) { h += (TX.pasoAPasoTitulo ? '<h2 class="nx-ay-fns-t nx-ay-pasos-t">' + esc(TX.pasoAPasoTitulo) + '</h2>' : '') + '<div class="nx-ay-pasos">' + pasos.map(bloqueF2).join('') + '</div>'; } return h; };
  var enlComunes = function (de) { var cs = de.filter(function (x) { return !x.familia; }); if (!cs.length) { return ''; } return '<section class="nx-ay-pieza nx-ay-comun"><h2>' + esc(TX.comunesTitulo || '') + '</h2><p>' + esc(TX.comunesFrase || '') + '</p><div class="nx-ay-rejilla">' + cs.map(function (c) { return '<a class="nx-ay-fn nx-ay-enl" href="' + BASE + '?herramientas=componentes&comun=' + esc(c.slug) + '">' + (c.captura && c.captura.url ? real(c.captura.url, c.titulo, ancho(c.captura)) : '') + '<h3 class="nx-ay-fn-t">' + esc(c.titulo) + '</h3>' + (c.dondeEsta ? '<p>' + esc(c.dondeEsta) + '</p>' : '') + '<span class="nx-ay-ver">' + esc(TX.verFicha || '') + '</span></a>'; }).join('') + '</div></section>'; };
  var FAMS = ['texts', 'images', 'schemas', 'attachments', 'forms', 'signatures', 'identification'];
  var pagina = function (u) { return fetch(u).then(function (r) { return r.text(); }).then(function (t) { return new DOMParser().parseFromString(t, 'text/html'); }); };
  var deFamilia = function (c, max) { var todo = [], vistos = {}; var sigue = function (p) { return pagina('/nexoTTK/search/?channel=email&components=' + c + '&page=' + p).then(function (d) { var nuevos = 0; Array.prototype.forEach.call(d.querySelectorAll('li[class*="DraftCarouselItem-module__"][class*="listItem"]'), function (li) { var a = li.querySelector('a[href]'); var h = a && a.getAttribute('href'); if (h && !vistos[h]) { vistos[h] = 1; nuevos++; todo.push({ href: h, li: li.outerHTML }); } }); if (!nuevos || (max && todo.length >= max) || p >= 40) { return todo; } return sigue(p + 1); }); }; return sigue(1); };
  var md = function (t) { return String(t || '').split(/\n\s*\n/).map(function (p) { return '<p>' + esc(p.trim()).replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>') + '</p>'; }).join(''); };
  /* Evidencias y Preguntas frecuentes (Claude 27-11-2026, Frankie: «despues del carrousell añade estos elementos como componentes»). Son las mismas piezas que monta nexo-ficha.js en las fichas de plantilla (banda «#garantias» y «faq-zona»), con su hoja nexo-ficha.css; la banda se copia ya montada de la ficha de la primera plantilla del carrusel y las preguntas salen del gestor (grupos «Ayuda · …»). Volver atrás: poner la copia «2026-11-27 1333 nexo.js». */
  var extras = function (href, titulo, despues) {
    if (!document.querySelector('link[href*="nexo-ficha.css"]')) { var lc = document.createElement('link'); lc.rel = 'stylesheet'; lc.href = '/nexoTTK/estilos/nexo-ficha.css?v=20261202c'; document.head.appendChild(lc); }
    var clave = 'nx-garantias', g0 = null; try { g0 = sessionStorage.getItem(clave); } catch (e) {}
    var gar = g0 ? Promise.resolve(g0) : new Promise(function (ok) { var f = document.createElement('iframe'); f.setAttribute('aria-hidden', 'true'); f.tabIndex = -1; f.style.cssText = 'position:absolute;left:-10000px;top:0;width:1400px;height:900px;border:0'; f.src = href; var fin = function (h) { try { f.remove(); } catch (e) {} ok(h || ''); }; var n = 0, mira = function () { var s = null; try { s = f.contentDocument && f.contentDocument.querySelector('.nxf #garantias'); } catch (e) {} if (s) { var h = s.outerHTML; try { sessionStorage.setItem(clave, h); } catch (e) {} fin(h); } else if (++n < 40) { setTimeout(mira, 250); } else { fin(''); } }; f.onload = mira; document.body.appendChild(f); });
    var faqs = fetch(API + '/api/faq-groups?filters[name][$startsWith]=Ayuda&populate=faqs&pagination[pageSize]=50').then(function (r) { return r.json(); }).catch(function () { return null; });
    Promise.all([gar, faqs]).then(function (rs) {
      if (!despues.isConnected) { return; }
      var gs = (rs[1] && rs[1].data) || [];
      var grupos = [[(TX.gruposPrefijo || '') + titulo, '' + (TX.preguntasSobre || '') + ' ' + titulo], [(TX.grupoComunes || ''), (TX.preguntasComunes || '')]].map(function (g) { var x = gs.filter(function (y) { return y.name === g[0]; })[0]; return x && x.faqs && x.faqs.length ? { t: g[1], f: x.faqs } : null; }).filter(Boolean);
      var faqHtml = grupos.length ? '<section aria-labelledby="nx-ay-faq-t" class="faq-zona"><h2 id="nx-ay-faq-t">' + esc(TX.preguntasTitulo || '') + '</h2><div class="faq-cols">' + grupos.map(function (g) { return '<div><h3>' + esc(g.t) + '</h3><div class="faq">' + g.f.map(function (q, i) { return '<details' + (i === 0 ? ' open' : '') + '><summary>' + esc(q.question || '') + '</summary>' + md(q.answer) + '</details>'; }).join('') + '</div></div>'; }).join('') + '</div></section>' : '';
      if (!rs[0] && !faqHtml) { return; }
      var caja = document.createElement('div'); caja.className = 'nxf nx-ay-extra'; caja.innerHTML = '<div class="nxf-cont">' + rs[0] + faqHtml + '</div>'; Array.prototype.forEach.call(caja.querySelectorAll('#garantias .cs-col'), function (z) { z.remove(); }); /* 27-11-2026 13:36, Frankie: «hazlo»: sin el hueco «Mockup ConfirmSign · a cubrir» en la ayuda */
      despues.parentNode.insertBefore(caja, despues.nextSibling);
    });
  };
  var carrusel = function (fam, nombre, dondeVa) {
    var clave = 'nx-carrusel2-' + fam, guardado = null; try { guardado = JSON.parse(sessionStorage.getItem(clave) || 'null'); } catch (e) {}
    var datos = guardado ? Promise.resolve(guardado) : Promise.all(FAMS.filter(function (x) { return x !== fam; }).map(function (x) { return deFamilia(x); }).concat([deFamilia(fam, 60), pagina('/nexoTTK/')])).then(function (rs) { var casa = rs.pop(), mias = rs.pop(), otras = {}; rs.forEach(function (l) { l.forEach(function (x) { otras[x.href] = 1; }); }); var sec = casa.querySelector('section[class*="TemplateCarouselSection-module__"][class*="featuredSection"]'); var r = { css: Array.prototype.map.call(casa.querySelectorAll('link[rel="stylesheet"]'), function (l) { return l.getAttribute('href'); }).filter(function (h) { return h && h.indexOf('/_next/') >= 0 || (h && h.indexOf('%2F_next%2F') >= 0); }), sec: sec ? sec.outerHTML : '', items: mias.filter(function (x) { return !otras[x.href]; }).slice(0, 12).map(function (x) { return x.li; }) }; try { sessionStorage.setItem(clave, JSON.stringify(r)); } catch (e) {} return r; });
    datos.then(function (r) { if (!r.sec || !r.items.length || !dondeVa.isConnected) { return; } var ya = Array.prototype.map.call(document.querySelectorAll('link[rel="stylesheet"]'), function (l) { return l.getAttribute('href'); }); (r.css || []).forEach(function (h) { if (ya.indexOf(h) < 0) { var l = document.createElement('link'); l.rel = 'stylesheet'; l.href = h; document.head.appendChild(l); } }); var caja = document.createElement('div'); caja.className = 'nx-ay-carrusel page-module___8aEwW__moreUsedTemplatesList'; /* 27-11-2026 13:43, Frankie: «estaba bien antes, lo que esta mal son las flechas de desplazamiento»: flechas como pestañas a los lados, las mismas del carrusel de plantillas relacionadas */ /* 27-11-2026 13:37, Frankie: «el carrousell es a ancho entero de ventana no a caja»: solo el título va en caja */ caja.innerHTML = '<div class="nx-ay-carrusel-cab cfs-wrapper"><h2>' + esc(TX.carruselTitulo || '') + ' ' + esc(nombre.toLowerCase()) + '</h2><p>' + esc(TX.carruselFrase || '') + '</p></div>' + r.sec; var ul = caja.querySelector('ul[class*="InfiniteDraftCarouselControls-module__"]'); if (!ul) { return; } ul.innerHTML = r.items.join(''); Array.prototype.forEach.call(ul.querySelectorAll('[class]'), function (el) { Array.prototype.slice.call(el.classList).forEach(function (k) { if (/__(fluidListItem|catalog\w*)$/.test(k)) { el.classList.remove(k); } }); }); var sr = caja.querySelector('.sr-only'); if (sr) { sr.textContent = r.items.length + ' plantillas'; } var paso = function () { var k = ul.children; return k.length > 1 ? Math.max(1, Math.floor(ul.clientWidth / (k[1].offsetLeft - k[0].offsetLeft))) * (k[1].offsetLeft - k[0].offsetLeft) : ul.clientWidth; }; var bs = caja.querySelectorAll('div[class*="InfiniteDraftCarouselControls-module__"][class*="controls"] button'); if (bs[0]) { bs[0].addEventListener('click', function () { ul.scrollBy({ left: -paso(), behavior: 'smooth' }); }); } if (bs[1]) { bs[1].addEventListener('click', function () { ul.scrollBy({ left: paso(), behavior: 'smooth' }); }); } dondeVa.parentNode.insertBefore(caja, dondeVa.nextSibling); var pr = caja.querySelector('ul a[href]'); if (pr && dondeVa.getAttribute('data-nx-titulo')) { extras(pr.getAttribute('href'), dondeVa.getAttribute('data-nx-titulo'), caja); } });
  };
  var familias = function () { return Array.prototype.slice.call(document.querySelectorAll('nav[class*="cfsSecondaryNav"] a')).map(function (a) { var m = /components=([a-z-]+)/.exec(a.getAttribute('href') || ''); return m && m[1] !== 'all-components' ? { slug: m[1], nombre: a.textContent.trim(), href: a.getAttribute('href') } : null; }).filter(Boolean); };
  var apartados = function (d) { var orden = Object.keys(NOMK), aps = []; d.forEach(function (x) { if (aps.indexOf(x.apartado) < 0) { aps.push(x.apartado); } }); aps.sort(function (a, b) { return orden.indexOf(a) - orden.indexOf(b); }); return aps; };
  var llena = function () {
    var m = document.querySelector('.nx-herr-menu'); if (!m || m.getAttribute('data-ok')) { return; } m.setAttribute('data-ok', '1');
    /* 03-12-2026 (Frankie, CAMBIALO 20:38: «que el desplegable lleve también las familias»): debajo de «Componentes», sus familias (las de la banda crema de Tatanka que tienen fichas en el gestor), cada una a su página. Volver atrás: poner la copia «2026-12-03 2038 nexo.js». */
    Promise.all([lee(), leeT()]).then(function (dd) { var d = dd[0], aps = apartados(d), fs = familias(); m.innerHTML = aps.map(function (a) { var h = '<li role="none"><a role="menuitem" class="menu-opcion' + (a === 'componentes' && fs.length ? ' nx-herr-grupo' : '') + '" href="' + BASE + '?herramientas=' + a + '">' + esc(NOM[a] || a) + '</a></li>'; if (a === 'componentes') { h += fs.filter(function (f) { return d.some(function (x) { return x.apartado === a && x.familia === f.slug; }); }).map(function (f) { return '<li role="none"><a role="menuitem" class="menu-opcion nx-herr-sub" href="' + BASE + '?herramientas=' + a + '&familia=' + esc(f.slug) + '">' + esc(f.nombre) + '</a></li>'; }).join(''); } return h; }).join(''); });
  };
  var q = new URLSearchParams(location.search), ap = q.get('herramientas'), fam = q.get('familia'), pz = q.get('pieza'), fn = q.get('funcion');
  var pinta = function () {
    if (!ap || location.pathname.indexOf('/centro-de-ayuda') < 0) { return; }
    var art = document.querySelector('main article') || document.querySelector('main'); if (!art || art.getAttribute('data-nx-ayuda')) { return; }
    var fs = familias(); if (!fs.length) { return; }
    art.setAttribute('data-nx-ayuda', '1'); var li = document.querySelector('.nx-herr'); if (li) { li.classList.add('nx-activo'); }
    Promise.all([lee(), leeF(), leeT()]).then(function (dd) {
      var d = dd[0], fz = dd[1];
      var de = d.filter(function (x) { return x.apartado === ap; }), h = '';
      var cm = q.get('comun'), lc = cm ? de.filter(function (x) { return x.slug === cm && !x.familia; })[0] : null;
      if (lc) {
        var fc = fz.filter(function (z) { return z.componente && z.componente.slug === lc.slug; });
        h = '<p class="nx-ay-migas"><a href="' + BASE + '?herramientas=componentes">' + esc(NOM[ap] || ap) + '</a> · ' + esc(TX.comunesTitulo || '') + '</p><h1 class="acento-lima">' + esc(lc.titulo) + '</h1>' + (lc.queEs ? '<p class="nx-ay-intro">' + esc(lc.queEs) + '</p>' : '') + (lc.dondeEsta ? '<p class="nx-ay-donde"><b>' + esc(TX.dondeEsta || '') + '</b> ' + esc(lc.dondeEsta) + '</p>' : '') + (lc.captura && lc.captura.url ? real(lc.captura.url, lc.titulo, ancho(lc.captura)) : '') + (fc.length ? bloqueFns(fc).replace('>' + esc(TX.funcionesTitulo || '') + '<', '>' + esc(TX.quePuedesHacer || '') + '<') : '');
      } else if (ap === 'componentes' && !fam) {
        h = '<h1 class="acento-lima">' + esc(NOM[ap]) + '</h1>' + enlComunes(de).replace('nx-ay-pieza nx-ay-comun', 'nx-ay-comun nx-ay-comun-portada') + '<h2 class="nx-ay-fam-t">' + esc(TX.familiasTitulo || '') + '</h2><div class="nx-ay-familias">' + fs.map(function (f) { var n = de.filter(function (x) { return x.familia === f.slug; }).length; return n ? '<a class="nx-ay-familia" href="' + BASE + '?herramientas=componentes&familia=' + f.slug + '"><b>' + esc(f.nombre) + '</b><span>' + n + '</span></a>' : '<span class="nx-ay-familia nx-ay-vacia"><b>' + esc(f.nombre) + '</b><span>0</span></span>'; }).join('') + '</div>';
      } else {
        var f = fs.filter(function (x) { return x.slug === fam; })[0];
        var lista = f ? de.filter(function (x) { return x.familia === f.slug; }) : de; var una = pz ? lista.filter(function (x) { return x.slug === pz; })[0] : null; if (una) { lista = [una]; }
        var suyas = una ? fz.filter(function (z) { return z.componente && z.componente.slug === una.slug; }) : [];
        var la = fn ? suyas.filter(function (z) { return z.slug === fn; })[0] : null;
        h = '<p class="nx-ay-migas"><a href="' + BASE + '?herramientas=' + esc(ap) + '">' + esc(NOM[ap] || ap) + '</a>' + (una && f ? ' · <a href="' + BASE + '?herramientas=' + esc(ap) + '&familia=' + f.slug + '">' + esc(f.nombre) + '</a>' : '') + '</p><h1 class="acento-lima">' + esc(una ? una.titulo : (f ? f.nombre : (NOM[ap] || ap))) + '</h1>' + lista.map(function (x) {
          var img = x.captura && x.captura.url ? real(x.captura.url, x.titulo, ancho(x.captura)) : '';
          var fila = function (t, v) { if (!v) { return ''; } var ls = String(v).split('\n').filter(function (l) { return l.trim(); }); return '<dt>' + t + '</dt><dd>' + (ls.length > 1 ? '<ul>' + ls.map(function (l) { return '<li>' + (/^[^:]{2,40}: /.test(l) ? '<b>' + esc(l.slice(0, l.indexOf(': '))) + '</b>' + esc(l.slice(l.indexOf(': '))) : esc(l)) + '</li>'; }).join('') + '</ul>' : esc(v)) + '</dd>'; };
          var tabla = '<div class="tabla-marco"><table class="tabla"><thead><tr>' + CAN.map(function (c) { return '<th>' + esc(TX[c[1]] || '') + '</th>'; }).join('') + '</tr></thead><tbody><tr>' + CAN.map(function (c) { var v = x[c[0]]; var k = v === 'si' ? 'tabla-si' : v === 'no' ? 'tabla-no' : ''; return '<td>' + (k ? '<span class="' + k + '">' + esc(TX[VAL[v]] || '') + '</span>' : esc(TX[VAL[v]] || '')) + '</td>'; }).join('') + '</tr></tbody></table></div>';
          return '<section class="nx-ay-pieza" id="' + esc(x.slug) + '">' + (una ? '' : '<h2><a href="' + BASE + '?herramientas=' + esc(ap) + '&familia=' + esc(x.familia) + '&pieza=' + esc(x.slug) + '">' + esc(x.titulo) + '</a></h2>') + (x.queEs ? '<p class="nx-ay-intro">' + esc(x.queEs) + '</p>' : '') + (x.dondeEsta ? '<p class="nx-ay-donde"><b>' + esc(TX.dondeEsta || '') + '</b> ' + esc(x.dondeEsta) + '</p>' : '') + img + '<dl>' + fila('' + esc(TX.cuandoSeUsa || '') + '', x.cuandoSeUsa) + fila('' + esc(TX.quePuedesHacer || '') + '', x.comoFunciona) + fila('' + esc(TX.cuandoNo || '') + '', x.cuandoNo) + fila('' + esc(TX.quePruebaDeja || '') + '', x.quePruebaDeja) + '</dl>' + (suyas.length && x === una ? bloqueFns(suyas) : '') + '<h3>' + esc(TX.canalesTitulo || '') + '</h3>' + tabla + (x.notaCanales ? '<p class="nx-ay-nota">' + esc(x.notaCanales) + '</p>' : '') + '</section>';
        }).join('') + (f ? enlComunes(de) : '') + (f ? '<p><a class="boton boton-secundario" href="' + esc(f.href) + '">' + esc(TX.verPlantillasCon || '') + ' ' + esc(f.nombre.toLowerCase()) + '</a></p>' : '');
      }
      art.innerHTML = '<div class="nx-ayuda">' + h + '</div>';
      /* Menú de la izquierda (Claude 30-11-2026, Frankie: «el menú de la iz tiene que ser el correspondiente a herramientas»; elige la opción 1): la misma pieza del menú lateral de Tatanka, con un solo grupo, el de «Herramientas», y sus apartados, los mismos del desplegable (salen del gestor). Volver atrás: borrar estas líneas. */
      (function () { var sl = document.querySelector('aside[class*="layout-module__"] ul[class*="__sections"]'); var sec = sl && sl.querySelector('li[class*="__section"]'); var lk = sec && sec.querySelector('a[class*="__link"]'); var act = sl && sl.querySelector('a[class*="__linkActive"]'); var btn = document.querySelector('.nx-herr-btn'); if (!lk || !btn || sl.getAttribute('data-nx-herr')) { return; } var ka = act ? Array.prototype.filter.call(act.classList, function (k) { return /__linkActive$/.test(k); })[0] : ''; var nueva = sec.cloneNode(false), t2 = sec.querySelector('h2').cloneNode(false), u2 = sec.querySelector('ul').cloneNode(false); t2.textContent = btn.textContent; apartados(d).forEach(function (a) { var li2 = document.createElement('li'), x = lk.cloneNode(false); if (ka) { x.classList.remove(ka); } x.removeAttribute('aria-current'); x.setAttribute('href', BASE + '?herramientas=' + a); x.textContent = NOM[a] || a; if (a === ap) { if (ka) { x.classList.add(ka); } x.setAttribute('aria-current', 'page'); } li2.appendChild(x); u2.appendChild(li2); }); nueva.appendChild(t2); nueva.appendChild(u2); sl.innerHTML = ''; sl.appendChild(nueva); sl.setAttribute('data-nx-herr', '1'); })();
      Array.prototype.forEach.call(art.querySelectorAll('img[data-x2]'), function (im) { var fija = function () { if (im.naturalWidth) { im.width = Math.round(im.naturalWidth / 2); } }; if (im.complete) { fija(); } else { im.addEventListener('load', fija); } });
      if (una && f) { var pag = art.closest('div[class*="layout-module__"][class*="__layout"]') || art.closest('div[class*="FooterContentPage-module__"][class*="__page"]') || art; pag.setAttribute('data-nx-titulo', una.titulo); carrusel(una.familia, f.nombre, pag); }
      if (fn) { var ob = document.getElementById(fn); if (ob) { setTimeout(function () { ob.scrollIntoView({ block: 'start' }); }, 300); } }
    });
  };
  var vuelta = function () { llena(); pinta(); };
  vuelta(); if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', vuelta); }
  var n = 0, t = setInterval(function () { vuelta(); if (++n > 10) { clearInterval(t); } }, 500);
})();

/* 01-12-2026 (Claude, sesión del manual; Frankie: «hazlo»): menú del móvil. En el nexo la página llega sin el programa de Tatanka, así que la barra «MENÚ» no abría nada. Ahora se abre como en Tatanka: con sus mismas clases, monta el panel con los enlaces de la cabecera que ya trae la página (los canales y, debajo del actual, sus apartados) y la barra cambia a aspa. No inventa enlaces: solo usa los que hay en la página. */
(function () {
  var monta = function () {
    var t = document.querySelector('button[class*="__cfsMobileMenuToggle"]');
    if (!t || t.getAttribute('data-nx-menu')) { return; }
    var P = (t.className.match(/(Navbar-module__[A-Za-z0-9_-]+?__)cfsMobileMenuToggle/) || [])[1];
    if (!P) { return; }
    t.setAttribute('data-nx-menu', '1');
    var caja = t.parentElement, icono = t.querySelector('[class*="__cfsMobileMenuIcon"]');
    var prim = Array.prototype.slice.call(document.querySelectorAll('a[class*="__cfsPrimaryNavItem"]'));
    var sec = Array.prototype.slice.call(document.querySelectorAll('a[class*="__cfsSecondaryNavItem"]'));
    if (!prim.length) { return; }
    var actual = prim.filter(function (a) { return a.getAttribute('aria-current'); })[0] || prim[0];
    var flecha = '<svg class="icono" data-icono="arrow-down-01" viewBox="0 0 24 24" aria-hidden="true"></svg>'; /* icono de la galería; las clases de giro se añaden a «icono» */
    var panel = document.createElement('div'); panel.className = P + 'cfsMobileMenuPanel'; panel.hidden = true; panel.id = 'nx-menu-movil';
    var ul = document.createElement('ul'); ul.className = P + 'cfsMobilePrimaryNav';
    prim.forEach(function (a, i) {
      var li = document.createElement('li'), fila = document.createElement('div'), x = document.createElement('a');
      var es = a === actual;
      fila.className = P + 'cfsMobilePrimaryRow' + (a.getAttribute('aria-current') ? ' ' + P + 'cfsMobilePrimaryRowActive' : '');
      x.className = P + 'cfsMobilePrimaryLink'; x.href = a.href; x.textContent = a.textContent.trim();
      if (a.getAttribute('aria-current')) { x.setAttribute('aria-current', 'page'); }
      fila.appendChild(x); li.appendChild(fila);
      if (es && sec.length) {
        var id = 'nx-menu-sub-' + i, b = document.createElement('button'), su = document.createElement('ul');
        b.type = 'button'; b.className = P + 'cfsMobileSubmenuToggle'; b.setAttribute('aria-expanded', 'true'); b.setAttribute('aria-controls', id);
        b.setAttribute('aria-label', 'Ocultar opciones de ' + x.textContent); b.innerHTML = flecha; b.querySelector('svg').setAttribute('class', (P + 'cfsMobileChevronOpen') + ' icono');
        su.className = P + 'cfsMobileSecondaryNav'; su.id = id;
        sec.forEach(function (s) { var l2 = document.createElement('li'), y = document.createElement('a'); y.className = P + 'cfsMobileSecondaryLink' + (s.getAttribute('aria-current') ? ' ' + P + 'cfsMobileSecondaryLinkActive' : ''); y.href = s.href; y.textContent = s.textContent.trim(); if (s.getAttribute('aria-current')) { y.setAttribute('aria-current', 'page'); } l2.appendChild(y); su.appendChild(l2); });
        b.addEventListener('click', function () { var ab = b.getAttribute('aria-expanded') === 'true'; b.setAttribute('aria-expanded', ab ? 'false' : 'true'); b.setAttribute('aria-label', (ab ? 'Mostrar' : 'Ocultar') + ' opciones de ' + x.textContent); su.hidden = ab; b.querySelector('svg').setAttribute('class', (ab ? '' : P + 'cfsMobileChevronOpen') + ' icono'); });
        fila.appendChild(b); li.appendChild(su);
      }
      ul.appendChild(li);
    });
    panel.appendChild(ul);
    /* 01-12-2026 Claude (Frankie: CAMBIALO 13:18): como en Tatanka, al final del panel el enlace a Verify (Tatanka solo lo enseña en móviles de 480 o menos; el estilo es suyo) y, antes, la fila «Herramientas» del nexo con sus opciones (las del desplegable de la cabecera; si no hay ninguna, no sale). */
    var herr = function () {
      var vieja = ul.querySelector('.nx-mm-herr'); if (vieja) { vieja.parentNode.removeChild(vieja); }
      var ops = Array.prototype.slice.call(document.querySelectorAll('.nx-herr-menu a[href]'));
      if (!ops.length) { return; }
      var li = document.createElement('li'), fila = document.createElement('div'), x = document.createElement('a'), b = document.createElement('button'), su = document.createElement('ul');
      li.className = 'nx-mm-herr'; fila.className = P + 'cfsMobilePrimaryRow';
      var aqui = ops.filter(function (o) { return o.getAttribute('aria-current') || o.href === location.href; })[0];
      if (aqui) { fila.className += ' ' + P + 'cfsMobilePrimaryRowActive'; }
      x.className = P + 'cfsMobilePrimaryLink'; x.href = ops[0].href; x.textContent = 'Herramientas';
      b.type = 'button'; b.className = P + 'cfsMobileSubmenuToggle'; b.setAttribute('aria-controls', 'nx-menu-sub-herr'); b.innerHTML = flecha;
      su.className = P + 'cfsMobileSecondaryNav'; su.id = 'nx-menu-sub-herr';
      ops.forEach(function (o) { var l2 = document.createElement('li'), y = document.createElement('a'), es = o === aqui; y.className = P + 'cfsMobileSecondaryLink' + (es ? ' ' + P + 'cfsMobileSecondaryLinkActive' : ''); y.href = o.href; y.textContent = o.textContent.trim(); if (es) { y.setAttribute('aria-current', 'page'); } l2.appendChild(y); su.appendChild(l2); });
      var pon = function (ab) { b.setAttribute('aria-expanded', ab ? 'true' : 'false'); b.setAttribute('aria-label', (ab ? 'Ocultar' : 'Mostrar') + ' opciones de Herramientas'); su.hidden = !ab; b.querySelector('svg').setAttribute('class', (ab ? P + 'cfsMobileChevronOpen' : '') + ' icono'); };
      b.addEventListener('click', function () { pon(b.getAttribute('aria-expanded') !== 'true'); });
      pon(!!aqui);
      fila.appendChild(x); fila.appendChild(b); li.appendChild(fila); li.appendChild(su); ul.appendChild(li);
    };
    var logo = document.querySelector('a[class*="logoLink"]');
    var ver = document.createElement('a'); ver.className = P + 'cfsMobileVerifyLink'; ver.href = '/nexoTTK/verify/'; /* 02-12-2026: Verify del nexo (Frankie: «2») */ ver.setAttribute('aria-label', 'Ir a Verify');
    ver.innerHTML = '<img src="https://tatanka-sandbox.confirmsign.com/verify-logo.png" alt="" width="102" height="33"><span class="icono" data-icono="arrow-right-01" aria-hidden="true"></span>';
    panel.appendChild(ver); caja.appendChild(panel);
    t.setAttribute('aria-controls', panel.id); t.setAttribute('aria-expanded', 'false');
    var cierra = function () { t.setAttribute('aria-expanded', 'false'); panel.hidden = true; if (icono) { icono.classList.remove(P + 'cfsMobileMenuIconOpen'); } };
    t.addEventListener('click', function () { var ab = t.getAttribute('aria-expanded') === 'true'; if (ab) { cierra(); return; } herr(); t.setAttribute('aria-expanded', 'true'); panel.hidden = false; if (icono) { icono.classList.add(P + 'cfsMobileMenuIconOpen'); } });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && t.getAttribute('aria-expanded') === 'true') { cierra(); t.focus(); } });
  };
  monta(); if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', monta); }
  var n = 0, r = setInterval(function () { monta(); if (++n > 10) { clearInterval(r); } }, 500);
})();

/* «Ver todas» (Claude 01-12-2026, Frankie: CAMBIALO 13:18; el manual dice «Ver todas»). Tatanka escribe «Mostrar todo» en el botón de cada carrusel; aquí se cambia el texto visible y se deja igual la parte que solo leen los lectores de pantalla. Volver atrás: borrar este bloque. */
(function () {
  var cambia = function () {
    Array.prototype.forEach.call(document.querySelectorAll('a, button'), function (e) {
      var n = e.firstChild;
      if (n && n.nodeType === 3 && n.nodeValue.trim() === 'Mostrar todo') { n.nodeValue = n.nodeValue.replace('Mostrar todo', 'Ver todas'); }
    });
  };
  cambia(); if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', cambia); }
  var n = 0, r = setInterval(function () { cambia(); if (++n > 10) { clearInterval(r); } }, 500);
})();

/* Página de Verify en el nexo (Claude 02-12-2026, Frankie: «hay un banner en Tatanka que debe linkar a este servicio», «2»,
 * «es solo el diseño y funcionamiento, no necesito que valide desde nexo»). Es la página de app.confirmsign.com/verify con
 * las piezas del manual: pestañas CFScode y CRC, el CFScode, las posiciones de la clave (tres al azar, como en Verify),
 * «No tengo clave» (remitente o destinatario), subir el fichero y las dos compulsas. Funciona igual que la de verdad
 * (pestañas, saltar de casilla, avisos de lo que falta), pero no comprueba nada: eso lo hace la plataforma.
 * El banner de Verify («Verificar ahora» y «Cómo funciona») y el enlace del menú del móvil llevan aquí. */
(function () {
  var d = document, V = '/nexoTTK/verify/';
  function enlaces() {
    var t = d.getElementById('verify-banner-42-title'); if (!t) { return; }
    var c = t.closest('[class*="RegistrationBannerContent-module__"][class*="__content"]') || t.parentElement;
    [].forEach.call(c.querySelectorAll('button, a'), function (b) {
      var tx = b.textContent.trim();
      if (/^Verificar ahora$/i.test(tx) && b.tagName === 'BUTTON') { var a = d.createElement('a'); a.className = b.className; a.href = V; a.innerHTML = b.innerHTML; b.parentNode.replaceChild(a, b); }
      else if (/^Cómo funciona$/i.test(tx) && b.tagName === 'A') { b.setAttribute('href', V + '#como-funciona'); }
    });
  }
  enlaces(); if (d.readyState === 'loading') { d.addEventListener('DOMContentLoaded', enlaces); } setTimeout(enlaces, 1500);
  if (!/^\/nexoTTK\/verify\/?$/.test(location.pathname)) { return; }
  function pinta() {
    var main = d.querySelector('main'); if (!main || main.getAttribute('data-nx-verify')) { return; }
    main.setAttribute('data-nx-verify', '1'); d.title = 'Verificación en línea · Confirmsign';
    d.documentElement.classList.add('nx-verify-pagina');
    /* Tres posiciones de la clave al azar, como hace Verify en cada visita. */
    var pos = [0, 1, 2, 3, 4, 5, 6].sort(function () { return Math.random() - 0.5; }).slice(0, 3).sort();
    var casillas = '';
    for (var i = 0; i < 7; i++) {
      var pide = pos.indexOf(i) > -1;
      casillas += pide ? '<input class="campo nx-verify-cifra" inputmode="numeric" maxlength="1" autocomplete="off" aria-label="Posición ' + (i + 1) + ' de la clave" data-i="' + i + '">' : '<input class="campo nx-verify-cifra" value="*" disabled aria-label="Posición ' + (i + 1) + ': no se pide">';
    }
    var nums = pos.map(function (p) { return p + 1; });
    /* Todo el contenido sale en directo de la página «verify» del gestor de contenidos de Tatanka (001_SubHome), como manda la
     * instrucción del nexo: el hero, la información (las dos compulsas) y la banda de API. Aquí solo va el diseño y la herramienta
     * de verificar, que es de la plataforma (Frankie 02-12-2026: «todo lo de nexo debe beber de las mismas fuentes que Tatanka»). */
    var CMS = 'https://cms-sandbox.confirmsign.com';
    var esc = function (t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
    var img = function (m) { return m && m.url ? (/^https?:/.test(m.url) ? m.url : CMS + m.url) : ''; };
    var parrafos = function (bl) { return (bl || []).map(function (b) { return '<p>' + esc((b.children || []).map(function (c) { return c.text || ''; }).join('')) + '</p>'; }).join(''); };
    var sinMd = function (t) { return String(t || '').replace(/^#+\s*/gm, '').replace(/\s*\n\s*/g, ' ').trim(); };
    function faqVerify(v) {
      var gs = [v && v.faq_group_general, v && v.faq_group_especifica].filter(function (g) { return g && g.faqs && g.faqs.length; });
      if (!gs.length) { return ''; }
      if (!d.querySelector('link[href*="nexo-ficha.css"]')) { var lc = d.createElement('link'); lc.rel = 'stylesheet'; lc.href = '/nexoTTK/estilos/nexo-ficha.css?v=20261202c'; d.head.appendChild(lc); }
      var pr = function (t) { return String(t || '').split(/\n\s*\n/).map(function (x) { return x.trim() ? '<p>' + esc(x.trim()) + '</p>' : ''; }).join(''); };
      return '<div class="nxf nx-verify-faq"><div class="nxf-cont"><section aria-labelledby="nx-vf-faq-t" class="faq-zona"><h2 id="nx-vf-faq-t">Preguntas frecuentes</h2><div class="faq-cols">' +
        gs.map(function (g) { return '<div><h3>' + esc(g.name) + '</h3><div class="faq">' + g.faqs.map(function (q, i) { return '<details' + (i === 0 ? ' open' : '') + '><summary>' + esc(q.question || '') + '</summary>' + pr(q.answer) + '</details>'; }).join('') + '</div></div>'; }).join('') +
        '</div></section></div></div>';
    }
    function dibuja(v) {
      var h = v && v.hero_banner && v.hero_banner.mainBanner, dos = v && v.twoColText, api = v && v.banner_api && v.banner_api.banner;
    main.innerHTML =
      '<div class="nx-verify">' +
        /* Plantilla «Una portada de sección» del manual: 1 hero, (la herramienta), 4 información, 8 banda de API. */
        (h ? '<section class="portada-tatanka nx-verify-portada"><div class="portada-fondo" style="background-image:url(' + esc(img(h.imagenFondo)) + ')"></div>' +
          '<h1 class="portada-titulo">' + esc(h.titulo) + '</h1>' + parrafos(h.texto) + '</section>' :
          '<div class="aviso-linea aviso-error" role="alert"><span class="aviso-icono" aria-hidden="true"></span><p><b>Error.</b> No se ha podido leer ahora el gestor de contenidos de Tatanka.</p></div>') +
        '<div class="reticula nx-verify-ret" id="verificar">' +
          '<article class="texto-caja col-12 verificar-caja nx-verify-caja">' +
            '<div class="filtro-chips nx-verify-pestanas" role="tablist" aria-label="Qué quieres comprobar">' +
              '<button type="button" class="chip chip-elegida" role="tab" aria-pressed="true" aria-selected="true" data-p="cfs">CFScode</button>' +
              '<button type="button" class="chip" role="tab" aria-pressed="false" aria-selected="false" data-p="crc">CRC</button>' +
            '</div>' +
        '<form class="formulario nx-verify-panel" data-p="cfs" novalidate>' +
          '<div class="verificar-fila">' +
          '<div class="campo-grupo"><label class="campo-etiqueta" for="nx-v-code">Introduce el CFScode del CFSdata <span class="campo-obligatorio" aria-hidden="true">*</span></label>' +
            '<input id="nx-v-code" class="campo campo-grande" maxlength="40" autocomplete="off" aria-required="true" aria-describedby="nx-v-code-error">' +
            '<p class="campo-error" id="nx-v-code-error" hidden>Es necesario cubrir el CFScode.</p></div>' +
          '<div class="campo-grupo nx-verify-clave"><span class="campo-etiqueta" id="nx-v-clave-et">Posiciones de la clave <span class="campo-obligatorio" aria-hidden="true">*</span></span>' +
            '<div class="clave-posiciones" role="group" aria-labelledby="nx-v-clave-et">' + casillas + '</div>' +
            '<p class="campo-ayuda">Escribe las cifras de tu clave que ocupan las posiciones ' + nums.slice(0, 2).join(', ') + ' y ' + nums[2] + '.</p>' +
            '<p class="campo-error" id="nx-v-clave-error" hidden>Es necesario cubrir las posiciones de la clave.</p></div>' +
          '<div class="campo-grupo nx-verify-pedir" hidden><span class="campo-etiqueta" id="nx-v-quien-et">¿Quién eres? <span class="campo-obligatorio" aria-hidden="true">*</span></span>' +
            '<div class="verificar-elegir" role="group" aria-labelledby="nx-v-quien-et"><button type="button" class="boton boton-secundario boton-grande" data-quien="remitente">Remitente</button><button type="button" class="boton boton-secundario boton-grande" data-quien="destinatario">Destinatario</button></div>' +
            '<p class="campo-ayuda">Introduce el CFScode y dinos quién eres para que podamos enviarte la clave correspondiente.</p></div>' +
          '</div>' +
          '<div class="formulario-botones"><button type="submit" class="boton boton-principal boton-grande">Verificar</button>' +
            '<button type="button" class="boton boton-secundario boton-grande nx-verify-sinclave" aria-expanded="false">No tengo clave</button></div>' +
          '<div class="aviso-linea aviso-informacion nx-verify-resultado" hidden role="status"><p></p></div>' +
        '</form>' +
        '<form class="formulario nx-verify-panel" data-p="crc" hidden novalidate>' +
          '<div class="verificar-fila verificar-fila-una"><div class="campo-grupo"><span class="campo-etiqueta">Sube el fichero del que quieres obtener el CRC <span class="campo-obligatorio" aria-hidden="true">*</span></span>' +
            '<div class="archivo-zona"><p class="archivo-zona-texto">Arrastra tu fichero aquí</p>' +
            '<label class="boton boton-secundario boton-grande archivo-zona-boton">Subir fichero<input type="file" class="archivo-input" aria-describedby="nx-v-file-error"></label>' +
            '<p class="archivo-nombre">Ningún fichero elegido</p></div>' +
            '<p class="campo-ayuda"><a href="#como-funciona">¿Cómo funciona la consulta del código CRC?</a></p>' +
            '<p class="campo-error" id="nx-v-file-error" hidden>Es necesario subir un fichero.</p></div></div>' +
          '<div class="formulario-botones"><button type="submit" class="boton boton-principal boton-grande">Verificar</button></div>' +
          '<div class="aviso-linea aviso-informacion nx-verify-resultado" hidden role="status"><p></p></div>' +
        '</form>' +
          '</article>' +
        '</div>' +
        (dos ? '<section class="nx-verify-como" id="como-funciona"><h2 class="titulo-bloque">' + esc(dos.title) + '</h2><div class="nx-verify-compulsas">' +
          [dos.col1, dos.col2].map(function (t) { return '<article class="seccion nx-verify-compulsa"><p class="seccion-texto">' + esc(t) + '</p></article>'; }).join('') + '</div></section>' : '') +
        (api ? '<section class="banda-foto nx-verify-api"><img class="banda-foto-fondo" src="' + esc(img(api.bgImage)) + '" alt="">' +
          '<div class="banda-foto-contenido"><h2>' + esc(sinMd(api.title)) + '</h2><p>' + esc(api.content) + '</p></div></section>' : '') +
        /* 03-12-2026 (Frankie: «colocar unas FAQs debajo del banner de integra, como en las plantillas», «ok a todo», «hazlo»): las dos preguntas
         * frecuentes de Verify salen del gestor de contenidos (sub-home «verify»: grupo general y grupo específico), con la misma pieza que las fichas. */
        faqVerify(v) +
      '</div>';
    var Q = function (s, r) { return [].slice.call((r || main).querySelectorAll(s)); };
    var aviso = function (form, txt) { var r = form.querySelector('.nx-verify-resultado'); r.outerHTML = avisoLinea('informacion', txt, '', 'nx-verify-resultado'); };
    /* El ciclo entero, en directo con el Verify de pruebas (Frankie 02-12-2026: «completa un ciclo entero», «hazlo»): el motor del nexo
     * pasa la consulta a sandbox.confirmsign.com/verify y aquí se pinta la respuesta con las piezas del manual (resguardo, estado,
     * descargas, adjuntos, contenido del envío, resultado del CRC, aviso de error). No se piden claves ni se solicitan actas desde el nexo. */
    var VS = 'https://sandbox.confirmsign.com';
    var salida = d.createElement('section'); salida.className = 'nx-verify-salida'; salida.id = 'resultado'; salida.setAttribute('aria-live', 'polite');
    main.querySelector('.nx-verify-ret').insertAdjacentElement('afterend', salida);
    var T = function (e) { return e ? e.textContent.replace(/\s+/g, ' ').trim() : ''; };
    var abs = function (u) { return !u ? '' : /^(https?:|#)/i.test(u) ? u : VS + (u.charAt(0) === '/' ? '' : '/') + u; };
    var abre = function (oc) { var m = /window\.open\(\s*['"]([^'"]+)['"]/.exec(oc || ''); return m ? abs(m[1]) : ''; };
    // Avisos en una línea del manual (pieza «Aviso en una línea»): tipo exito | informacion | advertencia | error.
    var INI = { exito: 'Hecho', informacion: 'Información', advertencia: 'Advertencia', error: 'Error' };
    var avisoLinea = function (tipo, txt, ini, extra) { return '<div class="aviso-linea aviso-' + tipo + (extra ? ' ' + extra : '') + '" role="' + (tipo === 'error' ? 'alert' : 'status') + '"><span class="aviso-icono" aria-hidden="true"></span><p><b>' + esc(ini || INI[tipo]) + '.</b> ' + esc(txt) + '</p></div>'; };
    // Esqueleto de carga (pieza «esqueleto» del manual) con la forma del resultado: cabecera, hoja del CfsData y las dos cajas Emisor / Receptor.
    var esqHoja = '<div class="nx-vr-esq-hoja"><span class="esqueleto nx-vr-esq-pagina"></span></div>';
    var esqCaja = '<div class="nx-vr-esq-caja"><span class="esqueleto esqueleto-subtitulo"></span><span class="esqueleto esqueleto-linea"></span><span class="esqueleto esqueleto-linea esqueleto-corta"></span><span class="esqueleto esqueleto-linea"></span></div>';
    var cargando = function (txt, corto) { salida.innerHTML = '<div class="nx-vr-esq" role="status" aria-busy="true"><span class="nx-vr-oculto">' + esc(txt) + '</span><span class="esqueleto esqueleto-titulo"></span>' + (corto ? '<span class="esqueleto esqueleto-linea"></span><span class="esqueleto esqueleto-linea esqueleto-corta"></span>' : esqHoja + '<div class="nx-vr-esq-partes">' + esqCaja + esqCaja + '</div>') + '</div>'; };
    var error = function (txt) { salida.innerHTML = avisoLinea('error', txt); salida.scrollIntoView({ behavior: 'smooth', block: 'center' }); };
    // Icono de adjunto (pieza «Adjuntos» del manual): fichero con su extensión en una pastilla.
    var pdf = function (nom) { var ex = ((/\.([a-z0-9]{1,5})$/i.exec(nom || '') || [])[1] || '').toLowerCase(); return '<span class="doc-icono-caja" data-ext="' + esc(ex) + '" aria-hidden="true"><span class="doc-icono" data-ext="' + esc(ex) + '"></span></span>'; };
    function estado(t) { return /entreg|lectura|le[ií]d|acept|firm|respond/i.test(t) ? 'estado estado-hecho' : /rehus|rechaz|devuel|error|fall|caduc/i.test(t) ? 'estado estado-problema' : 'estado'; }
    function hitos(b) {
      var h = [];
      [].forEach.call(b.querySelectorAll('.hitofila'), function (f) { var nom = T(f.querySelector('.estado')); h.push({ n: nom, f: T(f.querySelector('.date')).replace(/^Fecha:\s*/i, ''), l: T(f.querySelector('.local')).replace(/^Local:\s*/i, ''), g: T(f.querySelector('.gmt')).replace(/^GMT:\s*/i, ''), x: '' }); });
      [].forEach.call(b.querySelectorAll('.hitobox'), function (x) {
        var hojas = [].filter.call(x.querySelectorAll('*'), function (e) { return !e.children.length && T(e); });
        var lab = [], g = '', sueltos = [];
        for (var i = 0; i < hojas.length; i++) { var e = hojas[i]; if (/label_cfs/.test(e.className)) { var v = hojas[i + 1] && /dato/.test(hojas[i + 1].className) ? T(hojas[++i]) : ''; if (/^GMT$/i.test(T(e))) { g = v; } else if (v) { lab.push(T(e).replace(/:$/, '') + ': ' + v); } } else { sueltos.push(T(e)); } }
        h.push({ n: sueltos[0] || '', f: sueltos[1] || '', l: sueltos[2] || '', g: g, x: lab.join(' · ') });
      });
      return h;
    }
    /* 03-12-2026 (Frankie, CAMBIALO 13:55): el Verify antiguo manda sus estilos de entonces pegados al mensaje; se quitan y se enseña solo la frase («key» se dice «clave»). */
    function limpiaVerify(doc) { [].forEach.call(doc.querySelectorAll('style,script'), function (x) { x.remove(); }); return doc; }
    function textoVerify(html) { return limpiaVerify(new DOMParser().parseFromString('<div>' + html + '</div>', 'text/html')).body.textContent.replace(/\s+/g, ' ').replace(/\bkeys?\b/gi, 'clave').trim(); }
    function pintaCfs(html) {
      var doc = limpiaVerify(new DOMParser().parseFromString('<div>' + html + '</div>', 'text/html')), r = doc.body.firstChild;
      if (!r.querySelector('#hilo-container')) { error(T(r) || 'Los datos introducidos no son válidos.'); return; }
      var cod = T(r.querySelector('.cfscode span')), otp = T(r.querySelector('.otp_message_wrapper'));
      var h = '<div class="cuadro-datos"><table><tbody><tr><td><span class="cuadro-etiqueta" data-i="info">CfsCode</span></td><td><b>' + esc(cod) + '</b></td></tr></tbody></table></div>';
      if (otp) { h += avisoLinea('informacion', otp.replace(/mensage/i, 'mensaje').replace(/\.?\s*$/, '.'), '', 'nx-vr-otp'); }
      /* Como el Verify de ahora (Frankie 02-12-2026: «revisa de nuevo la estructura y opciones que da Verify antiguo»), en su orden:
       * el CfsData de la comunicación (el de verdad, el que da la plataforma, pintado en blanco: «el fondo oscuro es malo, fondo blanco»),
       * Imprimir y Descargar CfsData (técnico, completo y acta notarial, cada uno con su «Más información»), los adjuntos, el mensaje
       * (De, Para, Fecha, Asunto y las respuestas) y la advertencia. La versión nueva del CfsData, en otro momento. */
      var bot = r.querySelector('.bloque.botonera'), imp = bot && bot.querySelector('button') ? abre(bot.querySelector('button').getAttribute('onclick')) : '';
      var cf = r.querySelector('.bloque.cfsdata'), des = [], com = '';
      if (cf) { [].forEach.call(cf.querySelectorAll('.columna'), function (col) { var b = col.querySelector('button'), m = col.querySelector('[data-content]'), t = T(b).replace(/\.$/, ''); if (!b || des.some(function (x) { return x.t.toLowerCase() === t.toLowerCase(); })) { return; } var info = m ? new DOMParser().parseFromString(m.getAttribute('data-content'), 'text/html').body.textContent.replace(/\s+/g, ' ').replace(/\s*Mas info\s*$/i, '').trim() : ''; var u = abre(b.getAttribute('onclick')); if (/completo/i.test(t)) { com = u; } des.push({ t: t.replace(/^cfsData/, 'CfsData').replace(/T[eé]cnico/, 'técnico').replace(/Completo/, 'completo'), u: u, acta: /acta/i.test(t), info: info }); }); }
      var ver = (com || imp || '').replace(/([?&])print=si/, '$1print=no');
      if (ver) { h += '<article class="documento nx-vr-cfsdata"><div class="documento-paginas nx-vr-paginas" data-u="' + esc(ver) + '"><span class="nx-vr-oculto" role="status">Cargando el CfsData…</span><span class="esqueleto nx-vr-esq-pagina"></span><span class="esqueleto nx-vr-esq-pagina"></span></div></article>'; }
      h += '<div class="formulario-botones nx-vr-botones">' + (imp ? '<a class="boton boton-secundario boton-grande" href="' + esc(imp) + '" target="_blank" rel="noopener">Imprimir</a>' : '') + (des.length ? '<button type="button" class="boton boton-principal boton-grande nx-vr-descargar" aria-expanded="false">Descargar CfsData</button>' : '') + '</div>' +
        (des.length ? '<div class="descargas nx-vr-descargas" hidden>' + des.map(function (x, i) { return '<div class="descarga">' + (x.acta ? '<button type="button" class="boton boton-secundario nx-vr-acta" aria-expanded="false">' + esc(x.t) + '</button>' : '<a class="boton boton-secundario" href="' + esc(x.u) + '" target="_blank" rel="noopener">' + esc(x.t) + '</a>') + (x.info ? '<p><a href="#" class="nx-vr-info" data-i="' + i + '" aria-expanded="false">Más información</a></p><p class="nx-vr-info-texto" hidden>' + esc(x.info) + '</p>' : '') + '</div>'; }).join('') + '</div>' : '') +
        '<article class="texto-caja nx-vr-acta-caja" hidden><h3 class="intro-titulo" style="margin-top:0">Certificación del sistema de solicitud del acta notarial</h3><form class="formulario" novalidate style="display:flex;flex-direction:column;gap:var(--ttk-espacio-24);max-width:none"><div class="reticula" style="row-gap:var(--ttk-espacio-16)">' +
        [['Persona física o jurídica', 'col-6'], ['CIF/NIF', 'col-6'], ['Dirección', 'col-12'], ['Localidad', 'col-4'], ['Provincia o estado', 'col-4'], ['Teléfono', 'col-4']].map(function (c) { return '<div class="campo-grupo ' + c[1] + '" style="margin-top:0;max-width:none"><label class="campo-etiqueta">' + c[0] + ' <span class="campo-obligatorio" aria-hidden="true">*</span></label><input class="campo campo-grande"></div>'; }).join('') + '</div>' +
        '<div class="opciones" role="radiogroup"><p class="opciones-titulo">Copia</p><label class="opcion"><input type="radio" name="nx-acta-copia" checked>Copia digital</label><label class="opcion"><input type="radio" name="nx-acta-copia">Copia impresa</label></div>' +
        '<div class="opciones" role="radiogroup"><p class="opciones-titulo">Adjuntos</p><label class="opcion"><input type="radio" name="nx-acta-adj" checked>Sin el contenido de los adjuntos</label><label class="opcion"><input type="radio" name="nx-acta-adj">Con el contenido de los adjuntos</label></div>' +
        '<div class="formulario-botones"><button type="submit" class="boton boton-enviar boton-grande">Enviar</button></div>' + avisoLinea('informacion', 'En el nexo no se solicita el acta: tiene coste y la pide la plataforma.', '', 'nx-vr-acta-nota').replace('<div ', '<div hidden ') + '</form></article>';
      var adj = r.querySelectorAll('.bloque.adjuntos .item');
      if (adj.length) { h += '<ul class="adjuntos">' + [].map.call(adj, function (it) { var a = it.querySelector('a[href]'), nom = T(a) || T(it), pe = (/\(([^)]*B)\)/i.exec(T(it)) || [])[1] || ''; nom = nom.replace(/\s*\([^)]*B\)\s*$/i, ''); return '<li><a class="adjunto" href="' + esc(abs(a ? a.getAttribute('href') : '')) + '" target="_blank" rel="noopener">' + pdf(nom) + '<span class="adjunto-texto"><span class="adjunto-nombre">' + esc(nom) + '</span>' + (pe ? '<span class="adjunto-peso">' + esc(pe.replace('.', ',')) + '</span>' : '') + '</span></a></li>'; }).join('') + '</ul>'; }
      /* El mensaje, dividido entre quien lo envía y quien lo recibe (Frankie 02-12-2026: «este cuadro debe dividirse entre emisor y receptor»):
       * a un lado el emisor (De, Fecha, Asunto); al otro el receptor (Para) y lo que contestó. */
      var hoja = r.querySelector('.bloque.mensaje .hoja');
      if (hoja) {
        /* Los datos personales solo con su principio y su final (Frankie 02-12-2026: «aunque están en el CfsData, solo deben mostrarse los
         * inicios y finales en esta ficha, a efectos de no tener todo abierto en todas partes»): nombre@ejemplo.com → nom•••@eje•••.com,
         * +34600000000 → +34•••000. El dato entero está en el CfsData. */
        var tapa = function (t) { return String(t || '').replace(/([A-Za-z0-9._%+-]+)@([A-Za-z0-9-]+)((?:\.[A-Za-z0-9-]+)*)(\.[A-Za-z]{2,})/g, function (m, u, dm, sub, tld) { return u.slice(0, 3) + '•••@' + dm.slice(0, 3) + '•••' + tld; }).replace(/\+?\d[\d ]{7,}\d/g, function (m) { var n = m.replace(/\s/g, ''); return n.slice(0, 3) + '•••' + n.slice(-3); }); };
        var dat = {}, fila = function (k, v, i) { return '<tr><td><span class="cuadro-etiqueta" data-i="' + i + '">' + esc(k) + '</span></td><td>' + v + '</td></tr>'; };
        [].forEach.call(hoja.querySelectorAll('.datos .etiqueta'), function (et) { var dt = et.nextElementSibling; while (dt && !dt.classList.contains('dato')) { dt = dt.nextElementSibling; } dat[T(et).toLowerCase()] = T(dt).replace(/\s+-\s*$/, ''); });
        var resp = '';
        [].forEach.call(r.querySelectorAll('.bloque.mensaje .pregunta'), function (pq) { var q = T(pq.querySelector('.texto-pregunta')).replace(/\s*\*\s*$/, ''); if (/^\{/.test(q)) { try { var qj = JSON.parse(q); q = qj.label || qj.buttonText || 'Respuesta'; } catch (e) { q = 'Respuesta'; } } var v = pq.querySelector('.opciones-pregunta'), sin = v && v.querySelector('.disabled'); resp += fila(q, sin ? '<span class="envio-sin-respuesta">' + esc(T(sin)) + '</span>' : esc(tapa(T(v))), 'info'); });
        var em = (dat.de ? fila('De', esc(tapa(dat.de)), 'persona') : '') + (dat.fecha ? fila('Fecha de envío', esc(dat.fecha), 'actualiza') : '') + (dat.asunto ? fila('Asunto', esc(dat.asunto), 'info') : '');
        var re = (dat.para ? fila('Para', esc(tapa(dat.para)), 'persona') : '') + resp;
        if (em || re) { h += '<div class="nx-vr-partes">' + (em ? '<section class="envio-contenido"><h3 class="nx-vr-parte">Emisor</h3><div class="cuadro-datos"><table><tbody>' + em + '</tbody></table></div></section>' : '') + (re ? '<section class="envio-contenido"><h3 class="nx-vr-parte">Receptor</h3><div class="cuadro-datos"><table><tbody>' + re + '</tbody></table></div>' + (resp ? '' : '<p class="nx-vr-sin">No se le pidió ninguna respuesta.</p>') + '</section>' : '') + '</div>'; }
      }
      var leg = r.querySelectorAll('.bloque.legal p');
      if (leg.length) { var lt = [].map.call(leg, function (p) { return T(p); }), li = /^advertencia$/i.test(lt[0]) ? lt.shift() : 'Advertencia'; h += avisoLinea('informacion', lt.join(' '), li.charAt(0).toUpperCase() + li.slice(1).toLowerCase(), 'nx-vr-legal'); }
      salida.innerHTML = h;
      var bd = salida.querySelector('.nx-vr-descargar'), ds = salida.querySelector('.nx-vr-descargas'), ba = salida.querySelector('.nx-vr-acta'), ac = salida.querySelector('.nx-vr-acta-caja');
      if (bd) { bd.addEventListener('click', function () { ds.hidden = !ds.hidden; bd.setAttribute('aria-expanded', ds.hidden ? 'false' : 'true'); if (ds.hidden) { ac.hidden = true; if (ba) { ba.setAttribute('aria-expanded', 'false'); } } }); }
      if (ba) { ba.addEventListener('click', function () { ac.hidden = !ac.hidden; ba.setAttribute('aria-expanded', ac.hidden ? 'false' : 'true'); if (!ac.hidden) { ac.scrollIntoView({ behavior: 'smooth', block: 'start' }); } }); }
      Q('.nx-vr-info', salida).forEach(function (a) { a.addEventListener('click', function (e) { e.preventDefault(); var t = a.parentNode.nextElementSibling, abre2 = t.hidden; t.hidden = !abre2; a.setAttribute('aria-expanded', abre2 ? 'true' : 'false'); a.textContent = abre2 ? 'Menos información' : 'Más información'; }); });
      var pg = salida.querySelector('.nx-vr-paginas'); if (pg) { pintaPdf(pg); }
      ac.querySelector('form').addEventListener('submit', function (e) { e.preventDefault(); var n = ac.querySelector('.nx-vr-acta-nota'); if (PRUEBAS) { var nn = d.createElement('div'); nn.innerHTML = avisoLinea('exito', 'Solicitud del acta notarial registrada (prueba). El notario la enviará según la copia elegida.', '', 'nx-vr-acta-nota'); nn = nn.firstChild; n.parentNode.replaceChild(nn, n); n = nn; } n.hidden = false; });
      salida.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    /* El CfsData en blanco: se pide el PDF al motor y se pintan sus páginas con PDF.js, una debajo de otra. */
    var PDFJS = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/';
    function cargaPdfjs() { return window.pdfjsLib ? Promise.resolve(window.pdfjsLib) : new Promise(function (ok, mal) { var sc = d.createElement('script'); sc.src = PDFJS + 'pdf.min.js'; sc.onload = function () { window.pdfjsLib.GlobalWorkerOptions.workerSrc = PDFJS + 'pdf.worker.min.js'; ok(window.pdfjsLib); }; sc.onerror = mal; d.head.appendChild(sc); }); }
    function pintaPdf(caja) {
      var f = new FormData(); f.append('u', caja.getAttribute('data-u'));
      Promise.all([cargaPdfjs(), fetch('/nexo-motor/?verify=pdf', { method: 'POST', body: f, credentials: 'omit' }).then(function (r) { if (!r.ok) { throw new Error(r.status); } return r.arrayBuffer(); })]).then(function (x) {
        return x[0].getDocument({ data: x[1] }).promise.then(function (doc) {
          caja.innerHTML = ''; var ancho = Math.min(caja.clientWidth || 800, 900), paso = Promise.resolve();
          for (var n = 1; n <= doc.numPages; n++) { (function (n) { paso = paso.then(function () { return doc.getPage(n).then(function (pag) {
            var v0 = pag.getViewport({ scale: 1 }), esc2 = ancho / v0.width, dpr = window.devicePixelRatio || 1, v = pag.getViewport({ scale: esc2 * dpr });
            var cv = d.createElement('canvas'); cv.className = 'nx-vr-pagina'; cv.width = v.width; cv.height = v.height; cv.style.width = Math.round(v0.width * esc2) + 'px'; cv.setAttribute('aria-label', 'Página ' + n + ' de ' + doc.numPages + ' del CfsData'); caja.appendChild(cv);
            return pag.render({ canvasContext: cv.getContext('2d'), viewport: v }).promise; }); }); })(n); }
          return paso;
        });
      }).catch(function () { caja.innerHTML = '<p class="nx-vr-cargando">No se ha podido abrir aquí el CfsData. Ábrelo con «Descargar CfsData».</p>'; });
    }
    function consulta(cc, posiciones, valores) {
      cargando('Consultando el Verify de pruebas…');
      var f = new FormData(); f.append('cfscode', cc); f.append('posiciones', posiciones); f.append('valores', valores);
      fetch('/nexo-motor/?verify=cfscode', { method: 'POST', body: f, credentials: 'omit' }).then(function (r) { if (!r.ok) { throw new Error(r.status); } return r.text(); }).then(pintaCfs, function () { error('No se ha podido consultar ahora el Verify de pruebas. Vuelve a intentarlo.'); });
    }
    function consultaCrc(file) {
      cargando('Calculando el CRC del fichero…', true);
      var f = new FormData(); f.append('file', file);
      fetch('/nexo-motor/?verify=crc', { method: 'POST', body: f, credentials: 'omit' }).then(function (r) { if (!r.ok) { throw new Error(r.status); } return r.text(); }).then(function (html) {
        var t = textoVerify(html), m = /CRC\s*:\s*([0-9a-f]{8,128})/i.exec(t);
        if (!m) { error(t || 'No se ha podido obtener el CRC del fichero.'); return; }
        salida.innerHTML = '<div class="resultado-crc" role="status"><span class="resultado-crc-etiqueta">CRC del fichero</span><span class="resultado-crc-codigo">' + esc(m[1]) + '</span><button type="button" class="boton boton-secundario boton-pequeno nx-vr-copiar">Copiar</button><p>Comprueba que se corresponde con el código CRC que está impreso en el CfsData: esto significa que el fichero no ha sido manipulado y es el original enviado.</p></div>';
        var bc = salida.querySelector('.nx-vr-copiar'); bc.addEventListener('click', function () { try { navigator.clipboard.writeText(m[1]).then(function () { bc.textContent = 'Copiado'; }); } catch (e) {} });
        salida.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, function () { error('No se ha podido consultar ahora el Verify de pruebas. Vuelve a intentarlo.'); });
    }
    var PRUEBAS = false;
    /* Envíos de prueba para hacer cada recorrido (Frankie 02-12-2026: «pon unas claves de cada asunto para que se muestre cada cosa»).
     * Los da Madre solo a quien ha entrado (fragmento privado 1348): aquí no hay ningún código ni clave. */
    function pruebasPanel(casos) {
      /* Discreto, para no confundir al equipo de diseño (Frankie 02-12-2026): no es parte de la página; es una pestañita en la esquina
       * que abre una lista pequeña. Rellenar pone el CFScode y la clave; luego se pulsa Verificar. */
      if (!casos || !casos.length) {
        /* Sin haber entrado en Madre, la pestañita sale igual y dice cómo verlas (Frankie: «¿dónde?»). Las claves no salen. */
        var w0 = d.createElement('div'); w0.className = 'nx-vp';
        w0.innerHTML = '<button type="button" class="pestana-lateral nx-vp-abre" aria-expanded="false"><span>Pruebas</span></button><div class="nx-vp-lista" hidden><p class="nx-vp-nota">Los envíos de prueba solo se ven después de entrar en Madre con tu usuario, en este mismo navegador.</p><p class="nx-vp-nota"><a href="/wp-login.php?redirect_to=' + encodeURIComponent(location.href) + '">Entrar en Madre</a></p></div>';
        d.body.appendChild(w0);
        var a0 = w0.querySelector('.nx-vp-abre'), l0 = w0.querySelector('.nx-vp-lista');
        a0.addEventListener('click', function () { l0.hidden = !l0.hidden; a0.setAttribute('aria-expanded', l0.hidden ? 'false' : 'true'); });
        return;
      }
      var w = d.createElement('div'); w.className = 'nx-vp';
      /* En palabras sencillas (Frankie 02-12-2026: «resalta en qué prueba estamos y habla para niños»): qué es cada prueba y qué hacer después. */
      var facil = [
        ['Un envío que el destinatario rechazó', 'Pulsa el botón verde «Verificar». Verás su certificado, sus dos ficheros y lo que contestó.'],
        ['Un envío que llegó al buzón', 'Pulsa el botón verde «Verificar». Verás su certificado.'],
        ['Un envío que se abrió y se leyó', 'Pulsa el botón verde «Verificar». Verás su certificado y lo que contestó.'],
        ['Un envío leído que lleva un fichero', 'Pulsa el botón verde «Verificar». Verás su certificado y su fichero.']
      ];
      var L = casos.map(function (o, i) { var f = facil[i] || [o.t, 'Pulsa el botón verde «Verificar».']; return { v: String(i), t: f[0], h: f[1] }; }).concat([
        { v: 'mal', t: 'Poner mal la clave', h: 'Pulsa el botón verde «Verificar». Saldrá un aviso de que los datos no son válidos.' },
        { v: 'clave', t: 'Pedir la clave porque no la tienes', h: 'Elige «Remitente» o «Destinatario». La clave le llega a esa persona por correo.' },
        { v: 'acta', t: 'Pedir un acta notarial', h: 'Pulsa «Verificar», luego «Descargar CfsData» y luego «Acta notarial». Verás el formulario; aquí no se envía.' },
        { v: 'crc', t: 'Comprobar que un fichero no ha cambiado', h: 'Ya hay un fichero puesto. Pulsa el botón verde «Verificar» y verás su código.' }
      ]);
      w.innerHTML = '<button type="button" class="pestana-lateral nx-vp-abre" aria-expanded="false"><span>Pruebas</span></button>' +
        '<div class="nx-vp-lista" hidden><p class="nx-vp-tit">Pruebas</p><p class="nx-vp-nota">Elige qué quieres probar. Te dejamos los datos puestos y te decimos qué pulsar. Es solo para probar: no es parte de la página.</p><ul>' +
        L.map(function (x) { return '<li data-li="' + x.v + '"><span>' + esc(x.t) + '</span><button type="button" data-caso="' + x.v + '">Probar</button></li>'; }).join('') + '</ul></div>' +
        '<div class="nx-vp-ahora" hidden role="status"><p class="nx-vp-ahora-tit"></p><p class="nx-vp-ahora-paso"></p><button type="button" class="nx-vp-cambiar">Cambiar de prueba</button></div>';
      d.body.appendChild(w);
      var ahora = w.querySelector('.nx-vp-ahora');
      var marca2 = function (v) { var x = L.filter(function (y) { return y.v === v; })[0]; Q('li', w).forEach(function (l) { l.classList.toggle('nx-vp-esta', l.getAttribute('data-li') === v); l.querySelector('button').textContent = l.getAttribute('data-li') === v ? 'Probando' : 'Probar'; }); ahora.querySelector('.nx-vp-ahora-tit').textContent = 'Estás probando: ' + x.t; ahora.querySelector('.nx-vp-ahora-paso').textContent = 'Ahora: ' + x.h; ahora.hidden = false; };
      w.querySelector('.nx-vp-cambiar').addEventListener('click', function () { li.hidden = false; ab.setAttribute('aria-expanded', 'true'); });
      var ab = w.querySelector('.nx-vp-abre'), li = w.querySelector('.nx-vp-lista');
      ab.addEventListener('click', function () { li.hidden = !li.hidden; ab.setAttribute('aria-expanded', li.hidden ? 'false' : 'true'); });
      var rellena = function (o, mal) {
        Q('.nx-verify-pestanas .chip[data-p="cfs"]')[0].click();
        if (!pedir.hidden) { sin.click(); }
        code.value = o.cc; cifras.forEach(function (c) { c.value = mal ? 'X' : o.k.charAt(+c.getAttribute('data-i')); c.setAttribute('aria-invalid', 'false'); });
        d.getElementById('nx-v-code-error').hidden = true; d.getElementById('nx-v-clave-error').hidden = true;
      };
      Q('[data-caso]', w).forEach(function (b) { b.addEventListener('click', function () {
        var v = b.getAttribute('data-caso');
        li.hidden = true; ab.setAttribute('aria-expanded', 'false');
        marca2(v);
        if (v === 'crc') {
          Q('.nx-verify-pestanas .chip[data-p="crc"]')[0].click();
          var dt = new DataTransfer(); dt.items.add(new File(['Fichero de prueba del nexo para la compulsa CRC.'], 'fichero-de-prueba.txt', { type: 'text/plain' }));
          fi.files = dt.files; fi.dispatchEvent(new Event('change')); main.querySelector('.verificar-caja').scrollIntoView({ behavior: 'smooth', block: 'center' }); return;
        }
        if (v === 'clave') { rellena(casos[0]); sin.click(); main.querySelector('.verificar-caja').scrollIntoView({ behavior: 'smooth', block: 'center' }); return; }
        rellena(casos[v === 'mal' || v === 'acta' ? 0 : +v], v === 'mal');
        main.querySelector('.verificar-caja').scrollIntoView({ behavior: 'smooth', block: 'center' });
      }); });
    }
    function buscaPruebas() {
      fetch('/wp-admin/admin-ajax.php?action=rest-nonce', { credentials: 'same-origin' }).then(function (r) { return r.ok ? r.text() : ''; }).then(function (n) {
        if (!n || n === '0' || n.length > 20) { pruebasPanel([]); return; }
        return fetch('/wp-json/cfs-nexo/v1/verify-pruebas', { credentials: 'same-origin', headers: { 'X-WP-Nonce': n } }).then(function (r) { return r.ok ? r.json() : []; }).then(pruebasPanel);
      }).catch(function () { pruebasPanel([]); });
    }
    var nota = 'Esta página es la del nexo: aquí no se comprueba nada. En Tatanka, la plataforma de Verify mostraría aquí el resultado.';
    /* Pestañas */
    Q('.nx-verify-pestanas .chip').forEach(function (b) {
      b.addEventListener('click', function () {
        Q('.nx-verify-pestanas .chip').forEach(function (x) { var on = x === b; x.classList.toggle('chip-elegida', on); x.setAttribute('aria-pressed', on ? 'true' : 'false'); x.setAttribute('aria-selected', on ? 'true' : 'false'); });
        Q('.nx-verify-panel').forEach(function (p) { p.hidden = p.getAttribute('data-p') !== b.getAttribute('data-p'); });
      });
    });
    /* Clave: al escribir una cifra se pasa a la siguiente casilla que se pide */
    var cifras = Q('.nx-verify-cifra:not([disabled])');
    cifras.forEach(function (c, k) {
      c.addEventListener('input', function () { c.value = c.value.replace(/\s/g, '').slice(0, 1); if (c.value && cifras[k + 1]) { cifras[k + 1].focus(); } });
      c.addEventListener('keydown', function (e) { if (e.key === 'Backspace' && !c.value && cifras[k - 1]) { cifras[k - 1].focus(); } });
    });
    var fc = main.querySelector('form[data-p="cfs"]'), code = d.getElementById('nx-v-code');
    function marca(el, err, mal) { el.setAttribute('aria-invalid', mal ? 'true' : 'false'); d.getElementById(err).hidden = !mal; }
    fc.addEventListener('submit', function (e) {
      e.preventDefault();
      var faltaCode = !code.value.trim(), faltaClave = cifras.some(function (c) { return !c.value; });
      marca(code, 'nx-v-code-error', faltaCode);
      cifras.forEach(function (c) { c.setAttribute('aria-invalid', !c.value && faltaClave ? 'true' : 'false'); });
      d.getElementById('nx-v-clave-error').hidden = !faltaClave;
      fc.querySelector('.nx-verify-resultado').hidden = true;
      if (faltaCode) { code.focus(); return; }
      if (faltaClave) { (cifras.filter(function (c) { return !c.value; })[0] || code).focus(); return; }
      consulta(code.value.trim(), pos.map(function (p) { return p + 1; }).join(''), cifras.map(function (c) { return c.value; }).join(''));
    });
    var sin = fc.querySelector('.nx-verify-sinclave'), pedir = fc.querySelector('.nx-verify-pedir'), clave = fc.querySelector('.nx-verify-clave');
    sin.addEventListener('click', function () { var abre = pedir.hidden; pedir.hidden = !abre; clave.hidden = abre; fc.querySelector('button[type="submit"]').hidden = abre; fc.querySelector('.nx-verify-resultado').hidden = true; sin.setAttribute('aria-expanded', abre ? 'true' : 'false'); sin.textContent = abre ? 'Tengo la clave' : 'No tengo clave'; d.getElementById('nx-v-clave-error').hidden = true; });
    Q('[data-quien]', fc).forEach(function (b) {
      b.addEventListener('click', function () {
        var falta = !code.value.trim(); marca(code, 'nx-v-code-error', falta);
        if (falta) { code.focus(); return; }
        cargando('Pidiendo la clave…');
        var f = new FormData(); f.append('cfscode', code.value.trim()); f.append('tipo_key', b.getAttribute('data-quien'));
        fetch('/nexo-motor/?verify=clave', { method: 'POST', body: f, credentials: 'omit' }).then(function (r) { if (!r.ok) { throw new Error(r.status); } return r.text(); }).then(function (html) {
          var t = textoVerify(html);
          if (!t || /no son v[aá]lidos|error|no existe|se ha superado|volver a pedir/i.test(t)) { error(t || 'No se ha podido pedir la clave.'); return; } /* el límite de envíos de clave también es un error, no «Clave pedida» */
          salida.innerHTML = avisoLinea('exito', t, 'Clave pedida');
        }, function () { error('No se ha podido pedir ahora la clave. Vuelve a intentarlo.'); });
      });
    });
    var fr = main.querySelector('form[data-p="crc"]'), fi = fr.querySelector('.archivo-input');
    fi.addEventListener('change', function () { fr.querySelector('.archivo-nombre').textContent = fi.files[0] ? fi.files[0].name : 'Ningún fichero elegido'; d.getElementById('nx-v-file-error').hidden = !!fi.files[0]; fr.querySelector('.archivo-zona').setAttribute('aria-invalid', 'false'); });
    /* Arrastrar el fichero a la zona, como en los adjuntos de Fennec. */
    var zona = fr.querySelector('.archivo-zona');
    ['dragenter', 'dragover'].forEach(function (t) { zona.addEventListener(t, function (e) { e.preventDefault(); zona.classList.add('archivo-zona-encima'); }); });
    ['dragleave', 'drop'].forEach(function (t) { zona.addEventListener(t, function (e) { e.preventDefault(); zona.classList.remove('archivo-zona-encima'); }); });
    zona.addEventListener('drop', function (e) { if (e.dataTransfer && e.dataTransfer.files.length) { fi.files = e.dataTransfer.files; fi.dispatchEvent(new Event('change')); } });
    fr.addEventListener('submit', function (e) {
      e.preventDefault();
      var falta = !fi.files[0]; d.getElementById('nx-v-file-error').hidden = !falta; fr.querySelector('.archivo-zona').setAttribute('aria-invalid', falta ? 'true' : 'false');
      fr.querySelector('.nx-verify-resultado').hidden = true;
      if (falta) { return; }
      consultaCrc(fi.files[0]);
    });
    if (location.hash === '#como-funciona' && d.getElementById('como-funciona')) { d.getElementById('como-funciona').scrollIntoView(); }
    buscaPruebas();
    }
    fetch(CMS + '/api/sub-homes?filters[name][$eq]=verify&populate[hero_banner][populate][mainBanner][populate]=*&populate[twoColText]=*&populate[banner_api][populate][banner][populate]=*&populate[faq_group_general][populate][faqs][fields][0]=question&populate[faq_group_general][populate][faqs][fields][1]=answer&populate[faq_group_especifica][populate][faqs][fields][0]=question&populate[faq_group_especifica][populate][faqs][fields][1]=answer', { credentials: 'omit' })
      .then(function (r) { return r.json(); }).then(function (j) { dibuja(j && j.data && j.data[0]); }, function () { dibuja(null); });
  }
  pinta(); if (d.readyState === 'loading') { d.addEventListener('DOMContentLoaded', pinta); }
})();


/* Carrito y lineas separadoras en la cabecera (Claude 03-12-2026, Frankie: "hay un carrito de la compra y unas lineas blancas verticales; hay que pasarlas a nexo con los iconos pertinentes acordados y mantener la filosofia de nexo de colores", CAMBIALO 21:19).
   En todas las paginas de nexoTTK menos Verify: tres lineas de 1x34 en el papel de linea sobre oscuro, y el carrito de la galeria del manual (shopping-cart-01, anadido a la galeria en esta misma tanda) en el papel de texto sobre oscuro, a 24, entre el verify y el boton de entrar, todo con 16 de separacion (lo de Tatanka, que ahi va en imagen gris #D8DDE6 hecha a mano). En el movil (menos de 600) no salen, como el verify. Volver atras: borrar este bloque. */
(function () {
  var estilo = function () {
    if (document.getElementById('nx-cab-carrito-estilo')) { return; }
    var st = document.createElement('style'); st.id = 'nx-cab-carrito-estilo';
    st.textContent = '.nx-cab-sep{width:1px;height:34px;background:var(--ttk-color-linea-sobre-oscuro);flex:none;margin:0 16px}.nx-cab-carrito{color:var(--ttk-color-texto-sobre-oscuro)}.nx-enlace-verify{margin-right:0 !important}@media (max-width:599px){.nx-cab-sep,.nx-cab-carrito{display:none}}';
    document.head.appendChild(st);
  };
  var pon = function () {
    var caja = document.querySelector('[class*="cfs-header_user"]'); if (!caja) { return false; }
    if (caja.querySelector('.nx-cab-sep')) { return true; }
    /* En Verify no hay enlace verify pequeno (va en el logo grande): el carrito y sus lineas se ponen solos ante el boton de entrar (Frankie, 03-12-2026 21:37: "no lo veo aqui"). */
    var enVerify = /^\/nexoTTK\/verify\/?$/.test(location.pathname);
    var verify = caja.querySelector('a.nx-enlace-verify'); if (!verify && !enVerify) { return false; }
    estilo();
    var sep = function () { var s = document.createElement('span'); s.className = 'nx-cab-sep'; s.setAttribute('aria-hidden', 'true'); return s; };
    var carrito = document.createElement('span'); carrito.className = 'icono nx-cab-carrito'; carrito.setAttribute('data-icono', 'shopping-cart-01'); carrito.setAttribute('role', 'img'); carrito.setAttribute('aria-label', 'Carrito');
    if (verify) {
      caja.insertBefore(sep(), verify);
      var resto = verify.nextSibling;
      caja.insertBefore(sep(), resto); caja.insertBefore(carrito, resto); caja.insertBefore(sep(), resto);
    } else {
      var primero = caja.firstChild;
      caja.insertBefore(sep(), primero); caja.insertBefore(carrito, primero); caja.insertBefore(sep(), primero);
    }
    return true;
  };
  var n = 0, r = setInterval(function () { if (pon() || ++n > 14) { clearInterval(r); } }, 500);
  pon();
})();
