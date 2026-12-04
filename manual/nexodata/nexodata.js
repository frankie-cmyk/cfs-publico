/* nexoDATA · la hoja del cfsData (Claude 03-12-2026, Frankie: «empezamos», 21:39).
 * Pinta una hoja A4 del cfsData con el diseño nuevo, igual al píxel que el Sketch cfsData_26 V1.0 (MKT_Drop/90_cfsData):
 *   - la línea corporativa aprobada el 03-12-2026 (banda lateral, cabecera y pie), las mismas medidas que hoja-vacia.html;
 *   - encima, los bloques del contenido según los vamos haciendo (de momento, «Cabecera del certificado», lámina 1.0).
 * Los datos de cada caso los pone la página (window.cfsNexoData); los de envíos reales viven solo en Madre, nunca aquí.
 * Medidas en puntos (pt) de la hoja A4 (595,28 × 841,89). Todo en noche 800, letra Poppins: etiquetas en normal, datos en negrita.
 * Volver atrás: quitar este archivo y el fragmento de nexoDATA de Madre. */
(function () {
  var QR = '<svg viewBox="0 0 29 29" shape-rendering="crispEdges"><path d="M0 0h1v1h-1zM1 0h1v1h-1zM2 0h1v1h-1zM3 0h1v1h-1zM4 0h1v1h-1zM5 0h1v1h-1zM6 0h1v1h-1zM9 0h1v1h-1zM11 0h1v1h-1zM12 0h1v1h-1zM13 0h1v1h-1zM16 0h1v1h-1zM19 0h1v1h-1zM22 0h1v1h-1zM23 0h1v1h-1zM24 0h1v1h-1zM25 0h1v1h-1zM26 0h1v1h-1zM27 0h1v1h-1zM28 0h1v1h-1zM0 1h1v1h-1zM6 1h1v1h-1zM10 1h1v1h-1zM12 1h1v1h-1zM13 1h1v1h-1zM14 1h1v1h-1zM15 1h1v1h-1zM20 1h1v1h-1zM22 1h1v1h-1zM28 1h1v1h-1zM0 2h1v1h-1zM2 2h1v1h-1zM3 2h1v1h-1zM4 2h1v1h-1zM6 2h1v1h-1zM9 2h1v1h-1zM10 2h1v1h-1zM12 2h1v1h-1zM13 2h1v1h-1zM16 2h1v1h-1zM17 2h1v1h-1zM20 2h1v1h-1zM22 2h1v1h-1zM24 2h1v1h-1zM25 2h1v1h-1zM26 2h1v1h-1zM28 2h1v1h-1zM0 3h1v1h-1zM2 3h1v1h-1zM3 3h1v1h-1zM4 3h1v1h-1zM6 3h1v1h-1zM9 3h1v1h-1zM10 3h1v1h-1zM12 3h1v1h-1zM13 3h1v1h-1zM14 3h1v1h-1zM15 3h1v1h-1zM18 3h1v1h-1zM22 3h1v1h-1zM24 3h1v1h-1zM25 3h1v1h-1zM26 3h1v1h-1zM28 3h1v1h-1zM0 4h1v1h-1zM2 4h1v1h-1zM3 4h1v1h-1zM4 4h1v1h-1zM6 4h1v1h-1zM10 4h1v1h-1zM13 4h1v1h-1zM14 4h1v1h-1zM16 4h1v1h-1zM17 4h1v1h-1zM18 4h1v1h-1zM22 4h1v1h-1zM24 4h1v1h-1zM25 4h1v1h-1zM26 4h1v1h-1zM28 4h1v1h-1zM0 5h1v1h-1zM6 5h1v1h-1zM8 5h1v1h-1zM9 5h1v1h-1zM13 5h1v1h-1zM14 5h1v1h-1zM19 5h1v1h-1zM20 5h1v1h-1zM22 5h1v1h-1zM28 5h1v1h-1zM0 6h1v1h-1zM1 6h1v1h-1zM2 6h1v1h-1zM3 6h1v1h-1zM4 6h1v1h-1zM5 6h1v1h-1zM6 6h1v1h-1zM8 6h1v1h-1zM10 6h1v1h-1zM12 6h1v1h-1zM14 6h1v1h-1zM16 6h1v1h-1zM18 6h1v1h-1zM20 6h1v1h-1zM22 6h1v1h-1zM23 6h1v1h-1zM24 6h1v1h-1zM25 6h1v1h-1zM26 6h1v1h-1zM27 6h1v1h-1zM28 6h1v1h-1zM9 7h1v1h-1zM14 7h1v1h-1zM17 7h1v1h-1zM18 7h1v1h-1zM19 7h1v1h-1zM0 8h1v1h-1zM3 8h1v1h-1zM5 8h1v1h-1zM6 8h1v1h-1zM8 8h1v1h-1zM9 8h1v1h-1zM10 8h1v1h-1zM15 8h1v1h-1zM20 8h1v1h-1zM21 8h1v1h-1zM23 8h1v1h-1zM1 9h1v1h-1zM3 9h1v1h-1zM4 9h1v1h-1zM5 9h1v1h-1zM7 9h1v1h-1zM8 9h1v1h-1zM10 9h1v1h-1zM14 9h1v1h-1zM15 9h1v1h-1zM17 9h1v1h-1zM20 9h1v1h-1zM21 9h1v1h-1zM22 9h1v1h-1zM25 9h1v1h-1zM28 9h1v1h-1zM0 10h1v1h-1zM1 10h1v1h-1zM2 10h1v1h-1zM3 10h1v1h-1zM6 10h1v1h-1zM8 10h1v1h-1zM12 10h1v1h-1zM16 10h1v1h-1zM17 10h1v1h-1zM19 10h1v1h-1zM21 10h1v1h-1zM23 10h1v1h-1zM24 10h1v1h-1zM25 10h1v1h-1zM26 10h1v1h-1zM27 10h1v1h-1zM0 11h1v1h-1zM1 11h1v1h-1zM2 11h1v1h-1zM4 11h1v1h-1zM10 11h1v1h-1zM11 11h1v1h-1zM12 11h1v1h-1zM14 11h1v1h-1zM15 11h1v1h-1zM18 11h1v1h-1zM19 11h1v1h-1zM20 11h1v1h-1zM21 11h1v1h-1zM22 11h1v1h-1zM24 11h1v1h-1zM26 11h1v1h-1zM27 11h1v1h-1zM2 12h1v1h-1zM6 12h1v1h-1zM7 12h1v1h-1zM11 12h1v1h-1zM16 12h1v1h-1zM17 12h1v1h-1zM19 12h1v1h-1zM20 12h1v1h-1zM21 12h1v1h-1zM22 12h1v1h-1zM25 12h1v1h-1zM27 12h1v1h-1zM28 12h1v1h-1zM1 13h1v1h-1zM2 13h1v1h-1zM4 13h1v1h-1zM8 13h1v1h-1zM9 13h1v1h-1zM11 13h1v1h-1zM15 13h1v1h-1zM19 13h1v1h-1zM20 13h1v1h-1zM0 14h1v1h-1zM4 14h1v1h-1zM5 14h1v1h-1zM6 14h1v1h-1zM7 14h1v1h-1zM8 14h1v1h-1zM12 14h1v1h-1zM15 14h1v1h-1zM16 14h1v1h-1zM23 14h1v1h-1zM25 14h1v1h-1zM26 14h1v1h-1zM27 14h1v1h-1zM28 14h1v1h-1zM0 15h1v1h-1zM1 15h1v1h-1zM7 15h1v1h-1zM13 15h1v1h-1zM14 15h1v1h-1zM16 15h1v1h-1zM17 15h1v1h-1zM20 15h1v1h-1zM23 15h1v1h-1zM25 15h1v1h-1zM27 15h1v1h-1zM0 16h1v1h-1zM1 16h1v1h-1zM3 16h1v1h-1zM4 16h1v1h-1zM5 16h1v1h-1zM6 16h1v1h-1zM7 16h1v1h-1zM8 16h1v1h-1zM10 16h1v1h-1zM12 16h1v1h-1zM13 16h1v1h-1zM14 16h1v1h-1zM15 16h1v1h-1zM16 16h1v1h-1zM17 16h1v1h-1zM18 16h1v1h-1zM19 16h1v1h-1zM20 16h1v1h-1zM23 16h1v1h-1zM27 16h1v1h-1zM1 17h1v1h-1zM3 17h1v1h-1zM4 17h1v1h-1zM5 17h1v1h-1zM9 17h1v1h-1zM10 17h1v1h-1zM11 17h1v1h-1zM15 17h1v1h-1zM17 17h1v1h-1zM21 17h1v1h-1zM22 17h1v1h-1zM23 17h1v1h-1zM25 17h1v1h-1zM28 17h1v1h-1zM0 18h1v1h-1zM6 18h1v1h-1zM10 18h1v1h-1zM13 18h1v1h-1zM17 18h1v1h-1zM20 18h1v1h-1zM21 18h1v1h-1zM23 18h1v1h-1zM24 18h1v1h-1zM27 18h1v1h-1zM28 18h1v1h-1zM4 19h1v1h-1zM5 19h1v1h-1zM9 19h1v1h-1zM10 19h1v1h-1zM11 19h1v1h-1zM13 19h1v1h-1zM15 19h1v1h-1zM16 19h1v1h-1zM17 19h1v1h-1zM19 19h1v1h-1zM20 19h1v1h-1zM21 19h1v1h-1zM27 19h1v1h-1zM28 19h1v1h-1zM0 20h1v1h-1zM3 20h1v1h-1zM4 20h1v1h-1zM6 20h1v1h-1zM7 20h1v1h-1zM8 20h1v1h-1zM14 20h1v1h-1zM16 20h1v1h-1zM19 20h1v1h-1zM20 20h1v1h-1zM21 20h1v1h-1zM22 20h1v1h-1zM23 20h1v1h-1zM24 20h1v1h-1zM26 20h1v1h-1zM8 21h1v1h-1zM9 21h1v1h-1zM10 21h1v1h-1zM13 21h1v1h-1zM15 21h1v1h-1zM16 21h1v1h-1zM17 21h1v1h-1zM19 21h1v1h-1zM20 21h1v1h-1zM24 21h1v1h-1zM26 21h1v1h-1zM27 21h1v1h-1zM28 21h1v1h-1zM0 22h1v1h-1zM1 22h1v1h-1zM2 22h1v1h-1zM3 22h1v1h-1zM4 22h1v1h-1zM5 22h1v1h-1zM6 22h1v1h-1zM9 22h1v1h-1zM10 22h1v1h-1zM12 22h1v1h-1zM13 22h1v1h-1zM14 22h1v1h-1zM15 22h1v1h-1zM17 22h1v1h-1zM18 22h1v1h-1zM20 22h1v1h-1zM22 22h1v1h-1zM24 22h1v1h-1zM27 22h1v1h-1zM0 23h1v1h-1zM6 23h1v1h-1zM8 23h1v1h-1zM11 23h1v1h-1zM12 23h1v1h-1zM13 23h1v1h-1zM16 23h1v1h-1zM18 23h1v1h-1zM20 23h1v1h-1zM24 23h1v1h-1zM25 23h1v1h-1zM26 23h1v1h-1zM27 23h1v1h-1zM28 23h1v1h-1zM0 24h1v1h-1zM2 24h1v1h-1zM3 24h1v1h-1zM4 24h1v1h-1zM6 24h1v1h-1zM9 24h1v1h-1zM14 24h1v1h-1zM15 24h1v1h-1zM16 24h1v1h-1zM17 24h1v1h-1zM20 24h1v1h-1zM21 24h1v1h-1zM22 24h1v1h-1zM23 24h1v1h-1zM24 24h1v1h-1zM27 24h1v1h-1zM0 25h1v1h-1zM2 25h1v1h-1zM3 25h1v1h-1zM4 25h1v1h-1zM6 25h1v1h-1zM8 25h1v1h-1zM9 25h1v1h-1zM11 25h1v1h-1zM12 25h1v1h-1zM14 25h1v1h-1zM15 25h1v1h-1zM16 25h1v1h-1zM19 25h1v1h-1zM20 25h1v1h-1zM22 25h1v1h-1zM23 25h1v1h-1zM24 25h1v1h-1zM25 25h1v1h-1zM26 25h1v1h-1zM28 25h1v1h-1zM0 26h1v1h-1zM2 26h1v1h-1zM3 26h1v1h-1zM4 26h1v1h-1zM6 26h1v1h-1zM10 26h1v1h-1zM12 26h1v1h-1zM13 26h1v1h-1zM19 26h1v1h-1zM20 26h1v1h-1zM24 26h1v1h-1zM25 26h1v1h-1zM26 26h1v1h-1zM28 26h1v1h-1zM0 27h1v1h-1zM6 27h1v1h-1zM9 27h1v1h-1zM11 27h1v1h-1zM12 27h1v1h-1zM15 27h1v1h-1zM16 27h1v1h-1zM17 27h1v1h-1zM18 27h1v1h-1zM19 27h1v1h-1zM20 27h1v1h-1zM21 27h1v1h-1zM23 27h1v1h-1zM24 27h1v1h-1zM27 27h1v1h-1zM0 28h1v1h-1zM1 28h1v1h-1zM2 28h1v1h-1zM3 28h1v1h-1zM4 28h1v1h-1zM5 28h1v1h-1zM6 28h1v1h-1zM8 28h1v1h-1zM12 28h1v1h-1zM13 28h1v1h-1zM14 28h1v1h-1zM15 28h1v1h-1zM17 28h1v1h-1zM20 28h1v1h-1zM21 28h1v1h-1zM22 28h1v1h-1zM23 28h1v1h-1zM24 28h1v1h-1zM27 28h1v1h-1z" fill="currentColor"/></svg>';
  var LEGAL = 'Confirmsign S.L. presta servicios de registro y custodia de evidencia electrónica generados de las transacciones realizadas de acuerdo al contrato entre Confirmsign S.L. y el emisor. Este documento es propiedad de las partes implicadas y de Confirmsign S.L. - Ver al final del documento.';
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  /* Barras decorativas (código de barras simulado), las mismas que salen del generador de la hoja aprobada: SHA-256 del cfsCode. */
  var barras = function (dig, largo) {
    var y = 0, i = 0, out = [];
    while (y < largo) {
      var t = [0.6, 1, 1.6, 2.4][dig[i % 32] % 4], g = [0.8, 1.2, 2][dig[(i + 7) % 32] % 3];
      if (y + t > largo) { break; }
      out.push('<rect x="0" y="' + y.toFixed(2) + '" width="8.7" height="' + t.toFixed(2) + '"/>'); y += t + g; i++;
    }
    return '<svg class="barras" viewBox="0 0 8.7 ' + largo.toFixed(2) + '" style="height:' + largo.toFixed(2) + 'pt" fill="currentColor">' + out.join('') + '</svg>';
  };
  var sha = function (s) { return crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)).then(function (b) { return new Uint8Array(b); }); };
  var vectores = {};
  var trae = function (u) { if (!vectores[u]) { vectores[u] = fetch(u).then(function (r) { return r.ok ? r.text() : ''; }).then(function (t) { return t.slice(t.indexOf('<svg')); }); } return vectores[u]; };

  /* Bloque 1.0 · Cabecera del certificado (lámina 1.0 del Sketch; propuesta, sin aprobar). */
  var cabecera = function (d) {
    if (!d.cabecera) { return ''; }
    var c = d.cabecera;
    return '<div class="a nd-cab" data-bloque="Cabecera del certificado">Certificado de comunicaciones otorgado por Confirmsign S.L. - ID: <b>' + esc(d.cfs) + '</b>.<br>' +
      'Solicitado por <b>' + esc(c.solicitado) + '</b> el <b>' + esc(c.fecha) + '</b> a las <b>' + esc(c.horaES) + ' ES / ' + esc(c.horaGMT) + ' GMT</b></div>' +
      '<div class="a nd-filete" style="left:170.26pt;top:126.74pt;width:382.89pt"></div>';
  };

  /* Guías de la hoja (03-12-2026, Frankie: «exponer los márgenes»). Solo en pantalla. Cada clase de hoja lleva las suyas, medidas a tamaño real en el manual de 2024:
   * - todas las hojas (láminas 0.0 y 0.1): márgenes de impresión, siempre presentes porque son el área de impresión (Frankie, 03-12-2026 22:38), arriba 17,2 · derecha 17,98 · abajo 42,39 · izquierda 18,7 pt;
   * - además, en la hoja de contenido (lámina 3.1): márgenes de contenido embebido (izquierda 74,32 pt, derecha al borde de la hoja), cabecera del emisor de 51,83 a 112,48 pt
   *   y pie del emisor de 722,74 a 784,15 pt. 03-12-2026 22:40: fuera la «zona de contenido» inventada (Frankie: «estás inventando cosas»). */
  var guias = function (d) {
    var impresion = '<div class="nd-guia nd-guia-impresion" style="left:18.7pt;top:17.2pt;width:558.6pt;height:782.3pt"><span>Margen de impresión</span></div>';
    if ('contenido' === d.tipo) {
      return impresion + '<div class="nd-guia" style="left:74.32pt;top:51.83pt;right:0;height:60.65pt"><span>Cabecera del emisor</span></div>' +
        '<div class="nd-guia" style="left:74.32pt;top:722.74pt;right:0;height:61.41pt"><span>Pie del emisor</span></div>' +
        '<div class="nd-guia nd-guia-lateral" style="left:74.32pt;top:0;right:0;bottom:0"><span>Márgenes de contenido embebido</span></div>';
    }
    return impresion;
  };
  /* 0.2 · Texto natural del emisor (lámina 1.0/1.1 del manual de 2024): párrafo en lenguaje natural con los datos del emisor y del remitente.
   * Medidas del manual a tamaño real: x 170,14; primera línea base 139,75; interlínea 9,6; Proxima Nova 8 pt = Poppins 7,24 pt; etiquetas normal, datos negrita.
   * Solo los canales que tenga el envío (correo, SMS, postal). */
  var emisor = function (d) {
    if (!d.emisor) { return ''; }
    var e = d.emisor, b = function (x) { return '<b>' + esc(x) + '</b>'; }, c = [];
    if (e.email) { c.push('por canal SMTP desde el email: ' + b(e.email)); }
    if (e.telefono) { c.push('por canal SMS desde el teléfono: ' + b(e.telefono)); }
    if (e.postal) { c.push('por canal postal con la dirección remitente: ' + b(e.postal)); }
    var canales = c.length > 1 ? c.slice(0, -1).join(', ') + ', y ' + c[c.length - 1] : (c[0] || '');
    return '<div class="a nd-emisor" data-bloque="Texto natural del emisor">El presente documento <b>certifica</b> que el usuario registrado en <b>Confirmsign</b> como ' + b(e.usuario) +
      (e.empresa ? ' en nombre de ' + b(e.empresa) : '') + ' con ' + b('CIF/NIE ' + e.cif) + ', ha solicitado el ' + b(e.fecha) + ' a las ' + b(e.hora + ' - (' + e.horaGMT + ' GMT)') +
      ' que se realice una comunicación <b>con evidencia electrónica a través del sistema Confirmsign</b> ' + canales + '.</div>';
  };
  /* 0.3 · Texto natural del destinatario (lámina 1.0/1.1): a quién y por qué direcciones se ha pedido comunicar.
   * Medidas del manual: x 170,14; primera línea base 206,95; interlínea 9,6; Poppins 7,24. Solo los canales que tenga el envío. */
  var destino = function (d) {
    if (!d.destino) { return ''; }
    var e = d.destino, b = function (x) { return '<b>' + esc(x) + '</b>'; }, c = [];
    if (e.email) { c.push('al email: ' + b(e.email)); }
    if (e.telefono) { c.push('al SMS: ' + b(e.telefono)); }
    if (e.postal) { c.push('a la dirección postal: ' + b(e.postal)); }
    var canales = c.length > 1 ? c.slice(0, -1).join(', ') + ', y ' + c[c.length - 1] : (c[0] || '');
    return '<div class="a nd-destino" data-bloque="Texto natural del destinatario">Indica que se comunique <b>el mismo contenido</b> ' + canales + '.</div>';
  };
  /* 0.4 · Resguardo de imposición (lámina 1.0/1.1): momento en que el emisor deposita la orden.
   * Medidas del manual: raya de 1 pt de x 170,14 a 559,74 en y 223,96; texto en x 183,45, bases 232,19 y 240,59 (Proxima Nova 7 pt = Poppins 6,34 pt, interlínea 8,4);
   * raya de 0,5 pt de x 183,45 a 541,05 en y 248,95. El título va en mayúsculas y negrita; etiquetas en normal y datos en negrita. */
  var imposicion = function (d) {
    if (!d.imposicion) { return ''; }
    var e = d.imposicion, b = function (x) { return '<b>' + esc(x) + '</b>'; };
    return '<div class="a nd-raya-gruesa" style="left:170.14pt;top:223.46pt;width:389.6pt"></div>' +
      '<div class="a nd-resguardo" data-bloque="Resguardo de imposición"><b>RESGUARDO DE IMPOSICIÓN:</b> ' + b(e.fecha + ' ' + e.hora + ' - (' + e.horaGMT + ' GMT)') + '<br>' +
      'IP: ' + b(e.ip + ' - ') + 'Sistema Operativo: ' + b(e.so + ' - ') + 'Navegador: ' + b(e.navegador) + (e.dispositivo ? ' - Dispositivo: ' + b(e.dispositivo) : '') + '</div>' +
      '<div class="a nd-raya-fina" style="left:183.45pt;top:248.7pt;width:357.6pt"></div>';
  };
  /* 0.5 · Paquete de canal (lámina 1.1, caso mínimo: correo): asunto y resguardo de la intervención del canal.
   * Medidas del manual: «Asunto email:» Proxima 7 pt (Poppins 6,34) acabando en x 181,7, base 262,74; asunto en negrita Proxima 8 pt (Poppins 7,24), x 183,74 hasta 556,8 (el borde de los demás bloques; con Poppins, hasta 486,73 no cabe en dos líneas), interlínea 9,7;
   * raya de 1 pt de x 170,14 a 559,74 en y 278,58; resguardo en x 183,45, bases 286,8 y 295,2; raya de 0,5 pt de x 183,45 a 541,05 en y 299,92. */
  var paquete = function (d) {
    /* 04-12-2026 (Frankie: «hay más canales y tienen su repercusión en el cfsData»; CAMBIALO 11:29): un paquete por canal (lámina 1.0 del manual),
     * cada uno con su etiqueta («Asunto email:», «Mensaje SMS:»…), lo enviado, raya de 1 pt y sus resguardos (la primera intervención y la última), cada uno con su raya fina.
     * Con datos reales los bloques se empujan unos a otros (ver flujo() más abajo). Sin IP en el resguardo, solo sale la primera línea: no se inventa nada. */
    var ps = d.paquetes || (d.paquete ? [{ etiqueta: d.paquete.etiqueta, asunto: d.paquete.asunto, resguardos: [d.paquete] }] : []);
    var b = function (x) { return '<b>' + esc(x) + '</b>'; }, o = '';
    ps.forEach(function (p, i) {
      o += '<div class="a nd-asunto-etq" data-flujo="etq" data-p="' + i + '">' + esc(p.etiqueta) + '</div>' +
        '<div class="a nd-asunto" data-flujo="asunto" data-p="' + i + '"' + (i ? '' : ' data-bloque="Paquete de canal"') + '>' + esc(p.asunto) + '</div>' +
        '<div class="a nd-raya-gruesa" data-flujo="raya" data-p="' + i + '" style="left:170.14pt;top:278.08pt;width:389.6pt"></div>';
      (p.resguardos || []).forEach(function (e) {
        o += '<div class="a nd-resguardo" data-flujo="resg" data-p="' + i + '" style="top:280.39pt"><b>' + esc(e.titulo) + (e.fecha ? ':</b> ' + b(e.fecha + ' ' + e.hora + ' - (' + e.horaGMT + ' GMT)') : '</b>') + /* 16:37: el resguardo postal no lleva fecha propia (cfsData postal de MRW). */
          (e.ip ? '<br>IP: ' + b(e.ip + ' - ') + 'Sistema Operativo: ' + b(e.so + ' - ') + 'Navegador: ' + b(e.navegador || '') + (e.dispositivo ? ' - Dispositivo: ' + b(e.dispositivo) : '') : '') +
          (e.origen ? '<br>Lo registra: ' + b(e.origen) : '') + /* 16:30: resguardos automáticos o del postal (Dove, Confirmsign, centro de impresión, compañía postal). */
          (e.textos || []).map(function (x) { return '<br>' + esc(x[0]) + ': ' + b(x[1]); }).join('') + '</div>' + /* 15:45: textos de los botones de una respuesta, como el bloque «Conformidad» del cfsData antiguo. */
          '<div class="a nd-raya-fina" data-flujo="fina" data-p="' + i + '" style="left:183.45pt;top:299.67pt;width:357.6pt"></div>';
      });
    });
    return o;
  };
  /* Flujo (04-12-2026): coloca los bloques uno detrás de otro con los mismos espacios que la lámina 1.1 aprobada, midiendo lo que ocupa cada texto.
   * Con los datos del manual da exactamente las posiciones aprobadas. Medidas en pt (1 px = 0,75 pt). */
  var flujo = function (el) {
    var q = function (s) { return el.querySelector(s); }, h = function (e) { return e.getBoundingClientRect().height * 0.75 / (el.getBoundingClientRect().width / el.offsetWidth || 1); }, pon = function (e, y) { e.style.top = y.toFixed(2) + 'pt'; };
    var em = q('.nd-emisor'), de = q('.nd-destino');
    if (!em) { return; }
    var y = 132.42 + h(em);
    if (de) { pon(de, y + 9.6); y = y + 9.6 + h(de); }
    var imp = q('.nd-resguardo:not([data-flujo])');
    if (!imp) { return; }
    var rg = imp.previousElementSibling, rf = imp.nextElementSibling;
    pon(rg, y + 4.64); pon(imp, y + 6.96); pon(rf, y + 6.96 + h(imp) + 6.12); y = y + 6.96 + h(imp) + 6.12;
    var ultima = y;
    el.querySelectorAll('[data-flujo="asunto"]').forEach(function (as) {
      var i = as.dataset.p, etq = q('[data-flujo="etq"][data-p="' + i + '"]'), raya = q('[data-flujo="raya"][data-p="' + i + '"]');
      pon(as, y + 6.66); pon(etq, y + 7.63); y = y + 6.66 + h(as) + 3.32; pon(raya, y);
      el.querySelectorAll('[data-flujo="resg"][data-p="' + i + '"]').forEach(function (r) {
        pon(r, y + 2.31); y = y + 2.31 + h(r) + 2.48; pon(r.nextElementSibling, y);
      });
      ultima = y;
    });
    var dv = ultima - 299.67;
    if (Math.abs(dv) > 0.01) { el.querySelectorAll('.nd-vinc-frase,.nd-vinc-fecha,.nd-vinc-trama,.nd-vinc-sello,.nd-vinc-estado').forEach(function (e) { pon(e, parseFloat(getComputedStyle(e).top) * 0.75 + dv); }); }
    /* 0.8: el reflejo del aviso va debajo de la trama del estado vinculante (manual: la frase en y 391, 19 pt bajo la trama, que acaba en 372,55). */
    var av = q('.nd-aviso'); if (av) { pon(av, 372.55 + dv + 17.5); }
  };
  /* 0.6 · Resultado último estado vinculante (lámina 1.1). Medidas del manual: frase en x 183,47, base 312,45 (Poppins 7,24);
   * caja de fecha de x 182,69 a 546,53 y de y 321,77 a 333,86 (raya 0,25), texto en x 189, base 329,74 (Proxima 6 = Poppins 5,44);
   * trama en vector (trama-vinculante.svg, del manual) de x 60,46 a 550,87 y de y 339,55 a 372,55; sello de la identidad nueva con sus laureles donde van los del manual (x 85,13 a 167,99, y 322,82 a 385,99): ancho 79,95, en x 100,7, y 320,6 (sus textos laterales de x 101 a 179, como el sello del manual, llenando el hueco de la trama); «Fecha:» en seminegrita y el dato en cursiva, como el manual;
   * píldora negra de x 217,3 a 523,88 y de y 347,23 a 365,97, con el estado en negrita blanca (Proxima 8 = Poppins 7,24), base 359,35. Etiquetas en normal y datos en negrita. */
  var vinculante = function (d, trama, sello) {
    if (!d.vinculante) { return ''; }
    var e = d.vinculante;
    return '<div class="a nd-vinc-frase">' + esc(e.frase) + '</div>' +
      '<div class="a nd-vinc-fecha"><b>Fecha:</b> <i>' + esc(e.fecha) + '</i></div>' +
      '<div class="a nd-vinc-trama">' + trama + '</div>' +
      '<div class="a nd-vinc-sello">' + sello + '</div>' +
      '<div class="a nd-vinc-estado" data-bloque="Último estado vinculante">' + esc(e.estado) + '</div>';
  };
  /* 0.8 · Reflejo del aviso (lámina 1.1 del manual de 2024; 04-12-2026, Frankie: «toma como referencia esta captura y usa los datos reales de un envío»;
   * «tiene que salir lo mismo que cabecera y pie corporativo de la hoja de carta»; «usa HELLO»; el SMS en su globito, como el manual).
   * Solo hay aviso en el eMail certificado y en el SMS: el eMail registrado lleva el contenido en el propio correo.
   * Email: la frase y un recuadro con el aviso tal como se envió: cabecera de la carta, texto, «Para acceder…», botón VER MENSAJE, enlace cortado y pie de la carta.
   * SMS: la frase y el texto del SMS con su enlace cortado, en un globito (vector). Sale debajo del estado vinculante. */
  var aviso = function (d) {
    var a = d.aviso, s = d.aviso_sms;
    if (!a && !s) { return ''; }
    var b = function (x) { return '<b>' + esc(x) + '</b>'; }, o = '<div class="a nd-aviso" data-bloque="Reflejo del aviso">';
    var dd = d.destino || {}, de = d.emisor || {};
    if (a) {
      var c = a.cabecera || {}, p = a.pie || {};
      o += '<div class="nd-av-grupo"><p class="nd-av-frase">Reflejo del aviso de la notificación que se ha enviado al email: ' + b(dd.email) + ' y que el emisor ' + b(de.email) + ' desde el canal email.</p>' +
        '<div class="nd-av-caja">' +
        (c.img ? '<img class="nd-av-cab" src="' + esc(c.img) + '" alt="">' : '') +
        '<p class="nd-av-txt">' + esc(a.texto) + '</p>' +
        '<p class="nd-av-txt">Para acceder al mensaje pulsa sobre el siguiente botón:</p>' +
        '<span class="nd-av-boton">VER MENSAJE</span>' +
        '<p class="nd-av-txt nd-av-enlace">Si no funciona el botón, copia el enlace correspondiente y pégalo en el navegador.<br>' + esc(a.enlace) + '</p>' +
        ((p.izq || p.img || p.der) ? '<div class="nd-av-pie"><div>' + (p.izq || []).map(function (x) { return x[1] ? b(x[0]) + esc(x[2] || '') : esc(x[0]); }).join('<br>') + '</div>' +
          (p.img ? '<img src="' + esc(p.img) + '" alt="">' : '<div class="nd-av-der">' + (p.der || []).map(esc).join('<br>') + '</div>') + '</div>' : '') +
        '</div></div>';
    }
    if (s) {
      o += '<div class="nd-av-grupo"><p class="nd-av-frase' + (a ? ' nd-av-otra' : '') + '">Reflejo del aviso de la notificación que se ha enviado al SMS: ' + b(dd.telefono) + ' y que el emisor ' + b(de.telefono) + ' desde el canal SMS.</p>' +
        '<div class="nd-av-sms"><svg viewBox="0 0 200 76" preserveAspectRatio="none" aria-hidden="true"><path d="M19 1 H189 Q199 1 199 11 V64 Q199 74 189 74 H24 Q19 74 15 71.5 Q10 75 1 74.5 Q8 70 9 62 V11 Q9 1 19 1 Z" fill="none" stroke="currentColor" stroke-width=".7" vector-effect="non-scaling-stroke" stroke-linejoin="round"/></svg>' +
        '<p>' + esc(s.texto) + ' ' + esc(s.enlace) + '</p></div></div>'; /* el SMS real sigue el texto con el enlace en la misma línea («…a través de https://…») */
    }
    return o + '</div>';
  };
  /* 3.1 · Texto plano con imágenes o firmas (04-12-2026 18:01, CAMBIALO de Frankie al boceto): en la hoja de contenido, la carta del emisor.
   * Lámina 3.1 del manual de 2024: cabecera del emisor en su franja (y 51,83 a 112,48), pie en la suya (y 722,74 a 784,15) y la carta a escala dentro de los
   * márgenes de contenido (x 74,32 a 577,3): la carta de Fennec mide 600 px y se ajusta a 502,98 pt. La cabecera se ajusta a su franja (82 % del alto). */
  var carta = function (d) {
    var c = d.contenido; if (!c) { return ''; }
    var s = 502.98 / 600, k = s * 4 / 3, o = '', hb = 60.65 * 0.82;
    if (c.cabecera && c.cabecera.img) { o += '<img class="a nd-carta-cab" src="' + esc(c.cabecera.img) + '" alt="" style="left:' + (74.32 + (c.cabecera.x || 0) * s).toFixed(2) + 'pt;top:' + (51.83 + (60.65 - hb) / 2).toFixed(2) + 'pt;height:' + hb.toFixed(2) + 'pt">'; }
    if (c.cuerpo) { o += '<div class="a nd-carta nd-carta-cuerpo" style="left:74.32pt;top:112.48pt;width:600px;transform:scale(' + k.toFixed(4) + ');transform-origin:0 0">' + c.cuerpo + '</div>'; }
    if (c.pie) { o += '<div class="a nd-carta" style="left:74.32pt;top:730.74pt;width:600px;transform:scale(' + k.toFixed(4) + ');transform-origin:0 0">' + c.pie + '</div>'; }
    return o;
  };
  var contenido = function (el, d, tras) {
    if (!d.contenido || 'contenido' === d.tipo || 'sigue' === d.tipo) { return; }
    if (el.parentNode) { el.parentNode.querySelectorAll('.nd-hoja-cont').forEach(function (v) { v.remove(); }); }
    var pg = String(d.pagina || '').split('/'), n = (tras && tras !== el) ? 3 : 2, h = document.createElement('div');
    h.className = 'hoja nd-hoja-cont';
    (tras || el).parentNode.insertBefore(h, (tras || el).nextSibling);
    return window.cfsNexoHoja(h, Object.assign({}, d, { tipo: 'contenido', pagina: (pg.length === 2 ? n + '/' + pg[1] : d.pagina) })).then(function () { return partir(h, d); });
  };
  /* Salto de página del contenido (04-12-2026, lámina 3.1: «una imagen nunca se corta: si no cabe, pasa entera a la página siguiente»).
   * Si un párrafo o una imagen de la carta pasa del final de la zona de contenido (y 722,74; se deja aire hasta 712), pasa entero, con los que le siguen,
   * a otra hoja de contenido con la misma cabecera y el mismo pie de la carta. Se repite hasta que todo cabe. */
  var partir = function (h, d) {
    var cu = h.querySelector('.nd-carta-cuerpo'), w = cu && cu.firstElementChild; if (!w) { return; }
    var esc2 = (h.getBoundingClientRect().width / h.offsetWidth) || 1, top = h.getBoundingClientRect().top, fuera = [];
    [].slice.call(w.children).forEach(function (b, i) { if (fuera.length || (i && (b.getBoundingClientRect().bottom - top) / esc2 * 0.75 > 712)) { fuera.push(b); } });
    if (!fuera.length) { return; }
    var n = document.createElement('div'); n.className = 'hoja nd-hoja-cont';
    h.parentNode.insertBefore(n, h.nextSibling);
    return window.cfsNexoHoja(n, Object.assign({}, d, { tipo: 'contenido', solo: false })).then(function () {
      var cu2 = n.querySelector('.nd-carta-cuerpo'), w2 = w.cloneNode(false);
      fuera.forEach(function (b) { w2.appendChild(b); });
      cu2.innerHTML = ''; cu2.appendChild(w2);
      return partir(n, d);
    });
  };
  /* Numeración (04-12-2026): las hojas se numeran en orden (resumen, la que sigue, las de contenido). El total es el del cfsData real,
   * o el número de hojas si salen más. */
  var numera = function (el, d, ini) {
    var hs = [el], x = el.nextElementSibling;
    while (x && (x.classList.contains('nd-hoja-sigue') || x.classList.contains('nd-hoja-cont'))) { hs.push(x); x = x.nextElementSibling; }
    var pg = String(d.pagina || '').split('/'); if (pg.length !== 2) { return; }
    var t = Math.max(+pg[1] || 0, hs.length + (ini || 1) - 1);
    hs.forEach(function (hh, i) { hh.querySelectorAll('.pag').forEach(function (e) { var s = e.querySelector('span'); if (s && /^Page/.test(e.textContent)) { s.textContent = (i + (ini || 1)) + '/' + t; } }); });
  };
  /* Salto de página (04-12-2026 17:27, Frankie: «¿lo ves tú? ¿sabes cómo resolverlo?»): ningún bloque se parte ni se sale de la hoja.
   * Si un bloque del reflejo del aviso pasa del margen de impresión (y 799,5; se deja aire hasta 790), ese bloque y los siguientes pasan a la página siguiente,
   * que es otra hoja de resumen con la misma línea corporativa, empezando donde empieza el contenido de la primera (y 101,08). */
  var sigue = function (el, d) {
    if ('contenido' === d.tipo || 'sigue' === d.tipo) { return; }
    var vieja = el.parentNode && el.parentNode.querySelector('.nd-hoja-sigue'); if (vieja) { vieja.remove(); }
    var av = el.querySelector('.nd-aviso'); if (!av) { return; }
    var esc2 = (el.getBoundingClientRect().width / el.offsetWidth) || 1, top = el.getBoundingClientRect().top, fuera = [];
    av.querySelectorAll('.nd-av-grupo').forEach(function (g) { if (fuera.length || (g.getBoundingClientRect().bottom - top) / esc2 * 0.75 > 790) { fuera.push(g); } });
    if (!fuera.length) { return; }
    var pg = String(d.pagina || '').split('/'), n2 = document.createElement('div');
    n2.className = 'hoja nd-hoja-sigue';
    el.parentNode.insertBefore(n2, el.nextSibling);
    return window.cfsNexoHoja(n2, Object.assign({}, d, { tipo: 'sigue', pagina: (pg.length === 2 && +pg[0] ? (+pg[0] + 1) + '/' + pg[1] : d.pagina) })).then(function () {
      var c = document.createElement('div'); c.className = 'a nd-aviso'; c.style.top = '101.08pt';
      fuera.forEach(function (g, i) { if (!i) { var f = g.querySelector('.nd-av-otra'); if (f) { f.classList.remove('nd-av-otra'); } } c.appendChild(g); });
      n2.appendChild(c);
      if (!av.querySelector('.nd-av-grupo')) { av.remove(); }
    });
  };
  window.cfsNexoHoja = function (el, d) {
    return Promise.all([sha(d.cfs + 'a'), sha(d.cfs + 'b'), sha(d.cfs + 'c'), sha(d.cfs + 'd'), trae('/manual/marca/logo-confirmsign.svg'), trae('/manual/nexodata/sello-certificacion.svg'), trae('/manual/nexodata/trama-vinculante.svg?v=7eea741')]).then(function (r) {
      var logo = r[4].replace('<svg ', '<svg style="width:140.2pt;height:auto;display:block" '), sello = r[5].replace('<svg ', '<svg style="width:57.2pt;height:auto;display:block" ');
      el.innerHTML =
        /* banda lateral */
        '<div class="a" style="left:32.6pt;top:3.6pt">' + barras(r[0], 19.8) + '</div>' +
        '<div class="a" style="left:23.4pt;top:29.6pt;width:47pt;height:47pt">' + QR + '</div>' +
        '<div class="a pag" style="left:25.2pt;top:77.6pt;font-size:6.84pt;line-height:8.3pt">KEY: <span>' + esc(d.key) + '</span></div>' +
        '<div class="a" style="left:32.6pt;top:95.7pt">' + barras(r[1], 98.8) + '</div>' +
        '<div class="a vertical datos" data-largo="436.5" style="left:32.6pt;top:638.6pt;width:max-content">cfsCode: <span>' + esc(d.cfs) + '</span> <i></i> Name: <span>' + esc(d.nombre) + '</span> <i></i> Download: <span>' + esc(d.descarga) + '</span> <i></i> CRC: <span>' + esc(d.crc || '(pendiente)') + '</span></div>' +
        '<div class="a vertical legal" data-largo="634.1" style="left:24.1pt;top:736.9pt;width:max-content">' + LEGAL + '</div>' +
        '<div class="a" style="left:32.6pt;top:647pt">' + barras(r[2], 100.5) + '</div>' +
        '<div class="a" style="left:8.9pt;top:759.8pt;width:57.2pt">' + sello + '</div>' +
        '<div class="a" style="left:32.6pt;top:821.9pt">' + barras(r[3], 17.8) + '</div>' +
        /* cabecera */
        '<div class="a pag" style="left:75.8pt;top:32pt">Page: <span>' + esc(d.pagina) + '</span></div>' +
        '<div class="a req" style="left:256.7pt;top:32pt">Requested by: <span>' + esc(d.pedido) + '</span></div>' +
        /* Lámina 0.1 del manual: el logo y su lema solo van en las hojas que no son contenido de la transmisión. En las de contenido (láminas 3.x),
         * arriba a la derecha va «You can verify this document on» (6 pt cursiva, x 400,9, y 30,7), como en el pie. */
        ( 'contenido' === d.tipo ? '<div class="a verifica" style="left:400.9pt;top:30.7pt">You can verify this document on: <u>verify.confirmsign.com</u></div>' : '<div class="a" style="left:418.6pt;top:25.8pt;width:140.2pt">' + logo + '</div>' +
        '<div class="a lema" data-ancho="89.7" style="left:469.7pt;top:52.7pt;line-height:1">Truthful transmissions</div>' ) +
        /* pie */
        '<div class="a pag" style="left:75.8pt;top:814.4pt">Page: <span>' + esc(d.pagina) + '</span></div>' +
        '<div class="a req" style="left:256.7pt;top:814.4pt">Requested by: <span>' + esc(d.pedido) + '</span></div>' +
        '<div class="a verifica" style="left:400.9pt;top:815.1pt">You can verify this document on: <u>verify.confirmsign.com</u></div>' +
        /* bloques del contenido */
        ( 'contenido' === d.tipo ? carta(d) : 'sigue' === d.tipo ? '' : cabecera(d) + emisor(d) + destino(d) + imposicion(d) + paquete(d) + vinculante(d, r[6].replace('<svg ', '<svg style="width:100%;height:100%;display:block" '), r[5].replace('<svg ', '<svg style="width:100%;height:auto;display:block" ')) + aviso(d) ) + guias(d);
      return document.fonts.ready.then(function () {
        el.querySelectorAll('[data-largo]').forEach(function (e) { var L = +e.dataset.largo * 96 / 72, f = parseFloat(getComputedStyle(e).fontSize); while (e.scrollWidth > L && f > 3) { f -= 0.1; e.style.fontSize = f + 'px'; } });
        el.querySelectorAll('[data-ancho]').forEach(function (e) { var A = +e.dataset.ancho * 96 / 72, f = 8; e.style.fontSize = f + 'pt'; f = f * A / e.offsetWidth; e.style.fontSize = f + 'pt'; });
        flujo(el);
        return sigue(el, d);
      }).then(function () {
        /* 3.1 (Frankie 18:19): la lámina enseña solo las hojas de contenido; la primera es la página 2 del cfsData (la 1 es el resumen). */
        if (d.solo) { el.parentNode && el.parentNode.querySelectorAll('.nd-hoja-cont,.nd-hoja-sigue').forEach(function (v) { v.remove(); }); return partir(el, d); }
        return contenido(el, d, el.parentNode ? el.parentNode.querySelector('.nd-hoja-sigue') : null);
      }).then(function () {
        if (!d.tipo) { numera(el, d); } else if (d.solo) { numera(el, d, 2); }
        el.dataset.listo = 1;
      });
    });
  };
})();
