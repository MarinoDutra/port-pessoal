import Image from "next/image";
import { contact } from "@/data/contact";
import { featuredProject as featured, projects } from "@/data/projects";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";

const linkClass =
  "inline-flex min-h-11 items-center font-semibold text-indigo-600 underline decoration-indigo-300 underline-offset-4 transition-colors hover:decoration-current dark:text-indigo-300 dark:decoration-indigo-700";

export default function ProjectsSection() {
  const ctaUrl = `${contact.whatsapp}?text=${encodeURIComponent(featured.ctaMessage)}`;

  return (
    <section id="projetos" className="py-16 sm:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <SectionHeading title="Projetos" description="Sistemas que construí, sozinho ou em equipe, e o que fiz em cada um." />

        {/* Projeto em destaque */}
        <article className="overflow-hidden rounded-3xl bg-folha-clara text-[#14251a] dark:bg-folha dark:text-[#eef4ee]">
          <div className="grid gap-x-12 gap-y-5 p-5 pt-8 sm:p-10 lg:grid-cols-[1fr_1.1fr] lg:p-14 lg:pb-12">
            <div>
              <p className="inline-flex rounded-lg bg-folha px-3 py-1 text-sm font-semibold text-white dark:bg-folha-clara dark:text-folha">
                {featured.status}
              </p>
              <h3 className="mt-4 font-display text-3xl font-bold leading-tight tracking-tight sm:text-[2.75rem]">{featured.name}</h3>
            </div>
            <div>
              <p className="text-pretty text-base leading-relaxed sm:text-[17px]">{featured.description}</p>
              <a
                href={ctaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex min-h-12 items-center rounded-2xl bg-folha px-6 font-semibold text-white transition-colors hover:bg-[#0d2a1a] dark:bg-white dark:text-folha dark:hover:bg-folha-clara"
              >
                {featured.ctaLabel}
              </a>
            </div>
          </div>

          <div className="relative px-5 pb-14 sm:px-10 sm:pb-20 lg:px-14">
            <div className="mr-[14%] overflow-hidden rounded-xl border border-black/10 shadow-[0_24px_60px_-20px_rgba(20,61,38,0.45)] sm:rounded-2xl">
              <Image src={featured.desktopImage} alt={featured.desktopAlt} width={1920} height={1333} className="h-auto w-full" sizes="(max-width: 1200px) 85vw, 960px" />
            </div>
            <div className="absolute bottom-7 right-5 sm:bottom-10 w-[27%] overflow-hidden rounded-[1rem] border-4 border-[#0b1a10] bg-[#0b1a10] shadow-[0_24px_50px_-12px_rgba(11,26,16,0.6)] sm:right-10 sm:w-[23%] sm:rounded-[1.75rem] sm:border-[7px] lg:right-14">
              <Image src={featured.mobileImage} alt={featured.mobileAlt} width={720} height={1558} className="h-auto w-full rounded-[0.7rem] sm:rounded-[1.25rem]" sizes="(max-width: 1200px) 27vw, 260px" />
            </div>
          </div>

          <div className="px-5 pb-8 sm:px-10 lg:px-14 lg:pb-14">
            <dl className="grid gap-6 border-t border-black/15 dark:border-white/20 pt-8 md:grid-cols-3 md:gap-10">
              {featured.highlights.map((item) => (
                <div key={item.title}>
                  <dt className="font-display text-lg font-semibold">{item.title}</dt>
                  <dd className="mt-2 text-pretty leading-relaxed opacity-85">{item.description}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-8 flex flex-col gap-2 text-sm sm:flex-row sm:justify-between sm:gap-8">
              <p className="font-mono leading-relaxed">{featured.technologies.join(", ")}</p>
              <p className="shrink-0 opacity-80">{featured.imageNote}</p>
            </div>
          </div>
        </article>

        {/* Demais projetos */}
        <ul className="mt-14 sm:mt-20">
          {projects.map((project) => (
            <li key={project.name} className="border-t border-slate-300 py-8 last:border-b dark:border-slate-800 sm:py-10">
              <Reveal>
                <article className="grid gap-x-12 gap-y-4 lg:grid-cols-[1fr_1.6fr]">
                  <div>
                    <h3 className="text-balance font-display text-xl font-semibold leading-snug sm:text-2xl">{project.name}</h3>
                    {project.badge && <p className="mt-2 text-[15px] font-medium text-emerald-700 dark:text-emerald-400">{project.badge}</p>}
                  </div>
                  <div>
                    <p className="max-w-[68ch] text-pretty leading-relaxed text-slate-700 dark:text-slate-300">{project.description}</p>
                    <p className="mt-4 font-mono text-sm leading-relaxed text-slate-600 dark:text-slate-400">{project.technologies.join(", ")}</p>
                    {(project.demoUrl || project.githubUrl) && (
                      <div className="mt-3 flex flex-wrap gap-x-6">
                        {project.demoUrl && (
                          <a href={project.demoUrl} target="_blank" rel="noopener noreferrer" aria-label={`Abrir o site: ${project.name}`} className={linkClass}>
                            Abrir o site
                          </a>
                        )}
                        {project.githubUrl && (
                          <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" aria-label={`Ver o código: ${project.name}`} className={linkClass}>
                            Ver o código
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
