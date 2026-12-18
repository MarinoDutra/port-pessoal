"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

interface RotatingTextProps {
  items: string[];
  /** Tempo de cada frase na tela, em milissegundos */
  interval?: number;
  className?: string;
  /** Classes aplicadas ao texto que aparece (ex.: gradiente) */
  textClassName?: string;
}

/**
 * Troca as frases em sequência, com uma entrada de baixo para cima.
 * Inspirado no Flip Words do Aceternity UI e no Rotating Text do React Bits.
 */
export default function RotatingText({ items, interval = 2800, className = "", textClassName = "" }: RotatingTextProps) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (items.length < 2) return;
    const id = window.setInterval(() => setIndex((current) => (current + 1) % items.length), interval);
    return () => window.clearInterval(id);
  }, [items.length, interval]);

  return (
    <span className={`relative block ${className}`}>
      {/* Leitores de tela leem todas as frases de uma vez, sem repetir a cada troca */}
      <span className="sr-only">{items.join(", ")}</span>
      <span aria-hidden="true" className="block overflow-hidden">
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={items[index]}
            className={`inline-block ${textClassName}`}
            initial={{ y: "100%", opacity: 0, filter: "blur(4px)" }}
            animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
            exit={{ y: "-100%", opacity: 0, filter: "blur(4px)" }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            {items[index]}
          </motion.span>
        </AnimatePresence>
      </span>
    </span>
  );
}
