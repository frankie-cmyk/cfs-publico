/* Manual de Confirmsign · Franja de acción (02-12-2026, Frankie: «esa banda no funciona así»; sacada de la franja del editor de nexoTTK).
   La franja va bajo la cabecera. Cuando al bajar por la página deja de verse, una copia sube y se queda fija abajo de la ventana; al volver arriba, la copia baja y se esconde.
   Nunca tapa el pie: cuando el pie entra en la ventana, la copia se apoya encima de él.
   Uso: <div class="franja-accion">…</div> y este guion (estilos/cfs-franja.js). */
(function () {
  'use strict';
  function prepara(f) {
    if (f.hasAttribute('data-franja-lista') || f.classList.contains('franja-accion-abajo')) { return; }
    f.setAttribute('data-franja-lista', '');
    /* Si la página ya trae su copia (data-franja-abajo="#id", p. ej. el editor de nexoTTK, que necesita sus propios botones), se usa esa; si no, se copia la de arriba. */
    var par = f.getAttribute('data-franja-abajo'), c = par ? document.querySelector(par) : null;
    if (!c) { c = f.cloneNode(true); c.removeAttribute('data-franja-lista'); c.removeAttribute('data-franja-abajo'); c.classList.add('franja-accion-abajo', 'franja-accion-oculta'); document.body.appendChild(c); }
    c.setAttribute('aria-hidden', 'true'); c.inert = true;
    var ve = function (abajo) { c.classList.toggle('franja-accion-oculta', !abajo); c.inert = !abajo; if (abajo) { c.removeAttribute('aria-hidden'); } else { c.setAttribute('aria-hidden', 'true'); } };
    new IntersectionObserver(function (e) { var r = e[0]; ve(!r.isIntersecting && r.boundingClientRect.top < 0); }).observe(f);
    /* 02-12-2026 (Frankie: «esta banda se queda siempre por encima del footer, nunca lo tapa»): cuando el pie entra en la ventana, la copia sube con él y se apoya encima. */
    var apoya = function () { var ps = document.querySelectorAll('body > .pie, footer'), p = ps[ps.length - 1]; /* el pie de la página es el último; si va fijo detrás del contenido (como en nexoTTK), cuenta su hueco en la página */ for (var q = p; q && q !== document.body; q = q.parentElement) { if (getComputedStyle(q).position === 'fixed') { p = q.parentElement; } } var sobra = p ? Math.max(0, innerHeight - p.getBoundingClientRect().top) : 0; c.style.bottom = sobra + 'px'; };
    addEventListener('scroll', apoya, { passive: true }); addEventListener('resize', apoya); apoya();
  }
  /* 02-12-2026 (Frankie, CAMBIALO 21:41): franja de selección. No se ve hasta que se marca alguna casilla de la tabla de su formulario; entonces sube y se queda fija abajo, encima de la franja de acción si está a la vista (sin taparla) y nunca encima del pie. Dice cuántos hay marcados y «Quitar selección» las desmarca. */
  function seleccion(b) {
    if (b.hasAttribute('data-franja-lista')) { return; }
    b.setAttribute('data-franja-lista', '');
    var zona = b.closest('form') || document, cuenta = b.querySelector('[data-seleccion-cuenta]');
    var casillas = function () { return Array.prototype.slice.call(zona.querySelectorAll('tbody input[type="checkbox"]')); };
    var pinta = function () {
      var n = casillas().filter(function (c) { return c.checked; }).length;
      if (cuenta) { cuenta.textContent = n === 1 ? (cuenta.getAttribute('data-uno') || '1') : (cuenta.getAttribute('data-varios') || '{n}').replace('{n}', n); }
      b.classList.toggle('franja-accion-oculta', n === 0); b.inert = n === 0; if (n) { b.removeAttribute('aria-hidden'); } else { b.setAttribute('aria-hidden', 'true'); }
      var ps = document.querySelectorAll('body > .pie, footer'), p = ps[ps.length - 1];
      for (var q = p; q && q !== document.body; q = q.parentElement) { if (getComputedStyle(q).position === 'fixed') { p = q.parentElement; } }
      var abajo = p ? Math.max(0, innerHeight - p.getBoundingClientRect().top) : 0;
      Array.prototype.forEach.call(document.querySelectorAll('.franja-accion-abajo:not(.franja-seleccion):not(.franja-accion-oculta)'), function (o) { abajo = Math.max(abajo, innerHeight - o.getBoundingClientRect().top); });
      b.style.bottom = (n ? abajo : 0) + 'px';
    };
    zona.addEventListener('change', pinta); addEventListener('scroll', pinta, { passive: true }); addEventListener('resize', pinta);
    Array.prototype.forEach.call(document.querySelectorAll('.franja-accion-abajo:not(.franja-seleccion)'), function (o) { new MutationObserver(function () { setTimeout(pinta, 200); }).observe(o, { attributes: true, attributeFilter: ['class'] }); o.addEventListener('transitionend', pinta); });
    var quita = b.querySelector('[data-seleccion-quitar]');
    if (quita) { quita.addEventListener('click', function () { Array.prototype.forEach.call(zona.querySelectorAll('input[type="checkbox"]'), function (c) { c.checked = false; }); pinta(); }); }
    pinta();
  }
  function arranca() {
    var mira = function () { Array.prototype.forEach.call(document.querySelectorAll('.franja-accion:not(.franja-seleccion)'), prepara); Array.prototype.forEach.call(document.querySelectorAll('.franja-seleccion'), seleccion); };
    mira(); new MutationObserver(mira).observe(document.body, { childList: true, subtree: true });
  }
  if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', arranca); } else { arranca(); }
})();
