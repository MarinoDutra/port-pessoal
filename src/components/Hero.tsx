"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { profile } from "@/data/profile";
import { contact } from "@/data/contact";
import { projects } from "@/data/projects";
import { skillCategories } from "@/data/skills";
import SkillIcon from "@/components/SkillIcon";
import BlurText from "@/components/motion/BlurText";
import RotatingText from "@/components/motion/RotatingText";
import NumberTicker from "@/components/motion/NumberTicker";
import Marquee from "@/components/motion/Marquee";

const roles = [
  "Desenvolvedor Full Stack",
  "Estudante de Engenharia de Computação",
  "Gestor de Projetos na Seeds Tecnologia",
];

const allSkills = skillCategories.flatMap((group) => group.skills.map((skill) => skill.name));

const stats = [
  { value: projects.length, suffix: "", label: "Projetos" },
  { value: allSkills.length, suffix: "+", label: "Tecnologias" },
  { value: 7, suffix: "º", label: "Período" },
];

const ease = [0.22, 1, 0.36, 1] as const;

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease },
});

export default function Hero() {
  return (
    <section id="inicio" className="relative overflow-hidden pt-24 sm:pt-32">
      {/* Fundo animado: manchas de luz que se movem devagar (efeito aurora) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-24 -top-24 h-[22rem] w-[22rem] animate-aurora rounded-full bg-[radial-gradient(circle,rgba(99,102,241,0.30),transparent_65%)] sm:h-[32rem] sm:w-[32rem]" />
        <div className="absolute -right-24 top-10 h-[20rem] w-[20rem] animate-aurora-slow rounded-full bg-[radial-gradient(circle,rgba(14,165,233,0.25),transparent_65%)] sm:h-[28rem] sm:w-[28rem]" />
        <div className="absolute bottom-0 left-1/3 h-[18rem] w-[18rem] animate-aurora rounded-full bg-[radial-gradient(circle,rgba(16,185,129,0.14),transparent_65%)]" />
        {/* Grade sutil, que some nas bordas */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(100,116,139,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(100,116,139,0.08)_1px,transparent_1px)] bg-[size:44px_44px] [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]" />
      </div>

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-8 rounded-3xl border border-slate-200/80 bg-white/70 p-5 shadow-sm backdrop-blur-md dark:border-slate-800/80 dark:bg-slate-900/60 sm:p-10 lg:grid-cols-[1.3fr_0.7fr] lg:gap-10 lg:p-12">
          <div className="text-center lg:text-left">
            <motion.p
              {...fadeUp(0)}
              className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-indigo-700 dark:border-indigo-900/60 dark:bg-indigo-950/40 dark:text-indigo-300 sm:text-xs"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-pulse-ring rounded-full bg-emerald-400" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              <span className="animate-shine text-shine">Aberto a oportunidades</span>
            </motion.p>

            <h1 className="mt-5 text-[2.1rem] font-bold leading-[1.1] tracking-tight text-slate-900 dark:text-white sm:text-5xl lg:text-6xl">
              <BlurText text={profile.name} delay={0.15} />
            </h1>

            <motion.div
              {...fadeUp(0.45)}
              className="mt-4 text-lg font-semibold sm:text-xl"
            >
              <RotatingText
                items={roles}
                className="min-h-[3.5rem] sm:min-h-[1.75rem]"
                textClassName="bg-gradient-to-r from-indigo-600 via-sky-500 to-emerald-500 bg-[length:200%_auto] bg-clip-text text-transparent animate-gradient-x dark:from-indigo-300 dark:via-sky-300 dark:to-emerald-300"
              />
            </motion.div>

            <motion.p
              {...fadeUp(0.55)}
              className="mx-auto mt-3 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg lg:mx-0"
            >
              {profile.intro}
            </motion.p>
            <motion.p
              {...fadeUp(0.62)}
              className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-400 sm:text-base lg:mx-0"
            >
              {profile.about}
            </motion.p>

            {/* Números que contam ao abrir a página */}
            <motion.dl
              {...fadeUp(0.7)}
              className="mx-auto mt-6 grid max-w-md grid-cols-3 gap-2 sm:gap-3 lg:mx-0"
            >
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-slate-200 bg-white/80 px-2 py-3 text-center dark:border-slate-800 dark:bg-slate-950/60"
                >
                  <dt className="sr-only">{stat.label}</dt>
                  <dd className="text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
                    <NumberTicker value={stat.value} suffix={stat.suffix} />
                  </dd>
                  <dd className="mt-0.5 text-[11px] font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400 sm:text-xs">
                    {stat.label}
                  </dd>
                </div>
              ))}
            </motion.dl>

            <motion.div
              {...fadeUp(0.8)}
              className="mt-7 flex flex-wrap items-center justify-center gap-3 lg:justify-start"
            >
              <motion.a
                href="#projetos"
                whileTap={{ scale: 0.96 }}
                className="group relative inline-flex flex-1 items-center justify-center gap-2 overflow-hidden rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-600/25 transition hover:-translate-y-0.5 hover:bg-indigo-700 sm:flex-none"
              >
                {/* Reflexo que atravessa o botão no hover */}
                <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                Ver projetos
                <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
              </motion.a>
              <motion.a
                href="#contato"
                whileTap={{ scale: 0.96 }}
                className="inline-flex flex-1 items-center justify-center rounded-xl border border-slate-300 bg-white/60 px-5 py-3 text-sm font-semibold text-slate-800 transition hover:-translate-y-0.5 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900/60 dark:text-slate-100 dark:hover:bg-slate-800 sm:flex-none"
              >
                Entrar em contato
              </motion.a>
              <div className="flex w-full justify-center gap-3 sm:w-auto">
                <motion.a
                  href={contact.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  whileHover={{ y: -3, rotate: -6 }}
                  whileTap={{ scale: 0.9 }}
                  className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-slate-300 bg-white/60 text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900/60 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true"><path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.08 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02a9.58 9.58 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.75c0 .27.18.58.69.48A10 10 0 0 0 12 2Z"/></svg>
                </motion.a>
                <motion.a
                  href={contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  whileHover={{ y: -3, rotate: 6 }}
                  whileTap={{ scale: 0.9 }}
                  className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-slate-300 bg-white/60 text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900/60 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true"><path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.36V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z"/></svg>
                </motion.a>
              </div>
            </motion.div>
          </div>

          {/* Foto com borda em gradiente girando e leve flutuação.
              No celular ela aparece primeiro e menor. */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85, rotate: -4 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 0.9, delay: 0.1, ease }}
            className="order-first mx-auto w-full max-w-[11rem] sm:max-w-[15rem] lg:order-none lg:max-w-[320px]"
          >
            <div className="animate-float">
              <div className="relative aspect-square overflow-hidden rounded-[2rem] p-[3px] shadow-xl shadow-indigo-500/20">
                <div aria-hidden="true" className="absolute inset-[-50%] animate-spin-slow bg-[conic-gradient(from_0deg,#6366f1,#0ea5e9,#10b981,#a855f7,#6366f1)]" />
                <div className="relative h-full w-full overflow-hidden rounded-[calc(2rem-3px)] bg-white dark:bg-slate-900">
                  <Image
                    src={profile.photo}
                    alt={`Foto de ${profile.name}`}
                    fill
                    className="object-cover"
                    sizes="(max-width: 640px) 176px, (max-width: 1024px) 240px, 320px"
                    priority
                  />
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Faixa de tecnologias rolando */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="mt-6 sm:mt-8"
        >
          <Marquee
            duration={35}
            items={allSkills.map((name) => (
              <span key={name} className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/80 px-4 py-2 text-sm font-medium text-slate-700 shadow-sm dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-300">
                <SkillIcon name={name} className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
                {name}
              </span>
            ))}
          />
        </motion.div>
      </div>
    </section>
  );
}
