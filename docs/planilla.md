# Planilla de pedidos

La planilla recibe los pedidos del sitio y calcula un estimado. El estimado es un punto de partida. El presupuesto que se manda por WhatsApp lo revisan Bahía y Tala.

Zona horaria: `America/Argentina/Buenos_Aires`. Cómo publicarla está en `google-apps-script/README.md`.

No renombrar las pestañas ni las claves de precio. El estimado las busca por nombre.

## Pedidos

Una fila por pedido que entra del sitio. La fila 1 es el encabezado.

| Columna | Encabezado | Qué va |
| --- | --- | --- |
| A | Timestamp | Fecha y hora en que entró, en hora de Buenos Aires. |
| B | Nombre | Nombre de quien pide. |
| C | WhatsApp | Número, como texto. |
| D | Fecha del evento | Día del evento, texto `aaaa-mm-dd`. |
| E | Hora desde | Hora de inicio. |
| F | Hora hasta | Hora de fin. Puede ser del día siguiente. |
| G | Horas | Fórmula. Si la hora de fin es menor que la de inicio, suma las horas después de medianoche. |
| H | Personas | Cantidad de personas. |
| I | Lugar | Lugar o localidad. |
| J | Tipo de evento | Vacío: el sitio ya no lo pregunta. Queda para los pedidos de antes (`Cumple`, `Casamiento`, `Empresa` u `Otro`) y para anotarlo a mano. Si está vacío, el mensaje dice "tu evento". Si tiene algo, el mensaje lo usa en su lugar. |
| K | Servicios | `Barra`, `Pizzas`, `Entradas`, `Postres`, separados por coma. |
| L | Carta | `Carta 1`, `Carta 2` o `A recomendar`. Vacío si no pidió barra. |
| M | Origen | `Bahía` o `Tala Pizza`, según la puerta del sitio. |
| N | Comentarios | Texto libre. Puede ir vacío. |
| O | Estimado | Fórmula. Suma Parte Bahía y Parte Tala. |
| P | Estado | Arranca en `Nuevo`. |
| Q | Notas internas | Vacío al entrar. Notas de ustedes, no las ve el cliente. |
| R | Mensaje | Fórmula. Texto para responder por WhatsApp. Nombra Bahía, Tala y el total. Si hay seña en Config, la suma. |
| S | Seña | Arranca en `Pendiente`. Al pasarla a `Recibida`, el estado pasa a `Cerrado` y la fila se copia a Eventos. |
| T | Recordatorio | Lo escribe el script el día que manda el mail de los que siguen en Nuevo. Si tiene fecha, no vuelve a avisar. |
| U | Parte Bahía | Fórmula. Lo de la barra. Para ajustar el número, se cambia esta celda. |
| V | Parte Tala | Fórmula. Pizzas, entradas y postres. Para ajustar el número, se cambia esta celda. |
| W | Presupuestado el | Lo escribe el script el día que el estado pasa a `Presupuestado`. |
| X | Seguimiento | Lo escribe el script el día que manda el mail de seguimiento. Si tiene fecha, no lo repite. |

Estado se puede cambiar después. Los valores son:

- `Nuevo` — acaba de entrar, nadie lo tomó.
- `Presupuestado` — ya les pasaron un número por WhatsApp.
- `Cerrado` — el evento se confirmó.
- `No cerrado` — no siguió.

Si a la mañana siguiente sigue en `Nuevo`, llega un segundo mail con el texto para responder. Al cambiar el estado, ese aviso corta.

Si pasa a `Presupuestado` y a los dos días sigue ahí, llega un mail con el texto `¿Seguimos con la fecha?`. Una sola vez. Si lo pasan a `Cerrado` o a `No cerrado`, no llega.

## Config

| Celda | Qué es |
| --- | --- |
| B1 | Alias o link de la seña. Vacío: el mensaje no la menciona. |
| B2 | Tope de Bahía. El ejemplo es 200. |
| B3 | Tope de Tala. El ejemplo es 100. |

El mail de un pedido nuevo dice arriba si ese día ya hay un evento cerrado, o si piden más gente que el tope del servicio. No rechaza el pedido. Si hay otros pedidos el mismo día, los nombra aparte.

## Precios Bahía

Precio de la barra, por persona.

| Columna | Encabezado |
| --- | --- |
| A | Clave |
| B | Concepto |
| C | Precio |
| D | Unidad |
| E | Notas |

Claves: `carta1` y `carta2` (por persona), `hora_extra` (por hora, no por persona) y `horas_incluidas` (cuántas horas cubre la carta; el ejemplo es 4). Los precios de ejemplo están en 0. Si la pestaña ya tiene filas, `setup` no las toca: hay que agregar estas claves a mano y borrar la clave vieja `barra`, que el estimado ya no usa.

## Precios Tala

Mismas columnas. Claves: `pizzas`, `entradas`, `postres`. Las tres filas de ejemplo también están en 0 con la nota `EJEMPLO — reemplazar`. Misma regla: reemplazar los precios, y `setup` no pisa filas que ya existan.

## Estimado

En cada fila de Pedidos hay tres números. Parte Bahía y Parte Tala se calculan aparte. El estimado es la suma.

- Si hay barra: personas × precio de la carta. `Carta 2` usa `carta2`. `Carta 1` y `A recomendar` usan `carta1`.
- Si las horas (columna G) pasan de `horas_incluidas`, cada hora de más suma `hora_extra`. Esa hora extra es un monto por hora, no por persona.
- Pizzas, entradas y postres: personas × su precio. Las horas no los multiplican.
- La clave está en la columna A y el precio en la columna C de cada pestaña de precios.
- Si la clave no está, esa parte cuenta 0.
- Si cambia un precio, el número se recalcula solo.
- Es un punto de partida, no el presupuesto final. El formato es un número, sin símbolo de moneda. El número que mandan por WhatsApp lo revisan ustedes.
- La columna Mensaje nombra Bahía, Tala y el total. Si una parte da 0, esa línea no aparece.
- Para corregir un número, se cambia Parte Bahía o Parte Tala. El total y el mensaje se actualizan solos.

## Eventos

Cuando en Pedidos el estado pasa a `Cerrado`, o cuando la seña pasa a `Recibida`, el script agrega una fila acá. No la duplica si ya existe esa fila. El contacto que copia es el del cliente (nombre y WhatsApp). El contacto en el lugar se anota después, en Notas.

| Columna | Encabezado |
| --- | --- |
| A | Pedido |
| B | Horario |
| C | Qué se llevó |
| D | Contacto en el lugar |
| E | Notas |

Pedido queda como `Fila 4 · Sofía`. Horario y servicios salen del pedido. En Notas se anota después el contacto de la quinta o el salón.
