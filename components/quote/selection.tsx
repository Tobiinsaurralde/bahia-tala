"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";
import type { ReactNode } from "react";
import { SERVICIOS } from "@/lib/presupuesto";
import type { Carta, Servicio } from "@/lib/presupuesto";

type Selection = {
  servicios: Servicio[];
  carta: Carta | "";
  /** Último servicio sumado; la comanda lo usa para imprimir esa línea. */
  ultimo: Servicio | null;
  has: (servicio: Servicio) => boolean;
  toggle: (servicio: Servicio) => void;
  add: (servicio: Servicio) => void;
  remove: (servicio: Servicio) => void;
  /** Elegir carta suma la barra si no estaba. */
  setCarta: (carta: Carta) => void;
  clear: () => void;
};

const SelectionContext = createContext<Selection | null>(null);

function ordenar(servicios: Servicio[]): Servicio[] {
  return SERVICIOS.filter((servicio) => servicios.includes(servicio));
}

export function SelectionProvider({ children }: { children: ReactNode }) {
  const [servicios, setServicios] = useState<Servicio[]>([]);
  const [carta, setCartaState] = useState<Carta | "">("");
  const [ultimo, setUltimo] = useState<Servicio | null>(null);

  const add = useCallback((servicio: Servicio) => {
    setServicios((prev) => (prev.includes(servicio) ? prev : ordenar([...prev, servicio])));
    setUltimo(servicio);
  }, []);

  const remove = useCallback((servicio: Servicio) => {
    setServicios((prev) => prev.filter((item) => item !== servicio));
    if (servicio === "barra") setCartaState("");
    setUltimo((prev) => (prev === servicio ? null : prev));
  }, []);

  const toggle = useCallback(
    (servicio: Servicio) => {
      if (servicios.includes(servicio)) remove(servicio);
      else add(servicio);
    },
    [servicios, add, remove],
  );

  const setCarta = useCallback(
    (next: Carta) => {
      setCartaState(next);
      add("barra");
    },
    [add],
  );

  const clear = useCallback(() => {
    setServicios([]);
    setCartaState("");
    setUltimo(null);
  }, []);

  const value = useMemo<Selection>(
    () => ({
      servicios,
      carta,
      ultimo,
      has: (servicio) => servicios.includes(servicio),
      toggle,
      add,
      remove,
      setCarta,
      clear,
    }),
    [servicios, carta, ultimo, toggle, add, remove, setCarta, clear],
  );

  return <SelectionContext.Provider value={value}>{children}</SelectionContext.Provider>;
}

export function useSelection(): Selection {
  const value = useContext(SelectionContext);
  if (!value) throw new Error("useSelection necesita <SelectionProvider>.");
  return value;
}
