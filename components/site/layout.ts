/** Columna de contenido dentro de cada campo de color. */
export const inner = "mx-auto w-full max-w-[1040px] px-5 sm:px-8 lg:px-12";

/**
 * Grilla de apertura de cada marca: título, foto y control.
 * Desde lg la comanda ocupa 400px a la derecha; las dos columnas recién entran en xl.
 */
export const opening = {
  grid: "grid gap-y-5 lg:gap-y-6 xl:grid-cols-[minmax(0,1fr)_minmax(0,440px)] xl:gap-x-14",
  head: "xl:col-start-1 xl:row-start-1",
  photo: "max-w-[640px] xl:col-start-2 xl:row-start-1 xl:row-span-2 xl:self-start",
  control: "max-w-[560px] xl:col-start-1 xl:row-start-2",
  photoSizes: "(min-width: 1280px) 440px, (min-width: 1024px) 560px, calc(100vw - 2.5rem)",
};
