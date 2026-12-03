# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Gente de Corrientes (Argentina) que organiza un evento (cumple, casamiento, empresa) y llega desde el link en la bio de Instagram de Bahía Barras Móviles o de Tala Pizza, casi siempre desde el celular. Ya vio un video o una foto en redes. El trabajo: ver rápido qué ofrecen los dos, elegir lo que quiere y pedir presupuesto sin hablar todavía con nadie.

Del otro lado, Beto (Bahía) y Tala reciben el pedido y quieren contestar con el presupuesto armado apenas el cliente les habla.

## Product Purpose

Una sola página compartida por los dos servicios. Resuelve un problema que nombran en los audios: la gente ve las redes, guarda el video y no escribe, o manda un "hola" y desaparece. La página tiene que hacer que vean todo, elijan y manden el pedido en el momento. Éxito: llega un pedido con todos los datos y ellos responden rápido con el presupuesto completo.

## Positioning

Barra de tragos móvil y pizza napoletana al horno para el mismo evento, pedidas juntas en un solo presupuesto. Ninguno de los dos solo puede ofrecer las dos cosas.

## Operating Context

- Entrada por dos links de Instagram. Desde Bahía se ve primero la barra y debajo, como complemento, lo de Tala. Desde Tala se ve primero la pizza, con entradas y postres, y debajo la barra. Es la misma página con el orden invertido (`/barra` y `/pizza`). `/` deja elegir.
- El pedido va a una Google Sheet que es su panel de control, con un mail de alerta a los dos y un link de WhatsApp con el mensaje escrito.
- Ellos trabajan desde el celular y miran la planilla todos los días.

## Capabilities and Constraints

- Sin cuentas, sin registro, sin login. Sin Tienda Nube ni plantillas.
- Sin precios públicos. Sin cobro en la página.
- El cliente va seleccionando lo que quiere en la página (barra con Carta 1 o Carta 2, o que se la recomienden; pizzas, entradas, postres). El formulario pide pocos datos: nombre, WhatsApp, fecha, horario, personas, lugar.
- Bahía: dos barras, hasta 200 personas, Carta 1 y Carta 2. Las dos barras tienen que verse; Beto lo pidió explícitamente.
- Tala: vera pizza napoletana, hasta 100 personas (duplicó capacidad), entradas, postres próximamente (se pueden pedir igual).
- Stack existente: Next.js 16 App Router, React 19, Tailwind v4. API `POST /api/presupuesto` y Google Apps Script ya construidos.

## Brand Commitments

- Nombres: Bahía Barras Móviles, Tala Pizza.
- Logos: Bahía usa su logo recortado sobre transparente, `public/brand/bahia-logo.png` (sale del logo en alta que mandó el cliente); Tala usa su mascota recortada sobre transparente, `public/brand/tala-mascota.png` (sale de `tala-logo@2x.png`).
- Colores: Bahía sale de su logo, un atardecer de playa: arena `#FFF8F0`, negro `#0A0A0A` y durazno `#FED6B2`, con Josefin Sans en mayúsculas y una palabra en cursiva Yellowtail sobre un sol durazno; Tala sale de su tablero de marca: azul marino `#003886`, crema `#FDF2E0` y amarillo `#FCB600`, con Caprasimo para títulos.
- Voz: español de Argentina, voseo, corto, sin exclamaciones de más.
- Beto dijo que colores y logo "se pueden ver después" y que le importa más la funcionalidad; el usuario pidió que la página final parezca hecha por un diseñador UX/UI.

## Evidence on Hand

- Fotos recortadas de Instagram en `public/brand/`. Bahía: bahia-blanca (barra blanca premium), bahia-madera (barra con frente de madera; el nombre falta confirmarlo con Beto), bahia-jardin (barra de noche en un jardín), bahia-equipo (bartenders detrás de la barra LED); salen de las fotos que mandó el cliente, sin los íconos de Instagram. Tala: tala-5 (pizza en el horno), tala-4 (servicio al aire libre), tala-2 (cocina). Las viejas bahia-1..6 y las demás de Tala quedan como material, sin uso.
- El pedido es un panel "Hacé tu pedido" con piel de cada marca; el ticket térmico ya no existe.
- Instagram: https://www.instagram.com/bahia.barrasmoviles/ y https://www.instagram.com/talapizza.ctes/
- No hay testimonios, cifras de eventos, cartas detalladas ni fotos de postres. No inventarlos.

## Product Principles

1. Ver todo antes de pedir: el cliente entiende los dos servicios sin preguntar.
2. Elegir es parte de mirar: seleccionar servicios ocurre en la misma página, no en un formulario largo.
3. Rapidez por encima de todo: pocos datos, un toque a WhatsApp.
4. Las dos marcas conviven sin mezclarse: cada una con su color y su voz, una arriba según de dónde vino el cliente.
5. Nada que no sea verdad: sin precios, sin testimonios ni números inventados.

## Accessibility & Inclusion

Uso mayoritario en celular, a veces de noche o al sol. Texto de 16px como mínimo en campos, objetivos táctiles de 44px, contraste AA.
