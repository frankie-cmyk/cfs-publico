# Correctores de los entornos (26-11-2026)

Lo que Madre y nexoTTK usan para llevar a la escala del manual lo que no viene del manual (estilos de plugins, de la plantilla y de Tatanka). No llevan medidas propias: leen cfs-tokens.css.

- remate-del-manual.js: se carga en el navegador de Madre y de nexoTTK; lee las variables --ttk-… de la página y ajusta espacios, radios, sombras, tamaño e interlineado de letra y la gama de las gráficas.
- madre-correctores.php.txt: el mismo trabajo en las hojas de estilo de Madre (fragmento 1096), leyendo cfs-tokens.css.
- nexo-correctores.php.txt: el mismo trabajo en las hojas del nexo (motor, fragmento 735), leyendo cfs-tokens.css de m-cfs.us/manual con una hora de memoria.

## Una sola copia (26-11-2026)

- `remate-del-manual.js` es la única copia del remate. Madre lo carga de aquí (fragmento 1096) y nexoTTK también (nexo.js). Si se cambia aquí, cambia en los dos.
- La regla de colores de las gráficas es `orden()` de este archivo (`window.cfsManual.orden`): fechas, la más reciente en el color 1; si no, la más grande. El motor de gráficas de Madre (fragmento 52) la usa de aquí.
- Única excepción: el servidor de Madre tiene un espejo de esa regla en PHP (`cfs_graf_tiempo` y `cfs_graf_rango`, fragmento 52), porque el servidor no puede leer este archivo. Si se cambia la regla, se cambia aquí y allí.

## Reflejos de las webs (26-11-2026)

La norma (Frankie): se unifica en las webs y en GitHub y en los Sketch queda el reflejo, con un solo estilo en todos los sitios. Copias de lo que adapta cada web a las piezas del manual:

- `madre-piezas-del-manual.php.txt` — fragmento 1127 de Madre: Chip, Menú, Botón de icono y Pestaña lateral en las piezas propias de Madre.
- `madre-fundamentos-en-correos-entrada-escritorio.php.txt` — fragmento 1125: Fundamentos en correos, pantalla de entrada y escritorio.
- `madre-muestra-de-graficas.php.txt` — fragmento 1124: la muestra de gráficas de Madre que enseña el manual.
- `madre-campos-del-manual.php.txt` — fragmento 1128: Campo y Selector del manual en todas las cajas y desplegables de Madre.
- `madre-opciones-archivo-casillas.php.txt` — fragmento 1129: opciones (Chip), subir archivo y casillas del manual en Madre.
- `madre-piezas-en-fragmentos-antiguos.css.txt` — fragmentos 165, 205, 61 y 33: la parte de su estilo que usa piezas del manual (acento lima fino, botón secundario, chip elegido).
- `nexo.css.txt` — nexo.css de nexoTTK.
- `nexo-ficha.css.txt` y `nexo-fotos.css.txt` — los estilos de las fichas y del visor de fotos de nexoTTK.
- Desde el 27-11-2026 los estilos de nexoTTK no llevan valores escritos a mano: todo sale de cfs-tokens.css, y las medidas propias de nexoTTK (anchos de columnas, tarjetas, iconos) tienen nombre en el bloque «Medidas propias de esta capa» al principio de cada archivo.
- Madre (27-11-2026): sus fragmentos ya no llevan valores escritos a mano en sus estilos; las medidas propias de cada fragmento tienen nombre (--m<número>-…) al principio de su estilo. Quedan con valores a mano, a propósito, los correos y los PDF (los programas de correo no entienden los valores con nombre) y los cortes de pantalla (767, 1023…), que no admiten nombre.
- `madre-medidas-sueltas.php.txt` — fragmento 1225 [M0 Medidas]: las medidas propias de piezas sueltas de Madre, con nombre, en un solo sitio.
- `madre-modo-noche-por-papel.php.txt` — fragmento 1239 (30-11-2026): al pintar Madre, cada color de fondo, de texto o de línea recibe el nombre de su papel, con el color del manual detrás; de día no cambia nada. Lo usan el fragmento 94 (cfs_gw_tokeniza) y el 444 (filtro de estilos). El modo noche (fragmento 753) está desactivado desde el 30-11-2026: toda la web va de día.
- `madre-centro-de-pendientes.php.txt` — fragmento 245: el centro de pendientes de Madre; desde el 30-11-2026 su ventana usa la Ventana del manual (velo, radio y sombra) y queda por encima de la cabecera.
- Al día el 30-11-2026: 1124, 1125, 1127, 1128, 1129 y 1225 iguales a lo que funciona en Madre.
- Correos (27-11-2026): la plantilla de correos de Madre (fragmento 227) se escribe con los nombres del manual; al enviar, el fragmento 1125 los cambia por su valor. Muestra y explicación en Dropbox: 99_cfs.us/Correos y PDF (Claude).

- Aplicado en Madre el 01-12-2026 (Frankie: CAMBIALO 13:18), lo decidido el 30-11 en el manual:
  - `madre-hoja-de-la-casa.php.txt` — fragmento 670, la hoja de Madre: etiqueta de estado, pie (títulos en mayúsculas, enlaces crema), Recursos con raya lima, visor de fotos por encima de todo y formularios sin caja, con etiquetas en negrita y asterisco en los obligatorios.
  - `madre-etiqueta-de-estado.php.txt` — fragmento 471: la etiqueta de estado sin estilos escritos a mano.
  - `madre-cuadro-de-datos.php.txt` — fragmento 87: los plegables de la ficha con el plegable común (pequeño).
  - `madre-tarjeta.php.txt` — fragmento 68: tarjeta de sección sin borde, con sombra y botón secundario pequeño «Ver la sección».
  - `madre-pie.html.txt` — la plantilla del pie (Editor del sitio): el pie del manual.
  - `madre-actividad-en-segundo-plano.php.txt` — fragmento 80: el esqueleto de carga del manual.
  - `madre-figuras-y-visor.php.txt` — fragmento 75: las figuras de los manuales se abren en el visor de fotos del manual.
  - `madre-menu-del-movil.php.txt` — fragmento 441: el menú del móvil del manual.
  - `madre-listados.php.txt` — fragmento 1257 (nuevo): buscador, filtros por etiquetas y orden en los listados.
  - `madre-pagina-de-texto.php.txt` — fragmento 1258 (nuevo): normas e instrucciones con la página de texto del manual.

Cuando cambia una de esas piezas en la web, se vuelve a copiar aquí.

- Papeles de color en Madre (01-12-2026, Frankie: CAMBIALO 19:29): 79 fragmentos de Madre usan papeles (--ttk-color-…) en lugar de colores de la paleta. Su copia, uno por archivo con el número del fragmento, está en `madre-fragmentos/`. Los reflejos de arriba (1127, 1128, 1129, 245, 670, 471, 87, 68 y 1257) están al día con ese cambio. `madre-piezas-en-fragmentos-antiguos.css.txt` es un extracto antiguo: lo vigente de 165, 205, 61 y 33 está en `madre-fragmentos/`.

## Madre sale de GitHub (01-12-2026, Frankie: CAMBIALO 20:13 y «2» 20:21)

- Desde hoy `madre-fragmentos/` es la copia buena de los fragmentos de Madre que están en su `LISTA.txt` (los 79 de los papeles). Se cambian aquí, no en Madre.
- Al subir, Claude pide a Madre que los recoja (fragmento 1343, «[M0 Desde GitHub]»): Madre mira qué archivos han cambiado, guarda antes una copia inactiva de cada fragmento («zz copia N antes de GitHub») y le pone el código nuevo. Si el código nuevo tiene un error, el fragmento se queda como estaba.
- Los reflejos sueltos de esta carpeta (madre-hoja-de-la-casa, madre-tarjeta…) quedan como explicación; lo que manda es `madre-fragmentos/`.

## Paleta: un color por familia (01-12-2026, Frankie: CAMBIALO 21:07)

- En `manual/estilos/cfs-tokens.css` cada familia (noche, verde, lima, rojo y naranja) tiene un solo color, su 800. Sus tonos 600, 400, 200 y 00 son ese color mezclado con blanco al 20, 40, 60 y 80 %. Si cambia el 800, cambia toda la escala. La crema va aparte (dos tonos).
- Madre (fragmento 978) calcula los tonos al guardar el archivo y lo sirve en m-cfs.us/manual con cada color ya escrito, para que lo lean igual los navegadores, nexoTTK, los correos, las gráficas y los correctores. Por eso el manual se mira siempre en m-cfs.us/manual.
