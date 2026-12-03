import type { Origen } from "@/lib/presupuesto";

export type Photo = {
  src: string;
  /** Tamaño nativo del archivo; nunca mostrarla mucho más ancha que esto. */
  width: number;
  height: number;
  alt: string;
  caption: string;
  /** object-position para el recorte. */
  position?: string;
  /** Clase de proporción para el recorte. */
  aspect?: string;
};

type BrandBase = {
  name: string;
  shortName: string;
  path: "/barra" | "/pizza";
  instagram: { handle: string; url: string };
  logoAlt: string;
  description: string;
  /** Título cuando la marca va primero. */
  title: string;
  /** Línea bajo el título cuando la marca va primero. */
  line: string;
  /** Título cuando la marca va abajo, como complemento. */
  complementTitle: string;
  /** Línea bajo el título cuando la marca va abajo. */
  complementLine: string;
  /** Foto principal de su sección. */
  photo: Photo;
};

export type BahiaContent = BrandBase & {
  id: Extract<Origen, "bahia">;
  /** El título partido: la palabra resaltada va en cursiva sobre el sol. */
  titleLead: string;
  titleHighlight: string;
  complementLead: string;
  complementHighlight: string;
  marcas: string[];
  idealPara: string[];
  /** Las dos barras: tienen que verse de entrada. */
  barras: [Photo, Photo];
  incluye: { title: string; lines: string[] };
  premium: { title: string; line: string; lines: string[] };
  gallery: Photo[];
  cartaNote: string;
};

export type TalaContent = BrandBase & {
  id: Extract<Origen, "tala">;
  /** El título partido: la palabra resaltada va en la píldora amarilla. */
  titleLead: string;
  titleHighlight: string;
  complementLead: string;
  complementHighlight: string;
  eventos: [string, string, string, string];
  gastronomia: { title: string; lines: string[] };
  /** Fotos de evento, debajo del menú. */
  gallery: Photo[];
};

export type BrandContent = BahiaContent | TalaContent;
