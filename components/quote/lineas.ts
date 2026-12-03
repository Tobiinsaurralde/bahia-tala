import type { Servicio } from "@/lib/presupuesto";

export const QUITAR: Record<Servicio, string> = {
  barra: "Quitar barra",
  pizzas: "Quitar pizzas",
  entradas: "Quitar entradas",
  postres: "Quitar postres",
};

const TALA: readonly Servicio[] = ["pizzas", "entradas", "postres"];

export function esTala(servicio: Servicio): boolean {
  return TALA.includes(servicio);
}
