# Contrato · Bahía × Tala

Página compartida para que un cliente pida presupuesto de la barra de Bahía y de Tala Pizza. Precio del trabajo ya cerrado con el cliente: no hace falta mostrarlo en el sitio.

## Qué se construye

- `/` elige la puerta. `/barra` muestra Bahía primero. `/pizza` muestra Tala primero.
- El orden de cada puerta: portada, lo que ofrece, sumar el otro servicio, fotos de eventos, formulario, contacto con Instagram y tres preguntas.
- Formulario sin cuenta. Los servicios se eligen en la página: barra (Carta 1, Carta 2 o Que me recomienden), pizzas, entradas, postres. El formulario pide nombre, WhatsApp, fecha, hora de inicio y de fin, personas y lugar, más una nota opcional. No pregunta el tipo de evento. El origen viaja oculto.
- Al enviar: se valida, se manda al webhook de la planilla, y se abre WhatsApp con el mensaje escrito.
- La planilla calcula un estimado. El sitio no muestra precios.

## Qué no se construye

Pagos, señas, reservas, login, panel con contraseña, API de WhatsApp Business, carrito, Tienda Nube, precios públicos, dominio .com.ar.

## Dueños de archivos

- Diseño: `app/**`, `components/site/**`, `content/**`, `brand.md`. Importa `QuoteForm` y no edita `components/quote/**` ni `app/api/**`.
- Formulario: `components/quote/**`, `app/api/presupuesto/route.ts`, `lib/whatsapp.ts`. Puede ajustar `lib/presupuesto.ts`. No edita las páginas.
- Planilla: `google-apps-script/**`, `docs/planilla.md`. No edita la web.

El formulario exporta `QuoteForm({ origen })` y su raíz es `<section id="presupuesto">`.

## API

`POST /api/presupuesto` recibe el JSON de `PresupuestoInput` en `lib/presupuesto.ts`.

Respuesta:

- `{ ok: true, stored: true, waUrl }` si la planilla respondió bien.
- `{ ok: true, stored: false, waUrl }` si falta `SHEET_WEBHOOK_URL` (preview local).
- `{ ok: false, stored: false, waUrl, errors }` si la validación falla (400) o el webhook falla (502). `waUrl` igual se arma con datos válidos.

El servidor reenvía al script un JSON con los campos validados más `secret`. El navegador nunca ve el secreto ni los teléfonos.

WhatsApp de destino:

- Solo barra → número de Bahía.
- Solo pizzas, entradas o postres → número de Tala.
- Mezcla → el número del origen (`bahia` o `tala`).
- Si ese número no está en el entorno, `waUrl` es `null`.

Mensaje, en español, con fecha en formato argentino, servicios con su etiqueta, y la frase de origen: "Entré desde Bahía." o "Entré desde Tala Pizza."

## Planilla

Zona horaria `America/Argentina/Buenos_Aires`.

Pestaña Pedidos: Timestamp, Nombre, WhatsApp, Fecha del evento, Hora desde, Hora hasta, Horas, Personas, Lugar, Tipo de evento, Servicios, Carta, Origen, Comentarios, Estimado, Estado, Notas internas, Mensaje, Seña, Recordatorio, Parte Bahía, Parte Tala, Presupuestado el, Seguimiento. Tipo de evento entra vacío y el mensaje dice "tu evento". Estado inicial: `Nuevo`. Horas, Parte Bahía, Parte Tala, Estimado y Mensaje son fórmulas. Si el horario cruza la medianoche, las horas se cuentan igual.

Pestaña Precios Bahía: Clave, Concepto, Precio, Unidad, Notas. Claves `carta1` y `carta2` por persona, `hora_extra` por hora (no por persona) y `horas_incluidas` (el número de horas que ya cubre la carta; el ejemplo es 4). Precios de ejemplo `0`.

Pestaña Precios Tala: mismas columnas. Claves `pizzas`, `entradas`, `postres`, por persona. Las horas no multiplican la pizza.

Parte Bahía = personas × carta (Carta 2 si eligió esa; si no, Carta 1, también cuando pide que se la recomienden) + horas extra × hora extra, si hay barra. Parte Tala = personas × cada servicio de Tala marcado. Estimado = Parte Bahía + Parte Tala. Es un punto de partida, no el presupuesto final. La columna Mensaje nombra las dos partes y el total: si cambian una parte, el texto se actualiza. El mail de aviso trae el mismo texto, y arriba avisa si ese día ya hay un evento cerrado o si superan el tope de Bahía o de Tala. No rechaza el pedido.

La pestaña Config guarda la seña (alias o link) y los topes. Si la seña está vacía, el mensaje no la menciona. La columna Seña arranca en Pendiente. Al pasarla a Recibida, el estado pasa a Cerrado y la fila se copia a Eventos. A las 9, un pedido de un día anterior que siga en Nuevo recibe un segundo mail, una sola vez. A los dos días de pasar a Presupuestado, si sigue ahí, llega un mail con `¿Seguimos con la fecha?`. Una sola vez.

Pestaña Eventos, manual: Pedido, Horario, Qué se llevó, Contacto en el lugar, Notas.

`doPost` revisa `secret` contra la propiedad `WEBHOOK_SECRET`, agrega la fila, escribe la fórmula del estimado y manda un mail a `NOTIFY_EMAIL_BAHIA` y `NOTIFY_EMAIL_TALA`. Asunto: `Nuevo pedido · {servicios} · {personas} personas`.

`setup` crea pestañas y encabezados si no existen. No borra filas.

## Hecho cuando

`npm run build` pasa. `/barra` y `/pizza` se leen en el celular, el formulario valida, y sin webhook igual devuelve el link de WhatsApp.
