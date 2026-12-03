"use client";

import { useEffect, useId, useRef } from "react";
import "@/components/site/pedido.css";
import { CharlaIcon } from "@/components/site/bahia-icons";
import { TildeIcon } from "@/components/site/tala-icons";
import { CARTA_LABEL, CARTAS } from "@/lib/presupuesto";
import { useSelection } from "./selection";

export function CartaPicker({ hint }: { hint?: string }) {
  const { carta, has, remove, setCarta } = useSelection();
  const nombre = useId();
  const enPedido = has("barra");
  const primeraRef = useRef<HTMLInputElement>(null);
  const focoPendiente = useRef(false);

  useEffect(() => {
    if (!focoPendiente.current) return;
    focoPendiente.current = false;
    primeraRef.current?.focus();
  }, [enPedido]);

  return (
    <div className="text-bahia">
      <fieldset className="m-0 min-w-0 border-0 p-0">
        <legend className="font-bahia text-[1.375rem] leading-7 font-bold tracking-[0.06em] uppercase">
          Elegí la carta
        </legend>
        <p className="mt-1 text-[15px] leading-5 text-bahia/75">Al elegirla, la barra se suma a tu pedido.</p>
        <div className="mt-4 grid grid-cols-2 gap-2.5">
          {CARTAS.map((item, index) => {
            const elegida = carta === item;
            const recomienden = item === "recomienden";
            return (
              <label
                key={item}
                className={`flex min-h-16 cursor-pointer items-center gap-3 rounded-[20px] border-2 px-4 py-3 transition-[background-color,border-color,scale] duration-200 ease-out select-none active:scale-[0.985] has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-3 has-[:focus-visible]:outline-bahia motion-reduce:transition-none ${
                  recomienden ? "col-span-2" : ""
                } ${elegida ? "border-bahia bg-bahia text-arena" : "border-bahia/15 bg-white hover:border-bahia/40"}`}
              >
                <input
                  ref={index === 0 ? primeraRef : undefined}
                  type="radio"
                  name={nombre}
                  value={item}
                  checked={elegida}
                  onChange={() => setCarta(item)}
                  className="sr-only"
                />
                {recomienden ? (
                  <CharlaIcon className={`size-6 shrink-0 ${elegida ? "text-peach" : "text-bahia"}`} />
                ) : null}
                <span className="min-w-0 flex-1">
                  <span className="block font-bahia text-[1.0625rem] leading-6 font-bold tracking-[0.06em] uppercase">
                    {CARTA_LABEL[item]}
                  </span>
                  {recomienden ? (
                    <span className={`block text-[14px] leading-5 ${elegida ? "text-arena/80" : "text-bahia/70"}`}>
                      La definen con vos
                    </span>
                  ) : null}
                </span>
                <span
                  aria-hidden="true"
                  className={`grid size-7 shrink-0 place-items-center rounded-full border-2 ${
                    elegida ? "border-peach bg-peach text-bahia" : "border-bahia/25 text-transparent"
                  }`}
                >
                  {elegida ? <TildeIcon key="tilde" className="pedido-tilde size-3.5" /> : null}
                </span>
              </label>
            );
          })}
        </div>
        {hint ? <p className="mt-3 text-[14px] leading-5 text-bahia/70">{hint}</p> : null}
      </fieldset>

      {enPedido ? (
        <div className="mt-3 flex min-h-11 items-center justify-between gap-4">
          <p className="text-[15px] leading-5 font-semibold">
            {carta ? "La barra está en tu pedido." : "La barra está en tu pedido. Falta elegir la carta."}
          </p>
          <button
            type="button"
            onClick={() => {
              focoPendiente.current = true;
              remove("barra");
            }}
            className="inline-flex min-h-11 shrink-0 items-center px-2 text-[15px] font-semibold underline decoration-peach decoration-2 underline-offset-[6px] hover:decoration-bahia"
          >
            Quitar
          </button>
        </div>
      ) : null}
    </div>
  );
}
