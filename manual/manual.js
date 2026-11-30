/* Manual de Confirmsign (CFS_publico). Los fundamentos se leen de cfs-tokens.css en el momento: nada de valores escritos aquí. */
(function () {
  'use strict';

  // Lee todas las variables de diseño de las hojas cargadas.
  function variables() {
    var nombres = [];
    for (var i = 0; i < document.styleSheets.length; i++) {
      var reglas; try { reglas = document.styleSheets[i].cssRules; } catch (e) { continue; }
      (function recorre(rs) {
        for (var j = 0; j < rs.length; j++) {
          var r = rs[j];
          if (r.style) { for (var k = 0; k < r.style.length; k++) { var p = r.style[k]; if (p.indexOf('--ttk-') === 0 && nombres.indexOf(p) < 0) { nombres.push(p); } } }
          if (r.cssRules) { recorre(r.cssRules); }
        }
      })(reglas);
    }
    var cs = getComputedStyle(document.documentElement);
    return nombres.map(function (n) { return { n: n, v: cs.getPropertyValue(n).trim() }; }).filter(function (x) { return x.v; });
  }
  function clasesTexto() {
    var out = [];
    for (var i = 0; i < document.styleSheets.length; i++) {
      var href = document.styleSheets[i].href || '';
      if (href.indexOf('cfs-tokens.css') < 0) { continue; }
      var rs = document.styleSheets[i].cssRules;
      for (var j = 0; j < rs.length; j++) { var m = /^\.(ttk-[a-z0-9-]+)$/.exec(rs[j].selectorText || ''); if (m && out.indexOf(m[1]) < 0) { out.push(m[1]); } }
    }
    return out;
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function bonito(n) { return n.replace('--ttk-', '').replace(/-/g, ' '); }

  function codigo(html) { return '<div class="m-codigo-caja"><button type="button" class="boton boton-secundario boton-pequeno m-copiar">Copiar el código</button><pre class="m-codigo">' + esc(html.replace(/></g, '>\n<')) + '</pre></div>'; }
  function ejemplo(html, nombre, oscuro) {
    var copia = oscuro ? '<div class="sobre-oscuro" style="background:var(--ttk-fondo-noche)">' + html + '</div>' : html;
    return '<div class="m-lienzo' + (oscuro ? ' sobre-oscuro' : '') + '">' + html + '</div><p class="m-nombre">' + esc(nombre) + '</p>' + codigo(copia);
  }

  /* Comportamiento de las piezas que se mueven: el mismo texto se enseña en su página y es el que funciona aquí. */
  var COMPORTA = {
    ventana: "document.addEventListener('click', function (e) {\n  var abre = e.target.closest('[data-abre-ventana]');\n  if (abre) { var v = document.getElementById(abre.getAttribute('data-abre-ventana')); if (v.parentNode !== document.body) { document.body.appendChild(v); } v.hidden = false; v._desde = abre; v.querySelector('.ventana-cerrar').focus(); return; }\n  var velo = e.target.closest('.ventana-velo');\n  if (velo && (e.target === velo || e.target.closest('[data-cierra-ventana]'))) { velo.hidden = true; if (velo._desde) { velo._desde.focus(); } }\n});\ndocument.addEventListener('keydown', function (e) {\n  if (e.key !== 'Escape') { return; }\n  var v = document.querySelector('.ventana-velo:not([hidden])');\n  if (v) { v.hidden = true; if (v._desde) { v._desde.focus(); } }\n});",
    archivo: "function nombreArchivo(caja, archivos) {\n  var n = caja.querySelector('.archivo-nombre');\n  n.textContent = archivos && archivos.length ? archivos[0].name : 'Ningún archivo elegido';\n  caja.classList.toggle('archivo-elegido', !!(archivos && archivos.length));\n}\ndocument.addEventListener('change', function (e) {\n  if (e.target.classList.contains('archivo-input')) { nombreArchivo(e.target.closest('.archivo'), e.target.files); }\n});\n['dragover', 'dragleave', 'drop'].forEach(function (t) {\n  document.addEventListener(t, function (e) {\n    var caja = e.target.closest && e.target.closest('.archivo');\n    if (!caja) { return; }\n    e.preventDefault();\n    caja.classList.toggle('archivo-encima', t === 'dragover');\n    if (t === 'drop') { var i = caja.querySelector('.archivo-input'); i.files = e.dataTransfer.files; nombreArchivo(caja, i.files); }\n  });\n});"
  };
  new Function(COMPORTA.ventana)(); new Function(COMPORTA.archivo)();

  var P = {};

  P.inicio = { grupo: 'Introducción', titulo: 'Qué es este manual', html: function () {
    return '<h1 class="acento-lima">Manual de Confirmsign</h1><p class="m-entradilla">El único manual de estilos y piezas de Confirmsign: el tronco común que comparten Madre, nexoTTK, Fennec, Rhino, Tatanka, Beagle, Dove, Makah y KRKN. Cada sección toma de aquí todo y solo añade lo mínimo propio. Lo que no está aquí no existe. Los colores, letras y medidas se leen del archivo de valores que se saca del Sketch; las piezas son las mismas que usa el nexo.</p>' +
      '<h2>Cómo se usa</h2><p>Cada entorno carga dos hojas: <b>cfs-tokens.css</b> (los valores) y <b>cfs-componentes.css</b> (las piezas). En cada pieza se ve cómo queda, sus variantes y el código para ponerla.</p>' +
      '<h2>Por dónde empezar</h2><div class="m-mapa">' + [['Fundamentos', 'colorcomp', 'Colores y para qué se usa cada uno, letras, retícula, espacios, radios y sombras.'], ['Controles', 'boton', 'Lo que se pulsa o se rellena: botones, campos, casillas y opciones.'], ['Componentes', 'tabla', 'Piezas hechas con lo anterior: menús, tablas, avisos, tarjetas y ventanas.'], ['Estructuras', 'cabecera', 'Lo que da forma a una página: cabecera, pie, portada, título y cabecera de ficha.'], ['Ejemplos completos', 'ejficha', 'Pantallas enteras: una ficha, un formulario y un listado, en ordenador y en móvil.']].map(function (g) { return '<a class="m-mapa-caja" href="#' + g[1] + '"><b>' + g[0] + '</b><span>' + g[2] + '</span></a>'; }).join('') + '</div>' +
      '<h2>Qué es obligatorio y qué es de cada entorno</h2><p><b>Fundamentos, controles y componentes son obligatorios en todos los entornos</b>: se usan tal cual, sin cambiarles medidas ni colores. <b>Las estructuras</b> (cabecera, pie, portada, título y cabecera de ficha) llevan escrito de qué entorno salen; son la referencia para todos. Si un entorno necesita otra, primero se añade aquí y después se usa: lo que no está en el manual no existe.</p>' +
      '<h2>De dónde sale</h2><p>Sketch «Tatanka_26 V2.0 UX» → valores (tokens) → este manual y el nexo. Lo que cambia en uno cambia en los otros en la misma tanda, y queda en «Cambios» con su fecha.</p>' +
      '<div id="m-version" class="m-version">Versión vigente: buscando…</div>';
  } };

  P.cambios = { grupo: 'Introducción', titulo: 'Cambios', html: function () {
    return '<h1 class="acento-lima">Cambios</h1><p class="m-entradilla">Lo último que ha cambiado en el manual, con su fecha, tal como está guardado en GitHub (frankie-cmyk/cfs-publico). Lo de arriba es la versión vigente.</p><div id="m-cambios" class="m-cambios">Buscando los cambios…</div>';
  } };

  /* «Color» (la lista de todos los tokens, con los nombres viejos) se retiró el 25-11-2026: solo existe la Paleta. */

  P.colorcomp = { grupo: 'Fundamentos', titulo: 'Paleta', html: function () {
    return '<h1 class="acento-lima">Paleta</h1><p class="m-entradilla">Como un pintor sin dinero: cinco pigmentos y sus tonos aclarados, más crema y papel. 27 colores en total.</p>' + '<h2>Noche</h2><div style="display:flex;gap:var(--ttk-espacio-12);flex-wrap:wrap"><div style="width:var(--m-color-ancho)"><i style="display:block;height:var(--m-color-alto);border-radius:var(--ttk-radio-pequeno);border:var(--ttk-borde) solid var(--ttk-linea-clara);background:var(--ttk-paleta-noche-800)"></i><span style="display:block;font-size:var(--ttk-letra-minima);line-height:var(--ttk-letra-minima-alto);margin-top:var(--ttk-espacio-4)"><b>800</b><br>#001524</span></div><div style="width:var(--m-color-ancho)"><i style="display:block;height:var(--m-color-alto);border-radius:var(--ttk-radio-pequeno);border:var(--ttk-borde) solid var(--ttk-linea-clara);background:var(--ttk-paleta-noche-600)"></i><span style="display:block;font-size:var(--ttk-letra-minima);line-height:var(--ttk-letra-minima-alto);margin-top:var(--ttk-espacio-4)"><b>600</b><br>#334450</span></div><div style="width:var(--m-color-ancho)"><i style="display:block;height:var(--m-color-alto);border-radius:var(--ttk-radio-pequeno);border:var(--ttk-borde) solid var(--ttk-linea-clara);background:var(--ttk-paleta-noche-400)"></i><span style="display:block;font-size:var(--ttk-letra-minima);line-height:var(--ttk-letra-minima-alto);margin-top:var(--ttk-espacio-4)"><b>400</b><br>#66737C</span></div><div style="width:var(--m-color-ancho)"><i style="display:block;height:var(--m-color-alto);border-radius:var(--ttk-radio-pequeno);border:var(--ttk-borde) solid var(--ttk-linea-clara);background:var(--ttk-paleta-noche-200)"></i><span style="display:block;font-size:var(--ttk-letra-minima);line-height:var(--ttk-letra-minima-alto);margin-top:var(--ttk-espacio-4)"><b>200</b><br>#99A1A7</span></div><div style="width:var(--m-color-ancho)"><i style="display:block;height:var(--m-color-alto);border-radius:var(--ttk-radio-pequeno);border:var(--ttk-borde) solid var(--ttk-linea-clara);background:var(--ttk-paleta-noche-00)"></i><span style="display:block;font-size:var(--ttk-letra-minima);line-height:var(--ttk-letra-minima-alto);margin-top:var(--ttk-espacio-4)"><b>00</b><br>#CCD0D3</span></div></div><h2>Verde</h2><div style="display:flex;gap:var(--ttk-espacio-12);flex-wrap:wrap"><div style="width:var(--m-color-ancho)"><i style="display:block;height:var(--m-color-alto);border-radius:var(--ttk-radio-pequeno);border:var(--ttk-borde) solid var(--ttk-linea-clara);background:var(--ttk-paleta-verde-800)"></i><span style="display:block;font-size:var(--ttk-letra-minima);line-height:var(--ttk-letra-minima-alto);margin-top:var(--ttk-espacio-4)"><b>800</b><br>#357A38</span></div><div style="width:var(--m-color-ancho)"><i style="display:block;height:var(--m-color-alto);border-radius:var(--ttk-radio-pequeno);border:var(--ttk-borde) solid var(--ttk-linea-clara);background:var(--ttk-paleta-verde-600)"></i><span style="display:block;font-size:var(--ttk-letra-minima);line-height:var(--ttk-letra-minima-alto);margin-top:var(--ttk-espacio-4)"><b>600</b><br>#5D9560</span></div><div style="width:var(--m-color-ancho)"><i style="display:block;height:var(--m-color-alto);border-radius:var(--ttk-radio-pequeno);border:var(--ttk-borde) solid var(--ttk-linea-clara);background:var(--ttk-paleta-verde-400)"></i><span style="display:block;font-size:var(--ttk-letra-minima);line-height:var(--ttk-letra-minima-alto);margin-top:var(--ttk-espacio-4)"><b>400</b><br>#86AF88</span></div><div style="width:var(--m-color-ancho)"><i style="display:block;height:var(--m-color-alto);border-radius:var(--ttk-radio-pequeno);border:var(--ttk-borde) solid var(--ttk-linea-clara);background:var(--ttk-paleta-verde-200)"></i><span style="display:block;font-size:var(--ttk-letra-minima);line-height:var(--ttk-letra-minima-alto);margin-top:var(--ttk-espacio-4)"><b>200</b><br>#AECAAF</span></div><div style="width:var(--m-color-ancho)"><i style="display:block;height:var(--m-color-alto);border-radius:var(--ttk-radio-pequeno);border:var(--ttk-borde) solid var(--ttk-linea-clara);background:var(--ttk-paleta-verde-00)"></i><span style="display:block;font-size:var(--ttk-letra-minima);line-height:var(--ttk-letra-minima-alto);margin-top:var(--ttk-espacio-4)"><b>00</b><br>#D7E4D7</span></div></div><h2>Lima</h2><div style="display:flex;gap:var(--ttk-espacio-12);flex-wrap:wrap"><div style="width:var(--m-color-ancho)"><i style="display:block;height:var(--m-color-alto);border-radius:var(--ttk-radio-pequeno);border:var(--ttk-borde) solid var(--ttk-linea-clara);background:var(--ttk-paleta-lima-800)"></i><span style="display:block;font-size:var(--ttk-letra-minima);line-height:var(--ttk-letra-minima-alto);margin-top:var(--ttk-espacio-4)"><b>800</b><br>#DBE64C</span></div><div style="width:var(--m-color-ancho)"><i style="display:block;height:var(--m-color-alto);border-radius:var(--ttk-radio-pequeno);border:var(--ttk-borde) solid var(--ttk-linea-clara);background:var(--ttk-paleta-lima-600)"></i><span style="display:block;font-size:var(--ttk-letra-minima);line-height:var(--ttk-letra-minima-alto);margin-top:var(--ttk-espacio-4)"><b>600</b><br>#E2EB70</span></div><div style="width:var(--m-color-ancho)"><i style="display:block;height:var(--m-color-alto);border-radius:var(--ttk-radio-pequeno);border:var(--ttk-borde) solid var(--ttk-linea-clara);background:var(--ttk-paleta-lima-400)"></i><span style="display:block;font-size:var(--ttk-letra-minima);line-height:var(--ttk-letra-minima-alto);margin-top:var(--ttk-espacio-4)"><b>400</b><br>#E9F094</span></div><div style="width:var(--m-color-ancho)"><i style="display:block;height:var(--m-color-alto);border-radius:var(--ttk-radio-pequeno);border:var(--ttk-borde) solid var(--ttk-linea-clara);background:var(--ttk-paleta-lima-200)"></i><span style="display:block;font-size:var(--ttk-letra-minima);line-height:var(--ttk-letra-minima-alto);margin-top:var(--ttk-espacio-4)"><b>200</b><br>#F1F5B7</span></div><div style="width:var(--m-color-ancho)"><i style="display:block;height:var(--m-color-alto);border-radius:var(--ttk-radio-pequeno);border:var(--ttk-borde) solid var(--ttk-linea-clara);background:var(--ttk-paleta-lima-00)"></i><span style="display:block;font-size:var(--ttk-letra-minima);line-height:var(--ttk-letra-minima-alto);margin-top:var(--ttk-espacio-4)"><b>00</b><br>#F8FADB</span></div></div><h2>Rojo</h2><div style="display:flex;gap:var(--ttk-espacio-12);flex-wrap:wrap"><div style="width:var(--m-color-ancho)"><i style="display:block;height:var(--m-color-alto);border-radius:var(--ttk-radio-pequeno);border:var(--ttk-borde) solid var(--ttk-linea-clara);background:var(--ttk-paleta-rojo-800)"></i><span style="display:block;font-size:var(--ttk-letra-minima);line-height:var(--ttk-letra-minima-alto);margin-top:var(--ttk-espacio-4)"><b>800</b><br>#E00307</span></div><div style="width:var(--m-color-ancho)"><i style="display:block;height:var(--m-color-alto);border-radius:var(--ttk-radio-pequeno);border:var(--ttk-borde) solid var(--ttk-linea-clara);background:var(--ttk-paleta-rojo-600)"></i><span style="display:block;font-size:var(--ttk-letra-minima);line-height:var(--ttk-letra-minima-alto);margin-top:var(--ttk-espacio-4)"><b>600</b><br>#E63539</span></div><div style="width:var(--m-color-ancho)"><i style="display:block;height:var(--m-color-alto);border-radius:var(--ttk-radio-pequeno);border:var(--ttk-borde) solid var(--ttk-linea-clara);background:var(--ttk-paleta-rojo-400)"></i><span style="display:block;font-size:var(--ttk-letra-minima);line-height:var(--ttk-letra-minima-alto);margin-top:var(--ttk-espacio-4)"><b>400</b><br>#EC686A</span></div><div style="width:var(--m-color-ancho)"><i style="display:block;height:var(--m-color-alto);border-radius:var(--ttk-radio-pequeno);border:var(--ttk-borde) solid var(--ttk-linea-clara);background:var(--ttk-paleta-rojo-200)"></i><span style="display:block;font-size:var(--ttk-letra-minima);line-height:var(--ttk-letra-minima-alto);margin-top:var(--ttk-espacio-4)"><b>200</b><br>#F39A9C</span></div><div style="width:var(--m-color-ancho)"><i style="display:block;height:var(--m-color-alto);border-radius:var(--ttk-radio-pequeno);border:var(--ttk-borde) solid var(--ttk-linea-clara);background:var(--ttk-paleta-rojo-00)"></i><span style="display:block;font-size:var(--ttk-letra-minima);line-height:var(--ttk-letra-minima-alto);margin-top:var(--ttk-espacio-4)"><b>00</b><br>#F9CDCD</span></div></div><h2>Naranja</h2><div style="display:flex;gap:var(--ttk-espacio-12);flex-wrap:wrap"><div style="width:var(--m-color-ancho)"><i style="display:block;height:var(--m-color-alto);border-radius:var(--ttk-radio-pequeno);border:var(--ttk-borde) solid var(--ttk-linea-clara);background:var(--ttk-paleta-naranja-800)"></i><span style="display:block;font-size:var(--ttk-letra-minima);line-height:var(--ttk-letra-minima-alto);margin-top:var(--ttk-espacio-4)"><b>800</b><br>#C75519</span></div><div style="width:var(--m-color-ancho)"><i style="display:block;height:var(--m-color-alto);border-radius:var(--ttk-radio-pequeno);border:var(--ttk-borde) solid var(--ttk-linea-clara);background:var(--ttk-paleta-naranja-600)"></i><span style="display:block;font-size:var(--ttk-letra-minima);line-height:var(--ttk-letra-minima-alto);margin-top:var(--ttk-espacio-4)"><b>600</b><br>#D27747</span></div><div style="width:var(--m-color-ancho)"><i style="display:block;height:var(--m-color-alto);border-radius:var(--ttk-radio-pequeno);border:var(--ttk-borde) solid var(--ttk-linea-clara);background:var(--ttk-paleta-naranja-400)"></i><span style="display:block;font-size:var(--ttk-letra-minima);line-height:var(--ttk-letra-minima-alto);margin-top:var(--ttk-espacio-4)"><b>400</b><br>#DD9975</span></div><div style="width:var(--m-color-ancho)"><i style="display:block;height:var(--m-color-alto);border-radius:var(--ttk-radio-pequeno);border:var(--ttk-borde) solid var(--ttk-linea-clara);background:var(--ttk-paleta-naranja-200)"></i><span style="display:block;font-size:var(--ttk-letra-minima);line-height:var(--ttk-letra-minima-alto);margin-top:var(--ttk-espacio-4)"><b>200</b><br>#E9BBA3</span></div><div style="width:var(--m-color-ancho)"><i style="display:block;height:var(--m-color-alto);border-radius:var(--ttk-radio-pequeno);border:var(--ttk-borde) solid var(--ttk-linea-clara);background:var(--ttk-paleta-naranja-00)"></i><span style="display:block;font-size:var(--ttk-letra-minima);line-height:var(--ttk-letra-minima-alto);margin-top:var(--ttk-espacio-4)"><b>00</b><br>#F4DDD1</span></div></div><h2>Crema y papel</h2><div style="display:flex;gap:var(--ttk-espacio-12);flex-wrap:wrap"><div style="width:var(--m-color-ancho)"><i style="display:block;height:var(--m-color-alto);border-radius:var(--ttk-radio-pequeno);border:var(--ttk-borde) solid var(--ttk-linea-clara);background:var(--ttk-paleta-crema-600)"></i><span style="display:block;font-size:var(--ttk-letra-minima);line-height:var(--ttk-letra-minima-alto);margin-top:var(--ttk-espacio-4)"><b>Crema</b><br>#F9EFE3</span></div><div style="width:var(--m-color-ancho)"><i style="display:block;height:var(--m-color-alto);border-radius:var(--ttk-radio-pequeno);border:var(--ttk-borde) solid var(--ttk-linea-clara);background:var(--ttk-paleta-crema-00)"></i><span style="display:block;font-size:var(--ttk-letra-minima);line-height:var(--ttk-letra-minima-alto);margin-top:var(--ttk-espacio-4)"><b>Papel (en lugar del blanco)</b><br>#FDFBF8</span></div></div><h2>Lo que se junta</h2><p class="m-entradilla">Azul y verde petróleo pasan a noche; los cinco cremas, a crema y papel; el blanco, a papel. Los nombres viejos siguen funcionando.</p>' + papeles();
  } };
  /* Para qué se usa cada color: sale de los nombres de función que ya tiene cfs-tokens.css, con su valor leído en el momento. */
  function papeles() {
    var cs = getComputedStyle(document.documentElement);
    var F = [
      ['Texto', [['--ttk-texto-oscuro', 'Texto principal y titulares'], ['--ttk-texto-gris', 'Texto secundario: entradillas, ayudas, etiquetas, fechas'], ['--ttk-paleta-noche-200', 'Texto débil: fechas de las tarjetas, etiquetas del cuadro de datos'], ['--ttk-texto-blanco', 'Texto sobre fondo noche']]],
      ['Fondos', [['--ttk-fondo-blanco', 'Fondo de la página, de las cajas y de los campos (papel)'], ['--ttk-fondo-crema-menu', 'Bandas, la segunda banda de la cabecera, etiquetas de estado y pastillas de número'], ['--ttk-fondo-noche', 'Cabecera, pie, portada y velo de la ventana']]],
      ['Líneas', [['--ttk-linea-clara', 'Bordes de tablas, tarjetas y lienzos'], ['--ttk-campo-borde', 'Borde de campos, casillas, chips y opciones'], ['--ttk-campo-borde-activo', 'Borde con el foco o al pasar']]],
      ['Acciones y elección', [['--ttk-boton-principal-claro', 'Botón principal sobre claro y casilla marcada'], ['--ttk-boton-principal-oscuro', 'Botón principal sobre oscuro, raya de los títulos y números del índice'], ['--ttk-paleta-noche-800', 'Opción elegida (chip u opción en noche)']]],
      ['Avisos', [['--ttk-paleta-rojo-600', 'Aviso rojo, enlaces de «Ver la sección →» y «Ver la ficha →»'], ['--ttk-paleta-rojo-800', 'Error de un campo, marca de obligatorio y filete del cuadro de datos'], ['--ttk-estado-cerrar-sesion', 'Cerrar sesión']]]
    ];
    var h = '<h2>Para qué se usa cada color</h2><p>Cada color tiene una función. Antes de usar un tono de la paleta, se busca aquí su función; si no la tiene, no se usa.</p>';
    F.forEach(function (g) {
      h += '<h3>' + esc(g[0]) + '</h3><div class="tabla-marco" style="width:100%"><table class="tabla"><tbody>' + g[1].map(function (r) { var v = cs.getPropertyValue(r[0]).trim(); return '<tr><td><span style="display:inline-block;width:var(--ttk-espacio-24);height:var(--ttk-espacio-24);border-radius:var(--ttk-radio-pequeno);border:var(--ttk-borde) solid var(--ttk-linea-clara);vertical-align:middle;margin-right:var(--ttk-espacio-8);background:var(' + r[0] + ')"></span><code style="font-family:\'Courier New\',monospace">' + esc(r[0]) + '</code></td><td>' + esc(r[1]) + ' <span style="color:var(--ttk-texto-gris)">· ' + esc(v.toUpperCase()) + '</span></td></tr>'; }).join('') + '</tbody></table></div>';
    });
    return h;
  }

  P.graficas = { grupo: 'Fundamentos', titulo: 'Colores de las gráficas', html: function () {
    var rc = getComputedStyle(document.documentElement), G = [1, 2, 3, 4, 5, 6, 7, 8].map(function (i) { return [i, rc.getPropertyValue('--ttk-grafica-' + i).trim()]; });
    var col = function (i) { return 'var(--ttk-grafica-' + (i % 8 + 1) + ')'; };
    function ley(n) { return '<div style="display:flex;flex-wrap:wrap;gap:var(--ttk-espacio-12);margin:var(--ttk-espacio-8) 0 0;font-size:var(--ttk-letra-minima);line-height:var(--ttk-letra-minima-alto)">' + n.map(function (t, i) { return '<span style="display:inline-flex;align-items:center;gap:var(--ttk-espacio-8)"><i style="width:var(--ttk-espacio-12);height:var(--ttk-espacio-12);border-radius:var(--ttk-radio-pildora);background:' + col(i) + '"></i>' + esc(t) + '</span>'; }).join('') + '</div>'; }
    var orden = '<div style="display:flex;gap:var(--ttk-espacio-8);flex-wrap:wrap;margin:0 0 var(--ttk-espacio-32)">' + G.map(function (g, i) { return '<div style="width:var(--m-color-ancho);font-size:var(--ttk-letra-minima);line-height:var(--ttk-letra-minima-alto)"><i style="display:block;height:var(--ttk-espacio-48);border-radius:var(--ttk-radio-pequeno);background:var(--ttk-grafica-' + g[0] + ')"></i><b>' + (i + 1) + '</b> ' + esc(g[1]) + '<br><code style="font-family:\'Courier New\',monospace;color:var(--ttk-paleta-noche-400)">--ttk-grafica-' + (i + 1) + '</code></div>'; }).join('') + '</div>';
    var marco = '<iframe id="m-graf-muestra" src="/?cfs_graf_muestra=1" title="Gráficas de Madre" loading="lazy" style="width:100%;height:var(--m-grafica-alto);border:0;display:block"></iframe>';
    if (!window.__mGrafMuestra) { window.__mGrafMuestra = true; window.addEventListener('message', function (e) { if (e.data && e.data.cfsMuestra) { var f = document.getElementById('m-graf-muestra'); if (f) { f.style.height = (e.data.cfsMuestra + 8) + 'px'; } } }); }
    return '<h1 class="acento-lima">Colores de las gráficas</h1><p class="m-entradilla">Una sola gama de ocho tonos de la paleta, del más oscuro (1) al más claro (8), sin rojo ni naranja. Una sola regla: lo principal va en oscuro. Si las series son fechas (años, trimestres, meses o días), la más reciente va en el 1 y la más antigua en el más claro; cuando llega una fecha nueva, toma el 1 y las demás se aclaran solas. Si no son fechas, la más grande va en el 1, la siguiente en el 2, y así. Si hay más de ocho series, se juntan en «Otros».</p>' + orden +
      '<h2>Cuándo se conserva el color</h2><ul><li><b>Una gráfica sola:</b> manda la regla de arriba (lo más reciente o lo más grande, en el 1).</li><li><b>Varias gráficas juntas con las mismas series</b> (por ejemplo, los mismos clientes en dos años): cada serie conserva el color que le dio la primera gráfica en todas las demás, para que se puedan comparar a simple vista.</li><li><b>Al cambiar de filtro o de periodo</b> dentro de la misma gráfica, la serie conserva su color si sigue estando; solo las nuevas toman el tono libre siguiente.</li></ul>' +
      '<h2>Así se ven en Madre</h2><p>Estas son las gráficas de Madre de verdad, dibujadas con su mismo motor (con datos de muestra): curvas suaves con su degradado, botones para elegir cada serie, anillo y barra de reparto.</p>' + marco;
  } };

  P.tipografia = { grupo: 'Fundamentos', titulo: 'Tipografía', html: function () {
    var AB = 'ABCDEFGHIJKLMNÑOPQRSTUVWXYZ abcdefghijklmnñopqrstuvwxyz 0123456789 áéíóú ¿?¡!';
    var fuentes = [
      { n: 'Syne', uso: 'Titulares (H1 a H6), portada y cifra', css: 'var(--ttk-font-titulos)', peso: 700, d: 'https://fonts.google.com/specimen/Syne' },
      { n: 'Poppins', uso: 'Textos, botones, etiquetas y menús', css: 'var(--ttk-font-textos)', peso: 400, d: 'https://fonts.google.com/specimen/Poppins' },
      { n: 'Georgia', uso: 'Coletilla de los titulares, en cursiva', css: 'var(--ttk-font-acento)', peso: 400, cursiva: true, d: '' },
      { n: 'Courier New', uso: 'Código y valores técnicos', css: "'Courier New',monospace", peso: 400, d: '' }
    ];
    var h = '<h1 class="acento-lima">Tipografía</h1><p class="m-entradilla">Cuatro letras y una sola escala: portada, seis titulares, cifra, entradilla, párrafo, pequeña, mínima y nota. La negrita es una variante de párrafo y de pequeña. El texto de los botones va en la pieza Botón.</p><h2>Las letras</h2><div class="m-letras">';
    fuentes.forEach(function (f) {
      var fs = 'font-family:' + f.css + ';font-weight:' + f.peso + (f.cursiva ? ';font-style:italic' : '');
      h += '<div class="m-letra"><div class="m-letra-aa" style="' + fs + '">Aa</div><div class="m-letra-tx"><b>' + esc(f.n) + '</b><span>' + esc(f.uso) + '</span><p style="' + fs + '">' + AB + '</p>' + (f.d ? '<a href="' + f.d + '" target="_blank" rel="noopener">Descargar</a>' : '<em>Viene con el sistema</em>') + '</div></div>';
    });
    h += '</div>';
    var escala = [
      { n: 'Portada', c: 'ttk-portada', uso: 'Título de la cabecera de Inicio y de cada sección (en móvil, 34)' },
      { n: 'H1', c: 'ttk-titular-h1', uso: 'Título de página' },
      { n: 'H2', c: 'ttk-titular-h2', uso: 'Apartados' },
      { n: 'Coletilla', c: 'ttk-acento', css: 'font-size:var(--ttk-letra-h2);line-height:var(--ttk-letra-h2-alto)', uso: 'Tras los dos puntos de un titular, del tamaño del titular' },
      { n: 'H3', c: 'ttk-titular-h3', uso: 'Subapartados y bloques' },
      { n: 'H4', c: 'ttk-titular-h4', uso: 'Títulos dentro de un bloque' },
      { n: 'H5', c: 'ttk-titular-h5', uso: 'Títulos menores' },
      { n: 'H6', c: 'ttk-titular-h6', uso: 'El titular más pequeño' },
      { n: 'Cifra', c: 'ttk-cifra', uso: 'Cifras protagonistas (en móvil, 40)', muestra: '18.204' },
      { n: 'Entradilla', c: 'ttk-entradilla', uso: 'Frase de entrada y saludo de la portada' },
      { n: 'Entradilla en negrita', c: 'ttk-entradilla-negrita', uso: 'Lo destacado de la entradilla' },
      { n: 'Párrafo', c: 'ttk-cuerpo-parrafo', uso: 'Todo el texto seguido' },
      { n: 'Párrafo en negrita', c: 'ttk-cuerpo-parrafo-negrita', uso: 'Títulos de tarjeta y palabras destacadas' },
      { n: 'Pequeña', c: 'ttk-cuerpo-pequeno', uso: 'Textos secundarios, tablas y etiquetas' },
      { n: 'Pequeña en negrita', c: 'ttk-cuerpo-pequeno-negrita', uso: 'Etiquetas y cabeceras de tabla' },
      { n: 'Mínima', c: 'ttk-minima', uso: 'Etiquetas pequeñas, fechas y leyendas' },
      { n: 'Mínima en negrita', c: 'ttk-minima-negrita', uso: 'Etiquetas pequeñas destacadas' },
      { n: 'Nota', c: 'ttk-cuerpo-nota', uso: 'Pies y notas' }
    ];
    function mide(c, css) {
      var d = document.createElement('div'); if (c) { d.className = c; } if (css) { d.setAttribute('style', css); } d.style.position = 'absolute'; d.style.visibility = 'hidden'; d.textContent = 'x'; document.body.appendChild(d);
      var cs = getComputedStyle(d); var r = { letra: cs.fontFamily.split(',')[0].replace(/"/g, ''), tam: Math.round(parseFloat(cs.fontSize)) + ' / ' + Math.round(parseFloat(cs.lineHeight)), peso: cs.fontWeight === '700' ? 'negrita' : (cs.fontStyle === 'italic' ? 'cursiva' : 'normal') }; d.remove(); return r;
    }
    h += '<h2>La escala</h2><div class="m-escala"><div class="m-escala-cab"><span>Estilo</span><span>Muestra</span><span>Medidas</span></div>';
    escala.forEach(function (e) {
      var m = mide(e.c, e.css);
      h += '<div class="m-escala-fila"><div class="m-escala-n"><b>' + esc(e.n) + '</b><span>' + esc(e.uso) + '</span></div><div class="m-escala-m"><div class="' + e.c + '" style="margin:0;' + (e.css || '') + '">' + (e.muestra || 'Madre ordena lo que sabe') + '</div></div><div class="m-escala-v"><i>' + esc(m.letra) + '</i><i>' + esc(m.tam) + '</i><i>' + esc(m.peso) + '</i><code>.' + esc(e.c) + '</code></div></div>';
    });
    h += '</div>';
    h += '<h2>Así se ven juntos</h2><div class="m-lienzo m-ejemplo-letra"><div>' +
      '<div class="ttk-titular-h1" style="margin:0 0 var(--ttk-espacio-4)">Certificaciones: <span class="ttk-acento">lo que nos piden y lo que cumplimos</span></div>' +
      '<p class="ttk-cuerpo-parrafo" style="margin:0 0 var(--ttk-espacio-24)">Cada norma que se exige a Confirmsign tiene aquí su ficha, con lo que cumplimos hoy y lo que falta.</p>' +
      '<div class="ttk-titular-h2" style="margin:0 0 var(--ttk-espacio-8)">ISO 27001</div>' +
      '<p class="ttk-cuerpo-parrafo" style="margin:0 0 var(--ttk-espacio-16)">La norma de seguridad de la información. La auditoría externa la renovó en <span class="ttk-cuerpo-parrafo-negrita">marzo de 2026</span>.</p>' +
      '<div class="ttk-titular-h3" style="margin:0 0 var(--ttk-espacio-8)">Qué toca hacer</div>' +
      '<div class="ttk-titular-h4" style="margin:0 0 var(--ttk-espacio-4)">Revisión de accesos</div>' +
      '<p class="ttk-cuerpo-pequeno" style="margin:0 0 var(--ttk-espacio-16)"><span class="ttk-cuerpo-pequeno-negrita">Responsable:</span> Dirección técnica · cada seis meses.</p>' +
      '<p class="ttk-cuerpo-nota" style="margin:0">Fuente: informe de auditoría de 2026. Ejemplo con datos inventados.</p></div></div>';
    h += '<p class="m-nota">No hay más estilos de letra: estos son los mismos en GitHub, en las webs y en el Sketch.</p>';
    return h;
  } };

  function medidas(prefijo, titulo, texto, dibujo) {
    return { grupo: 'Fundamentos', titulo: titulo, html: function () {
      var vs = variables().filter(function (x) { return x.n.indexOf(prefijo) === 0 && !/var\(/.test(x.v); });
      return '<h1 class="acento-lima">' + titulo + '</h1><p class="m-entradilla">' + texto + '</p>' + vs.map(function (x) { return dibujo(x); }).join('');
    } };
  }
  P.reticula = { grupo: 'Fundamentos', titulo: 'Retícula', html: function () {
    var cs = getComputedStyle(document.documentElement);
    function v(n) { return cs.getPropertyValue('--ttk-ret-' + n).trim(); }
    function px(n) { return parseFloat(v(n)); }
    function rejilla(t, ancho) {
      var n = px(t + '-columnas'), col = px(t + '-columna'), hueco = px(t + '-hueco'), margen = px(t + '-margen'), cont = px(t + '-contenedor');
      var esc1 = 100 / ancho, h = '<div class="m-ret" style="width:' + (ancho * esc1) + '%;padding:0 ' + (margen * esc1) + '%">';
      for (var i = 0; i < n; i++) { h += '<i style="width:' + (col / cont * 100) + '%;margin-right:' + (i < n - 1 ? (hueco / cont * 100) : 0) + '%"></i>'; }
      return h + '</div><p class="m-ret-nota">' + n + ' columnas de ' + v(t + '-columna') + ', huecos de ' + v(t + '-hueco') + ', márgenes de ' + v(t + '-margen') + ' · contenido ' + v(t + '-contenedor') + ' en ' + ancho + ' px</p>';
    }
    function reparto(nombre, partes, uso) {
      var h = '<div class="m-ret m-ret-rep">';
      partes.forEach(function (p) { h += '<b style="flex:' + p + ' ' + p + ' 0">' + p + '</b>'; });
      return '<h3>' + esc(nombre) + '</h3>' + h + '</div><p class="m-ret-nota">' + esc(uso) + '</p>';
    }
    return '<h1 class="acento-lima">Retícula</h1><p class="m-entradilla">El esqueleto de cada página: columnas iguales con huecos y márgenes fijos. Toda pieza ocupa un número entero de columnas y sus bordes caen siempre sobre el borde de una columna. Solo los fondos de color y las fotos a todo lo ancho llegan hasta el borde de la pantalla.</p>' +
      '<h2>Escritorio · desde ' + esc(v('escritorio-desde')) + '</h2>' + rejilla('escritorio', 1440) +
      '<h2>Tableta · desde ' + esc(v('tableta-desde')) + '</h2>' + rejilla('tableta', 768) +
      '<h2>Móvil · hasta ' + (px('tableta-desde') - 1) + 'px</h2>' + rejilla('movil', 390) +
      '<h2>Cómo se reparten las 12 columnas</h2>' +
      reparto('Información · 3 y 9', [3, 9], 'Páginas con menú a la izquierda: menú de 3 columnas y contenido de 9.') +
      reparto('Ficha · 9 y 3', [9, 3], 'La página de cada plantilla: contenido de 9 columnas y lateral de 3, donde va el precio.') +
      reparto('Tres tarjetas · 4, 4 y 4', [4, 4, 4], 'Portada: tarjetas de canales y de servicios.') +
      reparto('Cuatro tarjetas · 3, 3, 3 y 3', [3, 3, 3, 3], 'Portada: filas de plantillas más usadas y básicas.') +
      reparto('Buscador · 3 y tres de 3', [3, 3, 3, 3], 'Buscador y páginas de canal: filtros de 3 columnas y tres tarjetas de 3.') +
      '<h2>La hoja que se usa</h2><p class="m-entradilla">«contenedor» centra el contenido; «reticula» reparte las 12 columnas; cada pieza dice las que ocupa con «col-3», «col-4», «col-6», «col-9» o «col-12». En tableta y móvil se reparten solas en 8 y 4.</p>' +
      ejemplo('<div class="contenedor"><div class="reticula"><div class="col-3 m-ret-caja">col-3</div><div class="col-9 m-ret-caja">col-9</div><div class="col-4 m-ret-caja">col-4</div><div class="col-4 m-ret-caja">col-4</div><div class="col-4 m-ret-caja">col-4</div><div class="col-6 m-ret-caja">col-6</div><div class="col-6 m-ret-caja">col-6</div><div class="col-12 m-ret-caja">col-12</div></div></div>', 'contenedor · reticula · col-3 … col-12') +
      '<h2>Reglas</h2><ul><li><b>Texto a ' + esc(v('texto-ancho')) + ' como mucho.</b> Entradillas, párrafos y listas no pasan de ese ancho para que se lean bien; los titulares ocupan toda su columna. En móvil el texto va a todo el ancho.</li>' +
      '<li><b>Filas llenas.</b> En una rejilla de tarjetas todas las filas van completas. Si sobra una, la de más contenido va sola en una fila entera, como destacada. Nunca una tarjeta sola con un hueco al lado. No vale para carruseles, que van siempre en una línea.</li>' +
      '<li><b>Por qué 12.</b> Se parte en 2, 3, 4 y 6 partes iguales: mitades, tercios y cuartos sin decimales. Comprobación: 12 columnas de 84 y 11 huecos de 32 suman 1360; con 40 de margen a cada lado, 1440.</li></ul>' +
      '<p class="m-nota">De dónde sale: lámina 1.1 «Retícula» del Sketch de Tatanka. Los huecos y márgenes de tableta y móvil son los de Material Design.</p>';
  } };

  P.espacios = medidas('--ttk-espacio-', 'Espacios', 'La escala de espacios. Márgenes y separaciones usan solo estos valores.', function (x) { return '<div class="m-medida"><i style="width:' + x.v + '"></i>' + esc(bonito(x.n)) + ' · ' + esc(x.v) + '</div>'; });
  (function () { var base = P.espacios.html; P.espacios.html = function () { return base() + '<h2>Cuál se usa en cada sitio</h2><div class="tabla-marco" style="width:100%"><table class="tabla"><thead><tr><th>Entre</th><th>Espacio</th></tr></thead><tbody>' +
    [['Icono y su texto, dentro de un botón o una etiqueta', '4 u 8'], ['Etiqueta y su campo; campo y su ayuda o su error', '8'], ['Un campo y el siguiente; dos botones; las opciones', '16 (8 entre chips)'], ['El relleno de una tarjeta o de una caja', '16 o 24'], ['Un bloque y el siguiente dentro de un apartado', '32'], ['Un apartado y el siguiente', '48'], ['Arriba y abajo de la portada', '80 (64 y 48 en el móvil)']].map(function (r) { return '<tr><td>' + esc(r[0]) + '</td><td><b>' + esc(r[1]) + '</b></td></tr>'; }).join('') + '</tbody></table></div>' +
    '<h3>Así se ve</h3>' + ejemplo('<div style="width:100%;max-width:var(--ttk-ventana-ancho)"><div class="campo-grupo"><label class="campo-etiqueta" for="m-esp-1">Nombre</label><input id="m-esp-1" class="campo" value="Abanca"><p class="campo-ayuda">Como aparece en el contrato.</p></div><div class="campo-grupo"><label class="campo-etiqueta" for="m-esp-2">Sector</label><select id="m-esp-2" class="selector"><option>Banca</option></select></div><div style="display:flex;flex-wrap:wrap;gap:var(--ttk-espacio-16);margin-top:var(--ttk-espacio-32)"><button class="boton boton-principal">Guardar</button><button class="boton boton-secundario">Cancelar</button></div></div>', 'etiqueta → campo 8 · campo → ayuda 8 · entre campos 16 · campos → botones 32 · entre botones 16'); }; })();
  var usos = { 'radio-pequeno': 'botones, campos, selectores, casillas, tarjetas y ventanas', 'radio-grande': 'cajas, bandas, banners y tablas', 'radio-pildora': 'etiquetas, chips y avatar', 'sombra-tarjeta': 'lo apoyado en la página: tarjetas, cajas, paneles y ventanas', 'sombra-flotante': 'lo que queda por encima mientras flota: desplegables y la tarjeta al pasar el ratón' };
  var nombres = { 'radio-pequeno': 'Pequeño', 'radio-grande': 'Grande', 'radio-pildora': 'Píldora', 'sombra-tarjeta': 'Tarjeta', 'sombra-flotante': 'Flotante' };
  function nombre(n) { var k = n.replace('--ttk-', ''); return nombres[k] || bonito(n); }
  function uso(n) { var k = n.replace('--ttk-', ''); return usos[k] ? '<small style="display:block;color:var(--ttk-paleta-noche-400);font-size:var(--ttk-letra-minima);line-height:var(--ttk-letra-minima-alto)">' + esc(usos[k]) + '</small>' : ''; }
  P.radios = medidas('--ttk-radio-', 'Radios', 'Solo tres, y nada más: pequeño (4), grande (8) y píldora. Cada pieza usa uno de los tres directamente.', function (x) { return '<div class="m-medida"><div class="m-caja" style="border-radius:' + x.v + '">' + esc(x.v) + '</div><div>' + esc(nombre(x.n)) + uso(x.n) + '</div></div>'; });
  P.sombras = medidas('--ttk-sombra-', 'Sombras', 'Solo dos, y nada más: tarjeta para lo apoyado en la página y flotante para lo que queda por encima.', function (x) { return '<div class="m-medida"><div class="m-caja" style="box-shadow:' + x.v + ';border:0">' + esc(nombre(x.n)) + '</div><div>' + esc(x.v) + uso(x.n) + '</div></div>'; });

  P.boton = { grupo: 'Controles', titulo: 'Botón', html: function () {
    var claro = '<button class="boton boton-principal">Principal</button><button class="boton boton-secundario">Secundario</button><button class="boton boton-enviar">Enviar</button>';
    var tam = '<button class="boton boton-principal boton-pequeno">Pequeño</button><button class="boton boton-principal">Normal</button><button class="boton boton-principal boton-grande">Grande</button>';
    var est = '<button class="boton boton-principal" disabled>Desactivado</button><button class="boton boton-principal" aria-busy="true">En espera</button>';
    return '<h1 class="acento-lima">Botón</h1><p class="m-entradilla">Cuatro tipos (principal, secundario, enviar y flecha), tres tamaños y siempre en mayúsculas. El color lo decide el fondo: sobre claro, verde; sobre oscuro, lima. Enviar es rojo y solo para enviar.</p>' +
      '<h2>Tipos, sobre claro</h2>' + ejemplo(claro, 'boton boton-principal · boton-secundario · boton-enviar') +
      '<h2>Tipos, sobre oscuro</h2>' + ejemplo(claro, 'el contenedor lleva «sobre-oscuro»', true) +
      '<h2>Tamaños</h2>' + ejemplo(tam, 'boton-pequeno (24) · normal (40) · boton-grande (52)') +
      '<h2>Estados</h2>' + ejemplo(est, 'disabled · aria-busy="true"; al pasar y con el foco, pruébalo con el ratón y el teclado');
  } };

  P.campo = { grupo: 'Controles', titulo: 'Campo y selector', html: function () {
    var c = '<input class="campo" placeholder="Escribe aquí"><input class="campo campo-grande" placeholder="Buscador (grande)"><select class="selector"><option>Selector</option><option>Otra opción</option></select><input class="campo" placeholder="Desactivado" disabled>';
    var g = '<div style="width:100%"><div class="campo-grupo"><label class="campo-etiqueta" for="m-c-nombre">Nombre de la empresa<span class="campo-obligatorio" aria-hidden="true">*</span></label><input id="m-c-nombre" class="campo" required aria-required="true" aria-describedby="m-c-nombre-ayuda"><p class="campo-ayuda" id="m-c-nombre-ayuda">Como aparece en el contrato.</p></div><div class="campo-grupo"><label class="campo-etiqueta" for="m-c-correo">Correo<span class="campo-obligatorio" aria-hidden="true">*</span></label><input id="m-c-correo" class="campo" type="email" value="ana@empresa" required aria-required="true" aria-invalid="true" aria-describedby="m-c-correo-error"><p class="campo-error" id="m-c-correo-error">Falta el final del correo: por ejemplo, ana@empresa.com</p></div><div class="campo-grupo"><label class="campo-etiqueta" for="m-c-sector">Sector</label><select id="m-c-sector" class="selector"><option>Banca</option><option>Seguros</option></select></div></div>';
    return '<h1 class="acento-lima">Campo y selector</h1><p class="m-entradilla">Una sola caja para todos los campos: fondo blanco, borde de 1 y radio pequeño. Con el foco, el borde pasa a noche.</p>' + ejemplo(c, 'campo · campo campo-grande · selector') +
      '<h2>Completo: etiqueta, ayuda, obligatorio y error</h2><p>Cada campo lleva su etiqueta encima (pequeña en negrita), la ayuda debajo si hace falta y, si hay un error, el mensaje en rojo debajo del campo, con el borde también en rojo. Lo obligatorio lleva un asterisco rojo. El error dice qué falta y cómo arreglarlo; no basta con el color.</p>' + ejemplo(g, 'campo-grupo › campo-etiqueta (campo-obligatorio) · campo / selector · campo-ayuda · campo-error · aria-invalid="true" · aria-describedby');
  } };

  P.casilla = { grupo: 'Controles', titulo: 'Casilla', html: function () {
    var c = '<label><input type="checkbox" class="casilla"> Sin marcar</label><label><input type="checkbox" class="casilla" checked> Marcada</label><label><input type="checkbox" class="casilla" disabled> Desactivada</label>';
    return '<h1 class="acento-lima">Casilla</h1><p class="m-entradilla">Marcada en verde. Mismos estados que el campo.</p>' + ejemplo(c, 'casilla');
  } };

  P.chip = { grupo: 'Controles', titulo: 'Chip', html: function () {
    var c = '<span class="chip" tabindex="0"><b>Sector</b> <span class="chip-valor">Banca</span></span><span class="chip" tabindex="0">Laboral</span><span class="chip" aria-disabled="true">Desactivado</span>';
    return '<h1 class="acento-lima">Chip</h1><p class="m-entradilla">Para filtros: 32 de alto y radio píldora.</p>' + ejemplo(c, 'chip · chip b · chip-valor');
  } };

  P.menu = { grupo: 'Componentes', titulo: 'Menú', html: function () {
    var c = '<div class="menu" role="menu"><button class="menu-opcion elegida" role="menuitem">Master</button><button class="menu-opcion" role="menuitem">Administración</button><button class="menu-opcion" role="menuitem">Equipo</button><a class="menu-opcion" role="menuitem" href="#menu">Cerrar sesión</a></div>';
    return '<h1 class="acento-lima">Menú</h1><p class="m-entradilla">Un solo menú para todo lo que se abre con opciones (el de usuario, «Ver como»…): caja papel con radio pequeño y sombra flotante, filas de 40 con 16 a los lados y letra 14/20. La opción elegida va en noche; el rojo queda para los estados.</p>' + ejemplo(c, 'menu · menu-opcion · elegida');
  } };

  P.icono = { grupo: 'Controles', titulo: 'Botón de icono', html: function () {
    var c = '<button class="boton-icono" aria-label="Buscar"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="7" cy="7" r="4.5"/><path d="M10.5 10.5l3 3"/></svg></button><button class="boton-icono" aria-label="Cerrar"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M4.5 4.5l7 7M11.5 4.5l-7 7"/></svg></button><button class="boton-icono" aria-label="Anterior"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M10 3.5L5.5 8l4.5 4.5"/></svg></button>';
    return '<h1 class="acento-lima">Botón de icono</h1><p class="m-entradilla">Para lo que solo lleva icono (lupa, equis de cerrar, flechas): cuadrado de 32, sin relleno, radio pequeño e icono de 16. Noche sobre claro y papel sobre oscuro.</p>' + ejemplo(c, 'boton-icono') + ejemplo(c, 'el contenedor lleva «sobre-oscuro»', true);
  } };

  P.pestana = { grupo: 'Componentes', titulo: 'Pestaña lateral', html: function () {
    var c = '<div style="display:flex;gap:var(--ttk-espacio-16);align-items:flex-start"><button class="pestana-lateral"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="8" cy="8" r="6"/><path d="M6.5 6.2a1.6 1.6 0 1 1 2.3 1.5c-.5.3-.8.6-.8 1.2M8 11h0"/></svg><span>Help</span></button><button class="pestana-lateral pestana-lima"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="8" cy="8" r="6"/><path d="M6.5 6.2a1.6 1.6 0 1 1 2.3 1.5c-.5.3-.8.6-.8 1.2M8 11h0"/></svg><span>Panic</span></button><button class="pestana-lateral pestana-noche"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="8" cy="8" r="6"/><path d="M6.5 6.2a1.6 1.6 0 1 1 2.3 1.5c-.5.3-.8.6-.8 1.2M8 11h0"/></svg><span>Chat</span></button></div>';
    return '<h1 class="acento-lima">Pestaña lateral</h1><p class="m-entradilla">Las pestañas pegadas al borde derecho (Eat, Panic, Help, Show, Chat): icono de 16 arriba y el nombre en vertical, letra 14/20 en negrita, 8 de relleno y radio grande hacia dentro.</p>' + ejemplo(c, 'pestana-lateral · pestana-lima · pestana-noche');
  } };

  P.opciones = { grupo: 'Controles', titulo: 'Opciones y archivo', html: function () {
    var c = '<fieldset class="opciones"><legend class="opciones-titulo">Tipo de ausencia</legend><label class="opcion"><input type="radio" name="m-ausencia" value="vacaciones" checked>Vacaciones</label><label class="opcion"><input type="radio" name="m-ausencia" value="propios">Asuntos propios</label><label class="opcion"><input type="radio" name="m-ausencia" value="baja">Baja</label></fieldset>';
    var a = '<div style="width:100%"><label class="archivo"><input type="file" class="archivo-input" accept=".pdf,.jpg,.png" aria-describedby="m-arch-ayuda"><span class="boton boton-secundario boton-pequeno archivo-boton">Elegir archivo</span><span class="archivo-nombre">Ningún archivo elegido</span></label><p class="campo-ayuda" id="m-arch-ayuda" style="margin-top:var(--ttk-espacio-8)">PDF, JPG o PNG, de 10 MB como mucho. También puedes soltarlo encima.</p></div>';
    return '<h1 class="acento-lima">Opciones y archivo</h1><p class="m-entradilla">Para elegir una opción entre varias, cada una tiene el aspecto de un Chip y la elegida va en noche. Por dentro son botones de opción: se llega con el tabulador, se cambia con las flechas y el lector de pantalla dice cuál está elegida. Para subir un archivo, una caja como la de escribir con un botón secundario pequeño dentro: al pulsarla se abre el buscador de archivos y el nombre elegido aparece al lado.</p>' +
      '<h2>Opciones</h2>' + ejemplo(c, 'opciones (fieldset) › opciones-titulo (legend) · opcion (label) › input type="radio"') +
      '<h2>Subir archivo</h2><p>Pruébalo: elige un archivo o suéltalo encima de la caja.</p>' + ejemplo(a, 'archivo (label) › archivo-input (input type="file") · archivo-boton · archivo-nombre · campo-ayuda') +
      '<h3>Lo que hace falta para que funcione</h3>' + codigo(COMPORTA.archivo);
  } };

  P.acento = { grupo: 'Componentes', titulo: 'Acento lima', html: function () {
    var c = '<h3 class="acento-lima" style="margin:0">Título de página</h3><h4 class="acento-lima-fino" style="margin:0">Título de apartado</h4>';
    return '<h1 class="acento-lima">Acento lima</h1><p class="m-entradilla">Raya lima delante de un título: gruesa para el título de página y fina para los apartados.</p>' + ejemplo(c, 'acento-lima · acento-lima-fino');
  } };

  P.carrusel = { grupo: 'Componentes', titulo: 'Cabecera de carrusel', html: function () {
    var c = '<div class="carrusel-cabecera" style="width:100%"><h3 class="carrusel-titulo" style="margin:0">Plantillas más usadas</h3><div class="carrusel-acciones"><a class="boton boton-secundario boton-pequeno" href="#carrusel">Ver todas</a><button class="boton boton-secundario boton-pequeno carrusel-flecha" aria-label="Anterior">‹</button><button class="boton boton-secundario boton-pequeno carrusel-flecha" aria-label="Siguiente">›</button></div></div>';
    return '<h1 class="acento-lima">Cabecera de carrusel</h1><p class="m-entradilla">Un solo carrusel para todo: título a la izquierda; a la derecha, «Ver todas» y dos flechas.</p>' + ejemplo(c, 'carrusel-cabecera · carrusel-titulo · carrusel-acciones · carrusel-flecha');
  } };

  P.tarjeta = { grupo: 'Componentes', titulo: 'Tarjeta de plantilla', html: function () {
    var c = '<a class="tarjeta-plantilla" href="#tarjeta" style="display:block;width:var(--m-tarjeta-ancho);padding:var(--ttk-espacio-16);border-radius:var(--ttk-radio-pequeno);box-shadow:var(--ttk-sombra-tarjeta);background:var(--ttk-fondo-blanco);color:inherit;text-decoration:none"><span class="chip">Laboral</span><div style="font-family:var(--ttk-font-titulos);font-weight:var(--ttk-peso-negrita);font-size:var(--ttk-letra-h3);line-height:var(--ttk-letra-h3-alto);margin-top:var(--ttk-espacio-8)">Comunicación de vacaciones</div></a>';
    return '<h1 class="acento-lima">Tarjeta de plantilla</h1><p class="m-entradilla">Margen interior de 16. Al pasar el ratón o llegar con el teclado sube 4 y la sombra pasa a flotante. Si el equipo pide menos movimiento, solo cambia la sombra.</p>' + ejemplo(c, 'tarjeta-plantilla (el relleno de la tarjeta es de Tatanka)');
  } };

  P.tabla = { grupo: 'Componentes', titulo: 'Tabla', html: function () {
    var c = '<div class="tabla-marco" style="width:100%"><table class="tabla tabla-tarjetas"><thead><tr><th>Tamaño</th><th class="tabla-num">Veces</th><th class="tabla-num">Parte del total</th><th>¿De la casa?</th></tr></thead><tbody>' +
      '<tr><td><b>14 px</b></td><td class="tabla-num">3.313</td><td class="tabla-num">44,6 %<span class="tabla-barra"><i style="width:45%"></i></span></td><td><span class="tabla-si">Sí</span><span class="tabla-sec">Pequeña</span></td></tr>' +
      '<tr><td><b>13 px</b></td><td class="tabla-num">4</td><td class="tabla-num">0,1 %<span class="tabla-barra no"><i style="width:1%"></i></span></td><td><span class="tabla-no">No, suelto</span></td></tr></tbody><tfoot><tr><td class="tabla-nota" colspan="4">Nota al pie de la tabla: de dónde salen los datos y cuándo se midieron.</td></tr></tfoot></table></div>';
    return '<h1 class="acento-lima">Tabla</h1><p class="m-entradilla">Marco con borde y radio de caja, cabecera gris en mayúsculas pequeñas, filas con aire, cifras a la derecha con su barrita y el estado como etiqueta verde o roja. La nota sobre los datos va dentro, como pie, en estilo nota. Sin cabecera sirve para listas de datos: la primera columna va en gris. Solo pesos de la casa: normal y negrita.</p>' + ejemplo(c + '<div style="width:100%;margin-top:var(--ttk-espacio-16)"><table class="tabla"><tbody><tr><td>Redactado</td><td>Madre, 10-11-2026</td></tr><tr><td>Revisado</td><td>Frankie Gómez</td></tr></tbody></table></div>', 'tabla-marco · tabla · tabla-tarjetas · tabla-num · tabla-sec · tabla-si · tabla-no · tabla-barra');
  } };

  P.ventana = { grupo: 'Componentes', titulo: 'Ventana', html: function () {
    var c = '<div class="ventana" role="dialog" style="position:relative"><button type="button" class="ventana-cerrar">Cerrar</button><h2 class="ventana-titulo" style="margin-top:0">¿Eliminar esta plantilla?</h2><p class="ventana-texto">«Contrato de trabajo» se borrará y no se puede deshacer.</p><div class="ventana-botones"><button type="button" class="boton boton-principal">Cancelar</button><button type="button" class="boton boton-secundario">Eliminar</button></div></div>';
    return '<h1 class="acento-lima">Ventana</h1><p class="m-entradilla">Una sola para todo: velo noche, caja papel con radio y sombra de tarjeta, título en Syne 21 centrado, texto pequeño gris, botones de 160 en fila y centrados, equis arriba a la derecha. 480 de ancho; «ventana-ancha», 560, para formularios. Se cierra con la equis, con Escape, con «Cancelar» o pulsando fuera; al cerrarse, el foco vuelve al botón que la abrió.</p>' +
      '<h2>Pruébala</h2><div class="m-lienzo"><button type="button" class="boton boton-secundario" data-abre-ventana="m-ventana-demo">Eliminar plantilla</button></div>' +
      '<div class="ventana-velo" id="m-ventana-demo" hidden><div class="ventana" role="dialog" aria-modal="true" aria-labelledby="m-ventana-demo-t"><button type="button" class="ventana-cerrar" data-cierra-ventana>Cerrar</button><h2 class="ventana-titulo" id="m-ventana-demo-t" style="margin-top:0">¿Eliminar esta plantilla?</h2><p class="ventana-texto">«Contrato de trabajo» se borrará y no se puede deshacer.</p><div class="ventana-botones"><button type="button" class="boton boton-principal" data-cierra-ventana>Cancelar</button><button type="button" class="boton boton-secundario" data-cierra-ventana>Eliminar</button></div></div></div>' +
      '<h2>Cómo es</h2>' + ejemplo(c, 'ventana-velo › ventana (ventana-ancha) › ventana-cerrar · ventana-titulo · ventana-texto · ventana-botones') +
      '<h3>El código completo, con el velo</h3>' + codigo('<button type="button" class="boton boton-secundario" data-abre-ventana="mi-ventana">Eliminar plantilla</button><div class="ventana-velo" id="mi-ventana" hidden><div class="ventana" role="dialog" aria-modal="true" aria-labelledby="mi-ventana-t"><button type="button" class="ventana-cerrar" data-cierra-ventana>Cerrar</button><h2 class="ventana-titulo" id="mi-ventana-t">¿Eliminar esta plantilla?</h2><p class="ventana-texto">«Contrato de trabajo» se borrará y no se puede deshacer.</p><div class="ventana-botones"><button type="button" class="boton boton-principal" data-cierra-ventana>Cancelar</button><button type="button" class="boton boton-secundario">Eliminar</button></div></div></div>') +
      '<h3>Lo que hace falta para que funcione</h3>' + codigo(COMPORTA.ventana);
  } };

  P.cabecera = { grupo: 'Estructuras', titulo: 'Cabecera', html: function () {
    var lupa = '<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="7" cy="7" r="5" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M11 11l3.5 3.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>';
    var c = '<header class="cabecera"><div class="cabecera-arriba"><a class="cabecera-logo" href="#cabecera"><img src="https://tatanka-sandbox.confirmsign.com/cfs-logo.png" alt="Confirmsign"></a><button type="button" class="cabecera-usuario"><i class="cabecera-avatar"></i><span>Nombre Apellido</span></button></div><nav class="cabecera-menu"><a class="cabecera-opcion" href="#cabecera" aria-current="page">Inicio</a><a class="cabecera-opcion" href="#cabecera">Bienvenida</a><a class="cabecera-opcion" href="#cabecera">Certificaciones</a><a class="cabecera-opcion" href="#cabecera">Finanzas</a><a class="cabecera-opcion cabecera-derecha" href="#cabecera">Recursos</a><button type="button" class="cabecera-buscar" aria-label="Buscar">' + lupa + '</button></nav><nav class="cabecera-banda"><a class="cabecera-banda-opcion" href="#cabecera">Vacaciones</a><a class="cabecera-banda-opcion" href="#cabecera">Inventario</a><a class="cabecera-banda-opcion" href="#cabecera">Claves</a><a class="cabecera-banda-opcion cabecera-derecha" href="#cabecera">Pendientes</a></nav></header>';
    var d = '<nav class="cabecera-banda cabecera-banda-doble"><div class="cabecera-banda-fila"><a class="cabecera-banda-opcion" href="#cabecera">Todo Mercado</a><a class="cabecera-banda-opcion" href="#cabecera" aria-current="page">Clientes</a><a class="cabecera-banda-opcion" href="#cabecera">Competidores</a></div><div class="cabecera-banda-fila"><a class="cabecera-banda-opcion" href="#cabecera" aria-current="page">Todo Clientes</a><a class="cabecera-banda-opcion" href="#cabecera">Abanca</a><a class="cabecera-banda-opcion" href="#cabecera">Abantia</a><a class="cabecera-banda-opcion" href="#cabecera">Adecco</a><a class="cabecera-banda-opcion cabecera-banda-mas" href="#cabecera">Ver las 128 →</a></div></nav>';
    return '<h1 class="acento-lima">Cabecera</h1><p class="m-origen">Estructura común</p><p class="m-entradilla">La misma en Madre y en Tatanka. El menú de la izquierda marca la página con el triángulo crema y el de la derecha con una raya lima (Frankie, 30-11-2026). Fondo noche con el logo y el usuario arriba; debajo el menú (16, la página en la que estás en negrita con un triángulo crema debajo) con Recursos y la lupa a la derecha; y la banda crema de segundo nivel (14, gris; al pasar o si es la página, noche). En pantallas medianas el logo baja a 56 y los menús se deslizan de lado; en el móvil, logo de 40 y filas de 44.</p>' + '<div class="m-lienzo" style="padding:0;overflow:hidden;display:block">' + c + '</div><p class="m-nombre">cabecera › cabecera-arriba (cabecera-logo · cabecera-usuario) › cabecera-menu (cabecera-opcion · aria-current · cabecera-derecha · cabecera-buscar) › cabecera-banda (cabecera-banda-opcion)</p><pre class="m-codigo">' + esc(c.replace(/></g, '>\n<')) + '</pre><h2>Con dos bandas</h2><p>Cuando la sección tiene apartados: la banda de la sección y debajo la de sus apartados (40 de alto, filete fino), con «Ver las 128 →» fijo a la derecha.</p><div class="m-lienzo" style="padding:0;overflow:hidden;display:block"><header class="cabecera" style="padding:0">' + d + '</header></div><p class="m-nombre">cabecera-banda cabecera-banda-doble › cabecera-banda-fila › cabecera-banda-opcion · cabecera-banda-mas</p><pre class="m-codigo">' + esc(d.replace(/></g, '>\n<')) + '</pre>';
  } };

  var U = 'https://www.m-cfs.us/wp-content/uploads/';
  var flechaArriba = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 13V3M3.5 7.5L8 3l4.5 4.5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var lupaG = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="7" fill="none" stroke="currentColor" stroke-width="2"/><path d="M16 16l5 5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
  var alarma = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3L2 21h20L12 3z" fill="currentColor"/><path d="M12 10v5M12 18h.01" stroke="#e63539" stroke-width="2" stroke-linecap="round"/></svg>';
  var ESTRUCTURAS = ['portada', 'pie', 'titulo', 'cabeceraficha', 'portadatatanka', 'titulobloque'];
  function pieza(clave, titulo, texto, c, nombre, oscuro) {
    var est = ESTRUCTURAS.indexOf(clave) >= 0;
    P[clave] = { grupo: est ? 'Estructuras' : 'Componentes', titulo: titulo, html: function () { return '<h1 class="acento-lima">' + esc(titulo) + '</h1>' + (est ? '<p class="m-origen">' + ({ portada: 'Estructura propia de Madre', cabeceraficha: 'Estructura propia de Madre', portadatatanka: 'Estructura propia de Tatanka', titulobloque: 'Propia de Tatanka', pie: 'Estructura común (la de Tatanka)', titulo: 'Estructura común' })[clave] + '</p>' : '') + '<p class="m-entradilla">' + texto + '</p>' + ejemplo(c, nombre, oscuro); } };
  }
  pieza('portada', 'Portada de Madre', 'La portada de Madre (cada web tiene la suya: Frankie, 30-11-2026): fondo noche (con la foto del día debajo, velada), título de portada con raya lima, saludo, el dato del día con raya lima fina y el buscador grande. En el móvil el título baja a 34.',
    '<section class="portada" style="width:100%"><div class="portada-fondo"></div><h1 class="portada-titulo">Madre</h1><p class="portada-saludo"><b>Hola, Frankie.</b> No te veo desde hace 3 días.</p><p class="portada-dato">He descubierto que un día como hoy, en <a href="#portada">1031</a>, la Fitna de al-Ándalus obliga a abdicar al califa Hisham III.</p><label class="portada-buscar">' + lupaG + '<input type="text" placeholder="Pregunta a Madre…"></label></section>',
    'portada › portada-fondo · portada-titulo · portada-saludo · portada-dato · portada-buscar');
  pieza('aviso', 'Aviso rojo', 'Para lo que no puede esperar, como los tickets de soporte abiertos. Rojo con radio grande y sombra; la primera fila con el contador grande y las demás más pequeñas, separadas por un filete claro.',
    '<section class="aviso-rojo"><p class="aviso-cab">' + alarma + '<b>3 tickets de soporte abiertos</b></p><div class="aviso-fila"><span class="aviso-quien"><span>empresa.es</span><a href="#aviso">#10750 Error de posible phishing en algunos envíos</a></span><span class="aviso-crono">17d - 07h 44′ 25″</span></div><div class="aviso-fila aviso-fila-menor"><span class="aviso-quien"><span>banco.com</span><a href="#aviso">#10751 Firma de un contrato</a></span><span class="aviso-crono">17d - 05h 25′ 44″</span></div><div class="aviso-fila aviso-fila-menor"><span class="aviso-quien"><span>banco.com</span><a href="#aviso">#10773 Contratación de cuenta</a></span><span class="aviso-crono">12d - 05h 19′ 50″</span></div></section>',
    'aviso-rojo › aviso-cab · aviso-fila (aviso-fila-menor) › aviso-quien · aviso-crono');
  (function () { var base = P.aviso.html; P.aviso.titulo = 'Aviso'; P.aviso.html = function () { return base().replace('<h1 class="acento-lima">Aviso rojo</h1>', '<h1 class="acento-lima">Aviso</h1>') + '<h2>Informativo</h2><p>Para lo que hay que saber pero no corre prisa (el de Tatanka). Lima muy claro, texto noche, sin sombra. Rojo para lo urgente y lima para lo informativo (Frankie, 30-11-2026).</p>' + ejemplo('<section class="aviso-info"><p class="aviso-cab">Identidad solo para Business o superior</p><div class="aviso-fila"><span class="aviso-quien">Para pedir la identificación del destinatario hace falta el plan Business.</span></div></section>', 'aviso-info › aviso-cab · aviso-fila › aviso-quien'); }; })();
  pieza('seccion', 'Tarjeta de sección', 'Cada sección en la portada de Madre: icono de 48, nombre y número de fichas; una frase; sus apartados con fotos o iconos y su número en pastilla; y el botón «Ver la sección». Sin borde y con sombra, como la tarjeta de Tatanka (Frankie, 30-11-2026); al pasar, sombra flotante.',
    '<article class="seccion"><a class="seccion-cabeza" href="#seccion"><img src="' + U + '2026/10/icono-hugeicons-58.png" alt=""><span><h3 class="seccion-nombre">Bienvenida</h3><span class="seccion-cuenta">203 fichas</span></span></a><p class="seccion-texto">Todo lo que necesitas saber al incorporarte a Confirmsign.</p><ul class="seccion-lista"><li><a href="#seccion">Compañeros</a><span class="seccion-fotos seccion-fotos-persona"><img src="' + U + '2026/10/equipo-frankie.jpg" alt=""><img src="' + U + '2026/10/equipo-frankie.jpg" alt=""></span><span class="seccion-numero">114</span></li><li><a href="#seccion">Buenas prácticas</a><span class="seccion-fotos"><img src="' + U + '2026/10/icono-hugeicons-67-150x150.png" alt=""><img src="' + U + '2026/10/icono-hugeicons-65-150x150.png" alt=""></span><span class="seccion-numero">7</span></li></ul><div class="tarjeta-pie"><a class="boton boton-secundario boton-pequeno" href="#seccion">Ver la sección</a></div></article>',
    'seccion › seccion-cabeza (seccion-nombre · seccion-cuenta) · seccion-texto · seccion-lista (seccion-fotos · seccion-fotos-persona · seccion-numero) · tarjeta-pie › boton');
  pieza('ultimos', 'Lo último actualizado', 'Las fichas que han cambiado: rejilla de columnas de 4 (una en el móvil), nombre en negrita y debajo la sección y la fecha, con filetes finos.',
    '<div style="width:100%"><h2 class="ultimos-titulo">Lo último actualizado</h2><ul class="ultimos"><li><a href="#ultimos">Disig</a><span>Competidores · 30 de noviembre</span></li><li><a href="#ultimos">Lleida.net</a><span>Competidores · 30 de noviembre</span></li><li><a href="#ultimos">Esendex</a><span>Competidores · 30 de noviembre</span></li><li><a href="#ultimos">1. Fuentes</a><span>Manual de diseño · 26 de noviembre</span></li></ul></div>',
    'ultimos-titulo · ultimos › li (a · span)');
  pieza('pie', 'Pie', 'El de Tatanka (Frankie, 30-11-2026), para las dos webs: fondo noche, columnas de 316 con el título en MAYÚSCULAS, el logo de línea en blanco a la derecha y la línea de derechos con filete claro.',
    '<footer class="pie"><div class="pie-arriba"><nav><div class="pie-columna"><h2>Nuestra empresa</h2><a href="#pie">Confirmsign Limited Society</a><a href="#pie">Nuestros productos</a><a href="#pie">Precios y planes</a></div><div class="pie-columna"><h2>Legal</h2><a href="#pie">Condiciones generales</a><a href="#pie">Política de privacidad</a></div><div class="pie-columna"><h2>Ayuda</h2><a href="#pie">Centro de ayuda</a><a href="#pie">Blog</a></div></nav><a class="pie-logo" href="#pie"><img src="https://www.m-cfs.us/nexoTTK/estilos/logo-confirmsign-linea-blanco.png" alt="Confirmsign"></a></div><div class="pie-derechos">© 2009-2026 Confirmsign. Trademarks and brands are the property of Confirmsign Ltd.</div></footer>',
    'pie › pie-arriba (nav › pie-columna · pie-logo) · pie-derechos');
  pieza('titulo', 'Título de página', 'Arriba de cada sección: la miga, el título con raya lima gruesa (34; 21 en el móvil), el número de fichas y la introducción con su icono.',
    '<div style="width:100%"><nav class="miga"><a href="#titulo">Inicio</a><a href="#titulo">Documentación</a><a href="#titulo">Mercado</a><span>Clientes</span></nav><h1 class="titulo-pagina">Clientes</h1><p class="titulo-pagina-cuenta">128 fichas</p><article class="intro"><h2 class="intro-titulo"><img src="' + U + '2026/11/icono-hugeicons-clientes.png" alt="">Quién nos contrata</h2><p class="intro-texto">Clientes reúne lo que hay de cada cliente de Confirmsign: quién es, cuánto factura y lo que nos pide.</p></article></div>',
    'miga · titulo-pagina · titulo-pagina-cuenta · intro › intro-titulo · intro-texto');
  pieza('tarjetaficha', 'Tarjeta de ficha', 'Cada ficha en la lista de su sección (empresas, personas…): logo de 44 y nombre, fecha de la última actualización, resumen de tres líneas como mucho y el botón de la acción. Sin borde y con sombra (la de Tatanka, elegida por Frankie el 30-11-2026). El precio solo sale en Tatanka: a la derecha, la de Madre; a su lado, la de Tatanka con su precio.',
    '<article class="tarjeta-ficha"><h2 class="tarjeta-ficha-nombre"><img src="' + U + '2026/11/logo-abanca-512-1-300x300.png" alt=""><a href="#tarjetaficha">Abanca</a></h2><span class="tarjeta-ficha-fecha">Última actualización: 11 de noviembre de 2026</span><p class="tarjeta-ficha-texto">Banco gallego y nuestro mayor cliente desde 2015: con Confirmsign contrata, identifica y notifica a sus clientes a distancia.</p><div class="tarjeta-pie"><span class="boton boton-secundario boton-pequeno">Ver la ficha</span></div></article><article class="tarjeta-ficha" style="margin-left:var(--ttk-espacio-32)"><h2 class="tarjeta-ficha-nombre"><a href="#tarjetaficha">Contrato de arras</a></h2><span class="tarjeta-ficha-fecha">por Confirmsign</span><p class="tarjeta-ficha-texto">Modelo de contrato de arras listo para usar. Rellena, firma electrónicamente y envía con certificación.</p><div class="tarjeta-pie"><span class="tarjeta-precio">Gratis</span><span class="boton boton-secundario boton-pequeno">Ver todo</span></div></article>',
    'tarjeta-ficha › tarjeta-ficha-nombre · tarjeta-ficha-fecha · tarjeta-ficha-texto · tarjeta-pie (tarjeta-precio, solo en Tatanka · boton)');
  pieza('cabeceraficha', 'Cabecera de ficha', 'Arriba de cada ficha: la miga y la etiqueta de estado «Ficha actualizada» en la misma línea, el título con su icono y raya lima, y los plegables pequeños (Actualizar, solo Master; Resumen, para todos). Es la de Madre: Tatanka tiene la suya (Frankie, 30-11-2026: cada web la suya).',
    '<div style="width:100%"><div class="ficha-arriba"><nav class="miga"><a href="#cabeceraficha">Inicio</a><a href="#cabeceraficha">Recursos</a><span>Actividad en vivo</span></nav><span class="etiqueta-estado"><span></span>Ficha actualizada · 11-11-2026</span></div><h1 class="titulo-pagina"><img src="' + U + '2026/10/icono-hugeicons-consultas.png" alt="">Actividad en vivo de Rhino</h1><div class="plegables"><details class="plegable plegable-pequeno"><summary><span class="plegable-nombre">Actualizar (solo Master)</span><span class="plegable-dato">Sin actualizar desde aquí</span><button type="button" class="boton boton-principal boton-pequeno">Actualizar esta ficha</button><span class="plegable-quien">M</span></summary><div class="plegable-cuerpo">Vuelve a leer de Dropbox la ficha y sus fuentes.</div></details><details class="plegable plegable-pequeno"><summary><span class="plegable-nombre">Resumen</span><span class="plegable-dato"><b>Identificador de la ficha</b> · CON-01</span><span class="plegable-quien">Todos</span></summary><div class="plegable-cuerpo">Responsable: pendiente de confirmar.</div></details></div></div>',
    'ficha-arriba (miga · etiqueta-estado) · titulo-pagina · plegables › plegable (summary › plegable-nombre · plegable-dato · plegable-quien) · plegable-cuerpo');
  pieza('indice', 'Índice', 'El índice de cada ficha: lista numerada en dos columnas (una en el móvil), número en caja lima y flecha que se enciende al pasar.',
    '<nav class="indice"><p>Índice</p><ol><li><a href="#indice">Explicación para cualquier persona</a></li><li><a href="#indice">Cómo saber si está al día</a></li><li><a href="#indice">Cuadro técnico</a></li></ol></nav>',
    'indice › p · ol › li › a');
  pieza('apartado', 'Título de apartado', 'El de Madre (cada web el suyo: Frankie, 30-11-2026). Cada apartado de una ficha: en Syne 21, con su número en caja lima delante y filete lima encima (el primero, sin filete). Los números los pone la pieza.',
    '<div class="apartados"><h2 class="apartado">Explicación para cualquier persona</h2><h2 class="apartado">Cómo saber si está al día</h2></div>',
    'apartados › apartado');
  pieza('cuadrodatos', 'Cuadro de datos', 'El de Tatanka (Frankie, 30-11-2026): sin caja, con líneas entre filas; el icono en un cuadrado lima, la etiqueta en mayúsculas y el dato en texto o en chips (el elegido en noche). Aquí van también las fechas de actualización de las fichas de Madre. En el móvil la etiqueta va encima.',
    '<div class="cuadro-datos"><table><tbody><tr><td><span class="cuadro-etiqueta" data-i="info">Qué muestra</span></td><td>Lo que está pasando hoy en la plataforma: procesos y envíos.</td></tr><tr><td><span class="cuadro-etiqueta" data-i="actualiza">Cuándo se actualiza</span></td><td><b>Actualización programada</b>: cada 15 minutos.</td></tr><tr><td><span class="cuadro-etiqueta" data-i="persona">Responsable</span></td><td>Pendiente de confirmar.</td></tr><tr><td><span class="cuadro-etiqueta" data-i="info">Canales</span></td><td><span class="cuadro-chip cuadro-chip-elegido">Email principal</span><span class="cuadro-chip">SMS</span></td></tr></tbody></table></div>',
    'cuadro-datos › table › td (cuadro-etiqueta · data-i: info, actualiza, persona) + td (texto o cuadro-chip · cuadro-chip-elegido)');
  pieza('volver', 'Volver al índice', 'Al final de cada apartado, a la derecha: pastilla con flecha hacia arriba; al pasar se vuelve noche y la flecha sube.',
    '<p class="volver"><a href="#volver">' + flechaArriba + '<span>Volver al índice</span></a></p>',
    'volver › a (svg · span)');



  pieza('portadatatanka', 'Portada de Tatanka', 'La de Tatanka (cada web tiene la suya: Frankie, 30-11-2026). Foto a la derecha con un degradado noche desde la izquierda; título de portada con raya lima y dos párrafos. El buscador va fuera, encima.',
    '<div style="width:100%"><form class="buscador" onsubmit="return false" style="margin:0 0 var(--ttk-espacio-16)"><input class="campo" type="search" placeholder="Buscar plantillas…" aria-label="Buscar plantillas"><button class="boton boton-principal" type="submit">Buscar</button></form><section class="portada-tatanka"><div class="portada-fondo" style="background-image:url(https://www.m-cfs.us/nexoTTK/shutterstock_2748144023_1-2.png)"></div><h1 class="portada-titulo">Del aviso a la firma, cada paso queda registrado</h1><p>Envía tu comunicación por correo electrónico, por móvil o por correo postal, o combina los canales para un mismo destinatario.</p><p>Todos esos pasos quedan reunidos en una sola evidencia.</p></section></div>',
    'buscador · portada-tatanka › portada-fondo · portada-titulo · p');
  pieza('titulobloque', 'Título de bloque', 'El de Tatanka para cada bloque de sus páginas (cada web el suyo: Frankie, 30-11-2026). Centrado, más grande, sin número, con el texto gris debajo.',
    '<div class="titulo-bloque"><h2>Empieza con una plantilla</h2><p>Las plantillas están preparadas para usos y envíos concretos, así que no partes de una página en blanco.</p></div>',
    'titulo-bloque › h2 · p');
  pieza('buscador', 'Buscador', 'El común (el de Tatanka, elegido por Frankie el 30-11-2026). Campo con borde y el botón principal «Buscar» al lado, que ocupa una columna de 316. En el móvil el botón se queda con lo que mide su texto.',
    '<form class="buscador" onsubmit="return false"><input class="campo" type="search" placeholder="Buscar plantillas…" aria-label="Buscar plantillas"><button class="boton boton-principal" type="submit">Buscar</button></form>',
    'buscador › campo · boton boton-principal');

  /* Ejemplos completos (30-11-2026): pantallas enteras hechas solo con piezas del manual, en ordenador y en móvil. */
  function completo(clave, titulo, texto, pantalla, piezas) {
    P[clave] = { grupo: 'Ejemplos completos', titulo: titulo, html: function () {
      if (solo) { return '<div class="m-pantalla">' + pantalla + '</div>'; }
      return '<h1 class="acento-lima">' + esc(titulo) + '</h1><p class="m-entradilla">' + texto + '</p><p class="m-nota">Piezas: ' + esc(piezas) + '.</p>' +
        '<div class="m-vista"><button type="button" class="chip chip-elegida" data-vista="ordenador">Ordenador</button><button type="button" class="chip" data-vista="movil">Móvil (390)</button></div>' +
        '<div class="m-lienzo m-lienzo-pantalla" data-pantalla="ordenador"><div class="m-pantalla">' + pantalla + '</div></div>' +
        '<div class="m-lienzo m-lienzo-movil" data-pantalla="movil" hidden><iframe title="' + esc(titulo) + ' en el móvil" src="' + location.pathname + '?solo=1#' + clave + '" loading="lazy"></iframe></div>' +
        '<h2>El código de la pantalla</h2>' + codigo(pantalla);
    } };
  }
  var UI = 'https://www.m-cfs.us/wp-content/uploads/';
  completo('ejficha', 'Una ficha', 'Una ficha de Madre entera: cabecera de ficha, índice, apartados con su cuadro de datos y «Volver al índice». Lo primero que se ve es el título y su etiqueta de estado; el índice deja saltar a cada apartado. Un apartado lleva un cuadro de datos; si hay más de siete filas, se parte en dos apartados. En el móvil, el índice pasa a una columna y la etiqueta de cada fila va encima del dato.',
    '<div class="ficha-arriba"><nav class="miga"><a href="#ejficha">Inicio</a><a href="#ejficha">Recursos</a><span>Actividad en vivo</span></nav><span class="etiqueta-estado"><span></span>Ficha actualizada · 11-11-2026</span></div><h1 class="titulo-pagina"><img src="' + UI + '2026/10/icono-hugeicons-consultas.png" alt="">Actividad en vivo de Rhino</h1><div class="plegables"><details class="plegable"><summary><span class="plegable-nombre">Resumen</span><span class="plegable-dato"><b>Identificador de la ficha</b> · CON-01</span><span class="plegable-quien">Todos</span></summary><div class="plegable-cuerpo">Responsable: pendiente de confirmar.</div></details></div><nav class="indice"><p>Índice</p><ol><li><a href="#ejficha">Explicación para cualquier persona</a></li><li><a href="#ejficha">Cómo saber si está al día</a></li></ol></nav><div class="apartados" style="margin-top:var(--ttk-espacio-48)"><h2 class="apartado">Explicación para cualquier persona</h2><div class="cuadro-datos"><table><tbody><tr><td><span class="cuadro-etiqueta" data-i="info">Qué muestra</span></td><td>Lo que está pasando hoy en la plataforma: procesos y envíos.</td></tr><tr><td><span class="cuadro-etiqueta" data-i="actualiza">Cuándo se actualiza</span></td><td><b>Actualización programada</b>: cada 15 minutos.</td></tr></tbody></table></div><p class="volver"><a href="#ejficha"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 13V3M3.5 7.5L8 3l4.5 4.5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg><span>Volver al índice</span></a></p><h2 class="apartado">Cómo saber si está al día</h2><div class="cuadro-datos"><table><tbody><tr><td><span class="cuadro-etiqueta" data-i="persona">Responsable</span></td><td>Pendiente de confirmar.</td></tr></tbody></table></div><p class="volver"><a href="#ejficha"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 13V3M3.5 7.5L8 3l4.5 4.5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg><span>Volver al índice</span></a></p></div>',
    'miga, etiqueta de estado, título de página, plegable, índice, título de apartado, cuadro de datos y volver al índice');
  completo('ejformulario', 'Un formulario', 'El formulario común para Madre y Tatanka (Frankie, 30-11-2026): todos los formularios se hacen así. Título, campos con su etiqueta, ayuda, obligatorio y un error, opciones, subir archivo, casilla y los botones al final. Lo primero que destaca es la acción principal (un solo botón principal por formulario; el resto, secundarios). Si pasa de unos ocho campos, se parte en bloques con su título. En el móvil todo va en una columna y los botones a todo lo ancho.',
    '<form class="formulario" novalidate onsubmit="return false"><h1 class="titulo-pagina">Pedir vacaciones</h1><p class="intro-texto" style="margin-top:var(--ttk-espacio-16)">Rellena lo que falta y envíalo a tu responsable.</p><div class="campo-grupo"><label class="campo-etiqueta" for="m-f-desde">Desde<span class="campo-obligatorio" aria-hidden="true">*</span></label><input id="m-f-desde" class="campo" type="date" required aria-required="true"></div><div class="campo-grupo"><label class="campo-etiqueta" for="m-f-hasta">Hasta<span class="campo-obligatorio" aria-hidden="true">*</span></label><input id="m-f-hasta" class="campo" type="date" required aria-required="true" aria-invalid="true" aria-describedby="m-f-hasta-e"><p class="campo-error" id="m-f-hasta-e">La fecha final tiene que ser después de la inicial.</p></div><fieldset class="opciones" style="margin-top:var(--ttk-espacio-16)"><legend class="opciones-titulo">Tipo</legend><div style="display:flex;flex-wrap:wrap;gap:var(--ttk-espacio-8)"><label class="opcion"><input type="radio" name="m-f-tipo" checked>Vacaciones</label><label class="opcion"><input type="radio" name="m-f-tipo">Asuntos propios</label></div></fieldset><div class="campo-grupo" style="margin-top:var(--ttk-espacio-16)"><span class="campo-etiqueta">Justificante</span><label class="archivo"><input type="file" class="archivo-input" aria-describedby="m-f-arch"><span class="boton boton-secundario boton-pequeno archivo-boton">Elegir archivo</span><span class="archivo-nombre">Ningún archivo elegido</span></label><p class="campo-ayuda" id="m-f-arch">PDF, de 10 MB como mucho.</p></div><label class="casilla-linea"><input type="checkbox" class="casilla">Avisar también a Personas</label><div class="formulario-botones"><button class="boton boton-principal" type="submit">Enviar</button><button class="boton boton-secundario" type="button">Cancelar</button></div></form>',
    'título de página, campo completo, opciones, subir archivo, casilla (casilla-linea) y botones (formulario, formulario-botones)');
  completo('ejlistado', 'Un listado', 'El listado común, el de Tatanka (Frankie, 30-11-2026), también para Madre: ruta, título y número de fichas, introducción, buscador; a la izquierda los filtros en tres columnas y a la derecha el número de resultados con «Ordenar por» y las tarjetas de tres en tres, con las filas completas. En el móvil, los filtros arriba y las tarjetas una debajo de otra.',
    '<nav class="miga"><a href="#ejlistado">Inicio</a><a href="#ejlistado">Mercado</a><span>Clientes</span></nav><h1 class="titulo-pagina">Clientes</h1><p class="titulo-pagina-cuenta">128 fichas</p><article class="intro"><h2 class="intro-titulo"><img src="' + UI + '2026/11/icono-hugeicons-clientes.png" alt="">Quién nos contrata</h2><p class="intro-texto">Lo que hay de cada cliente: quién es, cuánto factura y lo que nos pide.</p></article><form class="buscador" onsubmit="return false" style="margin:var(--ttk-espacio-24) 0"><input class="campo" type="search" placeholder="Buscar en Clientes…" aria-label="Buscar en Clientes"><button class="boton boton-principal" type="submit">Buscar</button></form><div class="reticula"><aside class="filtros col-3 col-alto" style="--filas:2"><h2>Filtros</h2><div class="filtros-grupo"><h3>Sector</h3><label class="casilla-linea"><input type="checkbox" class="casilla">Banca</label><label class="casilla-linea"><input type="checkbox" class="casilla">Seguros</label></div><div class="filtros-grupo"><h3>Estado</h3><label class="casilla-linea"><input type="checkbox" class="casilla">Activo</label><label class="casilla-linea"><input type="checkbox" class="casilla">Antiguo</label></div></aside><div class="resultados col-9"><span>128 fichas</span><select class="selector" aria-label="Ordenar por"><option>Ordenar por: nombre</option><option>Ordenar por: fecha</option></select></div>' + ['Abanca', 'Abantia', 'Adecco'].map(function (n) { return '<article class="tarjeta-ficha col-3" style="max-width:none"><h2 class="tarjeta-ficha-nombre"><a href="#ejlistado">' + n + '</a></h2><span class="tarjeta-ficha-fecha">Última actualización: 12 de noviembre de 2026</span><p class="tarjeta-ficha-texto">Cliente de Confirmsign: contrata, identifica y notifica a sus clientes a distancia.</p><div class="tarjeta-pie"><span class="boton boton-secundario boton-pequeno">Ver la ficha</span></div></article>'; }).join('') + '</div>',
    'miga, título de página, introducción, buscador, filtros (col-3), resultados y tarjetas de ficha de tres en tres (col-3) en la retícula');

  /* Inventario (30-11-2026, Frankie: «inventariar las piezas, bloques y plantillas de todas las webs, del manual y del repositorio… definid cuáles ya son comunes y cuáles de cada entorno»). Sacado de los fragmentos activos de Madre (174), de las piezas de nexoTTK (Tatanka) y de este manual. */
  var INV = [
    ['Fundamentos', [
      ['Colores', 'Paleta', 'Solo los colores de la paleta (fr. 1096)', 'Valores del manual (tatanka-tokens)', 'comun'],
      ['Colores de las gráficas', 'Colores de las gráficas', 'Patrón único de gráficas (fr. 52) con la regla del manual', 'No tiene gráficas', 'comun'],
      ['Letras', 'Tipografía', 'Syne, Georgia y Poppins (fr. 431)', 'Syne, Georgia y Poppins', 'comun'],
      ['Retícula', 'Retícula', 'Caja de 1360 y margen de 40 (fr. 35)', 'Retícula del Sketch: doce columnas de 84 con 32 de hueco', 'comun'],
      ['Espacios, radios y sombras', 'Espacios · Radios · Sombras', 'Medidas con nombre (fr. 1225) y correctores (fr. 1096)', 'Valores del manual; medidas propias con nombre', 'comun']
    ]],
    ['Controles', [
      ['Botón', 'Botón', 'Botones de las ventanas (fr. 559), pastilla y pastilla oscura (fr. 670), «Actualizar esta ficha» (fr. 116)', 'Botones de Tatanka adaptados al manual (Registrarse, Solicita una demo, Borrar filtros)', 'comun'],
      ['Botón de icono', 'Botón de icono', 'Lupa y equis (fr. 1127)', 'Flechas del carrusel', 'comun'],
      ['Campo y selector', 'Campo y selector', 'Cajas y desplegables (fr. 1128); combo propio (fr. 670)', 'Buscador de plantillas con el Campo del manual', 'comun'],
      ['Casilla', 'Casilla', 'Casillas del manual (fr. 1129)', 'Casillas de los filtros', 'comun'],
      ['Chip y opciones', 'Chip · Opciones', 'Opciones del manual (fr. 1129)', 'Filtros activos y chips de la ficha', 'comun'],
      ['Subir archivo', 'Opciones y archivo', 'Un solo diseño de adjuntar (fr. 249); zona de Eat (fr. 259)', 'No tiene', 'comun']
    ]],
    ['Componentes', [
      ['Menú desplegable', 'Menú', 'Menú de usuario y «Ver como» (fr. 1127)', 'Menú Herramientas', 'comun'],
      ['Acento lima', 'Acento lima', 'Raya delante de los títulos', 'Raya delante de los títulos', 'comun'],
      ['Ventana', 'Ventana', 'Centro de pendientes (fr. 245) y confirmaciones', 'Ventana de confirmación', 'comun'],
      ['Tabla', 'Tabla', 'Tabla común (fr. 993), tabla legible del móvil (fr. 171), tabla de manual (fr. 75), tabla de accesos (fr. 372)', 'Tabla de la ficha de plantilla', 'comun'],
      ['Tarjeta', 'Tarjeta de plantilla · Tarjeta de sección · Tarjeta de ficha', 'Tarjeta única (fr. 684), de sección (fr. 68), de relación (fr. 66), de personas (fr. 506), de noticias (fr. 517), de espacio (fr. 204), de documento (fr. 165)', 'Tarjeta de plantilla, tarjeta de banda del carrusel, tarjetas de canal, ventajas', 'comun'],
      ['Aviso', 'Aviso rojo', 'Tickets abiertos (fr. 618), «Lo que falta por confirmar» (fr. 174), cifras escritas (fr. 470), enlaces sin enlazar (fr. 258), respuesta a una acción (fr. 493), mantenimiento (fr. 401)', 'Avisos de la ficha, banda de verificar el correo, aviso de la barra de edición', 'comun'],
      ['Etiqueta de estado', 'Etiqueta de estado', 'Etiquetas de frescura (fr. 471), etiqueta de estado (fr. 444), pastillas (fr. 670)', 'Etiquetas de la ficha', 'comun'],
      ['Plegable', 'Cabecera de ficha (plegables)', 'Resumen y Actualizar (fr. 87, 116), cuadro plegable (fr. 523)', 'Preguntas frecuentes', 'comun'],
      ['Banda de llamada', '—', 'Banda «Únete» (fr. 403), «Empieza aquí» (fr. 36), banner de espacio (fr. 204)', 'Banda roja, de verificación, de API, negra y de registro; banda de la ficha', 'falta'],
      ['Cifra destacada', '—', 'Cifras de los cuadros (fr. 52, 492)', 'Cifras de evidencias que giran', 'falta'],
      ['Filtros y orden', '—', 'Filtros de En datos (fr. 53), de cumplimiento (fr. 167) y de pendientes (fr. 245)', 'Filtros laterales, grupos de filtros, barra de orden y filtros activos', 'falta'],
      ['Esqueleto de carga', '—', 'Esqueleto de la portada (fr. 80)', 'Esqueletos de tarjetas, lista y buscador', 'falta'],
      ['Visor de documento', '—', 'Documento incrustado (fr. 165)', 'Vista previa del modelo de la ficha', 'falta'],
      ['Visor de fotos', '—', 'Ampliar imagen (fr. 75)', 'Galería y visor de fotos', 'falta'],
      ['Ruta (dónde estás)', 'Título de página (miga)', 'Ruta de BetterDocs', 'Migas de la ficha y de la ayuda', 'comun'],
      ['Pestaña lateral', 'Pestaña lateral', 'Eat, Panic, Help, Show y Chat', 'No tiene', 'madre'],
      ['Panel de las pestañas', '—', 'Paneles de Eat, Panic, Help, Show y Chat (fr. 559)', 'No tiene', 'madre-falta'],
      ['Lo último actualizado', 'Lo último actualizado', 'Portada (fr. 36)', 'No tiene', 'madre'],
      ['Índice de la ficha', 'Índice', 'Índice de las fichas (fr. 532, 77)', 'No tiene', 'madre'],
      ['Título de apartado', 'Título de apartado', 'Apartados numerados de las fichas', 'Párrafo informativo (título y texto)', 'propia'],
      ['Volver al índice', 'Volver al índice', 'Al final de cada apartado (fr. 33)', 'No tiene', 'madre'],
      ['Cuadro de datos', 'Cuadro de datos', 'Familia «Cuadro de datos» (fr. 87) e iconos de cada fila (fr. 41)', 'Datos de la plantilla (etiquetas por grupos)', 'comun'],
      ['Gráfica', 'Colores de las gráficas (solo la muestra)', 'Patrón único (fr. 52), cumplimiento (fr. 418), facturación (fr. 262)', 'No tiene', 'madre-falta'],
      ['Barra de progreso', '—', 'Respuesta a una acción (fr. 493), cumplimiento (fr. 167), metas (fr. 492), pendientes (fr. 215)', 'No tiene', 'madre-falta'],
      ['Calendario', '—', 'Vacaciones (fr. 45, 183)', 'No tiene', 'madre-falta'],
      ['Comentarios y chat', '—', 'Comentarios (fr. 56) y Chat (fr. 304)', 'No tiene', 'madre-falta'],
      ['Palabra con ventanita', '—', 'Glosario (fr. 44)', 'No tiene', 'madre-falta'],
      ['Tarjeta de persona', '—', 'Tarjetas «Con quién tratamos» (fr. 506) y foto de cada persona (fr. 255)', 'No tiene', 'madre-falta'],
      ['Carrusel', 'Cabecera de carrusel · Tarjeta de plantilla', 'No tiene', 'Carrusel, carrusel sin fin y tarjeta de presentación', 'tatanka'],
      ['Pasos', '—', 'No tiene', 'Pasos de cómo funciona', 'tatanka-falta'],
      ['Paginación', '—', 'No tiene', 'Paginación del catálogo', 'tatanka-falta'],
      ['Cinta de logotipos', '—', 'No tiene', 'Clientes que se mueven', 'tatanka-falta'],
      ['Edición de la ficha', '—', 'No tiene', 'Barra lima de edición, cajas editables y datos para Google', 'tatanka-falta']
    ]],
    ['Estructuras', [
      ['Cabecera', 'Cabecera (la de Madre)', 'Logo, usuario, menú y bandas (fr. 28, 443)', 'Cabecera y barra de canales', 'comun'],
      ['Menú del móvil', '—', 'Menú lateral del teléfono (fr. 441)', 'Botón MENÚ y su panel', 'falta'],
      ['Pie', 'Pie (el de Madre)', 'Pie de la plantilla', 'Pie que se descubre al bajar', 'comun'],
      ['Portada', 'Portada (la de Madre)', 'Fotos del equipo y saludo (fr. 37, 250)', 'Portada de Inicio y de cada canal', 'propia'],
      ['Título de página', 'Título de página', 'Título con raya lima', 'Título con raya lima', 'comun'],
      ['Cabecera de ficha', 'Cabecera de ficha', 'Ruta, etiqueta de estado, título con icono y plegables', 'Cabecera de la ficha de plantilla', 'propia'],
      ['Pantalla de entrada', '—', 'Pantalla de acceso (fr. 5)', 'No tiene (Iniciar sesión de Tatanka)', 'madre-falta']
    ]],
    ['Plantillas de página', [
      ['Inicio', '—', 'Portada de Madre', 'Inicio de Tatanka', 'propia'],
      ['Portada de sección', '—', 'Portada de cada sección (fr. 289)', 'Página de canal', 'propia'],
      ['Listado', 'Un listado', 'Listado de una sección', 'Catálogo de plantillas y buscador', 'comun'],
      ['Ficha', 'Una ficha', 'Ficha de Madre; de empresa (fr. 502); de persona (fr. 20); de manual (fr. 31)', 'Ficha de plantilla', 'propia'],
      ['Formulario', 'Un formulario', 'Help, vacaciones y permisos', 'Edición de la ficha y registro', 'comun'],
      ['Página de texto', '—', 'Normas e instrucciones (fr. 260, 420)', 'Páginas legales, Sobre nosotros, Únete', 'comun'],
      ['Preguntas frecuentes', '—', 'No tiene', 'Preguntas frecuentes', 'tatanka-falta'],
      ['Ayuda', '—', 'No tiene', 'Centro de ayuda (Herramientas)', 'tatanka-falta'],
      ['Área de usuario', '—', 'Escritorio y accesos (fr. 371, 373)', 'Mis plantillas', 'propia'],
      ['Correos y PDF', '—', 'Plantilla única de correos (fr. 227) y PDF', 'No tiene', 'madre-falta'],
      ['Cuadro de mando', '—', 'En datos, cuadro financiero y salud (fr. 492, 278, 555)', 'No tiene', 'madre-falta']
    ]]
  ];
  var ESTADO = { comun: ['Común', 'Ya es una sola pieza en todos'], propia: ['Cada web la suya', 'Decidido: una en Madre y otra en Tatanka'], unificar: ['A unificar', 'Misma función con versiones distintas'], falta: ['Falta en el manual', 'Las dos webs la tienen y el manual no'], madre: ['Solo de Madre', 'Está en el manual'], 'madre-falta': ['Solo de Madre', 'Falta en el manual'], tatanka: ['Solo de Tatanka', 'Está en el manual'], 'tatanka-falta': ['Solo de Tatanka', 'Falta en el manual'] };
  P.inventario = { grupo: 'Introducción', titulo: 'Inventario', html: function () {
    var n = {}, total = 0; INV.forEach(function (g) { g[1].forEach(function (r) { n[r[4]] = (n[r[4]] || 0) + 1; total++; }); });
    var cuenta = function (ks) { return ks.reduce(function (a, k) { return a + (n[k] || 0); }, 0); };
    var h = '<h1 class="acento-lima">Inventario</h1><p class="m-entradilla">Todas las piezas, bloques y plantillas de Madre y de Tatanka (nexoTTK), puestas junto a las del manual por la función que cumplen. Sirve para saber cuáles ya son comunes, cuáles hay que unificar y cuáles son de un solo entorno. «fr.» es el número del fragmento de Madre.</p>' +
      '<div class="m-inv-resumen">' + [['comun', 'Comunes', cuenta(['comun'])], ['unificar', 'A unificar', cuenta(['unificar'])], ['madre', 'Cada web la suya', cuenta(['propia'])], ['falta', 'Faltan en el manual (de las dos)', cuenta(['falta'])], ['madre', 'Solo de Madre', cuenta(['madre', 'madre-falta'])], ['tatanka', 'Solo de Tatanka', cuenta(['tatanka', 'tatanka-falta'])]].map(function (x) { return '<div class="m-inv-cifra m-inv-' + x[0] + '"><b>' + x[2] + '</b><span>' + x[1] + '</span></div>'; }).join('') + '</div>' +
      '<p>' + total + ' funciones en total. De las de un solo entorno, ' + cuenta(['madre-falta', 'tatanka-falta']) + ' todavía no están en el manual.</p>';
    INV.forEach(function (g) {
      h += '<h2>' + esc(g[0]) + '</h2><div class="tabla-marco" style="width:100%"><table class="tabla m-inv"><thead><tr><th>Función</th><th>En el manual</th><th>En Madre</th><th>En Tatanka (nexoTTK)</th><th>Estado</th></tr></thead><tbody>' +
        g[1].map(function (r) { var e = ESTADO[r[4]]; return '<tr><td><b>' + esc(r[0]) + '</b></td><td>' + esc(r[1]) + '</td><td>' + esc(r[2]) + '</td><td>' + esc(r[3]) + '</td><td><span class="m-inv-estado m-inv-' + r[4].split('-')[0] + '">' + esc(e[0]) + '</span><br><small>' + esc(e[1]) + '</small></td></tr>'; }).join('') + '</tbody></table></div>';
    });
    return h + '<h2>Lo siguiente</h2><ol><li>Hecho el 30-11-2026: comparadas y decididas una a una las 14 piezas (Frankie). Las que quedan «cada web la suya» (portada, título de apartado y cabecera de ficha) van como propias de cada entorno.</li><li>Definir la versión común de cada una, con sus opciones y estados.</li><li>Marcar qué pieza actual sustituye cada una y cuáles faltan.</li><li>Ponerlo en el manual y en GitHub con ejemplos completos que permitan comprobar que todo queda igual.</li></ol>';
  } };

  completo('ejtexto', 'Una página de texto', 'La página de texto común, la de Tatanka (Frankie, 30-11-2026), también para las normas e instrucciones de Madre: la ruta arriba, el menú de las páginas a la izquierda en tres columnas y el texto en una caja de nueve con su título. En el móvil, el menú pasa arriba.',
    '<nav class="miga"><a href="#ejtexto">Inicio</a><a href="#ejtexto">Legal</a><span>Aviso legal</span></nav><div class="reticula"><nav class="texto-menu col-3"><h2>Nuestra empresa</h2><a href="#ejtexto">Sobre nosotros</a><a href="#ejtexto">Precios y planes</a><h2>Legal</h2><a href="#ejtexto">Condiciones generales</a><a href="#ejtexto">Política de privacidad</a><a href="#ejtexto" aria-current="page">Aviso legal</a></nav><article class="texto-caja col-9"><h1 class="titulo-pagina">Aviso legal</h1><p>CONFIRMSIGN, SL, responsable del sitio web, pone a disposición de los usuarios el presente documento para dar cumplimiento a la Ley 34/2002 de Servicios de la Sociedad de la Información.</p><p>Toda persona que acceda a este sitio web asume el papel de usuario.</p></article></div>',
    'miga, menú de las páginas (texto-menu, col-3), caja de texto (texto-caja, col-9) con título de página');
  var orden = ['inicio', 'inventario', 'cambios', 'colorcomp', 'graficas', 'tipografia', 'reticula', 'espacios', 'radios', 'sombras', 'boton', 'icono', 'campo', 'buscador', 'casilla', 'chip', 'opciones', 'menu', 'pestana', 'acento', 'carrusel', 'tarjeta', 'tabla', 'ventana', 'aviso', 'seccion', 'ultimos', 'tarjetaficha', 'indice', 'apartado', 'cuadrodatos', 'volver', 'cabecera', 'portada', 'portadatatanka', 'titulo', 'titulobloque', 'cabeceraficha', 'pie', 'ejficha', 'ejformulario', 'ejlistado', 'ejtexto'];
  var menu = document.getElementById('m-menu'), pagina = document.getElementById('m-pagina');

  function pintaMenu(actual) {
    var g = '', h = '';
    orden.forEach(function (k) { if (P[k].grupo !== g) { g = P[k].grupo; h += '<h2>' + esc(g) + '</h2>'; } h += '<a href="#' + k + '"' + (k === actual ? ' aria-current="page"' : '') + '>' + esc(P[k].titulo) + '</a>'; });
    menu.innerHTML = '<input class="campo m-buscar" type="search" placeholder="Buscar en el manual" aria-label="Buscar en el manual">' + h;
    var b = menu.querySelector('.m-buscar'); b.value = busca; b.addEventListener('input', function () { busca = b.value; filtra(); }); filtra();
  }
  var busca = '';
  function filtra() {
    var q = busca.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    var as = menu.querySelectorAll('a'); var grupos = menu.querySelectorAll('h2');
    for (var i = 0; i < as.length; i++) { var k = as[i].getAttribute('href').slice(1); var t = (P[k].titulo + ' ' + P[k].grupo + ' ' + k).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); as[i].hidden = q && t.indexOf(q) < 0; }
    for (var j = 0; j < grupos.length; j++) { var n = grupos[j].nextElementSibling, alguno = false; while (n && n.tagName === 'A') { if (!n.hidden) { alguno = true; } n = n.nextElementSibling; } grupos[j].hidden = !alguno; }
  }
  /* Modo «solo» (25-11-2026): ?solo=1 enseña un apartado sin cabecera ni índice, para verlo dentro de otra web (Madre lo usa en su Manual de diseño). */
  var solo = /[?&]solo=1/.test(location.search);
  if (solo) { document.documentElement.classList.add('m-solo'); }
  function ve() {
    var k = (location.hash || '#inicio').slice(1); if (!P[k]) { k = 'inicio'; }
    Array.prototype.forEach.call(document.querySelectorAll('body > .ventana-velo'), function (x) { x.remove(); });
    pintaMenu(k); pagina.innerHTML = P[k].html(); document.title = P[k].titulo + ' · Manual de Confirmsign';
    if (solo) { var ir = pagina.querySelectorAll('a[href^="#"]'); for (var i = 0; i < ir.length; i++) { ir[i].setAttribute('target', '_top'); ir[i].setAttribute('href', location.pathname + ir[i].getAttribute('href')); } }
    menu.classList.remove('abierto'); pagina.focus({ preventScroll: true }); window.scrollTo(0, 0);
    if (k === 'inicio' || k === 'cambios') { cambios(k); }
  }
  /* Versión y cambios: se leen de GitHub en el momento (lo publicado es lo que está en GitHub; la web tarda hasta 5 minutos en ponerse al día). */
  var CAMBIOS = null;
  function cambios(k) {
    function pinta() {
      var v = document.getElementById('m-version'), c = document.getElementById('m-cambios');
      if (!CAMBIOS || !CAMBIOS.length) { if (v) { v.textContent = 'Versión vigente: no se ha podido leer ahora de GitHub.'; } if (c) { c.textContent = 'No se han podido leer ahora los cambios de GitHub.'; } return; }
      var f = function (d) { return new Date(d).toLocaleString('es-ES', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' }); };
      var t = function (m) { return m.split('\n')[0]; };
      if (v) { v.innerHTML = '<b>Versión vigente:</b> ' + esc(CAMBIOS[0].sha.slice(0, 7)) + ' · ' + esc(f(CAMBIOS[0].commit.author.date)) + ' · ' + esc(t(CAMBIOS[0].commit.message)) + ' · <a href="#cambios">Ver los cambios</a>'; }
      if (c) { c.innerHTML = '<div class="tabla-marco" style="width:100%"><table class="tabla"><thead><tr><th>Fecha</th><th>Qué cambió</th><th>Versión</th></tr></thead><tbody>' + CAMBIOS.map(function (x) { return '<tr><td style="white-space:nowrap">' + esc(f(x.commit.author.date)) + '</td><td>' + esc(t(x.commit.message)) + '</td><td><a href="' + esc(x.html_url) + '" target="_blank" rel="noopener">' + esc(x.sha.slice(0, 7)) + '</a></td></tr>'; }).join('') + '</tbody></table></div>'; }
    }
    if (CAMBIOS) { pinta(); return; }
    fetch('https://api.github.com/repos/frankie-cmyk/cfs-publico/commits?path=manual&per_page=20').then(function (r) { return r.ok ? r.json() : []; }).then(function (d) { CAMBIOS = Array.isArray(d) ? d : []; pinta(); }).catch(function () { CAMBIOS = []; pinta(); });
  }
  document.addEventListener('click', function (e) {
    var cp = e.target.closest('.m-copiar');
    if (cp) { var pre = cp.parentNode.querySelector('pre'); var hecho = function () { cp.textContent = 'Copiado'; setTimeout(function () { cp.textContent = 'Copiar el código'; }, 1500); }; if (navigator.clipboard) { navigator.clipboard.writeText(pre.textContent).then(hecho, function () {}); } return; }
    var vb = e.target.closest('[data-vista]');
    if (vb) { var cual = vb.getAttribute('data-vista'); pagina.querySelectorAll('[data-vista]').forEach(function (x) { x.classList.toggle('chip-elegida', x === vb); }); pagina.querySelectorAll('[data-pantalla]').forEach(function (x) { x.hidden = x.getAttribute('data-pantalla') !== cual; }); }
  });
  document.querySelector('.m-menu-boton').addEventListener('click', function () { var a = menu.classList.toggle('abierto'); this.setAttribute('aria-expanded', a ? 'true' : 'false'); });
  window.addEventListener('hashchange', ve);
  if (document.readyState === 'complete') { ve(); } else { window.addEventListener('load', ve); }
})();
