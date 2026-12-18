"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { useRef, useState } from "react";
import { bloodDonation, hobbies } from "@/data/hobbies";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import SpotlightCard from "@/components/motion/SpotlightCard";

export default function HobbiesSection() {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);

  // No celular os hobbies viram um carrossel: acompanha qual card está na tela
  const handleScroll = () => {
    const scroller = scrollerRef.current;
    if (!scroller) return;
    const card = scroller.firstElementChild as HTMLElement | null;
    if (!card) return;
    const step = card.offsetWidth + 16;
    setCurrent(Math.min(hobbies.length - 1, Math.round(scroller.scrollLeft / step)));
  };

  const goTo = (index: number) => {
    const card = scrollerRef.current?.children[index] as HTMLElement | undefined;
    card?.scrollIntoView({ behavior: "smooth", inline: "start", block: "nearest" });
  };

  return (
    <section id="hobbies" className="py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Além do código"
          title="Hobbies"
          description="Um pouco do que me inspira, recarrega as energias e faz parte de quem eu sou."
        />

        <div
          ref={scrollerRef}
          onScroll={handleScroll}
          className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-4 px-4 pb-2 sm:mx-0 sm:grid sm:snap-none sm:grid-cols-2 sm:gap-6 sm:overflow-visible sm:px-0 lg:grid-cols-4"
        >
          {hobbies.map((hobby, index) => (
            <Reveal key={hobby.name} delay={index * 90} className="w-[78%] shrink-0 snap-start sm:w-auto">
              <motion.article
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 300, damping: 22 }}
                className="group h-full overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-shadow hover:shadow-xl dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="relative h-48 w-full overflow-hidden sm:h-44">
                  <Image
                    src={hobby.image}
                    alt={hobby.name}
                    fill
                    className="object-cover transition duration-700 ease-out group-hover:scale-110"
                    sizes="(max-width: 640px) 80vw, (max-width: 1024px) 50vw, 25vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-slate-950/10 to-transparent" />
                  <h3 className="absolute bottom-3 left-4 right-4 text-lg font-semibold text-white drop-shadow transition-transform duration-500 group-hover:-translate-y-1">
                    {hobby.name}
                  </h3>
                </div>
                <div className="p-4 sm:p-5">
                  <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">{hobby.description}</p>
                </div>
              </motion.article>
            </Reveal>
          ))}
        </div>

        {/* Bolinhas do carrossel, só no celular */}
        <div className="mt-4 flex items-center justify-center gap-2 sm:hidden">
          {hobbies.map((hobby, index) => (
            <button
              key={hobby.name}
              type="button"
              onClick={() => goTo(index)}
              aria-label={`Ver hobby: ${hobby.name}`}
              aria-current={current === index ? "true" : undefined}
              className="flex h-6 items-center justify-center px-1"
            >
              <motion.span
                className="block h-2 rounded-full bg-indigo-600 dark:bg-indigo-400"
                animate={{ width: current === index ? 22 : 8, opacity: current === index ? 1 : 0.35 }}
                transition={{ type: "spring", stiffness: 400, damping: 30 }}
              />
            </button>
          ))}
        </div>

        {/* Destaque: doador de sangue */}
        <Reveal className="mt-10 sm:mt-12">
          <SpotlightCard
            className="rounded-3xl border border-rose-200/70 bg-white shadow-sm dark:border-rose-900/40 dark:bg-slate-900"
            innerClassName="grid md:grid-cols-[minmax(0,20rem)_1fr] lg:grid-cols-[minmax(0,22rem)_1fr]"
          >
            <div className="relative mx-auto aspect-[3/5] w-full max-w-sm overflow-hidden sm:max-w-md md:max-w-none">
              <Image
                src={bloodDonation.image}
                alt="Marino sorrindo durante a doação de sangue na Universidade Ceuma, segurando a bolsa de sangue"
                fill
                className="object-cover transition duration-700 ease-out hover:scale-105"
                sizes="(max-width: 768px) 100vw, 352px"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 to-transparent md:bg-gradient-to-r md:from-transparent md:to-white/0" />
            </div>

            <div className="relative flex flex-col justify-center gap-4 p-5 sm:p-8">
              <div aria-hidden="true" className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[radial-gradient(circle,rgba(244,63,94,0.16),transparent_65%)]" />

              <div className="flex items-center gap-3">
                <span className="relative inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-rose-50 text-rose-600 ring-1 ring-rose-200 dark:bg-rose-950/40 dark:text-rose-400 dark:ring-rose-900/60">
                  <svg viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6 animate-heartbeat" aria-hidden="true">
                    <path d="M12 2.5c-.3 0-.6.15-.78.4C9.4 5.4 5.5 10.9 5.5 14.5a6.5 6.5 0 0 0 13 0c0-3.6-3.9-9.1-5.72-11.6A.97.97 0 0 0 12 2.5Zm-2.6 12.1a.9.9 0 0 1 .9.9 1.9 1.9 0 0 0 1.9 1.9.9.9 0 1 1 0 1.8 3.7 3.7 0 0 1-3.7-3.7.9.9 0 0 1 .9-.9Z" />
                  </svg>
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-rose-600 dark:text-rose-400">
                    Solidariedade
                  </p>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white sm:text-2xl">{bloodDonation.title}</h3>
                </div>
              </div>

              <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400 sm:text-base">
                {bloodDonation.description}
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <motion.span
                  initial={{ scale: 0.6, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ type: "spring", stiffness: 300, damping: 15, delay: 0.2 }}
                  className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-br from-rose-500 to-red-600 px-4 py-2 text-white shadow-lg shadow-rose-500/30"
                >
                  <span className="text-xs font-medium uppercase tracking-wide text-rose-100">Tipo</span>
                  <span className="text-2xl font-extrabold leading-none">{bloodDonation.bloodType}</span>
                </motion.span>
                <span className="text-sm font-medium text-slate-600 dark:text-slate-400">
                  Uma bolsa pode ajudar até 4 pessoas ❤️
                </span>
              </div>
            </div>
          </SpotlightCard>
        </Reveal>
      </div>
    </section>
  );
}
