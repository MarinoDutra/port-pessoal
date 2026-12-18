"use client";

import { useRef } from "react";

interface SpotlightCardProps {
  children: React.ReactNode;
  className?: string;
  innerClassName?: string;
}

/**
 * Card com uma luz suave que acompanha o cursor.
 * Inspirado no Card Spotlight do Aceternity UI e no Magic Card do Magic UI.
 * A posição é gravada em variáveis CSS, sem re-renderizar o React,
 * então o efeito continua leve. No celular ele simplesmente não aparece.
 */
export default function SpotlightCard({ children, className = "", innerClassName = "" }: SpotlightCardProps) {
  const ref = useRef<HTMLDivElement>(null);

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse" || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    ref.current.style.setProperty("--spot-x", `${event.clientX - rect.left}px`);
    ref.current.style.setProperty("--spot-y", `${event.clientY - rect.top}px`);
  };

  return (
    <div ref={ref} onPointerMove={handlePointerMove} className={`spotlight-card relative overflow-hidden ${className}`}>
      <div className={`relative h-full ${innerClassName}`}>{children}</div>
    </div>
  );
}
