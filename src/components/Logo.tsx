interface LogoProps {
  className?: string;
}

/**
 * Marca pessoal: o M, o D desenhado como o prompt do terminal (▷)
 * e um cursor que pisca devagar. A piscada para com "reduzir movimento".
 */
export default function Logo({ className = "h-9 w-9" }: LogoProps) {
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="logo-prompt" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#38bdf8" />
          <stop offset="1" stopColor="#34d399" />
        </linearGradient>
      </defs>
      <rect x="4" y="4" width="112" height="112" rx="30" fill="#0b1120" />
      <rect x="4.5" y="4.5" width="111" height="111" rx="29.5" fill="none" stroke="#1e293b" className="dark:stroke-slate-700" />
      <path d="M19 84 V38 L39 63 L59 38 V84" fill="none" stroke="#e2e8f0" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M59 38 L88 61 L59 84" fill="none" stroke="url(#logo-prompt)" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="91" y="78" width="13" height="7" rx="2" fill="#34d399" className="animate-cursor motion-reduce:animate-none" />
    </svg>
  );
}
