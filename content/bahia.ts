import type { BahiaContent, Photo } from "./types";

const blanca: Photo = {
  src: "/brand/bahia-blanca.jpg",
  width: 1024,
  height: 845,
  alt: "Barra blanca de Bahía con frente facetado y luz LED azul, bajo una estructura negra con guirnaldas y un neón que dice Tragos",
  caption: "Barra blanca premium",
  position: "center 70%",
};

export const bahia: BahiaContent = {
  id: "bahia",
  name: "Bahía Barras Móviles",
  shortName: "Bahía",
  path: "/barra",
  instagram: {
    handle: "@bahia.barrasmoviles",
    url: "https://www.instagram.com/bahia.barrasmoviles/",
  },
  logoAlt: "Logo de Bahía Barras Móviles",
  description:
    "Dos barras de tragos móviles para tu evento, hasta 200 personas, con cócteles sin TACC. Carta 1 o Carta 2. Sumá pizza de Tala y pedí presupuesto por WhatsApp.",
  title: "Dos barras para tu evento",
  titleLead: "Dos barras para tu",
  titleHighlight: "evento",
  line: "Barras de tragos móviles, con bartenders profesionales. Hasta 200 personas.",
  complementTitle: "Sumale la barra",
  complementLead: "Sumale la",
  complementHighlight: "barra",
  complementLine:
    "Bahía Barras Móviles: dos barras de tragos para hasta 200 personas, con Carta 1 o Carta 2.",
  marcas: ["Cócteles sin TACC", "Opciones sin alcohol"],
  idealPara: ["XV años", "Bodas", "Fiestas elegantes", "Eventos de marcas", "Salones modernos"],
  photo: blanca,
  barras: [
    blanca,
    {
      src: "/brand/bahia-madera.jpg",
      width: 936,
      height: 837,
      alt: "Barra de Bahía con frente de listones de madera y luz cálida abajo, bajo la estructura con guirnaldas y el neón Tragos",
      caption: "Barra con frente de madera",
      position: "center 70%",
    },
  ],
  incluye: {
    title: "Qué incluye",
    lines: [
      "Bartenders profesionales",
      "Hasta 20 cócteles sin TACC",
      "Opciones sin alcohol",
      "Decoración de barra y ambientación",
      "Cartas de tragos personalizadas",
      "Hielo e insumos",
    ],
  },
  premium: {
    title: "Barra blanca premium",
    line: "Hasta 4 metros de barra, con:",
    lines: [
      "Estructura decorativa",
      "Neón Tragos",
      "Guirnaldas de luces",
      "Decoración de barra",
      "Ambientación",
    ],
  },
  gallery: [
    {
      src: "/brand/bahia-equipo.jpg",
      width: 932,
      height: 975,
      alt: "Tres bartenders de Bahía con moño detrás de la barra blanca iluminada con LED celeste",
      caption: "El equipo detrás de la barra",
      position: "center 55%",
      aspect: "aspect-[4/3]",
    },
    {
      src: "/brand/bahia-jardin.jpg",
      width: 950,
      height: 840,
      alt: "Barra de Bahía con luz LED verde, armada de noche en un jardín con guirnaldas y faroles",
      caption: "Barra armada de noche en un jardín",
      position: "center 40%",
      aspect: "aspect-[4/3]",
    },
  ],
  cartaNote: "Si no sabés cuál, elegí Que me recomienden y la definen con vos al armar el presupuesto.",
};
