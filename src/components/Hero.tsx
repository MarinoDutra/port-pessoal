import Image from "next/image";
import { profile } from "@/data/profile";
import { contact } from "@/data/contact";

/** Larguras das barras que imitam linhas de código no bloco azul-céu */
const codeLines = ["w-3/5", "w-4/5 ml-4", "w-2/5 ml-4", "w-1/2"];

export default function Hero() {
  return (
    <section id="inicio" className="relative overflow-hidden">
      <div aria-hidden="true" className="dot-grid absolute inset-x-0 top-0 h-[24rem] sm:h-[31rem] lg:h-full [mask-image:linear-gradient(to_left,black,transparent_60%)]" />

      <div className="relative mx-auto grid max-w-[1200px] gap-10 px-4 pb-16 sm:px-6 lg:min-h-[min(100svh,52rem)] lg:grid-cols-[1.1fr_1fr] lg:gap-14 lg:px-8 lg:pb-20">
        <div className="order-last flex flex-col justify-end lg:order-none lg:pt-28">
          <h1 className="font-display text-[clamp(3.75rem,9vw,7.25rem)] font-bold leading-[0.95] tracking-[-0.03em]">
            <span className="sr-only">{profile.name}</span>
            <span aria-hidden="true">
              Marino
              <br />
              Dutra
            </span>
          </h1>
          <p className="mt-6 max-w-xl text-pretty font-display text-xl font-semibold leading-snug sm:text-2xl">{profile.headline}</p>
          <p className="mt-4 max-w-xl text-pretty text-base leading-relaxed text-slate-600 dark:text-slate-400 sm:text-[17px]">
            {profile.intro} {profile.about}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href="#projetos" className="inline-flex min-h-12 items-center rounded-2xl bg-indigo-600 px-6 font-semibold text-white transition-colors hover:bg-indigo-700">
              Ver projetos
            </a>
            <a href="#contato" className="inline-flex min-h-12 items-center rounded-2xl border border-slate-300 bg-slate-50 px-6 font-semibold transition-colors hover:border-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:hover:border-slate-300">
              Entrar em contato
            </a>
          </div>

          <p className="mt-6 text-[15px] text-slate-600 dark:text-slate-400">
            Aberto a oportunidades. Veja também meu{" "}
            <a href={contact.github} target="_blank" rel="noopener noreferrer" className="font-medium text-indigo-600 underline underline-offset-4 dark:text-indigo-300">
              GitHub
            </a>{" "}
            e meu{" "}
            <a href={contact.linkedin} target="_blank" rel="noopener noreferrer" className="font-medium text-indigo-600 underline underline-offset-4 dark:text-indigo-300">
              LinkedIn
            </a>
            .
          </p>
        </div>

        {/* Composição da identidade: laje índigo com a foto, janela de código, e o cursor na linha de base */}
        <div className="grid h-[23rem] grid-cols-[1.7fr_1fr] gap-4 sm:h-[30rem] lg:h-auto">
          <div className="relative overflow-hidden rounded-b-3xl bg-indigo-600">
            <div className="absolute inset-x-4 bottom-4 top-20 overflow-hidden rounded-2xl lg:inset-x-5 lg:bottom-5 lg:top-auto lg:aspect-[3/4]">
              <Image
                src={profile.photo}
                alt={`Foto de ${profile.name}`}
                fill
                priority
                className="object-cover object-[52%_50%]"
                sizes="(max-width: 1024px) 60vw, 340px"
              />
            </div>
          </div>
          <div aria-hidden="true" className="flex flex-col gap-4 pt-20 lg:pt-24">
            <div className="flex h-2/5 flex-col justify-end gap-2.5 rounded-3xl bg-sky-400 p-4 sm:p-6">
              {codeLines.map((line) => (
                <span key={line} className={`h-2 rounded-full bg-tinta/80 sm:h-2.5 ${line}`} />
              ))}
            </div>
            <div className="h-8 w-16 rounded-lg bg-pink-400 sm:h-10 sm:w-20" />
            <div className="mt-auto h-4 w-14 animate-cursor rounded-lg bg-emerald-400 motion-reduce:animate-none" />
          </div>
        </div>
      </div>
    </section>
  );
}
