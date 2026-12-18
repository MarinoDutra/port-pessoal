interface MarqueeProps {
  items: React.ReactNode[];
  /** Duração de uma volta completa, em segundos */
  duration?: number;
  className?: string;
}

/**
 * Faixa infinita que rola sozinha. Para quando o mouse passa por cima.
 * Inspirado no Marquee do Magic UI. Feito só com CSS, então é leve no celular.
 */
export default function Marquee({ items, duration = 40, className = "" }: MarqueeProps) {
  return (
    <div
      className={`group flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)] motion-reduce:overflow-x-auto ${className}`}
      style={{ ["--marquee-duration" as string]: `${duration}s` }}
    >
      {[0, 1].map((copy) => (
        <ul
          key={copy}
          aria-hidden={copy === 1 ? true : undefined}
          className="flex shrink-0 animate-marquee items-center gap-3 pr-3 group-hover:[animation-play-state:paused] motion-reduce:animate-none"
        >
          {items.map((item, index) => (
            <li key={index} className="shrink-0">
              {item}
            </li>
          ))}
        </ul>
      ))}
    </div>
  );
}
