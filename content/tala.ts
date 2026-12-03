import type { TalaContent } from "./types";

export const tala: TalaContent = {
  id: "tala",
  name: "Tala Pizza",
  shortName: "Tala",
  path: "/pizza",
  instagram: {
    handle: "@talapizza.ctes",
    url: "https://www.instagram.com/talapizza.ctes/",
  },
  logoAlt: "Logo de Tala Pizza",
  description:
    "La verdadera pizza napolitana para tu evento, hasta 100 personas. Pizzas, entradas y postres. Sumá la barra de Bahía y pedí presupuesto por WhatsApp.",
  title: "Pizzas para tus Eventos",
  titleLead: "Pizzas para tus",
  titleHighlight: "Eventos",
  line: "La verdadera pizza napolitana. Hasta 100 personas.",
  complementTitle: "Sumale pizza",
  complementLead: "Sumale",
  complementHighlight: "pizza",
  complementLine:
    "Tala Pizza: la verdadera pizza napolitana, con entradas, para hasta 100 personas.",
  eventos: ["Cumpleaños", "Fiestas", "Eventos empresariales", "Juntadas"],
  gastronomia: {
    title: "Gastronomía Italiana",
    lines: ["Ingredientes de calidad.", "Masa de fermentación lenta.", "Sabor auténtico."],
  },
  photo: {
    src: "/brand/tala-5.jpg",
    width: 640,
    height: 640,
    alt: "Pizza napolitana de Tala sobre la pala, en la boca del horno encendido",
    caption: "Pizza en la boca del horno",
    position: "center 70%",
  },
  gallery: [
    {
      src: "/brand/tala-4.jpg",
      width: 360,
      height: 640,
      alt: "Pizzaiolo de Tala estirando la masa al atardecer, en un evento al aire libre",
      caption: "Estirando la masa en un evento al aire libre",
      position: "center top",
      aspect: "aspect-[16/9]",
    },
    {
      src: "/brand/tala-2.jpg",
      width: 360,
      height: 640,
      alt: "Mesa de trabajo de Tala con bandejas de ingredientes preparados",
      caption: "Ingredientes listos en la mesa de trabajo",
      position: "center bottom",
      aspect: "aspect-[16/9]",
    },
  ],
};
