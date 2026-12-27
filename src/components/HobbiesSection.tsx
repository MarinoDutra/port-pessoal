"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { useRef, useState } from "react";
import { bloodDonation, hobbies } from "@/data/hobbies";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";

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
    <section id="hobbies" className="pb-16 sm:pb-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Fora do código"
          description="Um pouco do que me inspira, recarrega as energias e faz parte de quem eu sou."
        />

        <div
          ref={scrollerRef}
          onScroll={handleScroll}
          className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-4 px-4 pb-2 sm:mx-0 sm:grid sm:snap-none sm:grid-cols-2 sm:gap-6 sm:overflow-visible sm:px-0 lg:grid-cols-4"
        >
          {hobbies.map((hobby, index) => (
            <Reveal key={hobby.name} delay={index * 90} className="w-[78%] shrink-0 snap-start sm:w-auto">
              <article className="h-full">
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-slate-200 dark:bg-slate-800">
                  <Image
                    src={hobby.image}
                    alt={hobby.name}
                    fill
                    className="object-cover"
                    sizes="(max-width: 640px) 80vw, (max-width: 1024px) 50vw, 25vw"
                  />
                </div>
                <div className="pt-4">
                  <h3 className="font-display text-lg font-semibold">{hobby.name}</h3>
                  <p className="mt-1.5 text-pretty text-[15px] leading-relaxed text-slate-600 dark:text-slate-400">{hobby.description}</p>
                </div>
              </article>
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
          <div className="grid overflow-hidden rounded-3xl bg-rose-100 text-rose-950 dark:bg-rose-950 dark:text-rose-50 md:grid-cols-[minmax(0,22rem)_1fr]">
            <div className="relative aspect-[4/5] w-full">
              <Image
                src={bloodDonation.image}
                alt="Marino sorrindo durante a doação de sangue na Universidade Ceuma, segurando a bolsa de sangue"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 352px"
              />
            </div>
            <div className="flex flex-col justify-center gap-5 p-6 sm:p-10 lg:p-14">
              <p className="font-display text-7xl font-bold leading-none tracking-tight text-rose-600 dark:text-rose-300 sm:text-8xl">
                {bloodDonation.bloodType}
              </p>
              <h3 className="font-display text-2xl font-bold sm:text-3xl">{bloodDonation.title}</h3>
              <p className="max-w-[60ch] text-pretty leading-relaxed sm:text-[17px]">{bloodDonation.description}</p>
              <p className="font-medium">Uma bolsa pode ajudar até 4 pessoas.</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
