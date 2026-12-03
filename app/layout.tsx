import type { Metadata, Viewport } from "next";
import { Caprasimo, Figtree, Hanken_Grotesk, Josefin_Sans, Yellowtail } from "next/font/google";
import "./globals.css";

const hanken = Hanken_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-hanken",
});

const josefin = Josefin_Sans({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-josefin",
});

const yellowtail = Yellowtail({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-yellowtail",
  fallback: ["cursive"],
});

const caprasimo = Caprasimo({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-caprasimo",
  fallback: ["Georgia", "serif"],
});

const figtree = Figtree({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-figtree",
});

export const metadata: Metadata = {
  title: "Bahía Barras Móviles × Tala Pizza",
  description:
    "Barra de tragos móvil y pizza napolitana para tu evento. Elegí lo que querés y pedí presupuesto por WhatsApp.",
};

export const viewport: Viewport = {
  themeColor: "#FFF8F0",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      className={`${hanken.className} ${hanken.variable} ${josefin.variable} ${yellowtail.variable} ${caprasimo.variable} ${figtree.variable} h-full`}
    >
      <body className="min-h-full bg-arena text-ink antialiased">{children}</body>
    </html>
  );
}
