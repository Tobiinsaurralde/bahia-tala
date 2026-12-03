import type { ReactNode } from "react";

type IconProps = { className?: string };

function Linea({ className = "size-7", children }: IconProps & { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      {children}
    </svg>
  );
}

export function PorcionIcon(props: IconProps) {
  return (
    <Linea {...props}>
      <path d="M5 8.5c7-3.4 15-3.4 22 0L16 28 5 8.5Z" />
      <path d="M7.2 12.4c5.7-2.4 11.9-2.4 17.6 0" />
      <circle cx="13" cy="16" r="1.6" />
      <circle cx="18.6" cy="19.4" r="1.4" />
      <circle cx="17.4" cy="13.8" r="1.1" />
    </Linea>
  );
}

export function GenteIcon(props: IconProps) {
  return (
    <Linea {...props}>
      <circle cx="16" cy="10" r="3.6" />
      <path d="M9.5 25c.5-4.4 3-7 6.5-7s6 2.6 6.5 7" />
      <circle cx="7.4" cy="13" r="2.6" />
      <path d="M3 24c.3-3 1.9-4.9 4.4-5.2" />
      <circle cx="24.6" cy="13" r="2.6" />
      <path d="M29 24c-.3-3-1.9-4.9-4.4-5.2" />
    </Linea>
  );
}

export function EdificioIcon(props: IconProps) {
  return (
    <Linea {...props}>
      <path d="M7 27V6.5h12V27" />
      <path d="M19 12.5h6V27" />
      <path d="M4 27h24" />
      <path d="M11 10.5h4M11 15h4M11 19.5h4" />
      <path d="M22 17h0M22 21h0" strokeWidth="2.4" />
      <path d="M12 27v-3.5h2V27" />
    </Linea>
  );
}

export function EntradaIcon(props: IconProps) {
  return (
    <Linea {...props}>
      <path d="M4 18.5h24c-.6 4.8-5.6 8-12 8s-11.4-3.2-12-8Z" />
      <path d="M9 18.5c0-3 1.8-5 4-5s3 1.2 3 3" />
      <path d="M16 18.5c.3-2.8 2.2-4.6 4.6-4.6 2.1 0 3.6 1.5 3.9 4.6" />
      <path d="M12 9.5c0-1.6 1.2-2.6 2.4-3.5M18.5 10c.4-1.5 1.5-2.4 2.8-2.9" />
    </Linea>
  );
}

export function TortaIcon(props: IconProps) {
  return (
    <Linea {...props}>
      <rect x="5" y="15" width="22" height="12" rx="2" />
      <path d="M5 20.5c2.2 1.6 4.4 1.6 6.6 0s4.4-1.6 6.6 0 4.4 1.6 6.6 0" />
      <path d="M11 15v-3.5M16 15v-3.5M21 15v-3.5" />
      <path d="M11 7.6c.9.8.9 1.7 0 2.4M16 7.6c.9.8.9 1.7 0 2.4M21 7.6c.9.8.9 1.7 0 2.4" />
    </Linea>
  );
}

export function FiestaIcon(props: IconProps) {
  return (
    <Linea {...props}>
      <path d="M5 27 10.5 12l9.5 9.5L5 27Z" />
      <path d="M8 19.2 12.8 24" />
      <path d="M17 8.5c1.6-1.6 1.6-3.2 0-4.5M21 14c2-2.4 4.6-2.8 7-1.6M19.5 10.5 26 4" />
      <path d="M25 18.5h0M23 8h0M13 6h0" strokeWidth="2.6" />
    </Linea>
  );
}

export function PostreIcon(props: IconProps) {
  return (
    <Linea {...props}>
      <path d="M7 11h18l-2.2 13.4A3 3 0 0 1 19.8 27h-7.6a3 3 0 0 1-3-2.6L7 11Z" />
      <path d="M8.1 17.5h15.8M8.9 22h14.2" />
      <path d="M12.5 11c0-2.4 1.6-4 3.5-4s3.5 1.6 3.5 4" />
      <path d="M22 4.5 18.6 11" />
    </Linea>
  );
}

export function CopaIcon(props: IconProps) {
  return (
    <Linea {...props}>
      <path d="M7 6h18l-9 11L7 6Z" />
      <path d="M16 17v9M11 27h10" />
      <path d="M10.4 10h11.2" />
      <path d="M22 6 26 2.5" />
    </Linea>
  );
}

/** La palabra resaltada en la píldora amarilla, con las chispas del tablero. */
export function Resaltado({ children, chispas = true }: { children: string; chispas?: boolean }) {
  return (
    <span className="relative inline-block rounded-full bg-sun px-[0.3em] pt-[0.04em] pb-[0.12em] whitespace-nowrap">
      {children}
      {chispas ? (
        <Chispas className="absolute -top-[0.72em] -right-[0.78em] h-[0.62em] w-[0.7em] text-sun" />
      ) : null}
    </span>
  );
}

/** Las tres chispas del tablero. */
export function Chispas({ className = "h-7 w-8" }: IconProps) {
  return (
    <svg
      viewBox="0 0 32 28"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M4 24 10 19M13 14.5 15.5 4M19.5 17.5 28 12" />
    </svg>
  );
}

/** El subrayado de pincel que va bajo un título. */
export function Pincelada({ className = "h-3 w-40" }: IconProps) {
  return (
    <svg
      viewBox="0 0 160 12"
      fill="none"
      stroke="currentColor"
      strokeWidth="4.5"
      strokeLinecap="round"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={className}
    >
      <path d="M4 8.5C40 3.5 92 2.8 156 6" />
    </svg>
  );
}

/** La mancha amarilla que asoma por las esquinas del tablero. */
export function Mancha({ className }: IconProps) {
  return (
    <svg viewBox="0 0 200 200" aria-hidden="true" className={className}>
      <path
        fill="currentColor"
        d="M152 18c28 18 44 52 40 86-4 36-28 70-64 84-36 14-80 6-104-22S-4 92 14 58 64 4 98 2s40-2 54 16Z"
      />
    </svg>
  );
}

/** La cinta tricolor del tablero. */
export function CintaItalia({ className = "h-12 w-14" }: IconProps) {
  return (
    <svg viewBox="0 0 56 48" aria-hidden="true" className={className}>
      <path d="M4 10c5-4 9-4 14 0v30c-5-4-9-4-14 0V10Z" fill="#1f8a4c" />
      <path d="M18 10c5 4 9 4 14 0v30c-5 4-9 4-14 0V10Z" fill="#fff" stroke="#e6dcc8" />
      <path d="M32 10c5-4 9-4 14 0v30c-5-4-9-4-14 0V10Z" fill="#d6312b" />
    </svg>
  );
}

export function TildeIcon({ className = "size-4" }: IconProps) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M3.4 8.4 6.6 11.4 12.6 4.8" />
    </svg>
  );
}

export function MasIcon({ className = "size-4" }: IconProps) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M8 3v10M3 8h10" />
    </svg>
  );
}
