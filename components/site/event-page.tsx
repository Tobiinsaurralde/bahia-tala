import { Comanda } from "@/components/quote/comanda";
import { ComandaTira } from "@/components/quote/comanda-tira";
import { SelectionProvider } from "@/components/quote/selection";
import { BahiaSection } from "@/components/site/bahia-section";
import { Preguntas } from "@/components/site/preguntas";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";
import { TalaSection } from "@/components/site/tala-section";
import { bahia } from "@/content/bahia";
import { tala } from "@/content/tala";
import type { Origen } from "@/lib/presupuesto";

export function EventPage({ origin }: { origin: Origen }) {
  const brand = origin === "bahia" ? bahia : tala;
  const other = origin === "bahia" ? tala : bahia;
  const brands = [brand, other];

  const barra = <BahiaSection key="barra" content={bahia} lead={origin === "bahia"} />;
  const pizza = <TalaSection key="pizza" content={tala} lead={origin === "tala"} />;
  const skin = origin;

  return (
    <SelectionProvider>
      <div
        data-origin={origin}
        className={`min-h-svh ${skin === "tala" ? "bg-cream text-cobalt" : "bg-arena text-bahia"}`}
      >
        <SiteHeader brand={brand} other={other} />

        <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_400px]">
          <main className="min-w-0">
            {origin === "bahia" ? [barra, pizza] : [pizza, barra]}
            <Preguntas brands={brands} />
          </main>

          <div
            className={
              skin === "tala"
                ? "bg-cream lg:border-l lg:border-cobalt/10"
                : "bg-arena lg:border-l lg:border-bahia/10"
            }
          >
            <aside
              aria-label="Tu pedido"
              className="comanda-scroll px-5 pt-12 pb-16 sm:px-8 lg:sticky lg:top-(--header) lg:max-h-[calc(100svh-var(--header))] lg:overflow-y-auto lg:px-6 lg:pt-8 lg:pb-10"
            >
              <Comanda origen={origin} skin={skin} />
            </aside>
          </div>
        </div>

        <SiteFooter brands={brands} />
        <ComandaTira skin={skin} />
      </div>
    </SelectionProvider>
  );
}
