/* Manual de Confirmsign · Tabla con columnas movibles (02-12-2026, Frankie: «cada usuario pueda ordenar sus columnas como quiera»; «1»: arrastrando la cabecera).
   Uso: <table class="tabla" data-columnas="nombre-de-la-tabla">. Se arrastra una cabecera con nombre y se suelta delante o detrás de otra.
   El orden de cada persona lo guarda la página que da window.cfsTabla = { guardar: url, nonce: '…', orden: { 'nombre-de-la-tabla': ['ID', 'User', …] } }.
   Si alguien cambia el orden, debajo de la tabla sale «Volver al orden de siempre». */
(function () {
  'use strict';
  var C = window.cfsTabla || {};
  function nombre(th) { return (th.getAttribute('data-col') || th.textContent || '').replace(/\s+/g, ' ').trim(); }
  function filas(t) { return Array.prototype.slice.call(t.querySelectorAll(':scope > thead > tr, :scope > tbody > tr')); }
  function cabeceras(t) { var r = t.querySelector(':scope > thead > tr'); return r ? Array.prototype.slice.call(r.children) : []; }
  function mueve(t, de, a) { /* lleva la columna «de» a la posición «a» */
    if (de === a) { return; }
    filas(t).forEach(function (tr) {
      var c = tr.children; if (!c[de] || !c[a]) { return; }
      var x = c[de]; tr.insertBefore(x, de < a ? c[a].nextSibling : c[a]);
    });
  }
  function orden(t) { return cabeceras(t).map(nombre); }
  function aplica(t, quiere) {
    quiere.forEach(function (n, i) {
      var hs = orden(t), de = hs.indexOf(n); if (de < 0) { return; }
      var fijas = 0; while (fijas < hs.length && !hs[fijas]) { fijas++; }
      var a = Math.min(fijas + i, hs.length - 1); mueve(t, de, a);
    });
  }
  function guarda(t, lista) {
    if (!C.guardar) { return; }
    var b = new URLSearchParams(); b.set('action', 'cfs_tabla_columnas'); b.set('nonce', C.nonce || ''); b.set('tabla', t.getAttribute('data-columnas'));
    b.set('orden', lista ? JSON.stringify(lista) : '');
    fetch(C.guardar, { method: 'POST', credentials: 'same-origin', body: b }).catch(function () {});
  }
  function boton(t, base) {
    var marco = t.closest('.tabla-marco') || t, p = marco.nextElementSibling;
    if (!p || !p.classList.contains('tabla-columnas')) {
      p = document.createElement('p'); p.className = 'tabla-columnas';
      p.innerHTML = '<button type="button" class="chip">Volver al orden de siempre</button>';
      marco.parentNode.insertBefore(p, marco.nextSibling);
      p.firstChild.addEventListener('click', function () { aplica(t, base); guarda(t, null); p.hidden = true; });
    }
    p.hidden = orden(t).filter(Boolean).join('|') === base.join('|');
  }
  function prepara(t) {
    var clave = t.getAttribute('data-columnas'), base = orden(t).filter(Boolean);
    var guardado = C.orden && C.orden[clave];
    if (guardado && guardado.length) { aplica(t, guardado); }
    boton(t, base);
    var arrastra = null;
    cabeceras(t).forEach(function (th) {
      if (!nombre(th)) { return; }
      th.setAttribute('draggable', 'true'); th.classList.add('tabla-movible');
      Array.prototype.forEach.call(th.querySelectorAll('a,img'), function (x) { x.setAttribute('draggable', 'false'); });
      th.addEventListener('dragstart', function (e) { arrastra = th; th.classList.add('tabla-arrastrando'); e.dataTransfer.effectAllowed = 'move'; try { e.dataTransfer.setData('text/plain', nombre(th)); } catch (x) {} });
      th.addEventListener('dragend', function () { th.classList.remove('tabla-arrastrando'); limpia(); arrastra = null; });
      th.addEventListener('dragover', function (e) {
        if (!arrastra || arrastra === th) { return; }
        e.preventDefault(); limpia();
        var r = th.getBoundingClientRect(); th.classList.add(e.clientX < r.left + r.width / 2 ? 'tabla-soltar-antes' : 'tabla-soltar-despues');
      });
      th.addEventListener('dragleave', function () { th.classList.remove('tabla-soltar-antes', 'tabla-soltar-despues'); });
      th.addEventListener('drop', function (e) {
        if (!arrastra || arrastra === th) { return; }
        e.preventDefault();
        var hs = cabeceras(t), de = hs.indexOf(arrastra), a = hs.indexOf(th), antes = th.classList.contains('tabla-soltar-antes');
        if (de < a && antes) { a--; } else if (de > a && !antes) { a++; }
        limpia(); mueve(t, de, a);
        var o = orden(t).filter(Boolean); guarda(t, o); boton(t, base);
      });
    });
    function limpia() { cabeceras(t).forEach(function (h) { h.classList.remove('tabla-soltar-antes', 'tabla-soltar-despues'); }); }
  }
  /* 02-12-2026 (Frankie: «en móvil y tablet esto no aplica»): solo en ordenador (desde 1025, con ratón). */
  var escritorio = window.matchMedia('(min-width: 1025px) and (hover: hover) and (pointer: fine)');
  function arranca() { if (!escritorio.matches) { return; }
    var mira = function () { Array.prototype.forEach.call(document.querySelectorAll('table.tabla[data-columnas]:not([data-columnas-lista])'), function (t) { t.setAttribute('data-columnas-lista', ''); prepara(t); }); };
    mira(); new MutationObserver(mira).observe(document.body, { childList: true, subtree: true }); }
  if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', arranca); } else { arranca(); }
})();
