import { BrandMark } from "@/components/site/brand-mark";
import "@/components/site/bahia.css";
import "@/components/site/tala.css";
import type { BrandContent } from "@/content/types";
import { site } from "@/content/site";

const field = {
  bahia: "bg-white text-bahia",
  tala: "bg-cream text-cobalt",
} as const;

const strip = {
  bahia: "bg-bahia text-arena/80",
  tala: "bg-cobalt text-cream/85",
} as const;

const nameFont = {
  bahia: "font-bahia text-[1.5rem] leading-tight font-bold tracking-[0.04em] uppercase",
  tala: "font-tala text-[1.625rem] leading-tight",
} as const;

export function SiteFooter({ brands }: { brands: BrandContent[] }) {
  return (
    <footer>
      <div className="grid sm:grid-cols-2">
        {brands.map((brand) => (
          <div key={brand.id} data-field={brand.id} className={field[brand.id]}>
            <div aria-hidden="true" className={brand.id === "tala" ? "tala-damero" : "bahia-horizonte"} />
            <div className="flex items-center gap-4 px-5 py-10 sm:px-8 lg:px-12 lg:py-14">
              <BrandMark
                brand={brand.id}
                alt={brand.logoAlt}
                className={brand.id === "tala" ? "size-24 lg:size-28" : "h-21 w-24 lg:h-25 lg:w-28"}
                sizes="112px"
              />
              <div className="min-w-0">
                <p className={nameFont[brand.id]}>{brand.name}</p>
                <p className="mt-1.5 text-sm opacity-80">{brand.instagram.handle}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div
        data-field={brands[0].id}
        className={`flex flex-col gap-1 px-5 pt-6 pb-28 text-sm sm:flex-row lg:pb-6 sm:justify-between sm:px-8 lg:px-12 ${strip[brands[0].id]}`}
      >
        <p>{site.name}</p>
        <p>{site.place}</p>
      </div>
    </footer>
  );
}
