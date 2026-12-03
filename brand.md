# Bahía Barras Móviles × Tala Pizza

Sitio mobile-first para pedir presupuesto de eventos. Una sola página con dos puertas: `/barra` (Bahía primero, Tala abajo) y `/pizza` (Tala primero, Bahía abajo). `/` deja elegir. Sin precios públicos, sin cuentas, sin tienda.

## Idea

La página es la carta de un evento y su comanda. Cada marca ocupa un campo entero de su color; lo que el cliente elige se imprime en un ticket de papel térmico, y ese ticket es el pedido de presupuesto.

## Voz

Español de Argentina, voseo. Corto, concreto, de evento. Sin inglés de marketing, sin emoji, sin signos de exclamación. Sin etiquetas chicas arriba de los títulos.

## Color

Dos tintas en campos enteros, sin mezclarse.

- Bahía: negro `#141414`, durazno `#FFD8B9`, durazno suave `#FFEBDC`. Filo LED `#0BE2FF`: solo línea de 1px o borde, nunca fondo ni brillo. Texto secundario en durazno al 75-80%.
- Tala: crema `#F2F3ED`, cobalto `#0E457E`, azul suave `#E2E9F2`. Texto secundario en cobalto al 80%.
- Compartido: papel `#FAF7F1`, tinta `#1C1B19`, texto secundario `#57534C`, líneas `#DED8CC`. Mostrador de la comanda `#E9E5DC`.
- Comanda: papel térmico `#F6F4EF`, tinta `#232220`, tinta gastada `#6B675F`.

Foco, cursor y selección toman el color del campo (`data-field="bahia"` o `"tala"`): LED en Bahía, cobalto en Tala.

## Tipo

- Títulos de Bahía: Big Shoulders, mayúsculas, 800-900, interlineado apretado, escala de cartel.
- Títulos de Tala: Ultra (la losa gruesa del logo), peso 400, mayúsculas.
- Comanda: Azeret Mono. Solo en el ticket.
- Cuerpo y UI: Hanken Grotesk.

Nada de Newsreader, DM Serif, Geist, Inter ni Arial.

## Comanda

Ticket de papel térmico con borde dentado arriba y abajo, renglones de guiones y texto en Azeret Mono. En escritorio es una columna fija de 400px a la derecha, sobre el mostrador; en el celular aparece al final del contenido y una tira fija abajo muestra la última línea impresa. Al sumar algo, el ticket avanza como papel saliendo de la impresora: es el único movimiento de la página.

## Las dos barras

Bahía tiene dos barras y tiene que verse. Como no hay dos fotos que muestren barras distintas, se dibujan: dos frentes facetados con el filo LED, rotulados Barra 1 y Barra 2 (`components/site/dos-barras.tsx`). Si llegan fotos reales de las dos, reemplazan el dibujo.

## Fotos

Están en `/public/brand` y se eligen en `content/bahia.ts` y `content/tala.ts`, con su tamaño nativo. Van enmarcadas con un filo de 1px, nunca a sangre ni más anchas que el archivo.

- Usables: `bahia-6` (barra LED con equipo), `bahia-5` (barra en jardín de noche), `tala-5` (pizza en el horno), `tala-4` (estirando la masa en un evento), `tala-2` (mesa de trabajo).
- No usar: `bahia-2`, `bahia-3`, `bahia-4`, `tala-1`, `tala-3`, `tala-6`.
- Logos: `bahia-logo@2x.png`, `tala-logo@2x.png`.

No inventar fotos, testimonios, precios, cifras ni nombres de tragos o pizzas.
