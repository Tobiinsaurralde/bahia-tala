export const SERVICIOS = ["barra", "pizzas", "entradas", "postres"] as const;
export type Servicio = (typeof SERVICIOS)[number];
export type Origen = "bahia" | "tala";

export const SERVICIO_LABEL: Record<Servicio, string> = {
  barra: "Barra",
  pizzas: "Pizzas",
  entradas: "Entradas",
  postres: "Postres",
};

export const TIPOS = ["cumple", "casamiento", "empresa", "otro"] as const;
export type TipoEvento = (typeof TIPOS)[number];

export const TIPO_LABEL: Record<TipoEvento, string> = {
  cumple: "Cumple",
  casamiento: "Casamiento",
  empresa: "Empresa",
  otro: "Otro",
};

export const CARTAS = ["carta1", "carta2", "recomienden"] as const;
export type Carta = (typeof CARTAS)[number];

export const CARTA_LABEL: Record<Carta, string> = {
  carta1: "Carta 1",
  carta2: "Carta 2",
  recomienden: "Que me recomienden",
};

export type PresupuestoInput = {
  nombre: string;
  whatsapp: string;
  fecha: string;
  horaDesde: string;
  horaHasta: string;
  personas: number;
  lugar: string;
  tipo: TipoEvento | "";
  servicios: Servicio[];
  carta: Carta | "";
  comentarios: string;
  origen: Origen;
};

export type FieldErrors = Partial<Record<keyof PresupuestoInput, string>>;

const ORIGENES: Origen[] = ["bahia", "tala"];

// WhatsApp Argentina: 54 + 9 + 10 dígitos nacionales.
// "379 400 0000", "379 15 400 0000" y "+54 9 379 400 0000" → 5493794000000.
function stripLocalFifteen(digits: string): string {
  if (digits.startsWith("15") && digits.length === 12) return digits.slice(2);
  for (const areaLength of [2, 3, 4]) {
    if (digits.slice(areaLength, areaLength + 2) === "15") {
      return digits.slice(0, areaLength) + digits.slice(areaLength + 2);
    }
  }
  return digits;
}

function isTime(value: string): boolean {
  return /^([01]\d|2[0-3]):[0-5]\d$/.test(value);
}

function normalizeWhatsapp(raw: string): string {
  let digits = raw.replace(/\D/g, "");
  if (digits.startsWith("00")) digits = digits.slice(2);
  if (digits.startsWith("54") && digits.length >= 12) digits = digits.slice(2);
  if (digits.startsWith("0")) digits = digits.slice(1);
  if (digits.startsWith("9") && (digits.length === 11 || digits.length === 13)) {
    digits = digits.slice(1);
  }
  if (digits.length === 12) digits = stripLocalFifteen(digits);
  return digits.length === 10 ? `549${digits}` : digits;
}

export function validatePresupuesto(raw: unknown): {
  value?: PresupuestoInput;
  errors: FieldErrors;
} {
  const body = (raw ?? {}) as Partial<Record<keyof PresupuestoInput, unknown>>;
  const errors: FieldErrors = {};

  const nombre = typeof body.nombre === "string" ? body.nombre.trim() : "";
  if (nombre.length < 2 || nombre.length > 80) {
    errors.nombre = "Escribí tu nombre.";
  }

  const whatsapp = typeof body.whatsapp === "string" ? normalizeWhatsapp(body.whatsapp) : "";
  if (!/^549\d{10}$/.test(whatsapp)) {
    errors.whatsapp = "Revisá el WhatsApp, con código de área.";
  }

  const fecha = typeof body.fecha === "string" ? body.fecha : "";
  const today = new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Argentina/Buenos_Aires",
  }).format(new Date());
  if (!/^\d{4}-\d{2}-\d{2}$/.test(fecha) || fecha < today) {
    errors.fecha = "Elegí la fecha del evento.";
  }

  const personas = typeof body.personas === "number" ? body.personas : Number(body.personas);
  if (!Number.isInteger(personas) || personas < 1 || personas > 500) {
    errors.personas = "Indicá cuántas personas son.";
  }

  const horaDesde = typeof body.horaDesde === "string" ? body.horaDesde : "";
  const horaHasta = typeof body.horaHasta === "string" ? body.horaHasta : "";
  if (!isTime(horaDesde)) errors.horaDesde = "Elegí la hora de inicio.";
  if (!isTime(horaHasta)) errors.horaHasta = "Elegí la hora de fin.";

  const lugar = typeof body.lugar === "string" ? body.lugar.trim() : "";
  if (lugar.length < 3 || lugar.length > 120) {
    errors.lugar = "Decinos el lugar o la localidad.";
  }

  const tipo = TIPOS.includes(body.tipo as TipoEvento) ? (body.tipo as TipoEvento) : "";

  const servicios = Array.isArray(body.servicios)
    ? body.servicios.filter((item): item is Servicio =>
        SERVICIOS.includes(item as Servicio),
      )
    : [];
  if (servicios.length === 0) {
    errors.servicios = "Elegí al menos un servicio.";
  }

  const quiereBarra = servicios.includes("barra");
  const carta = quiereBarra && CARTAS.includes(body.carta as Carta) ? (body.carta as Carta) : "";
  if (quiereBarra && !carta) {
    errors.carta = "Elegí una carta o pedí que te recomienden.";
  }

  const comentarios = typeof body.comentarios === "string" ? body.comentarios.trim() : "";
  if (comentarios.length > 500) {
    errors.comentarios = "El comentario es muy largo.";
  }

  const origen = body.origen;
  if (origen !== "bahia" && origen !== "tala") {
    errors.origen = "Origen inválido.";
  }

  if (Object.keys(errors).length > 0 || !ORIGENES.includes(origen as Origen)) {
    return { errors };
  }

  return {
    errors,
    value: {
      nombre,
      whatsapp,
      fecha,
      horaDesde,
      horaHasta,
      personas,
      lugar,
      tipo,
      servicios,
      carta,
      comentarios,
      origen: origen as Origen,
    },
  };
}
