"use client";

import { motion } from "motion/react";

interface BlurTextProps {
  text: string;
  className?: string;
  /** Atraso antes da primeira palavra, em segundos */
  delay?: number;
}

/**
 * Palavras que surgem uma a uma, saindo do desfoque.
 * Inspirado no BlurText do React Bits.
 */
export default function BlurText({ text, className = "", delay = 0 }: BlurTextProps) {
  const words = text.split(" ");

  return (
    <motion.span
      className={className}
      initial="hidden"
      animate="visible"
      variants={{ visible: { transition: { staggerChildren: 0.09, delayChildren: delay } } }}
    >
      {words.map((word, index) => (
        <span key={`${word}-${index}`}>
          <motion.span
            className="inline-block"
            variants={{
              hidden: { opacity: 0, y: 14, filter: "blur(10px)" },
              visible: {
                opacity: 1,
                y: 0,
                filter: "blur(0px)",
                transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
              },
            }}
          >
            {word}
          </motion.span>
          {index < words.length - 1 && " "}
        </span>
      ))}
    </motion.span>
  );
}
