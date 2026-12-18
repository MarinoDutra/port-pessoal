"use client";

import { motion } from "motion/react";
import { projects } from "@/data/projects";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import SpotlightCard from "@/components/motion/SpotlightCard";

export default function ProjectsSection() {
  return (
    <section id="projetos" className="py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Portfólio"
          title="Projetos"
          description="Alguns projetos que representam minha experiência prática em desenvolvimento web."
        />

        <div className="grid gap-4 sm:gap-6 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((project, index) => (
            <Reveal key={project.name} delay={index * 100} className="h-full">
              <motion.article whileHover={{ y: -6 }} transition={{ type: "spring", stiffness: 300, damping: 22 }} className="group h-full">
                <SpotlightCard
                  className="h-full rounded-2xl border border-slate-200 bg-white shadow-sm transition-shadow duration-300 group-hover:border-indigo-200 group-hover:shadow-xl group-hover:shadow-indigo-500/10 dark:border-slate-800 dark:bg-slate-900 dark:group-hover:border-indigo-900/60"
                  innerClassName="flex flex-col p-5 sm:p-6"
                >
                  {/* Faixa colorida no topo que se estende no hover */}
                  <span
                    aria-hidden="true"
                    className="absolute left-0 top-0 h-1 w-16 rounded-r-full bg-gradient-to-r from-indigo-500 via-sky-400 to-emerald-400 transition-all duration-500 group-hover:w-full"
                  />

                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="text-lg font-semibold text-slate-900 dark:text-white sm:text-xl">
                        {project.name}
                      </h3>
                      {project.badge && (
                        <span className="mt-2 inline-flex items-center rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700 ring-1 ring-inset ring-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-300 dark:ring-emerald-900/60">
                          {project.badge}
                        </span>
                      )}
                    </div>
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 transition-transform duration-500 group-hover:rotate-[360deg] dark:bg-indigo-950/40 dark:text-indigo-300">
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M3 7.5A2.5 2.5 0 0 1 5.5 5h13A2.5 2.5 0 0 1 21 7.5v9A2.5 2.5 0 0 1 18.5 19h-13A2.5 2.5 0 0 1 3 16.5v-9Z" />
                        <path strokeLinecap="round" strokeLinejoin="round" d="m8 9 2.5 2.5L8 14m4 0h4" />
                      </svg>
                    </span>
                  </div>

                  <p className="mt-4 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {project.description}
                  </p>

                  <motion.ul
                    className="mt-5 flex flex-wrap gap-2"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.5 }}
                    variants={{ visible: { transition: { staggerChildren: 0.05 } } }}
                  >
                    {project.technologies.map((tech) => (
                      <motion.li
                        key={tech}
                        variants={{ hidden: { opacity: 0, scale: 0.8 }, visible: { opacity: 1, scale: 1 } }}
                        className="rounded-full border border-indigo-100 bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-700 dark:border-indigo-900/50 dark:bg-indigo-950/30 dark:text-indigo-300"
                      >
                        {tech}
                      </motion.li>
                    ))}
                  </motion.ul>

                  {(project.githubUrl || project.demoUrl) && (
                    <div className="mt-6 flex flex-wrap gap-3">
                      {project.demoUrl && (
                        <a
                          href={project.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group/link inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700 active:scale-[0.97] sm:flex-none"
                        >
                          Ver projeto
                          <span aria-hidden="true" className="transition-transform group-hover/link:translate-x-1">→</span>
                        </a>
                      )}
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group/link inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 active:scale-[0.97] dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800 sm:flex-none"
                        >
                          Ver código
                          <span aria-hidden="true" className="transition-transform group-hover/link:translate-x-1">→</span>
                        </a>
                      )}
                    </div>
                  )}
                </SpotlightCard>
              </motion.article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
