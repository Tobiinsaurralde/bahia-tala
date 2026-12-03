import type { Metadata, Viewport } from "next";
import { EventPage } from "@/components/site/event-page";
import { tala } from "@/content/tala";

export const metadata: Metadata = {
  title: "Tala Pizza · con Bahía Barras Móviles",
  description: tala.description,
};

export const viewport: Viewport = {
  themeColor: "#FDF2E0",
};

export default function PizzaPage() {
  return <EventPage origin="tala" />;
}
