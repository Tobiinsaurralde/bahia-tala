import type { ReactNode } from "react";

type IconProps = { className?: string };

function Linea({ className = "size-6", children }: IconProps & { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      {children}
    </svg>
  );
}

/** El sol del logo: disco durazno con las rayas del horizonte en el color del fondo. */
export function Sol({ className, horizonte = true }: IconProps & { horizonte?: boolean }) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true" className={className}>
      <circle cx="50" cy="50" r="50" fill="var(--peach)" />
      {horizonte ? (
        <path d="M6 70h88M12 78h76M20 86h60" stroke="currentColor" strokeWidth="2.2" />
      ) : null}
    </svg>
  );
}

/** La palabra en cursiva, como la "Bahía" del logo, sobre el sol. El título que la contiene lleva `isolate`, así el sol queda detrás de todo el título. */
export function PalabraSol({ children }: { children: string }) {
  return (
    <span className="relative inline-block px-[0.06em] font-script text-[1.32em] leading-[0.8] font-normal tracking-normal normal-case">
      <Sol
        horizonte={false}
        className="absolute top-1/2 left-1/2 -z-10 size-[1.15em] -translate-x-1/2 -translate-y-[46%]"
      />
      {children}
    </span>
  );
}

export function EspigaIcon(props: IconProps) {
  return (
    <Linea {...props}>
      <circle cx="12" cy="12" r="9.5" />
      <path d="M5.3 5.3l13.4 13.4" />
      <path d="M12 18V6" />
      <path d="M9 8.5l3 2.5 3-2.5M9 12.5l3 2.5 3-2.5" />
    </Linea>
  );
}

export function VasoIcon(props: IconProps) {
  return (
    <Linea {...props}>
      <path d="M6 4h12l-1.4 15.2A2 2 0 0 1 14.6 21H9.4a2 2 0 0 1-2-1.8L6 4Z" />
      <path d="M6.6 10h10.8" />
      <path d="M14 4l3-2.5" />
    </Linea>
  );
}

export function CharlaIcon(props: IconProps) {
  return (
    <Linea {...props}>
      <path d="M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v7a2.5 2.5 0 0 1-2.5 2.5H11l-4.5 4v-4A2.5 2.5 0 0 1 4 13.5v-7Z" />
      <path d="M8.5 9h7M8.5 12h4.5" />
    </Linea>
  );
}
