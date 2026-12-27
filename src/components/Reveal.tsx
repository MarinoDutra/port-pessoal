"use client";

import { motion } from "motion/react";

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  /** Atraso em milissegundos */
  delay?: number;
  /** De onde o bloco entra */
  direction?: "up" | "left" | "right" | "none";
}

const offsets = {
  up: { x: 0, y: 16 },
  left: { x: -16, y: 0 },
  right: { x: 16, y: 0 },
  none: { x: 0, y: 0 },
};

/** Faz o conteúdo aparecer suavemente quando entra na tela. */
export default function Reveal({ children, className = "", delay = 0, direction = "up" }: RevealProps) {
  const { x, y } = offsets[direction];

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, x, y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.15, margin: "0px 0px -40px 0px" }}
      transition={{ duration: 0.5, delay: delay / 1000, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
