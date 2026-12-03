import type { Metadata } from "next";
import { EventPage } from "@/components/site/event-page";
import { bahia } from "@/content/bahia";

export const metadata: Metadata = {
  title: "Bahía Barras Móviles · con Tala Pizza",
  description: bahia.description,
};

export default function BarraPage() {
  return <EventPage origin="bahia" />;
}
