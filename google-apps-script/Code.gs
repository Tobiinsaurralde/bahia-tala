/**
 * Bahía × Tala — pedidos de presupuesto.
 *
 * Pegar en la planilla: Extensiones → Apps Script.
 * Zona horaria de la planilla: America/Argentina/Buenos_Aires.
 * setup() también deja la región en es_AR. La fórmula del estimado
 * usa funciones en español y punto y coma, que es lo que lee una
 * planilla con región Argentina.
 *
 * Propiedades del script:
 *   WEBHOOK_SECRET       secreto compartido con el sitio
 *   NOTIFY_EMAIL_BAHIA   mail de aviso (vacío = no se envía)
 *   NOTIFY_EMAIL_TALA    mail de aviso (vacío = no se envía)
 */

var TZ = "America/Argentina/Buenos_Aires";

var SHEET_PEDIDOS = "Pedidos";
var SHEET_BAHIA = "Precios Bahía";
var SHEET_TALA = "Precios Tala";
var SHEET_EVENTOS = "Eventos";
var SHEET_CONFIG = "Config";

var PEDIDOS_HEADERS = [
  "Timestamp",
  "Nombre",
  "WhatsApp",
  "Fecha del evento",
  "Hora desde",
  "Hora hasta",
  "Horas",
  "Personas",
  "Lugar",
  "Tipo de evento",
  "Servicios",
  "Carta",
  "Origen",
  "Comentarios",
  "Estimado",
  "Estado",
  "Notas internas",
  "Mensaje",
  "Seña",
  "Recordatorio",
  "Parte Bahía",
  "Parte Tala",
  "Presupuestado el",
  "Seguimiento",
];

var SENAS = ["Pendiente", "Recibida"];

var PRECIOS_HEADERS = ["Clave", "Concepto", "Precio", "Unidad", "Notas"];

var EVENTOS_HEADERS = [
  "Pedido",
  "Horario",
  "Qué se llevó",
  "Contacto en el lugar",
  "Notas",
];

var SERVICIO_LABEL = {
  barra: "Barra",
  pizzas: "Pizzas",
  entradas: "Entradas",
  postres: "Postres",
};

var SERVICIO_ORDER = ["barra", "pizzas", "entradas", "postres"];

var ESTADOS = ["Nuevo", "Presupuestado", "Cerrado", "No cerrado"];

var SEED_BAHIA = [
  ["carta1", "Carta 1", 0, "por persona", "EJEMPLO — reemplazar. Cubre las horas incluidas."],
  ["carta2", "Carta 2", 0, "por persona", "EJEMPLO — reemplazar. Cubre las horas incluidas."],
  ["hora_extra", "Hora extra de barra", 0, "por hora", "EJEMPLO — reemplazar. Se suma por cada hora que pase de las horas incluidas. No es por persona."],
  ["horas_incluidas", "Horas incluidas en la carta", 4, "horas", "Cambiá el 4 si la carta cubre otra cantidad de horas."],
];

var TIPO_LABEL = {
  cumple: "Cumple",
  casamiento: "Casamiento",
  empresa: "Empresa",
  otro: "Otro",
};

var CARTA_LABEL = {
  carta1: "Carta 1",
  carta2: "Carta 2",
  recomienden: "A recomendar",
};

var SEED_TALA = [
  ["pizzas", "Pizzas", 0, "por persona", "EJEMPLO — reemplazar"],
  ["entradas", "Entradas", 0, "por persona", "EJEMPLO — reemplazar"],
  ["postres", "Postres", 0, "por persona", "EJEMPLO — reemplazar"],
];

function setup() {
  var ss = spreadsheet_();
  ss.setSpreadsheetTimeZone(TZ);
  ss.setSpreadsheetLocale("es_AR");

  var pedidos = ensureSheet_(ss, SHEET_PEDIDOS, PEDIDOS_HEADERS, null);
  formatPedidos_(pedidos);

  var bahia = ensureSheet_(ss, SHEET_BAHIA, PRECIOS_HEADERS, SEED_BAHIA);
  formatPrecios_(bahia);

  var tala = ensureSheet_(ss, SHEET_TALA, PRECIOS_HEADERS, SEED_TALA);
  formatPrecios_(tala);

  ensureSheet_(ss, SHEET_EVENTOS, EVENTOS_HEADERS, null);
  extendHeaders_(pedidos, PEDIDOS_HEADERS);
  fillSena_(pedidos);
  aplicarPartes_(pedidos);
  ensureConfig_(ss);
  instalarAvisoDiario();
}

function doPost(e) {
  try {
    var body = JSON.parse(e.postData.contents);
    var storedSecret = PropertiesService.getScriptProperties().getProperty("WEBHOOK_SECRET");
    var givenSecret = body && typeof body === "object" ? body.secret : "";
    if (!storedSecret || givenSecret !== storedSecret) {
      return json({ ok: false, error: "unauthorized" });
    }

    var pedido = parsePedido_(body);
    if (!pedido) {
      return json({ ok: false, error: "invalid" });
    }

    var ss = spreadsheet_();
    ensureConfig_(ss);
    var sheet = ss.getSheetByName(SHEET_PEDIDOS);
    if (!sheet || sheet.getLastRow() < 1) {
      throw new Error("No existe la pestaña Pedidos. Ejecutá setup().");
    }

    var lock = LockService.getScriptLock();
    lock.waitLock(15000);
    var row;
    try {
      row = sheet.getLastRow() + 1;
      writePedido_(sheet, row, pedido);
      SpreadsheetApp.flush();
    } finally {
      lock.releaseLock();
    }

    var estimado = sheet.getRange(row, 15).getValue();
    var partes = sheet.getRange(row, 21, 1, 2).getValues()[0];
    var contexto = contextoFecha_(sheet, pedido.fecha, pedido.servicios, pedido.personas, row);
    notify_(pedido, row, estimado, contexto, partes[0], partes[1]);
    return json({ ok: true, row: row });
  } catch (err) {
    return json({ ok: false, error: String(err) });
  }
}

function doGet() {
  return json({ ok: true });
}

function json(payload) {
  return ContentService.createTextOutput(JSON.stringify(payload)).setMimeType(
    ContentService.MimeType.JSON
  );
}

function spreadsheet_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  if (!ss) {
    throw new Error("El script tiene que estar unido a la planilla (Extensiones → Apps Script).");
  }
  return ss;
}

function ensureSheet_(ss, name, headers, seedRows) {
  var sheet = ss.getSheetByName(name);
  if (!sheet) {
    sheet = ss.insertSheet(name);
  }
  if (sheet.getLastRow() === 0) {
    sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
    sheet.getRange(1, 1, 1, headers.length).setFontWeight("bold");
    sheet.setFrozenRows(1);
  }
  if (sheet.getFrozenRows() < 1) {
    sheet.setFrozenRows(1);
  }
  if (sheet.getLastRow() < 2 && seedRows && seedRows.length) {
    sheet.getRange(2, 1, seedRows.length, seedRows[0].length).setValues(seedRows);
  }
  return sheet;
}

function formatPedidos_(sheet) {
  sheet.getRange("A:A").setNumberFormat("yyyy-mm-dd hh:mm");
  sheet.getRange("C:C").setNumberFormat("@");
  sheet.getRange("D:D").setNumberFormat("@");
  sheet.getRange("E:F").setNumberFormat("hh:mm");
  sheet.getRange("G:G").setNumberFormat("0.00");
  sheet.getRange("H:H").setNumberFormat("0");
  sheet.getRange("O:O").setNumberFormat("#,##0.00");
  sheet.getRange("U:V").setNumberFormat("#,##0.00");
  sheet.getRange("W:X").setNumberFormat("@");
  sheet.getRange("R:R").setWrap(true);
  sheet.getRange("T:T").setNumberFormat("@");
  var estado = SpreadsheetApp.newDataValidation()
    .requireValueInList(ESTADOS, true)
    .setAllowInvalid(true)
    .build();
  sheet.getRange("P2:P").setDataValidation(estado);
  var sena = SpreadsheetApp.newDataValidation()
    .requireValueInList(SENAS, true)
    .setAllowInvalid(true)
    .build();
  sheet.getRange("S2:S").setDataValidation(sena);
}

function formatPrecios_(sheet) {
  sheet.getRange("C2:C").setNumberFormat("#,##0.00");
}

function parsePedido_(body) {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return null;
  }

  var nombre = typeof body.nombre === "string" ? body.nombre.trim() : "";
  if (!nombre) {
    return null;
  }
  if (body.origen !== "bahia" && body.origen !== "tala") {
    return null;
  }
  if (!Array.isArray(body.servicios) || body.servicios.length === 0) {
    return null;
  }

  var chosen = {};
  var i;
  for (i = 0; i < body.servicios.length; i++) {
    if (!SERVICIO_LABEL[body.servicios[i]]) {
      return null;
    }
    chosen[body.servicios[i]] = true;
  }

  var labels = [];
  for (i = 0; i < SERVICIO_ORDER.length; i++) {
    if (chosen[SERVICIO_ORDER[i]]) {
      labels.push(SERVICIO_LABEL[SERVICIO_ORDER[i]]);
    }
  }
  if (labels.length === 0) {
    return null;
  }

  var horaDesde = typeof body.horaDesde === "string" ? body.horaDesde.trim() : "";
  var horaHasta = typeof body.horaHasta === "string" ? body.horaHasta.trim() : "";
  if (!/^\d{2}:\d{2}$/.test(horaDesde) || !/^\d{2}:\d{2}$/.test(horaHasta)) {
    return null;
  }
  var tipoVacio =
    body.tipo === undefined ||
    body.tipo === null ||
    (typeof body.tipo === "string" && body.tipo.trim() === "");
  if (!tipoVacio && !TIPO_LABEL[body.tipo]) {
    return null;
  }
  if (chosen.barra && !CARTA_LABEL[body.carta]) {
    return null;
  }

  var personas = Number(body.personas);
  return {
    nombre: nombre,
    whatsapp: typeof body.whatsapp === "string" ? body.whatsapp.trim() : "",
    fecha: typeof body.fecha === "string" ? body.fecha.trim() : "",
    horaDesde: horaDesde,
    horaHasta: horaHasta,
    personas: isFinite(personas) ? personas : "",
    lugar: typeof body.lugar === "string" ? body.lugar.trim() : "",
    tipo: tipoVacio ? "" : TIPO_LABEL[body.tipo],
    servicios: labels.join(", "),
    carta: chosen.barra ? CARTA_LABEL[body.carta] : "",
    origen: body.origen === "bahia" ? "Bahía" : "Tala Pizza",
    origenFrase: body.origen === "bahia" ? "vino de Bahía" : "vino de Tala Pizza",
    comentarios: typeof body.comentarios === "string" ? body.comentarios.trim() : "",
  };
}

function timeOnSheet_(hhmm) {
  var parts = hhmm.split(":");
  return new Date(1899, 11, 30, Number(parts[0]), Number(parts[1]), 0);
}

function writePedido_(sheet, row, pedido) {
  sheet.getRange(row, 1, 1, 24).setValues([[
    new Date(),
    pedido.nombre,
    pedido.whatsapp,
    pedido.fecha,
    timeOnSheet_(pedido.horaDesde),
    timeOnSheet_(pedido.horaHasta),
    "",
    pedido.personas,
    pedido.lugar,
    pedido.tipo,
    pedido.servicios,
    pedido.carta,
    pedido.origen,
    pedido.comentarios,
    "",
    "Nuevo",
    "",
    "",
    "Pendiente",
    "",
    "",
    "",
    "",
    "",
  ]]);
  sheet.getRange(row, 3).setNumberFormat("@").setValue(pedido.whatsapp);
  sheet.getRange(row, 4).setNumberFormat("@").setValue(pedido.fecha);
  sheet.getRange(row, 1).setNumberFormat("yyyy-mm-dd hh:mm");
  sheet.getRange(row, 5, 1, 2).setNumberFormat("hh:mm");
  sheet.getRange(row, 5).setValue(timeOnSheet_(pedido.horaDesde));
  sheet.getRange(row, 6).setValue(timeOnSheet_(pedido.horaHasta));
  sheet.getRange(row, 7).setFormula(horasFormula_(row)).setNumberFormat("0.00");
  sheet.getRange(row, 8).setNumberFormat("0");
  sheet.getRange(row, 21).setFormula(parteBahiaFormula_(row)).setNumberFormat("#,##0.00");
  sheet.getRange(row, 22).setFormula(parteTalaFormula_(row)).setNumberFormat("#,##0.00");
  sheet.getRange(row, 15).setFormula(estimadoFormula_(row)).setNumberFormat("#,##0.00");
  sheet.getRange(row, 18).setFormula(mensajeFormula_(row)).setWrap(true);
}

function horasFormula_(row) {
  var s = ";";
  return (
    "=SI(O(E" + row + '=""' + s + "F" + row + '="")' + s + '""' + s +
    "REDONDEAR(SI(F" + row + ">=E" + row + s + "(F" + row + "-E" + row + ")*24" + s +
    "(F" + row + "+1-E" + row + ")*24)" + s + "2))"
  );
}

function price_(key, sheetName, s) {
  return (
    'SI.ERROR(BUSCARV("' + key + '"' + s +
    "'" + sheetName + "'!A:C" + s +
    "3" + s +
    "FALSO)" + s +
    "0)"
  );
}

function parteBahiaFormula_(row) {
  var s = ";";
  var personas = "H" + row;
  var horas = "G" + row;
  var servicios = "K" + row;
  var carta = "L" + row;
  var cartaPrecio =
    'SI(ESNUMERO(HALLAR("Carta 2"' + s + carta + "))" + s +
    price_("carta2", SHEET_BAHIA, s) + s +
    price_("carta1", SHEET_BAHIA, s) + ")";
  var extra =
    "SI(ESNUMERO(" + horas + ")" + s +
    "MAX(0" + s + horas + "-" + price_("horas_incluidas", SHEET_BAHIA, s) + ")*" +
    price_("hora_extra", SHEET_BAHIA, s) + s +
    "0)";
  return (
    '=SI(ESNUMERO(HALLAR("Barra"' + s + servicios + "))" + s +
    personas + "*(" + cartaPrecio + ")+" + extra + s +
    "0)"
  );
}

function parteTalaFormula_(row) {
  var s = ";";
  var personas = "H" + row;
  var servicios = "K" + row;
  return (
    "=" + personas + "*(" +
    'SI(ESNUMERO(HALLAR("Pizzas"' + s + servicios + "))" + s + price_("pizzas", SHEET_TALA, s) + s + "0)+" +
    'SI(ESNUMERO(HALLAR("Entradas"' + s + servicios + "))" + s + price_("entradas", SHEET_TALA, s) + s + "0)+" +
    'SI(ESNUMERO(HALLAR("Postres"' + s + servicios + "))" + s + price_("postres", SHEET_TALA, s) + s + "0))"
  );
}

function estimadoFormula_(row) {
  return "=U" + row + "+V" + row;
}

function mensajeFormula_(row) {
  var fecha =
    'DERECHA(D' + row + ';2)&"/"&EXTRAE(D' + row + ';6;2)&"/"&IZQUIERDA(D' + row + ';4)';
  var carta = 'SI(L' + row + '="";".";". Carta: "&L' + row + '&".")';
  return (
    '="Hola "&B' + row +
    '&". Presupuesto para tu "&SI(J' + row + '="";"evento";J' + row + ')' +
    '&" del "&' + fecha +
    '&", de "&TEXTO(E' + row + ';"hh:mm")&" a "&TEXTO(F' + row + ';"hh:mm")' +
    '&", en "&I' + row +
    '&". "&H' + row +
    '&" personas."&CARACTER(10)&"Servicios: "&K' + row +
    "&" + carta +
    '&SI(U' + row + '>0;CARACTER(10)&"Bahía: "&TEXTO(U' + row + ';"#.##0");"")' +
    '&SI(V' + row + '>0;CARACTER(10)&"Tala: "&TEXTO(V' + row + ';"#.##0");"")' +
    '&CARACTER(10)&"Total: "&TEXTO(O' + row + ';"#.##0")' +
    '&SI(Config!B1="";"";CARACTER(10)&"Para reservar la fecha, la seña es "&Config!B1&".")' +
    '&CARACTER(10)&CARACTER(10)&"¿Lo confirmamos?"'
  );
}

function pesos_(value) {
  var rounded = Math.round(Number(value) || 0);
  return String(rounded).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

function fechaCorta_(iso) {
  var match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso || "");
  return match ? match[3] + "/" + match[2] + "/" + match[1] : iso;
}

function mensajeTexto_(pedido, estimado, sena, parteBahia, parteTala) {
  var carta = pedido.carta ? " Carta: " + pedido.carta + "." : "";
  var lines = [
    "Hola " + pedido.nombre + ". Presupuesto para tu " + (String(pedido.tipo || "").trim() || "evento") +
      " del " + fechaCorta_(pedido.fecha) + ", de " + pedido.horaDesde + " a " + pedido.horaHasta +
      ", en " + pedido.lugar + ". " + pedido.personas + " personas.",
    "Servicios: " + pedido.servicios + "." + carta,
  ];
  if (Number(parteBahia) > 0) lines.push("Bahía: " + pesos_(parteBahia));
  if (Number(parteTala) > 0) lines.push("Tala: " + pesos_(parteTala));
  lines.push("Total: " + pesos_(estimado));
  if (sena) lines.push("Para reservar la fecha, la seña es " + sena + ".");
  lines.push("", "¿Lo confirmamos?");
  return lines.join("\n");
}

function seguimientoTexto_(pedido) {
  return "Hola " + pedido.nombre + ". ¿Seguimos con el " + fechaCorta_(pedido.fecha) + "?";
}

function diasEntre_(desde, hasta) {
  var a = Date.parse(desde + "T12:00:00");
  var b = Date.parse(hasta + "T12:00:00");
  if (!isFinite(a) || !isFinite(b)) return 0;
  return Math.round((b - a) / 86400000);
}

function notify_(pedido, row, estimado, contexto, parteBahia, parteTala) {
  var sena = senaTexto_();
  var cabeza = [];
  if (contexto && contexto.alertas.length) {
    cabeza.push("AVISO");
    cabeza.push(contexto.alertas.join("\n"));
    cabeza.push("");
  }
  if (contexto && contexto.otros.length) {
    cabeza.push("Ese día también está: " + contexto.otros.join("; ") + ".");
    cabeza.push("");
  }
  var body = cabeza.concat([
    "Fila " + row,
    "",
    "Nombre: " + pedido.nombre,
    "WhatsApp: " + pedido.whatsapp,
    "Fecha: " + pedido.fecha,
    "Horario: " + pedido.horaDesde + " a " + pedido.horaHasta,
    "Personas: " + pedido.personas,
    "Lugar: " + pedido.lugar,
    "Tipo: " + (pedido.tipo || "—"),
    "Servicios: " + pedido.servicios,
    "Carta: " + (pedido.carta || "—"),
    "Origen: " + pedido.origenFrase,
    "Comentarios: " + pedido.comentarios,
    "",
    "Texto para responder:",
    mensajeTexto_(pedido, estimado, sena, parteBahia, parteTala),
    "",
    "Si cambiás Parte Bahía o Parte Tala, el total y el mensaje se actualizan solos.",
  ]).join("\n");
  enviar_(
    "Nuevo pedido · " + pedido.servicios + " · " + pedido.personas + " personas",
    body
  );
}

function enviar_(subject, body) {
  var props = PropertiesService.getScriptProperties();
  var raw = [
    props.getProperty("NOTIFY_EMAIL_BAHIA") || "",
    props.getProperty("NOTIFY_EMAIL_TALA") || "",
  ];
  var seen = {};
  var emails = [];
  var i;
  for (i = 0; i < raw.length; i++) {
    var email = String(raw[i]).trim();
    if (!email || seen[email]) continue;
    seen[email] = true;
    emails.push(email);
  }
  if (emails.length === 0) return false;
  for (i = 0; i < emails.length; i++) {
    MailApp.sendEmail(emails[i], subject, body);
  }
  return true;
}

function senaTexto_() {
  var ss = spreadsheet_();
  var sheet = ss.getSheetByName(SHEET_CONFIG);
  if (!sheet) return "";
  return String(sheet.getRange("B1").getValue() || "").trim();
}

function tope_(celda, fallback) {
  var sheet = spreadsheet_().getSheetByName(SHEET_CONFIG);
  if (!sheet) return fallback;
  var n = Number(sheet.getRange(celda).getValue());
  return isFinite(n) && n > 0 ? n : fallback;
}

function fechaCelda_(value) {
  if (Object.prototype.toString.call(value) === "[object Date]" && !isNaN(value.getTime())) {
    return Utilities.formatDate(value, TZ, "yyyy-MM-dd");
  }
  var text = String(value || "").trim();
  var match = /^(\d{4}-\d{2}-\d{2})/.exec(text);
  return match ? match[1] : text;
}

function horaCelda_(value) {
  if (Object.prototype.toString.call(value) === "[object Date]" && !isNaN(value.getTime())) {
    return Utilities.formatDate(value, TZ, "HH:mm");
  }
  var text = String(value || "").trim();
  var match = /(\d{2}:\d{2})/.exec(text);
  return match ? match[1] : text;
}

function clasificarDia_(filas, fecha, servicios, personas, row, topeBahia, topeTala) {
  var alertas = [];
  var cerrados = [];
  var otros = [];
  var i;
  for (i = 0; i < filas.length; i++) {
    var item = filas[i];
    if (item.row === row || item.fecha !== fecha || !item.nombre) continue;
    var detalle = item.nombre + " · " + item.servicios + " · " + item.personas + " personas";
    if (item.estado === "Cerrado") cerrados.push(detalle);
    else otros.push(item.nombre + " · " + item.estado + " · " + item.servicios + " · " + item.personas + " personas");
  }
  if (cerrados.length) {
    alertas.push("Este día ya tiene un evento cerrado: " + cerrados.join("; ") + ".");
  }
  var texto = String(servicios || "");
  var gente = Number(personas);
  if (texto.indexOf("Barra") !== -1 && gente > topeBahia) {
    alertas.push("Piden " + gente + " personas para Bahía. El tope es " + topeBahia + ".");
  }
  if (
    (texto.indexOf("Pizzas") !== -1 || texto.indexOf("Entradas") !== -1 || texto.indexOf("Postres") !== -1) &&
    gente > topeTala
  ) {
    alertas.push("Piden " + gente + " personas para Tala. El tope es " + topeTala + ".");
  }
  return { alertas: alertas, otros: otros };
}

function contextoFecha_(sheet, fecha, servicios, personas, row) {
  var last = sheet.getLastRow();
  var filas = [];
  if (last >= 2) {
    var values = sheet.getRange(2, 1, last - 1, 16).getValues();
    var i;
    for (i = 0; i < values.length; i++) {
      filas.push({
        row: i + 2,
        fecha: fechaCelda_(values[i][3]),
        nombre: String(values[i][1] || "").trim(),
        servicios: String(values[i][10] || ""),
        personas: values[i][7],
        estado: String(values[i][15] || ""),
      });
    }
  }
  return clasificarDia_(filas, fecha, servicios, personas, row, tope_("B2", 200), tope_("B3", 100));
}

function ensureConfig_(ss) {
  var sheet = ss.getSheetByName(SHEET_CONFIG);
  if (!sheet) sheet = ss.insertSheet(SHEET_CONFIG);
  if (sheet.getLastRow() === 0) {
    sheet.getRange(1, 1, 4, 2).setValues([
      ["Seña", ""],
      ["Tope Bahía", 200],
      ["Tope Tala", 100],
      ["Nota", "En Seña va el alias o el link. Si queda vacío, el mensaje no habla de la seña. Los topes solo avisan en el mail."],
    ]);
    sheet.getRange(1, 1, 4, 1).setFontWeight("bold");
    sheet.setColumnWidth(1, 140);
    sheet.setColumnWidth(2, 460);
    sheet.getRange("B1").setWrap(true);
    sheet.getRange("B4").setWrap(true);
  }
  return sheet;
}

function extendHeaders_(sheet, headers) {
  if (sheet.getLastRow() < 1) return;
  var width = Math.max(sheet.getLastColumn(), headers.length);
  var current = sheet.getRange(1, 1, 1, width).getValues()[0];
  var i;
  for (i = 0; i < headers.length; i++) {
    if (!current[i]) sheet.getRange(1, i + 1).setValue(headers[i]).setFontWeight("bold");
  }
}

function fillSena_(sheet) {
  var last = sheet.getLastRow();
  if (last < 2) return;
  var nombres = sheet.getRange(2, 2, last - 1, 1).getValues();
  var senas = sheet.getRange(2, 19, last - 1, 1).getValues();
  var i;
  var changed = false;
  for (i = 0; i < senas.length; i++) {
    if (String(nombres[i][0] || "").trim() && !String(senas[i][0] || "").trim()) {
      senas[i][0] = "Pendiente";
      changed = true;
    }
  }
  if (changed) sheet.getRange(2, 19, last - 1, 1).setValues(senas);
}

function aplicarPartes_(sheet) {
  var last = sheet.getLastRow();
  if (last < 2) return;
  var count = last - 1;
  var today = Utilities.formatDate(new Date(), TZ, "yyyy-MM-dd");
  var nombres = sheet.getRange(2, 2, count, 1).getValues();
  var totales = sheet.getRange(2, 15, count, 1).getFormulas();
  var valores = sheet.getRange(2, 15, count, 1).getValues();
  var mensajes = sheet.getRange(2, 18, count, 1).getFormulas();
  var estados = sheet.getRange(2, 16, count, 1).getValues();
  var bahia = sheet.getRange(2, 21, count, 1).getFormulas();
  var tala = sheet.getRange(2, 22, count, 1).getFormulas();
  var fechas = sheet.getRange(2, 23, count, 1).getValues();
  var i;
  for (i = 0; i < count; i++) {
    if (!String(nombres[i][0] || "").trim()) continue;
    var row = i + 2;
    if (!bahia[i][0]) sheet.getRange(row, 21).setFormula(parteBahiaFormula_(row));
    if (!tala[i][0]) sheet.getRange(row, 22).setFormula(parteTalaFormula_(row));
    var total = String(totales[i][0] || "");
    var vacio = valores[i][0] === "" || valores[i][0] === null;
    if (total.indexOf("U" + row) === -1 && (total.indexOf("BUSCARV") !== -1 || vacio)) {
      sheet.getRange(row, 15).setFormula(estimadoFormula_(row));
    }
    var mensaje = String(mensajes[i][0] || "");
    if (mensaje && (mensaje.indexOf("Bahía:") === -1 || mensaje.indexOf('"evento"') === -1)) {
      sheet.getRange(row, 18).setFormula(mensajeFormula_(row));
    }
    if (String(estados[i][0] || "") === "Presupuestado" && !String(fechas[i][0] || "").trim()) {
      sheet.getRange(row, 23).setNumberFormat("@").setValue(today);
    }
  }
}

function instalarAvisoDiario() {
  var triggers = ScriptApp.getProjectTriggers();
  var i;
  for (i = 0; i < triggers.length; i++) {
    if (triggers[i].getHandlerFunction() === "avisoNuevos") return;
  }
  ScriptApp.newTrigger("avisoNuevos").timeBased().atHour(9).everyDays(1).inTimezone(TZ).create();
}

function avisoNuevos() {
  var sheet = spreadsheet_().getSheetByName(SHEET_PEDIDOS);
  if (!sheet || sheet.getLastRow() < 2) return;
  var today = Utilities.formatDate(new Date(), TZ, "yyyy-MM-dd");
  var last = sheet.getLastRow();
  var rows = sheet.getRange(2, 1, last - 1, 24).getValues();
  var sena = senaTexto_();
  var i;
  for (i = 0; i < rows.length; i++) {
    var estado = String(rows[i][15] || "");
    var row = i + 2;
    var pedido = {
      nombre: String(rows[i][1] || ""),
      whatsapp: String(rows[i][2] || ""),
      fecha: fechaCelda_(rows[i][3]),
      horaDesde: horaCelda_(rows[i][4]),
      horaHasta: horaCelda_(rows[i][5]),
      personas: rows[i][7],
      lugar: String(rows[i][8] || ""),
      tipo: String(rows[i][9] || ""),
      servicios: String(rows[i][10] || ""),
      carta: String(rows[i][11] || ""),
    };
    if (estado === "Nuevo" && !String(rows[i][19] || "").trim()) {
      var ingreso = fechaCelda_(rows[i][0]);
      if (ingreso && ingreso < today) {
        var sent = enviar_(
          "Sigue en Nuevo · " + pedido.servicios + " · " + pedido.personas + " personas",
          "Sigue en Nuevo, fila " + row + ".\n\nTexto para responder:\n" +
            mensajeTexto_(pedido, rows[i][14], sena, rows[i][20], rows[i][21])
        );
        if (sent) sheet.getRange(row, 20).setValue(today);
      }
    }
    if (estado !== "Presupuestado") continue;
    if (String(rows[i][23] || "").trim()) continue;
    var desde = fechaCelda_(rows[i][22]);
    if (!desde || diasEntre_(desde, today) < 2) continue;
    var followed = enviar_(
      "¿Seguimos con la fecha? · " + pedido.nombre,
      "Fila " + row + ".\n\nTexto para responder:\n" + seguimientoTexto_(pedido)
    );
    if (followed) sheet.getRange(row, 24).setValue(today);
  }
}

function onEdit(e) {
  try {
    if (!e || !e.range) return;
    var sheet = e.range.getSheet();
    if (sheet.getName() !== SHEET_PEDIDOS) return;
    var startCol = e.range.getColumn();
    var endCol = startCol + e.range.getNumColumns() - 1;
    var start = e.range.getRow();
    var count = e.range.getNumRows();
    var today = Utilities.formatDate(new Date(), TZ, "yyyy-MM-dd");
    var tocaEstado = startCol <= 16 && endCol >= 16;
    var tocaSena = startCol <= 19 && endCol >= 19;
    if (!tocaEstado && !tocaSena) return;
    var i;
    for (i = 0; i < count; i++) {
      var row = start + i;
      if (row < 2) continue;
      if (tocaEstado) {
        var estado = String(sheet.getRange(row, 16).getValue());
        if (estado === "Cerrado") copiarEvento_(sheet, row);
        if (estado === "Presupuestado" && String(e.oldValue || "") !== "Presupuestado") {
          sheet.getRange(row, 23).setNumberFormat("@").setValue(today);
          sheet.getRange(row, 24).setValue("");
        }
      }
      if (tocaSena && String(sheet.getRange(row, 19).getValue()) === "Recibida") {
        if (String(sheet.getRange(row, 16).getValue()) !== "Cerrado") {
          sheet.getRange(row, 16).setValue("Cerrado");
        }
        copiarEvento_(sheet, row);
      }
    }
  } catch (err) {}
}

function copiarEvento_(pedidos, row) {
  var eventos = pedidos.getParent().getSheetByName(SHEET_EVENTOS);
  if (!eventos) return;
  var marca = "Fila " + row;
  var last = eventos.getLastRow();
  if (last >= 2) {
    var ids = eventos.getRange(2, 1, last - 1, 1).getValues();
    var i;
    for (i = 0; i < ids.length; i++) {
      if (String(ids[i][0]).indexOf(marca + " ") === 0 || String(ids[i][0]) === marca) return;
    }
  }
  var values = pedidos.getRange(row, 1, 1, 12).getValues()[0];
  var carta = String(values[11] || "").trim();
  var servicios = String(values[10] || "");
  eventos.appendRow([
    marca + " · " + values[1],
    horaCelda_(values[4]) + " a " + horaCelda_(values[5]),
    servicios + (carta ? " · " + carta : ""),
    String(values[1] || "") + " · " + String(values[2] || ""),
    "",
  ]);
}
