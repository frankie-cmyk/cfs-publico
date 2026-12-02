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
  function arranca() {
    var mira = function () { Array.prototype.forEach.call(document.querySelectorAll('.franja-accion'), prepara); };
    mira(); new MutationObserver(mira).observe(document.body, { childList: true, subtree: true });
  }
  if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', arranca); } else { arranca(); }
})();
