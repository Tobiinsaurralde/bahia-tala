import {
  CARTA_LABEL,
  SERVICIO_LABEL,
  SERVICIOS,
  TIPO_LABEL,
  type PresupuestoInput,
  type Servicio,
} from "@/lib/presupuesto";

const TALA_SERVICIOS: readonly Servicio[] = ["pizzas", "entradas", "postres"];

function destinationNumber(value: PresupuestoInput): string | undefined {
  const barra = value.servicios.includes("barra");
  const tala = value.servicios.some((servicio) => TALA_SERVICIOS.includes(servicio));

  if (barra && !tala) return process.env.BAHIA_WHATSAPP;
  if (tala && !barra) return process.env.TALA_WHATSAPP;
  if (barra && tala) {
    return value.origen === "tala" ? process.env.TALA_WHATSAPP : process.env.BAHIA_WHATSAPP;
  }
  return undefined;
}

function digitsOnly(raw: string | undefined): string | null {
  if (!raw?.trim()) return null;
  const digits = raw.replace(/\D/g, "");
  return digits.length > 0 ? digits : null;
}

function formatFecha(fecha: string): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(fecha);
  if (!match) return fecha;
  return `${match[3]}/${match[2]}/${match[1]}`;
}

function waMessage(value: PresupuestoInput): string {
  const servicios = SERVICIOS.filter((servicio) => value.servicios.includes(servicio))
    .map((servicio) => SERVICIO_LABEL[servicio])
    .join(", ");
  const lines = [
    `Hola, soy ${value.nombre}. Quiero presupuesto para un evento.`,
    "",
    `Fecha: ${formatFecha(value.fecha)}`,
    `Horario: ${value.horaDesde} a ${value.horaHasta}`,
    `Personas: ${value.personas}`,
    `Lugar: ${value.lugar}`,
  ];
  if (value.tipo) {
    lines.push(`Tipo: ${TIPO_LABEL[value.tipo]}`);
  }
  lines.push(`Servicios: ${servicios}`);
  if (value.carta) {
    lines.push(`Carta: ${CARTA_LABEL[value.carta]}`);
  }
  if (value.comentarios.trim()) {
    lines.push(`Comentario: ${value.comentarios.trim()}`);
  }
  lines.push("", value.origen === "tala" ? "Entré desde Tala Pizza." : "Entré desde Bahía.");
  return lines.join("\n");
}

export function buildWaUrl(value: PresupuestoInput): string | null {
  const phone = digitsOnly(destinationNumber(value));
  if (!phone) return null;
  return `https://wa.me/${phone}?text=${encodeURIComponent(waMessage(value))}`;
}
