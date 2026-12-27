import Image from "next/image";
import { business } from "@/data/business";

export default function BusinessSection() {
  return (
    <section id="mardut" className="bg-mardut py-16 text-mardut-papel sm:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        {/* eslint-disable-next-line @next/next/no-img-element -- SVG da marca, sem otimização */}
        <img src="/mardut/logo.svg" alt={business.name} width={2720} height={532} className="h-auto w-56 sm:w-72" />

        <div className="mt-10 grid gap-x-12 gap-y-5 lg:grid-cols-[1fr_1.1fr]">
          <h2 className="text-balance font-display text-[2rem] font-bold leading-tight tracking-tight sm:text-5xl">{business.title}</h2>
          <div>
            <p className="max-w-xl text-pretty text-base leading-relaxed sm:text-lg">{business.description}</p>
            <a
              href={business.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex min-h-12 items-center rounded-2xl bg-mardut-ouro px-6 font-semibold text-mardut transition-colors hover:bg-mardut-papel"
            >
              Ver {business.instagramLabel} no Instagram
            </a>
          </div>
        </div>

        <ul className="mt-12 grid grid-cols-2 gap-x-4 gap-y-8 sm:mt-16 sm:gap-x-6 lg:grid-cols-4">
          {business.services.map((service) => (
            <li key={service.name}>
              <div className="overflow-hidden rounded-2xl ring-1 ring-inset ring-white/10">
                <Image src={service.image} alt={service.imageAlt} width={800} height={1000} className="h-auto w-full" sizes="(max-width: 1024px) 46vw, 270px" />
              </div>
              <h3 className="mt-4 font-display text-lg font-semibold leading-snug">{service.name}</h3>
              <p className="mt-1.5 text-pretty text-[15px] leading-relaxed text-mardut-papel/85">{service.description}</p>
            </li>
          ))}
        </ul>
        <p className="mt-8 text-sm text-mardut-papel/75">Nomes, pedidos e valores nas artes são exemplos.</p>
      </div>
    </section>
  );
}
