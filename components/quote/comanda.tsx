"use client";

import {
  createContext,
  useContext,
  useEffect,
  useId,
  useRef,
  useState,
  useSyncExternalStore,
  type FormEvent,
  type ReactNode,
} from "react";
import {
  CARTA_LABEL,
  CARTAS,
  SERVICIO_LABEL,
  SERVICIOS,
  validatePresupuesto,
  type Carta,
  type FieldErrors,
  type Origen,
  type PresupuestoInput,
  type Servicio,
} from "@/lib/presupuesto";
import { PalabraSol } from "@/components/site/bahia-icons";
import { BrandMark } from "@/components/site/brand-mark";
import "@/components/site/pedido.css";
import {
  CopaIcon,
  EntradaIcon,
  MasIcon,
  PorcionIcon,
  PostreIcon,
  Resaltado,
} from "@/components/site/tala-icons";
import { WhatsAppIcon, XIcon } from "./icons";
import { QUITAR, esTala } from "./lineas";
import { useSelection } from "./selection";

type FocusField =
  | "servicios"
  | "carta"
  | "nombre"
  | "whatsapp"
  | "fecha"
  | "horaDesde"
  | "horaHasta"
  | "personas"
  | "lugar"
  | "comentarios";

type Outcome =
  | { kind: "network" }
  | { kind: "ready"; waUrl: string; stored: boolean; hora: string }
  | { kind: "summary"; summary: PresupuestoInput; stored: boolean; hora: string }
  | { kind: "sheet"; waUrl: string | null };

type ApiBody = {
  ok?: unknown;
  stored?: unknown;
  waUrl?: unknown;
  errors?: FieldErrors;
};

const FIELD_ORDER: FocusField[] = [
  "servicios",
  "carta",
  "nombre",
  "whatsapp",
  "fecha",
  "horaDesde",
  "horaHasta",
  "personas",
  "lugar",
  "comentarios",
];

const SIN_SERVICIOS = "Sumá al menos un servicio.";

/** Cada media hora, empezando a la mañana: un evento que termina de madrugada queda abajo de todo. */
const HORAS = Array.from({ length: 48 }, (_, i) => {
  const minutos = ((i + 16) % 48) * 30;
  return `${String(Math.floor(minutos / 60)).padStart(2, "0")}:${minutos % 60 === 0 ? "00" : "30"}`;
});

export type Skin = "bahia" | "tala";

const bahiaInput =
  "mt-1.5 block min-h-12 w-full min-w-0 scroll-mt-28 appearance-none rounded-2xl border-[1.5px] border-bahia/20 bg-white px-4 py-2.5 text-[16px] leading-6 text-bahia caret-bahia transition-[border-color,box-shadow] duration-150 placeholder:text-bahia/70 hover:border-bahia/40 focus:border-bahia focus:shadow-[0_0_0_4px_var(--peach)] focus-visible:outline-none disabled:opacity-60 aria-[invalid=true]:border-[#B3261E] motion-reduce:transition-none [&::-webkit-date-and-time-value]:min-h-6 [&::-webkit-date-and-time-value]:text-left";
const talaInput =
  "mt-1.5 block min-h-12 w-full min-w-0 scroll-mt-28 appearance-none rounded-2xl border-[1.5px] border-cobalt/25 bg-white px-4 py-2.5 text-[16px] leading-6 text-cobalt caret-cobalt transition-[border-color,box-shadow] duration-150 placeholder:text-cobalt/75 hover:border-cobalt/45 focus:border-cobalt focus:shadow-[0_0_0_4px_rgb(252_182_0/0.5)] focus-visible:outline-none disabled:opacity-60 aria-[invalid=true]:border-[#B3261E] motion-reduce:transition-none [&::-webkit-date-and-time-value]:min-h-6 [&::-webkit-date-and-time-value]:text-left";

const PIEL = {
  bahia: {
    label: "block text-[14px] leading-5 font-semibold text-bahia",
    hint: "mt-1 text-[13px] leading-5 text-bahia/70",
    error: "mt-1 text-[13px] leading-5 font-medium text-[#B3261E]",
    input: bahiaInput,
    select: `${bahiaInput} cursor-pointer bg-[length:11px_7px] bg-[right_16px_center] bg-no-repeat pr-10 bg-[url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20viewBox%3D%270%200%2010%206%27%3E%3Cpath%20d%3D%27M1%201l4%204%204-4%27%20fill%3D%27none%27%20stroke%3D%27%230A0A0A%27%20stroke-width%3D%271.6%27/%3E%3C/svg%3E")]`,
    boton:
      "inline-flex min-h-11 items-center justify-center gap-1.5 rounded-full border-2 border-bahia px-4 text-[15px] leading-5 font-bold text-bahia transition-colors hover:bg-bahia hover:text-arena",
    regla: "my-5 border-0 border-t border-bahia/10",
    wa: "mt-3 flex min-h-13 w-full items-center justify-center gap-2 rounded-full bg-bahia px-4 text-[16px] font-bold text-arena transition-colors hover:bg-black",
    tenue: "text-bahia/70",
    titulo: "font-bahia text-[1.25rem] leading-7 font-bold tracking-[0.04em] uppercase",
    panel:
      "rounded-[28px] bg-white px-5 pt-6 pb-7 text-[15px] leading-6 text-bahia shadow-[0_24px_60px_-30px_rgb(10_10_10/0.35)] ring-1 ring-bahia/10 [color-scheme:light]",
    vacio: "mt-2 rounded-2xl border-2 border-dashed border-bahia/15 p-4",
    item: "rounded-2xl bg-arena px-3 py-1",
    icono: "size-7 shrink-0 text-bahia",
    quitar:
      "-mr-1.5 grid size-11 shrink-0 place-items-center rounded-full text-bahia/70 transition-colors hover:bg-bahia/10 hover:text-bahia",
    legend: "text-[13px] leading-5 font-semibold text-bahia/70",
    chip: "inline-flex min-h-11 cursor-pointer items-center rounded-full border-2 px-3.5 text-[14px] leading-4 font-semibold select-none has-[:focus-visible]:[outline:2px_solid_var(--bahia)] has-[:focus-visible]:outline-offset-2",
    chipSi: "border-bahia bg-bahia text-arena",
    chipNo: "border-bahia/20 bg-white hover:border-bahia",
    juntos: "mt-2.5 rounded-2xl bg-peach/70 px-3 py-2.5 font-bold",
    nota: "-ml-1 inline-flex min-h-11 items-center gap-1.5 self-start px-1 text-[15px] font-bold text-bahia underline decoration-peach decoration-2 underline-offset-[6px] hover:decoration-bahia",
    enviar:
      "flex min-h-14 w-full items-center justify-center gap-2 rounded-full bg-bahia px-4 text-[16px] leading-5 font-bold text-arena shadow-[0_12px_24px_-14px_rgb(10_10_10/0.7)] transition-[background-color,scale] duration-150 hover:bg-black active:scale-[0.98] disabled:opacity-80 motion-reduce:transition-none",
  },
  tala: {
    label: "block text-[14px] leading-5 font-semibold text-cobalt",
    hint: "mt-1 text-[13px] leading-5 text-cobalt/75",
    error: "mt-1 text-[13px] leading-5 font-medium text-[#B3261E]",
    input: talaInput,
    select: `${talaInput} cursor-pointer bg-[length:11px_7px] bg-[right_16px_center] bg-no-repeat pr-10 bg-[url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20viewBox%3D%270%200%2010%206%27%3E%3Cpath%20d%3D%27M1%201l4%204%204-4%27%20fill%3D%27none%27%20stroke%3D%27%23003886%27%20stroke-width%3D%271.6%27/%3E%3C/svg%3E")]`,
    boton:
      "inline-flex min-h-11 items-center justify-center gap-1.5 rounded-full border-2 border-cobalt px-4 text-[15px] leading-5 font-bold text-cobalt transition-colors hover:bg-cobalt hover:text-cream",
    regla: "my-5 border-0 border-t border-cobalt/15",
    wa: "mt-3 flex min-h-13 w-full items-center justify-center gap-2 rounded-full bg-sun px-4 text-[16px] font-bold text-cobalt transition-colors hover:bg-sun-deep",
    tenue: "text-cobalt/75",
    titulo: "font-tala text-[1.5rem] leading-8",
    panel:
      "rounded-[28px] bg-tala-paper px-5 pt-6 pb-7 text-[15px] leading-6 text-cobalt shadow-[0_24px_60px_-30px_rgb(0_56_134/0.45)] ring-1 ring-cobalt/10 [color-scheme:light]",
    vacio: "mt-2 rounded-2xl border-2 border-dashed border-cobalt/20 p-4",
    item: "rounded-2xl bg-cream px-3 py-1",
    icono: "size-7 shrink-0 text-sun-deep",
    quitar:
      "-mr-1.5 grid size-11 shrink-0 place-items-center rounded-full text-cobalt/70 transition-colors hover:bg-cobalt/10 hover:text-cobalt",
    legend: "text-[13px] leading-5 font-semibold text-cobalt/75",
    chip: "inline-flex min-h-11 cursor-pointer items-center rounded-full border-2 px-3.5 text-[14px] leading-4 font-semibold select-none has-[:focus-visible]:[outline:2px_solid_var(--cobalt)] has-[:focus-visible]:outline-offset-2",
    chipSi: "border-cobalt bg-cobalt text-cream",
    chipNo: "border-cobalt/25 bg-white hover:border-cobalt",
    juntos: "mt-2.5 rounded-2xl bg-sun/30 px-3 py-2.5 font-bold",
    nota: "-ml-1 inline-flex min-h-11 items-center gap-1.5 self-start px-1 text-[15px] font-bold text-cobalt underline decoration-sun decoration-2 underline-offset-[6px] hover:decoration-cobalt",
    enviar:
      "flex min-h-14 w-full items-center justify-center gap-2 rounded-full bg-sun px-4 text-[16px] leading-5 font-bold text-cobalt shadow-[0_12px_24px_-14px_rgb(234_165_0/0.9)] transition-[background-color,scale] duration-150 hover:bg-sun-deep active:scale-[0.98] disabled:opacity-80 motion-reduce:transition-none",
  },
} satisfies Record<Skin, Record<string, string>>;

const SkinContext = createContext<Skin>("bahia");

function usePiel() {
  const skin = useContext(SkinContext);
  return { skin, p: PIEL[skin] };
}

const ICONO_SERVICIO: Record<Servicio, typeof PorcionIcon> = {
  barra: CopaIcon,
  pizzas: PorcionIcon,
  entradas: EntradaIcon,
  postres: PostreIcon,
};

const sinSuscripcion = () => () => {};

function hoyIso() {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Argentina/Buenos_Aires",
  }).format(new Date());
}

function horaAhora() {
  return new Intl.DateTimeFormat("es-AR", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(new Date());
}

function formatFecha(fecha: string) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(fecha);
  if (!match) return fecha;
  return `${match[3]}/${match[2]}/${match[1]}`;
}

function describedBy(...ids: Array<string | false | undefined>) {
  const value = ids.filter(Boolean).join(" ");
  return value || undefined;
}

function firstInvalid(errors: FieldErrors): FocusField | null {
  return FIELD_ORDER.find((field) => errors[field]) ?? null;
}

function safeWaUrl(value: unknown): string | null {
  if (typeof value !== "string") return null;
  try {
    const url = new URL(value);
    if (url.protocol !== "https:" || url.hostname !== "wa.me") return null;
    return value;
  } catch {
    return null;
  }
}

type Seleccion = { servicios: Servicio[]; carta: Carta | "" };

function describirCambio(antes: Seleccion, ahora: Seleccion): string {
  const sumado = ahora.servicios.find((s) => !antes.servicios.includes(s));
  if (sumado) {
    const carta = sumado === "barra" && ahora.carta ? `, ${CARTA_LABEL[ahora.carta]}` : "";
    return `Sumaste ${SERVICIO_LABEL[sumado]}${carta}`;
  }
  const quitado = antes.servicios.find((s) => !ahora.servicios.includes(s));
  if (quitado) return `Quitaste ${SERVICIO_LABEL[quitado]}`;
  if (ahora.carta && ahora.carta !== antes.carta) return `Elegiste ${CARTA_LABEL[ahora.carta]}`;
  return "";
}

function Regla() {
  const { p } = usePiel();
  return <hr className={p.regla} />;
}

/** Lo que entra al pedido aparece con un salto. */
function Impreso({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`pedido-pop ${className}`}>{children}</div>;
}

function WhatsAppLink({ href }: { href: string }) {
  const { p } = usePiel();
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={p.wa}>
      <WhatsAppIcon className="size-5" />
      Abrir WhatsApp
    </a>
  );
}

function Campo({
  id,
  label,
  error,
  errorId,
  hint,
  hintId,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  errorId: string;
  hint?: ReactNode;
  hintId?: string;
  children: ReactNode;
}) {
  const { p } = usePiel();
  return (
    <div className="min-w-0">
      <label htmlFor={id} className={p.label}>
        {label}
      </label>
      {children}
      {hint ? (
        <div id={hintId} className={p.hint}>
          {hint}
        </div>
      ) : null}
      {error ? (
        <p id={errorId} className={p.error}>
          {error}
        </p>
      ) : null}
    </div>
  );
}

export function Comanda({ origen, skin }: { origen: Origen; skin: Skin }) {
  const p = PIEL[skin];
  const enTala = skin === "tala";
  const { servicios, carta, has, add, remove, setCarta } = useSelection();
  const baseId = useId();
  const fieldId = (name: string) => `${baseId}-${name}`;
  const errorId = (name: string) => `${baseId}-${name}-error`;

  const serviciosRef = useRef<HTMLDivElement>(null);
  const cartaRef = useRef<HTMLInputElement>(null);
  const nombreRef = useRef<HTMLInputElement>(null);
  const whatsappRef = useRef<HTMLInputElement>(null);
  const fechaRef = useRef<HTMLInputElement>(null);
  const horaDesdeRef = useRef<HTMLSelectElement>(null);
  const horaHastaRef = useRef<HTMLSelectElement>(null);
  const personasRef = useRef<HTMLInputElement>(null);
  const lugarRef = useRef<HTMLInputElement>(null);
  const comentariosRef = useRef<HTMLTextAreaElement>(null);
  const pendingFieldFocus = useRef<FocusField | null>(null);
  const focoTrasSumar = useRef<"carta" | "servicios" | null>(null);
  const sendingRef = useRef(false);

  const [nombre, setNombre] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [fecha, setFecha] = useState("");
  const [horaDesde, setHoraDesde] = useState("");
  const [horaHasta, setHoraHasta] = useState("");
  const [personas, setPersonas] = useState("");
  const [lugar, setLugar] = useState("");
  const [comentarios, setComentarios] = useState("");
  const [notaAbierta, setNotaAbierta] = useState(false);
  const [focoEnCarta, setFocoEnCarta] = useState(false);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [pending, setPending] = useState(false);
  const [outcome, setOutcome] = useState<Outcome | null>(null);
  const [intento, setIntento] = useState(0);

  const hoy = useSyncExternalStore(sinSuscripcion, hoyIso, () => "");

  const [previo, setPrevio] = useState<Seleccion>({ servicios, carta });
  const [anuncio, setAnuncio] = useState("");
  if (previo.servicios !== servicios || previo.carta !== carta) {
    setPrevio({ servicios, carta });
    const texto = describirCambio(previo, { servicios, carta });
    if (texto) setAnuncio(texto);
    const sinServicios = servicios.length === 0;
    const sinCarta = servicios.includes("barra") && !carta;
    if ((errors.servicios && !sinServicios) || (errors.carta && !sinCarta)) {
      setErrors((current) => {
        const next = { ...current };
        if (!sinServicios) delete next.servicios;
        if (!sinCarta) delete next.carta;
        return next;
      });
    }
  }

  useEffect(() => {
    const field = pendingFieldFocus.current;
    if (!field) return;
    pendingFieldFocus.current = null;
    const target = {
      servicios: serviciosRef.current,
      carta: cartaRef.current,
      nombre: nombreRef.current,
      whatsapp: whatsappRef.current,
      fecha: fechaRef.current,
      horaDesde: horaDesdeRef.current,
      horaHasta: horaHastaRef.current,
      personas: personasRef.current,
      lugar: lugarRef.current,
      comentarios: comentariosRef.current,
    }[field];
    target?.focus();
  }, [errors]);

  useEffect(() => {
    const destino = focoTrasSumar.current;
    if (!destino) return;
    focoTrasSumar.current = null;
    (destino === "carta" ? cartaRef : serviciosRef).current?.focus();
  }, [servicios]);

  const barra = has("barra");
  const tala = servicios.some(esTala);
  const errorServicios = servicios.length === 0 ? errors.servicios : undefined;
  const errorCarta = barra && !carta ? errors.carta : undefined;
  const mostrarCartas = barra && (!carta || focoEnCarta);
  const notaVisible = notaAbierta || comentarios !== "" || Boolean(errors.comentarios);

  const cantidad = Number(personas);
  const avisos: string[] = [];
  if (barra && cantidad > 200) avisos.push("Bahía atiende hasta 200 personas. Igual podés pedir.");
  if (tala && cantidad > 100) avisos.push("Tala atiende hasta 100 personas. Igual podés pedir.");

  function clearFieldError(field: keyof FieldErrors) {
    setErrors((current) => {
      if (!current[field]) return current;
      const next = { ...current };
      delete next[field];
      return next;
    });
  }

  function focusErrors(nextErrors: FieldErrors) {
    const ajustados = nextErrors.servicios
      ? { ...nextErrors, servicios: SIN_SERVICIOS }
      : nextErrors;
    const field = firstInvalid(ajustados);
    if (field) pendingFieldFocus.current = field;
    setErrors(ajustados);
  }

  function quitar(servicio: Servicio) {
    serviciosRef.current?.focus({ preventScroll: true });
    remove(servicio);
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sendingRef.current) return;

    const personasValue = personas.trim() === "" ? Number.NaN : Number(personas);
    const result = validatePresupuesto({
      nombre,
      whatsapp,
      fecha,
      horaDesde,
      horaHasta,
      personas: personasValue,
      lugar,
      tipo: "",
      servicios,
      carta: servicios.includes("barra") ? carta : "",
      comentarios,
      origen,
    });

    if (!result.value) {
      setOutcome(null);
      focusErrors(result.errors);
      return;
    }

    sendingRef.current = true;
    setIntento((n) => n + 1);
    setPending(true);
    setErrors({});
    setOutcome(null);

    if (process.env.NEXT_PUBLIC_STATIC === "1") {
      setOutcome({ kind: "summary", summary: result.value, stored: false, hora: horaAhora() });
      sendingRef.current = false;
      setPending(false);
      return;
    }

    try {
      const response = await fetch("/api/presupuesto", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(result.value),
      });

      let data: ApiBody;
      try {
        data = (await response.json()) as ApiBody;
      } catch {
        setOutcome({ kind: "network" });
        return;
      }

      if (!data || typeof data.ok !== "boolean") {
        setOutcome({ kind: "network" });
        return;
      }

      const fieldErrors =
        data.errors && typeof data.errors === "object" ? data.errors : undefined;
      if (fieldErrors && Object.keys(fieldErrors).length > 0) {
        focusErrors(fieldErrors);
      }

      const waUrl = safeWaUrl(data.waUrl);
      const stored = data.stored === true;
      if (data.ok && waUrl) {
        const ventana = window.open(waUrl, "_blank");
        if (ventana) ventana.opener = null;
        setOutcome({ kind: "ready", waUrl, stored, hora: horaAhora() });
        return;
      }
      if (data.ok) {
        setOutcome({ kind: "summary", summary: result.value, stored, hora: horaAhora() });
        return;
      }
      if (waUrl) {
        setOutcome({ kind: "sheet", waUrl });
        return;
      }
      if (fieldErrors && Object.keys(fieldErrors).length > 0) {
        return;
      }
      setOutcome({ kind: "sheet", waUrl: null });
    } catch {
      setOutcome({ kind: "network" });
    } finally {
      sendingRef.current = false;
      setPending(false);
    }
  }

  const sumar = [
    { servicio: "barra" as const, texto: "Sumar barra", foco: "carta" as const },
    { servicio: "pizzas" as const, texto: "Sumar pizzas", foco: "servicios" as const },
  ];
  if (enTala) sumar.reverse();

  return (
    <SkinContext value={skin}>
      <section
        id="presupuesto"
        aria-labelledby="comanda-titulo"
        data-origen={origen}
        data-field={skin}
        className="w-full"
      >
        <div className="mx-auto w-full max-w-[400px]">
          <div className={p.panel}>
            <header className="flex items-center gap-3.5">
              {enTala ? (
                <BrandMark brand="tala" alt="" sizes="60px" className="size-15" />
              ) : (
                <BrandMark brand="bahia" alt="" sizes="72px" className="h-14 w-16" />
              )}
              <div className="min-w-0">
                {enTala ? (
                  <h2 id="comanda-titulo" className="font-tala text-[1.625rem] leading-9 whitespace-nowrap">
                    Hacé tu <Resaltado chispas={false}>pedido</Resaltado>
                  </h2>
                ) : (
                  <h2
                    id="comanda-titulo"
                    className="isolate font-bahia text-[1.375rem] leading-9 font-bold tracking-[0.04em] whitespace-nowrap uppercase"
                  >
                    Hacé tu <PalabraSol>pedido</PalabraSol>
                  </h2>
                )}
                <p className={`text-[14px] leading-5 ${p.tenue}`}>Pedido de presupuesto</p>
              </div>
            </header>

            <Regla />

            <form noValidate aria-busy={pending} onSubmit={onSubmit}>
              <fieldset disabled={pending} className="m-0 min-w-0 border-0 p-0">
                <div
                  ref={serviciosRef}
                  tabIndex={-1}
                  role="group"
                  aria-label="Servicios en tu pedido"
                  aria-describedby={describedBy(errorServicios && errorId("servicios"))}
                  className="scroll-mt-28 outline-offset-4"
                >
                  <p className={p.label}>Tu pedido</p>

                  {servicios.length === 0 ? (
                    <div className={p.vacio}>
                      <p>Todavía no sumaste nada.</p>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {sumar.map(({ servicio, texto, foco }) => (
                          <button
                            key={servicio}
                            type="button"
                            className={p.boton}
                            onClick={() => {
                              focoTrasSumar.current = foco;
                              add(servicio);
                            }}
                          >
                            <MasIcon className="size-4" />
                            {texto}
                          </button>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <ul className="mt-2 grid gap-2">
                      {SERVICIOS.filter((s) => servicios.includes(s)).map((servicio) => {
                        const Icono = ICONO_SERVICIO[servicio];
                        return (
                          <li key={servicio}>
                            <Impreso className={p.item}>
                              <div className="flex items-center gap-3">
                                <Icono className={p.icono} />
                                <span className="min-w-0 flex-1 text-[16px] leading-5 font-bold">
                                  {SERVICIO_LABEL[servicio]}
                                  {servicio === "postres" ? (
                                    <span className={`block text-[13px] font-medium ${p.tenue}`}>Próximamente</span>
                                  ) : null}
                                </span>
                                <button
                                  type="button"
                                  aria-label={QUITAR[servicio]}
                                  onClick={() => quitar(servicio)}
                                  className={p.quitar}
                                >
                                  <XIcon className="size-3.5" />
                                </button>
                              </div>

                              {servicio === "barra" ? (
                                <div className="pb-2 pl-10">
                                  {mostrarCartas ? (
                                    <fieldset
                                      className="m-0 min-w-0 border-0 p-0"
                                      aria-describedby={describedBy(errorCarta && errorId("carta"))}
                                      onFocus={() => setFocoEnCarta(true)}
                                      onBlur={(event) => {
                                        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
                                          setFocoEnCarta(false);
                                        }
                                      }}
                                    >
                                      <legend className={p.legend}>Elegí la carta</legend>
                                      <div className="mt-1 flex flex-wrap gap-1.5">
                                        {CARTAS.map((item, index) => {
                                          const elegida = carta === item;
                                          return (
                                            <label
                                              key={item}
                                              className={`${p.chip} ${elegida ? p.chipSi : p.chipNo}`}
                                            >
                                              <input
                                                ref={index === 0 ? cartaRef : undefined}
                                                type="radio"
                                                name={fieldId("carta")}
                                                value={item}
                                                checked={elegida}
                                                data-pendiente={!carta && index === 0 ? "" : undefined}
                                                onChange={() => setCarta(item)}
                                                className="sr-only"
                                              />
                                              {CARTA_LABEL[item]}
                                            </label>
                                          );
                                        })}
                                      </div>
                                      {errorCarta ? (
                                        <p id={errorId("carta")} className={p.error}>
                                          {errorCarta}
                                        </p>
                                      ) : null}
                                    </fieldset>
                                  ) : carta ? (
                                    <Impreso key={carta} className={p.tenue}>
                                      {CARTA_LABEL[carta]}
                                    </Impreso>
                                  ) : null}
                                </div>
                              ) : null}
                            </Impreso>
                          </li>
                        );
                      })}
                    </ul>
                  )}

                  {barra && tala ? <Impreso className={p.juntos}>Barra + pizza en un solo presupuesto.</Impreso> : null}

                  {errorServicios ? (
                    <p id={errorId("servicios")} className={p.error}>
                      {errorServicios}
                    </p>
                  ) : null}
                </div>

                <Regla />

                <div className="grid gap-4">
                  <Campo id={fieldId("nombre")} label="Nombre" error={errors.nombre} errorId={errorId("nombre")}>
                    <input
                      ref={nombreRef}
                      id={fieldId("nombre")}
                      name="nombre"
                      type="text"
                      autoComplete="name"
                      autoCapitalize="words"
                      maxLength={80}
                      data-requerido=""
                      value={nombre}
                      aria-invalid={Boolean(errors.nombre)}
                      aria-describedby={describedBy(errors.nombre && errorId("nombre"))}
                      aria-required="true"
                      onChange={(event) => {
                        setNombre(event.target.value);
                        clearFieldError("nombre");
                      }}
                      className={p.input}
                    />
                  </Campo>

                  <Campo
                    id={fieldId("whatsapp")}
                    label="WhatsApp"
                    error={errors.whatsapp}
                    errorId={errorId("whatsapp")}
                    hint="Con código de área"
                    hintId={fieldId("whatsapp-hint")}
                  >
                    <input
                      ref={whatsappRef}
                      id={fieldId("whatsapp")}
                      name="whatsapp"
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      autoCapitalize="none"
                      autoCorrect="off"
                      spellCheck={false}
                      placeholder="379 400 0000"
                      maxLength={32}
                      data-requerido=""
                      value={whatsapp}
                      aria-invalid={Boolean(errors.whatsapp)}
                      aria-describedby={describedBy(
                        errors.whatsapp && errorId("whatsapp"),
                        fieldId("whatsapp-hint"),
                      )}
                      aria-required="true"
                      onChange={(event) => {
                        setWhatsapp(event.target.value);
                        clearFieldError("whatsapp");
                      }}
                      className={p.input}
                    />
                  </Campo>

                  <Campo id={fieldId("fecha")} label="Fecha" error={errors.fecha} errorId={errorId("fecha")}>
                    <input
                      ref={fechaRef}
                      id={fieldId("fecha")}
                      name="fecha"
                      type="date"
                      autoComplete="off"
                      min={hoy || undefined}
                      data-requerido=""
                      value={fecha}
                      aria-invalid={Boolean(errors.fecha)}
                      aria-describedby={describedBy(errors.fecha && errorId("fecha"))}
                      aria-required="true"
                      onChange={(event) => {
                        setFecha(event.target.value);
                        clearFieldError("fecha");
                      }}
                      className={p.input}
                    />
                  </Campo>

                  <div className="grid grid-cols-2 gap-4">
                    <Campo
                      id={fieldId("horaDesde")}
                      label="Empieza"
                      error={errors.horaDesde}
                      errorId={errorId("horaDesde")}
                    >
                      <select
                        ref={horaDesdeRef}
                        id={fieldId("horaDesde")}
                        name="horaDesde"
                        data-requerido=""
                        value={horaDesde}
                        aria-invalid={Boolean(errors.horaDesde)}
                        aria-describedby={describedBy(errors.horaDesde && errorId("horaDesde"))}
                        aria-required="true"
                        onChange={(event) => {
                          setHoraDesde(event.target.value);
                          clearFieldError("horaDesde");
                        }}
                        className={p.select}
                      >
                        <option value="">--:--</option>
                        {HORAS.map((hora) => (
                          <option key={hora} value={hora}>
                            {hora}
                          </option>
                        ))}
                      </select>
                    </Campo>
                    <Campo
                      id={fieldId("horaHasta")}
                      label="Termina"
                      error={errors.horaHasta}
                      errorId={errorId("horaHasta")}
                    >
                      <select
                        ref={horaHastaRef}
                        id={fieldId("horaHasta")}
                        name="horaHasta"
                        data-requerido=""
                        value={horaHasta}
                        aria-invalid={Boolean(errors.horaHasta)}
                        aria-describedby={describedBy(errors.horaHasta && errorId("horaHasta"))}
                        aria-required="true"
                        onChange={(event) => {
                          setHoraHasta(event.target.value);
                          clearFieldError("horaHasta");
                        }}
                        className={p.select}
                      >
                        <option value="">--:--</option>
                        {HORAS.map((hora) => (
                          <option key={hora} value={hora}>
                            {hora}
                          </option>
                        ))}
                      </select>
                    </Campo>
                  </div>

                  <Campo
                    id={fieldId("personas")}
                    label="Personas"
                    error={errors.personas}
                    errorId={errorId("personas")}
                    hint={
                      avisos.length > 0
                        ? avisos.map((aviso) => <p key={aviso}>{aviso}</p>)
                        : undefined
                    }
                    hintId={fieldId("personas-hint")}
                  >
                    <input
                      ref={personasRef}
                      id={fieldId("personas")}
                      name="personas"
                      type="number"
                      inputMode="numeric"
                      min={1}
                      max={500}
                      step={1}
                      data-requerido=""
                      value={personas}
                      aria-invalid={Boolean(errors.personas)}
                      aria-describedby={describedBy(
                        errors.personas && errorId("personas"),
                        avisos.length > 0 && fieldId("personas-hint"),
                      )}
                      aria-required="true"
                      onChange={(event) => {
                        setPersonas(event.target.value);
                        clearFieldError("personas");
                      }}
                      className={`${p.input} [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none`}
                    />
                  </Campo>

                  <Campo id={fieldId("lugar")} label="Lugar" error={errors.lugar} errorId={errorId("lugar")}>
                    <input
                      ref={lugarRef}
                      id={fieldId("lugar")}
                      name="lugar"
                      type="text"
                      autoComplete="off"
                      autoCapitalize="words"
                      placeholder="Lugar o localidad"
                      maxLength={120}
                      data-requerido=""
                      value={lugar}
                      aria-invalid={Boolean(errors.lugar)}
                      aria-describedby={describedBy(errors.lugar && errorId("lugar"))}
                      aria-required="true"
                      onChange={(event) => {
                        setLugar(event.target.value);
                        clearFieldError("lugar");
                      }}
                      className={p.input}
                    />
                  </Campo>

                  {notaVisible ? (
                    <Campo
                      id={fieldId("comentarios")}
                      label="Nota"
                      error={errors.comentarios}
                      errorId={errorId("comentarios")}
                    >
                      <textarea
                        ref={comentariosRef}
                        id={fieldId("comentarios")}
                        name="comentarios"
                        rows={3}
                        maxLength={500}
                        autoCapitalize="sentences"
                        autoFocus={notaAbierta}
                        value={comentarios}
                        aria-invalid={Boolean(errors.comentarios)}
                        aria-describedby={describedBy(errors.comentarios && errorId("comentarios"))}
                        onChange={(event) => {
                          setComentarios(event.target.value);
                          clearFieldError("comentarios");
                        }}
                        className={`${p.input} resize-y`}
                      />
                    </Campo>
                  ) : (
                    <button
                      type="button"
                      aria-expanded="false"
                      onClick={() => setNotaAbierta(true)}
                      className={p.nota}
                    >
                      <MasIcon className="size-4" />
                      Agregar una nota
                    </button>
                  )}
                </div>

                {errors.origen ? <p className={p.error}>{errors.origen}</p> : null}

                <Regla />

                <button
                  type="submit"
                  data-enviar=""
                  className={p.enviar}
                >
                  <WhatsAppIcon className="size-5 shrink-0" />
                  {pending ? "Enviando…" : "Pedir presupuesto por WhatsApp"}
                </button>
                <p className={`mt-2 text-center text-[13px] leading-5 ${p.tenue}`}>
                  Sin cuenta. Te responden por WhatsApp con el presupuesto.
                </p>
              </fieldset>

              <div role="status" aria-live="polite">
                {outcome ? (
                  <div key={intento}>
                    <Regla />
                    <Resultado outcome={outcome} />
                  </div>
                ) : null}
              </div>
            </form>

            <p className="sr-only" aria-live="polite">
              {anuncio}
            </p>
          </div>
        </div>
      </section>
    </SkinContext>
  );
}

function Resultado({ outcome }: { outcome: Outcome }) {
  const { p } = usePiel();
  const alerta = "text-[#B3261E]";

  if (outcome.kind === "network") {
    return (
      <Impreso className={alerta}>
        No se pudo enviar. Revisá la conexión y probá de nuevo. Tus datos siguen acá.
      </Impreso>
    );
  }

  if (outcome.kind === "ready") {
    return (
      <Impreso>
        <p className={p.titulo}>
          Pedido enviado · {outcome.hora}
        </p>
        <p className="mt-2">
          {outcome.stored
            ? "Se abre WhatsApp con el pedido escrito. Mandá el mensaje desde ahí."
            : "El mensaje de WhatsApp ya está escrito. Mandalo desde ahí."}
        </p>
        <WhatsAppLink href={outcome.waUrl} />
      </Impreso>
    );
  }

  if (outcome.kind === "summary") {
    const { summary } = outcome;
    const filas: Array<[string, string]> = [
      ["Nombre", summary.nombre],
      ["Fecha", formatFecha(summary.fecha)],
      ["Horario", `${summary.horaDesde} a ${summary.horaHasta}`],
      ["Personas", String(summary.personas)],
      ["Lugar", summary.lugar],
      [
        "Servicios",
        SERVICIOS.filter((s) => summary.servicios.includes(s))
          .map((s) => SERVICIO_LABEL[s])
          .join(", "),
      ],
    ];
    if (summary.carta) filas.push(["Carta", CARTA_LABEL[summary.carta]]);
    if (summary.comentarios) filas.push(["Nota", summary.comentarios]);

    return (
      <Impreso>
        <p className={p.titulo}>
          {outcome.stored ? `Pedido enviado · ${outcome.hora}` : "Resumen del pedido"}
        </p>
        <p className="mt-2">
          {outcome.stored
            ? "Te escriben al WhatsApp que dejaste."
            : "Sacale captura a este resumen y mandalo por Instagram."}
        </p>
        <dl className="mt-3 grid gap-1.5">
          {filas.map(([titulo, valor]) => (
            <div key={titulo} className="grid grid-cols-[9ch_1fr] gap-x-3">
              <dt
                className={`text-[13px] leading-5 font-semibold ${p.tenue}`}
              >
                {titulo}
              </dt>
              <dd className="min-w-0 break-words">{valor}</dd>
            </div>
          ))}
        </dl>
      </Impreso>
    );
  }

  return (
    <Impreso>
      <p className={alerta}>No se pudo registrar el pedido.</p>
      {outcome.waUrl ? (
        <>
          <p className="mt-2">Mandalo igual por WhatsApp.</p>
          <WhatsAppLink href={outcome.waUrl} />
        </>
      ) : (
        <p className="mt-2">Probá de nuevo en un rato. Tus datos siguen acá.</p>
      )}
    </Impreso>
  );
}
