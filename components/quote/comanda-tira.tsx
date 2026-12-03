"use client";

import { useEffect, useState } from "react";
import "@/components/site/pedido.css";
import { SERVICIO_LABEL } from "@/lib/presupuesto";
import type { Skin } from "./comanda";
import { useSelection } from "./selection";

const PIEL = {
  bahia: {
    barra: "bg-bahia text-arena shadow-[0_16px_36px_-12px_rgb(10_10_10/0.6)]",
    lleno: "bg-peach text-bahia font-bahia font-bold",
    vacio: "bg-arena/15 text-arena font-bahia font-bold",
    resumen: "text-arena/80",
    boton: "bg-peach text-bahia focus-visible:outline-arena",
  },
  tala: {
    barra: "bg-cobalt text-cream shadow-[0_16px_36px_-12px_rgb(0_56_134/0.6)]",
    lleno: "bg-sun text-cobalt font-tala",
    vacio: "bg-cream/15 text-cream font-tala",
    resumen: "text-cream/80",
    boton: "bg-sun text-cobalt focus-visible:outline-cream",
  },
} satisfies Record<Skin, Record<string, string>>;

function primerPendiente(comanda: HTMLElement): HTMLElement | null {
  const candidatos = comanda.querySelectorAll<HTMLElement>(
    "[data-pendiente], [data-requerido], [data-enviar]",
  );
  for (const el of candidatos) {
    if (el.hasAttribute("data-pendiente") || el.hasAttribute("data-enviar")) return el;
    if (el instanceof HTMLInputElement && el.value.trim() === "") return el;
  }
  return null;
}

export function ComandaTira({ skin }: { skin: Skin }) {
  const { servicios } = useSelection();
  const [comandaVisible, setComandaVisible] = useState(false);
  const p = PIEL[skin];

  useEffect(() => {
    const comanda = document.getElementById("presupuesto");
    if (!comanda) return;
    const observer = new IntersectionObserver(([entry]) => {
      setComandaVisible(entry.isIntersecting);
    });
    observer.observe(comanda);
    return () => observer.disconnect();
  }, []);

  const n = servicios.length;

  function completar() {
    const comanda = document.getElementById("presupuesto");
    if (!comanda) return;
    const quieto = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const destino = primerPendiente(comanda);
    if (destino) {
      destino.scrollIntoView({ behavior: quieto ? "auto" : "smooth", block: "center" });
      destino.focus({ preventScroll: true });
    } else {
      comanda.scrollIntoView({ behavior: quieto ? "auto" : "smooth", block: "start" });
    }
  }

  return (
    <div
      data-field={skin}
      inert={comandaVisible}
      aria-hidden={comandaVisible || undefined}
      className={`fixed inset-x-0 bottom-0 z-40 px-3 transition-transform duration-300 ease-out motion-reduce:transition-none lg:hidden ${comandaVisible ? "translate-y-[calc(100%+24px)]" : "translate-y-0"}`}
      style={{ paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))" }}
    >
      <div className={`flex min-h-16 items-center gap-3 rounded-full py-2 pr-2 pl-2 ${p.barra}`}>
        <span
          key={n}
          aria-hidden="true"
          className={`grid size-11 shrink-0 place-items-center rounded-full text-[1.25rem] ${n > 0 ? `pedido-late ${p.lleno}` : p.vacio}`}
        >
          {n}
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-[15px] leading-5 font-bold">Tu pedido</p>
          <p className={`truncate text-[13px] leading-4 ${p.resumen}`}>
            {n > 0 ? servicios.map((s) => SERVICIO_LABEL[s]).join(", ") : "Tocá lo que querés sumar"}
          </p>
        </div>
        {n > 0 ? (
          <button
            type="button"
            onClick={completar}
            className={`inline-flex min-h-12 shrink-0 items-center rounded-full px-5 text-[15px] leading-5 font-bold ${p.boton}`}
          >
            Completar
          </button>
        ) : null}
      </div>
    </div>
  );
}
