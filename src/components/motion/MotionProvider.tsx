"use client";

import { MotionConfig } from "motion/react";

/**
 * Configuração global das animações.
 * reducedMotion="user": se a pessoa ativou "reduzir movimento" no celular
 * ou no computador, as animações de deslocamento são desligadas e só
 * sobram os fades.
 */
export default function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
