"use client";

import { motion } from "motion/react";
import { skillCategories } from "@/data/skills";
import SkillIcon from "@/components/SkillIcon";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import SpotlightCard from "@/components/motion/SpotlightCard";

const levelStyles: Record<string, string> = {
  Básico:
    "bg-slate-100 text-slate-700 ring-1 ring-inset ring-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:ring-slate-700",
  Intermediário:
    "bg-indigo-50 text-indigo-700 ring-1 ring-inset ring-indigo-200 dark:bg-indigo-950/40 dark:text-indigo-300 dark:ring-indigo-900/60",
  Avançado:
    "bg-emerald-50 text-emerald-700 ring-1 ring-inset ring-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-300 dark:ring-emerald-900/60",
};

// Quanto da barra fica preenchido em cada nível
const levelFill: Record<string, number> = {
  Básico: 0.35,
  Intermediário: 0.65,
  Avançado: 0.9,
};

const categoryIcons: Record<string, string> = {
  "Back-end": "⚙️",
  "Front-end": "🎨",
  "Banco de Dados & Ferramentas": "🧰",
};

export default function SkillsSection() {
  return (
    <section id="skills" className="py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Competências"
          title="Skills"
          description="Tecnologias e ferramentas que utilizo, organizadas por categoria."
        />

        <div className="grid gap-4 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((group, groupIndex) => (
            <Reveal key={group.category} delay={groupIndex * 100} className="h-full">
              <SpotlightCard className="h-full rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-lg dark:border-slate-800 dark:bg-slate-900 sm:p-6">
                <h3 className="flex items-center gap-2 text-lg font-semibold text-slate-900 dark:text-white sm:text-xl">
                  <span aria-hidden="true">{categoryIcons[group.category] ?? "✨"}</span>
                  {group.category}
                </h3>
                <motion.ul
                  className="mt-4 space-y-3 sm:mt-5"
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.3 }}
                  variants={{ visible: { transition: { staggerChildren: 0.08, delayChildren: 0.15 } } }}
                >
                  {group.skills.map((skill) => (
                    <motion.li
                      key={skill.name}
                      variants={{ hidden: { opacity: 0, x: -14 }, visible: { opacity: 1, x: 0 } }}
                      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                      className="group rounded-xl border border-slate-100 bg-slate-50 px-3.5 py-3 transition-colors hover:border-indigo-200 hover:bg-indigo-50/50 dark:border-slate-800 dark:bg-slate-950 dark:hover:border-indigo-900/50 dark:hover:bg-indigo-950/20 sm:px-4"
                    >
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex min-w-0 items-center gap-3">
                          <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-indigo-600 shadow-sm ring-1 ring-slate-200 transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110 dark:bg-slate-900 dark:text-indigo-400 dark:ring-slate-700">
                            <SkillIcon name={skill.name} className="h-5 w-5" />
                          </span>
                          <span className="truncate text-sm font-medium text-slate-800 dark:text-slate-200 sm:text-base">
                            {skill.name}
                          </span>
                        </div>
                        <span
                          className={`shrink-0 rounded-full px-2.5 py-1 text-[11px] font-semibold sm:px-3 sm:text-xs ${
                            levelStyles[skill.level] ?? "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300"
                          }`}
                        >
                          {skill.level}
                        </span>
                      </div>
                      {/* Barra de nível que se preenche ao aparecer */}
                      <div aria-hidden="true" className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-200/70 dark:bg-slate-800">
                        <motion.div
                          className="h-full origin-left rounded-full bg-gradient-to-r from-indigo-500 via-sky-400 to-emerald-400"
                          style={{ width: `${(levelFill[skill.level] ?? 0.5) * 100}%` }}
                          variants={{ hidden: { scaleX: 0 }, visible: { scaleX: 1 } }}
                          transition={{ duration: 1.1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                        />
                      </div>
                    </motion.li>
                  ))}
                </motion.ul>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
