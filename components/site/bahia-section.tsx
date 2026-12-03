import Image from "next/image";
import { CartaPicker } from "@/components/quote/carta-picker";
import { EspigaIcon, PalabraSol, Sol, VasoIcon } from "@/components/site/bahia-icons";
import { BrandMark } from "@/components/site/brand-mark";
import { inner, opening } from "@/components/site/layout";
import "@/components/site/bahia.css";
import { TildeIcon } from "@/components/site/tala-icons";
import type { BahiaContent } from "@/content/types";
import { site } from "@/content/site";

const ICONO_MARCA = [EspigaIcon, VasoIcon];

const pairSizes = "(min-width: 1280px) 214px, (min-width: 1024px) 276px, calc(50vw - 1.5rem)";

function Lista({ lines, tono = "peach" }: { lines: string[]; tono?: "peach" | "claro" }) {
  return (
    <ul className="mt-3 grid gap-2 text-[16px] leading-6">
      {lines.map((linea) => (
        <li key={linea} className="flex items-start gap-2.5">
          <span
            className={`mt-0.5 grid size-5 shrink-0 place-items-center rounded-full ${
              tono === "peach" ? "bg-peach text-bahia" : "border border-bahia/30 text-bahia"
            }`}
          >
            <TildeIcon className="size-3.5" />
          </span>
          {linea}
        </li>
      ))}
    </ul>
  );
}

export function BahiaSection({
  content,
  lead,
}: {
  content: BahiaContent;
  /** La marca por la que entró el cliente: va primero y lleva el h1. */
  lead: boolean;
}) {
  const Title = lead ? "h1" : "h2";

  return (
    <section
      id="barra"
      data-field="bahia"
      aria-labelledby="barra-titulo"
      className="relative isolate overflow-hidden bg-arena text-bahia"
    >
      <Sol className="absolute -top-16 -right-16 -z-10 size-40 text-arena lg:-top-24 lg:-right-20 lg:size-56 xl:-top-16 xl:-right-12 xl:size-44" />

      <div className={`${inner} ${lead ? "pt-6 lg:pt-14" : "pt-16 lg:pt-24"} pb-16 lg:pb-24`}>
        <div className={opening.grid}>
          <div className={opening.head}>
            {lead ? null : (
              <BrandMark brand="bahia" alt={content.logoAlt} sizes="112px" className="mb-4 h-24 w-28" />
            )}
            <Title
              id="barra-titulo"
              className="isolate font-bahia text-[2.375rem] leading-[1.12] font-bold tracking-[0.03em] text-balance uppercase lg:text-[3rem] xl:text-[3.5rem]"
            >
              {lead ? content.titleLead : content.complementLead}{" "}
              <PalabraSol>{lead ? content.titleHighlight : content.complementHighlight}</PalabraSol>
            </Title>
            <p className="mt-4 max-w-[36ch] text-lg leading-snug font-medium text-pretty">
              {lead ? content.line : content.complementLine}
            </p>
            {lead ? null : <p className="mt-2 text-lg font-bold">{site.together}</p>}

            <ul className="mt-5 flex flex-wrap gap-2">
              {content.marcas.map((marca, i) => {
                const Icono = ICONO_MARCA[i] ?? VasoIcon;
                return (
                  <li
                    key={marca}
                    className="inline-flex min-h-10 items-center gap-2 rounded-full bg-white px-3.5 text-[15px] leading-5 font-semibold ring-1 ring-bahia/15"
                  >
                    <Icono className="size-5 shrink-0" />
                    {marca}
                  </li>
                );
              })}
            </ul>
          </div>

          <div className={opening.photo}>
            <div className="relative pt-6 lg:pt-8">
              <Sol
                className="absolute top-0 left-1/2 size-[78%] -translate-x-1/2 text-arena"
              />
              <div className="relative grid grid-cols-2 gap-2.5">
                {content.barras.map((photo, i) => (
                  <figure key={photo.src} className={i === 1 ? "lg:mt-16" : undefined}>
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      width={photo.width}
                      height={photo.height}
                      sizes={pairSizes}
                      loading={lead ? "eager" : "lazy"}
                      fetchPriority={lead ? "high" : "auto"}
                      className="block aspect-square w-full rounded-[24px] object-cover shadow-[0_18px_36px_-20px_rgb(10_10_10/0.55)] lg:aspect-[2/3]"
                      style={photo.position ? { objectPosition: photo.position } : undefined}
                    />
                    <figcaption className="mt-2 text-[13px] leading-4 font-medium text-bahia/75">
                      {photo.caption}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </div>

          <div className={`${opening.control} mt-1 xl:mt-2`}>
            <CartaPicker hint={content.cartaNote} />
          </div>
        </div>

        <div className="mt-14 overflow-hidden rounded-[32px] bg-white text-bahia ring-1 ring-bahia/10 lg:mt-20">
          <div aria-hidden="true" className="bahia-horizonte" />
          <div className="p-5 sm:p-8 lg:p-10">
            <div className="grid gap-8 xl:grid-cols-3 xl:gap-10">
              <div>
                <h3 className="font-bahia text-[1.75rem] leading-8 font-bold tracking-[0.04em] uppercase">
                  {content.incluye.title}
                </h3>
                <Lista lines={content.incluye.lines} />
              </div>
              <div>
                <h3 className="font-bahia text-[1.375rem] leading-8 font-bold tracking-[0.04em] uppercase">
                  {content.premium.title}
                </h3>
                <p className="mt-1 text-[16px] leading-6 text-bahia/75">{content.premium.line}</p>
                <Lista lines={content.premium.lines} tono="claro" />
              </div>
              <div>
                <h3 className="font-bahia text-[1.375rem] leading-8 font-bold tracking-[0.04em] uppercase">
                  Ideal para
                </h3>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {content.idealPara.map((evento) => (
                    <li
                      key={evento}
                      className="inline-flex min-h-9 items-center rounded-full border border-bahia/15 bg-arena px-3.5 text-[15px] leading-5"
                    >
                      {evento}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {content.gallery.length > 0 ? (
              <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:gap-6">
                {content.gallery.map((photo) => (
                  <figure key={photo.src}>
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      width={photo.width}
                      height={photo.height}
                      sizes="(min-width: 1024px) 300px, (min-width: 640px) 45vw, calc(100vw - 4.5rem)"
                      className={`${photo.aspect ?? "aspect-[4/3]"} block w-full rounded-[24px] object-cover`}
                      style={photo.position ? { objectPosition: photo.position } : undefined}
                    />
                    <figcaption className="mt-2 text-sm leading-snug text-bahia/75">{photo.caption}</figcaption>
                  </figure>
                ))}
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
