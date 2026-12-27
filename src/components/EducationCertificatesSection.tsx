"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { useState } from "react";
import { education } from "@/data/education";
import { certificates } from "@/data/certificates";
import CertificateModal from "@/components/CertificateModal";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import type { Certificate } from "@/types";

export default function EducationCertificatesSection() {
  const [selectedCertificate, setSelectedCertificate] = useState<Certificate | null>(null);

  const hasCertificates = certificates.length > 0;

  return (
    <section id="formacao" className="pb-16 sm:pb-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title={hasCertificates ? "Formação acadêmica e certificados" : "Formação e experiência"}
          description={
            hasCertificates
              ? "Minha jornada de aprendizado, experiências acadêmicas e certificações. Toque em um certificado para ampliar e acessar a verificação."
              : undefined
          }
        />

        <div className={`grid gap-10 ${hasCertificates ? "lg:grid-cols-2" : ""}`}>
          <div>
            {hasCertificates && (
              <h3 className="mb-6 text-xl font-semibold text-slate-900 dark:text-white">Formação acadêmica</h3>
            )}
            <ol>
              {education.map((item) => (
                <li
                  key={`${item.course}-${item.institution}`}
                  className={`grid gap-x-12 gap-y-3 border-t border-slate-300 py-8 last:border-b dark:border-slate-800 ${
                    hasCertificates ? "" : "lg:grid-cols-[1fr_1.6fr]"
                  }`}
                >
                  <div>
                    <h3 className="font-display text-xl font-semibold leading-snug sm:text-2xl">{item.course}</h3>
                    <p className="mt-2 text-[15px] font-medium text-emerald-700 dark:text-emerald-400">{item.period}</p>
                  </div>
                  <div>
                    <p className="font-semibold">{item.institution}</p>
                    {item.description && (
                      <p className="mt-2 max-w-[68ch] text-pretty leading-relaxed text-slate-700 dark:text-slate-300">{item.description}</p>
                    )}
                  </div>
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
