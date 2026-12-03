/* Marca de Confirmsign en vector (Claude 03-12-2026, Frankie: «usa vectores en todas partes y no imágenes», CAMBIALO 15:20).
 * Cambia en cualquier entorno (Madre, nexoTTK, nexoRHN, el manual) las imágenes de la marca por sus vectores de /manual/marca/:
 *   cfs-logo.png (cabecera)                   → logo-cabecera.svg (sello con brillo + letras en vector)
 *   logo-confirmsign-linea-blanco.png (pie)    → logo-confirmsign.svg
 *   sello-cfs-bn-parches26 (portadas)          → sello-cfs.svg
 *   icono de la pestaña                        → sello-cfs.svg (donde el navegador lo admite)
 * Los colores salen de los papeles del manual, según el fondo donde va la pieza:
 *   sobre claro:  sello en «fondo» con el dibujo en «texto»; letras en «texto».
 *   sobre oscuro: sello en «texto sobre oscuro» con el dibujo en «fondo oscuro»; letras en «texto sobre oscuro» (como la versión oscura de Parches_26).
 * La imagen se queda en su sitio con sus medidas; solo cambia lo que pinta. Volver atrás: quitar este archivo de donde se carga. */
(function () {
  if (window.cfsMarca) { return; }
  window.cfsMarca = true;
  var BASE = '/manual/marca/', V = '?v=1';
  var piezas = [
    { busca: /cfs-logo\.png|cfs-logo%2Fpng|%2Fcfs-logo\.png/i, archivo: 'logo-cabecera.svg' },
    { busca: /logo-confirmsign-linea-blanco/i, archivo: 'logo-confirmsign.svg' },
    { busca: /sello-cfs-bn-parches26/i, archivo: 'sello-cfs.svg' }
  ];
  var textos = {};
  var trae = function (a) {
    if (!textos[a]) { textos[a] = fetch(BASE + a + V).then(function (r) { return r.ok ? r.text() : ''; }).catch(function () { return ''; }); }
    return textos[a];
  };
  var papel = function (el, nombre) {
    var v = getComputedStyle(el).getPropertyValue(nombre).trim();
    if (!v) { v = getComputedStyle(document.documentElement).getPropertyValue(nombre).trim(); }
    if (/^color-mix|^var\(/.test(v)) { var t = document.createElement('i'); t.style.color = v; t.style.display = 'none'; el.parentNode.appendChild(t); v = getComputedStyle(t).color; t.remove(); }
    return v;
  };
  var oscuro = function (el) {
    for (var p = el.parentElement; p; p = p.parentElement) {
      var c = getComputedStyle(p).backgroundColor, m = c && c.match(/[\d.]+/g);
      if (!m || (m.length > 3 && +m[3] === 0)) { continue; }
      return (0.2126 * m[0] + 0.7152 * m[1] + 0.0722 * m[2]) < 128;
    }
    return false;
  };
  var pinta = function (svg, el, os) {
    var c = {
      claro: papel(el, os ? '--ttk-color-texto-sobre-oscuro' : '--ttk-color-fondo'),
      oscuro: papel(el, os ? '--ttk-color-fondo-oscuro' : '--ttk-color-texto'),
      texto: papel(el, os ? '--ttk-color-texto-sobre-oscuro' : '--ttk-color-texto'),
      acento: papel(el, '--ttk-color-acento')
    };
    if (!c.claro || !c.oscuro || !c.texto) { return ''; }
    return svg.replace(/<!--[\s\S]*?-->\s*/g, '').replace(/<style>[\s\S]*?<\/style>/, '')
      .replace(/class="cfs-logo-claro"/g, 'fill="' + c.claro + '"')
      .replace(/class="cfs-logo-oscuro"/g, 'fill="' + c.oscuro + '"')
      .replace(/class="cfs-logo-texto"/g, 'fill="' + c.texto + '"')
      .replace(/class="cfs-logo-acento-trazo"/g, 'fill="none" stroke="' + c.acento + '"')
      .replace(/class="cfs-logo-acento"/g, 'fill="' + c.acento + '"');
  };
  var cambia = function () {
    [].forEach.call(document.querySelectorAll('img:not([data-cfs-marca])'), function (im) {
      var src = im.getAttribute('src') || '';
      for (var i = 0; i < piezas.length; i++) {
        if (!piezas[i].busca.test(src)) { continue; }
        var pz = piezas[i], ar = pz.archivo;
        if (ar === 'logo-cabecera.svg' && im.closest('footer, .pie, [class*="ooter"]')) { ar = 'logo-confirmsign.svg'; } /* en el pie va siempre el logo de línea, no el cromado */
        im.setAttribute('data-cfs-marca', ar);
        trae(ar).then(function (t) {
          var s = t && pinta(t, im, oscuro(im)); if (!s) { im.removeAttribute('data-cfs-marca'); return; }
          im.removeAttribute('srcset'); im.removeAttribute('sizes');
          im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(s);
        });
        break;
      }
    });
  };
  var icono = function () {
    trae('sello-cfs.svg').then(function (t) {
      var s = t && pinta(t, document.body || document.documentElement, false); if (!s) { return; }
      var l = document.createElement('link'); l.rel = 'icon'; l.type = 'image/svg+xml'; l.href = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(s);
      document.head.appendChild(l);
    });
  };
  var arranca = function () { cambia(); icono(); new MutationObserver(cambia).observe(document.documentElement, { childList: true, subtree: true }); };
  if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', arranca); } else { arranca(); }
})();
