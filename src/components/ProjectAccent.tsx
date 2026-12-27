import type { CSSProperties } from "react";
import type { Accent, ProjectIconName } from "@/types";

/** Passa a cor do projeto para o CSS. Use junto com a classe "accent". */
export function accentStyle(accent: Accent) {
  return {
    "--accent-line": accent.line,
    "--accent-light": accent.text,
    "--accent-dark": accent.textDark,
  } as CSSProperties;
}

const icons: Record<ProjectIconName, React.ReactNode> = {
  folha: <path d="M5 19c0-9 5-14 15-14 0 10-5 15-12 14M5 21c1-5 4-8 8-10" />,
  cartao: <path d="M3 7.500A1.500 1.500 0 0 1 4.500 6h15A1.500 1.500 0 0 1 21 7.500v9a1.500 1.500 0 0 1-1.500 1.500h-15A1.500 1.500 0 0 1 3 16.500zM3 10.500h18M7 14.500h4" />,
  trofeu: <path d="M8 4h8v5a4 4 0 0 1-8 0zM8 5.500H4.500c0 3 1.500 5 4 5M16 5.500h3.500c0 3-1.500 5-4 5M12 13v4M8.500 20h7M10 20c0-2 .5-3 2-3s2 1 2 3" />,
  pata: (
    <>
      <path d="M12 12c-2.800 0-5 2.700-5 5 0 1.700 1.300 2.500 2.600 2.200 1.600-.4 3.200-.4 4.800 0 1.300.3 2.600-.5 2.600-2.200 0-2.300-2.200-5-5-5z" />
      <ellipse cx="5" cy="11" rx="1.500" ry="2" />
      <ellipse cx="9.300" cy="6.500" rx="1.600" ry="2.200" />
      <ellipse cx="14.700" cy="6.500" rx="1.600" ry="2.200" />
      <ellipse cx="19" cy="11" rx="1.500" ry="2" />
    </>
  ),
  cabide: <path d="M10 6.500a2 2 0 1 1 3 1.700c-.7.4-1 .9-1 1.800l8.300 5.600c1.300.9.7 2.900-.9 2.900H4.600c-1.600 0-2.200-2-.9-2.900L12 10" />,
  broto: <path d="M12 21v-9M12 14c0-4-2.500-6.500-7.500-6.500C4.500 12 7 14 12 14zM12 11c0-4 2.500-6.500 7.500-6.500 0 4.500-2.500 6.500-7.500 6.500zM8 21h8" />,
  lampada: <path d="M9 17c0-2-3-3.500-3-7.500a6 6 0 0 1 12 0c0 4-3 5.500-3 7.500zM9.500 20h5" />,
};

export function AccentIcon({ name }: { name: ProjectIconName }) {
  return (
    <span className="accent-soft inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6" aria-hidden="true">
        {icons[name]}
      </svg>
    </span>
  );
}

export function AccentLabel({ children }: { children: React.ReactNode }) {
  return <p className="accent-soft inline-flex rounded-lg px-2.5 py-1 text-sm font-semibold">{children}</p>;
}
