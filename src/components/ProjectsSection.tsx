import Image from "next/image";
import { contact } from "@/data/contact";
import { featuredProject as featured, projects } from "@/data/projects";
import { AccentIcon, AccentLabel, accentStyle } from "@/components/ProjectAccent";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";

const linkClass =
  "inline-flex min-h-11 items-center font-semibold accent-link underline underline-offset-4 transition-colors";

export default function ProjectsSection() {
  const ctaUrl = `${contact.whatsapp}?text=${encodeURIComponent(featured.ctaMessage)}`;

  return (
    <section id="projetos" className="py-16 sm:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <SectionHeading title="Projetos" description="Sistemas que construí, sozinho ou em equipe, e o que fiz em cada um." />

        {/* Projeto em destaque */}
        <article className="accent pt-8 sm:pt-10" style={accentStyle(featured.accent)}>
          <div className="grid gap-x-12 gap-y-5 lg:grid-cols-[1fr_1.1fr]">
            <div>
              <div className="flex items-center gap-3">
                <AccentIcon name={featured.icon} />
                <AccentLabel>{featured.status}</AccentLabel>
              </div>
              <h3 className="accent-title mt-4 font-display text-3xl font-bold leading-tight tracking-tight sm:text-[2.75rem]">{featured.name}</h3>
            </div>
            <div>
              <p className="text-pretty text-base leading-relaxed text-slate-700 dark:text-slate-300 sm:text-[17px]">{featured.description}</p>
              <a
                href={ctaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex min-h-12 items-center rounded-2xl bg-indigo-600 px-6 font-semibold text-white transition-colors hover:bg-indigo-700"
              >
                {featured.ctaLabel}
              </a>
            </div>
          </div>

          <div className="relative mt-10 pb-8 sm:mt-14 sm:pb-12">
            <div className="mr-[14%] overflow-hidden rounded-xl border border-slate-200 shadow-[0_24px_60px_-24px_rgba(15,23,42,0.35)] dark:border-slate-800 sm:rounded-2xl">
              <Image src={featured.desktopImage} alt={featured.desktopAlt} width={1920} height={1333} className="h-auto w-full" sizes="(max-width: 1200px) 85vw, 960px" />
            </div>
            <div className="absolute bottom-0 right-0 w-[27%] overflow-hidden rounded-[1rem] border-4 border-tinta bg-tinta shadow-[0_24px_50px_-12px_rgba(15,23,42,0.45)] dark:border-slate-700 sm:w-[23%] sm:rounded-[1.75rem] sm:border-[7px]">
              <Image src={featured.mobileImage} alt={featured.mobileAlt} width={720} height={1558} className="h-auto w-full rounded-[0.7rem] sm:rounded-[1.25rem]" sizes="(max-width: 1200px) 27vw, 260px" />
            </div>
          </div>

          <div className="mt-10 sm:mt-14">
            <dl className="grid gap-6 md:grid-cols-3 md:gap-10">
              {featured.highlights.map((item) => (
                <div key={item.title}>
                  <dt className="font-display text-lg font-semibold">{item.title}</dt>
                  <dd className="mt-2 text-pretty leading-relaxed text-slate-700 dark:text-slate-300">{item.description}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-8 flex flex-col gap-2 text-sm text-slate-600 dark:text-slate-400 sm:flex-row sm:justify-between sm:gap-8">
              <p className="font-mono leading-relaxed">{featured.technologies.join(", ")}</p>
              <p className="shrink-0">{featured.imageNote}</p>
            </div>
          </div>
        </article>

        {/* Demais projetos */}
        <ul className="mt-14 space-y-6 sm:mt-20 sm:space-y-8">
          {projects.map((project) => (
            <li key={project.name} className="accent py-7 sm:py-9" style={accentStyle(project.accent)}>
              <Reveal>
                <article className="grid gap-x-12 gap-y-4 lg:grid-cols-[1fr_1.6fr]">
                  <div>
                    <div className="flex items-center gap-3">
                      <AccentIcon name={project.icon} />
                      {project.badge && <AccentLabel>{project.badge}</AccentLabel>}
                    </div>
                    <h3 className="accent-title mt-4 text-balance font-display text-xl font-semibold leading-snug sm:text-2xl">{project.name}</h3>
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
