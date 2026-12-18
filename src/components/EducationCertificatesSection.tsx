"use client";

import Image from "next/image";
import { motion, useScroll } from "motion/react";
import { useRef, useState } from "react";
import { education } from "@/data/education";
import { certificates } from "@/data/certificates";
import CertificateModal from "@/components/CertificateModal";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import type { Certificate } from "@/types";

export default function EducationCertificatesSection() {
  const [selectedCertificate, setSelectedCertificate] = useState<Certificate | null>(null);
  const timelineRef = useRef<HTMLOListElement>(null);

  // A linha da linha do tempo se desenha conforme a página rola
  // (inspirado no Timeline e no Tracing Beam do Aceternity UI)
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 85%", "end 55%"],
  });

  const hasCertificates = certificates.length > 0;

  return (
    <section id="formacao" className="py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Trajetória"
          title={hasCertificates ? "Formação acadêmica e certificados" : "Formação e experiência"}
          description={
            hasCertificates
              ? "Minha jornada de aprendizado, experiências acadêmicas e certificações. Toque em um certificado para ampliar e acessar a verificação."
              : "Minha jornada de aprendizado e experiências acadêmicas."
          }
        />

        <div className={`grid gap-10 ${hasCertificates ? "lg:grid-cols-2" : "max-w-3xl"}`}>
          <div>
            {hasCertificates && (
              <h3 className="mb-6 text-xl font-semibold text-slate-900 dark:text-white">Formação acadêmica</h3>
            )}
            <ol ref={timelineRef} className="relative space-y-5 pl-8 sm:space-y-6 sm:pl-10">
              {/* Trilho cinza e a linha colorida que cresce com a rolagem */}
              <span aria-hidden="true" className="absolute bottom-2 left-[7px] top-2 w-0.5 rounded-full bg-slate-200 dark:bg-slate-800 sm:left-[11px]" />
              <motion.span
                aria-hidden="true"
                style={{ scaleY: scrollYProgress }}
                className="absolute bottom-2 left-[7px] top-2 w-0.5 origin-top rounded-full bg-gradient-to-b from-indigo-500 via-sky-400 to-emerald-400 sm:left-[11px]"
              />

              {education.map((item, index) => (
                <li key={`${item.course}-${item.institution}-${index}`} className="relative">
                  <motion.span
                    aria-hidden="true"
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true, amount: 1 }}
                    transition={{ type: "spring", stiffness: 400, damping: 18, delay: 0.15 }}
                    className="absolute -left-8 top-6 flex h-4 w-4 items-center justify-center rounded-full border-2 border-white bg-indigo-600 ring-4 ring-indigo-100 dark:border-slate-950 dark:ring-indigo-950/60 sm:-left-10 sm:ml-1"
                  />
                  <Reveal direction="right" delay={index * 80}>
                    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:-translate-y-1 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 sm:p-5">
                      <p className="inline-flex rounded-lg bg-indigo-50 px-2.5 py-0.5 text-xs font-semibold text-indigo-700 dark:bg-indigo-950/40 dark:text-indigo-300 sm:text-sm">
                        {item.period}
                      </p>
                      <h4 className="mt-2 text-base font-semibold text-slate-900 dark:text-white sm:text-lg">
                        {item.course}
                      </h4>
                      <p className="mt-1 text-sm font-medium text-slate-700 dark:text-slate-300">{item.institution}</p>
                      {item.description && (
                        <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                          {item.description}
                        </p>
                      )}
                    </div>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>

          {hasCertificates && (
            <div>
              <h3 className="mb-6 text-xl font-semibold text-slate-900 dark:text-white">Certificados</h3>
              <div className="grid gap-4 sm:grid-cols-2">
                {certificates.map((certificate, index) => (
                  <Reveal key={certificate.id} delay={index * 80}>
                    <motion.button
                      type="button"
                      onClick={() => setSelectedCertificate(certificate)}
                      whileHover={{ y: -4 }}
                      whileTap={{ scale: 0.97 }}
                      className="group w-full overflow-hidden rounded-2xl border border-slate-200 bg-white text-left shadow-sm transition-shadow hover:shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 dark:border-slate-800 dark:bg-slate-900 dark:focus-visible:ring-offset-slate-950"
                    >
                      <div className="relative h-36 w-full overflow-hidden">
                        <Image
                          src={certificate.image}
                          alt={certificate.name}
                          fill
                          className="object-cover transition duration-500 group-hover:scale-105"
                          sizes="(max-width: 640px) 100vw, 50vw"
                        />
                      </div>
                      <div className="p-4">
                        <p className="font-semibold text-slate-900 dark:text-white">{certificate.name}</p>
                        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{certificate.institution}</p>
                        <p className="mt-1 text-xs font-medium uppercase tracking-wide text-slate-500">{certificate.date}</p>
                        <p className="mt-3 text-sm font-medium text-indigo-600 dark:text-indigo-400">Toque para ampliar</p>
                      </div>
                    </motion.button>
                  </Reveal>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      <CertificateModal certificate={selectedCertificate} onClose={() => setSelectedCertificate(null)} />
    </section>
  );
}
