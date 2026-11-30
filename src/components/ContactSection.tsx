import { contact } from "@/data/contact";
import Reveal from "@/components/Reveal";

const items = [
  { label: "WhatsApp", value: contact.whatsappLabel, href: contact.whatsapp },
  { label: "Instagram", value: contact.instagramLabel, href: contact.instagram },
  { label: "E-mail", value: contact.email, href: `mailto:${contact.email}` },
  { label: "LinkedIn", value: "linkedin.com/in/marinodutra", href: contact.linkedin },
  { label: "GitHub", value: "github.com/MarinoDutra", href: contact.github },
];

export default function ContactSection() {
  return (
    <section id="contato" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-12">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-indigo-600 dark:text-indigo-400">
              Contato
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
              Vamos conversar?
            </h2>
            <p className="mt-3 max-w-2xl text-slate-600 dark:text-slate-400">
              Estou aberto a oportunidades de estágio, projetos e trocas de conhecimento. Fique à vontade para me chamar.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {items.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.href.startsWith("mailto:") ? undefined : "_blank"}
                  rel={item.href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
                  className="group rounded-2xl border border-slate-200 bg-slate-50 p-5 transition hover:-translate-y-1 hover:border-indigo-200 hover:shadow-md dark:border-slate-800 dark:bg-slate-950 dark:hover:border-indigo-900/60"
                >
                  <p className="text-sm font-semibold text-slate-900 dark:text-white">{item.label}</p>
                  <p className="mt-1 break-all text-sm text-slate-600 group-hover:text-indigo-600 dark:text-slate-400 dark:group-hover:text-indigo-400">
                    {item.value}
                  </p>
                </a>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
