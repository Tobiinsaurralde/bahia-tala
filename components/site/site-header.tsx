import Link from "next/link";
import { BrandMark } from "@/components/site/brand-mark";
import { ArrowIcon } from "@/components/site/icons";
import type { BrandContent } from "@/content/types";

export function SiteHeader({
  brand,
  other,
}: {
  brand: BrandContent;
  other: BrandContent;
}) {
  const bahia = brand.id === "bahia";

  return (
    <header
      data-field={brand.id}
      className={`sticky top-0 z-30 h-(--header) border-b ${
        bahia ? "border-bahia/10 bg-arena text-bahia" : "border-cobalt/10 bg-cream text-cobalt"
      }`}
    >
      <div className="flex h-full items-center justify-between gap-4 px-5 sm:px-8 lg:px-12">
        <Link href="/" className="flex min-h-11 min-w-0 items-center gap-3">
          <BrandMark
            brand={brand.id}
            alt=""
            className={bahia ? "h-11 w-[50px]" : "size-11"}
            sizes="50px"
            eager
          />
          {bahia ? (
            <span className="truncate pt-[0.15em] font-bahia text-[1.25rem] leading-none font-bold tracking-[0.06em] uppercase sm:text-[1.375rem]">
              <span className="sm:hidden">{brand.shortName}</span>
              <span className="hidden sm:inline">{brand.name}</span>
            </span>
          ) : (
            <span className="truncate font-tala text-[1.25rem] leading-none uppercase sm:text-[1.375rem]">
              {brand.name}
            </span>
          )}
        </Link>
        <Link
          href={other.path}
          className={`inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-full border-2 px-3.5 text-sm font-bold transition-colors ${
            bahia ? "border-bahia/20 text-bahia hover:border-bahia" : "border-cobalt/20 text-cobalt hover:border-cobalt"
          }`}
        >
          {bahia ? (
            <>
              <span className="sm:hidden">Ver la pizza</span>
              <span className="hidden sm:inline">Ver primero la pizza</span>
            </>
          ) : (
            <>
              <span className="sm:hidden">Ver la barra</span>
              <span className="hidden sm:inline">Ver primero la barra</span>
            </>
          )}
          <ArrowIcon className="size-4" />
        </Link>
      </div>
    </header>
  );
}
