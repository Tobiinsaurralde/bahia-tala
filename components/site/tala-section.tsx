import Image from "next/image";
import type { ComponentType } from "react";
import { TalaMenu } from "@/components/quote/tala-menu";
import { BrandMark } from "@/components/site/brand-mark";
import { inner, opening } from "@/components/site/layout";
import {
  CintaItalia,
  EdificioIcon,
  FiestaIcon,
  GenteIcon,
  Mancha,
  Resaltado,
  TildeIcon,
  TortaIcon,
} from "@/components/site/tala-icons";
import type { Photo, TalaContent } from "@/content/types";
import { site } from "@/content/site";

/** En el orden de content.eventos: cumpleaños, fiestas, empresariales, juntadas. */
const ICONO_EVENTO: ComponentType<{ className?: string }>[] = [
  TortaIcon,
  FiestaIcon,
  EdificioIcon,
  GenteIcon,
];

function FotoArco({ photo, sizes, first }: { photo: Photo; sizes: string; first: boolean }) {
  return (
    <div className="relative pt-4 pl-4 lg:pt-6 lg:pl-6">
      <div
        aria-hidden="true"
        className="absolute top-0 left-0 h-[88%] w-[78%] rounded-t-full rounded-b-[28px] bg-sun"
      />
      <Image
        src={photo.src}
        alt={photo.alt}
        width={photo.width}
        height={photo.height}
        sizes={sizes}
        loading={first ? "eager" : "lazy"}
        fetchPriority={first ? "high" : "auto"}
        className="relative block aspect-[11/5] w-full rounded-[28px] sm:aspect-[16/10] object-cover shadow-[0_18px_40px_-18px_rgb(0_56_134/0.45)] lg:aspect-[5/4]"
        style={photo.position ? { objectPosition: photo.position } : undefined}
      />
    </div>
  );
}

export function TalaSection({
  content,
  lead,
}: {
  content: TalaContent;
  /** La marca por la que entró el cliente: va primero y lleva el h1. */
  lead: boolean;
}) {
  const Title = lead ? "h1" : "h2";

  return (
    <section
      id="pizza"
      data-field="tala"
      aria-labelledby="pizza-titulo"
      className="relative isolate overflow-hidden bg-cream text-cobalt"
    >
      <Mancha className="absolute -top-20 -right-20 -z-10 size-40 rotate-12 text-sun lg:-top-24 lg:-right-20 lg:size-52 xl:-top-20 xl:-right-16 xl:size-44" />
      <Mancha className="absolute bottom-[38%] -left-28 -z-10 size-56 -rotate-45 text-sun lg:-left-36" />

      <div className={`${inner} ${lead ? "pt-6 lg:pt-14" : "pt-16 lg:pt-24"} pb-16 lg:pb-24`}>
        <div className={opening.grid}>
          <div className={opening.head}>
            {lead ? null : (
              <BrandMark brand="tala" alt={content.logoAlt} className="mb-4 size-24" />
            )}
            <Title
              id="pizza-titulo"
              className={`font-tala text-[2.625rem] leading-[1.08] text-balance lg:text-[3.5rem] ${lead ? "max-w-[12ch] xl:text-[4.25rem]" : "whitespace-nowrap xl:text-[3.75rem]"}`}
            >
              {lead ? content.titleLead : content.complementLead}{" "}
              <Resaltado>{lead ? content.titleHighlight : content.complementHighlight}</Resaltado>
            </Title>
            <p className="mt-4 max-w-[34ch] text-lg leading-snug font-medium text-pretty">
              {lead ? content.line : content.complementLine}
            </p>
            {lead ? null : <p className="mt-2 text-lg font-bold">{site.together}</p>}

            <ul aria-label="Para qué eventos" className="mt-4 grid max-w-[28rem] grid-cols-2 gap-x-4 gap-y-2.5">
              {content.eventos.map((evento, i) => {
                const Icono = ICONO_EVENTO[i];
                return (
                  <li key={evento} className="flex items-center gap-2.5 text-[15px] leading-5 font-semibold">
                    <Icono className="size-8 shrink-0 text-sun-deep" />
                    {evento}
                  </li>
                );
              })}
            </ul>
          </div>

          <div className={opening.photo}>
            <FotoArco photo={content.photo} sizes={opening.photoSizes} first={lead} />
            <div className="mt-10 hidden justify-center xl:flex">
              <BrandMark brand="tala" alt="" sizes="180px" className="size-44" />
            </div>
          </div>

          <div className={`${opening.control} mt-1 xl:mt-2`}>
            <TalaMenu />
          </div>
        </div>

        <div className="mt-14 rounded-[32px] bg-cobalt p-5 text-cream sm:p-8 lg:mt-20 lg:p-10">
          <div className="flex items-start justify-between gap-4">
            <h3 className="font-tala text-[2rem] leading-[1.05] lg:text-[2.5rem]">
              {content.gastronomia.title}
            </h3>
            <CintaItalia className="-mt-1 h-11 w-[3.25rem] shrink-0 lg:h-14 lg:w-16" />
          </div>
          <ul className="mt-4 grid gap-2 text-[17px] leading-6 font-medium xl:grid-cols-3 xl:gap-4">
            {content.gastronomia.lines.map((linea) => (
              <li key={linea} className="flex items-start gap-2.5">
                <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-sun text-cobalt">
                  <TildeIcon className="size-3.5" />
                </span>
                {linea}
              </li>
            ))}
          </ul>
          {content.gallery.length > 0 ? (
            <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:gap-6">
              {content.gallery.map((photo) => (
                <figure key={photo.src}>
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    width={photo.width}
                    height={photo.height}
                    sizes="(min-width: 1024px) 300px, (min-width: 640px) 45vw, calc(100vw - 4.5rem)"
                    className={`${photo.aspect ?? "aspect-[4/5]"} block w-full rounded-[20px] object-cover`}
                    style={photo.position ? { objectPosition: photo.position } : undefined}
                  />
                  <figcaption className="mt-2 text-sm leading-snug text-cream/80">{photo.caption}</figcaption>
                </figure>
              ))}
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
