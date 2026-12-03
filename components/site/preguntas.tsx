import { InstagramIcon } from "@/components/site/icons";
import "@/components/site/bahia.css";
import { inner } from "@/components/site/layout";
import { MasIcon, Pincelada } from "@/components/site/tala-icons";
import type { BrandContent } from "@/content/types";
import { site } from "@/content/site";

const PIEL = {
  bahia: {
    campo: "bg-arena text-bahia",
    titulo: "font-bahia text-[2.25rem] leading-[1.05] font-bold tracking-[0.03em] uppercase lg:text-[3rem]",
    item: "bg-white ring-bahia/10 open:ring-bahia/30",
    signo: "bg-peach text-bahia",
    respuesta: "text-bahia/80",
    handle: "rounded-full bg-white text-bahia border-2 border-bahia",
  },
  tala: {
    campo: "bg-cream text-cobalt",
    titulo: "font-tala text-[2.25rem] leading-[1.05] lg:text-[3rem]",
    item: "bg-tala-paper ring-cobalt/10 open:ring-cobalt/25",
    signo: "bg-sun text-cobalt",
    respuesta: "text-cobalt/85",
    handle: "rounded-full bg-tala-paper text-cobalt border-2 border-cobalt",
  },
} as const;

/** Las preguntas van en el campo de la marca por la que entró el cliente. */
export function Preguntas({ brands }: { brands: BrandContent[] }) {
  const lead = brands[0].id;
  const p = PIEL[lead];

  return (
    <section aria-labelledby="preguntas-titulo" data-field={lead} className={p.campo}>
      <div className={`${inner} pt-16 pb-20 lg:pt-24 lg:pb-28`}>
        <h2 id="preguntas-titulo" className={p.titulo}>
          Preguntas
        </h2>
        {lead === "tala" ? (
          <Pincelada className="mt-1 h-3 w-40 text-sun lg:w-52" />
        ) : (
          <div aria-hidden="true" className="bahia-horizonte mt-2 w-40 lg:w-52" />
        )}
        <div className="mt-7 grid max-w-[760px] gap-2.5">
          {site.faqs.map((faq) => (
            <details key={faq.q} className={`group rounded-[22px] ring-1 ${p.item}`}>
              <summary className="flex min-h-15 cursor-pointer list-none items-center justify-between gap-4 rounded-[22px] px-5 py-3.5 text-[17px] leading-6 font-bold text-pretty [&::-webkit-details-marker]:hidden">
                {faq.q}
                <span
                  aria-hidden="true"
                  className={`grid size-9 shrink-0 place-items-center rounded-full transition-transform duration-200 group-open:rotate-45 motion-reduce:transition-none ${p.signo}`}
                >
                  <MasIcon className="size-4" />
                </span>
              </summary>
              <p className={`max-w-[62ch] px-5 pb-5 leading-relaxed ${p.respuesta}`}>{faq.a}</p>
            </details>
          ))}
        </div>

        <h3 className="mt-16 text-lg font-bold">
          Más fotos y videos en Instagram
        </h3>
        <ul className="mt-4 flex flex-col gap-3 sm:flex-row">
          {brands.map((brand) => (
            <li key={brand.id}>
              <a
                href={brand.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                data-field={brand.id}
                className={`group flex min-h-14 items-center gap-3 py-2 pr-6 pl-5 ${PIEL[brand.id].handle}`}
              >
                <InstagramIcon className="size-5 shrink-0" />
                <span className="flex flex-col leading-tight">
                  <span className="text-sm">{brand.name}</span>
                  <span className="font-semibold decoration-1 underline-offset-4 group-hover:underline">
                    {brand.instagram.handle}
                  </span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
