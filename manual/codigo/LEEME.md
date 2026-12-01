# Código de las webs (al día el 01-12-2026)

Aquí está el código que Madre y nexoTTK toman de este repositorio. Se cambia aquí, no en las webs.

## Qué hay

- `madre-fragmentos/` — los fragmentos de Madre, uno por archivo con su número (0068.php.txt es el fragmento 68). Madre toma de aquí los que están en `madre-fragmentos/LISTA.txt`.
- `remate-del-manual.js` — el remate del manual en el navegador (espacios, radios, sombras, letra y gama de las gráficas). Lo cargan Madre y nexoTTK desde m-cfs.us/manual/codigo/remate-del-manual.js. Es la única copia.
- `madre-pie.html.txt` — el pie de Madre (plantilla del Editor del sitio). Es solo una copia: el pie vive en Madre.
- Los archivos propios de nexoTTK están en `nexo/estilos/` (en la raíz del repositorio), con su `LISTA.txt`.

## Cómo llega un cambio a las webs

1. Se cambia el archivo aquí y se sube.
2. Claude avisa a las webs justo después: Madre recoge sus fragmentos (fragmento 1343, «[M0 Desde GitHub]»), nexoTTK sus archivos (fragmento 735) y el manual se renueva en m-cfs.us/manual (fragmento 978).
3. Antes de poner el código nuevo, Madre guarda una copia inactiva de cada fragmento («zz copia N antes de GitHub»). Si el código nuevo tiene un error, el fragmento se queda como estaba.

## Lo que no está aquí, a propósito

- Los datos privados (personas, clientes, direcciones internas) viven solo en Madre, en el fragmento 1348 «[M0 Datos privados]». Los fragmentos los leen de allí. Nunca se suben.
- El fragmento 442 (valoración de la empresa: casi todo cifras) se queda solo en Madre.
- El fragmento 1343 (el que recoge de GitHub) se cambia a mano en Madre; su copia está en `madre-fragmentos/1343.php.txt`, fuera de la LISTA.
- Antes de subir un fragmento se revisa que no lleve nombres, correos, direcciones, cifras de la empresa ni claves.

## La paleta

- `manual/estilos/cfs-tokens.css`: cada familia (noche, verde, lima, rojo y naranja) tiene un solo color, su 800; sus tonos 600, 400, 200 y 00 son ese color mezclado con blanco al 20, 40, 60 y 80 %. La crema va aparte (600 y 00). 27 colores.
- Las piezas no nombran colores de la paleta: usan papeles (`--ttk-color-…`: fondo, texto, línea, botón, estados…). Cada entorno dice qué color pone en cada papel.
- Madre (fragmento 978) calcula los tonos al recoger el archivo y lo sirve con cada color escrito, para que lo lean igual navegadores, correos, gráficas y correctores. El manual se mira siempre en m-cfs.us/manual.
