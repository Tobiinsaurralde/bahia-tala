"use client";

import type { ComponentType } from "react";
import "@/components/site/pedido.css";
import { EntradaIcon, Pincelada, PorcionIcon, PostreIcon, TildeIcon } from "@/components/site/tala-icons";
import type { Servicio } from "@/lib/presupuesto";
import { useSelection } from "./selection";

const FILAS: {
  servicio: Servicio;
  titulo: string;
  texto: string;
  Icono: ComponentType<{ className?: string }>;
}[] = [
  { servicio: "pizzas", titulo: "Pizzas", texto: "Napolitanas al horno, en el lugar", Icono: PorcionIcon },
  { servicio: "entradas", titulo: "Entradas", texto: "Para arrancar la mesa", Icono: EntradaIcon },
  { servicio: "postres", titulo: "Postres", texto: "Próximamente. Igual podés pedirlos.", Icono: PostreIcon },
];

export function TalaMenu() {
  const { has, toggle } = useSelection();

  return (
    <fieldset className="m-0 min-w-0 border-0 p-0 text-cobalt">
      <legend className="font-tala text-[1.625rem] leading-8">Nuestro Menú</legend>
      <Pincelada className="h-2.5 w-36 text-sun" />
      <p className="mt-1.5 text-[15px] leading-5 text-cobalt/80">Tocá lo que querés. Se suma a tu pedido.</p>
      <ul className="mt-3 grid gap-2.5">
        {FILAS.map(({ servicio, titulo, texto, Icono }) => {
          const elegida = has(servicio);
          return (
            <li key={servicio}>
              <label
                className={`group flex min-h-[4.75rem] cursor-pointer items-center gap-4 rounded-[22px] border-2 px-4 py-3 transition-[background-color,border-color,scale] duration-200 ease-out select-none active:scale-[0.985] has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-3 has-[:focus-visible]:outline-cobalt motion-reduce:transition-none ${
                  elegida
                    ? "border-cobalt bg-cobalt text-cream"
                    : "border-cobalt/15 bg-tala-paper hover:border-cobalt/40"
                }`}
              >
                <input
                  type="checkbox"
                  checked={elegida}
                  onChange={() => toggle(servicio)}
                  className="sr-only"
                />
                <span
                  aria-hidden="true"
                  className={`grid size-12 shrink-0 place-items-center rounded-2xl ${
                    elegida ? "bg-cream/10 text-sun" : "bg-cream text-sun-deep"
                  }`}
                >
                  <Icono className="size-8" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-tala text-[1.375rem] leading-7">{titulo}</span>
                  <span
                    className={`mt-0.5 block text-[15px] leading-5 ${elegida ? "text-cream/85" : "text-cobalt/75"}`}
                  >
                    {texto}
                  </span>
                </span>
                <span
                  aria-hidden="true"
                  className={`grid size-8 shrink-0 place-items-center rounded-full border-2 ${
                    elegida ? "border-sun bg-sun text-cobalt" : "border-cobalt/30 text-transparent"
                  }`}
                >
                  {elegida ? <TildeIcon key="tilde" className="pedido-tilde size-4" /> : null}
                </span>
              </label>
            </li>
          );
        })}
      </ul>
    </fieldset>
  );
}
