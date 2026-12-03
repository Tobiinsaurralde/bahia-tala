# Planilla · cómo publicarla

El sitio manda cada pedido a esta planilla. El script no muestra precios en la web.

La zona horaria de la planilla tiene que ser `America/Argentina/Buenos_Aires`.

1. Crear una planilla nueva de Google.
2. Extensiones → Apps Script, pegar `Code.gs`, guardar.
3. Poner la zona horaria de la planilla en Buenos Aires (Archivo → Configuración). `setup` también la deja en `America/Argentina/Buenos_Aires` y la región en Argentina (`es_AR`). No pases la región a Estados Unidos: el estimado usa funciones en español y punto y coma.
4. Ejecutar `setup` una vez y autorizar. Crea las pestañas si no existen, suma las columnas que falten (Seña, Recordatorio, Parte Bahía, Parte Tala, Presupuestado el, Seguimiento) y no borra filas. También deja un aviso diario a las 9, hora de Buenos Aires. La autorización incluye enviar mail y crear ese aviso. Si quedó una hoja vacía (Hoja 1), se puede borrar.
5. Propiedades del script (engranaje → Propiedades de la secuencia de comandos): `WEBHOOK_SECRET` (un string largo, idéntico al del sitio, sin espacios), `NOTIFY_EMAIL_BAHIA`, `NOTIFY_EMAIL_TALA`. Si los dos mails quedan vacíos, el pedido se guarda igual y no se envía correo.
6. Implementar → Nueva implementación → Aplicación web. Ejecutar como yo. Quién tiene acceso: cualquier persona. Copiar la URL terminada en `/exec`. No usar la que termina en `/dev`. Abrir `/exec` en el navegador responde `{"ok":true}` y no escribe una fila.
7. Poner esa URL en `SHEET_WEBHOOK_URL` y el mismo secreto en `SHEET_WEBHOOK_SECRET` del `.env.local` del sitio. Cada cambio de código necesita una implementación nueva: Implementar → Administrar implementaciones → editar la que ya está → Versión: Nueva versión → Implementar. Así la URL no cambia. Una implementación distinta genera otra URL y hay que actualizar `SHEET_WEBHOOK_URL`.
8. Los precios en 0 son un ejemplo y hay que reemplazarlos. `carta1` y `carta2` son por persona. `hora_extra` es por hora, no por persona. `horas_incluidas` dice cuántas horas cubre la carta (el ejemplo es 4). Parte Bahía y Parte Tala se recalculan solas, y el estimado es la suma. La columna Mensaje nombra las dos partes y el total. Para corregir un número, se cambia Parte Bahía o Parte Tala, no el total. El mail de aviso trae el mismo texto y, arriba, avisa si ese día ya hay un evento cerrado o si se pasan del tope (200 Bahía, 100 Tala, editable en la pestaña Config).
9. En Config, celda B1, cargar el alias o el link de la seña. Si queda vacío, el mensaje no la menciona. La columna Seña de Pedidos arranca en Pendiente. Al pasarla a Recibida, el estado pasa a Cerrado y la fila se copia a Eventos. También se copia si marcan Cerrado a mano.
10. A las 9, un pedido de un día anterior que siga en Nuevo recibe un segundo mail, una sola vez. A los dos días de pasar a Presupuestado, si sigue ahí, llega un mail con `¿Seguimos con la fecha?`. Una sola vez. Si lo pasan a Cerrado o a No cerrado, no llega.
11. Si la planilla se creó antes de estas columnas, correr `setup` de nuevo. No borra pedidos. Agrega Parte Bahía, Parte Tala y el seguimiento, y no pisa un total que hayan escrito a mano. Hay que publicar una versión nueva del script para que el sitio use este código.
12. El sitio ya no pregunta el tipo de evento. Pegar `Code.gs` de nuevo, correr `setup` y publicar una versión nueva (paso 7). Hasta entonces, el script rechaza los pedidos sin tipo. `setup` cambia la fórmula de Mensaje de los pedidos que ya están, para que digan "tu evento" si no tienen tipo. No toca un mensaje escrito a mano.

Qué responde el script, siempre con HTTP 200. El sitio mira `ok` en el cuerpo:

- Pedido guardado: `{"ok":true,"row":2}` (`row` es la fila de la planilla; la 1 es el encabezado).
- Secreto vacío o distinto: `{"ok":false,"error":"unauthorized"}`. No escribe fila.
- Sin nombre, sin servicios, o con un origen que no es `bahia` ni `tala`: `{"ok":false,"error":"invalid"}`.
- Cualquier otro fallo: `{"ok":false,"error":"..."}`. Si el mail falla después de escribir, la fila puede haber quedado. Revisar Pedidos antes de pedir de nuevo.
