# Madre (m-cfs.us) unificada al manual

Madre carga `manual/estilos/cfs-tokens.css` (desde https://www.m-cfs.us/manual/estilos/cfs-tokens.css) antes de su hoja de la casa, y sus colores salen de esos valores. El modo noche de Madre sigue funcionando: cambia las mismas variables de Madre por encima.

## Tanda 1 · colores (25-11-2026, CAMBIALO de Frankie)

| Variable de Madre | Valor del manual | Antes |
|---|---|---|
| --cfs-color-titulo, --cfs-marino, --cfs-noir | --ttk-color-texto | #001524 |
| --cfs-color-texto, --cfs-tinta | --ttk-color-texto | #262626 y #222 |
| --cfs-color-texto2, --cfs-gris-texto, --cfs-text | --ttk-color-texto-secundario | #736d66 |
| --cfs-color-etiqueta | --ttk-etiqueta-pastilla | #5d6673 |
| --cfs-color-enlace, --cfs-navy | --ttk-color-texto-suave | #023453 |
| --cfs-color-accion | --ttk-paleta-rojo-800 | #c8102e |
| --cfs-color-acento, --cfs-lime | --ttk-paleta-lima-800 | #dbe64c |
| --cfs-color-luz | --ttk-paleta-lima-200 | #f6f9b0 |
| --cfs-color-borde, --cfs-color-borde-claro, --cfs-borde-suave, --cfs-line | --ttk-color-linea | #dedbd7, #ececec, #e6e6e6 |
| --cfs-borde-pastilla | --ttk-color-linea | #c9cfd8 |
| --cfs-color-fondo | --ttk-color-fondo | #fff |
| --cfs-color-fondo2, --cfs-fondo-suave, --cfs-fondo-sello, --cfs-aside | --ttk-color-fondo-suave | #f4f6f9, #fafafa, #edeff2 |
| --cfs-color-crema, --cfs-cream | --ttk-color-fondo-suave | #f9efe3 |
| --cfs-green | --ttk-paleta-verde-600 | #4caf50 |
| --cfs-green-d | --ttk-paleta-verde-800 | #357a38 |

Letras: ya eran las del nexo (Poppins, Syne y Georgia, con los mismos tamaños). Quedan para las tandas siguientes: radios, sombras con nombre propio, piezas y plantillas, y los colores escritos a mano dentro de otras piezas de Madre.

Dónde está en Madre: fragmento 670 «[M00 Estilos de la casa]» (copia previa: 980).

## Tanda 2 · radios y sombras (25-11-2026)

| Variable de Madre | Valor del manual | Antes |
|---|---|---|
| --cfs-radio-peque | --ttk-radio-pequeno (4) | 8 |
| --cfs-radio-tarjeta | --ttk-radio-pequeno (4) | 12 |
| --cfs-radio-caja | --ttk-radio-grande (8) | 10 |
| --cfs-radio-pastilla | --ttk-radio-pildora | 999 |
| --cfs-sombra-suave | --ttk-sombra-tarjeta | mismo valor |
| --cfs-sombra-alzada | --ttk-sombra-flotante | mismo valor |

Fragmento 670 (copia previa: 981). Quedan los radios y sombras escritos a mano dentro de otras piezas de Madre.

## Tanda 3 · botones (25-11-2026)

| Botón de Madre | Antes | Ahora (manual) |
|---|---|---|
| Principal | marino, píldora, negrita | --ttk-boton-principal-claro (verde), radio 4, alto 40, mayúsculas |
| Principal al pasar | lima | --ttk-boton-pasar-claro |
| Secundario | blanco, borde gris, píldora | borde --ttk-boton-secundario-claro, transparente, mismas medidas |
| Enviar de Help (.cfs-hp-env) | — | --ttk-boton-enviar (rojo) |
| Modo noche, principal | igual que de día | --ttk-boton-principal-oscuro |

Se añadieron a «secundario» .cfs-hp-otra y .cfs-ch-nueva. Fragmento 444 «[M41 Piezas comunes]» (copia previa: 982). Quedan pastillas, campos y chips.

Botones sueltos pasados al común (25-11-2026, 19:16): «Recargar la página» y «Sí, actualizar» como principales; «Cerrar», «Ahora no» y «Solicitar búsqueda» (Panic) como secundarios; el botón de elegir archivo, como secundario. Copia previa del 444: 983. Revisadas Pendientes, Vacaciones, Inventario, Claves, Log y Certificaciones: no quedan botones con estilo propio; lo que queda son etiquetas, tarjetas y flechas (tandas siguientes).

## Tanda 4 · letras (25-11-2026)

Mismas cuatro letras que nexoTTK: Syne (títulos), Georgia cursiva (coletillas), Poppins (texto) y Courier New (código). Tamaños igualados con CAMBIALO: H1 34, H2 21, H3 18, título de tarjeta Poppins negrita 16, párrafo 16, nota 10. El botón «Actualizar esta ficha» dejó de ir en Arial. Ficha «1. Fuentes» de Madre con alfabetos y valores leídos en vivo. Fragmentos 670 (copias previas 984, 985, 989), 689 (986, 988) y 444 (987).

## Tanda 5 · tabla (25-11-2026)

Componente nuevo del manual: Tabla (no existía en nexoTTK). En Madre todas las tablas ordenables (cfs-tabla-ord) lo usan: marco, cabecera gris en mayúsculas, filas con aire, cifras a la derecha con barrita y estado como etiqueta verde o roja. Equivalencias: tabla → cfs-tabla-ord, tabla-num → cfs-tnum, tabla-sec/si/no/barra → cfs-tabla-sec/si/no/barra. Fragmentos 670 (copia previa 990) y 689 (991); botón «Medir ahora» al principal en 444.

## Tanda 6 · colores (25-11-2026)

Una sola paleta de 27 colores (manual › Paleta): noche, verde, lima, rojo y naranja, cinco tonos cada uno, más crema y papel (el blanco de la casa). Todo color que no esté en la paleta deja de existir (Frankie: «extingue cualquier otro color de nexoTTK y Madre»).

- Gestor web › Diseño general de Madre usa la paleta (fragmento 94, copia previa 997); la ficha «2. Colores» solo la enseña a ella (670, copia 998).
- Colores escritos a mano, pasados al más próximo de la paleta (fondos casi blancos a crema), en cinco tandas con CAMBIALO: 1) portada y Certificaciones, 7 fragmentos; 2) 10 fragmentos; 3) 15; 4) 48; 5) gráficas, 7, con las series en la escala de noche 800, 600, 400 y 200. Unos 2.070 colores; copias previas 1000 a 1086.
- Pendiente: la serie destacada de las gráficas en lima y los guiones a partir de la quinta serie.

## Tanda 8 · botones desde GitHub (25-11-2026)

El fragmento 444 ya no copia el aspecto de los botones: lo lee del componente Botón de manual/estilos/cfs-componentes.css y lo aplica a la lista de botones de Madre. El botón «Buscar» de Panic pierde su alto propio (44) y queda en 40. Copias: 1087 y 1088.

## Tanda 9 · etiquetas y campos desde GitHub (25-11-2026)

El fragmento 444 lee del manual común las etiquetas (chip y chip-elegida) y los campos (campo, selector y campo de varias líneas) y los aplica a sus listas. Se añaden las opciones de Help y los botones de vista de las gráficas. La etiqueta elegida es siempre noche. Copia: 1089.

## Decisiones de Frankie (25-11-2026, 22:31)

- Gráficas de Madre: tendrán una gama de colores propia, solo para ellas (por definir).
- Barras de progreso y etiquetas de estado (verde, lima, naranja, rojo): de acuerdo en pasarlas a GitHub; Madre dejará su copia.
- Piezas que solo existen en una de las dos webs (tarjetas, ventanas y maquetación de las fichas de Madre; adaptador de Tatanka en nexoTTK): se revisan ahora.

## Ventanas «modo nexottk» (25-11-2026)

Pieza «Ventana» común en cfs-componentes.css. Madre (444) la aplica a Help, Eat, Brunch, Show, Panic y Chat, sin franja. Copia: 1090.


## Radios y sombras sin nombres repetidos (26-11-2026, CAMBIALO de Frankie)

El manual deja solo tres radios (pequeño 4, grande 8, píldora) y dos sombras (tarjeta y flotante). Se quitan los nombres repetidos radio-boton, -tarjeta, -selector, -caja, -banner, -chip y sombra-caja, -panel, -ventana; Madre (fragmento 670, copia 1110) y nexo.css usan ya los tres radios directamente.
