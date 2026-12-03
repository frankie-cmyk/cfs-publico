/* Cortina (Claude 03-12-2026, Frankie: «hay como un refresco de una página distinta al refrescar», «esto pasa en más sitios», «resuélvelo», CAMBIALO 21:44).
 * La página llega de Tatanka y el nexo cambia después algunas partes con datos del gestor; mientras tanto se veía la página de Tatanka un instante.
 * Ahora esas partes quedan en blanco (ocupando su sitio) hasta que el nexo ha puesto lo suyo: la ayuda de Herramientas (centro y menú de la izquierda),
 * las preguntas frecuentes, Mis plantillas y su edición, la página de Verify con su logo, y los logos y el sello de imagen hasta que salen en vector.
 * Va en la cabecera de cada página del nexo (el motor, fragmento 735, la pone dentro de <head>), para que actúe antes de que se pinte nada.
 * Si algo no llega, a los 4 segundos se descorre igual. Volver atrás: quitar del fragmento 735 la línea que mete este archivo (copia del fragmento: «[M62 Nexo] … copia 2026-12-03 2150»). */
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
    var listo = document.readyState !== 'loading' && marcas.every(function (m) { return document.querySelector(m); });
    if (listo && zonas.length && marcas.length) { st.textContent = logos + '{visibility:hidden}'; zonas = []; }
    if (Date.now() > fin) { st.remove(); return; }
    if (document.readyState !== 'loading' && !zonas.length && !document.querySelector(logos)) { st.remove(); return; }
    setTimeout(mira, 50);
  };
  mira();
})();
