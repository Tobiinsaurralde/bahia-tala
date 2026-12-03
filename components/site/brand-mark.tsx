import Image from "next/image";

/** Los logos recortados sobre transparente: van directo sobre el fondo de cada marca. */
const LOGO = {
  bahia: { src: "/brand/bahia-logo.png", width: 572, height: 505 },
  tala: { src: "/brand/tala-mascota.png", width: 916, height: 951 },
} as const;

export function BrandMark({
  brand,
  alt,
  className = "size-12",
  sizes = "96px",
  eager = false,
}: {
  brand: "bahia" | "tala";
  alt: string;
  className?: string;
  sizes?: string;
  eager?: boolean;
}) {
  const logo = LOGO[brand];
  return (
    <span className={`inline-flex shrink-0 ${className}`}>
      <Image
        src={logo.src}
        alt={alt}
        width={logo.width}
        height={logo.height}
        sizes={sizes}
        loading={eager ? "eager" : "lazy"}
        className="size-full object-contain"
      />
    </span>
  );
}
