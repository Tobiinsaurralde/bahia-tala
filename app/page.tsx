import Image from "next/image";
import Link from "next/link";
import { PalabraSol, Sol } from "@/components/site/bahia-icons";
import { ArrowIcon } from "@/components/site/icons";
import { Mancha, Resaltado } from "@/components/site/tala-icons";
import { bahia } from "@/content/bahia";
import { site } from "@/content/site";
import { tala } from "@/content/tala";

const door =
  "group relative isolate flex min-h-[50svh] flex-1 flex-col justify-center overflow-hidden px-6 py-7 sm:px-10 lg:min-h-svh lg:justify-start lg:px-16 lg:pt-[max(3.5rem,11svh)] lg:pb-16";

export default function Home() {
  return (
    <main className="flex min-h-svh flex-col lg:flex-row">
      <h1 className="sr-only">{site.name}. Elegí por dónde entrar.</h1>

      <Link
        href={bahia.path}
        data-field="bahia"
        className={`${door} border-b border-bahia/10 bg-arena text-bahia lg:border-r lg:border-b-0`}
      >
        <Sol className="absolute -top-16 -right-16 -z-10 size-44 text-arena lg:-top-24 lg:-right-20 lg:size-72" />
        <div className="w-full max-w-[440px] lg:mx-auto">
          <div className="relative w-[52%] max-w-[280px] pt-3 pl-3 sm:max-w-[320px] lg:w-full lg:max-w-none lg:pt-5 lg:pl-5">
            <Sol horizonte={false} className="absolute top-0 left-0 w-[72%]" />
            <Image
              src={bahia.photo.src}
              alt={bahia.photo.alt}
              width={bahia.photo.width}
              height={bahia.photo.height}
              sizes="(min-width: 1024px) 420px, 52vw"
              loading="eager"
              fetchPriority="high"
              className="relative block aspect-[3/2] w-full rounded-[22px] object-cover lg:aspect-[4/3] lg:rounded-[28px]"
              style={{ objectPosition: bahia.photo.position }}
            />
          </div>
          <h2 className="isolate mt-4 font-bahia text-[2rem] leading-[1.1] font-bold tracking-[0.03em] uppercase lg:mt-10 lg:text-[2.75rem]">
            <PalabraSol>Bahía</PalabraSol>
            <span className="block whitespace-nowrap">Barras Móviles</span>
          </h2>
          <p className="mt-2 max-w-[36ch] text-base leading-snug font-medium lg:mt-4 lg:text-lg">
            Dos barras de tragos móviles. Hasta 200 personas.
          </p>
          <span className="mt-4 inline-flex min-h-12 items-center gap-3 rounded-full bg-bahia px-6 font-bold text-arena transition-colors duration-150 group-hover:bg-peach group-hover:text-bahia lg:mt-8">
            Entrar
            <ArrowIcon className="size-5 transition-transform duration-150 group-hover:translate-x-0.5" />
          </span>
        </div>
      </Link>

      <Link href={tala.path} data-field="tala" className={`${door} bg-cream text-cobalt`}>
        <Mancha className="absolute -top-20 -right-20 -z-10 size-56 rotate-12 text-sun lg:-top-28 lg:-right-24 lg:size-80" />
        <div className="w-full max-w-[440px] lg:mx-auto">
          <div className="relative w-[52%] max-w-[280px] pt-3 pl-3 sm:max-w-[320px] lg:w-full lg:max-w-none lg:pt-5 lg:pl-5">
            <div
              aria-hidden="true"
              className="absolute top-0 left-0 h-[88%] w-[78%] rounded-t-full rounded-b-[22px] bg-sun"
            />
            <Image
              src={tala.photo.src}
              alt={tala.photo.alt}
              width={tala.photo.width}
              height={tala.photo.height}
              sizes="(min-width: 1024px) 420px, 52vw"
              className="relative block aspect-[3/2] w-full rounded-[22px] object-cover lg:aspect-[4/3] lg:rounded-[28px]"
              style={{ objectPosition: tala.photo.position }}
            />
          </div>
          <h2 className="mt-4 font-tala text-[2.5rem] leading-[1.05] lg:mt-10 lg:text-[4.25rem]">
            Tala <Resaltado chispas={false}>Pizza</Resaltado>
          </h2>
          <p className="mt-2 max-w-[36ch] text-base leading-snug font-medium lg:mt-4 lg:text-lg">
            {tala.line}
          </p>
          <span className="mt-4 inline-flex min-h-12 items-center gap-3 rounded-full bg-cobalt px-6 font-bold text-cream transition-colors duration-150 group-hover:bg-sun group-hover:text-cobalt lg:mt-8">
            Entrar
            <ArrowIcon className="size-5 transition-transform duration-150 group-hover:translate-x-0.5" />
          </span>
        </div>
      </Link>
    </main>
  );
}
