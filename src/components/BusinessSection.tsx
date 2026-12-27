import Image from "next/image";
import { business } from "@/data/business";
import { AccentIcon, AccentLabel, accentStyle } from "@/components/ProjectAccent";

export default function BusinessSection() {
  return (
    <section id="mardut" className="pb-16 sm:pb-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="accent pt-8 sm:pt-10" style={accentStyle(business.accent)}>
          <div className="flex items-center gap-3">
            <AccentIcon name={business.icon} />
            <AccentLabel>{business.status}</AccentLabel>
          </div>
          {/* SVG da marca, sem otimização: letra verde no tema claro e letra clara no escuro */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/mardut/logo-verde.svg" alt={business.name} width={2720} height={532} className="mt-8 h-auto w-56 dark:hidden sm:w-72" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/mardut/logo.svg" alt={business.name} width={2720} height={532} className="mt-8 hidden h-auto w-56 dark:block sm:w-72" />

          <div className="mt-8 grid gap-x-12 gap-y-5 lg:grid-cols-[1fr_1.1fr]">
            <h2 className="accent-title text-balance font-display text-[2rem] font-bold leading-tight tracking-tight sm:text-5xl">{business.title}</h2>
            <div>
              <p className="max-w-xl text-pretty text-base leading-relaxed text-slate-700 dark:text-slate-300 sm:text-lg">{business.description}</p>
              <a
                href={business.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex min-h-12 items-center rounded-2xl bg-indigo-600 px-6 font-semibold text-white transition-colors hover:bg-indigo-700"
              >
                Ver {business.instagramLabel} no Instagram
              </a>
            </div>
          </div>

          <ul className="mt-12 grid grid-cols-2 gap-x-4 gap-y-8 sm:mt-16 sm:gap-x-6 lg:grid-cols-4">
            {business.services.map((service) => (
              <li key={service.name}>
                <div className="overflow-hidden rounded-2xl">
                  <Image src={service.image} alt={service.imageAlt} width={800} height={1000} className="h-auto w-full" sizes="(max-width: 1024px) 46vw, 270px" />
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold leading-snug">{service.name}</h3>
                <p className="mt-1.5 text-pretty text-[15px] leading-relaxed text-slate-600 dark:text-slate-400">{service.description}</p>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-sm text-slate-600 dark:text-slate-400">Nomes, pedidos e valores nas artes são exemplos.</p>
        </div>
      </div>
    </section>
  );
}
